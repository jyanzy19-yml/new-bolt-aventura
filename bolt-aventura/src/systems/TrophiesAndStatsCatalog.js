import { WORLD_IDS } from '../core/constants.js';

export const TROPHY_TIERS = Object.freeze({
  bronze: { label: 'Bronze', col: 0, color: '#d97706' },
  silver: { label: 'Prata',  col: 1, color: '#cbd5e1' },
  gold:   { label: 'Ouro',   col: 2, color: '#fde047' },
  prisma: { label: 'Prisma', col: 3, color: '#38bdf8' }
});

export const ACHIEVEMENT_TROPHIES = Object.freeze([
  {
    id: 'tr_first_step', tier: 'bronze', category: 'Progressão',
    title: 'Primeiro Salto no Multiverso', desc: 'Conclua sua primeira fase de campanha.',
    progress: (st) => ({ cur: Math.min(1, (st.completed_level_ids || []).length), max: 1 })
  },
  {
    id: 'tr_crystal_hoarder', tier: 'bronze', category: 'Colecionáveis',
    title: 'Coletor Crono', desc: 'Acumule 250 Cristais Crono em sua jornada.',
    progress: (st) => ({ cur: Math.min(250, st.chrono_crystals || 0), max: 250 })
  },
  {
    id: 'tr_first_guardian', tier: 'bronze', category: 'Chefes',
    title: 'Despertar do Guardião', desc: 'Recupere o primeiro Fragmento Dimensional.',
    progress: (st) => ({ cur: Math.min(1, (st.fragments || []).length), max: 1 })
  },
  {
    id: 'tr_explorer_secrets', tier: 'silver', category: 'Exploração',
    title: 'Caçador de Memórias', desc: 'Encontre 10 segredos ou registros escondidos.',
    progress: (st) => ({ cur: Math.min(10, (st.collected_secrets || []).length), max: 10 })
  },
  {
    id: 'tr_relic_curator', tier: 'silver', category: 'Colecionáveis',
    title: 'Curador do Museu', desc: 'Catalogue 16 das 48 relíquias dimensionais.',
    progress: (st) => ({ cur: Math.min(16, (st.unlocked_relics || []).length), max: 16 })
  },
  {
    id: 'tr_dark_fantasy_conqueror', tier: 'silver', category: 'Descobertas',
    title: 'Sobrevivente do Eclipse', desc: 'Conclua todos os 12 reinos de Dark Fantasy (W4).',
    progress: (st) => ({ cur: (st.completed_level_ids || []).filter((id) => id.startsWith('W4-L')).length, max: 12 })
  },
  {
    id: 'tr_rank_s_ace', tier: 'gold', category: 'Desafios Especiais',
    title: 'Precisão Temporal', desc: 'Conquiste Rank S em 12 fases da campanha.',
    progress: (st) => ({ cur: Math.min(12, Object.values(st.level_ranks || {}).filter((r) => r === 'S').length), max: 12 })
  },
  {
    id: 'tr_seven_fragments', tier: 'gold', category: 'Chefes',
    title: 'Guardião dos Sete Fragmentos', desc: 'Reúna os 7 Fragmentos dos Universos.',
    progress: (st) => ({ cur: Math.min(7, (st.fragments || []).length), max: 7 })
  },
  {
    id: 'tr_side_quests_hero', tier: 'gold', category: 'Descobertas',
    title: 'Elo dos Povos', desc: 'Conclua 7 missões secundárias dos habitantes.',
    progress: (st) => ({ cur: Math.min(7, (st.completed_quest_ids || []).length), max: 7 })
  },
  {
    id: 'tr_bestiary_scholar', tier: 'gold', category: 'Combate',
    title: 'Arquivista de NEXO', desc: 'Catalogue 30 criaturas ou inimigos no Bestiário.',
    progress: (st) => ({ cur: Math.min(30, (st.discovered_enemies || []).length + (st.discovered_creatures || []).length), max: 30 })
  },
  {
    id: 'tr_architect_vanquisher', tier: 'prisma', category: 'Progressão',
    title: 'Ponte Viva — Equilíbrio Restaurado', desc: 'Derrote o Arquiteto Temporal no Núcleo da Eternidade.',
    progress: (st) => ({ cur: st.architect_defeated ? 1 : 0, max: 1 })
  },
  {
    id: 'tr_multiverse_100', tier: 'prisma', category: 'Desafios Especiais',
    title: 'Lenda Absoluta de BOLT', desc: 'Conclua todas as 48 fases de campanha.',
    progress: (st) => ({ cur: Math.min(48, (st.completed_level_ids || []).filter((id) => /^W[1-7]-L(?:[1-9]|1[0-2])$/.test(id)).length), max: 48 })
  }
]);

