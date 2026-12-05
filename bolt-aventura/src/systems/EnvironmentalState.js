// Consequências Ambientais persistentes por universo vinculadas a eventos reais da campanha.
// Estados: 'unstable' (inicial) -> 'stabilizing' (puzzle/missão concluída) -> 'restored' (fragmento/guardião).
export const WORLD_CONSEQUENCE_DEFS = Object.freeze({
  W1: {
    unstable: { label: 'Ruínas em Curto', floraBoost: 0.85, creatureBoost: 0.85, glowAlpha: 0.04, npcReaction: 'Os circuitos de Cybercore ainda falham após o Colapso.' },
    stabilizing: { label: 'Condutos Reativados', floraBoost: 1.15, creatureBoost: 1.1, glowAlpha: 0.07, npcReaction: 'Você reativou o barramento! As torres voltaram a emitir luz ciano estável.' },
    restored: { label: 'Cybercore Restaurado', floraBoost: 1.35, creatureBoost: 1.3, glowAlpha: 0.10, npcReaction: 'O Fragmento da Origem trouxe harmonia de volta às estruturas de Cybercore!' }
  },
  W2: {
    unstable: { label: 'Tempestade Solar', floraBoost: 0.85, creatureBoost: 0.85, glowAlpha: 0.04, npcReaction: 'A areia crono cobre os templos desde o Grande Colapso.' },
    stabilizing: { label: 'Obeliscos Alinhados', floraBoost: 1.15, creatureBoost: 1.1, glowAlpha: 0.07, npcReaction: 'Os glifos voltaram a brilhar! O oásis tecnológico está se recuperando.' },
    restored: { label: 'Santuário Dourado Vivo', floraBoost: 1.35, creatureBoost: 1.3, glowAlpha: 0.10, npcReaction: 'As pirâmides solares irradiam memória pura novamente!' }
  },
  W3: {
    unstable: { label: 'Becos sob Névoa', floraBoost: 0.85, creatureBoost: 0.85, glowAlpha: 0.04, npcReaction: 'As luzes da cidade piscam sob a vigilância dos cofres.' },
    stabilizing: { label: 'Holofotes Clarificados', floraBoost: 1.15, creatureBoost: 1.1, glowAlpha: 0.07, npcReaction: 'As contradições foram expostas e as vias de Speakeasy estão mais seguras.' },
    restored: { label: 'Verdade Revelada', floraBoost: 1.35, creatureBoost: 1.3, glowAlpha: 0.10, npcReaction: 'A névoa dissipou! Os habitantes voltaram a circular livremente.' }
  },
  W4: {
    unstable: { label: 'Eclipse Instável', floraBoost: 0.85, creatureBoost: 0.85, glowAlpha: 0.04, npcReaction: 'As sombras tornam até a pedra instável por aqui.' },
    stabilizing: { label: 'Runas Equilibradas', floraBoost: 1.15, creatureBoost: 1.1, glowAlpha: 0.07, npcReaction: 'As runas luminosas contiveram a bruma mais densa das catacumbas.' },
    restored: { label: 'Clareira Espectral', floraBoost: 1.35, creatureBoost: 1.3, glowAlpha: 0.10, npcReaction: 'Mesmo nas torres sombrias, a luz das criaturas guia os viajantes.' }
  },
  W5: {
    unstable: { label: 'Crepúsculo Nublado', floraBoost: 0.85, creatureBoost: 0.85, glowAlpha: 0.04, npcReaction: 'Os aquedutos perderam o brilho dos prismas solares.' },
    stabilizing: { label: 'Farol Reaceso', floraBoost: 1.15, creatureBoost: 1.1, glowAlpha: 0.07, npcReaction: 'O reflexo dos prismas aqueceu novamente as muralhas do reino!' },
    restored: { label: 'Reino Dourado Pleno', floraBoost: 1.35, creatureBoost: 1.3, glowAlpha: 0.10, npcReaction: 'Os pássaros solares retornaram em bando ao Bastião da Luz!' }
  },
  W6: {
    unstable: { label: 'Interferência Neon', floraBoost: 0.85, creatureBoost: 0.85, glowAlpha: 0.04, npcReaction: 'Projeções corrompidas confundem todos na avenida.' },
    stabilizing: { label: 'Hologramas Sincronizados', floraBoost: 1.15, creatureBoost: 1.1, glowAlpha: 0.07, npcReaction: 'Os painéis holográficos finalmente exibem rotas nítidas!' },
    restored: { label: 'Horizonte Sintético Claro', floraBoost: 1.35, creatureBoost: 1.3, glowAlpha: 0.10, npcReaction: 'A ilusão cedeu lugar a um espetáculo de luz em equilíbrio.' }
  },
  W7: {
    unstable: { label: 'Nevasca Temporal', floraBoost: 0.85, creatureBoost: 0.85, glowAlpha: 0.04, npcReaction: 'As oscilações da aurora congelaram os terminais metropolitanos.' },
    stabilizing: { label: 'Aurora Calibrada', floraBoost: 1.15, creatureBoost: 1.1, glowAlpha: 0.07, npcReaction: 'Os sinais dimensionais estão estáveis — quase prontos para o Núcleo!' },
    restored: { label: 'Nova York em Harmonia', floraBoost: 1.35, creatureBoost: 1.3, glowAlpha: 0.10, npcReaction: 'A aurora boreal brilha em equilíbrio perfeito sobre a cidade!' }
  }
});

const WORLD_FRAG = {
  W1: 'FRAG_ORIGEM',
  W2: 'FRAG_MEMORIA',
  W3: 'FRAG_VERDADE',
  W4: 'FRAG_MEDO',
  W5: 'FRAG_LUZ',
  W6: 'FRAG_ILUSAO',
  W7: 'FRAG_EQUILIBRIO'
};

export function computeWorldEnvironmentalStatus(worldId, progressState) {
  const wid = WORLD_CONSEQUENCE_DEFS[worldId] ? worldId : 'W1';
  const frags = progressState?.fragments || [];
  const puzzles = progressState?.solved_puzzles || [];
  const missions = progressState?.completed_missions || [];
  const completed = progressState?.completed_level_ids || [];

  let status = 'unstable';
  if (frags.includes(WORLD_FRAG[wid]) || completed.includes(wid === 'W4' ? 'W4-L12' : `${wid}-L6`) || (wid === 'W4' && completed.includes('W4-L9'))) {
    status = 'restored';
  } else if (puzzles.includes(`PUZ_${wid}`) || missions.some((m) => m.startsWith(`MIS_${wid}_`))) {
    status = 'stabilizing';
  }

  return {
    worldId: wid,
    status,
    ...WORLD_CONSEQUENCE_DEFS[wid][status]
  };
}
