import { DEFAULT_BOLT_PALETTE } from './bolt-palette.js';

const VIRTUAL_WIDTH = 960;
const VIRTUAL_HEIGHT = 540;

export class CanvasRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!this.context) throw new Error('Canvas 2D indisponível neste navegador.');
    this.width = VIRTUAL_WIDTH; this.height = VIRTUAL_HEIGHT; this.scale = 1; this.dpr = 1;
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas); this.resize();
  }
  resize() {
    const bounds = this.canvas.getBoundingClientRect();
    const cssWidth = Math.max(1, bounds.width); const cssHeight = Math.max(1, bounds.height);
    this.scale = Math.min(cssWidth / VIRTUAL_WIDTH, cssHeight / VIRTUAL_HEIGHT);
    this.width = cssWidth / this.scale; this.height = cssHeight / this.scale;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(cssWidth * this.dpr); const pixelHeight = Math.round(cssHeight * this.dpr);
    if (this.canvas.width !== pixelWidth || this.canvas.height !== pixelHeight) {
      this.canvas.width = pixelWidth; this.canvas.height = pixelHeight;
    }
    this.context.setTransform(this.dpr * this.scale, 0, 0, this.dpr * this.scale, 0, 0);
  }
  render(player, platforms, elapsedSeconds, actors = {}) {
    const ctx = this.context; const width = this.width; const height = this.height;
    const worldWidth = actors.worldWidth ?? 1600;
    const cameraX = Math.max(0, Math.min(player.x - width * 0.32, worldWidth - width));
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, '#101f38'); sky.addColorStop(1, '#080d18');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, width, height);
    ctx.save(); ctx.translate(-cameraX, 0);
    this.drawBackdrop(ctx, cameraX, width, height);
    for (const platform of platforms) {
      ctx.fillStyle = platform.kind === 'ground' ? '#253b56' : '#345a7d';
      ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
      ctx.fillStyle = '#75baff'; ctx.fillRect(platform.x, platform.y, platform.width, 4);
    }
    for (const item of actors.interactables ?? []) {
      if (actors.usedInteractableIds?.has(item.id)) continue;
      ctx.strokeStyle = '#ffd27a'; ctx.lineWidth = 2;
      ctx.strokeRect(item.x, item.y, item.width, item.height);
      ctx.fillStyle = '#ffe6ad'; ctx.font = '700 10px system-ui, sans-serif';
      ctx.fillText('E', item.x + 9, item.y - 5);
    }
    for (const trigger of actors.narrativeTriggers ?? []) {
      if (actors.firedNarrativeTriggerIds?.has(trigger.id)) continue;
      ctx.strokeStyle = '#7ce9ff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(trigger.x + trigger.width / 2, trigger.y + trigger.height / 2, 12, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = 'rgba(124, 233, 255, 0.2)'; ctx.fill();
    }
    for (const checkpoint of actors.checkpoints ?? []) {
      ctx.fillStyle = checkpoint.id === actors.activeCheckpointId ? '#72e6b5' : '#4b86b5';
      ctx.fillRect(checkpoint.x + 10, checkpoint.y + 8, 4, checkpoint.height - 8);
      ctx.beginPath();
      ctx.arc(checkpoint.x + 12, checkpoint.y + 8, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const enemy of actors.enemies ?? []) {
      if (!enemy.active) continue;
      ctx.fillStyle = '#a65b50'; ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
      ctx.fillStyle = '#ffd5ad'; ctx.fillRect(enemy.x + 6, enemy.y + 10, 5, 5);
      ctx.fillRect(enemy.x + 21, enemy.y + 10, 5, 5);
    }
    for (const projectile of actors.projectiles ?? []) {
      if (!projectile.active) continue;
      ctx.fillStyle = '#77e6ff'; ctx.fillRect(projectile.x, projectile.y, projectile.width, projectile.height);
    }
    const blink = player.invulnerabilityRemaining > 0 && Math.floor(player.invulnerabilityRemaining * 18) % 2 === 0;
    ctx.globalAlpha = blink ? 0.45 : 1;
    this.drawBolt(ctx, player, elapsedSeconds);
    ctx.globalAlpha = 1;
    ctx.restore();
    ctx.fillStyle = 'rgba(5, 10, 20, 0.78)'; ctx.fillRect(16, 16, 270, 38);
    ctx.fillStyle = '#dcecff'; ctx.font = '600 12px system-ui, sans-serif';
    ctx.fillText(`BOLT  ${player.health.currentHealth}/${player.health.maxHealth}  ·  PISTOLA CRONO`, 28, 40);
  }
  drawBackdrop(ctx, cameraX, width, height) {
    ctx.fillStyle = 'rgba(68, 112, 159, 0.12)';
    for (let i = 0; i < 12; i += 1) {
      const x = Math.floor((cameraX * 0.2 + i * 150) / 150) * 150;
      ctx.fillRect(x, height * 0.22 + (i % 3) * 24, 42, height * 0.58);
    }
    ctx.strokeStyle = 'rgba(119, 174, 226, 0.08)'; ctx.lineWidth = 1;
    const start = Math.floor(cameraX / 64) * 64;
    for (let x = start; x < cameraX + width + 64; x += 64) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
  }
  drawBolt(ctx, player, elapsedSeconds) {
    const bob = player.grounded ? Math.sin(elapsedSeconds * 12) * 1.2 : 0;
    const x = player.x; const y = player.y + bob;
    const palette = player.cosmeticPalette ?? DEFAULT_BOLT_PALETTE;
    ctx.fillStyle = palette.body; ctx.fillRect(x + 4, y + 12, 26, 28);
    ctx.fillStyle = palette.head; ctx.fillRect(x + 7, y + 2, 22, 18);
    ctx.fillStyle = palette.eye; ctx.fillRect(x + (player.facing > 0 ? 20 : 9), y + 8, 5, 5);
    ctx.fillStyle = palette.core; ctx.fillRect(x + (player.facing > 0 ? 22 : 7), y + 24, 5, 5);
    ctx.fillStyle = palette.feet; ctx.fillRect(x + 5, y + 39, 9, 7); ctx.fillRect(x + 21, y + 39, 9, 7);
  }
  dispose() { this.resizeObserver.disconnect(); }
}
