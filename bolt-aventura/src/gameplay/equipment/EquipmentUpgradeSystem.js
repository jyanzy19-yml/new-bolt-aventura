// Sistema equilibrado de Loja de Melhorias (4 níveis por arma em Cristais) + 3 Habilidades oficiais do NEXO.
export const NEXO_ABILITIES = Object.freeze([
  {
    id: 'emp_pulse',
    name: 'Pulso EMP Temporal',
    shortName: 'EMP',
    color: '#00e5ff',
    baseCooldown: 2.4,
    baseRadius: 165,
    description: 'Emite uma onda eletromagnética que afasta inimigos, intercepta orbes lentos e ativa mecanismos.'
  },
  {
    id: 'phase_shield',
    name: 'Escudo de Fase',
    shortName: 'FASE',
    color: '#38bdf8',
    baseCooldown: 9.0,
    description: 'Projeta uma barreira de fase em BOLT capaz de absorver integralmente o próximo impacto.'
  },
  {
    id: 'chrono_overcharge',
    name: 'Sobrecarga Crono',
    shortName: 'CRONO',
    color: '#ffca28',
    baseCooldown: 11.0,
    baseDuration: 4.0,
    description: 'Acelera temporariamente a cadência das armas de BOLT (+22%) e energiza disparos por 4s.'
  }
]);

export const UPGRADE_CATALOG = Object.freeze([
  {
    id: 'upg_pistol_cadence',
    target: 'pistol',
    group: 'weapon',
    name: 'Pistola Crono',
    tierNames: ['Padrão', 'Calibrador de Precisão', 'Estabilizador Cinético', 'Condensador Crono', 'Núcleo de Harmonia'],
    maxLevel: 4,
    costs: [
      { crystals: 35, components: 0 },
      { crystals: 75, components: 0 },
      { crystals: 135, components: 0 },
      { crystals: 210, components: 0 }
    ],
    statLabel: 'Precisão, cadência e alcance',
    levelDescriptions: [
      'Padrão: recarga 0.21s · alcance 460px',
      'Nv. 1: recarga -6% · alcance +35px',
      'Nv. 2: recarga -9% · alcance +55px',
      'Nv. 3: recarga -12% · alcance +70px',
      'Nv. 4: recarga -16% · alcance +90px'
    ]
  },
  {
    id: 'upg_triple_focus',
    target: 'triple',
    group: 'weapon',
    name: 'Tríplice Prisma',
    tierNames: ['Padrão', 'Lentes Convergentes', 'Estabilizador de Leque', 'Refrator Defensivo', 'Prisma Estelar'],
    maxLevel: 4,
    costs: [
      { crystals: 40, components: 0 },
      { crystals: 85, components: 0 },
      { crystals: 150, components: 0 },
      { crystals: 230, components: 0 }
    ],
    statLabel: 'Distribuição, alcance e interceptação',
    levelDescriptions: [
      'Padrão: recarga 0.44s · alcance 280px',
      'Nv. 1: recarga -5% · alcance +35px',
      'Nv. 2: recarga -8% · alcance +55px',
      'Nv. 3: recarga -11% · alcance +75px',
      'Nv. 4: recarga -15% · alcance +95px'
    ]
  },
  {
    id: 'upg_laser_efficiency',
    target: 'laser',
    group: 'weapon',
    name: 'Laser Nexo',
    tierNames: ['Padrão', 'Dissipador Térmico', 'Foco Coerente', 'Modulador Perfurante', 'Ressonador Nexo'],
    maxLevel: 4,
    costs: [
      { crystals: 45, components: 0 },
      { crystals: 95, components: 0 },
      { crystals: 165, components: 0 },
      { crystals: 250, components: 0 }
    ],
    statLabel: 'Eficiência energética e alcance do feixe',
    levelDescriptions: [
      'Padrão: recarga 0.68s · feixe 540px',
      'Nv. 1: recarga -7% · feixe +45px',
      'Nv. 2: recarga -10% · feixe +70px',
      'Nv. 3: recarga -14% · feixe +90px',
      'Nv. 4: recarga -18% · feixe +115px'
    ]
  },
  {
    id: 'upg_nexo_emp',
    target: 'emp_pulse',
    group: 'nexo',
    name: 'NEXO · Amplificador EMP',
    maxLevel: 2,
    costs: [
      { crystals: 16, components: 0 },
      { crystals: 36, components: 1 }
    ],
    statLabel: 'Raio e recarga do Pulso EMP',
    levelDescriptions: [
      'Padrão: raio 165px · recarga 2.4s',
      'Nv. 1: raio 195px · recarga 2.1s',
      'Nv. 2: raio 225px · recarga 1.85s'
    ]
  },
  {
    id: 'upg_nexo_phase',
    target: 'phase_shield',
    group: 'nexo',
    name: 'NEXO · Capacitor de Fase',
    maxLevel: 2,
    costs: [
      { crystals: 20, components: 1 },
      { crystals: 44, components: 1 }
    ],
    statLabel: 'Recarga do Escudo de Fase',
    levelDescriptions: [
      'Padrão: recarga 9.0s',
      'Nv. 1: recarga 7.8s',
      'Nv. 2: recarga 6.6s'
    ]
  },
  {
    id: 'upg_nexo_overcharge',
    target: 'chrono_overcharge',
    group: 'nexo',
    name: 'NEXO · Núcleo de Sobrecarga',
    maxLevel: 2,
    costs: [
      { crystals: 24, components: 1 },
      { crystals: 50, components: 2 }
    ],
    statLabel: 'Duração e recarga da Sobrecarga',
    levelDescriptions: [
      'Padrão: duração 4.0s · recarga 11.0s',
      'Nv. 1: duração 4.8s · recarga 9.8s',
      'Nv. 2: duração 5.6s · recarga 8.6s'
    ]
  }
]);

