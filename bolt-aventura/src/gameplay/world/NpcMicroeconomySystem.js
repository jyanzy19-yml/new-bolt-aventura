// Sistema de Vida Própria, Microeconomia Diegética NPC-para-NPC e Eventos Dinâmicos por Fase
// Usa exclusivamente sprites autorais: `world_market_stalls.png`, `world_trade_goods.png` e `ambient_npcs_and_fauna.png`.

const WORLD_MARKET_CATALOG = Object.freeze({
  W1: {
    stallCol: 0,
    goods: [
      { itemCol: 2, name: 'Célula de Energia',  merchant: 'Técnico de Células',   buyer: 'Engenheiro de Subestação' },
      { itemCol: 1, name: 'Kit de Ferramentas', merchant: 'Vendedor de Peças',    buyer: 'Operador de Condutos' },
      { itemCol: 4, name: 'Farol Holográfico',  merchant: 'Artífice de Rede',     buyer: 'Vigia de Dados' }
    ],
    events: [
      { title: 'FEIRA DE COMPONENTES CYBERCORE', desc: 'Técnicos negociam células de energia sob os condutos.', bonus: 12 },
      { title: 'COMBOIO DE RECARGA DE REDE',     desc: 'Suprimentos elétricos chegam à estação central.',       bonus: 15 },
      { title: 'MUTIRÃO DE REPARO DE SERVIDOR',  desc: 'Moradores compram ferramentas para estabilizar o setor.',bonus: 16 }
    ]
  },
  W2: {
    stallCol: 1,
    goods: [
      { itemCol: 0, name: 'Especiarias Solares', merchant: 'Mercador de Especiarias', buyer: 'Escriba da Pirâmide' },
      { itemCol: 3, name: 'Óleo Fotovoltaico',   merchant: 'Alquimista Solar',        buyer: 'Artífice de Obeliscos' },
      { itemCol: 4, name: 'Lanterna do Oásis',   merchant: 'Forjador de Latão',       buyer: 'Guia das Dunas' }
    ],
    events: [
      { title: 'MERCADO DAS AREIAS DOURADAS',    desc: 'Caravanas trocam especiarias e óleos fotovoltaicos.',   bonus: 14 },
      { title: 'RITUAL DE CALIBRAÇÃO SOLAR',     desc: 'Escribas reúnem lanternas e elixires nos obeliscos.',   bonus: 16 },
      { title: 'CARAVANA DO OÁSIS CRONO',        desc: 'Viajantes reabastecem provisões antes da travessia.',   bonus: 18 }
    ]
  },
  W3: {
    stallCol: 2,
    goods: [
      { itemCol: 1, name: 'Engrenagens Finas',   merchant: 'Relojoeiro de Bancada',   buyer: 'Mecânico dos Cofres' },
      { itemCol: 3, name: 'Tônico Noturno',      merchant: 'Boticário Art Déco',      buyer: 'Vigia dos Holofotes' },
      { itemCol: 4, name: 'Lanterna de Latão',   merchant: 'Artífice de Beco',        buyer: 'Detetive Civil' }
    ],
    events: [
      { title: 'MERCADO CLANDESTINO DA MEIA-NOITE', desc: 'Relojoeiros e vigias negociam peças sob a garoa.',   bonus: 15 },
      { title: 'TROCA DE CIFRAS E TÔNICOS',         desc: 'Habitantes abastecem lanternas para a ronda noturna.',bonus: 17 },
      { title: 'REPARO DA PONTE DOS RELÓGIOS',      desc: 'Artífices compram ferramentas para conter o nevoeiro.',bonus: 18 }
    ]
  },
  W4: {
    stallCol: 3,
    goods: [
      { itemCol: 0, name: 'Pão & Provisões',     merchant: 'Padeiro do Reino',        buyer: 'Aldeão das Muralhas' },
      { itemCol: 1, name: 'Ferragens de Forja',  merchant: 'Ferreiro Local',          buyer: 'Construtor de Pontes' },
      { itemCol: 3, name: 'Poção de Ervas',      merchant: 'Herbalista do Claustro',  buyer: 'Explorador das Torres' },
      { itemCol: 4, name: 'Lanterna Encantada',  merchant: 'Artesão de Lanternas',    buyer: 'Sentinela da Vila' }
    ],
    events: [
      { title: 'FEIRA MEDIEVAL DO REINO',        desc: 'Moradores compram pão quente, ferragens e lanternas.',  bonus: 16 },
      { title: 'TURNO DAS FORJAS E OFICINAS',    desc: 'Artesãos adquirem ferramentas e poções para o turno.',  bonus: 18 },
      { title: 'VIGÍLIA DAS LANTERNAS MÁGICAS',  desc: 'Habitantes preparam luzes contra a sombra de Malakor.', bonus: 20 }
    ]
  },
  W5: {
    stallCol: 3,
    goods: [
      { itemCol: 0, name: 'Pão Dourado',         merchant: 'Padeira da Praça',        buyer: 'Escudeiro do Bastião' },
      { itemCol: 1, name: 'Ferramentas Reais',   merchant: 'Mestre Armeiro',          buyer: 'Ferreiro do Crepúsculo' },
      { itemCol: 4, name: 'Lanterna Solar',      merchant: 'Artesão Real',            buyer: 'Mensageira do Vilarejo' }
    ],
    events: [
      { title: 'FESTIVAL DO PÔR DO SOL',         desc: 'Mercadores exibem pão dourado e ferramentas reais.',    bonus: 16 },
      { title: 'COMBOIO DOS AQUEDUTOS',          desc: 'Escudeiros abastecem mantimentos para as muralhas.',    bonus: 18 },
      { title: 'FEIRA DOS BASTIÕES',             desc: 'Oficinas operam a todo vapor no fim da tarde.',         bonus: 20 }
    ]
  },
  W6: {
    stallCol: 4,
    goods: [
      { itemCol: 2, name: 'Fita & Cristal Synth',merchant: 'Curador de Vinil',        buyer: 'Técnica de Palco' },
      { itemCol: 3, name: 'Elixir Neon',         merchant: 'Barista Holográfico',     buyer: 'Dançarino Synth' },
      { itemCol: 1, name: 'Ferramenta Prisma',   merchant: 'Engenheiro de Palco',     buyer: 'Operador de Luzes' }
    ],
    events: [
      { title: 'HORA DO RUSH EM LAS VEGAS NEON', desc: 'Habitantes compram discos synth e elixires brilhantes.',bonus: 18 },
      { title: 'SOBRECARGA DO CALÇADÃO PRISMA',  desc: 'Técnicos correm por ferramentas para manter os holofotes.',bonus: 20 },
      { title: 'FEIRA HOLOGRÁFICA NOTURNA',      desc: 'Quiosques iluminam a avenida com cristais musicais.',   bonus: 22 }
    ]
  },
  W7: {
    stallCol: 5,
    goods: [
      { itemCol: 0, name: 'Chocolate & Doces',   merchant: 'Confeiteiro de Inverno',  buyer: 'Morador da Avenida' },
      { itemCol: 4, name: 'Lanterna de Natal',   merchant: 'Artesão de Presentes',    buyer: 'Engenheira da Aurora' },
      { itemCol: 1, name: 'Ferramentas Térmicas',merchant: 'Oficina Polar',           buyer: 'Guardião dos Trilhos' }
    ],
    events: [
      { title: 'FEIRA NATALINA DE NOVA YORK',    desc: 'Moradores compram bebidas quentes e presentes na neve.',bonus: 18 },
      { title: 'ENTREGA DE INVERNO DA AURORA',   desc: 'Lanternas e ferramentas aquecem as estações geladas.',  bonus: 20 },
      { title: 'VÉSPERA DAS LUZES DE INVERNO',   desc: 'Barracas festivas iluminam o bairro sob os flocos.',   bonus: 22 }
    ]
  }
});

