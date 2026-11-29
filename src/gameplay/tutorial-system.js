/** Ordered, one-shot tutorial prompts driven by the player's horizontal progress. */
export class TutorialSystem {
  constructor(prompts = []) {
    this.prompts = [...prompts].sort((a, b) => a.triggerX - b.triggerX);
    this.seenIds = new Set();
    this.currentPrompt = null;
  }
  update(player) {
    const progressX = player.x + player.width / 2;
    for (const prompt of this.prompts) {
      if (this.seenIds.has(prompt.id) || progressX < prompt.triggerX) continue;
      this.seenIds.add(prompt.id);
      this.currentPrompt = prompt;
      return prompt;
    }
    return null;
  }
  markAllSeen() {
    for (const prompt of this.prompts) this.seenIds.add(prompt.id);
    this.currentPrompt = null;
  }
  reset() {
    this.seenIds.clear();
    this.currentPrompt = null;
  }
}
