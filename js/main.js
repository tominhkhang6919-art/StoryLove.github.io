/* ==========================================================================
   STORY LOVE — Application Bootstrap, Intro & Character Setup Controllers
   ========================================================================== */

(function (global) {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    const Audio = global.StoryLoveAudio;
    const Save = global.StoryLoveSave;
    const UI = global.StoryLoveUI;
    const Art = global.StoryLoveArt;
    const Data = global.StoryLoveData;
    const Game = global.StoryLoveGame;

    // Khởi tạo cài đặt âm thanh từ localStorage
    const savedSettings = Save.loadSettings();
    Audio.setEnabled(savedSettings.audioEnabled !== false);
    Audio.setVolume(savedSettings.volume != null ? savedSettings.volume : 0.45);
    Audio.syncButtons();

    Game.init();
    Game.refreshIntroButtons();

    // Unlock Web Audio on first user interaction
    const unlockOnce = () => {
      Audio.unlock();
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce);
    window.addEventListener('keydown', unlockOnce);

    // Audio toggles
    document.getElementById('btn-intro-audio').addEventListener('click', () => {
      Audio.unlock();
      const enabled = Audio.toggle();
      Save.saveSettings({ audioEnabled: enabled, volume: Audio.volume });
    });

    document.getElementById('btn-hud-audio').addEventListener('click', () => {
      Audio.unlock();
      const enabled = Audio.toggle();
      Save.saveSettings({ audioEnabled: enabled, volume: Audio.volume });
    });

    // Intro buttons
    document.getElementById('btn-start-game').addEventListener('click', () => {
      Audio.playSfx('click');
      UI.showScreen('setup');
      refreshSetupPreview();
    });

    const continueSaved = () => {
      Audio.playSfx('click');
      const loaded = Save.loadGame();
      if (!loaded) {
        UI.toast('Không tìm thấy dữ liệu lưu.');
        return;
      }
      Game.startGameWithState(loaded);
    };

    document.getElementById('btn-continue-game').addEventListener('click', continueSaved);
    document.getElementById('btn-load-from-intro').addEventListener('click', continueSaved);
    document.getElementById('btn-intro-settings').addEventListener('click', () => {
      Audio.playSfx('click');
      UI.openSettingsModal(false, Game);
    });

    // HUD buttons
    document.getElementById('btn-hud-menu').addEventListener('click', () => {
      Audio.playSfx('click');
      UI.openPauseMenu(Game);
    });

    document.getElementById('btn-hud-journal').addEventListener('click', () => {
      Audio.playSfx('click');
      if (Game.state) UI.openJournalModal(Game.state);
    });

    document.getElementById('btn-modal-close').addEventListener('click', () => {
      Audio.playSfx('click');
      UI.closeModal();
    });

    // Character Setup Form
    let selectedGender = 'male';
    const nameInput = document.getElementById('input-player-name');
    const loverInput = document.getElementById('input-lover-name');
    const nameError = document.getElementById('setup-name-error');
    const genderHint = document.getElementById('gender-rule-hint');

    const refreshSetupPreview = () => {
      const lGender = selectedGender === 'male' ? 'female' : 'male';
      const defaultLover = Data.DEFAULT_LOVERS[lGender];
      loverInput.placeholder = `Mặc định: ${defaultLover}`;
      genderHint.textContent =
        selectedGender === 'male'
          ? `Nhân vật chính là Nam → Người thương sẽ là Nữ (${defaultLover}).`
          : `Nhân vật chính là Nữ → Người thương sẽ là Nam (${defaultLover}).`;

      document.getElementById('preview-player-avatar').innerHTML = Art.getPortraitSVG(selectedGender, 'happy', 'uniform');
      document.getElementById('preview-lover-avatar').innerHTML = Art.getPortraitSVG(lGender, 'shy', 'uniform');
      document.getElementById('preview-player-label').textContent = nameInput.value.trim() || 'Nhân vật chính';
      document.getElementById('preview-lover-label').textContent = loverInput.value.trim() || defaultLover;
    };

    document.querySelectorAll('.gender-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        Audio.playSfx('click');
        selectedGender = btn.getAttribute('data-gender');
        document.querySelectorAll('.gender-btn').forEach((b) => b.classList.toggle('active', b === btn));
        refreshSetupPreview();
      });
    });

    nameInput.addEventListener('input', () => {
      nameError.classList.add('hidden');
      refreshSetupPreview();
    });
    loverInput.addEventListener('input', refreshSetupPreview);

    document.getElementById('btn-setup-back').addEventListener('click', () => {
      Audio.playSfx('click');
      UI.showScreen('intro');
    });

    document.getElementById('setup-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const playerName = nameInput.value.trim();
      if (!playerName) {
        nameError.classList.remove('hidden');
        nameInput.focus();
        return;
      }
      Audio.playSfx('success');
      const newState = Save.createDefaultState(playerName, selectedGender, loverInput.value.trim());
      Save.saveGame(newState);
      Game.startGameWithState(newState);
    });

    refreshSetupPreview();
  });
})(window);