export class NpcMicroeconomySystem {
  constructor() {
    this.active = false;
    this.worldId = 'W1';
    this.levelId = null;
    this.stalls = [];
    this.traders = [];
    this.stageEvent = null;
    this.eventTriggered = false;
    this.tradesCompleted = 0;
  }

  load(level) {
    this.stalls.length = 0;
    this.traders.length = 0;
    this.stageEvent = null;
    this.eventTriggered = false;
    this.tradesCompleted = 0;
    this.worldId = level?.world_id || 'W1';
    this.levelId = level?.level_id || null;
    this.active = Boolean(level && !level.boss && level.level_id !== 'TUTORIAL' && WORLD_MARKET_CATALOG[this.worldId]);
    if (!this.active) return;

    const cat = WORLD_MARKET_CATALOG[this.worldId];
    const stageNum = Math.max(1, parseInt(String(this.levelId).split('L')[1] || '1', 10) || 1);
    const wideSolids = (level.solids || []).filter((s) => s.y > 0 && !s.isHighPlateau && s.w >= 340);
    if (!wideSolids.length) {
      this.active = false;
      return;
    }

    // Escolha determinística diferente por fase (nunca repete a mesma mercadoria principal!)
    const stallCount = wideSolids.length >= 6 ? 2 : 1;
    for (let si = 0; si < stallCount; si++) {
      const solidIdx = Math.min(wideSolids.length - 1, Math.floor(wideSolids.length * (si === 0 ? 0.24 : 0.62)));
      const anchor = wideSolids[solidIdx];
      const good = cat.goods[(stageNum + si - 1) % cat.goods.length];
      const stallX = Math.round(anchor.x + Math.min(anchor.w - 136, Math.max(48, anchor.w * 0.36)));
      const floorY = Math.round(anchor.y);

      const stall = {
        id: `stall_${this.levelId}_${si}`,
        x: stallX,
        y: floorY - 88,
        floorY,
        w: 104,
        h: 88,
        stallCol: cat.stallCol,
        good,
        busyTimer: 0
      };
      this.stalls.push(stall);

      // Morador comprador com rotina autônoma: trabalhar -> caminhar até a barraca -> negociar -> carregar item de volta!
      const homeLeft = Math.round(anchor.x + 28);
      const homeRight = Math.round(anchor.x + anchor.w - 64);
      const buyerHomeX = (stallX - homeLeft > homeRight - (stallX + stall.w)) ? homeLeft : homeRight;
      const stallStandX = buyerHomeX < stallX ? (stallX - 24) : (stallX + stall.w - 8);

      this.traders.push({
        id: `buyer_${this.levelId}_${si}`,
        name: good.buyer,
        merchantName: good.merchant,
        stallId: stall.id,
        stallCol: cat.stallCol,
        itemCol: good.itemCol,
        itemName: good.name,
        npcRow: (stageNum + si) % 2, // citizen_hat (0) ou citizen_crown (1)
        x: buyerHomeX,
        y: floorY - 46,
        floorY,
        w: 36,
        h: 46,
        homeX: buyerHomeX,
        stallX: stallStandX,
        facing: stallStandX >= buyerHomeX ? 1 : -1,
        state: 'work', // work | walk_to_stall | negotiate | carry_home | shelter
        stateTimer: 1.8 + si * 1.4,
        carryingItem: false,
        holdingUmbrella: false,
        tradeBubbleTimer: 0,
        animPhase: si * 1.3
      });
    }

    const evDef = cat.events[(stageNum - 1) % cat.events.length];
    const primaryStall = this.stalls[0];
    this.stageEvent = {
      id: `living_event_${this.levelId}`,
      title: evDef.title,
      desc: evDef.desc,
      bonusCrystals: evDef.bonus,
      triggerX: primaryStall.x - 180
    };
  }

