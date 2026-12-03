/**
 * MÚSICA NATALINA DE FUNDO (WEB AUDIO API - SEM DEPENDÊNCIA DE ARQUIVO MP3 EXTERNO)
 * Toca suavemente a melodia de "Jingle Bells" em loop com timbre de caixinha de música
 * e emite um pequeno sino natalino ao completar um trio.
 */

const ChristmasMusic = (() => {
  let audioCtx = null;
  let isPlaying = false;
  let loopTimeout = null;
  let stepIndex = 0;

  const N = {
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
    REST: 0
  };

  const MELODY = [
    [N.E5, 1], [N.E5, 1], [N.E5, 2],
    [N.E5, 1], [N.E5, 1], [N.E5, 2],
    [N.E5, 1], [N.G5, 1], [N.C5, 1.3], [N.D5, 0.7], [N.E5, 3],
    [N.REST, 1],
    [N.F5, 1], [N.F5, 1], [N.F5, 1.3], [N.F5, 0.7],
    [N.F5, 1], [N.E5, 1], [N.E5, 1], [N.E5, 0.5], [N.E5, 0.5],
    [N.E5, 1], [N.D5, 1], [N.D5, 1], [N.E5, 1],
    [N.D5, 2], [N.G5, 2],

    [N.E5, 1], [N.E5, 1], [N.E5, 2],
    [N.E5, 1], [N.E5, 1], [N.E5, 2],
    [N.E5, 1], [N.G5, 1], [N.C5, 1.3], [N.D5, 0.7], [N.E5, 3],
    [N.REST, 1],
    [N.F5, 1], [N.F5, 1], [N.F5, 1.3], [N.F5, 0.7],
    [N.F5, 1], [N.E5, 1], [N.E5, 1], [N.E5, 0.5], [N.E5, 0.5],
    [N.G5, 1], [N.G5, 1], [N.F5, 1], [N.D5, 1],
    [N.C5, 3], [N.REST, 2]
  ];

  const BEAT_MS = 350;

  function ensureContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  }

  function playNote(freq, durationBeats) {
    if (!audioCtx || !isPlaying || !freq) return;

    const now = audioCtx.currentTime;
    const durationSec = (durationBeats * BEAT_MS) / 1000;

    const oscMain = audioCtx.createOscillator();
    const oscHarmonic = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscMain.type = "sine";
    oscMain.frequency.setValueAtTime(freq, now);

    oscHarmonic.type = "triangle";
    oscHarmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = audioCtx.createGain();
    harmonicGain.gain.setValueAtTime(0.015, now);

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.055, now + 0.03);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.08, durationSec * 0.96));

    oscMain.connect(gainNode);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscMain.start(now);
    oscHarmonic.start(now);
    oscMain.stop(now + durationSec);
    oscHarmonic.stop(now + durationSec);
  }

  function scheduleNext() {
    if (!isPlaying) return;
    const [freq, beats] = MELODY[stepIndex % MELODY.length];
    playNote(freq, beats);
    stepIndex = (stepIndex + 1) % MELODY.length;

    loopTimeout = setTimeout(scheduleNext, beats * BEAT_MS);
  }

  function start() {
    ensureContext();
    if (isPlaying) return;
    isPlaying = true;
    scheduleNext();
    updateButtonUI();
  }

  function stop() {
    isPlaying = false;
    clearTimeout(loopTimeout);
    updateButtonUI();
  }

  function toggle() {
    if (isPlaying) {
      stop();
    } else {
      start();
    }
    return isPlaying;
  }

  function playChime() {
    if (!isPlaying) return;
    ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const startAt = now + idx * 0.06;

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startAt);

      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(0.06, startAt + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.28);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(startAt);
      osc.stop(startAt + 0.3);
    });
  }

  function updateButtonUI() {
    const btn = document.getElementById("btnToggleMusic");
    if (!btn) return;
    if (isPlaying) {
      btn.classList.remove("muted");
      btn.textContent = "🎵";
      btn.title = "Música natalina ligada (clique para mutar)";
    } else {
      btn.classList.add("muted");
      btn.textContent = "🔇";
      btn.title = "Música natalina desligada (clique para ligar)";
    }
  }

  return {
    start,
    stop,
    toggle,
    playChime,
    updateButtonUI
  };
})();
