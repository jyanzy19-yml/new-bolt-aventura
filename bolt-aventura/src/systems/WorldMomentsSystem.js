import { LOGICAL_WIDTH, LOGICAL_HEIGHT } from '../core/constants.js';

// Fenômenos espontâneos independentes de BOLT + 7 Momentos Especiais Jogáveis (Set-Pieces)
// integrados às fases L3 e L5 de cada universo (sem quebrar física ou alcançabilidade).
export const WORLD_SET_PIECES = Object.freeze({
  W1: {
    id: 'setpiece_w1_surge',
    name: 'Surto de Voltagem Cybercore',
    callout: 'Surto de energia nos condutos! Aproveite: recarga do seu DASH está acelerada!',
    period: 12.0,
    activeDuration: 5.0,
    color: '#00e5ff'
  },
  W2: {
    id: 'setpiece_w2_tailwind',
    name: 'Vento Solar das Dunas',
    callout: 'Brisa solar a favor! Salte com o vento para atravessar os cânions com estilo!',
    period: 13.0,
    activeDuration: 5.2,
    color: '#fbbf24'
  },
  W3: {
    id: 'setpiece_w3_searchlights',
    name: 'Varredura de Holofotes',
    callout: 'Holofotes de Speakeasy varrendo os telhados! Use DASH para cruzar sem ser visto!',
    period: 11.5,
    activeDuration: 5.5,
    color: '#f59e0b'
  },
  W4: {
    id: 'setpiece_w4_eclipse',
    name: 'Maré de Eclipse',
    callout: 'A bruma do eclipse está descendo! Vou expandir minha aura luminosa para guiar você!',
    period: 14.0,
    activeDuration: 6.0,
    color: '#c084fc'
  },
  W5: {
    id: 'setpiece_w5_cascade',
    name: 'Chuva de Fagulhas Douradas',
    callout: 'Fagulhas solares caindo sobre a muralha! Passe pelos rastros dourados!',
    period: 12.5,
    activeDuration: 5.5,
    color: '#fde047'
  },
  W6: {
    id: 'setpiece_w6_synthbeat',
    name: 'Sincronia Neon',
    callout: 'Os painéis de Las Vegas entraram em ritmo! Cada salto agora brilha em harmonia!',
    period: 11.0,
    activeDuration: 5.0,
    color: '#ff4ecd'
  },
  W7: {
    id: 'setpiece_w7_aurora',
    name: 'Convergência da Aurora',
    callout: 'Onda da Aurora Boreal! A gravidade suavizou — voe pelos arranha-céus nevados!',
    period: 13.5,
    activeDuration: 5.5,
    color: '#2dd4bf'
  }
});

export class WorldMomentsSystem {
  constructor() {
    this.worldId = 'W1';
    this.levelId = '';
    this.setPieceDef = null;
    this.setPieceActive = false;
    this._timer = 0;
    this._calloutShown = false;
    this.ambientEntities = [];
    this.lightningFlash = 0;
  }

  load(level, qualityMode = 'high') {
    this.worldId = level?.world_id || 'W1';
    this.levelId = level?.level_id || '';
    this._timer = 2.5;
    this.setPieceActive = false;
    this._calloutShown = false;
    this.lightningFlash = 0;
    this.ambientEntities.length = 0;

    // Set-pieces jogáveis ativos nas fases L3 e L5 de cada universo (quebrando repetição)
    const isSetPieceStage = this.levelId.endsWith('-L3') || this.levelId.endsWith('-L5');
    this.setPieceDef = isSetPieceStage ? (WORLD_SET_PIECES[this.worldId] || null) : null;

    // Acontecimentos espontâneos no horizonte/meio-plano independentes de BOLT
    const count = qualityMode === 'low' ? 1 : (qualityMode === 'medium' ? 2 : 3);
    for (let i = 0; i < count; i++) {
      this.ambientEntities.push({
        x: (i * 340 + 120) % LOGICAL_WIDTH,
        y: 78 + i * 54,
        speed: (i % 2 === 0 ? 1 : -1) * (24 + i * 11),
        phase: i * 1.9,
        size: 16 + (i % 2) * 8
      });
    }
  }

