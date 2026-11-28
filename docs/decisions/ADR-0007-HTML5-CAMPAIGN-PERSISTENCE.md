# ADR-0007 — Persistência de campanha HTML5

- **Status:** Accepted for the current campaign-save scope
- **Date:** 2026-11-28
- **Decision owner:** project engineering, subordinate to user-approved product canon
- **Scope:** small campaign-progress and settings records for the HTML5/Canvas 2D Android-targeted application

## Context

The product requires campaign continuity, checkpoints, settings persistence, versioned data, recovery from invalid/corrupt records and protection against accidental loss. The current runtime stores gameplay state in memory; persistent campaign save/load is not yet integrated into the menu or phase lifecycle.

The master specification allows LocalStorage or IndexedDB according to data volume and integrity requirements. The current save payload is small structured JSON and is written at milestones (new game, checkpoint, phase completion, fragment/unlock and settings changes), not per frame. No large binary assets or high-frequency telemetry belong in this store.

## Decision

Use the browser Storage-compatible LocalStorage API behind an injected adapter for the initial campaign save implementation.

The store uses a two-slot journal:
1. read and validate both slots;
2. write the next revision to the inactive slot;
3. read the serialized value back and validate its version/schema;
4. update the active-slot pointer only after successful verification;
5. retain the previous slot as a recovery point.

On load, select the highest valid revision, using the active pointer as a tie-breaker. If the active slot is corrupt but the other slot is valid, recover the valid slot and report degraded/recovered status. If both slots are corrupt, report corruption and do not erase data. If a future or unsupported schema is found, refuse downgrade writes and preserve the record.

The envelope is versioned and contains a monotonically increasing revision, timestamp, and structured `campaign` and `settings` objects. Migration must be explicit and tested before changing the schema version. Storage errors must not silently overwrite the last valid slot.

## Rationale and trade-offs

- Campaign data is expected to remain small and milestone-written; synchronous LocalStorage access is bounded and avoids introducing asynchronous transaction complexity into the current vertical slice.
- The two-slot journal provides a previous valid revision and a recoverable path if a write or active-pointer update is interrupted.
- The storage adapter is injected, keeping the domain layer testable without browser globals.
- LocalStorage is not suitable for large blobs, frequent writes or complex multi-record transactions. Those requirements would trigger a new ADR to migrate the repository to IndexedDB.
- Browser storage can be cleared by the user or constrained by the host/WebView. The game must report unavailable/corrupt storage honestly and must not claim cloud backup or cross-device sync.

## Consequences

- Save only on meaningful state transitions; never write on every simulation tick.
- Do not automatically clear a corrupt or unsupported save.
- A new-game flow must explicitly decide how to handle an existing valid save; replacement of corrupt data requires an explicit option/confirmation in the UI.
- WebView/Android persistence, process death, quota behavior and device-specific storage lifecycle remain manual acceptance gates.
- The initial implementation now includes the storage primitive and an idempotent CampaignProgress domain model. UI/menu integration, checkpoint wiring, reload recovery and browser/WebView acceptance remain separate tasks.

## Validation

Unit tests must cover empty state, first save, revision alternation, read-back validation, corrupt-slot recovery, both-slot corruption, unsupported schema, storage quota/write failure, pointer-write interruption, and payload validation. Browser/WebView tests must verify persistence across reload and application restart before Android acceptance.
