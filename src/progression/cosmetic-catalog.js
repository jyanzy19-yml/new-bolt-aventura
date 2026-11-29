import { DEFAULT_BOLT_PALETTE } from '../rendering/bolt-palette.js';

const palette = (body, head, eye, core, feet) => Object.freeze({ body, head, eye, core, feet });

export const COSMETIC_CATALOG = Object.freeze([
  {
    id: 'bolt_original',
    name: 'Original',
    unlock: { type: 'default' },
    unlockLabel: 'Disponível desde o início',
    palette: DEFAULT_BOLT_PALETTE,
  },
  {
    id: 'cybercore_rebuilt',
    name: 'Cybercore Reforjado',
    unlock: { type: 'fragment', fragmentId: 'origin' },
    unlockLabel: 'Conquiste o Fragmento da Origem',
    palette: palette('#71869c', '#b9c9d6', '#183a51', '#31c9e8', '#42576b'),
  },
  {
    id: 'memory_sands',
    name: 'Memória das Areias',
    unlock: { type: 'fragment', fragmentId: 'memory' },
    unlockLabel: 'Conquiste o Fragmento da Memória',
    palette: palette('#9c7044', '#e5c17b', '#5e2b14', '#ffd27a', '#6d492d'),
  },
  {
    id: 'truth_noir',
    name: 'Verdade Noir',
    unlock: { type: 'fragment', fragmentId: 'truth' },
    unlockLabel: 'Conquiste o Fragmento da Verdade',
    palette: palette('#292b36', '#e6dfd1', '#c43b46', '#e8b55c', '#15151d'),
  },
  {
    id: 'shadow_abyss',
    name: 'Sombra Abissal',
    unlock: { type: 'fragment', fragmentId: 'shadow' },
    unlockLabel: 'Conquiste o Fragmento da Sombra',
    palette: palette('#3b3153', '#6a5586', '#e1a7ff', '#9b56d6', '#211b30'),
  },
  {
    id: 'light_aurelia',
    name: 'Luz de Aurelia',
    unlock: { type: 'fragment', fragmentId: 'light' },
    unlockLabel: 'Conquiste o Fragmento da Luz',
    palette: palette('#b88a3b', '#f3dca1', '#704b18', '#fff0a8', '#80602d'),
  },
  {
    id: 'illusion_neon',
    name: 'Ilusão Neon',
    unlock: { type: 'fragment', fragmentId: 'illusion' },
    unlockLabel: 'Conquiste o Fragmento da Ilusão',
    palette: palette('#523e83', '#c58bff', '#00f4ff', '#ff59d6', '#2a2451'),
  },
  {
    id: 'balance_boreal',
    name: 'Equilíbrio Boreal',
    unlock: { type: 'fragment', fragmentId: 'balance' },
    unlockLabel: 'Conquiste o Fragmento do Equilíbrio',
    palette: palette('#7398b5', '#dcecf7', '#23567a', '#a8f4ff', '#486b89'),
  },
  {
    id: 'architect_temporal',
    name: 'Arquiteto Temporal',
    unlock: { type: 'architect_defeated' },
    unlockLabel: 'Derrote o Arquiteto Temporal',
    palette: palette('#b9b8d8', '#ecebff', '#6e57ff', '#ff78e4', '#625c8f'),
  },
]);

export const DEFAULT_COSMETIC_ID = 'bolt_original';
