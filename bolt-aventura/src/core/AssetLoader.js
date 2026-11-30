export const FALLBACK_MANIFEST = Object.freeze({
  version: '1.0.0-rc46',
  core: [
    { id: 'icon_192', type: 'image', src: './icons/icon-192.png' },
    { id: 'bolt_sheet', type: 'image', src: './assets/sprites/bolt-sheet.png' },
    { id: 'bolt_atlas', type: 'json', src: './assets/sprites/bolt-atlas.json' },
    { id: 'enemies_atlas', type: 'json', src: './assets/sprites/enemies-atlas.json' },
    { id: 'world_tiles', type: 'image', src: './assets/tiles/world-tiles.png' },
    { id: 'entities_world', type: 'image', src: './assets/sprites/entities-world.png' },
    { id: 'entities_world_atlas', type: 'json', src: './assets/sprites/entities-world-atlas.json' },
    { id: 'world_props', type: 'image', src: './assets/sprites/world-props.png' },
    { id: 'world_props_atlas', type: 'json', src: './assets/sprites/world-props-atlas.json' },
    { id: 'menu_backdrop', type: 'image', src: './assets/ui/menu-backdrop.png' },
    { id: 'nexo_sheet', type: 'image', src: './assets/sprites/nexo-sheet.png' },
    { id: 'nexo_atlas', type: 'json', src: './assets/sprites/nexo-atlas.json' },
    { id: 'enemies_expanded_atlas', type: 'json', src: './assets/sprites/enemies-expanded-atlas.json' },
    { id: 'interactables_sheet', type: 'image', src: './assets/sprites/interactables-sheet.png' },
    { id: 'interactables_atlas', type: 'json', src: './assets/sprites/interactables-atlas.json' },
    { id: 'world_decor_sheet', type: 'image', src: './assets/sprites/world-decor-sheet.png' },
    { id: 'world_decor_atlas', type: 'json', src: './assets/sprites/world-decor-atlas.json' }
  ],
  worlds: {},
  cutscenes: [],
  audio: []
});

const noop = () => {};

export class AssetLoader {
  constructor() {
    this.cache = new Map();
    this.inFlight = new Map();
    this.worldOwnedKeys = new Map(); // worldId -> Set<assetId>
    this.coreKeys = new Set();
    this.cutsceneKeys = new Map(); // cutsceneId -> Set<assetId>
    this.manifest = null;
    this.errors = [];
  }

  get(id) {
    return this.cache.get(id) ?? null;
  }

  has(id) {
    return this.cache.has(id);
  }

  getCacheStats() {
    return {
      totalCached: this.cache.size,
      coreCached: this.coreKeys.size,
      activeWorlds: [...this.worldOwnedKeys.keys()],
      activeCutscenes: [...this.cutsceneKeys.keys()],
      errorCount: this.errors.length
    };
  }

  getMemoryFootprintSummary() {
    let worldKeys = 0;
    for (const set of this.worldOwnedKeys.values()) worldKeys += set.size;
    let cutsceneCount = 0;
    for (const set of this.cutsceneKeys.values()) cutsceneCount += set.size;
    return {
      totalEntries: this.cache.size,
      coreEntries: this.coreKeys.size,
      worldEntries: worldKeys,
      cutsceneEntries: cutsceneCount,
      inFlight: this.inFlight.size
    };
  }

  async loadCore(onProgress = noop) {
    this.errors = [];
    onProgress(0.02, 'Lendo manifesto de assets...');

    this.manifest = await this._loadManifest();
    const coreList = Array.isArray(this.manifest?.core) ? this.manifest.core : [];
    const total = coreList.length;
    let done = 0;
    let loaded = 0;

    await Promise.all(coreList.map(async (item) => {
      try {
        const value = await this._loadItem(item);
        if (value !== null) {
          this.coreKeys.add(item.id);
          loaded++;
        }
      } catch (err) {
        this.errors.push({ id: item.id, error: err?.message || String(err) });
      } finally {
        done++;
        onProgress(total ? 0.05 + (done / total) * 0.9 : 0.95,
          `Carregando recurso ${done}/${total}: ${item.id}`);
      }
    }));

    onProgress(1, this.errors.length
      ? `Carregamento concluído com ${this.errors.length} recurso(s) indisponível(is).`
      : 'Recursos essenciais prontos.');
    return { loaded, total, errors: this.errors.map((entry) => ({ ...entry })) };
  }

