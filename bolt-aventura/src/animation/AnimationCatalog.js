// Catálogo padronizado de spritesheets, pivôs, tempos de animação e verificação de assets (RC46).
export const ANIMATION_PIPELINE_SPECS = Object.freeze({
  bolt: {
    assetId: 'bolt_sheet',
    atlasId: 'bolt_atlas',
    frameWidth: 96,
    frameHeight: 128,
    pivot: { x: 0.5, y: 0.94 },
    states: {
      idle:        { frames: ['idle0', 'idle1', 'idle2', 'idle1'], fps: 3.6, loop: true },
      idle_alt:    { frames: ['idle2', 'idle1', 'idle0', 'idle2'], fps: 4.5, loop: false },
      accel:       { frames: ['run0', 'run2', 'run4'], fps: 13.5, loop: true },
      run:         { frames: ['run0', 'run2', 'run4', 'run1', 'run3', 'run5'], fps: 14.0, loop: true },
      run_shoot:   { frames: ['shoot', 'run2', 'run4', 'shoot', 'run3', 'run5'], fps: 13.0, loop: true },
      decel:       { frames: ['decel'], fps: 8.0, loop: false },
      jump_rise:   { frames: ['jump'], fps: 10.0, loop: false },
      jump_apex:   { frames: ['jump', 'fall'], fps: 7.0, loop: false },
      fall:        { frames: ['fall'], fps: 9.0, loop: true },
      long_fall:   { frames: ['fall'], fps: 12.0, loop: true },
      double_jump: { frames: ['double_jump'], fps: 12.0, loop: false },
      wall_slide:  { frames: ['wall_slide'], fps: 10.0, loop: true },
      wall_jump:   { frames: ['wall_jump', 'double_jump'], fps: 14.0, loop: false },
      land:        { frames: ['land', 'idle0'], fps: 15.0, loop: false },
      dash:        { frames: ['dash'], fps: 16.0, loop: false },
      shoot_pistol:{ frames: ['shoot'], fps: 12.0, loop: false },
      shoot_triple:{ frames: ['shoot'], fps: 10.0, loop: false },
      shoot_laser: { frames: ['shoot'], fps: 9.0, loop: false },
      hurt:        { frames: ['hurt'], fps: 10.0, loop: false },
      recover:     { frames: ['idle2', 'idle0'], fps: 8.0, loop: false },
      interact:    { frames: ['idle2', 'idle1'], fps: 4.5, loop: true },
      victory:     { frames: ['victory'], fps: 6.0, loop: true },
      defeat:      { frames: ['hurt'], fps: 4.0, loop: false }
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
    pivot: { x: 0.5, y: 1.0 },
    frames: ['idle0', 'idle1', 'walk0', 'walk1', 'walk2', 'telegraph', 'attack', 'hurt']
  },
  bosses: {
    frameWidth: 192,
    frameHeight: 192,
    pivot: { x: 0.5, y: 1.0 },
    frames: ['idle', 'telegraph', 'vulnerable']
  }
});

export function verifyAnimationAssets(assetLoader) {
  const missing = [];
  const verified = [];
  const required = [
    'bolt_sheet', 'bolt_atlas', 'nexo_sheet', 'nexo_atlas',
    'enemies_atlas', 'enemies_expanded_atlas',
    'interactables_sheet', 'world_decor_sheet', 'world_tiles', 'world_props'
  ];
  for (const id of required) {
    if (assetLoader?.has?.(id)) verified.push(id);
    else missing.push(id);
  }
  return { ok: missing.length === 0, verified, missing };
}
