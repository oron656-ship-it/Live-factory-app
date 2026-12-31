/**
 * LIVE-FACTORY domain model.
 * Pure data structures only: no rendering, storage, or browser dependencies.
 */

export const FACTORY_SCHEMA_VERSION = 1;

export function createFactoryProject({ id, name = "מפעל חדש", width = 200, depth = 200 } = {}) {
  if (!id || typeof id !== "string") throw new TypeError("A stable project id is required.");
  return {
    schemaVersion: FACTORY_SCHEMA_VERSION,
    id,
    name,
    units: "m",
    site: {
      width: positive(width, "width"),
      depth: positive(depth, "depth"),
      levels: [{ id: "level-ground", name: "מפלס קרקע", elevation: 0 }],
      terrain: [],
      roads: [],
      utilities: []
    },
    buildings: [],
    zones: [],
    equipment: [],
    robots: [],
    processDefinitions: [],
    processAssignments: [],
    hmi: { screens: [], machineBindings: [] },
    events: [],
    metadata: { createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
  };
}

export function validateFactoryProject(project) {
  const errors = [];
  if (!project || typeof project !== "object") return ["Project must be an object."];
  if (project.schemaVersion !== FACTORY_SCHEMA_VERSION) errors.push("Unsupported project schema version.");
  if (!project.id || typeof project.id !== "string") errors.push("Project id is missing.");
  for (const key of ["buildings", "zones", "equipment", "robots", "processDefinitions", "processAssignments", "events"]) {
    if (!Array.isArray(project[key])) errors.push(`Project field "${key}" must be an array.`);
  }
  if (!project.site || !Array.isArray(project.site.levels)) errors.push("Site levels are missing.");
  return errors;
}

export function createEntityId(prefix = "item") {
  return `${prefix}-${crypto.randomUUID()}`;
}

function positive(value, field) {
  const number = Number(value);
  if (!Number.isFinite(number) || number <= 0) throw new RangeError(`${field} must be a positive number.`);
  return number;
}
