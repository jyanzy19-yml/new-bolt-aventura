import { intersects } from '../physics/AABB.js';

export class CollectibleSystem {
  constructor() {
    this.items = [];
    this.collectedSecretsInSession = new Map(); // id -> { id, name, lore }
    this.crystalsCollectedInSession = 0;
    this.totalCrystalsInLevel = 0;
    this.keysHeld = new Set();
  }

  load(items = [], secrets = [], alreadyCollectedSecrets = []) {
    const collectedSet = new Set(alreadyCollectedSecrets);
    this.collectedSecretsInSession.clear();
    this.crystalsCollectedInSession = 0;
    this.keysHeld.clear();

    const mappedItems = items.map((it) => {
      const size = it.kind === 'crystal' ? 16 : (it.kind === 'key' ? 22 : 22);
      return {
        ...it,
        w: it.w || size,
        h: it.h || size,
        collected: false
      };
    });

    this.totalCrystalsInLevel = mappedItems.filter((i) => i.kind === 'crystal').length;

    const mappedSecrets = secrets.map((sec) => ({
      ...sec,
      kind: 'secret',
      w: 24,
      h: 24,
      lore: sec.lore || `Registro recuperado em ${sec.name || sec.id} (texto provisório).`,
      collected: collectedSet.has(sec.id)
    }));

    this.items = [...mappedItems, ...mappedSecrets];
  }

  recordBonusCrystals(amount = 0) {
    const n = Math.max(0, Math.round(Number(amount) || 0));
    if (n > 0) this.crystalsCollectedInSession += n;
    return this.crystalsCollectedInSession;
  }

  update(player, physicsWorld, events) {
    for (const item of this.items) {
      if (item.collected) continue;
      if (intersects(player, item)) {
        item.collected = true;
        if (item.kind === 'heal') {
          const healed = player.health.heal(item.amount || 35);
          events?.emit('collectible:picked', { item, healed });
        } else if (item.kind === 'shield') {
          player.grantOverchargeShield();
          events?.emit('collectible:picked', { item });
        } else if (item.kind === 'key') {
          const keyId = item.keyId || 'KEY_DEFAULT';
          this.keysHeld.add(keyId);
          const unlockedDoors = physicsWorld?.unlockDoorsByKey(keyId, events) || 0;
          events?.emit('collectible:picked', { item, keyId, unlockedDoors });
        } else if (item.kind === 'crystal') {
          this.crystalsCollectedInSession += item.value || 1;
          events?.emit('collectible:picked', { item });
        } else if (item.kind === 'secret') {
          this.collectedSecretsInSession.set(item.id, {
            id: item.id,
            name: item.name,
            lore: item.lore
          });
          events?.emit('collectible:picked', { item });
        }
      }
    }
  }
}
