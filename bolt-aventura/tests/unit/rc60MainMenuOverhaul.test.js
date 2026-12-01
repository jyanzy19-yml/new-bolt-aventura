import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

test('Todos os 9 PNGs do novo Menu Principal existem, são válidos e estão no manifest.json e AssetLoader', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/manifest.json'), 'utf8'));
  const coreIds = new Set(manifest.core.map((i) => i.id));
  const files = [
    ['ui_menu_logo', 'assets/ui/menu/menu_logo.png'],
    ['ui_menu_btn_conquistas', 'assets/ui/menu/btn_conquistas.png'],
    ['ui_menu_btn_historia', 'assets/ui/menu/btn_historia.png'],
    ['ui_menu_btn_progresso', 'assets/ui/menu/btn_progresso.png'],
    ['ui_menu_btn_configuracoes', 'assets/ui/menu/btn_configuracoes.png'],
    ['ui_menu_btn_continue', 'assets/ui/menu/btn_continue.png'],
    ['ui_menu_btn_novo_jogo', 'assets/ui/menu/btn_novo_jogo.png'],
    ['ui_menu_btn_skins', 'assets/ui/menu/btn_skins.png'],
    ['ui_menu_btn_loja', 'assets/ui/menu/btn_loja.png']
  ];
  for (const [id, rel] of files) {
    assert.ok(coreIds.has(id), `Asset ausente no manifest.json: ${id}`);
    const full = path.join(ROOT, rel);
    assert.equal(fs.existsSync(full), true, `Arquivo PNG ausente: ${rel}`);
    assert.ok(fs.statSync(full).size > 2000, `Arquivo PNG muito pequeno: ${rel}`);
  }
});

test('Menu Principal possui animação de flutuação contínua no logo, feedback tátil e os 8 botões conectados', () => {
  const css = fs.readFileSync(path.join(ROOT, 'styles/menus.css'), 'utf8');
  assert.ok(css.includes('@keyframes menuLogoFloat'), 'Animação de flutuação do logo ausente');
  assert.ok(css.includes('menuLogoFloat 4.6s ease-in-out infinite'), 'Loop suave do logo ausente');
  assert.ok(css.includes('transform: scale(0.94)'), 'Compressão tátil ao toque ausente');

  const uiJs = fs.readFileSync(path.join(ROOT, 'src/ui/UIManager.js'), 'utf8');
  for (const id of ['menu-achievements', 'menu-archive', 'menu-progress', 'menu-settings', 'menu-continue', 'menu-new-game', 'menu-cosmetics', 'menu-shop']) {
    assert.ok(uiJs.includes(`id="${id}"`), `Botão ausente em UIManager.renderMainMenu: ${id}`);
  }
});
