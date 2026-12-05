import { GAME_STATES, TUTORIAL_LEVEL_ID, FINAL_BOSS_LEVEL_ID } from '../core/constants.js';
import { CUTSCENES } from '../narrative/StoryData.js';
import { EPILOGUE_CUTSCENE, getStageEndCutscene } from '../narrative/StageCutsceneCatalog.js';
import { computeLevelRank } from '../save/CampaignProgress.js';
import { evaluateExpeditions } from '../systems/ExpeditionSystem.js';
import { SIDE_QUESTS_14 } from '../systems/SideQuestCatalog.js';

/**
 * Coordena os fluxos macro de sessão com proteção anti-corrida assíncrona (`_navSeq`):
 * - 3 Slots independentes (Novo Jogo, Continuar, Apagar Slot isolado)
 * - Continuar -> Slot -> Seleção Obrigatória de Skins -> Hub Central
 * - Loja Permanente de Melhorias no Menu Principal
 */
export class SessionCoordinator {
  constructor(game) {
    this.game = game;
    this._navSeq = 0;
  }

  _nextNavToken() {
    this._navSeq += 1;
    return this._navSeq;
  }

  async enterMenu() {
    const g = this.game;
    const token = this._nextNavToken();
    g.state = GAME_STATES.MENU;
    g.combat.setAutoFire(false, g.events);
    g.input.clearAllState();
    g.touchControls.resetAll();
    g.audio.setDialogueVoiceMute?.(false);
    g.audio.startMenuMusic(g.assets);
    g.ui.setHudVisible(false);
    g.ui.setTouchVisible(false);
    let hasAnySave = g.progress.hasSavedCampaign();
    if (typeof g.progress.getAllSlotSummaries === 'function') {
      const summaries = await g.progress.getAllSlotSummaries();
      if (token !== this._navSeq) return;
      hasAnySave = hasAnySave || summaries.some((s) => s.occupied);
    }
    if (token !== this._navSeq) return;
    g.ui.renderMainMenu(g.progress, { hasAnySave });
  }

  async openNewGameSlots() {
    const g = this.game;
    const token = this._nextNavToken();
    g.state = GAME_STATES.MENU;
    g.ui.setHudVisible(false);
    g.ui.setTouchVisible(false);
    const summaries = await g.progress.getAllSlotSummaries();
    if (token !== this._navSeq) return;
    g.ui.renderSaveSlots(summaries, 'new_game');
  }

  async openContinueSlots() {
    const g = this.game;
    const token = this._nextNavToken();
    const summaries = await g.progress.getAllSlotSummaries();
    if (token !== this._navSeq) return;
    if (!summaries.some((s) => s.occupied)) {
      g.ui.showToast('Nenhuma campanha salva encontrada. Selecione NOVO JOGO.', 2200);
      g.ui.renderMainMenu(g.progress, { hasAnySave: false });
      return;
    }
    g.state = GAME_STATES.MENU;
    g.ui.setHudVisible(false);
    g.ui.setTouchVisible(false);
    g.ui.renderSaveSlots(summaries, 'continue');
  }

  async selectContinueSlot(slotId) {
    const g = this.game;
    const token = this._nextNavToken();
    await g.progress.loadSlot(slotId);
    if (token !== this._navSeq) return;
    await g.assets?.loadSkinSpritesheet?.(g.progress.state.selected_cosmetic || 'bolt_original', { evictOthers: true });
    g._syncEquipmentModifiers();
    g.state = GAME_STATES.MENU;
    g.input.clearAllState();
    g.touchControls.resetAll();
    g.audio.startMenuMusic(g.assets);
    g.ui.setHudVisible(false);
    g.ui.setTouchVisible(false);
    g.ui.renderCosmetics(g.progress, g.progress.state.selected_cosmetic, { continueFlow: true });
  }

