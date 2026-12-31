/**
 * Isolated IndexedDB store for the rebuilt application.
 * The legacy app database is intentionally not opened, migrated, or deleted here.
 */

const DB_NAME = "live-factory-rebuild";
const DB_VERSION = 1;
const PROJECTS = "projects";

let databasePromise;

function openDatabase() {
  if (databasePromise) return databasePromise;
  databasePromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(PROJECTS)) {
        db.createObjectStore(PROJECTS, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("Could not open project database."));
    request.onblocked = () => reject(new Error("Project database upgrade is blocked by another tab."));
  });
  return databasePromise;
}

export async function saveProject(project) {
  if (!project?.id) throw new TypeError("Cannot save a project without an id.");
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PROJECTS, "readwrite");
    tx.objectStore(PROJECTS).put(structuredClone(project));
    tx.oncomplete = () => resolve(project.id);
    tx.onerror = () => reject(tx.error ?? new Error("Project save failed."));
    tx.onabort = () => reject(tx.error ?? new Error("Project save was aborted."));
  });
}

export async function loadProject(id) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(PROJECTS, "readonly").objectStore(PROJECTS).get(id);
    request.onsuccess = () => resolve(request.result ?? null);
    request.onerror = () => reject(request.error ?? new Error("Project load failed."));
  });
}

export async function listProjects() {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(PROJECTS, "readonly").objectStore(PROJECTS).getAll();
    request.onsuccess = () => resolve(request.result ?? []);
    request.onerror = () => reject(request.error ?? new Error("Project listing failed."));
  });
}

export async function deleteProject(id) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(PROJECTS, "readwrite");
    tx.objectStore(PROJECTS).delete(id);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error ?? new Error("Project deletion failed."));
    tx.onabort = () => reject(tx.error ?? new Error("Project deletion was aborted."));
  });
}
