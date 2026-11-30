// Sistema de Evolução do Hub Central vinculado a eventos reais da campanha.
// Sem conteúdo pós-campanha: acompanha a reconstrução gradual até os 7 fragmentos e o confronto final.
export const HUB_STAGES = Object.freeze([
  {
    level: 0,
    minFragments: 0,
    code: 'INSTAVEL',
    title: 'Estação Temporal Danificada',
    subtitle: 'Energia crítica · Apenas o primeiro portal responde ao sinal de NEXO.',
    lighting: 'linear-gradient(135deg, rgba(6, 12, 24, 0.96), rgba(18, 24, 42, 0.94))',
    accent: '#64748b',
    audioIntensity: 0.12,
    restoredStructures: ['Terminal Básico de Despertar'],
    nexoComment: 'Os condutos do Hub estão quase sem energia. Vamos recuperar o primeiro fragmento em Cybercore!',
    npcPresence: ['NEXO · Guia Temporal']
  },
  {
    level: 1,
    minFragments: 1,
    code: 'REATIVACAO',
    title: 'Núcleo em Reativação',
    subtitle: 'Setores de diagnóstico iluminados · Oficina de Equipamentos e Expedições operacionais.',
    lighting: 'linear-gradient(135deg, rgba(6, 18, 38, 0.96), rgba(14, 44, 78, 0.92))',
    accent: '#00e5ff',
    audioIntensity: 0.28,
    restoredStructures: ['Pedestal do 1º Fragmento', 'Oficina de Equipamentos', 'Painel de Expedições'],
    nexoComment: 'A energia do Fragmento da Origem reativou nossa oficina e os sensores dos universos!',
    npcPresence: ['NEXO · Guia Temporal', 'Engenheiro de Condutos (Visitante)']
  },
  {
    level: 2,
    minFragments: 3,
    code: 'CONEXAO',
    title: 'Ponte Dimensional Estabilizada',
    subtitle: 'Condutos centrais reconstruídos · Arquivo de Enciclopédia e Coleções expandido.',
    lighting: 'linear-gradient(135deg, rgba(10, 22, 48, 0.96), rgba(32, 46, 92, 0.92))',
    accent: '#38bdf8',
    audioIntensity: 0.45,
    restoredStructures: ['Arcos Dimensionais', 'Câmara de Memória & Enciclopédia', 'Sinalizador de Puzzles'],
    nexoComment: 'Os laços entre os universos estão se fortalecendo. Sinto ecos antigos das suas memórias, BOLT.',
    npcPresence: ['NEXO · Guia Temporal', 'Engenheiro de Condutos', 'Vigia do Speakeasy']
  },
  {
    level: 3,
    minFragments: 5,
    code: 'CONVERGENCIA',
    title: 'Observatório de Convergência',
    subtitle: 'Torres luminosas restauradas · Frequência do Núcleo da Eternidade detectada.',
    lighting: 'linear-gradient(135deg, rgba(16, 18, 52, 0.96), rgba(56, 36, 98, 0.92))',
    accent: '#c084fc',
    audioIntensity: 0.65,
    restoredStructures: ['Torres de Convergência', 'Galeria de Coleções', 'Mapeador Crono Avançado'],
    nexoComment: 'Faltam poucos fragmentos. Protegi suas memórias durante o Colapso para chegarmos até aqui!',
    npcPresence: ['NEXO · Guia Temporal', 'Escriba Fotovoltaico', 'Ferreiro do Crepúsculo']
  },
  {
    level: 4,
    minFragments: 7,
    code: 'RESTAURADO',
    title: 'Santuário dos Sete Universos',
    subtitle: 'Todos os 7 Fragmentos alinhados · Acesso direto ao Confronto Final contra o Arquiteto Temporal.',
    lighting: 'linear-gradient(135deg, rgba(12, 16, 44, 0.97), rgba(48, 36, 92, 0.94), rgba(255, 202, 40, 0.22))',
    accent: '#ffca28',
    audioIntensity: 0.85,
    restoredStructures: ['Portal do Núcleo da Eternidade', 'Todos os 7 Pedestais Iluminados', 'Harmonia Dimensional'],
    nexoComment: 'Os sete fragmentos brilham juntos! O Arquiteto Temporal nos aguarda no Núcleo da Eternidade.',
    npcPresence: ['NEXO · Guia Temporal', 'Representantes dos Sete Universos']
  }
]);

