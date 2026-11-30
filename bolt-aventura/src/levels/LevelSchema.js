export const REQUIRED_LEVEL_FIELDS = Object.freeze([
  'world_id',
  'level_id',
  'title',
  'narrative_role',
  'primary_objective',
  'secondary_objectives',
  'mechanics_introduced',
  'mechanics_combined',
  'par_time_sec',
  'bounds',
  'spawn',
  'solids',
  'oneWay',
  'moving',
  'specialPlatforms',
  'energyGates',
  'lockedDoors',
  'props',
  'hazards',
  'enemies',
  'checkpoints',
  'npcs',
  'items',
  'secrets',
  'events',
  'audio',
  'visual_theme',
  'completion_criteria',
  'qa_criteria'
]);

export function validateLevelData(level) {
  const errors = [];
  if (!level || typeof level !== 'object') {
    return { valid: false, errors: ['level must be an object'] };
  }
  for (const field of REQUIRED_LEVEL_FIELDS) {
    if (!(field in level)) {
      errors.push(`Missing required field: ${field}`);
    }
  }
  if (!Array.isArray(level.solids) || level.solids.length === 0) {
    errors.push('solids must be a non-empty array');
  }
  if (!level.spawn || typeof level.spawn.x !== 'number' || typeof level.spawn.y !== 'number') {
    errors.push('spawn must have numeric x and y');
  }
  if (!level.bounds || level.bounds.width < 960 || level.bounds.height < 540) {
    errors.push('bounds must be at least 960x540');
  }
  return { valid: errors.length === 0, errors };
}
