/** Little game sounds, made by the browser itself. */
let ctx: AudioContext | null = null;
let muted = false;

export const setMuted = (value: boolean) => {
  muted = value;
};

export function tone(frequency: number, delay = 0, length = 0.45, volume = 0.13) {
  if (muted) return;
  ctx ??= new AudioContext();
  void ctx.resume();
  const at = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(volume, at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0008, at + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

export const pop = () => tone(660, 0, 0.18, 0.1);
export const yes = () => [659, 880].forEach((f, i) => tone(f, i * 0.09));
export const oops = () => [294, 247].forEach((f, i) => tone(f, i * 0.12, 0.3, 0.09));
export const hooray = () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.11, 0.7));
