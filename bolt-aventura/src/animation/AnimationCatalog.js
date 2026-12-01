// Catálogo declarativo multi-frame (RC48):
// 9 spritesheets individuais por skin (assets/sprites/skins/<skinId>.png, 768x1408 RGBA, 8x11 quadros de 96x128)
// compartilhando o mesmo atlas `assets/sprites/bolt-skins-atlas.json`.

export const BOLT_SKIN_PREVIEW_MOVEMENTS = Object.freeze([
  { id: 'idle',        label: '1. Repouso',       clip: 'idle' },
  { id: 'run',         label: '2. Correr',        clip: 'run' },
  { id: 'run_shoot',   label: '3. Correr Atir.',  clip: 'run_shoot' },
  { id: 'jump',        label: '4. Pulo',          clip: 'jump' },
  { id: 'double_jump', label: '5. Pulo Duplo',    clip: 'double_jump' },
  { id: 'fall',        label: '6. Queda',         clip: 'fall' },
  { id: 'land',        label: '7. Aterrissar',    clip: 'land' },
  { id: 'air_control', label: '8. Controle Aéreo',clip: 'air_control' },
  { id: 'dash',        label: '9. Dash',          clip: 'dash' },
  { id: 'wall_jump',   label: '10. Wall Jump',    clip: 'wall_jump' }
]);

function bossesAtlasFrames() {
  return [
    'idle0', 'idle1', 'intro',
    'move0', 'move1', 'dash',
    'jump', 'fall', 'land',
    'telegraph0', 'telegraph1',
    'attack0', 'attack1',
    'phase_shift',
    'vulnerable0', 'vulnerable1'
  ];
}

function bossesAtlasStates() {
  return {
    intro:              { clip: 'intro',              cols: [2, 10, 0],   fps: 6.0,  mode: 'hold_last', loop: false, priority: 75 },
    idle:               { clip: 'idle',               cols: [0, 1],       fps: 4.5,  mode: 'loop',      loop: true,  priority: 10 },
    reposition:         { clip: 'move',               cols: [3, 4],       fps: 8.0,  mode: 'loop',      loop: true,  priority: 20 },
    dash:               { clip: 'dash',               cols: [5, 12, 5],   fps: 16.0, mode: 'loop',      loop: true,  priority: 55 },
    jump:               { clip: 'jump',               cols: [6, 7],       fps: 11.0, mode: 'hold_last', loop: false, priority: 45 },
    fall:               { clip: 'fall',               cols: [7, 1],       fps: 9.0,  mode: 'loop',      loop: true,  priority: 40 },
    land:               { clip: 'land',               cols: [8, 0],       fps: 14.0, mode: 'once',      loop: false, priority: 35 },
    telegraph:          { clip: 'telegraph',          cols: [9, 10],      fps: 10.0, mode: 'loop',      loop: true,  priority: 65 },
    attack:             { clip: 'attack',             cols: [11, 12],     fps: 13.0, mode: 'hold_last', loop: false, priority: 70 },
    signature_cast:     { clip: 'signature_cast',     cols: [10, 11, 12], fps: 14.0, mode: 'hold_last', loop: false, priority: 72 },
    phase_shift:        { clip: 'phase_shift',        cols: [13, 10, 13], fps: 12.0, mode: 'loop',      loop: true,  priority: 88 },
    vulnerable:         { clip: 'vulnerable',         cols: [14, 15],     fps: 6.0,  mode: 'loop',      loop: true,  priority: 60 },
    vulnerable_recover: { clip: 'vulnerable_recover', cols: [15, 0],      fps: 8.0,  mode: 'once',      loop: false, priority: 58 },
    hurt:               { clip: 'hurt',               cols: [15, 14],     fps: 14.0, mode: 'hold_last', loop: false, priority: 82 },
    defeated:           { clip: 'defeated',           cols: [15, 8],      fps: 6.0,  mode: 'hold_last', loop: false, priority: 100 },
    victory_pose:       { clip: 'victory_pose',       cols: [2, 13],      fps: 5.0,  mode: 'loop',      loop: true,  priority: 90 }
  };
}

