/* ==========================================================================
   STORY LOVE — Save / Load & Persistent State Management (localStorage)
   ========================================================================== */

(function (global) {
  'use strict';

  const SAVE_KEY = 'story_love_save_v1';
  const SETTINGS_KEY = 'story_love_settings_v1';

  const SaveSystem = {
    createDefaultState(playerName, playerGender, loverName) {
      const pGender = playerGender === 'female' ? 'female' : 'male';
      const lGender = pGender === 'male' ? 'female' : 'male';
      const defaults = global.StoryLoveData.DEFAULT_LOVERS;

      return {
        version: 1,
        updatedAt: Date.now(),
        player: {
          name: (playerName || 'Bạn').trim(),
          gender: pGender
        },
        lover: {
          name: (loverName && loverName.trim()) ? loverName.trim() : defaults[lGender],
          gender: lGender
        },
        chapter: 1,
        step: 'ch1_start',
        mapId: 'school_gate',
        playerPos: { x: 160, y: 420 },
        objective: 'Bước vào sân trường trong ngày nhận lớp',
        stats: {
          affection: 1,     // Thiện cảm
          trust: 1,         // Tin tưởng
          understanding: 1  // Thấu hiểu
        },
        missions: {
          ch1_food: null,       // 'success' | 'fail'
          ch1_quiz: null,       // 'success' | 'fail'
          ch2_gift: null,       // 'success' | 'fail'
          ch2_reconcile: null,  // 'success' | 'fail'
          ch3_memory: null,     // 'success' | 'fail'
          ch4_memories: null    // 'success' | 'fail'
        },
        flags: {
          ch1YardSeen: false,
          ch1ClassDone: false,
          ch2GiftName: '',
          loverOutfit: 'uniform',
          ch3Unblocked: false,
          endingType: null // 'happy' | 'bittersweet'
        },
        memories: [], // Array of memory IDs
        journal: []   // Array of { chapter, title, desc, status, quote }
      };
    },

    hasSave() {
      try {
        return Boolean(localStorage.getItem(SAVE_KEY));
      } catch (e) {
        return false;
      }
    },

    saveGame(state) {
      if (!state) return false;
      try {
        state.updatedAt = Date.now();
        localStorage.setItem(SAVE_KEY, JSON.stringify(state));
        return true;
      } catch (e) {
        return false;
      }
    },

    loadGame() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (!raw) return null;
        return JSON.parse(raw);
      } catch (e) {
        return null;
      }
    },

    clearSave() {
      try {
        localStorage.removeItem(SAVE_KEY);
      } catch (e) {
        // Ignore storage errors
      }
    },

    saveSettings(settings) {
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      } catch (e) {}
    },

    loadSettings() {
      try {
        const raw = localStorage.getItem(SETTINGS_KEY);
        if (!raw) return { audioEnabled: true, volume: 0.45 };
        return JSON.parse(raw);
      } catch (e) {
        return { audioEnabled: true, volume: 0.45 };
      }
    },

    addJournal(state, entry) {
      if (!state) return;
      const exists = state.journal.some((j) => j.title === entry.title && j.chapter === entry.chapter);
      if (!exists) {
        state.journal.push({
          chapter: entry.chapter || state.chapter,
          title: entry.title,
          desc: entry.desc,
          status: entry.status || 'info', // 'success' | 'fail' | 'info'
          quote: entry.quote || ''
        });
      }
    },

    unlockMemory(state, memoryId) {
      if (!state || !memoryId) return;
      if (!state.memories.includes(memoryId)) {
        state.memories.push(memoryId);
      }
    }
  };

  global.StoryLoveSave = SaveSystem;
})(window);
