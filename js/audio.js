/* ==========================================================================
   STORY LOVE — Web Audio API Gentle BGM & SFX Synthesizer
   Hoạt động hoàn toàn offline, không phụ thuộc link nhạc bên ngoài.
   ========================================================================== */

(function (global) {
  'use strict';

  const AudioEngine = {
    ctx: null,
    enabled: true,
    volume: 0.45,
    currentMood: 'title',
    loopTimer: null,
    stepIndex: 0,

    // Các vòng hòa âm nhẹ nhàng theo cảm xúc
    MOODS: {
      title: {
        tempoMs: 620,
        wave: 'sine',
        notes: [523.25, 659.25, 783.99, 659.25, 493.88, 659.25, 783.99, 987.77, 440.0, 523.25, 659.25, 523.25, 349.23, 440.0, 523.25, 659.25]
      },
      morning: {
        tempoMs: 480,
        wave: 'triangle',
        notes: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 659.25, 440.0, 523.25, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25]
      },
      warm: {
        tempoMs: 560,
        wave: 'sine',
        notes: [440.0, 554.37, 659.25, 880.0, 783.99, 659.25, 587.33, 659.25, 392.0, 493.88, 587.33, 783.99, 659.25, 587.33, 523.25, 493.88]
      },
      sad: {
        tempoMs: 760,
        wave: 'sine',
        notes: [440.0, 523.25, 493.88, 392.0, 349.23, 440.0, 392.0, 329.63, 293.66, 349.23, 440.0, 392.0, 329.63, 293.66, 261.63, 329.63]
      },
      emotional: {
        tempoMs: 580,
        wave: 'sine',
        notes: [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 783.99, 440.0, 523.25, 659.25, 880.0, 783.99, 659.25, 523.25, 659.25]
      }
    },

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    unlock() {
      this.ensureContext();
      if (this.enabled && !this.loopTimer) {
        this.startLoop();
      }
    },

    setEnabled(val) {
      this.enabled = Boolean(val);
      if (!this.enabled) {
        this.stopLoop();
      } else {
        this.ensureContext();
        this.startLoop();
      }
      this.syncButtons();
    },

    toggle() {
      this.setEnabled(!this.enabled);
      return this.enabled;
    },

    setVolume(val) {
      this.volume = Math.max(0, Math.min(1, Number(val)));
    },

    setMood(mood) {
      if (!this.MOODS[mood]) mood = 'morning';
      if (this.currentMood === mood && this.loopTimer) return;
      this.currentMood = mood;
      this.stepIndex = 0;
      if (this.enabled) {
        this.stopLoop();
        this.startLoop();
      }
    },

    startLoop() {
      if (!this.enabled || this.loopTimer) return;
      const spec = this.MOODS[this.currentMood] || this.MOODS.morning;
      this.loopTimer = setInterval(() => {
        if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
        const freq = spec.notes[this.stepIndex % spec.notes.length];
        this.stepIndex++;
        this.playTone(freq, spec.tempoMs / 1000 * 0.95, 0.085 * this.volume, spec.wave);
      }, spec.tempoMs);
    },

    stopLoop() {
      if (this.loopTimer) {
        clearInterval(this.loopTimer);
        this.loopTimer = null;
      }
    },

    playTone(freq, duration, gainLevel, waveType) {
      try {
        const ctx = this.ctx;
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = waveType || 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.0005, gainLevel), now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (e) {
        // Ignore browser autoplay restrictions safely
      }
    },

    playSfx(type) {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;

      const vol = 0.14 * this.volume;
      if (type === 'click') {
        this.playTone(680, 0.07, vol * 0.7, 'sine');
      } else if (type === 'advance') {
        this.playTone(540, 0.06, vol * 0.45, 'triangle');
      } else if (type === 'success') {
        this.playTone(523.25, 0.18, vol, 'triangle');
        setTimeout(() => this.playTone(659.25, 0.18, vol, 'triangle'), 110);
        setTimeout(() => this.playTone(783.99, 0.35, vol, 'sine'), 220);
      } else if (type === 'fail') {
        this.playTone(392.0, 0.22, vol * 0.8, 'sine');
        setTimeout(() => this.playTone(329.63, 0.35, vol * 0.8, 'sine'), 180);
      } else if (type === 'notify') {
        this.playTone(880, 0.14, vol, 'sine');
        setTimeout(() => this.playTone(1174.66, 0.28, vol, 'sine'), 120);
      }
    },

    syncButtons() {
      const introBtn = document.getElementById('btn-intro-audio');
      const hudBtn = document.getElementById('btn-hud-audio');
      if (introBtn) {
        introBtn.querySelector('.audio-icon').textContent = this.enabled ? '🔊' : '🔇';
        introBtn.querySelector('.audio-label').textContent = this.enabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt';
      }
      if (hudBtn) {
        hudBtn.textContent = this.enabled ? '🔊' : '🔇';
      }
    }
  };

  global.StoryLoveAudio = AudioEngine;
})(window);