export function getUpgradeDef(upgradeId) {
  return UPGRADE_CATALOG.find((u) => u.id === upgradeId) || null;
}

export function getUpgradeLevel(progressState, upgradeId) {
  const def = getUpgradeDef(upgradeId);
  const max = def ? def.maxLevel : 4;
  return Math.max(0, Math.min(max, Number(progressState?.upgrades?.[upgradeId]) || 0));
}

export function getNextUpgradeCost(progressState, upgradeId) {
  const def = getUpgradeDef(upgradeId);
  if (!def) return null;
  const lvl = getUpgradeLevel(progressState, upgradeId);
  if (lvl >= def.maxLevel) return null;
  return def.costs[lvl] || null;
}

export function canAffordUpgrade(progressState, upgradeId) {
  const cost = getNextUpgradeCost(progressState, upgradeId);
  if (!cost) return false;
  const crystals = Number(progressState?.chrono_crystals) || 0;
  const comps = Number(progressState?.upgrade_components) || 0;
  return crystals >= cost.crystals && comps >= (cost.components || 0);
}

export function computeWeaponModifiers(progressState) {
  const p = getUpgradeLevel(progressState, 'upg_pistol_cadence');
  const t = getUpgradeLevel(progressState, 'upg_triple_focus');
  const l = getUpgradeLevel(progressState, 'upg_laser_efficiency');
  const pCd = [1.0, 0.94, 0.91, 0.88, 0.84][p] ?? 1.0;
  const pRg = [0, 35, 55, 70, 90][p] ?? 0;
  const tCd = [1.0, 0.95, 0.92, 0.89, 0.85][t] ?? 1.0;
  const tRg = [0, 35, 55, 75, 95][t] ?? 0;
  const lCd = [1.0, 0.93, 0.90, 0.86, 0.82][l] ?? 1.0;
  const lRg = [0, 45, 70, 90, 115][l] ?? 0;
  return {
    pistol: { cooldownMult: pCd, rangeBonus: pRg },
    triple: { cooldownMult: tCd, rangeBonus: tRg },
    laser:  { cooldownMult: lCd, rangeBonus: lRg }
  };
}

export function computeNexoModifiers(progressState) {
  const emp = getUpgradeLevel(progressState, 'upg_nexo_emp');
  const ph = getUpgradeLevel(progressState, 'upg_nexo_phase');
  const oc = getUpgradeLevel(progressState, 'upg_nexo_overcharge');
  return {
    empRadius: emp === 2 ? 225 : (emp === 1 ? 195 : 165),
    empCooldown: emp === 2 ? 1.85 : (emp === 1 ? 2.1 : 2.4),
    phaseCooldown: ph === 2 ? 6.6 : (ph === 1 ? 7.8 : 9.0),
    overchargeDuration: oc === 2 ? 5.6 : (oc === 1 ? 4.8 : 4.0),
    overchargeCooldown: oc === 2 ? 8.6 : (oc === 1 ? 9.8 : 11.0)
  };
}
