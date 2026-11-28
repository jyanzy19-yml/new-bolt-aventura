import { afterEach, describe, expect, it, vi } from 'vitest';
import { LoadingOverlay } from '../../src/ui/loading-overlay.js';

class FakeElement {
  constructor(tagName) {
    this.tagName = tagName.toUpperCase();
    this.className = '';
    this.textContent = '';
    this.children = [];
    this.attributes = new Map();
    this.listeners = new Map();
    this.hidden = false;
    this.parentNode = null;
  }

  append(...nodes) {
    for (const node of nodes) this.appendChild(node);
  }

  appendChild(node) {
    node.parentNode = this;
    this.children.push(node);
    return node;
  }

  removeChild(node) {
    const index = this.children.indexOf(node);
    if (index >= 0) this.children.splice(index, 1);
    node.parentNode = null;
    return node;
  }

  setAttribute(name, value) {
    this.attributes.set(name, value);
  }

  addEventListener(type, callback) {
    const callbacks = this.listeners.get(type) ?? [];
    callbacks.push(callback);
    this.listeners.set(type, callbacks);
  }

  click() {
    for (const callback of this.listeners.get('click') ?? []) callback({ target: this });
  }
}

let previousDocument;

afterEach(() => {
  if (previousDocument === undefined) delete globalThis.document;
  else globalThis.document = previousDocument;
  previousDocument = undefined;
});

function setup() {
  previousDocument = globalThis.document;
  globalThis.document = {
    createElement: (tagName) => new FakeElement(tagName),
  };
  return new FakeElement('main');
}

describe('LoadingOverlay', () => {
  it('uses an indeterminate progress element instead of inventing a percentage', () => {
    const root = setup();
    const overlay = new LoadingOverlay(root, {
      title: 'PREPARANDO W1-L1',
      message: 'Validando conteúdo...',
    });
    const node = root.children[0];
    const progress = node.children[0].children.find((child) => child.tagName === 'PROGRESS');

    expect(node.attributes.get('aria-busy')).toBe('true');
    expect(node.attributes.get('role')).toBe('status');
    expect(progress).not.toBeNull();
    expect(progress.attributes.has('value')).toBe(false);

    overlay.setMessage('Montando runtime...');
    expect(node.children[0].children.find((child) => child.tagName === 'P').textContent)
      .toBe('Montando runtime...');
  });

  it('cancels before bootstrap and removes the overlay', () => {
    const root = setup();
    const onCancel = vi.fn();
    const overlay = new LoadingOverlay(root, { onCancel });

    const cancelButton = root.children[0].children[0].children.find(
      (child) => child.className.includes('loading-cancel'),
    );
    cancelButton.click();

    expect(overlay.cancelled).toBe(true);
    expect(onCancel).toHaveBeenCalledOnce();
    expect(root.children).toHaveLength(0);
  });

  it('shows a recoverable error with retry and return-to-menu actions', () => {
    const root = setup();
    const overlay = new LoadingOverlay(root);
    const onRetry = vi.fn();
    const error = new Error('conteúdo inválido');

    overlay.fail(error, { onRetry });

    const node = root.children[0];
    const panel = node.children[0];
    const retryButton = panel.children.find((child) => child.className.includes('loading-retry'));
    const cancelButton = panel.children.find((child) => child.className.includes('loading-cancel'));

    expect(node.attributes.get('role')).toBe('alert');
    expect(node.attributes.get('aria-busy')).toBe('false');
    expect(panel.children.find((child) => child.className === 'loading-message').textContent)
      .toContain('conteúdo inválido');
    expect(retryButton.hidden).toBe(false);
    expect(cancelButton.textContent).toBe('VOLTAR AO MENU');

    retryButton.click();
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it('completes by removing the loading surface', () => {
    const root = setup();
    const overlay = new LoadingOverlay(root);

    overlay.complete();

    expect(root.children).toHaveLength(0);
  });
});
