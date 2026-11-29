export function calculateJoystickOffset(deltaX, deltaY, radius) {
  if (!Number.isFinite(radius) || radius <= 0) return { x: 0, y: 0 };
  const distance = Math.hypot(deltaX, deltaY);
  const scale = distance > radius ? radius / distance : 1;
  return { x: deltaX * scale, y: deltaY * scale };
}

export function applyJoystickDirection(inputState, normalizedX, deadzone = 0.2, source = 'virtual-joystick') {
  if (normalizedX < -deadzone) {
    inputState.press('left', source);
    inputState.release('right', source);
  } else if (normalizedX > deadzone) {
    inputState.press('right', source);
    inputState.release('left', source);
  } else {
    inputState.release('left', source);
    inputState.release('right', source);
  }
}

/** Fixed-base virtual joystick; the knob follows the pointer within a clamped radius. */
export class VirtualJoystick {
  constructor(element, inputState, { deadzone = 0.2 } = {}) {
    if (!element || typeof element.addEventListener !== 'function') {
      throw new TypeError('VirtualJoystick requires a pointer-capable element.');
    }
    this.element = element;
    this.inputState = inputState;
    this.deadzone = deadzone;
    this.enabled = true;
    this.activePointerId = null;
    this.knob = element.querySelector('.joystick-knob');

    this.onPointerDown = (event) => {
      if (!this.enabled || this.activePointerId !== null) return;
      event.preventDefault();
      this.activePointerId = event.pointerId;
      this.element.setPointerCapture?.(event.pointerId);
      this.updateFromPointer(event);
    };
    this.onPointerMove = (event) => {
      if (this.enabled && this.activePointerId === event.pointerId) this.updateFromPointer(event);
    };
    this.onPointerEnd = (event) => {
      if (this.activePointerId === event.pointerId) this.cancel();
    };
    this.onBlur = () => this.cancel();
    this.onVisibility = () => { if (document.hidden) this.cancel(); };

    element.addEventListener('pointerdown', this.onPointerDown, { passive: false });
    element.addEventListener('pointermove', this.onPointerMove);
    element.addEventListener('pointerup', this.onPointerEnd);
    element.addEventListener('pointercancel', this.onPointerEnd);
    element.addEventListener('lostpointercapture', this.onPointerEnd);
    window.addEventListener('blur', this.onBlur);
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  updateFromPointer(event) {
    const bounds = this.element.getBoundingClientRect();
    const radius = Math.min(bounds.width, bounds.height) * 0.32;
    const deltaX = event.clientX - (bounds.left + bounds.width / 2);
    const deltaY = event.clientY - (bounds.top + bounds.height / 2);
    const offset = calculateJoystickOffset(deltaX, deltaY, radius);
    if (this.knob) {
      this.knob.style.left = `calc(50% + ${offset.x}px)`;
      this.knob.style.top = `calc(50% + ${offset.y}px)`;
    }
    applyJoystickDirection(this.inputState, offset.x / radius, this.deadzone);
  }

  cancel() {
    this.activePointerId = null;
    this.inputState.release('left', 'virtual-joystick');
    this.inputState.release('right', 'virtual-joystick');
    if (this.knob) {
      this.knob.style.left = '50%';
      this.knob.style.top = '50%';
    }
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (!this.enabled) this.cancel();
  }

  dispose() {
    this.cancel();
    this.element.removeEventListener('pointerdown', this.onPointerDown);
    this.element.removeEventListener('pointermove', this.onPointerMove);
    this.element.removeEventListener('pointerup', this.onPointerEnd);
    this.element.removeEventListener('pointercancel', this.onPointerEnd);
    this.element.removeEventListener('lostpointercapture', this.onPointerEnd);
    window.removeEventListener('blur', this.onBlur);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }
}
