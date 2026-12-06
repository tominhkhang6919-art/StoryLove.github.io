/* ==========================================================================
   STORY LOVE — Visual Novel & Walking Dialogue Engine
   Hỗ trợ hiệu ứng gõ chữ từng ký tự, độc thoại nội tâm, lựa chọn tình huống,
   hiển thị chân dung theo giới tính/cảm xúc và hội thoại khi đang di chuyển.
   ========================================================================== */

(function (global) {
  'use strict';

  const DialogueEngine = {
    isActive: false,
    isWalkingMode: false,
    queue: [],
    currentEntry: null,
    fullText: '',
    charIndex: 0,
    typingTimer: null,
    isTyping: false,
    awaitingChoice: false,
    onCompleteCallback: null,
    stateRef: null,

    init() {
      const vnBox = document.getElementById('vn-box');
      const walkBar = document.getElementById('walk-dialogue-bar');

      if (vnBox) {
        vnBox.addEventListener('click', () => {
          if (this.isActive && !this.isWalkingMode && !this.awaitingChoice) {
            this.advance();
          }
        });
      }

      if (walkBar) {
        walkBar.addEventListener('click', () => {
          if (this.isActive && this.isWalkingMode) {
            this.advance();
          }
        });
      }
    },

    playScript(scriptKeyOrArray, state, options) {
      const opts = options || {};
      this.stateRef = state;
      const raw = Array.isArray(scriptKeyOrArray)
        ? scriptKeyOrArray
        : (global.StoryLoveData.DIALOGUES[scriptKeyOrArray] || []);

      return new Promise((resolve) => {
        this.queue = raw.slice();
        this.isActive = true;
        this.isWalkingMode = Boolean(opts.walkingMode);
        this.awaitingChoice = false;
        this.onCompleteCallback = resolve;

        const mobileControls = document.getElementById('mobile-controls');
        if (mobileControls && !this.isWalkingMode) {
          mobileControls.classList.add('hidden-during-dialogue');
        }

        if (opts.cgArt) {
          this.showCG(opts.cgArt, opts.cgCaption, state);
        }

        this.showNext();
      });
    },

    showCG(artType, caption, state) {
      const overlay = document.getElementById('cg-overlay');
      const frame = document.getElementById('cg-frame');
      const capEl = document.getElementById('cg-caption');
      if (!overlay || !frame) return;

      frame.innerHTML = global.StoryLoveArt.getSceneIllustrationSVG(artType, state);
      if (caption && capEl) {
        capEl.textContent = global.StoryLoveData.formatText(caption, state);
        capEl.classList.remove('hidden');
      } else if (capEl) {
        capEl.classList.add('hidden');
      }
      overlay.classList.remove('hidden');
    },

    hideCG() {
      const overlay = document.getElementById('cg-overlay');
      if (overlay) overlay.classList.add('hidden');
    },

    showNext() {
      if (this.queue.length === 0) {
        this.finish();
        return;
      }

      const entry = this.queue.shift();
      this.currentEntry = entry;

      if (entry.type === 'choice') {
        this.renderChoices(entry);
        return;
      }

      const formattedText = global.StoryLoveData.formatText(entry.text, this.stateRef);

      if (this.isWalkingMode) {
        this.renderWalkingLine(entry, formattedText);
      } else {
        this.renderVNLine(entry, formattedText);
      }
    },

    renderWalkingLine(entry, text) {
      const bar = document.getElementById('walk-dialogue-bar');
      const spk = document.getElementById('walk-speaker');
      const txt = document.getElementById('walk-text');
      const ctx = global.StoryLoveData.getGenderContext(this.stateRef);

      bar.classList.remove('hidden');
      bar.classList.toggle('monologue', entry.speaker === 'monologue');

      if (entry.speaker === 'monologue') {
        spk.textContent = '';
      } else if (entry.speaker === 'lover') {
        spk.textContent = ctx.loverName;
        spk.style.color = '#5b92c9';
      } else {
        spk.textContent = ctx.playerName;
        spk.style.color = 'var(--pink-deep)';
      }

      this.startTypewriter(txt, text);
    },

    renderVNLine(entry, text) {
      const vnLayer = document.getElementById('vn-layer');
      const vnBox = document.getElementById('vn-box');
      const spkEl = document.getElementById('vn-speaker');
      const txtEl = document.getElementById('vn-text');
      const choicesEl = document.getElementById('vn-choices');
      const pLeft = document.getElementById('portrait-left');
      const pRight = document.getElementById('portrait-right');

      const ctx = global.StoryLoveData.getGenderContext(this.stateRef);
      const loverOutfit = (this.stateRef && this.stateRef.flags && this.stateRef.flags.loverOutfit) || 'uniform';

      vnLayer.classList.remove('hidden');
      choicesEl.classList.add('hidden');

      const isMonologue = entry.speaker === 'monologue';
      const isNarrator = entry.speaker === 'narrator';
      vnBox.classList.toggle('monologue', isMonologue);

      spkEl.className = 'vn-speaker';
      if (isMonologue) {
        spkEl.classList.add('hidden');
      } else if (isNarrator) {
        spkEl.classList.remove('hidden');
        spkEl.classList.add('narrator');
        spkEl.textContent = 'Dẫn truyện';
      } else if (entry.speaker === 'lover') {
        spkEl.classList.remove('hidden');
        spkEl.classList.add('lover');
        spkEl.textContent = ctx.loverName;
      } else {
        spkEl.classList.remove('hidden');
        spkEl.textContent = ctx.playerName;
      }

      // Hiển thị chân dung hai bên
      const showPortraits = !isNarrator && (entry.speaker === 'player' || entry.speaker === 'lover' || entry.showBoth);
      if (showPortraits) {
        pLeft.classList.remove('hidden');
        pRight.classList.remove('hidden');
        pLeft.innerHTML = global.StoryLoveArt.getPortraitSVG(ctx.pGender, entry.playerEmotion || 'neutral', 'uniform');
        pRight.innerHTML = global.StoryLoveArt.getPortraitSVG(ctx.lGender, entry.emotion || 'neutral', loverOutfit);

        pLeft.classList.toggle('speaking', entry.speaker === 'player' || entry.speaker === 'monologue');
        pLeft.classList.toggle('dimmed', entry.speaker === 'lover');
        pRight.classList.toggle('speaking', entry.speaker === 'lover');
        pRight.classList.toggle('dimmed', entry.speaker === 'player' || entry.speaker === 'monologue');
      } else {
        pLeft.classList.add('hidden');
        pRight.classList.add('hidden');
      }

      this.startTypewriter(txtEl, text);
    },

    renderChoices(entry) {
      this.awaitingChoice = true;
      const vnLayer = document.getElementById('vn-layer');
      const vnBox = document.getElementById('vn-box');
      const spkEl = document.getElementById('vn-speaker');
      const txtEl = document.getElementById('vn-text');
      const choicesEl = document.getElementById('vn-choices');

      vnLayer.classList.remove('hidden');
      vnBox.classList.remove('monologue');
      spkEl.classList.add('hidden');
      txtEl.textContent = global.StoryLoveData.formatText(entry.prompt || 'Hãy chọn phản ứng của bạn:', this.stateRef);

      choicesEl.innerHTML = '';
      choicesEl.classList.remove('hidden');

      entry.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'vn-choice-btn';
        btn.textContent = global.StoryLoveData.formatText(opt.label, this.stateRef);
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          global.StoryLoveAudio.playSfx('click');
          this.awaitingChoice = false;
          choicesEl.classList.add('hidden');

          if (opt.effects && this.stateRef) {
            this.stateRef.stats.affection += opt.effects.affection || 0;
            this.stateRef.stats.trust += opt.effects.trust || 0;
            this.stateRef.stats.understanding += opt.effects.understanding || 0;
          }

          if (opt.reply && opt.reply.length) {
            this.queue = opt.reply.concat(this.queue);
          }
          this.showNext();
        });
        choicesEl.appendChild(btn);
      });
    },

    startTypewriter(targetEl, text) {
      if (this.typingTimer) clearInterval(this.typingTimer);
      this.fullText = text;
      this.charIndex = 0;
      this.isTyping = true;
      targetEl.textContent = '';

      this.typingTimer = setInterval(() => {
        this.charIndex += 2;
        if (this.charIndex >= this.fullText.length) {
          targetEl.textContent = this.fullText;
          clearInterval(this.typingTimer);
          this.typingTimer = null;
          this.isTyping = false;
        } else {
          targetEl.textContent = this.fullText.slice(0, this.charIndex);
        }
      }, 24);
    },

    advance() {
      if (!this.isActive || this.awaitingChoice) return;

      if (this.isTyping) {
        if (this.typingTimer) clearInterval(this.typingTimer);
        this.typingTimer = null;
        this.isTyping = false;
        const target = this.isWalkingMode
          ? document.getElementById('walk-text')
          : document.getElementById('vn-text');
        if (target) target.textContent = this.fullText;
        return;
      }

      global.StoryLoveAudio.playSfx('advance');
      this.showNext();
    },

    finish() {
      if (this.typingTimer) clearInterval(this.typingTimer);
      this.typingTimer = null;
      this.isActive = false;
      this.isTyping = false;
      this.awaitingChoice = false;

      document.getElementById('vn-layer').classList.add('hidden');
      document.getElementById('walk-dialogue-bar').classList.add('hidden');
      this.hideCG();

      const mobileControls = document.getElementById('mobile-controls');
      if (mobileControls) mobileControls.classList.remove('hidden-during-dialogue');

      const cb = this.onCompleteCallback;
      this.onCompleteCallback = null;
      if (cb) cb();
    }
  };

  global.StoryLoveDialogue = DialogueEngine;
})(window);
