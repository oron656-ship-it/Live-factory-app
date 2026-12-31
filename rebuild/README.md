# LIVE-FACTORY — Rebuild

This branch contains the clean implementation track for the new factory platform.

## Guardrails
- Work only on `rebuild/live-factory-foundation`; never publish from this branch.
- Keep the current deployed application intact until the replacement passes validation and the owner approves publication.
- Never delete or overwrite legacy project data during code replacement.
- The new project store uses a separate IndexedDB database: `live-factory-rebuild`.
- Keep the experience Hebrew-first, RTL, mobile-first, and landscape-oriented where appropriate.
- Build the full site plan first (terrain, boundaries, levels, roads, buildings, and primary utilities), then detail individual factory areas.
- Machine/process/HMI/MES/ERP/robotics features must be modeled as connected domain systems, not isolated decorative UI.

## Initial modules
- `src/domain/factory-model.js`: versioned factory project schema and validation.
- `src/storage/project-store.js`: isolated IndexedDB project persistence.
- `src/core/event-bus.js`: lifecycle-safe application event bus.

## Migration policy
Legacy code and assets remain untouched during the foundation stage. User-created data must be identified and exported or migrated before any legacy implementation files are removed.
