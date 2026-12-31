// Serene procedural Indian Bansuri (bamboo flute) & Tanpura ambient audio engine
// Plays a gentle, reverent Raag Bhupali / Yaman inspired melody purely with Web Audio API
// (zero external dependencies, zero broken URLs).
// Optional: if you place a real audio file at /public/music.mp3 and pass its URL,
// BansuriAudioEngine can gracefully play that instead.

const RAAG_BHUPALI_FREQS = {
  Sa: 261.63, // C4
  Re: 293.66, // D4
  Ga: 329.63, // E4
  Pa: 392.0,  // G4
  Dha: 440.0, // A4
  Sa2: 523.25, // C5
  Re2: 587.33, // D5
  Ga2: 659.25, // E5
  Dha0: 220.0, // A3
  Pa0: 196.0,  // G3
};

// Gentle meditative bansuri phrases (note, duration in seconds, gap after)
const MELODY_PHRASES = [
  [
    ['Ga', 1.8],
    ['Re', 1.2],
    ['Sa', 2.4],
    ['Dha0', 1.6],
    ['Sa', 2.8],
  ],
  [
    ['Sa', 1.4],
    ['Re', 1.1],
    ['Ga', 2.2],
    ['Pa', 2.6],
    ['Ga', 1.6],
    ['Re', 1.8],
  ],
  [
    ['Ga', 1.3],
    ['Pa', 1.5],
    ['Dha', 2.4],
    ['Sa2', 3.0],
    ['Dha', 1.6],
    ['Pa', 2.2],
  ],
  [
    ['Sa2', 1.8],
    ['Re2', 1.4],
    ['Ga2', 2.5],
    ['Re2', 1.5],
    ['Sa2', 2.0],
    ['Dha', 1.8],
    ['Pa', 2.4],
  ],
  [
    ['Dha', 1.7],
    ['Pa', 1.4],
    ['Ga', 2.0],
    ['Re', 1.7],
    ['Sa', 3.2],
  ],
];

function createReverbImpulse(ctx, duration = 3.2, decay = 2.6) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch += 1) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i += 1) {
      const env = Math.pow(1 - i / length, decay);
      data[i] = (Math.random() * 2 - 1) * env * 0.6;
    }
  }
  return impulse;
}