  update(dt, player, { isRaining = false, ui = null, progress = null, events = null } = {}) {
    if (!this.active) return;
    const px = player ? (player.x + player.w * 0.5) : -9999;

    // Disparo único do evento dinâmico vivo ao entrar no setor habitado
    if (this.stageEvent && !this.eventTriggered && player && px >= this.stageEvent.triggerX) {
      this.eventTriggered = true;
      ui?.showToast?.(`✦ ${this.stageEvent.title} — ${this.stageEvent.desc}`, 3400);
      if (progress?.addChronoCrystals && this.stageEvent.bonusCrystals) {
        progress.addChronoCrystals(this.stageEvent.bonusCrystals);
      }
      events?.emit?.('world:living_event', { levelId: this.levelId, event: this.stageEvent });
    }

    for (const st of this.stalls) {
      if (st.busyTimer > 0) st.busyTimer = Math.max(0, st.busyTimer - dt);
    }

    for (const tr of this.traders) {
      if (player && Math.abs(tr.x - px) > 1050) continue;
      tr.animPhase += dt * 4.5;
      tr.holdingUmbrella = Boolean(isRaining);
      if (tr.tradeBubbleTimer > 0) tr.tradeBubbleTimer = Math.max(0, tr.tradeBubbleTimer - dt);

      const moveSpeed = isRaining ? 68 : 44;

      if (tr.state === 'work') {
        tr.stateTimer -= dt;
        if (tr.stateTimer <= 0) {
          tr.state = 'walk_to_stall';
          tr.carryingItem = false;
        }
      } else if (tr.state === 'walk_to_stall') {
        const dx = tr.stallX - tr.x;
        if (Math.abs(dx) <= 4) {
          tr.x = tr.stallX;
          tr.state = 'negotiate';
          tr.stateTimer = 2.1;
          tr.tradeBubbleTimer = 2.1;
          const st = this.stalls.find((s) => s.id === tr.stallId);
          if (st) st.busyTimer = 2.1;
        } else {
          tr.facing = dx >= 0 ? 1 : -1;
          tr.x += tr.facing * moveSpeed * dt;
        }
      } else if (tr.state === 'negotiate') {
        tr.stateTimer -= dt;
        if (tr.stateTimer <= 0) {
          tr.carryingItem = true;
          tr.state = 'carry_home';
          this.tradesCompleted += 1;
        }
      } else if (tr.state === 'carry_home') {
        const dx = tr.homeX - tr.x;
        if (Math.abs(dx) <= 4) {
          tr.x = tr.homeX;
          tr.state = 'work';
          tr.stateTimer = 3.2;
          tr.carryingItem = false;
        } else {
          tr.facing = dx >= 0 ? 1 : -1;
          tr.x += tr.facing * (moveSpeed * 0.85) * dt;
        }
      }
    }
  }

