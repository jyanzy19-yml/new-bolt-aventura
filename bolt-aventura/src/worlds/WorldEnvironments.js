import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../core/constants.js';

export const WORLD_ENVIRONMENT_SPECS = Object.freeze({
  W1: {
    celestial: 'orbital_ring',
    architecture: 'cyber_towers',
    floraKinds: ['data_crystal', 'broken_cable', 'tech_crate', 'holo_lamp'],
    ambientCue: 'circuit_pulse',
    tint: 'rgba(0, 229, 255, 0.04)'
  },
  W2: {
    celestial: 'twin_suns',
    architecture: 'solar_pyramids',
    floraKinds: ['oasis_reed', 'ancient_urn', 'sand_pile', 'solar_brazier'],
    ambientCue: 'wind_gust',
    tint: 'rgba(251, 191, 36, 0.05)'
  },
  W3: {
    celestial: 'noir_moon',
    architecture: 'speakeasy_skyline',
    floraKinds: ['iron_lamp', 'wet_puddle', 'steam_vent', 'crate_stack'],
    ambientCue: 'wind_gust',
    tint: 'rgba(245, 158, 11, 0.04)'
  },
  W4: {
    celestial: 'bg_baked',
    architecture: 'bg_baked',
    floraKinds: ['glow_mushroom', 'twisted_root', 'rune_stone', 'thorn_bush'],
    ambientCue: 'subterranean_drip',
    tint: 'rgba(168, 85, 247, 0.05)'
  },
  W5: {
    celestial: 'sunset_rays',
    architecture: 'medieval_castles',
    floraKinds: ['golden_bush', 'wild_flower', 'village_barrel', 'wooden_fence'],
    ambientCue: 'wind_gust',
    tint: 'rgba(251, 146, 60, 0.05)'
  },
  W6: {
    celestial: 'synth_sun',
    architecture: 'vegas_neon',
    floraKinds: ['neon_palm', 'holo_shrub', 'neon_sign_post', 'prism_sign'],
    ambientCue: 'circuit_pulse',
    tint: 'rgba(255, 78, 205, 0.04)'
  },
  W7: {
    celestial: 'aurora_ribbons',
    architecture: 'winter_nyc',
    floraKinds: ['frost_pine', 'gift_stack', 'mini_snowman', 'snow_lantern'],
    ambientCue: 'wind_gust',
    tint: 'rgba(45, 212, 191, 0.04)'
  },
  FINAL: {
    celestial: 'cosmic_astrolabe',
    architecture: 'eternity_monoliths',
    floraKinds: ['astral_crystal', 'void_conduit', 'star_pillar'],
    ambientCue: 'portal_hum',
    tint: 'rgba(255, 215, 0, 0.04)'
  }
});

