// Mutação temática da arena dos 7 Guardiões nas Fases 2 e 3.
// Preserva sempre rotas seguras alcançáveis sem Dash (ADR-001 intacto).
export function applyBossArenaPhaseMutation({ bossId, worldId, phase, physics }) {
  if (!physics || !phase || phase < 2) return null;

  const special = physics.specialPlatforms || [];
  const moving = physics.movingPlatforms || [];
  let description = null;

  if (worldId === 'W1') {
    for (const sp of special) {
      if (sp.kind === 'conveyor') {
        sp.surfaceSpeed = (sp.surfaceSpeed || 85) * (phase === 2 ? -1.18 : -1.25);
        description = phase === 2 ? 'Esteiras da Câmara invertidas!' : 'Sobrecarga nas esteiras Cybercore!';
      }
    }
  } else if (worldId === 'W2') {
    for (const sp of special) {
      if (sp.kind === 'crumbling') {
        sp.respawnDuration = Math.max(1.8, (sp.respawnDuration || 2.4) - 0.3);
        description = 'Arenito solar em ressonância acelerada!';
      }
    }
  } else if (worldId === 'W3' || worldId === 'W6') {
    for (const m of moving) {
      m.speed = Math.min(2.2, (m.speed || 1.35) * (phase === 2 ? 1.18 : 1.15));
      description = worldId === 'W3' ? 'Plataforma do Tribunal acelerada!' : 'Elevadores holográficos em ritmo neon!';
    }
  } else if (worldId === 'W4') {
    for (const sp of special) {
      if (sp.kind === 'phasing') {
        sp.period = Math.max(2.9, (sp.period || 3.8) - 0.35);
        sp.solidDuration = Math.max(1.8, (sp.solidDuration || 2.3) - 0.18);
        description = 'Altar espectral oscilando entre planos!';
      }
    }
  } else if (worldId === 'W5') {
    for (const sp of special) {
      if (sp.kind === 'bounce') {
        sp.launchSpeed = Math.min(760, (sp.launchSpeed || 690) + 28);
        description = 'Molas solares superenergizadas!';
      }
    }
  } else if (worldId === 'W7') {
    for (const sp of special) {
      if (sp.kind === 'ice') {
        sp.frictionScale = Math.max(0.20, (sp.frictionScale || 0.28) - 0.03);
        description = 'Gelo da Aurora intensificado na arena!';
      }
    }
  } else if (worldId === 'FINAL') {
    for (const m of moving) {
      m.speed = Math.min(2.1, (m.speed || 1.3) * 1.15);
    }
    description = `Núcleo da Eternidade em convergência (Fase ${phase})!`;
  }

  return description ? { bossId, worldId, phase, description } : null;
}
