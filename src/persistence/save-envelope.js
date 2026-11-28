export const SAVE_SCHEMA_VERSION = 1;

function isRecord(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function isValidTimestamp(value) {
  return typeof value === 'string' && value.length > 0 &&
    Number.isFinite(Date.parse(value));
}

export function validateSaveData(data) {
  if (!isRecord(data)) {
    return { valid: false, reason: 'data-not-object' };
  }
  if (!isRecord(data.campaign)) {
    return { valid: false, reason: 'campaign-not-object' };
  }
  if (!isRecord(data.settings)) {
    return { valid: false, reason: 'settings-not-object' };
  }
  return { valid: true };
}

export function validateSaveEnvelope(envelope) {
  if (!isRecord(envelope)) {
    return { valid: false, reason: 'envelope-not-object' };
  }

  if (!Number.isInteger(envelope.schemaVersion)) {
    return { valid: false, reason: 'schema-version-invalid' };
  }

  if (envelope.schemaVersion !== SAVE_SCHEMA_VERSION) {
    return {
      valid: false,
      reason: 'unsupported-schema-version',
      schemaVersion: envelope.schemaVersion,
    };
  }

  if (!Number.isInteger(envelope.revision) || envelope.revision < 1) {
    return { valid: false, reason: 'revision-invalid' };
  }

  if (!isValidTimestamp(envelope.savedAt)) {
    return { valid: false, reason: 'saved-at-invalid' };
  }

  const dataValidation = validateSaveData(envelope.data);
  if (!dataValidation.valid) return dataValidation;

  return { valid: true };
}

export function createSaveEnvelope(data, { revision, savedAt }) {
  if (!Number.isInteger(revision) || revision < 1) {
    throw new RangeError('revision deve ser um inteiro positivo.');
  }
  if (!isValidTimestamp(savedAt)) {
    throw new TypeError('savedAt deve ser uma data válida em formato textual.');
  }

  const dataValidation = validateSaveData(data);
  if (!dataValidation.valid) {
    throw new TypeError(`Dados de save inválidos: ${dataValidation.reason}.`);
  }

  let clonedData;
  try {
    clonedData = JSON.parse(JSON.stringify(data));
  } catch (error) {
    throw new TypeError('Dados de save precisam ser serializáveis em JSON.', {
      cause: error,
    });
  }

  const envelope = {
    schemaVersion: SAVE_SCHEMA_VERSION,
    revision,
    savedAt,
    data: clonedData,
  };
  const validation = validateSaveEnvelope(envelope);
  if (!validation.valid) {
    throw new TypeError(`Envelope de save inválido: ${validation.reason}.`);
  }
  return envelope;
}