// Galeria & Arena de Revanche dos Guardiões (8 Chefes Principais + 6 Subchefes Dark Fantasy — ZERO spoilers antes do encontro!)
export const BOSS_GALLERY_CATALOG = Object.freeze([
  { id: 'boss_w1_guardian', worldId: 'W1', levelId: 'W1-L6',  name: 'Núcleo Aegis-01',         role: 'Guardião de Cybercore',            tier: 'main', color: '#00e5ff', sprite: './assets/sprites/boss_w1.png', fragId: 'FRAG_ORIGEM' },
  { id: 'boss_w2_guardian', worldId: 'W2', levelId: 'W2-L6',  name: 'Esfinge Solar Khafre-X',  role: 'Guardiã do Egito Futurista',       tier: 'main', color: '#fbbf24', sprite: './assets/sprites/boss_w2.png', fragId: 'FRAG_MEMORIA' },
  { id: 'boss_w3_guardian', worldId: 'W3', levelId: 'W3-L6',  name: 'O Relojoeiro de 23h59',   role: 'Guardião da Cidade dos Segredos',  tier: 'main', color: '#f59e0b', sprite: './assets/sprites/boss_w3.png', fragId: 'FRAG_VERDADE' },
  { id: 'boss_w4_guardian', worldId: 'W4', levelId: 'W4-L12', name: 'Malakor, Soberano Eclipse', role: 'Guardião de Dark Fantasy',       tier: 'main', color: '#c084fc', sprite: './assets/sprites/boss_w4.png', fragId: 'FRAG_MEDO' },
  { id: 'boss_w5_guardian', worldId: 'W5', levelId: 'W5-L6',  name: 'Grifo-Rei Solarius',      role: 'Guardião do Reino Medieval',       tier: 'main', color: '#fde047', sprite: './assets/sprites/boss_w5.png', fragId: 'FRAG_LUZ' },
  { id: 'boss_w6_guardian', worldId: 'W6', levelId: 'W6-L6',  name: 'Miragem Prismática',      role: 'Guardiã de Vaporwave Vegas',       tier: 'main', color: '#ff4ecd', sprite: './assets/sprites/boss_w6.png', fragId: 'FRAG_ILUSAO' },
  { id: 'boss_w7_guardian', worldId: 'W7', levelId: 'W7-L6',  name: 'Titã da Aurora 2099',     role: 'Guardião de Natal / Nova York',    tier: 'main', color: '#2ee59d', sprite: './assets/sprites/boss_w7.png', fragId: 'FRAG_EQUILIBRIO' },
  { id: 'boss_final',       worldId: 'FINAL', levelId: 'FINAL', name: 'O Arquiteto Temporal',  role: 'Confronto Final · Eternidade',     tier: 'final', color: '#fde047', sprite: './assets/sprites/boss_final.png', fragId: null },
  { id: 'sub_grimvold',     worldId: 'W4', levelId: 'W4-L2',  name: 'Grimvold, o Executor',    role: 'Subchefe · Sylvandor',             tier: 'sub', color: '#f43f5e', sprite: './assets/dark_fantasy/bosses/grimvold/boss_w4_grimvold.png', fragId: null },
  { id: 'sub_vespera',      worldId: 'W4', levelId: 'W4-L4',  name: 'Vespera das Marés',       role: 'Subchefe · Aquária',               tier: 'sub', color: '#38bdf8', sprite: './assets/dark_fantasy/bosses/vespera/boss_w4_vespera.png', fragId: null },
  { id: 'sub_auren',        worldId: 'W4', levelId: 'W4-L7',  name: 'Auren, Asa dos Picos',    role: 'Subchefe · Aurélion',              tier: 'sub', color: '#bae6fd', sprite: './assets/dark_fantasy/bosses/auren/boss_w4_auren.png', fragId: null },
  { id: 'sub_tharagon',     worldId: 'W4', levelId: 'W4-L8',  name: 'Tharagon da Forja',       role: 'Subchefe · Ignis',                 tier: 'sub', color: '#fb923c', sprite: './assets/dark_fantasy/bosses/tharagon/boss_w4_tharagon.png', fragId: null },
  { id: 'sub_morgatha',     worldId: 'W4', levelId: 'W4-L9',  name: 'Morgatha do Crepúsculo',  role: 'Subchefe · Nocthéria',             tier: 'sub', color: '#a855f7', sprite: './assets/dark_fantasy/bosses/morgatha/boss_w4_morgatha.png', fragId: null },
  { id: 'sub_valdrik',      worldId: 'W4', levelId: 'W4-L11', name: 'Valdrik, Lâmina Dracônica', role: 'Subchefe · Drakoria',            tier: 'sub', color: '#38bdf8', sprite: './assets/dark_fantasy/bosses/valdrik/boss_w4_valdrik.png', fragId: null }
]);

