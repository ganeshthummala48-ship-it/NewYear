import ourSongUrl from '../assets/our-song.mp3';

// Smooth looping HTMLAudioElement wrapper for Ganesh & Shouri's custom song
class CustomSongEngine {
  constructor() {
    this.audio = null;
    this.volume = 0.6;
    this.isPlaying = false;
    this.fadeTimer = null;
  }

  ensureAudio() {
    if (this.audio) return this.audio;
    const audio = new Audio(ourSongUrl);
    audio.loop = true;
    audio.preload = 'auto';
    audio.playsInline = true;
    // Belt-and-suspenders continuous loop until she explicitly pauses
    audio.addEventListener('ended', () => {
      if (this.isPlaying) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
    });
    try {
      audio.volume = 0;
    } catch {
      // iOS Safari treats volume as read-only
    }
    this.audio = audio;
    return audio;
  }

  clearFade() {
    if (this.fadeTimer) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  fadeTo(targetVol, durationMs, onDone) {
    this.clearFade();
    const audio = this.ensureAudio();
    const steps = 16;
    const stepTime = Math.max(20, Math.round(durationMs / steps));
    let startVol = 0;
    try {
      startVol = audio.volume;
    } catch {
      if (onDone) onDone();
      return;
    }
    const delta = (targetVol - startVol) / steps;
    let currentStep = 0;

    this.fadeTimer = window.setInterval(() => {
      currentStep += 1;
      const next =
        currentStep >= steps
          ? targetVol
          : Math.min(1, Math.max(0, startVol + delta * currentStep));
      try {
        audio.volume = next;
      } catch {
        // Ignore read-only volume platforms
      }
      if (currentStep >= steps) {
        this.clearFade();
        if (onDone) onDone();
      }
    }, stepTime);
  }

  async play() {
    const audio = this.ensureAudio();
    if (this.isPlaying && !audio.paused) return true;
    this.clearFade();
    this.isPlaying = true;
    try {
      audio.volume = Math.max(0.05, this.volume * 0.25);
    } catch {
      // Ignore read-only volume platforms
    }
    try {
      await audio.play();
      if (!this.isPlaying) {
        audio.pause();
        return false;
      }
      this.fadeTo(this.volume, 850);
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  pause() {
    if (!this.audio) return;
    this.isPlaying = false;
    const audio = this.audio;
    this.fadeTo(0, 380, () => {
      if (!this.isPlaying) {
        audio.pause();
      }
    });
  }

  stopImmediate() {
    this.clearFade();
    this.isPlaying = false;
    if (this.audio) {
      this.audio.pause();
    }
  }

  setVolume(val) {
    this.volume = Math.min(1, Math.max(0, val));
    if (this.audio && this.isPlaying) {
      this.clearFade();
      try {
        this.audio.volume = this.volume;
      } catch {
        // Ignore read-only volume platforms
      }
    }
  }
}

export const customSongAudio = new CustomSongEngine();
