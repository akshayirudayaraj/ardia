export const TAB_VOLUMES = [100, 75, 50, 25, 10] as const;

export function tabVolumeScript(percent: number): string {
  const level = Math.min(1, Math.max(0, percent / 100));
  return `(() => {
  const key = "__ardiaTabVolume";
  const state = (window[key] ??= { level: 1, watching: false });
  state.level = ${level};
  const apply = (el) => { try { el.volume = state.level; } catch (e) {} };
  const all = () => document.querySelectorAll("audio, video").forEach(apply);
  all();
  if (!state.watching) {
    state.watching = true;
    document.addEventListener("play", (e) => { if (e.target instanceof HTMLMediaElement) apply(e.target); }, true);
    document.addEventListener("volumechange", (e) => { const el = e.target; if (el instanceof HTMLMediaElement && state.level < 1 && el.volume > state.level + 0.001) apply(el); }, true);
  }
})();`;
}