export function computeGlobalStats(progressState = null) {
  const st = progressState || {};
  const completed = (st.completed_level_ids || []).filter((id) => /^W[1-7]-L(?:[1-9]|1[0-2])$/.test(id));
  const rankValues = Object.values(st.level_ranks || {});
  const rankS = rankValues.filter((r) => r === 'S').length;
  const frags = (st.fragments || []).length;
  const relics = (st.unlocked_relics || []).length;
  const quests = (st.completed_quest_ids || []).length;
  const secrets = (st.collected_secrets || []).length;
  const bosses = (st.discovered_bosses || []).length;
  const enemies = (st.discovered_enemies || []).length;
  const skins = (st.unlocked_cosmetics || []).length;
  const worldsExplored = WORLD_IDS.filter((wid) => (st.unlocked_level_ids || []).some((l) => l.startsWith(`${wid}-`))).length;
  const overallPct = Math.min(100, Math.round(
    ((completed.length / 48) * 45) +
    ((frags / 7) * 20) +
    ((relics / 48) * 15) +
    ((quests / 14) * 10) +
    ((skins / 9) * 10)
  ));
  const unlockedTrophies = ACHIEVEMENT_TROPHIES.filter((t) => {
    const p = t.progress(st);
    return p.cur >= p.max;
  }).length;
  return {
    completedStages: completed.length, totalStages: 48,
    rankS, frags, relics, totalRelics: 48,
    quests, totalQuests: 14, secrets, bosses, enemies, skins, totalSkins: 9,
    worldsExplored, crystals: st.chrono_crystals || 0,
    playtimeSec: st.total_playtime_sec || 0,
    unlockedTrophies, totalTrophies: ACHIEVEMENT_TROPHIES.length,
    overallPct
  };
}

export function buildUnlockNewsFeed(progressState = null) {
  const st = progressState || {};
  const items = [];
  if ((st.recently_unlocked_cosmetics || []).length) {
    items.push({ kind: 'skin', icon: 'scarf', color: '#fde047', title: 'Nova Skin Desbloqueada!', body: `${st.recently_unlocked_cosmetics.length} visual(is) pronto(s) no Estúdio de Personalização.` });
  }
  if ((st.fragments || []).length > 0) {
    items.push({ kind: 'fragment', icon: 'fragment', color: '#00e5ff', title: `${st.fragments.length}/7 Fragmentos Sincronizados`, body: 'O Refúgio Dimensional e o Museu dos Sete Universos evoluíram.' });
  }
  if ((st.unlocked_relics || []).length > 0) {
    items.push({ kind: 'relic', icon: 'relic', color: '#fbbf24', title: `${st.unlocked_relics.length}/48 Relíquias Catalogadas`, body: 'Visite o Museu 2D ou o Códice para inspecionar cada artefato.' });
  }
  if ((st.completed_quest_ids || []).length > 0) {
    items.push({ kind: 'quest', icon: 'quest', color: '#2ee59d', title: `${st.completed_quest_ids.length}/14 Missões Concluídas`, body: 'Novas decorações e falas dos habitantes foram registradas no Hub.' });
  }
  if (!items.length) {
    items.push({ kind: 'welcome', icon: 'nexo', color: '#38bdf8', title: 'Refúgio Dimensional Online', body: 'Inicie sua jornada em Cybercore para despertar os Sete Universos.' });
  }
  return items;
}
