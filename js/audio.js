/* ==========================================================================
   STORY LOVE — Expressive Melodic Web Audio Synthesizer
   Tổng hợp giai điệu Piano + Pad nhẹ nhàng theo từng cảm xúc cốt truyện,
   có hợp âm đệm, khoảng nghỉ tự nhiên và hiệu ứng vang (delay) dịu tai.
   ========================================================================== */

(function (global) {
  'use strict';

  // Bảng tần số nốt nhạc chuẩn (Hz)
  const N = {
    R: 0, // Rest (nghỉ)
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
    C6: 1046.50
  };

  const AudioEngine = {
    ctx: null,
    masterGain: null,
    delayNode: null,
    enabled: true,
    volume: 0.45,
    currentMood: 'title',
    loopTimer: null,
    stepIndex: 0,

    // Giai điệu 32 nhịp (có nốt nghỉ N.R và hợp âm đệm mỗi 4 nhịp)
    MOODS: {
      title: {
        tempoMs: 360,
        melody: [
          N.E5, N.R, N.G5, N.A5,  N.G5, N.R, N.E5, N.D5,
          N.C5, N.R, N.D5, N.E5,  N.D5, N.R, N.R,  N.R,
          N.E5, N.R, N.G5, N.C6,  N.B5, N.R, N.A5, N.G5,
          N.A5, N.R, N.G5, N.E5,  N.D5, N.R, N.C5, N.R
        ],
        chords: [
          [N.C3, N.G3, N.E4], [N.G3, N.D4, N.B4],
          [N.A3, N.E4, N.C5], [N.F3, N.C4, N.A4],
          [N.C3, N.G3, N.E4], [N.E3, N.B3, N.G4],
          [N.F3, N.C4, N.A4], [N.G3, N.D4, N.B4]
        ]
      },
      morning: {
        tempoMs: 300,
        melody: [
          N.G4, N.C5, N.E5, N.G5,  N.E5, N.R, N.D5, N.C5,
          N.D5, N.E5, N.G5, N.R,   N.E5, N.R, N.R,  N.R,
          N.A4, N.C5, N.F5, N.E5,  N.D5, N.C5, N.D5, N.R,
          N.G4, N.B4, N.D5, N.G5,  N.E5, N.R, N.C5, N.R
        ],
        chords: [
          [N.C3, N.G3, N.E4], [N.C3, N.G3, N.E4],
          [N.G3, N.D4, N.B4], [N.C3, N.G3, N.E4],
          [N.F3, N.C4, N.A4], [N.D3, N.A3, N.F4],
          [N.G3, N.D4, N.B4], [N.C3, N.G3, N.E4]
        ]
      },
      warm: {
        tempoMs: 380,
        melody: [
          N.A4, N.C5, N.E5, N.R,   N.G5, N.E5, N.D5, N.R,
          N.C5, N.D5, N.E5, N.G5,  N.E5, N.R,  N.R,  N.R,
          N.F5, N.E5, N.D5, N.C5,  N.D5, N.R,  N.A4, N.R,
          N.C5, N.R,  N.D5, N.E5,  N.C5, N.R,  N.R,  N.R
        ],
        chords: [
          [N.F3, N.C4, N.A4], [N.C3, N.G3, N.E4],
          [N.A3, N.E4, N.C5], [N.E3, N.B3, N.G4],
          [N.D3, N.A3, N.F4], [N.A3, N.E4, N.C5],
          [N.G3, N.D4, N.B4], [N.C3, N.G3, N.E4]
        ]
      },
      sad: {
        tempoMs: 470,
        melody: [
          N.E5, N.R, N.D5, N.C5,  N.B4, N.R, N.R,  N.R,
          N.A4, N.R, N.C5, N.E5,  N.D5, N.R, N.R,  N.R,
          N.C5, N.R, N.B4, N.A4,  N.G4, N.R, N.E4, N.R,
          N.A4, N.R, N.B4, N.C5,  N.A4, N.R, N.R,  N.R
        ],
        chords: [
          [N.A3, N.E4, N.C5], [N.E3, N.B3, N.G4],
          [N.F3, N.C4, N.A4], [N.G3, N.D4, N.B4],
          [N.A3, N.E4, N.C5], [N.E3, N.B3, N.G4],
          [N.F3, N.C4, N.A4], [N.A3, N.E4, N.C5]
        ]
      },
      emotional: {
        tempoMs: 340,
        melody: [
          N.C5, N.E5, N.G5, N.R,   N.A5, N.G5, N.E5, N.R,
          N.F5, N.E5, N.D5, N.C5,  N.D5, N.R,  N.G5, N.R,
          N.C6, N.R,  N.B5, N.A5,  N.G5, N.R,  N.E5, N.G5,
          N.A5, N.R,  N.G5, N.E5,  N.C5, N.R,  N.R,  N.R
        ],
        chords: [
          [N.C3, N.G3, N.E4], [N.A3, N.E4, N.C5],
          [N.F3, N.C4, N.A4], [N.G3, N.D4, N.B4],
          [N.C3, N.G3, N.E4], [N.E3, N.B3, N.G4],
          [N.F3, N.C4, N.A4], [N.C3, N.G3, N.E4]
        ]
      }
    },

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();

        // Master gain & gentle delay echo for warm acoustic space
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.volume;

        const delay = this.ctx.createDelay(1.0);
        delay.delayTime.value = 0.28;
        const feedback = this.ctx.createGain();
        feedback.gain.value = 0.24;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1800;

        delay.connect(filter);
        filter.connect(feedback);
        feedback.connect(delay);
        filter.connect(this.masterGain);

        this.delayNode = delay;
        this.masterGain.connect(this.ctx.destination);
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
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
      }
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
        const step = this.stepIndex % spec.melody.length;
        const freq = spec.melody[step];

        // Đánh hợp âm đệm nhẹ ở đầu mỗi ô nhịp (mỗi 4 bước)
        if (step % 4 === 0 && spec.chords) {
          const chord = spec.chords[Math.floor(step / 4) % spec.chords.length];
          this.playPadChord(chord, (spec.tempoMs * 3.8) / 1000);
        }

        if (freq && freq > 0) {
          this.playPianoNote(freq, (spec.tempoMs * 1.45) / 1000, 0.16);
        }

        this.stepIndex++;
      }, spec.tempoMs);
    },

    stopLoop() {
      if (this.loopTimer) {
        clearInterval(this.loopTimer);
        this.loopTimer = null;
      }
    },

    playPianoNote(freq, duration, level) {
      try {
        const ctx = this.ctx;
        if (!ctx || !this.masterGain) return;
        const now = ctx.currentTime;

        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, now);

        // Hài âm bậc 2 nhẹ tạo cảm giác tiếng đàn ấm áp
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, now);
        const hGain = ctx.createGain();
        hGain.gain.value = 0.22;

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(level, now + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + duration);

        osc1.connect(gain);
        osc2.connect(hGain);
        hGain.connect(gain);

        gain.connect(this.masterGain);
        if (this.delayNode) gain.connect(this.delayNode);

        osc1.start(now);
        osc2.start(now);
        osc1.stop(now + duration + 0.03);
        osc2.stop(now + duration + 0.03);
      } catch (e) {}
    },

    playPadChord(freqs, duration) {
      try {
        const ctx = this.ctx;
        if (!ctx || !this.masterGain) return;
        const now = ctx.currentTime;

        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f, now);

          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.linearRampToValueAtTime(0.038, now + 0.14);
          gain.gain.exponentialRampToValueAtTime(0.0004, now + duration);

          osc.connect(gain);
          gain.connect(this.masterGain);
          osc.start(now);
          osc.stop(now + duration + 0.05);
        });
      } catch (e) {}
    },

    playTone(freq, duration, gainLevel, waveType) {
      try {
        const ctx = this.ctx;
        if (!ctx || !this.masterGain) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = waveType || 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.0005, gainLevel), now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch (e) {}
    },

    playSfx(type) {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx || ctx.state !== 'running') return;

      if (type === 'click') {
        this.playTone(680, 0.07, 0.09, 'sine');
      } else if (type === 'advance') {
        this.playTone(540, 0.06, 0.06, 'triangle');
      } else if (type === 'success') {
        this.playPianoNote(N.C5, 0.25, 0.14);
        setTimeout(() => this.playPianoNote(N.E5, 0.25, 0.14), 100);
        setTimeout(() => this.playPianoNote(N.G5, 0.45, 0.16), 200);
      } else if (type === 'fail') {
        this.playPianoNote(N.G4, 0.25, 0.12);
        setTimeout(() => this.playPianoNote(N.E4, 0.4, 0.12), 180);
      } else if (type === 'notify') {
        this.playPianoNote(N.A5, 0.2, 0.15);
        setTimeout(() => this.playPianoNote(N.C6, 0.35, 0.15), 120);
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
