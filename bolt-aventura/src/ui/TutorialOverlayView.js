import { TUTORIAL_LEVEL_ID } from '../core/constants.js';
import { renderUiIcon } from './MenuVisuals.js';

export const TUTORIAL_TOPICS_9 = Object.freeze([
  { id: 'move',       icon: 'gamepad',  botFrame: 1, title: 'Movimentação',       badge: 'BÁSICO',   speech: '“Use o analógico virtual à esquerda (ou A/D e Setas) para guiar BOLT pelas plataformas com precisão!”' },
  { id: 'jump',       icon: 'play',     botFrame: 2, title: 'Pulo',               badge: 'BÁSICO',   speech: '“Toque em PULO para saltar. Segure um pouco mais para alcançar plataformas mais altas — há coyote time para saltos na borda!”' },
  { id: 'doublejump', icon: 'speedrun', botFrame: 7, title: 'Pulo Duplo',         badge: 'MOBILIDADE', speech: '“Toque em PULO novamente no ar para ativar os propulsores de BOLT e corrigir sua trajetória!”' },
  { id: 'walljump',   icon: 'fastfwd',  botFrame: 3, title: 'Wall Jump',          badge: 'MOBILIDADE', speech: '“Encoste em paredes verticais no ar para deslizar devagar e toque em PULO para impulsionar para o lado oposto!”' },
  { id: 'combat',     icon: 'swords',   botFrame: 4, title: 'Combate & Dash',     badge: 'AÇÃO',     speech: '“Use o DASH com propulsor para atravessar ataques telegráficos e encurtar distância contra inimigos!”' },
  { id: 'weapons',    icon: 'weapon',   botFrame: 2, title: 'Armas de BOLT',      badge: 'ARSENAL',  speech: '“Alterne entre Pistola Crono (rápida), Tríplice Prisma (leque de 3 feixes) e Laser Nexo (perfurante) usando ARMA!”' },
  { id: 'nexo',       icon: 'nexo',     botFrame: 5, title: 'Habilidades NEXO',   badge: 'COMPANHEIRO', speech: '“Toque em NEXO para disparar Pulso EMP, Escudo de Fase ou Sobrecarga Crono. Troque a habilidade no HUD ou no Hangar!”' },
  { id: 'mobile',     icon: 'gear',     botFrame: 0, title: 'Controles Mobile',   badge: 'ANDROID',  speech: '“Em Configurações > Customizar Botões, arraste, redimensione e ajuste a transparência de cada botão touch como preferir!”' },
  { id: 'interact',   icon: 'radar',    botFrame: 6, title: 'Interações & Relíquias', badge: 'EXPLORAÇÃO', speech: '“Quando o ícone INTERAGIR aparecer perto de NPCs, terminais de puzzle, baús ou relíquias, toque em INT para ativar!”' }
]);

export function buildTutorialGuideHtml(progress, activeTopicId = 'move') {
  const flags = progress?.state?.narrative_flags || {};
  const seenCount = TUTORIAL_TOPICS_9.filter((t) => flags[`tut_seen_${t.id}`]).length;
  const active = TUTORIAL_TOPICS_9.find((t) => t.id === activeTopicId) || TUTORIAL_TOPICS_9[0];
  const framePct = (active.botFrame / 7) * 100;

  const listHtml = TUTORIAL_TOPICS_9.map((t) => {
    const seen = Boolean(flags[`tut_seen_${t.id}`]);
    const isAct = t.id === active.id;
    return `
      <button class="bolt-tut-topic-btn ${isAct ? 'active' : ''} ${seen ? 'is-seen' : ''}" data-tut-topic="${t.id}" type="button">
        ${renderUiIcon(t.icon, 16)}
        <span style="flex:1;text-align:left">${t.title}</span>
        ${seen ? renderUiIcon('check', 13) : ''}
      </button>
    `;
  }).join('');

  return `
    <div class="bolt-holo-screen-backdrop bolt-astral-obs-bg">
      <div class="bolt-chrome-top" aria-hidden="true">
        <div class="bolt-chrome-brand"><img src="./assets/ui/menu/menu_logo.png" alt="" class="bolt-chrome-mini-logo" draggable="false" /></div>
        <div class="bolt-chrome-right-tag hud-mono">CENTRAL DE<br/>TUTORIAL</div>
      </div>

      <section class="bolt-menu-frame bolt-hub-frame" role="region" aria-label="Tutorial Visual e Ajuda de BOLT">
        <header class="bolt-menu-frame-header">
          <div class="bolt-menu-head-text">
            <div class="bolt-skins-eyebrow hud-mono">ROBÔ MENSAGEIRO · GUIA INTERATIVO (${seenCount}/${TUTORIAL_TOPICS_9.length} CONCLUÍDOS)</div>
            <h2 class="bolt-menu-head-title">TUTORIAL VISUAL & MECÂNICAS DE BOLT</h2>
            <p class="bolt-menu-head-sub">Lições já vistas ficam marcadas automaticamente para não repetir explicações desnecessárias.</p>
          </div>
          <div style="display:flex;gap:8px;align-items:center">
            <button id="btn-tut-play-arena" data-tut-launch="${TUTORIAL_LEVEL_ID}" class="bolt-chamfer-btn bolt-chamfer-emerald" type="button">${renderUiIcon('play', 15)} Praticar no Tutorial</button>
            <button id="btn-back-tutorial" class="bolt-chamfer-btn bolt-chamfer-cyan bolt-head-back-btn" type="button">${renderUiIcon('back', 15)} Voltar</button>
          </div>
        </header>

        <div class="bolt-tut-layout">
          <nav class="bolt-tut-list" aria-label="Tópicos de Tutorial">${listHtml}</nav>
          <div class="bolt-tut-stage">
            <div class="bolt-tut-bot-row">
              <div class="bolt-tut-bot-sprite" style="background-position:${framePct.toFixed(3)}% 0%" aria-hidden="true"></div>
              <div class="bolt-tut-speech-bubble">
                <div class="hud-mono" style="font-size:0.65rem;color:#fde047;font-weight:800;margin-bottom:4px">${active.badge} · ${active.title.toUpperCase()}</div>
                <p style="margin:0;color:#e0f2fe;font-size:0.86rem;line-height:1.45">${active.speech}</p>
              </div>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">
              <button id="btn-tut-mark-done" data-tut-complete="${active.id}" class="bolt-chamfer-btn bolt-chamfer-cyan" type="button">${renderUiIcon('check', 15)} Entendido · Próxima Lição</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}
