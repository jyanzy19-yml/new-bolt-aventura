# Contratos de Level Design e Renderização — BOLT · AVENTURA (`1.0.0-rc79`)

Este documento define as invariantes obrigatórias validadas automaticamente por `scripts/validate_level_schema.mjs`, `scripts/validate_project.py` e `tests/unit/levelReachability.test.js`.

## 1. Contrato de Checkpoints e Densidade de Sobrevivência
- **Posicionamento vertical exato (`y = topo_do_chão - 54`):** todo checkpoint deve estar ancorado sobre um sólido real (`s.y > 0`) contendo `cp.x + 17` com `s.y === cp.y + 54` (tolerância máxima `<= 4 px`).
- **Quantidade mínima por fase:** toda fase de progressão (e `W4-L12`) deve ter pelo menos `Math.floor(bounds.width / 1800)` checkpoints.
- **Densidade de cura/checkpoint (M6):** em Dark Fantasy (`W4-L1`..`W4-L12`), nenhum trecho entre `spawn`, `checkpoints`, itens `heal` e `goalPortal` pode ultrapassar **`2000 px`** sem um ponto de respiro ou recuperação.
- **Zero Softlock:** após respawn em qualquer checkpoint, o portal de saída (`goalPortal`) deve continuar 100% alcançável sem Dash.

## 2. Física do BOLT e Regra de Salto (Sem Dash)
- Hitbox `34 × 48 px`, velocidade `228 px/s`, gravidade `1480 px/s²`, salto simples `540 px/s` (teto físico `≈ 98,5 px`), salto duplo `495 px/s`.
- **Regra dos `90 px` para degraus simples:** transições imediatas de subida em degrau único devem respeitar **`<= 90 px`** de desnível vertical.
- **Alcançabilidade obrigatória sem Dash:** `48/48` fases de campanha completáveis sem Dash (`ADR-001` permanece opcional).

## 3. Organização Modular de `world4` e Contrato `frameState`
- As 12 fases do Universo 4 residem em `src/levels/data/world4/l1.js`..`l12.js`, agregadas em `src/levels/data/world4.js` (`export const WORLD_4_LEVELS`).
- `scripts/level-architect.mjs` pula `W4` preservando o level design manual.
- `CanvasRenderer.renderWorld(frameState)` valida `frameState` (`theme`, `camera`, `physics`, `player` obrigatórios; `w4WorldSystems` e `w4SubBosses` declarados explicitamente).
