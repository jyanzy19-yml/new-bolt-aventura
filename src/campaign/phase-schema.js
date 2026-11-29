const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isFiniteNumber = (value) => typeof value === 'number' && Number.isFinite(value);

export function validatePhaseDefinition(definition) {
  const errors = [];
  if (!isRecord(definition)) return { valid: false, errors: ['phase must be an object'] };
  if (typeof definition.id !== 'string' || !definition.id.trim()) errors.push('id must be a non-empty string');
  if (typeof definition.worldId !== 'string' || !definition.worldId.trim()) errors.push('worldId must be a non-empty string');
  if (!['prototype', 'blockout', 'campaign'].includes(definition.type)) errors.push('type must be prototype, blockout or campaign');
  if (!isRecord(definition.bounds) || !isFiniteNumber(definition.bounds.width) || definition.bounds.width <= 0
    || !isFiniteNumber(definition.bounds.height) || definition.bounds.height <= 0) errors.push('bounds must contain positive finite width and height');
  if (definition.bounds?.deathY !== undefined && (!isFiniteNumber(definition.bounds.deathY) || definition.bounds.deathY <= definition.bounds.height)) errors.push('bounds.deathY must be finite and below the playable height');
  if (!isRecord(definition.playerSpawn) || !isFiniteNumber(definition.playerSpawn.x)
    || !isFiniteNumber(definition.playerSpawn.y)) errors.push('playerSpawn must contain finite x and y');
  if (!Array.isArray(definition.platforms)) errors.push('platforms must be an array');
  if (!Array.isArray(definition.enemySpawns)) errors.push('enemySpawns must be an array');
  if (!Array.isArray(definition.checkpoints)) errors.push('checkpoints must be an array');
  if (definition.narrativeTriggers !== undefined && !Array.isArray(definition.narrativeTriggers)) errors.push('narrativeTriggers must be an array when provided');
  if (definition.interactables !== undefined && !Array.isArray(definition.interactables)) errors.push('interactables must be an array when provided');
  if (definition.tutorialPrompts !== undefined && !Array.isArray(definition.tutorialPrompts)) errors.push('tutorialPrompts must be an array when provided');

  const platformIds = new Set();
  for (const [index, platform] of (definition.platforms ?? []).entries()) {
    if (!isRecord(platform)) { errors.push(`platforms[${index}] must be an object`); continue; }
    if (typeof platform.id !== 'string' || !platform.id.trim()) errors.push(`platforms[${index}].id is required`);
    else if (platformIds.has(platform.id)) errors.push(`duplicate platform id: ${platform.id}`);
    else platformIds.add(platform.id);
    if (![platform.x, platform.y].every(isFiniteNumber)
      || !isFiniteNumber(platform.width) || platform.width <= 0
      || !isFiniteNumber(platform.height) || platform.height <= 0) errors.push(`platforms[${index}] has invalid geometry`);
    if (platform.oneWay !== undefined && typeof platform.oneWay !== 'boolean') errors.push(`platforms[${index}].oneWay must be boolean`);
  }

  const enemyIds = new Set();
  for (const [index, spawn] of (definition.enemySpawns ?? []).entries()) {
    if (!isRecord(spawn)) { errors.push(`enemySpawns[${index}] must be an object`); continue; }
    if (typeof spawn.id !== 'string' || !spawn.id.trim()) errors.push(`enemySpawns[${index}].id is required`);
    else if (enemyIds.has(spawn.id)) errors.push(`duplicate enemy spawn id: ${spawn.id}`);
    else enemyIds.add(spawn.id);
    if (typeof spawn.type !== 'string' || !spawn.type.trim()) errors.push(`enemySpawns[${index}].type is required`);
    if (![spawn.x, spawn.y].every(isFiniteNumber)) errors.push(`enemySpawns[${index}] has invalid coordinates`);
    for (const field of ['speed', 'patrolDistance', 'contactDamage', 'maxHealth']) {
      if (spawn[field] !== undefined && (!isFiniteNumber(spawn[field]) || spawn[field] <= 0)) errors.push(`enemySpawns[${index}].${field} must be positive and finite`);
    }
  }

  const tutorialIds = new Set();
  for (const [index, prompt] of (definition.tutorialPrompts ?? []).entries()) {
    if (!isRecord(prompt)) { errors.push(`tutorialPrompts[${index}] must be an object`); continue; }
    if (typeof prompt.id !== 'string' || !prompt.id.trim()) errors.push(`tutorialPrompts[${index}].id is required`);
    else if (tutorialIds.has(prompt.id)) errors.push(`duplicate tutorial prompt id: ${prompt.id}`);
    else tutorialIds.add(prompt.id);
    if (!isFiniteNumber(prompt.triggerX) || typeof prompt.text !== 'string' || !prompt.text.trim()) errors.push(`tutorialPrompts[${index}] has invalid trigger or text`);
  }

  const interactableIds = new Set();
  for (const [index, item] of (definition.interactables ?? []).entries()) {
    if (!isRecord(item)) { errors.push(`interactables[${index}] must be an object`); continue; }
    if (typeof item.id !== 'string' || !item.id.trim()) errors.push(`interactables[${index}].id is required`);
    else if (interactableIds.has(item.id)) errors.push(`duplicate interactable id: ${item.id}`);
    else interactableIds.add(item.id);
    if (typeof item.action !== 'string' || !item.action.trim()) errors.push(`interactables[${index}].action is required`);
    if (![item.x, item.y].every(isFiniteNumber) || !isFiniteNumber(item.width) || item.width <= 0
      || !isFiniteNumber(item.height) || item.height <= 0) errors.push(`interactables[${index}] has invalid geometry`);
    if (item.once !== undefined && typeof item.once !== 'boolean') errors.push(`interactables[${index}].once must be boolean`);
  }

  const triggerIds = new Set();
  for (const [index, trigger] of (definition.narrativeTriggers ?? []).entries()) {
    if (!isRecord(trigger)) { errors.push(`narrativeTriggers[${index}] must be an object`); continue; }
    if (typeof trigger.id !== 'string' || !trigger.id.trim()) errors.push(`narrativeTriggers[${index}].id is required`);
    else if (triggerIds.has(trigger.id)) errors.push(`duplicate narrative trigger id: ${trigger.id}`);
    else triggerIds.add(trigger.id);
    if (typeof trigger.event !== 'string' || !trigger.event.trim()) errors.push(`narrativeTriggers[${index}].event is required`);
    if (![trigger.x, trigger.y].every(isFiniteNumber) || !isFiniteNumber(trigger.width) || trigger.width <= 0
      || !isFiniteNumber(trigger.height) || trigger.height <= 0) errors.push(`narrativeTriggers[${index}] has invalid geometry`);
  }

  const checkpointIds = new Set();
  for (const [index, checkpoint] of (definition.checkpoints ?? []).entries()) {
    if (!isRecord(checkpoint)) { errors.push(`checkpoints[${index}] must be an object`); continue; }
    if (typeof checkpoint.id !== 'string' || !checkpoint.id.trim()) errors.push(`checkpoints[${index}].id is required`);
    else if (checkpointIds.has(checkpoint.id)) errors.push(`duplicate checkpoint id: ${checkpoint.id}`);
    else checkpointIds.add(checkpoint.id);
    if (![checkpoint.x, checkpoint.y].every(isFiniteNumber)
      || !isFiniteNumber(checkpoint.width) || checkpoint.width <= 0
      || !isFiniteNumber(checkpoint.height) || checkpoint.height <= 0
      || !isRecord(checkpoint.respawn)
      || ![checkpoint.respawn.x, checkpoint.respawn.y].every(isFiniteNumber)) errors.push(`checkpoints[${index}] has invalid geometry or respawn`);
  }
  return { valid: errors.length === 0, errors };
}

export function assertPhaseDefinition(definition) {
  const result = validatePhaseDefinition(definition);
  if (!result.valid) throw new TypeError(`Invalid phase definition: ${result.errors.join('; ')}`);
  return definition;
}
