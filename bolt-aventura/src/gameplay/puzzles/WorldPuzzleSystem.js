// 7 Puzzles Cooperativos BOLT + NEXO exclusivos por universo.
// NEXO atua como analisador de mecanismos, projetor holográfico e leitor de memórias ambientais.
export const WORLD_PUZZLES = Object.freeze({
  W1: {
    id: 'PUZ_W1',
    worldId: 'W1',
    coopCategory: 'Análise de Mecanismos · Circuitos Interdependentes',
    mechanic: 'circuit_alignment',
    title: 'Circuito de Origem — Cybercore',
    instruction: 'Gire os 3 condutores até todos apontarem na horizontal (0° ou 180°) para fechar o barramento de energia.',
    nexoScanHint: 'NEXO: Meus sensores detectaram desvio nos nós verticais (90°/270°). Toque nos nós marcados em amarelo para deixá-los horizontais!',
    nexoReaction: 'NEXO: Fluxo de Cybercore 100% estabilizado! Boa parceria, BOLT!',
    initial: [90, 270, 90],
    getNexoTargetHighlight: (state) => state.map((deg, idx) => ((deg % 180) !== 0 ? idx : -1)).filter((i) => i >= 0),
    validate: (state) => state.every((deg) => (deg % 180) === 0),
    reward: { crystals: 25, components: 1, lore: 'Barramento de Cybercore religado: energia temporal restaurada no setor.' }
  },
  W2: {
    id: 'PUZ_W2',
    worldId: 'W2',
    coopCategory: 'Sincronização · Memórias Ambientais',
    mechanic: 'glyph_memory',
    title: 'Sequência Solar — Egito Futurista',
    instruction: 'Toque nos 4 glifos antigos na ordem cronológica inscrita no obelisco: ☀ Sol → ☥ Vida → ◈ Prisma → ▲ Pirâmide.',
    nexoScanHint: 'NEXO: Traduzi o obelisco! O próximo glifo correto está pulsando em ciano — siga a ordem Sol, Vida, Prisma e Pirâmide.',
    nexoReaction: 'NEXO: Os hieróglifos acenderam! Os registros antigos da Memória estão seguros.',
    targetSequence: ['SOL', 'VIDA', 'PRISMA', 'PIRAMIDE'],
    options: [
      { key: 'PRISMA', label: '◈ Prisma' },
      { key: 'SOL', label: '☀ Sol' },
      { key: 'PIRAMIDE', label: '▲ Pirâmide' },
      { key: 'VIDA', label: '☥ Vida' }
    ],
    getNexoTargetHighlight: (seq) => {
      const target = ['SOL', 'VIDA', 'PRISMA', 'PIRAMIDE'];
      const nextKey = target[(seq || []).length];
      return nextKey ? [nextKey] : [];
    },
    validate: (seq) => Array.isArray(seq) && seq.length === 4 && seq.join(',') === 'SOL,VIDA,PRISMA,PIRAMIDE',
    reward: { crystals: 30, components: 1, lore: 'Obelisco Solar decifrado: registros antigos da Memória sincronizados.' }
  },
  W3: {
    id: 'PUZ_W3',
    worldId: 'W3',
    coopCategory: 'Análise de Mecanismos · Exploração Cooperativa',
    mechanic: 'truth_deduction',
    title: 'Interrogatório Cifrado — Speakeasy',
    instruction: 'Apenas UM informante diz a verdade. Pista: a chave está no Cofre Alto, mas o Informante B sempre mente quando fala do relógio. Quem diz a verdade?',
    nexoScanHint: 'NEXO: Cruzei os depoimentos! A contraria o Cofre Alto e B mencionou o relógio (mentira garantida). Só sobra o Informante C!',
    nexoReaction: 'NEXO: Elementar! As pistas falsas do Arquiteto não enganam a gente.',
    choices: [
      { id: 'A', label: 'Informante A: "A chave está no porão inundado."' },
      { id: 'B', label: 'Informante B: "O relógio parou e a chave sumiu do cofre."' },
      { id: 'C', label: 'Informante C: "O Cofre Alto guarda a rota verdadeira."' }
    ],
    getNexoTargetHighlight: () => ['C'],
    validate: (choiceId) => choiceId === 'C',
    reward: { crystals: 35, components: 1, lore: 'Contradição resolvida: falsas pistas do Arquiteto neutralizadas em Speakeasy.' }
  },
  W4: {
    id: 'PUZ_W4',
    worldId: 'W4',
    coopCategory: 'Projeções Holográficas · Circuitos Interdependentes',
    mechanic: 'rune_toggle',
    title: 'Runas de Luz e Sombra — Dark Fantasy',
    instruction: 'Toque nas runas para acender TODAS as 4 chamas (cada toque inverte a runa escolhida e suas vizinhas imediatas).',
    nexoScanHint: 'NEXO: Projetei as ligações ocultas! Tente tocar na primeira runa apagada ou na Runa 1 e depois na Runa 4 para equilibrar as chamas.',
    nexoReaction: 'NEXO: Todas as chamas acesas! A névoa pesada das catacumbas está recuando!',
    initial: [false, true, false, true],
    toggleAt: (arr, idx) => {
      const next = [...arr];
      for (const k of [idx - 1, idx, idx + 1]) {
        if (k >= 0 && k < next.length) next[k] = !next[k];
      }
      return next;
    },
    getNexoTargetHighlight: (arr) => {
      const off = (arr || []).map((v, i) => (!v ? i : -1)).filter((i) => i >= 0);
      return off.length ? [off[0]] : [];
    },
    validate: (arr) => Array.isArray(arr) && arr.length === 4 && arr.every(Boolean),
    reward: { crystals: 35, components: 1, lore: 'Altar rúnico iluminado: a bruma densa recuou nas catacumbas.' }
  },
  W5: {
    id: 'PUZ_W5',
    worldId: 'W5',
    coopCategory: 'Sincronização · Projeções Holográficas',
    mechanic: 'mirror_reflection',
    title: 'Espelhos do Crepúsculo — Reino Medieval',
    instruction: 'Ajuste os 3 espelhos solares para o ângulo exato de reflexão: Espelho 1 = 45°, Espelho 2 = 90°, Espelho 3 = 45°.',
    nexoScanHint: 'NEXO: Projetei a trajetória do feixe solar! Gire os espelhos destacados em ciano até todos coincidirem com o ângulo-alvo.',
    nexoReaction: 'NEXO: Que brilho incrível! O farol do crepúsculo voltou a iluminar as muralhas!',
    initial: [0, 45, 90],
    target: [45, 90, 45],
    getNexoTargetHighlight: (angles) => {
      const tgt = [45, 90, 45];
      return (angles || []).map((a, i) => (a !== tgt[i] ? i : -1)).filter((i) => i >= 0);
    },
    validate: (angles) => Array.isArray(angles) && angles[0] === 45 && angles[1] === 90 && angles[2] === 45,
    reward: { crystals: 40, components: 1, lore: 'Farol solar reaceso: feixe luminoso reconectado às muralhas douradas.' }
  },
  W6: {
    id: 'PUZ_W6',
    worldId: 'W6',
    coopCategory: 'Projeções Holográficas · Exploração Cooperativa',
    mechanic: 'hologram_filter',
    title: 'Filtro Holográfico — Vaporwave Las Vegas',
    instruction: 'Selecione os 3 nodos com sinal REAL (◆) e ignore as miragens falsas (◇) para limpar a projeção.',
    nexoScanHint: 'NEXO: Apliquei meu filtro EMP na matriz! Os 3 sinais reais formam a diagonal principal (canto superior esquerdo, centro e canto inferior direito).',
    nexoReaction: 'NEXO: Miragens filtradas! Agora a avenida neon exibe a rota verdadeira.',
    grid: [
      { idx: 0, real: true, glyph: '◆' },
      { idx: 1, real: false, glyph: '◇' },
      { idx: 2, real: false, glyph: '◇' },
      { idx: 3, real: false, glyph: '◇' },
      { idx: 4, real: true, glyph: '◆' },
      { idx: 5, real: false, glyph: '◇' },
      { idx: 6, real: false, glyph: '◇' },
      { idx: 7, real: false, glyph: '◇' },
      { idx: 8, real: true, glyph: '◆' }
    ],
    getNexoTargetHighlight: (selected) => [0, 4, 8].filter((idx) => !(selected || []).includes(idx)),
    validate: (selectedIndices) => {
      const sorted = [...new Set(selectedIndices || [])].sort((a, b) => a - b);
      return sorted.length === 3 && sorted[0] === 0 && sorted[1] === 4 && sorted[2] === 8;
    },
    reward: { crystals: 40, components: 1, lore: 'Projeções sintéticas filtradas: a avenida neon exibe rotas estáveis.' }
  },
  W7: {
    id: 'PUZ_W7',
    worldId: 'W7',
    coopCategory: 'Sincronização · Memórias Ambientais',
    mechanic: 'harmonic_sync',
    title: 'Sincronizador da Aurora — Natal NY Futurista',
    instruction: 'Equilibre os 3 moduladores dimensionais para somarem exatamente 12 (cada modulador entre 2 e 6) com todos os três iguais (= 4).',
    nexoScanHint: 'NEXO: Analisei a harmônica dos seis universos anteriores! Ajuste cada canal com + ou − até todos ficarem exatamente em 4.',
    nexoReaction: 'NEXO: Ressonância perfeita! A aurora boreal está alinhada ao Núcleo da Eternidade!',
    initial: [2, 6, 3],
    getNexoTargetHighlight: (vals) => (vals || []).map((v, i) => (v !== 4 ? i : -1)).filter((i) => i >= 0),
    validate: (vals) => Array.isArray(vals) && vals.length === 3 && vals[0] === 4 && vals[1] === 4 && vals[2] === 4,
    reward: { crystals: 50, components: 2, lore: 'Frequência da Aurora equilibrada: ressonância alinhada ao Núcleo da Eternidade.' }
  }
});

export function getWorldPuzzle(worldId) {
  return WORLD_PUZZLES[worldId] || WORLD_PUZZLES.W1;
}
