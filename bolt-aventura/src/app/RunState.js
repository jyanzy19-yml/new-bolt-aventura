import { GAME_STATES, HIT_STOP_BOSS_PHASE_SEC } from '../core/constants.js';
import { BossEntity } from '../gameplay/enemies/BossSystem.js';
import { BOSS_DIALOGUES } from '../narrative/StoryData.js';

const GUARDIAN_REWARDS = Object.freeze({
  boss_w1_guardian: 40,
  boss_w2_guardian: 45,
  boss_w3_guardian: 50,
  boss_w4_guardian: 55,
  boss_w5_guardian: 60,
  boss_w6_guardian: 65,
  boss_w7_guardian: 70,
  boss_final_architect: 100
});

export class RunState {
  constructor(game) {
    this.game = game;
  }

  respawnAtCheckpoint() {
    const g = this.game;
    if (!g.currentLevel) return;
    g.ui.hideScreens();
    g.combat.reset();
    g.encounters.reset();
    g.particles.clear();
    g.physics.resetTransientGeometry();
    g.hitStopTimer = 0;
    g.slowMoTimer = 0;
    g.timeScale = 1.0;
    g.fadeAlpha = 0;

    const rp = g.checkpoints.respawnPoint;
    g.player.spawnAt(rp.x, rp.y, true, { physicsWorld: g.physics });
    g.nexo.snapToPlayer(g.player);
    g.nexo.clearSpeech();
    g.banter.resetForLevel();
    g.cinematic.reset();
    g.synergy.postDashTimer = 0;
    g.synergy.empMarked.clear();
    g.combo.reset();

    g.hazards.resetTimers();
    for (const enemy of g.enemies) {
      if (!enemy.dead && Math.hypot(enemy.x - rp.x, enemy.y - rp.y) < 150) {
        enemy.resetToHome();
      }
    }
    g.fadeAlpha = g.settingsStore.values.reduceEffects ? 0.25 : 0.7;

    if (g.boss && !g.boss.dead && g.currentLevel.boss) {
      g.boss = new BossEntity(g.currentLevel.boss.id, g.currentLevel.boss.x, g.currentLevel.boss.y, g.currentLevel.boss.arena);
      if (g.interactions.goalPortal) {
        g.interactions.goalPortal.unlocked = false;
      }
    }
    g.camera.snapTo(g.player);
    g.input.clearAllState();
    g.touchControls.resetAll();
    g.state = GAME_STATES.PLAYING;
    if (g.currentLevel?.audio) { g.audio.startWorldMusic(g.currentLevel.audio.world, g.currentLevel.audio.isBoss, g.assets, g.boss?.id || null); g.audio.startWorldAmbience(g.currentLevel.audio.world, g.assets); }
    g.ui.setTouchVisible(g._shouldShowTouchControls());
  }

  handleBossDefeated({ id, fragmentName }) {
    const g = this.game;
    g.combat.clearEnemyProjectiles();
    g.hitStopTimer = Math.max(g.hitStopTimer, HIT_STOP_BOSS_PHASE_SEC);
    g.slowMoTimer = g.settingsStore.values.reduceEffects ? 0.25 : 0.75;
    g.timeScale = 0.30;
    if (!g.settingsStore.values.reduceEffects) {
      g.camera.shake(12, 0.4);
    }
    g.audio.playSfx('victory');
    const crystalBonus = GUARDIAN_REWARDS[id] || 40;
    g.progress.addCrystals(crystalBonus);
    g.collectibles.recordBonusCrystals(crystalBonus);
    if (g.boss) {
      const bx = g.boss.x + g.boss.w * 0.5;
      const by = g.boss.y + g.boss.h * 0.5;
      const burstCount = g.settingsStore.values.reduceEffects ? 8 : 28;
      g.particles.burst(bx, by, { count: burstCount, color: '#ffd700', speed: 260, life: 0.55 });
      g.particles.burst(bx, by, { count: Math.round(burstCount * 0.65), color: '#00e5ff', speed: 190, life: 0.45 });
      g.particles.spawnText(bx, by - 36, `+${crystalBonus} ◈`, '#ffca28', { scale: 1.25 });
    }
    g.interactions.unlockGoal();
    const worldId = g.currentLevel?.world_id || 'W1';
    const grantedFragId = g.currentLevel?.granted_fragment || null;
    const fragResult = grantedFragId ? (g.progress.grantWorldFragment ? g.progress.grantWorldFragment(grantedFragId) : { granted: true }) : { granted: false, alreadyOwned: false };
    if (fragResult.granted) g.progress.persist?.().catch?.(() => {});
    g.cinematic.showFragmentFlourish(fragmentName, g.currentTheme?.accent || '#ffca28', { worldId, isNew: fragResult.granted || !fragResult.alreadyOwned });
    g.ui.showToast(fragResult.alreadyOwned ? `${fragmentName} já registrado! Atravesse o Portal!` : `${fragmentName} conquistado e registrado!`, 3800);

    const vicDlg = BOSS_DIALOGUES[id]?.victory;
    if (vicDlg && g.state === GAME_STATES.PLAYING) {
      g.state = GAME_STATES.DIALOGUE;
      g.input.clearAllState();
      g.touchControls.resetAll();
      g.dialogue.open(vicDlg);
    }
  }

  async unlockAllContent() {
    const g = this.game;
    const res = g.progress.unlockAllContent();
    await g.progress.persist();
    g.audio.playSfx('victory');
    g.ui.showToast('Modo QA: todos os mundos, fases, Batalha Final e skins foram liberados!', 2800);
    return res;
  }
}
