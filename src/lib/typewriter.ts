// Reveals streamed text smoothly, a few characters per frame, so the answer
// types out even when the network delivers it in big chunks.
export function createTypewriter(onText: (t: string) => void) {
  let target = "";
  let shown = 0;
  let ended = false;
  let resolve: (() => void) | null = null;
  const timer = setInterval(() => {
    const backlog = target.length - shown;
    if (backlog > 0) {
      shown += Math.max(1, Math.ceil(backlog / 40));
      onText(target.slice(0, shown));
    } else if (ended) {
      clearInterval(timer);
      resolve?.();
    }
  }, 22);
  return {
    push(full: string) { target = full; },
    // call when the network stream is finished; resolves once fully typed
    finish() {
      ended = true;
      return new Promise<void>((r) => {
        if (shown >= target.length) { clearInterval(timer); r(); } else resolve = r;
      });
    },
    stop() { clearInterval(timer); },
  };
}