export function computeHubState(progressState) {
  const frags = Array.isArray(progressState?.fragments) ? progressState.fragments.length : 0;
  const missionsDone = Array.isArray(progressState?.completed_missions) ? progressState.completed_missions.length : 0;
  const puzzlesDone = Array.isArray(progressState?.solved_puzzles) ? progressState.solved_puzzles.length : 0;

  let active = HUB_STAGES[0];
  for (const st of HUB_STAGES) {
    if (frags >= st.minFragments) active = st;
  }

  return {
    ...active,
    fragmentsCount: frags,
    missionsDone,
    puzzlesDone,
    restorationPct: Math.min(100, Math.round(((frags * 10 + Math.min(14, missionsDone) * 1.5 + Math.min(7, puzzlesDone) * 1.5) / 101.5) * 100)),
    architectReady: frags >= 7,
    campaignFinished: Boolean(progressState?.architect_defeated)
  };
}

export function renderHubEvolutionSvg(hubState, ownedFragments = []) {
  const fragOrder = [
    { id: 'FRAG_ORIGEM', color: '#00e5ff' },
    { id: 'FRAG_MEMORIA', color: '#fbbf24' },
    { id: 'FRAG_VERDADE', color: '#f59e0b' },
    { id: 'FRAG_MEDO', color: '#c084fc' },
    { id: 'FRAG_LUZ', color: '#fb923c' },
    { id: 'FRAG_ILUSAO', color: '#ff4ecd' },
    { id: 'FRAG_EQUILIBRIO', color: '#2dd4bf' }
  ];
  const lvl = hubState.level || 0;
  const pedestals = fragOrder.map((f, idx) => {
    const x = 34 + idx * 38;
    const lit = ownedFragments.includes(f.id);
    return `
      <rect x="${x - 8}" y="68" width="16" height="18" rx="3" fill="#10203a" stroke="${lit ? f.color : '#334155'}" stroke-width="1.5"/>
      <polygon points="${x},44 ${x + 7},54 ${x},64 ${x - 7},54" fill="${lit ? f.color : '#1e293b'}" fill-opacity="${lit ? '0.9' : '0.45'}" stroke="${lit ? '#ffffff' : '#475569'}" stroke-width="1.2"/>
    `;
  }).join('');

  return `
    <svg viewBox="0 0 300 92" class="hub-evolution-svg" aria-hidden="true">
      <rect x="0" y="0" width="300" height="92" rx="10" fill="rgba(5,12,26,0.7)"/>
      ${lvl >= 1 ? '<path d="M12 78 H288" stroke="#00e5ff" stroke-opacity="0.45" stroke-width="2"/>' : '<path d="M12 78 H95 M185 78 H288" stroke="#475569" stroke-dasharray="4 4" stroke-width="2"/>'}
      ${lvl >= 2 ? '<path d="M44 68 Q150 6 256 68" stroke="#38bdf8" stroke-opacity="0.55" stroke-width="2" fill="none"/>' : ''}
      ${lvl >= 3 ? '<circle cx="150" cy="34" r="24" stroke="#c084fc" stroke-opacity="0.55" stroke-width="2" stroke-dasharray="5 3" fill="none"/>' : ''}
      ${lvl >= 4 ? '<circle cx="150" cy="34" r="14" fill="#ffca28" fill-opacity="0.35" stroke="#ffca28" stroke-width="2"/>' : ''}
      ${pedestals}
    </svg>
  `;
}
