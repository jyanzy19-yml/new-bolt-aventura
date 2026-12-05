import {
  GAME_STATES,
  HIT_STOP_KILL_SEC,
  HIT_STOP_BOSS_PHASE_SEC
} from '../core/constants.js';
import { evaluateExpeditions } from '../systems/ExpeditionSystem.js';
import { applyBossArenaPhaseMutation } from '../gameplay/enemies/BossArenaMutator.js';
import { getEnemyArchetype } from '../gameplay/enemies/EnemyArchetypes.js';

/**
 * Conecta os eventos do EventBus de gameplay aos sistemas de áudio, partículas,
 * câmera, sinergias, tutorial, narrativa e persistência, mantendo Game.js coeso.
 */
export function wireGameplayEvents(game) {
  const { events } = game;

  events.on('nexo:phaseShield', ({ x, y }) => {
    game.particles.burst(x, y, { count: 16, color: '#38bdf8', speed: 160, life: 0.35 });
    game.particles.spawnText(x, y - 22, 'ESCUDO DE FASE!', '#7dd3fc');
  });

  events.on('nexo:overcharge', ({ x, y }) => {
    game.particles.burst(x, y, { count: 18, color: '#ffca28', speed: 185, life: 0.36 });
    game.particles.spawnText(x, y - 22, 'SOBRECARGA CRONO!', '#fde047');
  });

  events.on('nexo:pulse', ({ x, y, radius }) => {
    game.synergy.onNexoEmp(game.enemies, x, y, radius || 175);
    game.combat.interceptEnemyProjectilesInRadius?.(x, y, radius || 175, events);
    game.destructibles?.onNexoEmp?.(x, y, radius || 175, events);
    game.tutorialDirector.recordEvent('nexo:pulse', { x, y });
    game.camera.shake(5, 0.16);
    game.particles.burst(x, y, { count: 16, color: '#00e5ff', speed: 190, life: 0.34 });
    game.particles.spawnText(x, y - 18, 'PULSO CRONO!', '#00e5ff');
    const nearTerminal = (game.interactions?.npcs || []).find((n) => n.isPuzzleTerminal && Math.hypot(n.x - x, n.y - y) <= (radius || 175) + 45);
    if (nearTerminal && game.nexo) {
      game.audio.playSfx?.('puzzle_scan');
      game.nexo.say('Terminal detectado! Toque em INT para analisarmos o mecanismo juntos!', { durationSec: 3.0, stepLabel: 'NEXO · SENSOR', expression: 'alert_smile' });
    }
  });

  events.on('player:footstep', ({ x, y, facing }) => {
    const surface = game.currentTheme?.surfaceMaterial || 'metal';
    if (game.audio.playSurfaceStep) game.audio.playSurfaceStep(surface, { volumeScale: 0.48 });
    else game.audio.playSfx('footstep', { volumeScale: 0.45 });
    if (!game.perf.lowParticleMode) {
      const dustCol = game.currentTheme?.dustColor || '#94a3b8';
      game.particles.burst(x - facing * 4, y - 2, { count: 2, color: dustCol, speed: 38, life: 0.14 });
    }
  });

  events.on('player:skid', ({ x, y }) => {
    game.audio.playSfx('skid', { volumeScale: 0.55 });
    game.particles.burst(x, y - 2, { count: 4, color: '#cbd5e1', speed: 65, life: 0.16 });
  });

  events.on('enemy:alert', ({ id, x, y }) => {
    game.audio.playPositionalSfx?.('alert', x, y, game.player.x, game.player.y, 460);
    for (const ally of game.enemies || []) {
      if (ally.id !== id) {
        ally.notifySquadAlert?.(game.player.x + game.player.w * 0.5, x, y);
      }
    }
  });

  events.on('player:groundSlamStart', ({ x, y }) => {
    game.audio.playSfx('dash');
    game.particles.burst(x, y, { count: 10, color: '#00e5ff', speed: 140, life: 0.22 });
  });

  events.on('player:groundSlam', ({ x, y, radius, damage }) => {
    game.audio.playSfx('crumble');
    game.camera.shake(9, 0.22);
    game.particles.burst(x, y - 4, { count: 24, color: '#ffca28', speed: 240, gravity: 240, life: 0.36 });
    game.particles.spawnText(x, y - 26, 'QUEDA SÍSMICA!', '#ffca28', { scale: 1.08 });
    game.destructibles?.onGroundSlam?.(x, y, radius || 138, events);
    for (const en of game.enemies || []) {
      if (en.dead) continue;
      const ex = en.x + en.w * 0.5;
      const ey = en.y + en.h * 0.5;
      if (Math.hypot(ex - x, ey - y) <= (radius || 138)) {
        en.takeDamage(damage || 28, { armorBreak: true, sourceX: x }, events);
        en.vy = -210;
      }
    }
    if (game.boss && !game.boss.dead) {
      const bx = game.boss.x + game.boss.w * 0.5;
      const by = game.boss.y + game.boss.h * 0.5;
      if (Math.hypot(bx - x, by - y) <= (radius || 138) + 28) {
        game.boss.takeDamage(Math.round((damage || 28) * 0.9), { armorBreak: true }, events);
      }
    }
  });

  events.on('tutorial:stepComplete', ({ stepId, gateX, gateY }) => {
    game.progress.recordTutorialStep(stepId);
    game.progress.persist().catch((err) => console.warn('[GameplayEventBridge] Falha assíncrona:', err?.message || err));
    game.audio.playSfx('checkpoint');
    game.nexo.react('cheer', 1.3);
    game.particles.burst(gateX, gateY, { count: 16, color: '#2ee59d', speed: 175, life: 0.32 });
    game.particles.spawnText(gateX, gateY - 18, 'ETAPA CONCLUÍDA!', '#2ee59d');
  });

  events.on('player:jump', ({ x, y, double }) => {
    game.tutorialDirector.recordEvent('player:jump', { double });
    game.audio.playSfx(double ? 'double_jump' : 'jump');
    game.audio.playBoltVoice?.(game.progress.state.selected_cosmetic, double ? 'double_jump' : 'jump');
    game.particles.burst(x, y, { count: double ? 11 : 6, color: double ? '#ffca28' : '#00e5ff', speed: 120 });
  });

  events.on('player:wallSlide', ({ x, y }) => {
    if (!game.perf.lowParticleMode) {
      const col = game.currentTheme?.dustColor || '#7dd3fc';
      game.particles.burst(x, y, { count: 3, color: col, speed: 52, life: 0.17 });
      game.particles.burst(x, y - 6, { count: 2, color: '#00e5ff', speed: 36, life: 0.12 });
    }
  });

  events.on('player:wallJump', ({ x, y, dir }) => {
    game.tutorialDirector.recordEvent('player:wallJump', { dir });
    game.audio.playSfx('double_jump');
    game.audio.playBoltVoice?.(game.progress.state.selected_cosmetic, 'wall_jump');
    game.particles.burst(x - dir * 8, y, { count: 10, color: '#00e5ff', speed: 145, life: 0.22 });
  });

  events.on('synergy:triggered', ({ kind, x, y }) => {
    const label = kind === 'resonance' ? 'RESSONÂNCIA +25%!' : (kind === 'impulse' ? 'DISPARO DE IMPULSO!' : 'CONTRA-PULSO!');
    const col = kind === 'resonance' ? '#00e5ff' : (kind === 'impulse' ? '#fde047' : '#38bdf8');
    game.particles.burst(x, y, { count: 12, color: col, speed: 170, life: 0.28 });
    game.particles.spawnText(x, y - 22, label, col, { scale: 1.05 });
    game.banter.onSynergyTriggered(kind, game.nexo);
  });

  events.on('setpiece:started', ({ def }) => {
    game.cinematic.showDiscoveryBanner(def.name, 'Evento Ambiental Ativo', def.color);
    game.banter.onSetPieceStarted(def.callout, game.nexo);
  });

  events.on('mastery:ring', ({ x, y, count, total }) => {
    game.audio.playSfx('crystal');
    game.particles.burst(x, y, { count: 10, color: '#00e5ff', speed: 150, life: 0.25 });
    game.particles.spawnText(x, y - 16, `ANEL ${count}/${total}`, '#ffca28');
  });

  events.on('mastery:completed', async ({ levelId, x, y, crystalsReward }) => {
    game.audio.playSfx('victory');
    const isNew = game.progress.recordMasteryTrial(levelId, crystalsReward);
    await game.progress.persist();
    game.particles.burst(x, y, { count: 22, color: '#ffca28', speed: 210, life: 0.42 });
    game.cinematic.showDiscoveryBanner('Domínio dos Anéis Crono!', isNew ? `+${crystalsReward} Cristais Crono` : 'Percurso impecável!', '#ffca28');
    game.nexo.say('Que travessia espetacular, BOLT! Domínio absoluto no ar!', { durationSec: 3.0, expression: 'cheer' });
  });

  events.on('player:dash', ({ x, y }) => {
    game.synergy.onPlayerDash();
    game.tutorialDirector.recordEvent('player:dash', { x, y });
    game.audio.playSfx('dash');
    game._vibrate(12);
    game.camera.shake(4, 0.1);
    game.particles.burst(x, y, { count: 14, color: '#ffca28', speed: 175, gravity: 40 });
  });

  events.on('player:land', ({ x, y }) => {
    const surface = game.currentTheme?.surfaceMaterial || 'metal';
    if (game.audio.playSurfaceLand) game.audio.playSurfaceLand(surface, { volumeScale: 0.82 });
    else game.audio.playSfx('land');
    game.particles.burst(x, y, { count: 5, color: game.currentTheme?.dustColor || '#cbd5e1', speed: 80, life: 0.18 });
  });

  events.on('player:shieldAbsorb', ({ x, y }) => {
    game.audio.playSfx('shield_absorb');
    game.camera.shake(6, 0.16);
    game.particles.burst(x, y, { count: 16, color: '#38bdf8', speed: 200 });
    game.particles.spawnText(x, y - 24, 'CONTRA-PULSO!', '#7dd3fc', { scale: 1.1 });
    let pushed = false;
    for (const en of game.enemies) {
      if (en.dead) continue;
      const ex = en.x + en.w * 0.5;
      if (Math.hypot(ex - x, (en.y + en.h * 0.5) - y) <= 150) {
        en.vx = (ex >= x ? 1 : -1) * 260;
        pushed = true;
      }
    }
    if (pushed) game.banter.onSynergyTriggered('counter_pulse', game.nexo);
  });

  events.on('player:hurt', ({ amount, killed }) => {
    game.combo?.onPlayerHurt?.();
    game.audio.playSfx('hurt');
    game.audio.playBoltVoice?.(game.progress.state.selected_cosmetic, 'hurt');
    game._vibrate(killed ? [24, 30, 36] : 22);
    game.camera.shake(9, 0.22);
    game.particles.burst(game.player.x + 14, game.player.y + 20, { count: 14, color: '#ff4d6d', speed: 180 });
    if (amount < 500) {
      game.particles.spawnText(game.player.x + 14, game.player.y - 10, `-${amount}`, '#ff4d6d');
    }
    if (killed && game.state === GAME_STATES.PLAYING) {
      game.state = GAME_STATES.DEFEAT;
      game.audio.stopMusic();
      game.audio.stopAmbience();
      game.combat.setAutoFire(false, events);
      game.input.clearAllState();
      game.touchControls.resetAll();
      game.ui.setTouchVisible(false);
      game.ui.renderDefeat(game.currentLevel, Boolean(game.progress.state.active_checkpoint_id));
    }
  });

  events.on('platform:bounce', ({ x, y }) => {
    game.audio.playSfx('bounce');
    game.particles.burst(x, y, { count: 12, color: '#fde047', speed: 170, gravity: 120 });
  });

  events.on('platform:crumble', ({ x, y }) => {
    game.audio.playSfx('crumble');
    game.particles.burst(x, y, { count: 12, color: '#d97706', speed: 140, gravity: 320 });
  });

  events.on('door:unlocked', ({ door }) => {
    game.audio.playSfx('unlock');
    game.camera.shake(5, 0.15);
    game.particles.burst(door.x + door.w * 0.5, door.y + door.h * 0.5, { count: 18, color: '#fbbf24', speed: 200 });
    game.ui.showToast('Comporta de segurança destravada!', 2200);
  });

  events.on('combat:fire', ({ weaponId }) => {
    game.tutorialDirector.recordEvent('combat:fire', { weaponId });
    game.audio.playSfx(weaponId);
  });

  events.on('combat:impact', ({ x, y, color }) => {
    game.particles.burst(x, y, { count: 5, color, speed: 110, life: 0.18 });
  });

  events.on('combat:intercept', ({ x, y }) => {
    game.audio.playSfx('crystal', { volumeScale: 0.65 });
    game.particles.burst(x, y, { count: 10, color: '#fde047', speed: 145, life: 0.24 });
    game.particles.spawnText(x, y - 12, 'INTERCEPTADO!', '#fde047', { scale: 0.85 });
  });

  events.on('enemy:shieldBlock', ({ x, y }) => {
    game.audio.playSfx('shield_block');
    game.particles.spawnText(x, y - 20, 'ESCUDO (USE LASER)', '#7dd3fc', { life: 0.55, scale: 0.85 });
  });

  events.on('enemy:hurt', ({ x, y, dealt }) => {
    game.audio.playSfx('hit');
    game.particles.burst(x, y, { count: 6, color: '#ffffff', speed: 130, life: 0.2 });
    game.particles.spawnText(x, y - 16, `-${dealt}`, '#fef08a');
  });

  events.on('enemy:killed', ({ archetypeId, x, y }) => {
    game.tutorialDirector.recordEvent('enemy:killed', { archetypeId, x, y });
    game.nexo.react('happy', 1.0);
    game.banter.onEnemyDefeated(game.nexo);
    game.hitStopTimer = Math.max(game.hitStopTimer, HIT_STOP_KILL_SEC);
    game.progress.recordEnemyEncounter(archetypeId);
    const def = getEnemyArchetype(archetypeId);
    const baseCryst = def?.crystalReward || 2;
    const comboInfo = game.combo ? game.combo.registerKill(baseCryst) : { count: 1, multiplier: 1, bonusCrystals: 0 };
    const totalCryst = baseCryst + comboInfo.bonusCrystals;
    game.progress.addCrystals(totalCryst);
    game.collectibles?.recordBonusCrystals?.(totalCryst);
    if (comboInfo.count >= 2) {
      game.particles.spawnText(x, y - 34, `COMBO x${comboInfo.count} (+${totalCryst} ◈)`, '#ffca28', { scale: 1.05 });
    } else if (def?.crystalReward) {
      game.particles.spawnText(x, y - 24, `+${totalCryst} ◈`, '#00e5ff', { scale: 0.95 });
    }
    if (def?.tier === 'elite' && game.player && !game.player.health.dead) {
      const healed = game.player.health.heal(20);
      if (healed > 0) game.particles.spawnText(x, y - 48, `ELITE +${healed} HP`, '#2ee59d', { scale: 0.95 });
    }
    game.particles.burst(x, y, { count: def?.tier === 'elite' ? 28 : 18, color: '#ffca28', speed: 220, life: 0.38 });
  });

  events.on('boss:hurt', ({ x, y, dealt, critical }) => {
    game.audio.playSfx(critical ? 'crit' : 'hit');
    game.particles.burst(x, y, { count: critical ? 12 : 8, color: critical ? '#2ee59d' : '#00e5ff', speed: 170 });
    game.particles.spawnText(
      x,
      y - 26,
      critical ? `CRÍTICO -${dealt}` : `-${dealt}`,
      critical ? '#2ee59d' : '#ffffff',
      { scale: critical ? 1.15 : 1.0 }
    );
  });

  events.on('boss:phaseChange', ({ id, phase }) => {
    game.hitStopTimer = Math.max(game.hitStopTimer, HIT_STOP_BOSS_PHASE_SEC);
    game.audio.playSfx('boss_phase');
    game.camera.shake(10, 0.3);
    const mutation = applyBossArenaPhaseMutation({
      bossId: id,
      worldId: game.currentLevel?.world_id,
      phase,
      physics: game.physics
    });
    game.ui.showToast(mutation ? `FASE ${phase}: ${mutation.description}` : `Guardião entrou na FASE ${phase}!`, 2400);
  });

  events.on('boss:defeated', (payload) => {
    game._handleBossDefeated(payload);
  });

  events.on('w4:subbossAwaken', ({ def }) => {
    game.camera?.triggerCinematicFocus?.({ duration: 1.25, zoom: 1.05 });
    game.cinematic?.showDiscoveryBanner?.(def.name, 'Guardião Secundário Despertou!', def.color || '#f43f5e');
    game.audio.playSfx('w4_roar');
    game.ui.showToast(`CHEFE SECUNDÁRIO: ${def.name}!`, 2600);
    if (def.introLines?.length && game.state === GAME_STATES.PLAYING) {
      game.state = GAME_STATES.DIALOGUE;
      game.dialogue.open({ speaker: def.name, status: 'CANON', lines: def.introLines });
    }
  });

  events.on('w4:subbossDefeated', async ({ boss, def }) => {
    game.audio.playSfx('victory');
    game.camera.shake(10, 0.35);
    game.particles.burst(boss.x + boss.w * 0.5, boss.y + boss.h * 0.5, { count: 30, color: def.accent, speed: 250, life: 0.5 });
    game.progress.addCrystals(def.crystalReward || 60);
    game.collectibles?.recordBonusCrystals?.(def.crystalReward || 60);
    if (game.progress.state) {
      game.progress.state.w4_defeated_subbosses = [...new Set([...(game.progress.state.w4_defeated_subbosses || []), def.id])];
      await game.progress.persist();
    }
    if (def.defeatLines?.length && game.state === GAME_STATES.PLAYING) {
      game.state = GAME_STATES.DIALOGUE;
      game.dialogue.open({ speaker: def.name, status: 'CANON', lines: def.defeatLines });
    }
  });

  events.on('checkpoint:activated', async ({ id, x, y }) => {
    game.audio.playSfx('checkpoint');
    game.particles.burst(x + 16, y + 10, { count: 14, color: '#2ee59d', speed: 160 });
    game.particles.spawnText(x + 16, y - 12, 'CHECKPOINT', '#2ee59d');
    game.ui.showToast('Checkpoint salvo!', 1600);
    if (game.currentLevel) {
      game.progress.setActiveCheckpoint(game.currentLevel.level_id, id);
      await game.progress.persist();
    }
  });

  events.on('collectible:picked', async ({ item, healed, unlockedDoors }) => {
    if (item.kind === 'crystal') {
      game.audio.playSfx('crystal');
      game.progress.addCrystals(item.value || 1);
      game.particles.burst(item.x + 8, item.y + 8, { count: 7, color: '#00e5ff', speed: 110, life: 0.22 });
      game.particles.spawnText(item.x + 8, item.y - 8, `+${item.value || 1}`, '#00e5ff', { scale: 0.88 });
    } else if (item.kind === 'shield') {
      game.audio.playSfx('collect');
      game.particles.burst(item.x + 10, item.y + 10, { count: 12, color: '#38bdf8', speed: 150 });
      game.particles.spawnText(item.x + 10, item.y - 12, 'ESCUDO ATIVO', '#7dd3fc');
      game.ui.showToast('Sobrecarga de Escudo ativada (absorve 1 dano)!', 2000);
    } else if (item.kind === 'key') {
      game.audio.playSfx('key');
      game.particles.burst(item.x + 10, item.y + 10, { count: 14, color: '#fbbf24', speed: 160 });
      game.particles.spawnText(item.x + 10, item.y - 12, 'CHAVE!', '#fde68a');
      if (!unlockedDoors) game.ui.showToast('Chave de Acesso obtida!', 1800);
    } else if (item.kind === 'secret') {
      game.audio.playSfx('collect');
      game.particles.burst(item.x + 10, item.y + 10, { count: 16, color: '#ffd700', speed: 170 });
      game.particles.spawnText(item.x + 10, item.y - 14, 'REGISTRO!', '#ffd700');
      game.audio.playBoltVoice?.(game.progress.state.selected_cosmetic, 'secret');
      game.progress.addSecret(item.id, { name: item.name, lore: item.lore });
      const doneM = evaluateExpeditions(game.progress);
      await game.progress.persist();
      if (doneM.length) {
        game.nexo.say(`Expedição concluída: ${doneM[0].title}!`, { durationSec: 3.0, expression: 'cheer' });
        game.ui.showToast(`Expedição concluída: ${doneM[0].title}!`, 2500);
      }
      game.ui.showToast(`Registro coletado: ${item.name}`, 2600);
    } else {
      game.audio.playSfx('collect');
      game.particles.burst(item.x + 10, item.y + 10, { count: 10, color: '#2ee59d', speed: 140 });
      game.particles.spawnText(item.x + 10, item.y - 10, `+${healed || item.amount || 35} HP`, '#2ee59d');
    }
  });

  events.on('chest:opened', async ({ chest }) => {
    const cx = chest.x + chest.w * 0.5;
    const cy = chest.y + chest.h * 0.5;
    game.audio.playSfx('chest_open');
    game.camera.shake(4, 0.14);
    const isNew = game.progress.recordChestOpened(chest.id, chest.rewardCrystals);
    if (isNew) {
      game.collectibles?.recordBonusCrystals?.(chest.rewardCrystals);
      await game.progress.persist();
    }
    game.particles.burst(cx, cy, { count: 24, color: '#ffca28', speed: 210, life: 0.45 });
    game.particles.burst(cx, cy, { count: 14, color: '#00e5ff', speed: 170, life: 0.38 });
    game.particles.spawnText(cx, cy - 22, isNew ? `BAÚ CRONO +${chest.rewardCrystals} ◈` : 'BAÚ ABERTO', '#ffca28', { scale: 1.1 });
    game.nexo?.say?.('Baú Crono aberto! Esses cristais vão turbinar nossas armas na Loja!', { durationSec: 2.8, stepLabel: 'NEXO', expression: 'cheer' });
  });

  events.on('crate:broken', ({ crate }) => {
    const cx = crate.x + crate.w * 0.5;
    const cy = crate.y + crate.h * 0.5;
    game.audio.playSfx('crate_break');
    game.particles.burst(cx, cy, { count: 14, color: '#94a3b8', speed: 165, gravity: 280, life: 0.35 });
    if (crate.dropKind === 'heal') {
      const healed = game.player.health.heal(crate.dropValue || 15);
      game.particles.spawnText(cx, cy - 14, `+${healed || 15} HP`, '#2ee59d');
    } else {
      const amt = crate.dropValue || 4;
      game.progress.addCrystals(amt);
      game.collectibles?.recordBonusCrystals?.(amt);
      game.particles.spawnText(cx, cy - 14, `+${amt} ◈`, '#00e5ff');
    }
  });

  events.on('relay:energized', async ({ relay }) => {
    const rx = relay.x + relay.w * 0.5;
    const ry = relay.y + 12;
    game.audio.playSfx('puzzle_scan');
    const isNew = game.progress.recordRelayEnergized(relay.id, relay.rewardCrystals);
    if (isNew) {
      game.collectibles?.recordBonusCrystals?.(relay.rewardCrystals);
      await game.progress.persist();
    }
    game.particles.burst(rx, ry, { count: 18, color: '#00e5ff', speed: 185, life: 0.36 });
    game.particles.spawnText(rx, ry - 20, isNew ? `RELÉ ATIVO +${relay.rewardCrystals} ◈` : 'RELÉ ATIVO!', '#00e5ff');
    game.nexo?.say?.('Relé diegético energizado! O terminal de puzzle à frente está conectado!', { durationSec: 3.0, stepLabel: 'NEXO · RELÉ', expression: 'happy' });
  });
}
