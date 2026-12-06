/* ==========================================================================
   STORY LOVE — UI, HUD, Modals (Menu, Journal, Memories, Settings) & Ending
   ========================================================================== */

(function (global) {
  'use strict';

  const UI = {
    activeScreen: 'intro',

    showScreen(name) {
      this.activeScreen = name;
      document.querySelectorAll('.screen').forEach((el) => {
        el.classList.toggle('active', el.id === `screen-${name}`);
      });
    },

    toast(message) {
      const container = document.getElementById('toast-container');
      if (!container) return;
      const div = document.createElement('div');
      div.className = 'toast';
      div.textContent = message;
      container.appendChild(div);
      setTimeout(() => {
        div.style.opacity = '0';
        div.style.transition = 'opacity 0.35s ease';
        setTimeout(() => div.remove(), 350);
      }, 2600);
    },

    async showCurtain(subtitle, title, holdMs = 1500) {
      const curtain = document.getElementById('transition-curtain');
      const subEl = document.getElementById('curtain-subtitle');
      const titleEl = document.getElementById('curtain-title');
      if (!curtain) return;

      subEl.textContent = subtitle || '';
      titleEl.textContent = title || '';
      curtain.classList.remove('hidden');
      // Force reflow for smooth fade
      void curtain.offsetWidth;
      curtain.classList.add('visible');

      await new Promise((r) => setTimeout(r, holdMs));
      curtain.classList.remove('visible');
      await new Promise((r) => setTimeout(r, 550));
      curtain.classList.add('hidden');
    },

    updateHUD(state) {
      if (!state) return;
      const ch = global.StoryLoveData.CHAPTERS[state.chapter] || global.StoryLoveData.CHAPTERS[1];
      const map = global.StoryLoveData.MAPS[state.mapId];

      const chBadge = document.getElementById('hud-chapter-badge');
      const chName = document.getElementById('hud-chapter-name');
      const locName = document.getElementById('hud-location-name');
      const objText = document.getElementById('hud-objective-text');
      const heartIcon = document.getElementById('hud-heart-icon');
      const moodLabel = document.getElementById('hud-mood-label');

      if (chBadge) chBadge.textContent = ch.badge;
      if (chName) chName.textContent = ch.title;
      if (locName && map) locName.textContent = map.name;
      if (objText) objText.textContent = state.objective || '';

      // Biểu thị cảm xúc dựa trên chỉ số ẩn (không lộ số thô)
      const total = (state.stats.affection || 0) + (state.stats.trust || 0) + (state.stats.understanding || 0);
      let icon = '💗';
      let label = 'Rung động';
      if (state.chapter === 3 && !state.flags.ch3Unblocked) {
        icon = '💔';
        label = 'Xa cách';
      } else if (state.chapter === 2 && state.missions.ch2_reconcile === 'fail') {
        icon = '🌧️';
        label = 'Lạnh nhạt';
      } else if (total >= 12) {
        icon = '💖';
        label = 'Sâu đậm';
      } else if (total >= 7) {
        icon = '💕';
        label = 'Gắn bó';
      }
      if (heartIcon) heartIcon.textContent = icon;
      if (moodLabel) moodLabel.textContent = label;
    },

    openModal(title, bodyHtml) {
      const backdrop = document.getElementById('modal-backdrop');
      const titleEl = document.getElementById('modal-title');
      const bodyEl = document.getElementById('modal-body');
      if (!backdrop || !titleEl || !bodyEl) return;

      titleEl.textContent = title;
      bodyEl.innerHTML = bodyHtml;
      backdrop.classList.remove('hidden');
    },

    closeModal() {
      const backdrop = document.getElementById('modal-backdrop');
      if (backdrop) backdrop.classList.add('hidden');
    },

    isModalOpen() {
      const backdrop = document.getElementById('modal-backdrop');
      return backdrop && !backdrop.classList.contains('hidden');
    },

    openPauseMenu(game) {
      const state = game.state;
      const html = `
        <div class="menu-list">
          <button class="menu-item-btn" data-menu-action="resume">
            <span>▶ Tiếp tục chơi</span>
            <span class="menu-item-sub">Quay lại câu chuyện</span>
          </button>
          <button class="menu-item-btn" data-menu-action="journal">
            <span>📖 Nhật ký hành trình</span>
            <span class="menu-item-sub">${state ? state.journal.length : 0} ghi chép</span>
          </button>
          <button class="menu-item-btn" data-menu-action="memories">
            <span>🖼 Kỷ niệm đã lưu</span>
            <span class="menu-item-sub">${state ? state.memories.length : 0}/${global.StoryLoveData.MEMORY_DEFINITIONS.length}</span>
          </button>
          <button class="menu-item-btn" data-menu-action="settings">
            <span>⚙ Cài đặt âm thanh</span>
            <span class="menu-item-sub">${global.StoryLoveAudio.enabled ? 'Đang bật' : 'Đang tắt'}</span>
          </button>
          <button class="menu-item-btn" data-menu-action="save">
            <span>💾 Lưu game</span>
            <span class="menu-item-sub">Lưu tiến trình vào trình duyệt</span>
          </button>
          <button class="menu-item-btn" data-menu-action="home">
            <span>🏠 Quay về màn hình chính</span>
            <span class="menu-item-sub">Tiến trình đã được tự động lưu</span>
          </button>
        </div>
      `;
      this.openModal('Menu Tạm Dừng', html);

      document.querySelectorAll('[data-menu-action]').forEach((btn) => {
        btn.addEventListener('click', () => {
          global.StoryLoveAudio.playSfx('click');
          const act = btn.getAttribute('data-menu-action');
          if (act === 'resume') {
            this.closeModal();
          } else if (act === 'journal') {
            this.openJournalModal(state);
          } else if (act === 'memories') {
            this.openMemoriesModal(state);
          } else if (act === 'settings') {
            this.openSettingsModal(true, game);
          } else if (act === 'save') {
            const ok = global.StoryLoveSave.saveGame(state);
            this.toast(ok ? 'Đã lưu tiến trình thành công!' : 'Không thể lưu tiến trình.');
          } else if (act === 'home') {
            global.StoryLoveSave.saveGame(state);
            this.closeModal();
            game.returnToIntro();
          }
        });
      });
    },

    openJournalModal(state) {
      if (!state) return;
      const entries = state.journal || [];
      const listHtml = entries.length
        ? entries
            .slice()
            .reverse()
            .map(
              (item) => `
              <div class="journal-entry ${item.status}">
                <div class="journal-entry-head">
                  <span>Chương ${item.chapter}</span>
                  <span>${item.status === 'success' ? '✔ Hoàn thành' : item.status === 'fail' ? '✖ Tiếc nuối' : '✦ Sự kiện'}</span>
                </div>
                <div class="journal-entry-title">${this.escapeHtml(item.title)}</div>
                <div class="journal-entry-desc">${this.escapeHtml(item.desc)}</div>
                ${item.quote ? `<div class="journal-entry-desc" style="margin-top:6px;font-style:italic;color:#9d4d6d;">"${this.escapeHtml(item.quote)}"</div>` : ''}
              </div>`
            )
            .join('')
        : '<p style="color:var(--text-soft);">Chưa có ghi chép nào trong nhật ký.</p>';

      const html = `
        <div class="journal-tabs">
          <button class="tab-btn active" type="button">Nhật ký sự kiện</button>
          <button id="btn-switch-memories" class="tab-btn" type="button">Thư viện kỷ niệm</button>
        </div>
        <div>${listHtml}</div>
      `;
      this.openModal('Nhật Ký & Kỷ Niệm', html);
      const sw = document.getElementById('btn-switch-memories');
      if (sw) sw.addEventListener('click', () => this.openMemoriesModal(state));
    },

    openMemoriesModal(state) {
      if (!state) return;
      const unlocked = state.memories || [];
      const defs = global.StoryLoveData.MEMORY_DEFINITIONS;

      const cardsHtml = defs
        .map((m) => {
          const isUnlocked = unlocked.includes(m.id);
          const svg = global.StoryLoveArt.getSceneIllustrationSVG(m.artType, state);
          return `
            <div class="memory-card ${isUnlocked ? 'unlocked' : 'locked'}">
              <div class="memory-thumb">
                ${svg}
                ${isUnlocked ? '' : '<div class="memory-lock-overlay"><span>🔒</span><span>Chưa mở khóa</span></div>'}
              </div>
              <div class="memory-info">
                <h4>${isUnlocked ? this.escapeHtml(m.title) : `Kỷ niệm Chương ${m.chapter}`}</h4>
                <p>${isUnlocked ? this.escapeHtml(m.desc) : 'Hãy khám phá và lựa chọn trong hành trình để mở khóa khoảnh khắc này.'}</p>
              </div>
            </div>
          `;
        })
        .join('');

      const html = `
        <div class="journal-tabs">
          <button id="btn-switch-journal" class="tab-btn" type="button">Nhật ký sự kiện</button>
          <button class="tab-btn active" type="button">Thư viện kỷ niệm (${unlocked.length}/${defs.length})</button>
        </div>
        <div class="memories-grid">${cardsHtml}</div>
      `;
      this.openModal('Bộ Sưu Tập Kỷ Niệm', html);
      const sw = document.getElementById('btn-switch-journal');
      if (sw) sw.addEventListener('click', () => this.openJournalModal(state));
    },

    openSettingsModal(inGame, game) {
      const audio = global.StoryLoveAudio;
      const html = `
        <div class="settings-row">
          <div>
            <strong>Nhạc nền &amp; Hiệu ứng âm thanh</strong>
            <div class="menu-item-sub">Âm thanh nhẹ nhàng thay đổi theo bối cảnh</div>
          </div>
          <button id="btn-settings-toggle-audio" class="btn btn-secondary btn-sm" type="button">
            ${audio.enabled ? 'Đang Bật' : 'Đang Tắt'}
          </button>
        </div>
        <div class="settings-row">
          <div>
            <strong>Âm lượng</strong>
            <div class="menu-item-sub">Điều chỉnh mức âm lượng tổng</div>
          </div>
          <input id="range-settings-volume" type="range" min="0" max="100" value="${Math.round(audio.volume * 100)}" />
        </div>
        ${
          inGame && game
            ? `<div style="margin-top:16px;text-align:right;">
                 <button id="btn-settings-back-menu" class="btn btn-primary btn-sm" type="button">Quay lại Menu</button>
               </div>`
            : ''
        }
      `;
      this.openModal('Cài Đặt Âm Thanh', html);

      const toggleBtn = document.getElementById('btn-settings-toggle-audio');
      const volSlider = document.getElementById('range-settings-volume');
      const backBtn = document.getElementById('btn-settings-back-menu');

      if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
          const enabled = audio.toggle();
          toggleBtn.textContent = enabled ? 'Đang Bật' : 'Đang Tắt';
          global.StoryLoveSave.saveSettings({ audioEnabled: audio.enabled, volume: audio.volume });
        });
      }
      if (volSlider) {
        volSlider.addEventListener('input', (e) => {
          audio.setVolume(Number(e.target.value) / 100);
          global.StoryLoveSave.saveSettings({ audioEnabled: audio.enabled, volume: audio.volume });
        });
      }
      if (backBtn && game) {
        backBtn.addEventListener('click', () => this.openPauseMenu(game));
      }
    },

    async showEndingScreen(endingType, state, onReplay, onHome) {
      this.showScreen('ending');
      const sceneWrap = document.getElementById('ending-scene-wrap');
      const msgWrap = document.getElementById('final-message-wrap');
      const visualEl = document.getElementById('ending-visual');
      const bannerEl = document.getElementById('ending-title-banner');
      const toMsgBtn = document.getElementById('btn-to-final-message');

      sceneWrap.classList.remove('hidden');
      msgWrap.classList.add('hidden');
      toMsgBtn.classList.add('hidden');
      bannerEl.classList.remove('visible');
      visualEl.classList.remove('zoom-out');

      const artType = endingType === 'happy' ? 'ending_happy' : 'ending_bittersweet';
      visualEl.innerHTML = global.StoryLoveArt.getSceneIllustrationSVG(artType, state);
      bannerEl.textContent = endingType === 'happy' ? 'HAPPY ENDING' : 'BITTERSWEET ENDING';

      global.StoryLoveGame.startEndingCanvas(endingType);

      // Camera slowly zooms out & title fades in
      requestAnimationFrame(() => {
        visualEl.classList.add('zoom-out');
      });

      setTimeout(() => {
        bannerEl.classList.add('visible');
      }, 1000);

      setTimeout(() => {
        toMsgBtn.classList.remove('hidden');
      }, 2400);

      toMsgBtn.onclick = () => {
        global.StoryLoveAudio.playSfx('click');
        sceneWrap.classList.add('hidden');
        this.playFinalMessage(onReplay, onHome);
      };
    },

    playFinalMessage(onReplay, onHome) {
      const msgWrap = document.getElementById('final-message-wrap');
      const paraContainer = document.getElementById('final-paragraphs');
      const actionsEl = document.getElementById('final-actions');

      msgWrap.classList.remove('hidden');
      actionsEl.classList.add('hidden');

      // Thông điệp gốc nguyên văn — không chỉnh sửa câu chữ
      const lines = [
        { text: 'Hãy dám nhận lỗi để thứ quan trọng với bạn không rời đi.', highlight: false },
        { text: 'Hãy tôn trọng nhau và yêu nhau hơn nha. Phải thử thì mới biết, và đừng đánh mất họ lần nào nữa.', highlight: false },
        { text: 'Ta vẫn có thể quay lại chỉ cần thấu hiểu và bỏ qua những sai lầm khi cả hai cùng thay đổi.', highlight: false },
        { text: 'Một đời một kiếp một mối tình không đổi thay.', highlight: false },
        { text: 'ANH VẪN MÃI YÊU EM.', highlight: true }
      ];

      paraContainer.innerHTML = lines
        .map((l, idx) => `<p id="final-line-${idx}" class="final-line ${l.highlight ? 'highlight' : ''}">${l.text}</p>`)
        .join('');

      lines.forEach((_, idx) => {
        setTimeout(() => {
          const el = document.getElementById(`final-line-${idx}`);
          if (el) el.classList.add('visible');
          if (idx === lines.length - 1) {
            global.StoryLoveAudio.playSfx('notify');
            setTimeout(() => actionsEl.classList.remove('hidden'), 1100);
          }
        }, 450 + idx * 1450);
      });

      document.getElementById('btn-replay-game').onclick = () => {
        global.StoryLoveAudio.playSfx('click');
        onReplay();
      };
      document.getElementById('btn-ending-home').onclick = () => {
        global.StoryLoveAudio.playSfx('click');
        onHome();
      };
    },

    escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }
  };

  global.StoryLoveUI = UI;
})(window);
