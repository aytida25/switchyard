import { musicEvents, midiToHz, LOOP_TICKS, TICK_SECONDS } from './music.mjs';
import { crashSoundPlan } from './crash.mjs';
import { recordSoundPlan } from './record.mjs';
const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const cueNotes = {
  switch: [
    [410, 0, 0.06],
    [575, 0.04, 0.06],
  ],
  clear: [
    [630, 0, 0.1],
    [820, 0.075, 0.13],
  ],
  stage: [
    [392, 0, 0.15],
    [523, 0.1, 0.13],
    [659, 0.2, 0.14],
    [784, 0.3, 0.25],
  ],
  risk: [
    [440, 0, 0.08],
    [660, 0.06, 0.1],
    [880, 0.14, 0.18],
  ],
  record: [
    [523, 0, 0.11],
    [659, 0.1, 0.13],
    [784, 0.2, 0.25],
  ],
};
// Pure mapping, independent of frame rate and game rules.
export function railwayMix(speed, active, passDistance = Infinity) {
  const pace = clamp(speed / 5.8, 0, 6);
  return {
    rumble: active ? 0.032 + 0.009 * Math.min(4, pace) : 0,
    hiss: active ? 0.012 + 0.006 * Math.min(4, pace) : 0,
    motorHz: 28 + pace * 12,
    rollingHz: 160 + pace * 90,
    clackInterval: clamp(1.48 / Math.max(1, speed), 0.084, 0.8),
    passing: active ? Math.max(0, 1 - Math.abs(passDistance) / 13) ** 2 * 0.105 : 0,
  };
}
export function createSound(initial = true, initialMusic = true) {
  let enabled = initial,
    musicEnabled = initialMusic,
    audio = null,
    master = null,
    sfx = null,
    bgm = null,
    ambience = null;
  let noise = null,
    rolling = null,
    hiss = null,
    motor = null,
    pass = null,
    passPan = null,
    musicTick = 0,
    nextNote = 0,
    nextClack = 0,
    lastMix = 0;
  let mode = 'ready',
    hidden = false,
    disposed = false;
  let echo = null;
  function param(p, value, t = audio.currentTime, tc = 0.06) {
    p.setTargetAtTime(value, t, tc);
  }
  function gain(value = 0) {
    const g = audio.createGain();
    g.gain.value = value;
    return g;
  }
  function filter(type, f, q = 0.7) {
    const fNode = audio.createBiquadFilter();
    fNode.type = type;
    fNode.frequency.value = f;
    fNode.Q.value = q;
    return fNode;
  }
  function makeNoise() {
    const n = audio.createBuffer(1, Math.floor(audio.sampleRate * 2), audio.sampleRate),
      a = n.getChannelData(0);
    let seed = 0x18ab62d3;
    for (let i = 0; i < a.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      a[i] = (seed / 4294967296) * 2 - 1;
    }
    return n;
  }
  function liveNoise(destination, type, frequency, q) {
    const source = audio.createBufferSource(),
      f = filter(type, frequency, q),
      g = gain();
    source.buffer = noise;
    source.loop = true;
    source.connect(f);
    f.connect(g);
    g.connect(destination);
    source.start();
    return { source, filter: f, gain: g };
  }
  function init() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audio = new Audio();
    master = audio.createDynamicsCompressor();
    master.threshold.value = -12;
    master.knee.value = 18;
    master.ratio.value = 3;
    master.attack.value = 0.005;
    master.release.value = 0.22;
    master.connect(audio.destination);
    sfx = gain();
    sfx.connect(master);
    bgm = gain();
    bgm.connect(master);
    ambience = gain(1);
    ambience.connect(sfx);
    noise = makeNoise();
    rolling = liveNoise(ambience, 'lowpass', 270, 0.8);
    hiss = liveNoise(ambience, 'bandpass', 1050, 0.8);
    const osc = audio.createOscillator(),
      g = gain();
    osc.type = 'triangle';
    osc.frequency.value = 42;
    osc.connect(g);
    g.connect(ambience);
    osc.start();
    motor = { osc, gain: g };
    passPan = audio.createStereoPanner?.();
    if (passPan) {
      passPan.connect(ambience);
      pass = liveNoise(passPan, 'bandpass', 700, 0.6);
    } else pass = liveNoise(ambience, 'bandpass', 700, 0.6);
    // A short, quiet room echo gives the original music a soft instrumental texture.
    const delay = audio.createDelay(0.8),
      feedback = gain(0.19),
      wet = gain(0.16),
      low = filter('lowpass', 1800);
    delay.delayTime.value = 0.225;
    delay.connect(low);
    low.connect(feedback);
    feedback.connect(delay);
    low.connect(wet);
    wet.connect(bgm);
    echo = delay;
    applyMix();
  }
  function musicActive() {
    return musicEnabled && !hidden && mode !== 'paused' && mode !== 'crashing' && mode !== 'over';
  }
  function fxActive() {
    return enabled && !hidden;
  }
  function applyMix() {
    if (!audio || !sfx || !bgm) return;
    param(sfx.gain, fxActive() ? 1 : 0);
    param(
      bgm.gain,
      musicActive() ? (mode === 'celebrating' ? 0.14 : mode === 'running' ? 0.48 : 0.37) : 0,
      audio.currentTime,
      mode === 'crashing' ? 0.045 : 0.1,
    );
    if ((mode !== 'running' && mode !== 'celebrating') || hidden || !enabled) {
      for (const part of [rolling, hiss, motor, pass]) if (part) param(part.gain.gain, 0);
      nextClack = 0;
    }
    if (!musicActive()) nextNote = 0;
  }
  function unlock() {
    if (disposed || (!enabled && !musicEnabled)) return;
    try {
      if (!audio) init();
      if (audio?.state === 'suspended' || audio?.state === 'interrupted')
        audio.resume().catch(() => {});
      applyMix();
    } catch {
      /* silent fallback on browsers without audio */
    }
  }
  function tone(
    note,
    time,
    duration,
    volume,
    type = 'sine',
    destination = sfx,
    { attack = 0.012, cutoff = 0, send = false, endFreq = 0 } = {},
  ) {
    if (!audio || !destination || volume <= 0) return;
    const osc = audio.createOscillator(),
      g = gain();
    osc.type = type;
    osc.frequency.setValueAtTime(note, time);
    const end = time + Math.max(duration, attack + 0.025);
    if (endFreq > 0) osc.frequency.exponentialRampToValueAtTime(endFreq, end);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), time + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    if (cutoff) {
      const f = filter('lowpass', cutoff, 0.6);
      osc.connect(f);
      f.connect(g);
    } else osc.connect(g);
    g.connect(destination);
    if (send && echo) g.connect(echo);
    osc.start(time);
    osc.stop(end + 0.02);
  }
  function noiseHit(t, length, volume, freq, type = 'bandpass', destination = sfx, endFreq = 0) {
    if (!audio || !noise || !destination) return;
    const src = audio.createBufferSource(),
      f = filter(type, freq, 0.85),
      g = gain();
    src.buffer = noise;
    src.connect(f);
    f.connect(g);
    g.connect(destination);
    if (endFreq > 0) {
      f.frequency.setValueAtTime(freq, t);
      f.frequency.exponentialRampToValueAtTime(endFreq, t + length);
    }
    const attack = Math.min(0.012, length * 0.22);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    src.start(t, 0.17, length + 0.025);
    src.stop(t + length + 0.03);
  }
  function musicVoice(event, t) {
    const hz = midiToHz(event.note),
      d = event.length * TICK_SECONDS,
      v = event.velocity;
    if (event.voice === 'pluck') {
      tone(hz, t, d, 0.08 * v, 'triangle', bgm, { cutoff: 1400, send: true, attack: 0.009 });
      tone(hz * 2, t, d * 0.52, 0.018 * v, 'sine', bgm, { attack: 0.006 });
    } else if (event.voice === 'lead') {
      tone(hz, t, d, 0.077 * v, 'sine', bgm, { attack: 0.045, send: true });
      tone(hz * 2, t, d * 0.62, 0.014 * v, 'triangle', bgm, { cutoff: 2100, attack: 0.025 });
    } else if (event.voice === 'bass') {
      tone(hz, t, d, 0.12 * v, 'triangle', bgm, { cutoff: 580, attack: 0.022 });
    } else if (event.voice === 'pad') {
      tone(hz, t, d, 0.061 * v, 'sine', bgm, { attack: 0.13, send: true });
    } else if (event.voice === 'brush') {
      noiseHit(t, d, 0.022 * v, 2200, 'bandpass', bgm);
    }
  }
  function scheduleMusic(t) {
    if (!musicActive()) return;
    if (!nextNote || nextNote < t - 0.12) nextNote = t + 0.045;
    while (nextNote < t + 0.22) {
      for (const e of musicEvents(musicTick)) musicVoice(e, nextNote);
      musicTick = (musicTick + 1) % LOOP_TICKS;
      nextNote += TICK_SECONDS;
    }
  }
  function horn(pan = 0) {
    const t = audio.currentTime + 0.015;
    let dest = sfx;
    const p = audio.createStereoPanner?.();
    if (p) {
      p.pan.value = clamp(pan, -0.8, 0.8);
      p.connect(sfx);
      dest = p;
    }
    // Two chime frequencies through a low-pass filter, like a distant railway horn.
    for (const f of [174.61, 233.08]) {
      tone(f, t, 0.64, 0.066, 'triangle', dest, { attack: 0.075, cutoff: 930 });
      tone(f * 2, t, 0.56, 0.021, 'sawtooth', dest, { attack: 0.085, cutoff: 750 });
    }
    noiseHit(t, 0.42, 0.028, 510, 'bandpass', dest);
    if (p) {
      setTimeout(() => {
        try {
          p.disconnect();
        } catch {
          /* The audio context may already be closed during teardown. */
        }
      }, 850);
    }
  }
  function playCue(k, detail = {}) {
    if (!fxActive() || !audio || audio.state !== 'running') return;
    const t = audio.currentTime;
    if (k === 'horn') {
      horn(detail.pan ?? 0);
      return;
    }
    if (k === 'crash' || k === 'celebrate') {
      for (const e of k === 'celebrate'
        ? recordSoundPlan()
        : crashSoundPlan(detail.speed, detail.reason)) {
        if (e.kind === 'noise')
          noiseHit(t + e.at, e.duration, e.volume, e.freq, e.type, sfx, e.endFreq);
        else
          tone(e.freq, t + e.at, e.duration, e.volume, e.type, sfx, {
            attack: e.attack,
            cutoff: e.cutoff,
            endFreq: e.endFreq,
          });
      }
      return;
    }
    if (k === 'switch') noiseHit(t, 0.085, 0.06, 950, 'bandpass');
    for (const [freq, delay, duration] of cueNotes[k] ?? [])
      tone(
        freq,
        t + delay,
        duration,
        k === 'switch' ? 0.04 : 0.047,
        k === 'clear' ? 'sine' : 'triangle',
      );
  }
  function update(speed = 0, distance = Infinity, pan = 0) {
    if (!audio || audio.state !== 'running' || disposed) return;
    const t = audio.currentTime;
    scheduleMusic(t);
    if ((mode !== 'running' && mode !== 'celebrating') || !fxActive()) return;
    const mix = railwayMix(speed, speed > 0, distance);
    if (t - lastMix > 0.055) {
      lastMix = t;
      param(rolling.gain.gain, mix.rumble);
      param(hiss.gain.gain, mix.hiss);
      param(rolling.filter.frequency, mix.rollingHz);
      param(motor.osc.frequency, mix.motorHz);
      param(motor.gain.gain, speed > 0 ? 0.014 : 0);
      param(pass.gain.gain, mix.passing);
      param(pass.filter.frequency, clamp(850 - distance * 22, 450, 1300));
      if (passPan) param(passPan.pan, clamp(pan, -0.85, 0.85));
    }
    if (speed <= 0) {
      nextClack = 0;
      return;
    }
    if (!nextClack || nextClack < t - 0.25) nextClack = t + 0.025;
    while (nextClack < t + 0.12) {
      noiseHit(nextClack, 0.063, 0.062, 950, 'bandpass');
      tone(115, nextClack, 0.075, 0.035, 'triangle', sfx, { cutoff: 500, attack: 0.004 });
      if (mix.clackInterval > 0.17) noiseHit(nextClack + 0.048, 0.042, 0.036, 1550, 'bandpass');
      nextClack += mix.clackInterval;
    }
  }
  return {
    unlock,
    play: playCue,
    update,
    setEnabled(v) {
      enabled = !!v;
      applyMix();
    },
    setMusicEnabled(v) {
      musicEnabled = !!v;
      applyMix();
    },
    setMode(v, isHidden = false) {
      mode = v;
      hidden = isHidden;
      applyMix();
    },
    dispose() {
      disposed = true;
      if (audio && audio.state !== 'closed') audio.close().catch(() => {});
    },
  };
}