  async _loadManifest() {
    if (typeof fetch !== 'function') return FALLBACK_MANIFEST;
    try {
      const response = await fetch('./assets/manifest.json');
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const manifest = await response.json();
      if (!manifest || !Array.isArray(manifest.core)) throw new Error('Manifesto sem lista core válida.');
      return manifest;
    } catch (err) {
      this.errors.push({ id: 'manifest', error: err?.message || String(err) });
      return FALLBACK_MANIFEST;
    }
  }

  async loadCutsceneArt(cutsceneId) {
    const prefix = `cutscene_${cutsceneId}_`;
    const list = (this.manifest?.cutscenes || []).filter((item) => item.id?.startsWith(prefix));
    const owned = this.cutsceneKeys.get(cutsceneId) || new Set();
    const results = await Promise.allSettled(list.map(async (item) => {
      const value = await this._loadItem(item);
      if (value !== null) owned.add(item.id);
      return value;
    }));
    if (owned.size > 0) this.cutsceneKeys.set(cutsceneId, owned);
    return {
      loaded: results.filter((result) => result.status === 'fulfilled' && result.value !== null).length,
      total: list.length,
      errors: results.filter((result) => result.status === 'rejected').map((result) => result.reason?.message || String(result.reason))
    };
  }

  releaseCutsceneArt(cutsceneId = null) {
    let evicted = 0;
    for (const [cid, keySet] of [...this.cutsceneKeys.entries()]) {
      if (cutsceneId && cid !== cutsceneId) continue;
      for (const key of keySet) {
        if (!this.coreKeys.has(key) && this.cache.delete(key)) {
          evicted++;
        }
      }
      this.cutsceneKeys.delete(cid);
    }
    return evicted;
  }

  async loadAudioBuffers(audioContext) {
    if (!audioContext || typeof fetch !== 'function') return { sfx: new Map(), music: new Map() };
    const sfx = new Map();
    const music = new Map();
    const audioList = this.manifest?.audio || [];

    await Promise.allSettled(audioList.map(async (item) => {
      try {
        const buffer = await this._loadAudioBuffer(item, audioContext);
        if (!buffer) return;
        this.coreKeys.add(item.id);
        if (item.sfxKey) sfx.set(item.sfxKey, buffer);
        if (item.musicKey) music.set(item.musicKey, buffer);
      } catch (err) {
        this.errors.push({ id: item.id, error: err?.message || String(err) });
      }
    }));
    return { sfx, music };
  }

  async loadWorldAudioBuffer(worldId, audioContext) {
    if (!audioContext || !worldId) return null;
    const bundle = this.manifest?.worlds?.[worldId] || [];
    const musicItem = bundle.find((item) => item.type === 'audio' && item.musicKey === worldId);
    if (!musicItem) return null;
    try {
      const buf = await this._loadAudioBuffer(musicItem, audioContext);
      if (buf) {
        if (!this.worldOwnedKeys.has(worldId)) this.worldOwnedKeys.set(worldId, new Set());
        this.worldOwnedKeys.get(worldId).add(musicItem.id);
      }
      return buf;
    } catch (err) {
      this.errors.push({ id: musicItem.id, error: err?.message || String(err) });
      return null;
    }
  }

  async loadWorldAmbientBuffer(worldId, audioContext) {
    if (!audioContext || !worldId) return null;
    const bundle = this.manifest?.worlds?.[worldId] || [];
    const ambItem = bundle.find((item) => item.type === 'audio' && item.ambientKey === worldId);
    if (!ambItem) return null;
    try {
      const buf = await this._loadAudioBuffer(ambItem, audioContext);
      if (buf) {
        if (!this.worldOwnedKeys.has(worldId)) this.worldOwnedKeys.set(worldId, new Set());
        this.worldOwnedKeys.get(worldId).add(ambItem.id);
      }
      return buf;
    } catch (err) {
      this.errors.push({ id: ambItem.id, error: err?.message || String(err) });
      return null;
    }
  }

