import { UI_ICON_MAP, FRAGMENT_ORDER_7, NEXO_PORTRAIT_MAP, RANK_MEDAL_MAP, ARSENAL_CARD_MAP } from '../systems/ExtrasCatalog.js';
import { getCosmeticById } from '../gameplay/player/Cosmetics.js';

export const WORLD_UI_PROFILES = Object.freeze({
  W1: {
    id: 'W1',
    number: '01',
    name: 'Cybercore',
    themeWord: 'Origem',
    tagline: 'Ruínas tecnológicas e torres de dados onde BOLT despertou.',
    primary: '#00e5ff',
    secondary: '#3b82f6',
    glow: 'rgba(0, 229, 255, 0.35)',
    gradient: 'linear-gradient(135deg, rgba(6, 18, 38, 0.96) 0%, rgba(12, 42, 78, 0.92) 55%, rgba(0, 168, 204, 0.24) 100%)',
    fragmentId: 'FRAG_ORIGEM',
    fragmentName: 'Fragmento da Origem',
    guardian: 'Guardião da Origem — Núcleo Cybercore'
  },
  W2: {
    id: 'W2',
    number: '02',
    name: 'Egito Futurista',
    themeWord: 'Memória',
    tagline: 'Pirâmides fotovoltaicas e obeliscos de areia crono.',
    primary: '#fbbf24',
    secondary: '#22d3ee',
    glow: 'rgba(251, 191, 36, 0.35)',
    gradient: 'linear-gradient(135deg, rgba(31, 18, 6, 0.96) 0%, rgba(92, 51, 18, 0.92) 55%, rgba(245, 158, 11, 0.25) 100%)',
    fragmentId: 'FRAG_MEMORIA',
    fragmentName: 'Fragmento da Memória',
    guardian: 'Guardião da Memória — Esfinge Temporal'
  },
  W3: {
    id: 'W3',
    number: '03',
    name: 'Cidade dos Segredos',
    themeWord: 'Verdade',
    tagline: 'Metrópole Art Déco vigiada por holofotes e cofres cifrados.',
    primary: '#f59e0b',
    secondary: '#94a3b8',
    glow: 'rgba(245, 158, 11, 0.34)',
    gradient: 'linear-gradient(135deg, rgba(11, 17, 28, 0.96) 0%, rgba(30, 41, 59, 0.92) 55%, rgba(217, 119, 6, 0.22) 100%)',
    fragmentId: 'FRAG_VERDADE',
    fragmentName: 'Fragmento da Verdade',
    guardian: 'Guardião da Verdade — Oráculo Cifrado'
  },
  W4: {
    id: 'W4',
    number: '04',
    name: 'Dark Fantasy',
    themeWord: 'Medo',
    tagline: 'Catedrais góticas de obsidiana e fendas espectrais instáveis.',
    primary: '#c084fc',
    secondary: '#f43f5e',
    glow: 'rgba(192, 132, 252, 0.36)',
    gradient: 'linear-gradient(135deg, rgba(14, 7, 26, 0.96) 0%, rgba(45, 17, 77, 0.92) 55%, rgba(168, 85, 247, 0.25) 100%)',
    fragmentId: 'FRAG_MEDO',
    fragmentName: 'Fragmento do Medo',
    guardian: 'Guardião do Medo — Soberano das Sombras'
  },
  W5: {
    id: 'W5',
    number: '05',
    name: 'Reino Medieval do Pôr do Sol',
    themeWord: 'Luz',
    tagline: 'Bastiões crepusculares e aquedutos banhados pelo sol eterno.',
    primary: '#fb923c',
    secondary: '#fde047',
    glow: 'rgba(251, 146, 60, 0.36)',
    gradient: 'linear-gradient(135deg, rgba(43, 15, 27, 0.96) 0%, rgba(124, 45, 18, 0.92) 55%, rgba(251, 191, 36, 0.24) 100%)',
    fragmentId: 'FRAG_LUZ',
    fragmentName: 'Fragmento da Luz',
    guardian: 'Guardião da Luz — Sentinela do Crepúsculo'
  },
  W6: {
    id: 'W6',
    number: '06',
    name: 'Vaporwave / Las Vegas',
    themeWord: 'Ilusão',
    tagline: 'Decks holográficos, palmeiras neon e prismas sintéticos.',
    primary: '#ff4ecd',
    secondary: '#00f5ff',
    glow: 'rgba(255, 78, 205, 0.36)',
    gradient: 'linear-gradient(135deg, rgba(22, 6, 43, 0.96) 0%, rgba(91, 19, 105, 0.92) 55%, rgba(0, 245, 255, 0.22) 100%)',
    fragmentId: 'FRAG_ILUSAO',
    fragmentName: 'Fragmento da Ilusão',
    guardian: 'Guardião da Ilusão — Prisma de Neon'
  },
  W7: {
    id: 'W7',
    number: '07',
    name: 'Natal / Nova York Futurista',
    themeWord: 'Equilíbrio',
    tagline: 'Arranha-céus nevados iluminados pela aurora boreal crono.',
    primary: '#2dd4bf',
    secondary: '#f8fafc',
    glow: 'rgba(45, 212, 191, 0.35)',
    gradient: 'linear-gradient(135deg, rgba(7, 21, 38, 0.96) 0%, rgba(22, 59, 92, 0.92) 55%, rgba(45, 212, 191, 0.24) 100%)',
    fragmentId: 'FRAG_EQUILIBRIO',
    fragmentName: 'Fragmento do Equilíbrio',
    guardian: 'Guardião do Equilíbrio — Titã da Aurora'
  },
  FINAL: {
    id: 'FINAL',
    number: '∞',
    name: 'Núcleo da Eternidade',
    themeWord: 'Confronto Final',
    tagline: 'O observatório cósmico onde os sete fragmentos convergem diante do Arquiteto.',
    primary: '#ffd700',
    secondary: '#00e5ff',
    glow: 'rgba(255, 215, 0, 0.42)',
    gradient: 'linear-gradient(135deg, rgba(6, 6, 18, 0.97) 0%, rgba(30, 27, 75, 0.94) 55%, rgba(255, 215, 0, 0.24) 100%)',
    fragmentId: null,
    fragmentName: 'Equilíbrio dos Universos',
    guardian: 'O ARQUITETO — Núcleo da Eternidade'
  }
});