  async deleteSaveSlot(slotId, mode = 'new_game') {
    const g = this.game;
    const token = this._nextNavToken();
    await g.progress.deleteSlot(slotId);
    const summaries = await g.progress.getAllSlotSummaries();
    if (token !== this._navSeq) return;
    g.ui.showToast(`SLOT 0${slotId} apagado com segurança.`, 1800);
    if (mode === 'continue' && !summaries.some((s) => s.occupied)) {
      g.ui.renderMainMenu(g.progress, { hasAnySave: false });
    } else {
      g.ui.renderSaveSlots(summaries, mode);
    }
  }

  async confirmSkinAndContinue() {
    const g = this.game;
    const token = this._nextNavToken();
    g.progress.clearRecentlyUnlockedCosmetics?.();
    await g.progress.persist();
    if (token !== this._navSeq) return;
    this.openWorldSelectHub();
  }

  openWeaponShop() {
    const g = this.game;
    this._nextNavToken();
    g.state = GAME_STATES.MENU;
    g.ui.setHudVisible(false);
    g.ui.setTouchVisible(false);
    g.ui.renderWeaponShop(g.progress);
  }

  openWorldSelectHub() {
    const g = this.game;
    this._nextNavToken();
    g.state = GAME_STATES.MENU;
    g.combat.setAutoFire(false, g.events);
    g.input.clearAllState();
    g.touchControls.resetAll();
    g.audio.startMenuMusic(g.assets);
    g.ui.setHudVisible(false);
    g.ui.setTouchVisible(false);
    g.ui.renderLevelSelect(g.progress, g.settingsStore.values);
  }

  openWorldStagesAfterVictory(worldId = null) {
    const g = this.game; this._nextNavToken(); g.state = GAME_STATES.MENU;
    g.combat.setAutoFire(false, g.events); g.input.clearAllState(); g.touchControls.resetAll();
    g.audio.stopMusic(); g.audio.stopAmbience(); g.ui.setHudVisible(false); g.ui.setTouchVisible(false);
    const wid = worldId || g.currentLevel?.world_id || 'W1';
    if (wid === 'FINAL') { g.ui.renderLevelSelect(g.progress, g.settingsStore.values); return; }
    g.ui.renderWorldStages(wid, g.progress, g.settingsStore.values);
  }

  openCredits() {
    const g = this.game;
    this._nextNavToken();
    g.state = GAME_STATES.CREDITS;
    g.ui.setHudVisible(false);
    g.ui.setTouchVisible(false);
    g.ui.renderCredits(g.progress);
  }

  async startNewGame(slotId = null) {
    const g = this.game;
    const token = this._nextNavToken();
    await g.progress.resetNewGame(slotId);
    if (token !== this._navSeq) return;
    g.progress.state.intro_seen = true;
    await g.progress.persist();
    if (token !== this._navSeq) return;
    await g.assets?.loadSkinSpritesheet?.(g.progress.state.selected_cosmetic || 'bolt_original', { evictOthers: true });
    g._syncEquipmentModifiers();

    g.state = GAME_STATES.CUTSCENE;
    g.ui.hideScreens();
    g.ui.setHudVisible(false);
    g.ui.setTouchVisible(false);
    g.audio.setDialogueVoiceMute?.(true);
    await g.cutscene.play(CUTSCENES.opening);
    g.audio.setDialogueVoiceMute?.(false);
    await g.loadAndPlayLevel(TUTORIAL_LEVEL_ID);
  }

  async continueCampaign() {
    const g = this.game;
    if (typeof g.progress.getAllSlotSummaries === 'function') {
      await this.openContinueSlots();
      return;
    }
    const token = this._nextNavToken();
    await g.progress.load();
    if (token !== this._navSeq) return;
    if (!g.progress.hasSavedCampaign()) {
      g.ui.showToast('Nenhuma campanha salva encontrada. Selecione NOVO JOGO.', 2200);
      g.ui.renderMainMenu(g.progress, { hasAnySave: false });
      return;
    }
    this.openWorldSelectHub();
  }