  async prepareLevelAssets(levelData, onProgress = noop, { audioContext = null } = {}) {
    if (!levelData?.level_id || levelData.world_id === undefined) {
      throw new TypeError('levelData precisa conter level_id e world_id válidos.');
    }
    const worldId = levelData.world_id;
    onProgress(0.1, `Preparando bundle de ${worldId} (${levelData.level_id})...`);

    const worldBundle = Array.isArray(this.manifest?.worlds?.[worldId]) ? this.manifest.worlds[worldId] : [];
    const owned = this.worldOwnedKeys.get(worldId) || new Set();
    this.worldOwnedKeys.set(worldId, owned);

    const totalTasks = Math.max(1, worldBundle.length);
    let done = 0;
    let loadedAssets = 0;

    await Promise.all(worldBundle.map(async (item) => {
      try {
        let value = null;
        if (item.type === 'audio') {
          if (audioContext) {
            value = await this._loadAudioBuffer(item, audioContext);
          }
        } else {
          value = await this._loadItem(item);
        }
        if (value !== null) {
          owned.add(item.id);
          loadedAssets++;
        }
      } catch (err) {
        this.errors.push({ id: item.id, error: err?.message || String(err) });
      } finally {
        done++;
        onProgress(0.15 + (done / totalTasks) * 0.72, `Carregando ${worldId}: ${item.id} (${done}/${totalTasks})`);
      }
    }));

    // Ensure core BOLT spritesheet remains loaded
    const boltEntry = this.manifest?.core?.find((item) => item.id === 'bolt_sheet');
    if (!this.cache.has('bolt_sheet') && boltEntry) {
      try {
        const img = await this._loadItem(boltEntry);
        if (img) this.coreKeys.add(boltEntry.id);
      } catch (err) {
        this.errors.push({ id: boltEntry.id, error: err?.message || String(err) });
      }
    }

    const worldKey = `theme:${worldId}`;
    owned.add(worldKey);
    this.cache.set(worldKey, {
      ready: true,
      worldId,
      tileAtlasReady: this.cache.has('world_tiles'),
      bundleSize: worldBundle.length,
      loadedAssets,
      preparedAt: Date.now(),
      resourceScope: worldBundle.length > 0 ? 'world-bundle' : 'metadata-only'
    });

    onProgress(1, 'Pronto.');
    return { worldId, loadedAssets, bundleSize: worldBundle.length };
  }

  disposeLevelCache(exceptWorldId = null) {
    let evicted = 0;
    for (const [worldId, keySet] of [...this.worldOwnedKeys.entries()]) {
      if (worldId === exceptWorldId) continue;
      for (const key of keySet) {
        if (!this.coreKeys.has(key) && this.cache.delete(key)) {
          evicted++;
        }
      }
      this.worldOwnedKeys.delete(worldId);
    }
    // Also clean any orphan theme:* keys
    for (const key of [...this.cache.keys()]) {
      if (key.startsWith('theme:') && key !== `theme:${exceptWorldId}`) {
        if (this.cache.delete(key)) evicted++;
      }
    }
    return evicted;
  }

  async _loadAudioBuffer(item, audioContext) {
    if (!item?.id || !item?.src) throw new TypeError('Definição de áudio inválida.');
    if (this.cache.has(item.id)) return this.cache.get(item.id);
    if (this.inFlight.has(item.id)) return this.inFlight.get(item.id);
    if (!audioContext || typeof fetch !== 'function') return null;

    const task = (async () => {
      const response = await fetch(item.src);
      if (!response.ok) throw new Error(`HTTP ${response.status} ao carregar ${item.src}`);
      const buffer = await audioContext.decodeAudioData(await response.arrayBuffer());
      this.cache.set(item.id, buffer);
      return buffer;
    })();

    this.inFlight.set(item.id, task);
    try {
      return await task;
    } finally {
      this.inFlight.delete(item.id);
    }
  }

  async _loadItem(item) {
    if (!item?.id || !item?.src) throw new TypeError('Definição de asset inválida: id/src obrigatórios.');
    if (this.cache.has(item.id)) return this.cache.get(item.id);
    if (this.inFlight.has(item.id)) return this.inFlight.get(item.id);

    const task = (async () => {
      let value = null;
      if (item.type === 'image') {
        if (typeof Image === 'undefined') return null;
        value = await this._loadImage(item.id, item.src);
      } else if (item.type === 'json') {
        if (typeof fetch !== 'function') return null;
        const response = await fetch(item.src);
        if (!response.ok) throw new Error(`HTTP ${response.status} ao carregar ${item.src}`);
        value = await response.json();
        this.cache.set(item.id, value);
      }
      return value;
    })();

    this.inFlight.set(item.id, task);
    try {
      return await task;
    } finally {
      this.inFlight.delete(item.id);
    }
  }

  _loadImage(id, src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        this.cache.set(id, image);
        resolve(image);
      };
      image.onerror = () => reject(new Error(`Falha ao carregar imagem: ${src}`));
      image.src = src;
    });
  }
}