  render(ctx, camera, time, assets) {
    if (!this.active || !ctx || !camera) return;
    const stallSheet = assets?.get?.('world_market_stalls');
    const goodsSheet = assets?.get?.('world_trade_goods');
    const npcSheet = assets?.get?.('ambient_npcs_and_fauna');

    // 1. Barracas culturais de comércio
    for (const st of this.stalls) {
      if (!camera.isVisible(st.x - 16, st.y - 24, st.w + 32, st.h + 32)) continue;
      if (stallSheet && stallSheet.width >= 768) {
        const sRow = st.busyTimer > 0 ? 1 : 0;
        ctx.drawImage(stallSheet, st.stallCol * 128, sRow * 128, 128, 128, Math.round(st.x), Math.round(st.y), st.w, st.h);
      }
      // Mercador atendendo atrás/ao lado do balcão
      if (npcSheet && npcSheet.width >= 384) {
        const mCol = Math.floor((time || 0) * 5 + st.stallCol) % 6;
        const mRow = st.stallCol % 2 === 0 ? 1 : 0;
        ctx.drawImage(npcSheet, mCol * 64, mRow * 64, 64, 64, Math.round(st.x + st.w - 50), Math.round(st.floorY - 76), 72, 76);
      }
    }

    // 2. Moradores autônomos comprando, negociando, carregando mercadorias e abrindo guarda-chuva na chuva!
    for (const tr of this.traders) {
      if (!camera.isVisible(tr.x - 24, tr.y - 44, tr.w + 48, tr.h + 56)) continue;
      const rx = Math.round(tr.x);
      const ry = Math.round(tr.y);
      const col = Math.floor((time || 0) * (tr.state === 'walk_to_stall' || tr.state === 'carry_home' ? 8 : 4) + tr.animPhase) % 6;

      if (npcSheet && npcSheet.width >= 384) {
        ctx.save();
        const drawY = ry + (tr.h || 48) - 76;
        if (tr.facing < 0) {
          ctx.translate(rx + 72, drawY);
          ctx.scale(-1, 1);
          ctx.drawImage(npcSheet, col * 64, tr.npcRow * 64, 64, 64, 0, 0, 72, 76);
        } else {
          ctx.drawImage(npcSheet, col * 64, tr.npcRow * 64, 64, 64, rx, drawY, 72, 76);
        }
        ctx.restore();
      }

      if (goodsSheet && goodsSheet.width >= 384) {
        const gRow = Math.floor((time || 0) * 4) % 2;
        // Guarda-chuva aberto durante chuva/tempestade!
        if (tr.holdingUmbrella) {
          ctx.drawImage(goodsSheet, 5 * 64, gRow * 64, 64, 64, rx + 2, ry - 26, 38, 38);
        }
        // Item comprado carregado visivelmente nas mãos de volta para a estação!
        if (tr.carryingItem) {
          const itemX = tr.facing >= 0 ? rx + 24 : rx - 4;
          ctx.drawImage(goodsSheet, tr.itemCol * 64, gRow * 64, 64, 64, itemX, ry + 14, 26, 26);
        }
        // Balão diegético de negociação (troca de moeda + item!)
        if (tr.tradeBubbleTimer > 0) {
          const bob = Math.sin((time || 0) * 6) * 2.5;
          ctx.save();
          ctx.fillStyle = 'rgba(10, 18, 38, 0.90)';
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 1.4;
          ctx.fillRect(rx - 4, ry - 36 + bob, 48, 24);
          ctx.strokeRect(rx - 4, ry - 36 + bob, 48, 24);
          ctx.drawImage(goodsSheet, tr.itemCol * 64, 0, 64, 64, rx, ry - 34 + bob, 20, 20);
          ctx.fillStyle = '#fde047';
          ctx.font = '800 10px monospace';
          ctx.fillText('◈', rx + 26, ry - 20 + bob);
          ctx.restore();
        }
      }
    }
  }
}
