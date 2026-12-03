export const DARK_FANTASY_SHOP_ITEMS = Object.freeze([
  { id: 'df_crimson_elixir', name: 'Elixir Carmesim', category: 'Poção', price: 25, consumable: true, icon: './assets/ui/shop/item_crimson_elixir.png', color: '#fb7185', description: 'Restaura +60 HP imediatamente (ou guarda no inventário para usar quando precisar).' },
  { id: 'df_obsidian_aegis', name: 'Égide de Obsidiana', category: 'Equipamento', price: 35, consumable: true, icon: './assets/ui/shop/item_obsidian_aegis.png', color: '#38bdf8', description: 'Ativa imediatamente um Escudo de Sobrecarga que absorve dano e dispara Contra-Pulso.' },
  { id: 'df_umbral_tonic', name: 'Tônico de Fúria Umbral', category: 'Poção', price: 45, consumable: true, icon: './assets/ui/shop/item_umbral_tonic.png', color: '#f97316', description: 'Amplia o dano de todas as armas de BOLT em +35% durante o restante da fase atual.' },
  { id: 'df_rune_core', name: 'Núcleo de Aprimoramento', category: 'Recurso', price: 55, consumable: false, repeatable: true, icon: './assets/ui/shop/item_rune_core.png', color: '#c084fc', description: 'Concede +3 Componentes de Melhoria permanentes salvos no seu slot de campanha.' },
  { id: 'df_raven_amulet', name: 'Amuleto do Corvo', category: 'Relíquia', price: 65, consumable: false, repeatable: false, icon: './assets/ui/shop/item_raven_amulet.png', color: '#a855f7', description: 'Relíquia permanente: reduz a recarga do DASH em 18% e reforça sua agilidade nas torres.' },
  { id: 'df_overcharge_prism', name: 'Prisma de Sobrecarga', category: 'Equipamento', price: 40, consumable: true, icon: './assets/ui/shop/item_overcharge_prism.png', color: '#22d3ee', description: 'Recarrega instantaneamente a habilidade do NEXO e ativa Sobrecarga Crono imediata.' }
]);
export function getDarkFantasyShopItem(itemId) { return DARK_FANTASY_SHOP_ITEMS.find((i) => i.id === itemId) || null; }
export function getShopItemCount(st, itemId) { return Math.max(0, Number(st?.df_inventory?.[itemId] || 0)); }
export function hasOwnedDarkFantasyRelic(st, itemId) { return Array.isArray(st?.df_owned_relics) && st.df_owned_relics.includes(itemId); }
export function canPurchaseDarkFantasyItem(st, itemId) {
  const item = getDarkFantasyShopItem(itemId);
  if (!item || !st) return false;
  if (!item.consumable && !item.repeatable && hasOwnedDarkFantasyRelic(st, itemId)) return false;
  return (st.chrono_crystals || 0) >= item.price;
}
export function purchaseDarkFantasyItem({ progress, player, nexo, combat, itemId }) {
  const item = getDarkFantasyShopItem(itemId);
  if (!item || !progress?.state) return { ok: false, reason: 'Item inválido.' };
  if (!canPurchaseDarkFantasyItem(progress.state, itemId)) return { ok: false, reason: 'Cristais insuficientes ou relíquia já adquirida.' };
  progress.state.chrono_crystals = Math.max(0, (progress.state.chrono_crystals || 0) - item.price);
  if (!progress.state.df_inventory || typeof progress.state.df_inventory !== 'object') progress.state.df_inventory = {};
  if (!Array.isArray(progress.state.df_owned_relics)) progress.state.df_owned_relics = [];
  if (item.id === 'df_rune_core') { progress.state.upgrade_components = (progress.state.upgrade_components || 0) + 3; return { ok: true, appliedNow: true, message: '+3 Componentes de Melhoria adicionados ao slot!' }; }
  if (item.id === 'df_raven_amulet') { if (!progress.state.df_owned_relics.includes(item.id)) progress.state.df_owned_relics.push(item.id); if (player) player.dashCooldownScale = 0.82; return { ok: true, appliedNow: true, message: 'Amuleto do Corvo equipado! Recarga do DASH -18%.' }; }
  const r = applyCons({ item, player, nexo, combat });
  if (r.applied) return { ok: true, appliedNow: true, message: r.message };
  progress.state.df_inventory[item.id] = getShopItemCount(progress.state, item.id) + 1;
  return { ok: true, appliedNow: false, message: `${item.name} guardado no seu inventário!` };
}
export function useInventoryDarkFantasyItem({ progress, player, nexo, combat, itemId }) {
  const item = getDarkFantasyShopItem(itemId);
  if (!item || !progress?.state) return { ok: false, reason: 'Item inválido.' };
  const qty = getShopItemCount(progress.state, itemId);
  if (qty <= 0) return { ok: false, reason: 'Sem unidades no inventário.' };
  const r = applyCons({ item, player, nexo, combat, forceApply: true });
  if (!r.applied) return { ok: false, reason: r.message };
  progress.state.df_inventory[item.id] = Math.max(0, qty - 1);
  return { ok: true, message: r.message };
}
function applyCons({ item, player, nexo, combat, forceApply = false }) {
  if (item.id === 'df_crimson_elixir') { if (player?.health && player.health.hp < player.health.maxHp) return { applied: true, message: `Elixir Carmesim usado: +${player.health.heal(60)} HP restaurados!` }; return { applied: false, message: forceApply ? 'Energia já em 100%.' : 'HP cheio — armazenado.' }; }
  if (item.id === 'df_obsidian_aegis') { if (player && !player.hasOverchargeShield) { player.grantOverchargeShield?.(); return { applied: true, message: 'Égide de Obsidiana ativada!' }; } return { applied: false, message: forceApply ? 'Escudo já ativo.' : 'Escudo ativo — armazenado.' }; }
  if (item.id === 'df_umbral_tonic') { if (combat) { combat.temporaryDamageMultiplier = Math.max(combat.temporaryDamageMultiplier || 1, 1.35); return { applied: true, message: 'Fúria Umbral ativa: +35% de dano!' }; } return { applied: false, message: 'Armazenado.' }; }
  if (item.id === 'df_overcharge_prism') { if (nexo) { nexo.abilityCooldown = 0; nexo.overchargeTimer = Math.max(nexo.overchargeTimer || 0, 8.0); return { applied: true, message: 'Prisma de Sobrecarga ativado!' }; } return { applied: false, message: 'Armazenado.' }; }
  return { applied: false, message: 'Armazenado.' };
}
