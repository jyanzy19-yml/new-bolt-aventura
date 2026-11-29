import { COSMETIC_CATALOG, DEFAULT_COSMETIC_ID } from './cosmetic-catalog.js';

export class CosmeticSystem {
  constructor(campaignProgress, catalog = COSMETIC_CATALOG) {
    if (!campaignProgress?.state || !Array.isArray(catalog)) {
      throw new TypeError('CosmeticSystem requires CampaignProgress and a catalog.');
    }
    this.progress = campaignProgress;
    this.catalog = catalog;
    this.catalogById = new Map(catalog.map((item) => [item.id, item]));
    if (!this.catalogById.has(DEFAULT_COSMETIC_ID)) {
      throw new Error('Cosmetic catalog must include the default cosmetic.');
    }
  }

  refreshUnlocks() {
    const unlocked = new Set(this.progress.state.unlocked_cosmetics);
    const fragments = new Set(this.progress.state.fragments);
    const newlyUnlocked = [];
    for (const item of this.catalog) {
      const condition = item.unlock;
      const eligible = condition.type === 'default'
        || (condition.type === 'fragment' && fragments.has(condition.fragmentId))
        || (condition.type === 'architect_defeated' && this.progress.state.architect_defeated);
      if (eligible && !unlocked.has(item.id)) {
        unlocked.add(item.id);
        newlyUnlocked.push(item.id);
      }
    }
    this.progress.state.unlocked_cosmetics = [...unlocked];
    if (!unlocked.has(this.progress.state.selected_cosmetic)) {
      this.progress.state.selected_cosmetic = DEFAULT_COSMETIC_ID;
    }
    return newlyUnlocked;
  }

  select(cosmeticId) {
    const item = this.catalogById.get(cosmeticId);
    if (!item || !this.progress.state.unlocked_cosmetics.includes(cosmeticId)) return false;
    this.progress.state.selected_cosmetic = cosmeticId;
    return true;
  }

  getSelected() {
    const selectedId = this.progress.state.selected_cosmetic;
    const selected = this.catalogById.get(selectedId);
    return selected && this.progress.state.unlocked_cosmetics.includes(selectedId)
      ? selected : this.catalogById.get(DEFAULT_COSMETIC_ID);
  }

  getSelectedPalette() {
    return this.getSelected().palette;
  }

  getCatalog() {
    const unlocked = new Set(this.progress.state.unlocked_cosmetics);
    return this.catalog.map((item) => ({
      ...item,
      unlocked: unlocked.has(item.id),
      selected: this.progress.state.selected_cosmetic === item.id,
    }));
  }
}
