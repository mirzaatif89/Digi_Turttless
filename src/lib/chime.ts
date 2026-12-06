let ac: AudioContext | null = null;
const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
export function chime(i = Math.floor(Math.random() * notes.length)) {
  ac ??= new AudioContext();
  const f = notes[i % notes.length] ?? 660;
  const now = ac.currentTime;
  [1, 2.76, 5.4].forEach((m, k) => {
    const o = ac!.createOscillator(), g = ac!.createGain();
    o.frequency.value = f * m; o.type = "sine";
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.12 / (k + 1), now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 3 / (k + 1));
    o.connect(g).connect(ac!.destination); o.start(now); o.stop(now + 3.2);
  });
}
export function windChord() { [0, 2, 4, 1, 5, 3].forEach((n, i) => setTimeout(() => chime(n), i * 220 + Math.random() * 120)); }
