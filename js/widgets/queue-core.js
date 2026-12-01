// Pure model of a work queue with at-least-once delivery. No DOM, so it can be unit tested.
export function createQueue({ consumers = 3, workMs = 1400, limit = 30 } = {}) {
  const state = {
    limit,
    ready: [],
    workers: Array.from({ length: consumers }, () => ({ up: true, message: null, elapsed: 0 })),
    published: 0,
    acked: 0,
    redelivered: 0
  };

  function dispatch() {
    for (const w of state.workers) {
      if (w.up && !w.message && state.ready.length) {
        w.message = state.ready.shift();
        w.elapsed = 0;
      }
    }
  }

  return {
    state,
    workMs,
    publish(count = 1) {
      for (let i = 0; i < count && state.ready.length < limit; i++) {
        state.published++;
        state.ready.push({ id: state.published, retry: false });
      }
      dispatch();
    },
    toggle(index) {
      const w = state.workers[index];
      w.up = !w.up;
      if (!w.up && w.message) {
        // The consumer died before acking: the message goes back to the front.
        state.ready.unshift({ ...w.message, retry: true });
        state.redelivered++;
        w.message = null;
        w.elapsed = 0;
      }
      dispatch();
    },
    tick(ms) {
      for (const w of state.workers) {
        if (!w.message) continue;
        w.elapsed += ms;
        if (w.elapsed >= workMs) {
          w.message = null;
          w.elapsed = 0;
          state.acked++;
        }
      }
      dispatch();
    }
  };
}