export function drawCelestialAndArchitectureLayers(ctx, theme, camera, time, lowParticleMode = false) {
  const wid = theme?.id || 'W1';
  const spec = WORLD_ENVIRONMENT_SPECS[wid] || WORLD_ENVIRONMENT_SPECS.W1;
  const cx = camera?.x || 0;
  const cy = camera?.y || 0;

  ctx.save();
  // Layer 2: Elementos celestes (parallax 0.06x)
  const celX = LOGICAL_WIDTH * 0.72 - ((cx * 0.04) % 240);
  const celY = 74 - Math.min(24, cy * 0.05);

  if (spec.celestial === 'orbital_ring') {
    ctx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(celX, celY, 74, 18, -0.25, 0, Math.PI * 2);
    ctx.stroke();
    const satX = celX + Math.cos(time * 0.6) * 74;
    const satY = celY + Math.sin(time * 0.6) * 18;
    ctx.fillStyle = '#00e5ff';
    ctx.fillRect(satX - 2, satY - 2, 4, 4);
  } else if (spec.celestial === 'twin_suns') {
    ctx.fillStyle = 'rgba(251, 191, 36, 0.22)';
    ctx.beginPath();
    ctx.arc(celX, celY, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(34, 211, 238, 0.24)';
    ctx.beginPath();
    ctx.arc(celX - 46, celY + 14, 14, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.celestial === 'umbral_eclipse') {
    ctx.strokeStyle = 'rgba(232, 121, 249, 0.45)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(celX, celY, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(14, 7, 26, 0.85)';
    ctx.beginPath();
    ctx.arc(celX, celY, 23, 0, Math.PI * 2);
    ctx.fill();
  } else if (spec.celestial === 'synth_sun') {
    ctx.fillStyle = 'rgba(255, 78, 205, 0.28)';
    ctx.beginPath();
    ctx.arc(celX, celY + 12, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(22, 6, 43, 0.65)';
    for (let s = 0; s < 4; s++) {
      ctx.fillRect(celX - 40, celY + 8 + s * 9, 80, 2.5);
    }
  } else if (spec.celestial === 'aurora_ribbons') {
    ctx.strokeStyle = 'rgba(45, 212, 191, 0.26)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    for (let x = 0; x <= LOGICAL_WIDTH; x += 64) {
      const y = 52 + Math.sin(time * 0.9 + x * 0.012) * 16;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  } else if (spec.celestial === 'cosmic_astrolabe') {
    ctx.strokeStyle = 'rgba(255, 215, 0, 0.34)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(celX, celY + 10, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(celX, celY + 10, 56, 16, time * 0.25, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Layer 3 & 4: Silhuetas arquitetônicas distantes (parallax 0.22x)
  if (!lowParticleMode) {
    const shift = Math.floor(((cx * 0.22) % 320 + 320) % 320);
    const baseY = 392 - Math.min(48, Math.round(cy * 0.14));
    ctx.fillStyle = 'rgba(6, 12, 26, 0.32)';
    for (let x = -shift; x < LOGICAL_WIDTH + 320; x += 320) {
      if (spec.architecture === 'solar_pyramids') {
        ctx.beginPath();
        ctx.moveTo(x + 20, baseY);
        ctx.lineTo(x + 95, baseY - 88);
        ctx.lineTo(x + 170, baseY);
        ctx.closePath();
        ctx.fill();
      } else if (spec.architecture === 'bg_baked') {
        continue;
      } else if (spec.architecture === 'medieval_castles' || spec.architecture === 'gothic_spires') {
        ctx.fillRect(x + 40, baseY - 68, 44, 68);
        ctx.beginPath();
        ctx.moveTo(x + 40, baseY - 68);
        ctx.lineTo(x + 62, baseY - 104);
        ctx.lineTo(x + 84, baseY - 68);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(x + 150, baseY - 52, 68, 52);
      } else {
        ctx.fillRect(x + 28, baseY - 76, 36, 76);
        ctx.fillRect(x + 74, baseY - 54, 48, 54);
        ctx.fillRect(x + 190, baseY - 86, 32, 86);
      }
    }
  }

  ctx.fillStyle = spec.tint;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  ctx.restore();
}

// Camada 5: Decoração cultural e flora animada específica por universo
export function drawWorldFloraItem(ctx, item, time, assets = null) {
  const decorAnim = assets?.get?.('world_decor_anim');
  const decorSheet = decorAnim || assets?.get?.('world_decor_sheet');
  const decorAtlas = assets?.get?.('world_decor_atlas');
  if (decorSheet && decorAtlas) {
    const idx = decorAtlas.frames.indexOf(item.kind);
    if (idx >= 0) {
      const sway = (Math.sin(time * 2.6 + item.phase) * 0.06) + ((item.bend || 0) * 0.02);
      const fw = decorAtlas.frameWidth || 40;
      const fh = decorAtlas.frameHeight || 48;
      const rows = decorAnim ? 4 : 1;
      const row = rows > 1 ? (Math.floor((time || 0) * 4.5 + (item.phase || 0)) % rows) : 0;
      ctx.save();
      ctx.translate(Math.round(item.x), Math.round(item.y));
      if (Math.abs(sway) > 0.005) ctx.rotate(sway);
      ctx.drawImage(decorSheet, idx * fw, row * fh, fw, fh, -fw * 0.5, -fh + 2, fw, fh);
      ctx.restore();
      return;
    }
  }
  const sway = Math.sin(time * 2.6 + item.phase) * 3.0 + (item.bend || 0);
  const x = Math.round(item.x);
  const y = Math.round(item.y);
  const k = item.kind;

  ctx.save();
  if (k === 'data_crystal' || k === 'sand_crystal' || k === 'ice_crystal' || k === 'astral_crystal') {
    ctx.fillStyle = item.color;
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(x - 6, y);
    ctx.lineTo(x, y - item.h);
    ctx.lineTo(x + 6, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.globalAlpha = 0.45;
    ctx.fillRect(x - 1, y - item.h + 4, 2, Math.max(4, item.h - 8));
  } else if (k === 'broken_cable') {
    // W1 Cybercore: cabos partidos soltando faísca ciano intermitente
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x - 10, y);
    ctx.quadraticCurveTo(x - 4, y - 10, x + sway * 0.4, y - 14);
    ctx.stroke();
    if (Math.sin(time * 9 + item.phase) > 0.65) {
      ctx.fillStyle = '#00e5ff';
      ctx.fillRect(x + sway * 0.4 - 2, y - 16, 4, 4);
    }
  } else if (k === 'tech_crate' || k === 'crate_stack') {
    // W1 / W3: caixas de manutenção / caixas urbanas
    ctx.fillStyle = k === 'tech_crate' ? '#1e293b' : '#475569';
    ctx.fillRect(x - 9, y - 14, 18, 14);
    ctx.strokeStyle = k === 'tech_crate' ? '#00e5ff' : '#f59e0b';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(x - 9, y - 14, 18, 14);
    ctx.fillStyle = k === 'tech_crate' ? '#00e5ff' : '#fbbf24';
    ctx.fillRect(x - 5, y - 8, 10, 2);
  } else if (k === 'ancient_urn') {
    // W2 Egito Futurista: vaso antigo com detalhes dourados
    ctx.fillStyle = '#92400e';
    ctx.beginPath();
    ctx.ellipse(x, y - 8, 7, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(x - 5, y - 17, 10, 3);
    ctx.fillRect(x - 6, y - 9, 12, 2);
  } else if (k === 'sand_pile') {
    // W2: duna acumulada sobre o piso
    ctx.fillStyle = 'rgba(217, 119, 6, 0.65)';
    ctx.beginPath();
    ctx.moveTo(x - 16, y);
    ctx.quadraticCurveTo(x, y - 10, x + 16, y);
    ctx.closePath();
    ctx.fill();
  } else if (k === 'wet_puddle') {
    // W3 Speakeasy: poça molhada com reflexo âmbar
    ctx.fillStyle = 'rgba(245, 158, 11, 0.24)';
    ctx.beginPath();
    ctx.ellipse(x, y - 1, 16, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (k === 'steam_vent') {
    // W3: bueiro com vapor suave subindo
    ctx.fillStyle = '#334155';
    ctx.fillRect(x - 8, y - 4, 16, 4);
    const puff = (time * 18 + item.phase * 10) % 24;
    ctx.fillStyle = `rgba(203, 213, 225, ${Math.max(0, 0.36 - puff / 70)})`;
    ctx.beginPath();
    ctx.arc(x + sway * 0.5, y - 6 - puff, 4 + puff * 0.14, 0, Math.PI * 2);
    ctx.fill();
  } else if (k === 'glow_mushroom') {
    // W4 Dark Fantasy: cogumelo bioluminescente
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(x - 2, y - 10, 4, 10);
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(x + sway * 0.25, y - 10, 8, Math.PI, 0);
    ctx.fill();
  } else if (k === 'twisted_root' || k === 'rune_stone') {
    // W4: raízes antigas / pedra com runa violeta
    ctx.fillStyle = '#2e1065';
    ctx.beginPath();
    ctx.moveTo(x - 8, y);
    ctx.lineTo(x - 5, y - 16);
    ctx.lineTo(x + 6, y - 14);
    ctx.lineTo(x + 9, y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e879f9';
    ctx.globalAlpha = 0.55 + Math.sin(time * 4 + item.phase) * 0.3;
    ctx.fillRect(x - 1, y - 11, 3, 6);
  } else if (k === 'village_barrel') {
    // W5 Medieval: barril de madeira com aros de ferro
    ctx.fillStyle = '#7c2d12';
    ctx.fillRect(x - 7, y - 16, 14, 16);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(x - 7, y - 13, 14, 2);
    ctx.fillRect(x - 7, y - 5, 14, 2);
  } else if (k === 'wooden_fence') {
    // W5 Medieval: cerca de vilarejo
    ctx.fillStyle = '#92400e';
    ctx.fillRect(x - 12, y - 14, 3, 14);
    ctx.fillRect(x + 9, y - 14, 3, 14);
    ctx.fillRect(x - 14, y - 11, 28, 2.5);
    ctx.fillRect(x - 14, y - 6, 28, 2.5);
  } else if (k === 'neon_sign_post' || k === 'prism_sign') {
    // W6 Vaporwave: placa neon com pulso suave
    ctx.fillStyle = '#1e1b4b';
    ctx.fillRect(x - 2, y - 22, 4, 22);
    ctx.strokeStyle = k === 'neon_sign_post' ? '#ff4ecd' : '#00f5ff';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(x - 10, y - 28, 20, 10);
    ctx.fillStyle = '#fffb00';
    ctx.globalAlpha = 0.65 + Math.sin(time * 6 + item.phase) * 0.25;
    ctx.fillRect(x - 6, y - 24, 12, 2);
  } else if (k === 'gift_stack') {
    // W7 Natal / NY: presentes embalados com laço dourado
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(x - 9, y - 12, 12, 12);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(x - 4, y - 12, 2, 12);
    ctx.fillRect(x - 9, y - 7, 12, 2);
    ctx.fillStyle = '#0d9488';
    ctx.fillRect(x + 4, y - 9, 9, 9);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x + 8, y - 9, 1.8, 9);
  } else if (k === 'mini_snowman') {
    // W7 Natal / NY: pequeno boneco de neve decorativo
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(x, y - 6, 6, 0, Math.PI * 2);
    ctx.arc(x, y - 14, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e63946';
    ctx.fillRect(x - 5, y - 11, 10, 2.2);
    ctx.fillStyle = '#fb923c';
    ctx.fillRect(x + 3, y - 15, 4, 1.8);
  } else if (k === 'frost_pine') {
    // W7 Natal / NY: pinheiro nevado com luzinhas
    ctx.fillStyle = '#0f766e';
    ctx.beginPath();
    ctx.moveTo(x - 10, y - 2);
    ctx.lineTo(x, y - 24);
    ctx.lineTo(x + 10, y - 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x - 4, y - 18, 8, 2.5);
    ctx.fillStyle = Math.sin(time * 5 + item.phase) > 0 ? '#fde047' : '#ff4d6d';
    ctx.fillRect(x - 3, y - 10, 2.5, 2.5);
    ctx.fillRect(x + 2, y - 14, 2.5, 2.5);
  } else if (k === 'holo_lamp' || k === 'iron_lamp' || k === 'snow_lantern' || k === 'solar_brazier') {
    ctx.fillStyle = '#334155';
    ctx.fillRect(x - 2, y - item.h, 4, item.h);
    ctx.fillStyle = item.color;
    ctx.globalAlpha = 0.75 + Math.sin(time * 5 + item.phase) * 0.2;
    ctx.beginPath();
    ctx.arc(x, y - item.h, 6, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Vegetação animada (grama, arbustos, flores, juncos, palmeira neon)
    ctx.strokeStyle = item.color;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (let b = -1; b <= 1; b++) {
      ctx.beginPath();
      ctx.moveTo(x + b * 4, y);
      ctx.quadraticCurveTo(x + b * 5 + sway * 0.5, y - item.h * 0.55, x + b * 7 + sway, y - item.h);
      ctx.stroke();
    }
    if (item.accent) {
      ctx.fillStyle = item.accent;
      ctx.beginPath();
      ctx.arc(x + sway, y - item.h, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}
