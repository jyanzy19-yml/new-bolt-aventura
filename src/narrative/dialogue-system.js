/**
 * Data-driven dialogue playback. Gameplay owns when a dialogue starts; this
 * system owns line sequencing and emits completion/skip results only.
 */
export class DialogueSystem {
  constructor(dialogues = []) {
    this.dialogues = new Map();
    for (const dialogue of dialogues) {
      if (!dialogue || typeof dialogue.id !== 'string' || !dialogue.id.trim()) {
        throw new TypeError('Dialogue requires a stable non-empty ID.');
      }
      if (typeof dialogue.speakerName !== 'string' || !dialogue.speakerName.trim()) {
        throw new TypeError(`Dialogue ${dialogue.id} must declare a speakerName.`);
      }
      if (!Array.isArray(dialogue.lines) || dialogue.lines.length === 0) {
        throw new TypeError(`Dialogue ${dialogue.id} must contain at least one line.`);
      }
      if (this.dialogues.has(dialogue.id)) throw new Error(`Duplicate dialogue ID: ${dialogue.id}`);
      const lineIds = new Set();
      for (const line of dialogue.lines) {
        if (!line || typeof line.id !== 'string' || !line.id.trim()
          || typeof line.text !== 'string' || !line.text.trim()) {
          throw new TypeError(`Dialogue ${dialogue.id} contains an invalid line.`);
        }
        if (lineIds.has(line.id)) throw new Error(`Duplicate line ID in dialogue ${dialogue.id}: ${line.id}`);
        lineIds.add(line.id);
      }
      this.dialogues.set(dialogue.id, dialogue);
    }
    this.activeDialogue = null;
    this.lineIndex = 0;
  }

  start(dialogueId) {
    const dialogue = this.dialogues.get(dialogueId);
    if (!dialogue) return { ok: false, reason: 'unknown_dialogue' };
    if (this.activeDialogue) return { ok: false, reason: 'dialogue_already_active' };
    this.activeDialogue = dialogue;
    this.lineIndex = 0;
    return { ok: true, dialogue, line: this.getCurrentLine() };
  }

  update(input) {
    if (!this.activeDialogue || typeof input?.wasPressed !== 'function'
      || typeof input.consumePressed !== 'function' || !input.wasPressed('interact')) return null;
    input.consumePressed('interact');
    return this.advance();
  }

  advance() {
    if (!this.activeDialogue) return null;
    if (this.lineIndex + 1 < this.activeDialogue.lines.length) {
      this.lineIndex += 1;
      return { completed: false, dialogue: this.activeDialogue, line: this.getCurrentLine() };
    }
    const dialogue = this.activeDialogue;
    this.activeDialogue = null;
    this.lineIndex = 0;
    return { completed: true, skipped: false, dialogue };
  }

  skip() {
    if (!this.activeDialogue) return null;
    const dialogue = this.activeDialogue;
    this.activeDialogue = null;
    this.lineIndex = 0;
    return { completed: true, skipped: true, dialogue };
  }

  cancel() {
    const dialogue = this.activeDialogue;
    this.activeDialogue = null;
    this.lineIndex = 0;
    return dialogue;
  }

  isActive() {
    return this.activeDialogue !== null;
  }

  getCurrentLine() {
    if (!this.activeDialogue) return null;
    return this.activeDialogue.lines[this.lineIndex] ?? null;
  }
}
