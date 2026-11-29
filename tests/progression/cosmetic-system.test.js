import { describe, expect, it } from 'vitest';
import { createDefaultCampaignProgress } from '../../src/persistence/campaign-progress.js';
import { COSMETIC_CATALOG } from '../../src/progression/cosmetic-catalog.js';
import { CosmeticSystem } from '../../src/progression/cosmetic-system.js';

function progress(state = createDefaultCampaignProgress()) {
  return { state };
}

describe('CosmeticSystem', () => {
  it('defines nine stable cosmetic IDs and defaults to the original skin', () => {
    const system = new CosmeticSystem(progress());
    expect(COSMETIC_CATALOG).toHaveLength(9);
    expect(system.getSelected().id).toBe('bolt_original');
    expect(system.getCatalog().filter((item) => item.unlocked).map((item) => item.id)).toEqual(['bolt_original']);
  });

  it('unlocks fragment palettes only when their corresponding fragment is owned', () => {
    const state = createDefaultCampaignProgress();
    state.fragments = ['origin', 'truth'];
    const system = new CosmeticSystem(progress(state));
    expect(system.refreshUnlocks()).toEqual(['cybercore_rebuilt', 'truth_noir']);
    expect(system.getCatalog().find((item) => item.id === 'cybercore_rebuilt').unlocked).toBe(true);
    expect(system.getCatalog().find((item) => item.id === 'memory_sands').unlocked).toBe(false);
  });

  it('unlocks the postgame palette only after the Architect is defeated', () => {
    const state = createDefaultCampaignProgress();
    const system = new CosmeticSystem(progress(state));
    expect(system.refreshUnlocks()).not.toContain('architect_temporal');
    state.architect_defeated = true;
    expect(system.refreshUnlocks()).toContain('architect_temporal');
  });

  it('does not allow selecting locked or unknown cosmetics', () => {
    const system = new CosmeticSystem(progress());
    expect(system.select('memory_sands')).toBe(false);
    expect(system.select('not-a-skin')).toBe(false);
    expect(system.select('bolt_original')).toBe(true);
  });

  it('persists selection in the campaign domain and returns the selected palette', () => {
    const state = createDefaultCampaignProgress();
    state.fragments = ['memory'];
    const system = new CosmeticSystem(progress(state));
    system.refreshUnlocks();
    expect(system.select('memory_sands')).toBe(true);
    expect(state.selected_cosmetic).toBe('memory_sands');
    expect(system.getSelectedPalette().core).toBe('#ffd27a');
  });

  it('renders the default palette when a selected ID is still locked', () => {
    const state = createDefaultCampaignProgress();
    state.selected_cosmetic = 'memory_sands';
    const system = new CosmeticSystem(progress(state));
    expect(system.getSelected().id).toBe('bolt_original');
  });

  it('repairs an invalid selected cosmetic without deleting unlocked entries', () => {
    const state = createDefaultCampaignProgress();
    state.unlocked_cosmetics.push('memory_sands');
    state.selected_cosmetic = 'missing';
    const system = new CosmeticSystem(progress(state));
    system.refreshUnlocks();
    expect(state.selected_cosmetic).toBe('bolt_original');
    expect(state.unlocked_cosmetics).toContain('memory_sands');
  });
});
