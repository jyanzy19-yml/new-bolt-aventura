import { describe, expect, it } from 'vitest';
import { clampNormalizedControlCenter, DEFAULT_TOUCH_LAYOUT, TouchControlLayout } from '../../src/input/touch-control-layout.js';

function storage(initial = null) {
  let value = initial;
  return {
    getItem: () => value,
    setItem: (_key, next) => { value = next; },
    get value() { return value; },
  };
}

describe('TouchControlLayout', () => {
  it('keeps resized controls fully inside narrow stage bounds', () => {
    const center = clampNormalizedControlCenter(0.95, 0.95, 122, 122, 320, 260);
    expect(center.x).toBeCloseTo(0.796875);
    expect(center.y).toBeCloseTo(0.75);
  });

  it('provides safe defaults and returns defensive snapshots', () => {
    const layout = new TouchControlLayout({ storage: null });
    const snapshot = layout.getSnapshot();
    expect(snapshot.size).toBe(1);
    expect(snapshot.opacity).toBe(0.82);
    snapshot.positions.joystick.x = 0.99;
    expect(layout.getSnapshot().positions.joystick.x).toBe(DEFAULT_TOUCH_LAYOUT.positions.joystick.x);
  });

  it('clamps positions, size and opacity to safe editable bounds', () => {
    const layout = new TouchControlLayout({ storage: null });
    expect(layout.setPosition('jump', 2, -1)).toBe(true);
    expect(layout.setPosition('unknown', 0.5, 0.5)).toBe(false);
    layout.setSize(5);
    layout.setOpacity(-1);
    const snapshot = layout.getSnapshot();
    expect(snapshot.positions.jump).toEqual({ x: 0.9, y: 0.15 });
    expect(snapshot.size).toBe(1.4);
    expect(snapshot.opacity).toBe(0.35);
  });

  it('persists and reloads a customized layout', () => {
    const store = storage();
    const layout = new TouchControlLayout({ storage: store });
    layout.setPosition('joystick', 0.18, 0.74);
    layout.setSize(1.2);
    layout.setOpacity(0.6);
    expect(layout.save()).toBe(true);
    const restored = new TouchControlLayout({ storage: store });
    expect(restored.getSnapshot().positions.joystick).toEqual({ x: 0.18, y: 0.74 });
    expect(restored.getSnapshot().size).toBe(1.2);
    expect(restored.getSnapshot().opacity).toBe(0.6);
  });

  it('falls back to defaults for corrupt or unsupported stored data', () => {
    const corrupt = new TouchControlLayout({ storage: storage('{bad') });
    expect(corrupt.getSnapshot().positions.jump).toEqual({ ...DEFAULT_TOUCH_LAYOUT.positions.jump });
    const unsupported = new TouchControlLayout({
      storage: storage(JSON.stringify({ schemaVersion: 99, size: 2 })),
    });
    expect(unsupported.getSnapshot().size).toBe(1);
  });

  it('resets unsaved edits and reports unavailable storage honestly', () => {
    const store = storage();
    const layout = new TouchControlLayout({ storage: store });
    layout.setSize(1.3);
    layout.reset();
    expect(layout.getSnapshot().size).toBe(1);
    expect(new TouchControlLayout({ storage: null }).save()).toBe(false);
  });
});
