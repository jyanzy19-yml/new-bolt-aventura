import { BALANCE_CONFIG } from '../../config/BalanceConfig.js';

const W = BALANCE_CONFIG.weapons;

// 3 distinct starting weapons with unique behaviors, cadence, range, and tactical identity.
export const WEAPON_LIST = Object.freeze([
  {
    id: 'pistol',
    name: 'Pistola Crono',
    shortName: 'PISTOLA',
    type: 'projectile',
    cooldown: W.pistol.cooldown,
    damage: W.pistol.damage,
    speed: W.pistol.speed,
    range: W.pistol.range,
    projectilesPerShot: 1,
    spreadDeg: [0],
    piercing: false,
    color: '#00e5ff',
    radius: W.pistol.radius,
    description: 'Disparo rápido, preciso e versátil para média distância.'
  },
  {
    id: 'triple',
    name: 'Tríplice Prisma',
    shortName: 'TRÍPLICE',
    type: 'projectile',
    cooldown: W.triple.cooldown,
    damage: W.triple.damage,
    speed: W.triple.speed,
    range: W.triple.range,
    projectilesPerShot: 3,
    spreadDeg: W.triple.spreadDeg,
    piercing: false,
    color: '#ffca28',
    radius: W.triple.radius,
    description: 'Leque de 3 projéteis de curto alcance ideal contra grupos e alvos aéreos.'
  },
  {
    id: 'laser',
    name: 'Laser Nexo',
    shortName: 'LASER',
    type: 'beam',
    cooldown: W.laser.cooldown,
    damage: W.laser.damage,
    range: W.laser.range,
    beamDuration: W.laser.beamDuration,
    piercing: true,
    armorBreak: true,
    color: '#ff4ecd',
    description: 'Feixe concentrado perfurante que atravessa inimigos em linha e rompe escudos.'
  }
]);

export function getWeaponByIndex(idx) {
  const safe = ((idx % WEAPON_LIST.length) + WEAPON_LIST.length) % WEAPON_LIST.length;
  return WEAPON_LIST[safe];
}