  async handleLevelVictory() {
    const g = this.game;
    if (g.state !== GAME_STATES.PLAYING) return;
    this._nextNavToken();
    g.state = GAME_STATES.VICTORY;
    g.combat.setAutoFire(false, g.events);
    g.input.clearAllState();
    g.touchControls.resetAll();
    g.ui.setTouchVisible(false);
    g.player.animator?.triggerVictory?.();
    g.audio.stopMusic();
    g.audio.stopAmbience();
    g.audio.playSfx('victory');
    g.audio.playBoltVoice?.(g.progress.state.selected_cosmetic, 'victory', { force: true });

    const level = g.currentLevel;
    if (level?.isEcosHub) {
      g.ui.showToast('Retornando do Hub Central para a Seleção de Mundos.', 1800);
      g.state = GAME_STATES.MENU;
      g.ui.setHudVisible(false);
      g.ui.renderLevelSelect(g.progress, g.settingsStore.values);
      return;
    }
    if (level?.isSanctuary) {
      g.ui.showToast(`Retornando do ${level.title} ao Hub.`, 1800);
      g.state = GAME_STATES.MENU;
      g.ui.setHudVisible(false);
      g.ui.renderLevelSelect(g.progress, g.settingsStore.values);
      return;
    }
    if (level?.level_id === TUTORIAL_LEVEL_ID) {
      g.progress.markTutorialCompleted();
      await g.progress.persist();
      g.ui.showToast('Tutorial concluído! Bem-vindo à Seleção de Mundos.', 2200);
      g.state = GAME_STATES.MENU;
      g.ui.setHudVisible(false);
      g.ui.renderLevelSelect(g.progress, g.settingsStore.values);
      return;
    }

    const rank = computeLevelRank({
      elapsedSec: g.elapsedLevelTime,
      parTimeSec: level.par_time_sec || 75,
      damageTaken: g.player.damageTakenInLevel,
      secretFound: g.collectibles.collectedSecretsInSession.size > 0 || (level.secrets?.length === 0)
    });

    const { nextLevelId } = g.progress.completeLevel(level.level_id, {
      worldId: level.world_id,
      grantedFragment: level.granted_fragment || null,
      rank
    });
    evaluateExpeditions(g.progress);
    for (const q of SIDE_QUESTS_14) {
      if (q.isUnlocked(g.progress.state) && q.isCompleted(g.progress.state)) {
        g.progress.completeSideQuest?.(q.id, q.reward);
      }
    }
    await g.progress.persist();

    if (level.level_id === FINAL_BOSS_LEVEL_ID) {
      g.state = GAME_STATES.CUTSCENE;
      g.audio.setDialogueVoiceMute?.(true);
      await g.cutscene.play(CUTSCENES.finale);
      await g.cutscene.play(EPILOGUE_CUTSCENE);
      g.audio.setDialogueVoiceMute?.(false);
      this.openCredits();
      return;
    }

    const stageEndCs = getStageEndCutscene(level, { rank, grantedFragment: level.granted_fragment || null });
    if (stageEndCs && g.cutscene?.layerEl) {
      g.state = GAME_STATES.CUTSCENE;
      g.audio.setDialogueVoiceMute?.(true);
      await g.cutscene.play(stageEndCs);
      g.audio.setDialogueVoiceMute?.(false);
      g.state = GAME_STATES.VICTORY;
    }

    if (level.granted_fragment && level.world_id && level.world_id !== 'FINAL') {
      g.ui.renderUniverseCleared({
        worldId: level.world_id,
        grantedFragment: level.granted_fragment,
        rank,
        crystalsFound: g.collectibles.crystalsCollectedInSession,
        elapsedSec: g.elapsedLevelTime
      });
      return;
    }

    g.ui.renderVictory({
      level,
      elapsedSec: g.elapsedLevelTime,
      damageTaken: g.player.damageTakenInLevel,
      crystalsFound: g.collectibles.crystalsCollectedInSession,
      secretsFound: g.collectibles.collectedSecretsInSession.size,
      totalSecretsInLevel: level.secrets?.length || 0,
      rank,
      nextLevelId,
      grantedFragment: level.granted_fragment || null
    });
  }
}