export const ANIMATION_PIPELINE_SPECS = Object.freeze({
  bolt: {
    atlasId: 'bolt_skins_atlas',
    skinsDir: './assets/sprites/skins/',
    frameWidth: 96,
    frameHeight: 128,
    cols: 8,
    rows: 11,
    pivot: { x: 0.5, y: 0.94 },
    states: {
      // 1. Parar / Repouso (6 quadros na Linha 0: 4 idle + 2 decel)
      idle:         { clip: 'idle',        row: 0, cols: [0, 1, 2, 3],             fps: 5.5,  mode: 'loop',      loop: true,  priority: 10 },
      idle_alt:     { clip: 'idle',        row: 0, cols: [1, 2, 3, 2],             fps: 6.5,  mode: 'once',      loop: false, priority: 12 },
      decel:        { clip: 'decel',       row: 0, cols: [4, 5],                   fps: 10.0, mode: 'hold_last', loop: false, priority: 25 },
      // 2. Correr (8 quadros na Linha 1)
      accel:        { clip: 'run',         row: 1, cols: [1, 2, 3, 4, 5, 6], fps: 12.5, mode: 'loop',      loop: true,  priority: 18, syncGroup: 'locomotion' },
      run:          { clip: 'run',         row: 1, cols: [1, 2, 3, 4, 5, 6], fps: 15.0, mode: 'loop',      loop: true,  priority: 20, syncGroup: 'locomotion' },
      // 3. Correr Atirando (8 quadros na Linha 2 — sincronizados com as pernas da corrida)
      run_shoot:    { clip: 'run_shoot',   row: 2, cols: [1, 2, 3, 4, 5, 6], fps: 15.0, mode: 'loop',      loop: true,  priority: 24, syncGroup: 'locomotion' },
      // 4. Pulo Normal (5 quadros na Linha 3)
      jump_rise:    { clip: 'jump',        row: 3, cols: [0, 1, 2, 3],             fps: 14.0, mode: 'hold_last', loop: false, priority: 40 },
      jump_apex:    { clip: 'jump',        row: 3, cols: [3, 4],                   fps: 10.0, mode: 'hold_last', loop: false, priority: 40 },
      // 5. Pulo Duplo (6 quadros na Linha 4)
      double_jump:  { clip: 'double_jump', row: 4, cols: [0, 1, 2, 3, 4, 5],       fps: 16.0, mode: 'once',      loop: false, priority: 45 },
      // 6. Queda (4 quadros na Linha 5)
      fall:         { clip: 'fall',        row: 5, cols: [0, 1],                   fps: 9.0,  mode: 'loop',      loop: true,  priority: 35 },
      long_fall:    { clip: 'fall',        row: 5, cols: [2, 3],                   fps: 12.0, mode: 'loop',      loop: true,  priority: 36 },
      // 7. Aterrissagem (4 quadros na Linha 6)
      land:         { clip: 'land',        row: 6, cols: [0, 1, 2, 3],             fps: 18.0, mode: 'once',      loop: false, priority: 30 },
      // 8. Controle Aéreo (4 quadros na Linha 7: 0..1 avanço, 2..3 frenagem/inversão)
      air_control:  { clip: 'air_control', row: 7, cols: [0, 1, 2, 3],             fps: 11.0, mode: 'loop',      loop: true,  priority: 38 },
      // 9. Dash ADR-001 (5 quadros na Linha 8)
      dash:         { clip: 'dash',        row: 8, cols: [0, 1, 2, 3, 4],          fps: 22.0, mode: 'hold_last', loop: false, priority: 60 },
      // 10. Wall Jump (6 quadros na Linha 9: 0..2 wall_slide + 3..5 wall_jump)
      wall_slide:   { clip: 'wall_slide',  row: 9, cols: [0, 1, 2],                fps: 10.0, mode: 'loop',      loop: true,  priority: 50 },
      wall_jump:    { clip: 'wall_jump',   row: 9, cols: [3, 4, 5],                fps: 15.0, mode: 'hold_last', loop: false, priority: 55 },
      // Auxiliares (Linha 10: shoot_idle, hurt, victory)
      shoot_pistol: { clip: 'shoot_idle',  row: 10, cols: [0, 1],                  fps: 12.0, mode: 'once',      loop: false, priority: 22 },
      shoot_triple: { clip: 'shoot_idle',  row: 10, cols: [0, 1],                  fps: 11.0, mode: 'once',      loop: false, priority: 22 },
      shoot_laser:  { clip: 'shoot_idle',  row: 10, cols: [0, 1],                  fps: 10.0, mode: 'once',      loop: false, priority: 22 },
      hurt:         { clip: 'hurt',        row: 10, cols: [2, 3],                  fps: 12.0, mode: 'hold_last', loop: false, priority: 80 },
      recover:      { clip: 'idle',        row: 0,  cols: [2, 0],                  fps: 8.0,  mode: 'once',      loop: false, priority: 28 },
      interact:     { clip: 'idle',        row: 0,  cols: [1, 2],                  fps: 5.0,  mode: 'loop',      loop: true,  priority: 26 },
      victory:      { clip: 'victory',     row: 10, cols: [4, 5],                  fps: 6.0,  mode: 'loop',      loop: true,  priority: 90 },
      defeat:       { clip: 'hurt',        row: 10, cols: [2, 3],                  fps: 6.0,  mode: 'hold_last', loop: false, priority: 100 }
    }
  },
  nexo: {
    assetId: 'nexo_sheet',
    atlasId: 'nexo_atlas',
    frameWidth: 128,
    frameHeight: 128,
    pivot: { x: 0.5, y: 0.5 },
    expressions: [
      'idle', 'happy', 'blink', 'calm', 'cheer', 'surprised',
      'tilt_left', 'tilt_right', 'turn_left', 'turn_right',
      'thruster_pulse', 'dash_trail', 'fly_left', 'fly_right',
      'energy_field', 'alert_smile'
    ]
  },
  enemies: {
    atlasId: 'enemies_atlas',
    expandedAtlasId: 'enemies_expanded_atlas',
    frameWidth: 96,
    frameHeight: 96,
    cols: 16,
    pivot: { x: 0.5, y: 1.0 },
    frames: [
      'idle0', 'idle1', 'decel',
      'run0', 'run1', 'run2', 'run3',
      'run_shoot0', 'run_shoot1',
      'jump', 'fall', 'land', 'dash',
      'telegraph', 'attack', 'hurt'
    ],
    states: {
      // Paridade total com as animações multi-frame de BOLT + estados de IA/combate
      idle:        { clip: 'idle',        cols: [0, 1],             fps: 4.5,  mode: 'loop',      loop: true,  priority: 10 },
      decel:       { clip: 'decel',       cols: [2, 0],             fps: 10.0, mode: 'hold_last', loop: false, priority: 24 },
      accel:       { clip: 'run',         cols: [3, 4, 5, 6, 4, 5], fps: 11.0, mode: 'loop',      loop: true,  priority: 18, syncGroup: 'locomotion' },
      run:         { clip: 'run',         cols: [3, 4, 5, 6, 4, 5], fps: 13.5, mode: 'loop',      loop: true,  priority: 20, syncGroup: 'locomotion' },
      run_shoot:   { clip: 'run_shoot',   cols: [7, 8, 5, 7, 8, 6], fps: 13.5, mode: 'loop',      loop: true,  priority: 28, syncGroup: 'locomotion' },
      jump_rise:   { clip: 'jump',        cols: [9, 10],            fps: 12.0, mode: 'hold_last', loop: false, priority: 40 },
      jump_apex:   { clip: 'jump',        cols: [10, 9],            fps: 8.0,  mode: 'hold_last', loop: false, priority: 40 },
      double_jump: { clip: 'double_jump', cols: [9, 12, 10],        fps: 14.0, mode: 'once',      loop: false, priority: 45 },
      fall:        { clip: 'fall',        cols: [10, 1],            fps: 9.0,  mode: 'loop',      loop: true,  priority: 35 },
      long_fall:   { clip: 'fall',        cols: [10, 12],           fps: 11.0, mode: 'loop',      loop: true,  priority: 36 },
      land:        { clip: 'land',        cols: [11, 0],            fps: 15.0, mode: 'once',      loop: false, priority: 30 },
      air_control: { clip: 'air_control', cols: [12, 10],           fps: 10.0, mode: 'loop',      loop: true,  priority: 38 },
      dash:        { clip: 'dash',        cols: [12, 14, 12],       fps: 18.0, mode: 'loop',      loop: true,  priority: 55 },
      wall_slide:  { clip: 'wall_slide',  cols: [2, 10],            fps: 9.0,  mode: 'loop',      loop: true,  priority: 48 },
      wall_jump:   { clip: 'wall_jump',   cols: [9, 12],            fps: 14.0, mode: 'hold_last', loop: false, priority: 52 },
      alert:       { clip: 'alert',       cols: [13, 1],            fps: 7.0,  mode: 'loop',      loop: true,  priority: 26 },
      telegraph:   { clip: 'telegraph',   cols: [13, 1, 13],        fps: 12.0, mode: 'loop',      loop: true,  priority: 65 },
      attack:      { clip: 'attack',      cols: [13, 14, 7],        fps: 14.0, mode: 'hold_last', loop: false, priority: 70 },
      defend:      { clip: 'defend',      cols: [2, 11],            fps: 8.0,  mode: 'hold_last', loop: false, priority: 60 },
      hurt:        { clip: 'hurt',        cols: [15, 2],            fps: 14.0, mode: 'hold_last', loop: false, priority: 85 },
      defeat:      { clip: 'defeat',      cols: [15, 11],           fps: 8.0,  mode: 'hold_last', loop: false, priority: 100 }
    }
  },
  bosses: {
    atlasId: 'bosses_atlas',
    frameWidth: 192,
    frameHeight: 192,
    cols: 16,
    pivot: { x: 0.5, y: 1.0 },
    frames: bossesAtlasFrames(),
    states: bossesAtlasStates()
  }
});

export function verifyAnimationAssets(assetLoader) {
  const missing = [];
  const verified = [];
  const required = [
    'bolt_skins_atlas', 'nexo_sheet', 'nexo_atlas',
    'enemies_atlas', 'enemies_expanded_atlas', 'bosses_atlas',
    'interactables_sheet', 'world_decor_sheet', 'world_tiles', 'world_props'
  ];
  for (const id of required) {
    if (assetLoader?.has?.(id)) verified.push(id);
    else missing.push(id);
  }
  return { ok: missing.length === 0, verified, missing };
}
