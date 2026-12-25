// One short recording contains the engine, ratchet and electronic reward.
const cues = {
  engine: [0, 1.94, 1],
  install: [2, .85, 1],
  victory: [4.17, .81, 1],
  loss: [2.55, .28, .61],
  level: [4.17, .81, 1.41]
};
export let enabled = localStorage.getItem('garage.sound') !== 'off';
let context, recording, output;

export function enableAudio() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!enabled || !Audio) return;
  if (!context) {
    try {
      context = new Audio();
    } catch {
      // Some embedded browsers disable Web Audio.
      enabled = false;
      return;
    }
    output = context.createGain();
    output.gain.value = .76;
    output.connect(context.destination);
    recording = fetch('effects.wav').then(r => r.arrayBuffer())
      .then(data => context.decodeAudioData(data))
      .catch(() => null);
  }
  if (context.state === 'suspended') context.resume().catch(() => {});
}

export function toggleSound() {
  enabled = !enabled;
  localStorage.setItem('garage.sound', enabled ? 'on' : 'off');
  enableAudio();
  if (output) output.gain.value = enabled ? .76 : 0;
  if (enabled) play('install');
}

export async function play(name, delay = 0) {
  if (!enabled || !context) return;
  const buffer = await recording;
  if (!buffer || !enabled || context.state !== 'running') return;
  const [offset, duration, rate] = cues[name];
  const sound = context.createBufferSource();
  sound.buffer = buffer;
  sound.playbackRate.value = rate;
  sound.connect(output);
  sound.start(context.currentTime + delay, offset, duration);
}