export function getWorldUiProfile(worldId) {
  return WORLD_UI_PROFILES[worldId] || WORLD_UI_PROFILES.W1;
}

export function renderCrystalSvg(color = '#00e5ff', size = 24) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 28 32" fill="none" aria-hidden="true">
      <polygon points="14,1 25,10 21,28 14,31 7,28 3,10" fill="${color}" fill-opacity="0.28" stroke="${color}" stroke-width="2"/>
      <polygon points="14,4 21,11 18,26 14,28 10,26 7,11" fill="${color}" fill-opacity="0.65"/>
      <polygon points="14,4 17,11 14,26 11,11" fill="#ffffff" fill-opacity="0.72"/>
    </svg>
  `;
}

export function renderCompassSvg() {
  return `
    <svg class="campaign-compass-svg" width="46" height="46" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="19" stroke="#00e5ff" stroke-opacity="0.65" stroke-width="1.8"/>
      <circle cx="28" cy="28" r="13" stroke="#38bdf8" stroke-opacity="0.5" stroke-width="1.4" stroke-dasharray="3 3"/>
      <polygon points="28,2 32,22 54,28 32,34 28,54 24,34 2,28 24,22" fill="#0ea5e9" fill-opacity="0.45" stroke="#7ceeff" stroke-width="1.6"/>
      <polygon points="11,11 25,24 28,28 24,25" fill="#7ceeff" fill-opacity="0.75"/>
      <polygon points="45,11 32,25 28,28 31,24" fill="#7ceeff" fill-opacity="0.75"/>
      <polygon points="45,45 31,32 28,28 32,31" fill="#7ceeff" fill-opacity="0.75"/>
      <polygon points="11,45 24,31 28,28 25,32" fill="#7ceeff" fill-opacity="0.75"/>
      <circle cx="28" cy="28" r="5" fill="#071326" stroke="#7ceeff" stroke-width="2"/>
      <circle cx="28" cy="28" r="2.2" fill="#00e5ff"/>
    </svg>
  `;
}

export function renderMenuIconSvg(key) {
  const icons = {
    continue: '<polygon points="8,5 22,14 8,23" fill="currentColor"/>',
    new_game: '<path d="M14 5v18M5 14h18" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>',
    tutorial: '<polygon points="14,4 26,10 14,16 2,10" fill="currentColor"/><path d="M6 13v6c0 3 16 3 16 0v-6" stroke="currentColor" stroke-width="2.2" fill="none"/>',
    worlds: '<circle cx="14" cy="14" r="10" stroke="currentColor" stroke-width="2.2" fill="none"/><ellipse cx="14" cy="14" rx="5" ry="10" stroke="currentColor" stroke-width="1.8" fill="none"/><line x1="4" y1="14" x2="24" y2="14" stroke="currentColor" stroke-width="1.8"/>',
    shop: '<path d="M5 10h18l-1.5 12h-15L5 10zm4-5h10l2 5H7l2-5z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.25"/>',
    skins: '<path d="M9 4h10l5 5-3 3-3-2v14H10V10l-3 2-3-3 5-5z" fill="currentColor"/>',
    archive: '<path d="M4 5h9a2 2 0 0 1 2 2v16a2 2 0 0 0-2-2H4V5zm20 0h-9a2 2 0 0 0-2 2v16a2 2 0 0 1 2-2h9V5z" stroke="currentColor" stroke-width="2" fill="currentColor" fill-opacity="0.22"/>',
    settings: '<circle cx="14" cy="14" r="4.2" stroke="currentColor" stroke-width="2.4" fill="none"/><path d="M14 2v3M14 23v3M2 14h3M23 14h3M5.5 5.5l2.2 2.2M20.3 20.3l2.2 2.2M22.5 5.5l-2.2 2.2M7.7 20.3l-2.2 2.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
    credits: '<path d="M4 20h20l-2-11-5 5-3-7-3 7-5-5-2 11z" fill="currentColor"/>'
  };
  return `<svg class="menu-btn-svg" width="22" height="22" viewBox="0 0 28 28" aria-hidden="true">${icons[key] || icons.continue}</svg>`;
}

export function renderWorldLandmarkSvg(worldId) {
  switch (worldId) {
    case 'W1':
      return `<svg viewBox="0 0 260 90" class="world-landmark-svg" aria-hidden="true">
        <rect x="18" y="24" width="26" height="66" fill="#0d2b4d" stroke="#00e5ff" stroke-width="1.5"/>
        <rect x="52" y="10" width="34" height="80" fill="#103661" stroke="#00e5ff" stroke-width="1.5"/>
        <rect x="94" y="34" width="28" height="56" fill="#0d2b4d" stroke="#38bdf8" stroke-width="1.5"/>
        <path d="M134 70 H175 L190 48 H235" stroke="#00e5ff" stroke-width="2" fill="none"/>
        <circle cx="235" cy="48" r="5" fill="#00e5ff"/>
        <line x1="60" y1="22" x2="78" y2="22" stroke="#00e5ff" stroke-width="2"/>
        <line x1="60" y1="32" x2="78" y2="32" stroke="#00e5ff" stroke-width="2"/>
      </svg>`;
    case 'W2':
      return `<svg viewBox="0 0 260 90" class="world-landmark-svg" aria-hidden="true">
        <circle cx="195" cy="26" r="16" fill="#fbbf24" fill-opacity="0.35" stroke="#fbbf24" stroke-width="1.5"/>
        <polygon points="35,88 85,18 135,88" fill="#7c4a1d" stroke="#fbbf24" stroke-width="1.8"/>
        <polygon points="105,88 150,30 195,88" fill="#5c3312" stroke="#22d3ee" stroke-width="1.5"/>
        <line x1="85" y1="18" x2="85" y2="88" stroke="#fbbf24" stroke-opacity="0.55" stroke-width="1.5"/>
      </svg>`;
    case 'W3':
      return `<svg viewBox="0 0 260 90" class="world-landmark-svg" aria-hidden="true">
        <rect x="28" y="22" width="32" height="68" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5"/>
        <polygon points="28,22 44,8 60,22" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/>
        <circle cx="135" cy="44" r="24" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="6 4"/>
        <circle cx="135" cy="44" r="12" fill="none" stroke="#fbbf24" stroke-width="2"/>
        <polygon points="185,88 215,18 242,88" fill="#fbbf24" fill-opacity="0.14"/>
      </svg>`;
    case 'W4':
      return `<svg viewBox="0 0 260 90" class="world-landmark-svg" aria-hidden="true">
        <circle cx="192" cy="26" r="15" fill="#c084fc" fill-opacity="0.28" stroke="#c084fc" stroke-width="1.5"/>
        <polygon points="36,88 48,16 60,88" fill="#2d114d" stroke="#c084fc" stroke-width="1.5"/>
        <polygon points="76,88 94,8 112,88" fill="#3b1c63" stroke="#e879f9" stroke-width="1.8"/>
        <polygon points="126,88 138,24 150,88" fill="#2d114d" stroke="#c084fc" stroke-width="1.5"/>
      </svg>`;
    case 'W5':
      return `<svg viewBox="0 0 260 90" class="world-landmark-svg" aria-hidden="true">
        <circle cx="135" cy="52" r="28" fill="#fde047" fill-opacity="0.28" stroke="#fb923c" stroke-width="1.8"/>
        <path d="M24 88 V36 H36 V46 H48 V36 H60 V46 H72 V36 H84 V88 Z" fill="#7c2d12" stroke="#fde68a" stroke-width="1.5"/>
        <path d="M170 88 V46 H244 V88" fill="#6c2921" stroke="#fb923c" stroke-width="1.5"/>
        <path d="M182 88 A12 14 0 0 1 206 88 M214 88 A12 14 0 0 1 238 88" stroke="#fde68a" stroke-width="1.5" fill="none"/>
      </svg>`;
    case 'W6':
      return `<svg viewBox="0 0 260 90" class="world-landmark-svg" aria-hidden="true">
        <circle cx="130" cy="46" r="24" fill="#ff4ecd" fill-opacity="0.3" stroke="#00f5ff" stroke-width="1.8"/>
        <line x1="16" y1="74" x2="244" y2="74" stroke="#00f5ff" stroke-width="1.5"/>
        <line x1="16" y1="84" x2="244" y2="84" stroke="#ff4ecd" stroke-width="1.5"/>
        <path d="M52 88 Q56 54 62 34 M62 34 Q42 30 34 42 M62 34 Q82 30 90 42" stroke="#ff4ecd" stroke-width="2.2" fill="none"/>
        <polygon points="184,88 210,32 236,88" fill="none" stroke="#00f5ff" stroke-width="1.8"/>
      </svg>`;
    case 'W7':
      return `<svg viewBox="0 0 260 90" class="world-landmark-svg" aria-hidden="true">
        <path d="M20 26 Q90 8 150 24 T245 14" stroke="#2dd4bf" stroke-width="3" fill="none" stroke-opacity="0.75"/>
        <rect x="44" y="28" width="26" height="62" fill="#163b5c" stroke="#e2f1ff" stroke-width="1.5"/>
        <polygon points="44,28 57,10 70,28" fill="#1e4263" stroke="#2dd4bf" stroke-width="1.5"/>
        <rect x="82" y="18" width="32" height="72" fill="#1e4263" stroke="#e2f1ff" stroke-width="1.5"/>
        <circle cx="185" cy="36" r="3" fill="#ffffff"/><circle cx="212" cy="52" r="2.5" fill="#ffffff"/>
      </svg>`;
    default:
      return `<svg viewBox="0 0 260 90" class="world-landmark-svg" aria-hidden="true">
        <circle cx="130" cy="45" r="32" fill="none" stroke="#ffd700" stroke-width="2"/>
        <ellipse cx="130" cy="45" rx="46" ry="14" transform="rotate(-20 130 45)" fill="none" stroke="#00e5ff" stroke-width="1.8"/>
        <ellipse cx="130" cy="45" rx="46" ry="14" transform="rotate(20 130 45)" fill="none" stroke="#ffd700" stroke-width="1.6"/>
        <circle cx="130" cy="45" r="8" fill="#ffd700"/>
      </svg>`;
  }
}

export function renderBoltNexoHeroDiorama(selectedCosmeticId = 'bolt_original') {
  const skin = getCosmeticById(selectedCosmeticId);
  return `
    <div class="hero-diorama-wrap" aria-hidden="true">
      <svg class="hero-characters-svg" viewBox="0 0 360 270" fill="none">
        <defs>
          <radialGradient id="boltGroundGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00e5ff" stop-opacity="0.45"/>
            <stop offset="65%" stop-color="#38bdf8" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#00e5ff" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="nexoAuraGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00e5ff" stop-opacity="0.42"/>
            <stop offset="100%" stop-color="#00e5ff" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- Soft contact glow on the ruined stone-circuit terrace -->
        <ellipse cx="144" cy="244" rx="76" ry="14" fill="url(#boltGroundGlow)"/>

        <!-- Floating NEXO Companion (hovering beside Bolt's shoulder, clear of the portal) -->
        <g class="nexo-float-group">
          <circle cx="268" cy="116" r="44" fill="url(#nexoAuraGlow)"/>
          <!-- Orbital energy ring -->
          <ellipse cx="268" cy="122" rx="34" ry="9" transform="rotate(-12 268 122)" stroke="#38bdf8" stroke-opacity="0.7" stroke-width="2" fill="none"/>
          <!-- Twin Antennae -->
          <path d="M251 89 L242 70" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/>
          <path d="M251 89 L242 70" stroke="#7ceeff" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="241" cy="68" r="3.5" fill="#00e5ff"/>
          <path d="M285 89 L294 70" stroke="#1e3a8a" stroke-width="5" stroke-linecap="round"/>
          <path d="M285 89 L294 70" stroke="#7ceeff" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="295" cy="68" r="3.5" fill="#00e5ff"/>
          <!-- Lower Thruster Pod -->
          <path d="M257 137 H279 L274 148 H262 Z" fill="#2563eb" stroke="#0f172a" stroke-width="2"/>
          <ellipse cx="268" cy="150" rx="8" ry="3" fill="#00e5ff" fill-opacity="0.8"/>
          <!-- Spherical White/Blue Chassis -->
          <circle cx="268" cy="112" r="27" fill="#e2eeff" stroke="#0f172a" stroke-width="2.4"/>
          <path d="M243 106 Q268 92 293 106" stroke="#38bdf8" stroke-width="2.2" fill="none"/>
          <!-- Side Ear Pods -->
          <rect x="236" y="103" width="7" height="18" rx="3.5" fill="#2563eb" stroke="#00e5ff" stroke-width="1.5"/>
          <rect x="293" y="103" width="7" height="18" rx="3.5" fill="#2563eb" stroke="#00e5ff" stroke-width="1.5"/>
          <!-- Dark Visor Face with Happy Glowing Cyan Eyes -->
          <rect x="247" y="98" width="42" height="26" rx="12" fill="#060e1f" stroke="#00e5ff" stroke-width="1.8"/>
          <path d="M254 110 Q258 104 262 110" stroke="#00e5ff" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <path d="M274 110 Q278 104 282 110" stroke="#00e5ff" stroke-width="2.8" stroke-linecap="round" fill="none"/>
          <path d="M263 116 Q268 121 273 116" stroke="#7ceeff" stroke-width="2.2" stroke-linecap="round" fill="none"/>
        </g>

        <!-- Flowing Red Scarf (billowing left over the ruins) -->
        <path class="bolt-scarf-wave" d="M126 126 C88 122, 48 112, 16 124 C44 138, 82 138, 122 136 Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
        <path class="bolt-scarf-wave" d="M122 133 C82 140, 44 152, 12 148 C42 162, 80 156, 124 142 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8"/>

        <!-- BOLT Heroic Stance -->
        <!-- Left & Right Armored Legs -->
        <path d="M116 184 L108 224 H128 L134 184 Z" fill="${skin.body}" stroke="#0f172a" stroke-width="2.2"/>
        <path d="M152 184 L160 224 H180 L172 184 Z" fill="${skin.body}" stroke="#0f172a" stroke-width="2.2"/>
        <!-- Knee & Shin Guards -->
        <rect x="111" y="196" width="17" height="10" rx="4" fill="#2563eb" stroke="${skin.trim}" stroke-width="1.5"/>
        <rect x="158" y="196" width="17" height="10" rx="4" fill="#2563eb" stroke="${skin.trim}" stroke-width="1.5"/>
        <!-- Heavy Cyber Boots -->
        <path d="M101 224 H131 L134 242 H98 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="102" y1="236" x2="130" y2="236" stroke="${skin.trim}" stroke-width="2"/>
        <path d="M157 224 H187 L190 242 H154 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="158" y1="236" x2="186" y2="236" stroke="${skin.trim}" stroke-width="2"/>

        <!-- Pelvis & Torso Armor -->
        <rect x="122" y="172" width="44" height="14" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
        <path d="M116 132 H172 L164 174 H124 Z" fill="#1d4ed8" stroke="#0f172a" stroke-width="2.4"/>
        <path d="M123 135 H165 L159 162 H129 Z" fill="${skin.body}" stroke="#1e293b" stroke-width="1.6"/>
        <!-- Glowing Chest Core -->
        <polygon points="144,141 153,149 144,157 135,149" fill="#060e1f" stroke="${skin.trim}" stroke-width="2"/>
        <circle cx="144" cy="149" r="4.5" fill="${skin.visor}"/>

        <!-- Shoulder Pauldrons & Arms -->
        <rect x="94" y="130" width="22" height="18" rx="8" fill="#2563eb" stroke="#0f172a" stroke-width="2"/>
        <rect x="91" y="146" width="18" height="36" rx="7" fill="${skin.body}" stroke="#0f172a" stroke-width="2"/>
        <rect x="93" y="156" width="14" height="10" rx="3" fill="#0284c7" stroke="${skin.trim}" stroke-width="1.4"/>

        <rect x="172" y="130" width="22" height="18" rx="8" fill="#2563eb" stroke="#0f172a" stroke-width="2"/>
        <rect x="179" y="146" width="18" height="36" rx="7" fill="${skin.body}" stroke="#0f172a" stroke-width="2"/>
        <rect x="181" y="156" width="14" height="10" rx="3" fill="#0284c7" stroke="${skin.trim}" stroke-width="1.4"/>

        <!-- Red Scarf Collar Wrap -->
        <rect x="118" y="120" width="52" height="15" rx="7" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.2"/>

        <!-- Dynamic Spiky Cyber Helmet & Visor -->
        <!-- Swept-back crest spikes -->
        <polygon points="116,74 84,64 112,90" fill="#2563eb" stroke="#0f172a" stroke-width="2.2"/>
        <polygon points="122,64 94,48 118,78" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>
        <polygon points="134,56 116,38 136,66" fill="#7ceeff" stroke="#0f172a" stroke-width="2"/>
        <!-- Helmet Dome -->
        <rect x="110" y="56" width="68" height="64" rx="22" fill="#2563eb" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M116 70 Q144 52 172 70 L167 84 H121 Z" fill="${skin.body}"/>
        <polygon points="144,48 151,67 137,67" fill="${skin.trim}"/>
        <!-- Ear Transmitters -->
        <rect x="102" y="80" width="10" height="22" rx="5" fill="${skin.body}" stroke="${skin.trim}" stroke-width="1.8"/>
        <circle cx="107" cy="91" r="3" fill="${skin.visor}"/>
        <rect x="176" y="80" width="10" height="22" rx="5" fill="${skin.body}" stroke="${skin.trim}" stroke-width="1.8"/>
        <circle cx="181" cy="91" r="3" fill="${skin.visor}"/>
        <!-- Dark Visor & Expressive Glowing Cyan Eyes -->
        <rect x="120" y="77" width="50" height="32" rx="13" fill="#050c1a" stroke="${skin.trim}" stroke-width="1.8"/>
        <ellipse cx="135" cy="93" rx="7.5" ry="6.5" fill="${skin.visor}"/>
        <ellipse cx="156" cy="93" rx="7.5" ry="6.5" fill="${skin.visor}"/>
        <circle cx="137" cy="91" r="2.2" fill="#ffffff"/>
        <circle cx="158" cy="91" r="2.2" fill="#ffffff"/>
      </svg>
    </div>
  `;
}

export function renderUiIcon(name, size = 18, extraClass = '') {
  const spec = UI_ICON_MAP[name] || UI_ICON_MAP.star;
  const xPct = (spec.col / 7) * 100;
  const yPct = (spec.row / 5) * 100;
  return `<span class="bolt-ui-ico32 ${extraClass}" style="width:${size}px;height:${size}px;background-position:${xPct.toFixed(3)}% ${yPct.toFixed(3)}%" aria-hidden="true"></span>`;
}

export function renderNexoPortrait(mood = 'happy', size = 44, extraClass = '') {
  const spec = NEXO_PORTRAIT_MAP[mood] || NEXO_PORTRAIT_MAP.happy;
  const xPct = (spec.col / 3) * 100;
  const yPct = spec.row * 100;
  return `<span class="bolt-nexo-portrait-32 ${extraClass}" style="width:${size}px;height:${size}px;background-position:${xPct.toFixed(3)}% ${yPct}%" aria-hidden="true"></span>`;
}

export function renderRankMedal(rank = 'S', size = 48) {
  const idx = RANK_MEDAL_MAP[rank] ?? 2;
  const xPct = (idx / 3) * 100;
  return `<span class="bolt-rank-medal-32" style="width:${size}px;height:${size}px;background-position:${xPct.toFixed(3)}% 0%" aria-label="Rank ${rank}"></span>`;
}

export function renderTrophyCup(tierCol = 0, size = 44, locked = false) {
  const xPct = (Math.max(0, Math.min(3, tierCol)) / 3) * 100;
  return `<span class="bolt-trophy-cup-32 ${locked ? 'is-locked' : ''}" style="width:${size}px;height:${size}px;background-position:${xPct.toFixed(3)}% 0%" aria-hidden="true"></span>`;
}

export function renderWorldEmblem(worldIndex = 0, size = 56) {
  const idx = Math.max(0, Math.min(7, worldIndex));
  const col = idx % 4;
  const row = Math.floor(idx / 4);
  const xPct = (col / 3) * 100;
  const yPct = row * 100;
  return `<span class="bolt-world-emblem-32" style="width:${size}px;height:${size}px;background-position:${xPct.toFixed(3)}% ${yPct}%" aria-hidden="true"></span>`;
}

export function renderArsenalCardVisual(cardId = 'pistol', width = 104, height = 136) {
  const spec = ARSENAL_CARD_MAP[cardId] || ARSENAL_CARD_MAP.pistol;
  const xPct = (spec.col / 2) * 100;
  const yPct = spec.row * 100;
  return `<div class="bolt-arsenal-card-art" style="width:${width}px;height:${height}px;background-position:${xPct.toFixed(3)}% ${yPct}%" aria-hidden="true"></div>`;
}

export function renderFragmentGemsBar(ownedFragments = [], { interactive = false } = {}) {
  const owned = new Set(ownedFragments || []);
  const gemsHtml = FRAGMENT_ORDER_7.map((f) => {
    const active = owned.has(f.id);
    const xPct = (f.col / 6) * 100;
    const yPct = active ? 100 : 0;
    if (interactive) {
      return `<button class="bolt-frag-gem-btn ${active ? 'is-lit' : 'is-dim'}" data-inspect-frag="${f.worldId}" type="button" title="${f.worldId} · ${f.worldName} (${f.name})" aria-label="${f.worldName} — Fragmento ${f.name}"><span class="bolt-frag-gem ${active ? 'is-lit' : 'is-dim'}" style="background-position:${xPct.toFixed(3)}% ${yPct}%"></span></button>`;
    }
    return `<span class="bolt-frag-gem ${active ? 'is-lit' : 'is-dim'}" title="${f.worldId} · ${f.name} (${active ? 'Recuperado' : 'Pendente'})" style="background-position:${xPct.toFixed(3)}% ${yPct}%"></span>`;
  }).join('');
  return `<div class="bolt-frag-gems-bar" aria-label="Fragmentos recuperados: ${owned.size} de 7">${gemsHtml}</div>`;
}
