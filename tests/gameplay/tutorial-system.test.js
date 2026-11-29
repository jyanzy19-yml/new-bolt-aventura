import { describe, expect, it } from 'vitest';
import { TutorialSystem } from '../../src/gameplay/tutorial-system.js';

describe('TutorialSystem', () => {
  const prompts = [
    { id: 'jump', triggerX: 100, text: 'PULAR' },
    { id: 'move', triggerX: 0, text: 'MOVER' },
  ];
  it('orders prompts by trigger and fires each only once', () => {
    const system = new TutorialSystem(prompts);
    const player = { x: 0, width: 20 };
    expect(system.update(player).id).toBe('move');
    player.x = 100;
    expect(system.update(player).id).toBe('jump');
    expect(system.update(player)).toBeNull();
  });
  it('restores completed tutorial prompts from campaign progress', () => {
    const system = new TutorialSystem(prompts);
    system.markAllSeen();
    expect(system.update({ x: 100, width: 20 })).toBeNull();
  });
  it('resets prompt history for a full phase restart', () => {
    const system = new TutorialSystem(prompts);
    const player = { x: 0, width: 20 };
    system.update(player);
    system.reset();
    expect(system.update(player).id).toBe('move');
  });
});
