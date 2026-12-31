/** Small synchronous event bus with explicit unsubscribe support. */
export function createEventBus() {
  const listeners = new Map();

  function on(type, listener) {
    if (typeof listener !== "function") throw new TypeError("Listener must be a function.");
    const bucket = listeners.get(type) ?? new Set();
    bucket.add(listener);
    listeners.set(type, bucket);
    return () => {
      bucket.delete(listener);
      if (bucket.size === 0) listeners.delete(type);
    };
  }

  function emit(type, detail) {
    const bucket = listeners.get(type);
    if (!bucket) return;
    for (const listener of [...bucket]) listener(detail);
  }

  function clear() {
    listeners.clear();
  }

  return Object.freeze({ on, emit, clear });
}
