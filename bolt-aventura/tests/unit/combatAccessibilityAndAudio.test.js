import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ENEMY_ARCHETYPES } from '../../src/gameplay/enemies/EnemyArchetypes.js';
import { BoltController } from '../../src/gameplay/player/BoltController.js';
import { AudioManager } from '../../src/audio/AudioManager.js';
import { BALANCE_CONFIG } from '../../src/config/BalanceConfig.js';

const ROOT = process.cwd();

test('Todos os 56 arquétipos possuem telegraph >= 0.4s e BOLT possui invulnerabilidade pós-dano ativa', () => {
  const entries = Object.entries(ENEMY_ARCHETYPES);
  assert.equal(entries.length, 84);
  for (const [id, def] of entries) {
    assert.ok(def.telegraphSec >= 0.4, `Arquétipo ${id} possui telegraphSec < 0.4 (${def.telegraphSec})`);
  }
  assert.ok(BALANCE_CONFIG.player.invulnerabilitySec >= 0.8);
  const bolt = new BoltController(100, 300);
  assert.equal(bolt.applyDamage(15, 200).dealt, 15);
  assert.equal(bolt.applyDamage(15, 200).dealt, 0);
});

test('Música Dark Fantasy (W4) usa music_w4.mp3 (0:00-1:05) em loop contínuo e aplica ducking em diálogos', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const w4Music = manifest.worlds.W4.find((it) => it.id === 'music_w4');
  assert.ok(w4Music && w4Music.src === './assets/audio/music_w4.mp3');
  const mp3Path = path.join(ROOT, 'assets/audio/music_w4.mp3');
  assert.equal(fs.existsSync(mp3Path), true);
  const mp3Bytes = fs.readFileSync(mp3Path);
  assert.ok(mp3Bytes.length > 1200000 && mp3Bytes[0] === 0xFF && (mp3Bytes[1] & 0xE0) === 0xE0);

  const targets = [];
  let createdSrc = null;
  let adaptiveStopped = 0;
  const makeGain = () => ({
    gain: { value: 1, setTargetAtTime: (v) => targets.push(v), setValueAtTime() {}, linearRampToValueAtTime() {}, cancelScheduledValues() {} },
    connect() {}
  });
  const audio = new AudioManager();
  audio.ctx = {
    currentTime: 2.0,
    state: 'running',
    createGain: makeGain,
    createBufferSource: () => {
      createdSrc = { buffer: null, loop: false, loopStart: 0, loopEnd: 0, connect() {}, start() {}, stop() {} };
      return createdSrc;
    }
  };
  audio.musicGain = makeGain();
  const realAdaptiveStop = audio.adaptive.stop.bind(audio.adaptive);
  audio.adaptive.stop = () => { adaptiveStopped++; realAdaptiveStop(); };
  audio.settings.musicVolume = 0.6;
  audio.settings.muted = false;

  audio._musicBuffers.set('W4', { duration: 65.016 });
  try {
    audio.startWorldMusic('W4', false);
    assert.ok(createdSrc && createdSrc.loop === true, 'Música Dark Fantasy deve tocar em loop contínuo');
    assert.equal(createdSrc.loopStart, 0);
    assert.ok(Math.abs(createdSrc.loopEnd - 65.016) < 0.05);
    assert.ok(adaptiveStopped >= 1, 'Trilha completa >= 20s deve silenciar camada procedural sobreposta');

    audio.setDialogueVoiceMute(true);
    assert.ok(targets.at(-1) < 0.2);
    audio.setDialogueVoiceMute(false);
    assert.ok(targets.at(-1) > 0.2);
  } finally {
    audio.stopMusic();
  }
});

test('CanvasRenderer preserva _nexoBubbleCache entre frames e sw.js usa network-first para código', () => {
  const crSrc = fs.readFileSync(path.join(ROOT, 'src/rendering/CanvasRenderer.js'), 'utf8');
  assert.equal((crSrc.match(/this\._nexoBubbleCache\s*=/g) || []).length, 1);
  const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  assert.ok(/bolt-aventura-v1-0-0-rc\d+/.test(swSrc));
  assert.ok(swSrc.includes('isCodeOrManifest'));
});
