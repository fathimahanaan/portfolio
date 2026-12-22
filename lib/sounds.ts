export type SoundId = "music" | "rain" | "fire";

/** Soft sounds made by the browser itself, so there are no music files and no copyright. */
export class CosySounds {
  private ctx = new AudioContext();
  private out: Record<SoundId, GainNode>;
  private timers: ReturnType<typeof setInterval>[] = [];
  private bar = 0;

  constructor() {
    const main = this.ctx.createGain();
    main.gain.value = 0.8;
    main.connect(this.ctx.destination);
    const channel = () => {
      const g = this.ctx.createGain();
      g.gain.value = 0;
      g.connect(main);
      return g;
    };
    this.out = { music: channel(), rain: channel(), fire: channel() };
    this.startRain();
    this.playBar();
    this.timers.push(setInterval(() => this.playBar(), 4000));
    this.timers.push(setInterval(() => this.crackle(), 110));
  }

  set(id: SoundId, volume: number) {
    void this.ctx.resume();
    this.out[id].gain.setTargetAtTime(volume, this.ctx.currentTime, 0.15);
  }

  stop() {
    this.timers.forEach(clearInterval);
    void this.ctx.close();
  }

  private noise(seconds: number) {
    const buffer = this.ctx.createBuffer(1, this.ctx.sampleRate * seconds, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    return source;
  }

  private startRain() {
    const source = this.noise(4);
    source.loop = true;
    const low = this.ctx.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.value = 1500;
    const quiet = this.ctx.createGain();
    quiet.gain.value = 0.22;
    source.connect(low).connect(quiet).connect(this.out.rain);
    source.start();
  }

  private crackle() {
    if (Math.random() > 0.55) return;
    const now = this.ctx.currentTime;
    const source = this.noise(0.05);
    const band = this.ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 900 + Math.random() * 2600;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.1 + Math.random() * 0.4, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    source.connect(band).connect(g).connect(this.out.fire);
    source.start();
  }

  private note(frequency: number, at: number, length: number, volume: number, type: OscillatorType) {
    const osc = this.ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = frequency;
    const low = this.ctx.createBiquadFilter();
    low.type = "lowpass";
    low.frequency.value = 1100;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(volume, at + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0008, at + length);
    osc.connect(low).connect(g).connect(this.out.music);
    osc.start(at);
    osc.stop(at + length + 0.05);
  }

  /** Four slow chords, with a few soft notes on top. */
  private playBar() {
    const chords = [
      [261.63, 329.63, 392, 493.88],
      [220, 261.63, 329.63, 392],
      [174.61, 220, 261.63, 329.63],
      [196, 246.94, 293.66, 349.23],
    ];
    const chord = chords[this.bar++ % 4];
    const now = this.ctx.currentTime + 0.05;
    chord.forEach((f, i) => this.note(f, now + i * 0.04, 3.9, 0.08, "triangle"));
    this.note(chord[0] / 2, now, 3, 0.16, "sine");
    for (let i = 0; i < 5; i++) if (Math.random() > 0.35) this.note(chord[Math.floor(Math.random() * 4)] * 2, now + 0.5 + i * 0.7, 1.4, 0.05, "sine");
  }
}
