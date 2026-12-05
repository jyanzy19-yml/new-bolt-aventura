import { renderUiIcon } from './MenuVisuals.js';

export const PHOTO_FILTERS = Object.freeze([
  { id: 'none',     label: 'Original',          css: 'none' },
  { id: 'holo',     label: 'Holograma Ciano',   css: 'contrast(1.12) saturate(1.25) hue-rotate(12deg)' },
  { id: 'sunset',   label: 'Crepúsculo Ouro',   css: 'sepia(0.28) saturate(1.35) contrast(1.08)' },
  { id: 'noir',     label: 'Noir 23h59',        css: 'grayscale(0.92) contrast(1.28)' },
  { id: 'vivid',    label: '32-Bit Intenso',    css: 'contrast(1.18) saturate(1.42)' }
]);

export function buildPhotoModeHtml({ activeFilter = 'none', showFrame = true, levelTitle = '' } = {}) {
  const filterBtns = PHOTO_FILTERS.map((f) => `
    <button class="bolt-mini-pill ${activeFilter === f.id ? 'active' : ''}" data-photo-filter="${f.id}" type="button">${f.label}</button>
  `).join('');

  return `
    <div class="bolt-photo-mode-layer">
      ${showFrame ? '<div class="bolt-photo-viewfinder" aria-hidden="true"></div>' : ''}
      <div class="bolt-photo-top-bar hud-mono">
        <span>${renderUiIcon('cinema', 14)} MODO FOTOGRAFIA · ${levelTitle || 'BOLT · AVENTURA'}</span>
        <button id="btn-photo-close" class="bolt-chamfer-btn bolt-chamfer-cyan" style="padding:4px 12px;font-size:0.74rem" type="button">${renderUiIcon('back', 14)} Sair</button>
      </div>
      <div class="bolt-photo-bottom-bar">
        <div class="bolt-photo-filters">${filterBtns}</div>
        <div style="display:flex;gap:8px;align-items:center">
          <button id="btn-photo-toggle-frame" class="bolt-mini-pill ${showFrame ? 'active' : ''}" type="button">${renderUiIcon('radar', 13)} Moldura</button>
          <button id="btn-photo-capture" class="bolt-chamfer-btn bolt-chamfer-gold" type="button">${renderUiIcon('save', 15)} Capturar PNG</button>
        </div>
      </div>
    </div>
  `;
}

export function captureMainCanvasSnapshot(canvasEl, filterCss = 'none', filename = 'bolt-aventura-foto.png') {
  if (!canvasEl || typeof canvasEl.toDataURL !== 'function') return { ok: false, dataUrl: null };
  try {
    const tmp = document.createElement('canvas');
    tmp.width = canvasEl.width || 960;
    tmp.height = canvasEl.height || 540;
    const ctx = tmp.getContext('2d');
    if (!ctx) return { ok: false, dataUrl: null };
    ctx.filter = filterCss || 'none';
    ctx.drawImage(canvasEl, 0, 0, tmp.width, tmp.height);
    const dataUrl = tmp.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    return { ok: true, dataUrl };
  } catch (err) {
    console.warn('[PhotoModeOverlay] Captura falhou:', err?.message || err);
    return { ok: false, dataUrl: null };
  }
}