  update(dt, { player, events } = {}) {
    this._timer += dt;

    // Atualizar fenômenos espontâneos de fundo (drones de carga, monotrilho, bandos, sky-trams)
    for (const ent of this.ambientEntities) {
      ent.phase += dt * 2.2;
      ent.x += ent.speed * dt;
      if (ent.x > LOGICAL_WIDTH + 90) ent.x = -80;
      if (ent.x < -90) ent.x = LOGICAL_WIDTH + 80;
    }

    // Relâmpago distante ocasional em Dark Fantasy (W4)
    if (this.worldId === 'W4') {
      if (this.lightningFlash > 0) {
        this.lightningFlash = Math.max(0, this.lightningFlash - dt * 2.4);
      } else if (Math.sin(this._timer * 0.43) > 0.996) {
        this.lightningFlash = 0.55;
      }
    }

    // Ciclo do Set-Piece Jogável (L3 / L5)
    if (!this.setPieceDef || !player || player.health.dead) {
      this.setPieceActive = false;
      return;
    }

    const cycle = this._timer % this.setPieceDef.period;
    const nowActive = cycle < this.setPieceDef.activeDuration;
    if (nowActive && !this.setPieceActive) {
      this.setPieceActive = true;
      if (!this._calloutShown) {
        this._calloutShown = true;
        events?.emit('setpiece:started', { def: this.setPieceDef });
      }
    } else if (!nowActive && this.setPieceActive) {
      this.setPieceActive = false;
    }

    // Efeitos sutis e divertidos de gameplay durante o Set-Piece (nunca injustos!)
    if (this.setPieceActive) {
      if (this.worldId === 'W1' && player.dashCooldown > 0) {
        // Surto de voltagem acelera recarga do Dash (+35%)
        player.dashCooldown = Math.max(0, player.dashCooldown - dt * 0.35);
      } else if (this.worldId === 'W2' && !player.onGround && player.facing > 0) {
        // Vento solar dá impulso suave a favor no ar
        player.vx = Math.min(340, player.vx + 45 * dt);
      } else if (this.worldId === 'W7' && !player.onGround && player.vy > 0) {
        // Onda da Aurora suaviza a queda em 14%
        player.vy -= 1480 * 0.14 * dt;
      }
    }
  }

  renderBackgroundPhenomena(ctx, theme, time, lowParticleMode = false) {
    if (!ctx) return;
    const wid = this.worldId;
    ctx.save();

    // Relâmpago distante em W4
    if (wid === 'W4' && this.lightningFlash > 0.02) {
      ctx.fillStyle = `rgba(216, 180, 254, ${this.lightningFlash * 0.22})`;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT * 0.65);
    }