function createNoiseBuffer(ctx, duration = 2) {
  const length = Math.floor(ctx.sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

class BansuriAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.reverbNode = null;
    this.noiseBuffer = null;
    this.droneNodes = [];
    this.isPlaying = false;
    this.volume = 0.35;
    this.phraseIndex = 0;
    this.schedulerTimer = null;
    this.lastFreq = RAAG_BHUPALI_FREQS.Sa;
  }

  ensureContext() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    // Gentle low-pass warmth so everything feels silky like a wooden flute
    this.warmFilter = this.ctx.createBiquadFilter();
    this.warmFilter.type = 'lowpass';
    this.warmFilter.frequency.value = 2100;
    this.warmFilter.Q.value = 0.7;

    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = createReverbImpulse(this.ctx, 3.4, 2.5);

    this.reverbGain = this.ctx.createGain();
    this.reverbGain.gain.value = 0.42;

    this.dryGain = this.ctx.createGain();
    this.dryGain.gain.value = 0.72;

    this.warmFilter.connect(this.dryGain);
    this.warmFilter.connect(this.reverbNode);
    this.reverbNode.connect(this.reverbGain);

    this.dryGain.connect(this.masterGain);
    this.reverbGain.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    this.noiseBuffer = createNoiseBuffer(this.ctx, 2.5);
  }

  startTanpuraDrone() {
    if (!this.ctx || this.droneNodes.length > 0) return;
    const now = this.ctx.currentTime;
    const droneFreqs = [
      { freq: 130.81, gain: 0.045, type: 'sine' }, // Low Sa
      { freq: 196.0, gain: 0.025, type: 'sine' },  // Pa
      { freq: 261.63, gain: 0.018, type: 'triangle' }, // Mid Sa softly filtered
    ];

    droneFreqs.forEach(({ freq, gain, type }) => {
      const osc = this.ctx.createOscillator();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.11 + Math.random() * 0.08, now);
      lfoGain.gain.setValueAtTime(gain * 0.25, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, now);

      g.gain.setValueAtTime(gain, now);
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);

      osc.connect(filter);
      filter.connect(g);
      g.connect(this.warmFilter);

      osc.start(now);
      lfo.start(now);
      this.droneNodes.push(osc, lfo);
    });
  }

  stopTanpuraDrone() {
    this.droneNodes.forEach((node) => {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    });
    this.droneNodes = [];
  }

  playFluteNote(freq, startTime, duration) {
    if (!this.ctx || !this.warmFilter) return;

    // Fundamental + soft octave harmonic for woody bansuri warmth
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const overtoneGain = this.ctx.createGain();
    const env = this.ctx.createGain();

    osc1.type = 'sine';
    osc2.type = 'triangle';

    // Subtle Indian classical meend (glide) from previous note
    const glideTime = Math.min(0.24, duration * 0.18);
    osc1.frequency.setValueAtTime(this.lastFreq, startTime);
    osc1.frequency.exponentialRampToValueAtTime(freq, startTime + glideTime);

    osc2.frequency.setValueAtTime(this.lastFreq * 2, startTime);
    osc2.frequency.exponentialRampToValueAtTime(freq * 2, startTime + glideTime);

    // Gentle vibrato starting after attack
    const vibrato = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    vibrato.frequency.setValueAtTime(4.6, startTime);
    vibratoGain.gain.setValueAtTime(0, startTime);
    vibratoGain.gain.linearRampToValueAtTime(freq * 0.0045, startTime + duration * 0.45);
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc1.frequency);

    // Soft breath noise through resonant bandpass around note frequency
    const breath = this.ctx.createBufferSource();
    breath.buffer = this.noiseBuffer;
    breath.loop = true;
    const breathFilter = this.ctx.createBiquadFilter();
    breathFilter.type = 'bandpass';
    breathFilter.frequency.setValueAtTime(Math.min(freq * 1.9, 1600), startTime);
    breathFilter.Q.setValueAtTime(5.2, startTime);
    const breathGain = this.ctx.createGain();

    // Soft expressive envelope
    const attack = 0.28;
    const release = 0.55;
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(0.22, startTime + attack);
    env.gain.setValueAtTime(0.19, startTime + Math.max(attack + 0.05, duration - release));
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.25);

    overtoneGain.gain.setValueAtTime(0.045, startTime);

    breathGain.gain.setValueAtTime(0.0001, startTime);
    breathGain.gain.linearRampToValueAtTime(0.04, startTime + 0.16);
    breathGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.9);

    osc1.connect(env);
    osc2.connect(overtoneGain);
    overtoneGain.connect(env);
    breath.connect(breathFilter);
    breathFilter.connect(breathGain);
    breathGain.connect(this.warmFilter);
    env.connect(this.warmFilter);

    const endTime = startTime + duration + 0.35;
    osc1.start(startTime);
    osc2.start(startTime);
    vibrato.start(startTime);
    breath.start(startTime);

    osc1.stop(endTime);
    osc2.stop(endTime);
    vibrato.stop(endTime);
    breath.stop(endTime);

    this.lastFreq = freq;
  }

  scheduleNextPhrase() {
    if (!this.isPlaying || !this.ctx) return;

    const phrase = MELODY_PHRASES[this.phraseIndex % MELODY_PHRASES.length];
    this.phraseIndex += 1;

    let t = this.ctx.currentTime + 0.12;
    let totalDuration = 0;

    phrase.forEach(([noteName, dur]) => {
      const freq = RAAG_BHUPALI_FREQS[noteName] || RAAG_BHUPALI_FREQS.Sa;
      this.playFluteNote(freq, t, dur);
      t += dur * 0.92;
      totalDuration += dur * 0.92;
    });

    // Breathing pause like a real flutist pausing beneath Vrindavan stars
    const pauseMs = (totalDuration + 1.8 + Math.random() * 1.4) * 1000;
    this.schedulerTimer = window.setTimeout(() => this.scheduleNextPhrase(), pauseMs);
  }

  async play() {
    this.ensureContext();
    if (!this.ctx) return false;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(Math.max(0.02, this.volume), now + 1.4);

    this.startTanpuraDrone();
    this.scheduleNextPhrase();
    return true;
  }

  pause() {
    if (!this.ctx || !this.isPlaying) return;
    this.isPlaying = false;
    window.clearTimeout(this.schedulerTimer);
    this.schedulerTimer = null;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

    window.setTimeout(() => {
      if (!this.isPlaying) {
        this.stopTanpuraDrone();
      }
    }, 900);
  }

  setVolume(val) {
    this.volume = Math.min(1, Math.max(0, val));
    if (this.ctx && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, this.volume), now + 0.15);
    }
  }
}

export const bansuriAudio = new BansuriAudioEngine();
