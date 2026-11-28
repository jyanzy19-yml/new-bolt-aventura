/**
 * Accessible, honest loading overlay for synchronous phase bootstrap.
 * The progress element intentionally has no value attribute: phase modules
 * are already loaded and the current bootstrap has no measurable byte/task
 * progress to report.
 */
export class LoadingOverlay {
  #root;
  #element;
  #message;
  #progress;
  #cancelButton;
  #retryButton;
  #onCancel;
  #cancelled = false;
  #disposed = false;

  constructor(root, { title = 'CARREGANDO', message = 'Preparando...', onCancel = null } = {}) {
    if (!root || typeof root.appendChild !== 'function') {
      throw new TypeError('LoadingOverlay exige um elemento raiz com appendChild().');
    }
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') {
      throw new Error('O DOM não está disponível para criar o loading overlay.');
    }
    if (onCancel !== null && typeof onCancel !== 'function') {
      throw new TypeError('onCancel precisa ser uma função ou null.');
    }

    this.#root = root;
    this.#onCancel = onCancel;
    this.#element = document.createElement('section');
    this.#element.className = 'loading-overlay';
    this.#element.setAttribute('role', 'status');
    this.#element.setAttribute('aria-live', 'polite');
    this.#element.setAttribute('aria-busy', 'true');

    const panel = document.createElement('div');
    panel.className = 'loading-panel';

    const heading = document.createElement('h2');
    heading.className = 'loading-title';
    heading.textContent = title;

    this.#message = document.createElement('p');
    this.#message.className = 'loading-message';
    this.#message.textContent = message;

    this.#progress = document.createElement('progress');
    this.#progress.className = 'loading-progress';
    this.#progress.max = 100;
    this.#progress.setAttribute('aria-label', 'Preparação da fase');
    // No value is assigned: native progress remains indeterminate.

    this.#cancelButton = document.createElement('button');
    this.#cancelButton.className = 'secondary-button loading-cancel';
    this.#cancelButton.type = 'button';
    this.#cancelButton.textContent = 'CANCELAR';
    this.#cancelButton.hidden = onCancel === null;
    this.#cancelButton.addEventListener('click', () => this.cancel());

    this.#retryButton = document.createElement('button');
    this.#retryButton.className = 'primary-button loading-retry';
    this.#retryButton.type = 'button';
    this.#retryButton.textContent = 'TENTAR NOVAMENTE';
    this.#retryButton.hidden = true;

    panel.append(heading, this.#message, this.#progress, this.#cancelButton, this.#retryButton);
    this.#element.appendChild(panel);
    this.#root.appendChild(this.#element);
  }

  get cancelled() {
    return this.#cancelled;
  }

  setMessage(message) {
    if (this.#disposed || typeof message !== 'string') return;
    this.#message.textContent = message;
  }

  fail(error, { onRetry } = {}) {
    if (this.#disposed) return;
    if (typeof onRetry !== 'function') {
      throw new TypeError('onRetry é obrigatório ao apresentar uma falha de carregamento.');
    }

    this.#element.setAttribute('role', 'alert');
    this.#element.setAttribute('aria-live', 'assertive');
    this.#element.setAttribute('aria-busy', 'false');
    this.#progress.hidden = true;
    this.#message.textContent = error instanceof Error
      ? `Não foi possível preparar a fase: ${error.message}`
      : 'Não foi possível preparar a fase. Tente novamente.';
    this.#cancelButton.textContent = 'VOLTAR AO MENU';
    this.#retryButton.hidden = false;
    this.#retryButton.addEventListener('click', onRetry, { once: true });
  }

  complete() {
    if (this.#disposed) return;
    this.#element.setAttribute('aria-busy', 'false');
    this.dispose();
  }

  cancel() {
    if (this.#disposed || this.#cancelled || this.#onCancel === null) return;
    this.#cancelled = true;
    this.#onCancel();
    this.dispose();
  }

  dispose() {
    if (this.#disposed) return;
    this.#disposed = true;
    if (this.#element.parentNode === this.#root) {
      this.#root.removeChild(this.#element);
    }
  }
}