    for (const ent of this.ambientEntities) {
      const rx = Math.round(ent.x);
      const ry = Math.round(ent.y + Math.sin(ent.phase) * 7);

      if (wid === 'W1') {
        // Drones autônomos de carga transportando contêineres luminosos
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(rx - 14, ry - 4, 28, 7);
        ctx.fillStyle = '#00e5ff';
        ctx.fillRect(rx - 8, ry + 4, 16, 8);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.55)';
        ctx.lineWidth = 1;
        ctx.strokeRect(rx - 8, ry + 4, 16, 8);
      } else if (wid === 'W2') {
        // Feixe solar refletido entre pirâmides + bandos solares
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
        ctx.lineWidth = 1.6;
        const flap = Math.sin(ent.phase * 5) * 4;
        ctx.beginPath();
        ctx.moveTo(rx - 8, ry + flap);
        ctx.lineTo(rx, ry);
        ctx.lineTo(rx + 8, ry + flap);
        ctx.stroke();
      } else if (wid === 'W3') {
        // Monotrilho elevado Art Déco + dirigível iluminado no céu noturno
        ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
        ctx.fillRect(rx - 36, 206, 72, 11);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.75)';
        for (let wx = -28; wx <= 24; wx += 14) {
          ctx.fillRect(rx + wx, 209, 8, 4);
        }
      } else if (wid === 'W4') {
        // Morcegos noturnos + lanternas espectrais subindo da bruma
        const batFlap = Math.sin(ent.phase * 8) * 4.5;
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.65)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(rx - 8, ry + batFlap);
        ctx.lineTo(rx, ry);
        ctx.lineTo(rx + 8, ry + batFlap);
        ctx.stroke();
        const ly = ((ent.y * 4 - time * 18) % 320 + 320) % 320 + 40;
        ctx.fillStyle = 'rgba(232, 121, 249, 0.45)';
        ctx.beginPath();
        ctx.arc(rx, ly, 3.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (wid === 'W5') {
        // Andorinhas douradas voando em par + borboletas luminosas
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.68)';
        ctx.lineWidth = 1.6;
        const w = Math.sin(ent.phase * 6) * 4;
        for (const ox of [0, 14]) {
          ctx.beginPath();
          ctx.moveTo(rx + ox - 6, ry + w);
          ctx.lineTo(rx + ox, ry);
          ctx.lineTo(rx + ox + 6, ry + w);
          ctx.stroke();
        }
      } else if (wid === 'W6') {
        // Meteoros synth & cruzadores aéreos futuristas
        ctx.strokeStyle = 'rgba(255, 78, 205, 0.58)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - Math.sign(ent.speed) * 26, ry - 9);
        ctx.stroke();
        ctx.fillStyle = 'rgba(0, 245, 255, 0.72)';
        ctx.fillRect(rx - 5, ry - 1, 10, 3);
      } else if (wid === 'W7') {
        // Bondes aéreos iluminados (sky-trams) deslizando entre torres nevadas
        ctx.fillStyle = 'rgba(14, 36, 61, 0.85)';
        ctx.fillRect(rx - 26, 168, 52, 10);
        ctx.fillStyle = 'rgba(45, 212, 191, 0.8)';
        ctx.fillRect(rx - 20, 171, 40, 3);
      }
    }

    // Elementos icônicos únicos de céu distante (Camada 3) por universo
    this._renderIconicSkyLandmark(ctx, wid, time, lowParticleMode);

    // Efeito visual do Set-Piece ativo (sem bloquear leitura de plataformas!)
    if (this.setPieceActive && !lowParticleMode) {
      if (this.worldId === 'W2') {
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.28)';
        ctx.lineWidth = 1.5;
        for (let i = 0; i < 8; i++) {
          const sx = ((i * 137 + time * 320) % (LOGICAL_WIDTH + 80)) - 40;
          const sy = 90 + i * 48;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + 48, sy - 6);
          ctx.stroke();
        }
      } else if (this.worldId === 'W3') {
        const sweepX = LOGICAL_WIDTH * 0.5 + Math.sin(time * 1.4) * 300;
        ctx.fillStyle = 'rgba(251, 191, 36, 0.08)';
        ctx.beginPath();
        ctx.moveTo(sweepX - 35, 0);
        ctx.lineTo(sweepX + 35, 0);
        ctx.lineTo(sweepX + 115, LOGICAL_HEIGHT);
        ctx.lineTo(sweepX - 115, LOGICAL_HEIGHT);
        ctx.closePath();
        ctx.fill();
      } else if (this.worldId === 'W7') {
        ctx.fillStyle = 'rgba(45, 212, 191, 0.07)';
        ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      }
    }

    ctx.restore();
  }

  _renderIconicSkyLandmark(ctx, wid, time, lowParticleMode = false) {
    if (lowParticleMode) return;
    if (wid === 'W1') {
      // Linha suspensa de tráfego aéreo luminoso ao horizonte de Cybercore
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 118);
      ctx.lineTo(LOGICAL_WIDTH, 118);
      ctx.stroke();
      const tx = ((time * 58) % (LOGICAL_WIDTH + 100)) - 50;
      ctx.fillStyle = '#00e5ff';
      ctx.fillRect(tx, 115, 16, 4);
      ctx.fillStyle = '#ffca28';
      ctx.fillRect(LOGICAL_WIDTH - tx, 116, 12, 3);
    } else if (wid === 'W2') {
      // Feixe solar astronômico cruzando entre pirâmides distantes
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.18)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(160, 280);
      ctx.lineTo(480 + Math.sin(time * 0.4) * 30, 86);
      ctx.lineTo(790, 280);
      ctx.stroke();
    } else if (wid === 'W3') {
      // Dirigível Art Déco iluminado deslizando suavemente sobre Speakeasy
      const bx = ((time * 16 + 180) % (LOGICAL_WIDTH + 180)) - 90;
      const by = 82 + Math.sin(time * 0.9) * 5;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.84)';
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(bx, by, 34, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(bx - 10, by + 11, 20, 5);
    } else if (wid === 'W4') {
      // Dragão distante em silhueta elegante cruzando os picos sombrios
      const dx = LOGICAL_WIDTH - (((time * 22 + 90) % (LOGICAL_WIDTH + 180)) - 90);
      const dy = 74 + Math.sin(time * 1.4) * 9;
      const wing = Math.sin(time * 4.5) * 11;
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.65)';
      ctx.fillStyle = 'rgba(20, 8, 38, 0.82)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dx - 18, dy);
      ctx.quadraticCurveTo(dx, dy - 6, dx + 22, dy + 4);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(dx - 4, dy);
      ctx.lineTo(dx - 12, dy - 12 + wing);
      ctx.lineTo(dx + 8, dy - 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (wid === 'W5') {
      // Balão de fantasia dourado flutuando sob o pôr do sol medieval
      const fx = ((time * 12 + 420) % (LOGICAL_WIDTH + 120)) - 60;
      const fy = 88 + Math.sin(time * 1.1) * 7;
      ctx.fillStyle = 'rgba(251, 146, 60, 0.62)';
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(fx, fy, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7c2d12';
      ctx.fillRect(fx - 4, fy + 16, 8, 6);
    } else if (wid === 'W6') {
      // Letreiro holográfico aéreo com leve cintilação controlada
      const glitch = Math.sin(time * 11) > 0.94 ? 3 : 0;
      const hx = 680 + glitch;
      ctx.strokeStyle = 'rgba(0, 245, 255, 0.48)';
      ctx.fillStyle = 'rgba(255, 78, 205, 0.14)';
      ctx.lineWidth = 1.4;
      ctx.fillRect(hx, 64, 92, 24);
      ctx.strokeRect(hx, 64, 92, 24);
      ctx.fillStyle = 'rgba(255, 251, 0, 0.65)';
      ctx.fillRect(hx + 10, 74, 72, 4);
    } else if (wid === 'W7') {
      // Papai Noel voando com seu trenó e renas em silhueta festiva discreta sob a aurora boreal
      const sx = ((time * 28 + 120) % (LOGICAL_WIDTH + 240)) - 120;
      const sy = 64 + Math.sin(time * 1.8) * 7;
      ctx.save();
      // Rastro cintilante dourado atrás do trenó
      ctx.fillStyle = 'rgba(253, 224, 71, 0.55)';
      for (let s = 1; s <= 4; s++) {
        ctx.fillRect(sx - 18 - s * 10, sy + 5 + Math.sin(time * 6 + s) * 2, 3, 2);
      }
      // Trenó festivo carmesim e dourado
      ctx.fillStyle = '#e63946';
      ctx.fillRect(sx - 14, sy + 2, 20, 7);
      ctx.fillStyle = '#fde047';
      ctx.fillRect(sx - 16, sy + 9, 24, 2);
      // Silhueta do Papai Noel (gorro vermelho + detalhe branco)
      ctx.fillStyle = '#e63946';
      ctx.beginPath();
      ctx.arc(sx - 4, sy - 1, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(sx - 7, sy - 5, 4, 2);
      // Rédeas douradas ligando às 3 renas voadoras
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx + 6, sy + 4);
      ctx.lineTo(sx + 56, sy + 1);
      ctx.stroke();
      for (let r = 0; r < 3; r++) {
        const rx = sx + 22 + r * 16;
        const ry = sy + Math.sin(time * 6 + r) * 2.5;
        ctx.fillStyle = '#cbd5e1';
        ctx.fillRect(rx - 4, ry + 1, 9, 4);
        ctx.fillRect(rx + 3, ry - 2, 3, 3);
        // Nariz luminoso na rena guia
        if (r === 2) {
          ctx.fillStyle = '#ff4d6d';
          ctx.fillRect(rx + 6, ry - 1, 2.5, 2.5);
        }
      }
      ctx.restore();
    }
  }

  renderWorldOverlay(ctx, player, nexo, camera) {
    // Em W4 durante Maré de Eclipse, NEXO projeta uma aura calorosa de luz ao redor de BOLT
    if (this.setPieceActive && this.worldId === 'W4' && player && nexo) {
      const px = player.x + player.w * 0.5 - camera.x;
      const py = player.y + player.h * 0.5 - camera.y;
      ctx.save();
      const grad = ctx.createRadialGradient(px, py, 64, px, py, 270);
      grad.addColorStop(0, 'rgba(0, 229, 255, 0.08)');
      grad.addColorStop(0.55, 'rgba(14, 7, 26, 0.14)');
      grad.addColorStop(1, 'rgba(10, 4, 22, 0.44)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
      ctx.restore();
    }
  }
}
