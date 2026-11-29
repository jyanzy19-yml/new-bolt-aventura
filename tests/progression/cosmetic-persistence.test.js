import { describe, expect, it } from 'vitest';
import { CampaignProgress } from '../../src/persistence/campaign-progress.js';
import { SaveSystem } from '../../src/persistence/save-system.js';
import { CosmeticSystem } from '../../src/progression/cosmetic-system.js';

function memoryStorage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  };
}

describe('Cosmetic persistence integration', () => {
  it('restores unlocked and selected cosmetics from CampaignProgress', async () => {
    const storage = memoryStorage();
    const save = new SaveSystem({ storageAdapter: storage });
    const campaign = new CampaignProgress(save, () => ['W1-L1']);
    await campaign.load();
    campaign.state.fragments.push('memory');
    const cosmetics = new CosmeticSystem(campaign);
    expect(cosmetics.refreshUnlocks()).toContain('memory_sands');
    expect(cosmetics.select('memory_sands')).toBe(true);
    await campaign.persist();

    const restoredCampaign = new CampaignProgress(new SaveSystem({ storageAdapter: storage }), () => ['W1-L1']);
    await restoredCampaign.load();
    const restoredCosmetics = new CosmeticSystem(restoredCampaign);
    restoredCosmetics.refreshUnlocks();
    expect(restoredCampaign.state.unlocked_cosmetics).toContain('memory_sands');
    expect(restoredCosmetics.getSelected().id).toBe('memory_sands');
  });
});
