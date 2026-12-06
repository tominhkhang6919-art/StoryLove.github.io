/* ==========================================================================
   STORY LOVE — Story State Machine & 4-Chapter Narrative Controller
   Đảm bảo thứ tự sự kiện chặt chẽ, không kẹt nhánh, mọi lựa chọn đều lưu vết.
   ========================================================================== */

(function (global) {
  'use strict';

  const Story = {
    game: null,
    isBusy: false,

    bindGame(game) {
      this.game = game;
    },

    async enterState(state) {
      const step = state.step;
      const ui = global.StoryLoveUI;
      const save = global.StoryLoveSave;
      const dlg = global.StoryLoveDialogue;
      const audio = global.StoryLoveAudio;

      save.saveGame(state);
      ui.updateHUD(state);

      // Bảo đảm luôn nạp bản đồ tương ứng trước
      this.game.loadMap(state.mapId, state.playerPos);

      // ===================== CHƯƠNG 1: LÀM QUEN =====================
      if (step === 'ch1_start') {
        audio.setMood('morning');
        await ui.showCurtain('CHƯƠNG 1', 'LÀM QUEN', 1500);
        await dlg.playScript('ch1_intro', state);
        state.step = 'ch1_gate_explore';
        state.objective = 'Điều khiển nhân vật bước vào cổng trường';
        save.saveGame(state);
        ui.updateHUD(state);
      } else if (step === 'ch1_food_hunt') {
        audio.setMood('morning');
        global.StoryLoveMissions.setupFoodStreetHotspots(state, (ok, dish) => {
          this.handleCh1FoodResult(state, ok, dish);
        });
        this.game.loadMap('food_street', state.playerPos);
      } else if (step === 'ch1_hallway_ready') {
        audio.setMood('warm');
        // Kích hoạt hội thoại khi đang di chuyển ở hành lang
        this.game.loadMap('hallway_ch1', state.playerPos || { x: 170, y: 360 });
        await dlg.playScript(global.StoryLoveData.WALKING_DIALOGUES.ch1_hallway_walk, state, { walkingMode: true });
        state.step = 'ch1_hallway_explore';
        save.saveGame(state);
      } else if (step === 'ch1_park_ready') {
        audio.setMood('emotional');
        this.game.loadMap('park_ch1', state.playerPos || { x: 160, y: 420 });
        await dlg.playScript(global.StoryLoveData.WALKING_DIALOGUES.ch1_park_walk, state, { walkingMode: true });
        state.step = 'ch1_park_explore';
        save.saveGame(state);
      }

      // ===================== CHƯƠNG 2: TÌM HIỂU =====================
      else if (step === 'ch2_start') {
        audio.setMood('warm');
        await ui.showCurtain('CHƯƠNG 2', 'TÌM HIỂU', 1600);
        state.mapId = 'classroom_ch2';
        state.playerPos = { x: 295, y: 315 };
        state.step = 'ch2_classroom_explore';
        state.objective = `Đến bàn trò chuyện cùng ${state.lover.name}`;
        this.game.loadMap(state.mapId, state.playerPos);
        save.saveGame(state);
        ui.updateHUD(state);
      } else if (step === 'ch2_shop_ready') {
        audio.setMood('warm');
        global.StoryLoveMissions.setupClothingShopHotspots(state, (ok, giftName) => {
          this.handleCh2GiftResult(state, ok, giftName);
        });
        this.game.loadMap('clothing_shop', state.playerPos || { x: 480, y: 495 });
      } else if (step === 'ch2_canteen_ready') {
        audio.setMood('sad');
        this.game.loadMap('canteen_ch2', state.playerPos || { x: 210, y: 400 });
      }

      // ===================== CHƯƠNG 3: RẠN NỨT =====================
      else if (step === 'ch3_start') {
        audio.setMood('sad');
        await ui.showCurtain('CHƯƠNG 3', 'RẠN NỨT', 1600);
        state.mapId = 'bedroom_ch3';
        state.playerPos = { x: 350, y: 380 };
        this.game.loadMap(state.mapId, state.playerPos);
        await dlg.playScript('ch3_opening', state);
        state.step = 'ch3_bedroom_explore';
        state.objective = 'Lại bàn kiểm tra điện thoại và tin nhắn';
        save.saveGame(state);
        ui.updateHUD(state);
      } else if (step === 'ch3_bedroom_explore') {
        audio.setMood('sad');
      }

      // ===================== CHƯƠNG 4: KẾT CỤC =====================
      else if (step === 'ch4_start') {
        audio.setMood('emotional');
        await ui.showCurtain('CHƯƠNG 4', 'KẾT CỤC', 1700);
        state.mapId = 'spring_street';
        state.playerPos = { x: 155, y: 390 };
        this.game.loadMap(state.mapId, state.playerPos);
        await dlg.playScript('ch4_opening', state);
        state.step = 'ch4_street_explore';
        state.objective = `Tiến lại gần ${state.lover.name} dưới ánh đèn phố mùa xuân`;
        save.saveGame(state);
        ui.updateHUD(state);
      } else if (step === 'ch4_street_explore') {
        audio.setMood('emotional');
      } else if (step === 'ending_done' && state.flags.endingType) {
        audio.setMood('emotional');
        ui.showEndingScreen(
          state.flags.endingType,
          state,
          () => this.game.startNewFromSetup(),
          () => this.game.returnToIntro()
        );
      }
    },

    async triggerEvent(eventId, state) {
      if (this.isBusy) return;
      this.isBusy = true;
      try {
        await this._runEvent(eventId, state);
      } finally {
        this.isBusy = false;
      }
    },

    async _runEvent(eventId, state) {
      const ui = global.StoryLoveUI;
      const save = global.StoryLoveSave;
      const dlg = global.StoryLoveDialogue;
      const audio = global.StoryLoveAudio;
      const mis = global.StoryLoveMissions;
      const Data = global.StoryLoveData;

      // ---------- CHƯƠNG 1 EVENTS ----------
      if (eventId === 'ch1_enter_yard') {
        state.mapId = 'school_yard';
        state.playerPos = { x: 480, y: 490 };
        state.step = 'ch1_yard_explore';
        state.objective = 'Khám phá sân trường và chú ý bóng dáng quen thuộc';
        this.game.loadMap(state.mapId, state.playerPos);
        save.saveGame(state);
        ui.updateHUD(state);
      }

      else if (eventId === 'ch1_yard_glimpse') {
        if (!state.flags.ch1YardSeen) {
          state.flags.ch1YardSeen = true;
          await dlg.playScript('ch1_yard_glimpse', state);
          state.objective = 'Bước vào lớp học nhận chỗ';
          save.saveGame(state);
          ui.updateHUD(state);
        } else {
          ui.toast('Hãy tiến vào lớp học ở phía trên.');
        }
      }

      else if (eventId === 'ch1_enter_classroom') {
        state.mapId = 'classroom_ch1';
        state.playerPos = { x: 165, y: 470 };
        state.step = 'ch1_classroom_explore';
        this.game.loadMap(state.mapId, state.playerPos);
        await dlg.playScript('ch1_classroom_intro', state);
        state.objective = `Ngồi vào chiếc bàn ngay phía dưới ${state.lover.name}`;
        save.saveGame(state);
        ui.updateHUD(state);
      }

      else if (eventId === 'ch1_class_talk') {
        if (state.flags.ch1ClassDone) return;
        state.flags.ch1ClassDone = true;
        save.unlockMemory(state, 'ch1_first_sight');
        save.addJournal(state, {
          chapter: 1,
          title: 'Ngày nhận lớp đầu tiên',
          desc: `${state.lover.name} chủ động đổi chỗ để bạn ngồi ngay phía dưới. Hai người bắt đầu làm quen.`,
          quote: `Tớ cực kỳ thích món ${Data.FAVORITE_FOOD.name} luôn!`
        });

        await dlg.playScript('ch1_class_conversation', state, {
          cgArt: 'classroom_first',
          cgCaption: `Ngồi ngay phía dưới ${state.lover.name} trong ngày nhận lớp`
        });

        // Chuyển sang Nhiệm vụ 1: Mua món ăn yêu thích
        await ui.showCurtain('Nhiệm vụ 1', 'MUA MÓN ĂN YÊU THÍCH', 1100);
        state.mapId = 'food_street';
        state.playerPos = { x: 140, y: 340 };
        state.step = 'ch1_food_hunt';
        state.objective = `Tìm mua ${Data.FAVORITE_FOOD.name} cho ${state.lover.name}`;
        mis.setupFoodStreetHotspots(state, (ok, dish) => {
          this.handleCh1FoodResult(state, ok, dish);
        });
        this.game.loadMap(state.mapId, state.playerPos);
        save.saveGame(state);
        ui.updateHUD(state);
      }

      else if (eventId === 'ch1_study_after_school') {
        save.unlockMemory(state, 'ch1_study_sunset');
        await dlg.playScript('ch1_study_sunset_scene', state, {
          cgArt: 'study_sunset',
          cgCaption: 'Nắng chiều cuối ngày trong lớp học'
        });

        const quizRes = await mis.startCh1EnglishQuiz(state);
        state.missions.ch1_quiz = quizRes.passed ? 'success' : 'fail';
        if (quizRes.passed) {
          state.stats.affection += 1;
          state.stats.trust += 1;
        }
        save.addJournal(state, {
          chapter: 1,
          title: 'Nhiệm vụ 2: Bài kiểm tra Tiếng Anh A2',
          desc: `Đạt ${quizRes.score}/5 câu (${quizRes.passed ? 'Thành công' : 'Chưa đạt'}).`,
          status: quizRes.passed ? 'success' : 'fail'
        });

        const m1 = state.missions.ch1_food === 'success';
        const m2 = state.missions.ch1_quiz === 'success';

        if (m1 && m2) {
          await dlg.playScript('ch1_outcome_both_success', state);
          state.mapId = 'park_ch1';
          state.playerPos = { x: 160, y: 420 };
          state.step = 'ch1_park_ready';
          state.objective = 'Cùng đi dạo trong công viên nhiều cây xanh';
          await this.enterState(state);
        } else if (m1 || m2) {
          await dlg.playScript('ch1_outcome_one_success', state);
          state.mapId = 'park_ch1';
          state.playerPos = { x: 160, y: 420 };
          state.step = 'ch1_park_ready';
          state.objective = 'Cùng đi dạo ở công viên';
          await this.enterState(state);
        } else {
          await dlg.playScript('ch1_outcome_both_fail', state);
          save.addJournal(state, {
            chapter: 1,
            title: 'Lời mời bị từ chối',
            desc: `${state.lover.name} từ chối buổi đi chơi sau kỳ thi. Bạn tự nhủ sẽ cố gắng hơn.`,
            status: 'fail'
          });
          await this.advanceToChapter(state, 2);
        }
      }

      else if (eventId === 'ch1_park_ending') {
        const bothOk = state.missions.ch1_food === 'success' && state.missions.ch1_quiz === 'success';
        if (bothOk) {
          save.unlockMemory(state, 'ch1_fireworks');
          save.addJournal(state, {
            chapter: 1,
            title: 'Đêm pháo hoa đầu tiên',
            desc: `Cùng ${state.lover.name} ngắm pháo hoa rực rỡ tại công viên mùa xuân.`,
            status: 'success',
            quote: 'Khoảnh khắc đứng ngắm pháo hoa cùng cậu là điều tớ nhớ nhất.'
          });
          await dlg.playScript('ch1_park_fireworks_scene', state, {
            cgArt: 'fireworks_couple',
            cgCaption: 'Đêm pháo hoa rực rỡ ở công viên'
          });
        } else {
          save.unlockMemory(state, 'ch1_park_walk');
          save.addJournal(state, {
            chapter: 1,
            title: 'Buổi tối yên ả ở công viên',
            desc: `Hai người cùng đi dạo ở công viên sau kỳ thi, nhưng hôm ấy không có pháo hoa.`,
            status: 'info'
          });
          await dlg.playScript('ch1_park_quiet_scene', state, {
            cgArt: 'park_walk',
            cgCaption: 'Công viên yên tĩnh dưới ánh đèn vàng'
          });
        }
        await this.advanceToChapter(state, 2);
      }

      // ---------- CHƯƠNG 2 EVENTS ----------
      else if (eventId === 'ch2_opening_talk') {
        await dlg.playScript('ch2_opening', state);
        await ui.showCurtain('Nhiệm vụ 1', 'MÓN QUÀ BẤT NGỜ', 1100);
        state.mapId = 'clothing_shop';
        state.playerPos = { x: 480, y: 495 };
        state.step = 'ch2_shop_ready';
        state.objective = `Chọn món quà đúng sở thích của ${state.lover.name}`;
        await this.enterState(state);
      }

      else if (eventId === 'ch2_march_conflict') {
        await dlg.playScript('ch2_march_conflict', state);
        const reconciled = await mis.startCh2WordScramble(state);
        state.missions.ch2_reconcile = reconciled ? 'success' : 'fail';

        if (reconciled) {
          state.stats.understanding += 3;
          state.stats.affection += 1;
          save.unlockMemory(state, 'ch2_reconcile');
          save.addJournal(state, {
            chapter: 2,
            title: 'Nhiệm vụ 2: Làm hòa sau mâu thuẫn tháng Ba',
            desc: 'Cả hai chủ động xin lỗi, thấu hiểu nhau hơn và có khoảnh khắc nắm tay, hôn nhẹ.',
            status: 'success',
            quote: 'Cảm ơn cậu vì đã chịu mở lời trước và cố gắng hiểu cho tớ.'
          });
          await dlg.playScript('ch2_reconcile_success', state, {
            cgArt: 'reconcile_kiss',
            cgCaption: 'Làm lành sau cơn mưa tháng Ba'
          });
        } else {
          save.addJournal(state, {
            chapter: 2,
            title: 'Nhiệm vụ 2: Khoảng lặng tháng Ba',
            desc: 'Mâu thuẫn chưa được tháo gỡ, hai người bước tiếp trong sự xa cách.',
            status: 'fail'
          });
          await dlg.playScript('ch2_reconcile_fail', state);
        }

        await this.advanceToChapter(state, 3);
      }

      // ---------- CHƯƠNG 3 EVENTS ----------
      else if (eventId === 'ch3_phone_sequence') {
        await mis.showCh3PhoneDispute(state);
        await dlg.playScript('ch3_breakup_phone', state);
        await mis.showCh3FacebookPost(state);
        await dlg.playScript('ch3_fb_saw_post', state);
        await mis.showCh3FlashbackAlbum(state);

        const memoryWin = await mis.startCh3MemoryMatch(state);
        state.missions.ch3_memory = memoryWin ? 'success' : 'fail';
        state.flags.ch3Unblocked = memoryWin;

        if (memoryWin) {
          state.stats.understanding += 1;
          save.unlockMemory(state, 'ch3_memory_puzzle');
          save.addJournal(state, {
            chapter: 3,
            title: 'Nhiệm vụ: Ghép Ký Ức & Trái tim màu hồng',
            desc: `Ghép thành công toàn bộ ký ức cùng cặp cờ Ý - Việt Nam. ${state.lover.name} đã gỡ chặn bạn.`,
            status: 'success'
          });
          await dlg.playScript('ch3_memory_success', state, {
            cgArt: 'pink_heart_hope',
            cgCaption: 'Tia hy vọng từ Trái tim màu hồng đặc biệt'
          });
        } else {
          save.addJournal(state, {
            chapter: 3,
            title: 'Nhiệm vụ: Những mảnh ghép còn dang dở',
            desc: `${state.lover.name} vẫn chưa gỡ chặn. Bạn đọc lại tin nhắn cũ trong nước mắt.`,
            status: 'fail'
          });
          await dlg.playScript('ch3_memory_fail', state);
        }

        await this.advanceToChapter(state, 4);
      }

      // ---------- CHƯƠNG 4 EVENTS ----------
      else if (eventId === 'ch4_reunion_dialogue') {
        await dlg.playScript('ch4_reunion_before_quiz', state, {
          cgArt: 'spring_reunion',
          cgCaption: 'Gặp lại nhau dưới ánh đèn con phố mùa xuân'
        });

        const finalRes = await mis.startCh4MemoriesQuiz(state);
        state.missions.ch4_memories = finalRes.passed ? 'success' : 'fail';

        // Tổng hợp kết cục cuối cùng dựa trên nhiệm vụ cuối (đúng >= 3/5)
        if (finalRes.passed) {
          state.flags.endingType = 'happy';
          save.unlockMemory(state, 'ch4_ending');
          save.addJournal(state, {
            chapter: 4,
            title: 'Kết cục: ĐOÀN TỤ (Happy Ending)',
            desc: `Trả lời đúng ${finalRes.score}/5 ký ức. Hai người tha thứ cho quá khứ và cho nhau cơ hội mới dưới bầu trời pháo hoa.`,
            status: 'success'
          });
          await dlg.playScript('ch4_happy_ending', state, {
            cgArt: 'ending_happy',
            cgCaption: 'Pháo hoa mùa xuân và cái nắm tay đoàn tụ'
          });
        } else {
          state.flags.endingType = 'bittersweet';
          save.unlockMemory(state, 'ch4_ending');
          save.addJournal(state, {
            chapter: 4,
            title: 'Kết cục: CHẤP NHẬN VÀ BƯỚC TIẾP (Bittersweet Ending)',
            desc: `Đạt ${finalRes.score}/5 ký ức. Cả hai mỉm cười cảm ơn nhau và bước về hai phía bình yên.`,
            status: 'fail'
          });
          await dlg.playScript('ch4_bittersweet_ending', state, {
            cgArt: 'ending_bittersweet',
            cgCaption: 'Mỉm cười bước tiếp về hai phía'
          });
        }

        state.step = 'ending_done';
        save.saveGame(state);
        ui.showEndingScreen(
          state.flags.endingType,
          state,
          () => this.game.startNewFromSetup(),
          () => this.game.returnToIntro()
        );
      }
    },

    async handleCh1FoodResult(state, success, chosenDish) {
      const ui = global.StoryLoveUI;
      const save = global.StoryLoveSave;
      const dlg = global.StoryLoveDialogue;

      state.missions.ch1_food = success ? 'success' : 'fail';
      state.mapId = 'classroom_ch1';
      state.playerPos = { x: 590, y: 310 };
      this.game.loadMap(state.mapId, state.playerPos);

      if (success) {
        state.stats.affection += 2;
        state.stats.trust += 1;
        save.addJournal(state, {
          chapter: 1,
          title: 'Nhiệm vụ 1: Mua đúng món ăn yêu thích',
          desc: `Tìm mua thành công ${global.StoryLoveData.FAVORITE_FOOD.name} cho ${state.lover.name}.`,
          status: 'success'
        });
        await dlg.playScript('ch1_food_success', state);
      } else {
        save.addJournal(state, {
          chapter: 1,
          title: 'Nhiệm vụ 1: Chưa tìm được món phù hợp',
          desc: chosenDish
            ? `Bạn mang về "${chosenDish}", nhưng đó không phải món ${state.lover.name} thích.`
            : `Bạn quay về lớp mà chưa tìm mua được ${global.StoryLoveData.FAVORITE_FOOD.name}.`,
          status: 'fail'
        });
        await dlg.playScript('ch1_food_fail', state);
      }

      // Chuyển sang sự kiện trước kỳ thi tại hành lang
      await ui.showCurtain('Vài tuần sau...', 'TRƯỚC KỲ KIỂM TRA', 1200);
      await dlg.playScript('ch1_pre_exam_hallway', state);
      state.mapId = 'hallway_ch1';
      state.playerPos = { x: 170, y: 360 };
      state.step = 'ch1_hallway_ready';
      state.objective = `Cùng ${state.lover.name} đi dọc hành lang vào lớp ôn bài`;
      await this.enterState(state);
    },

    async handleCh2GiftResult(state, success, giftName) {
      const ui = global.StoryLoveUI;
      const save = global.StoryLoveSave;
      const dlg = global.StoryLoveDialogue;

      state.missions.ch2_gift = success ? 'success' : 'fail';
      state.flags.ch2GiftName = giftName;

      if (success) {
        state.flags.loverOutfit = 'gifted';
        state.stats.affection += 2;
        state.stats.trust += 2;
        save.unlockMemory(state, 'ch2_gift');
        save.addJournal(state, {
          chapter: 2,
          title: 'Nhiệm vụ 1: Món quà đúng sở thích',
          desc: `Bạn tặng "${giftName}". ${state.lover.name} mặc nó ngay buổi hẹn sau và hai người nắm tay nhau.`,
          status: 'success'
        });
        await dlg.playScript('ch2_gift_success', state, {
          cgArt: 'gift_handhold',
          cgCaption: `Khoảnh khắc nắm tay trong trang phục mới`
        });
      } else {
        save.addJournal(state, {
          chapter: 2,
          title: 'Nhiệm vụ 1: Món quà chưa thật sự ưng ý',
          desc: `Bạn chọn "${giftName}". ${state.lover.name} lịch sự cảm ơn nhưng không thật sự thích.`,
          status: 'fail'
        });
        await dlg.playScript('ch2_gift_fail', state);
      }

      // Chuyển sang sự kiện mâu thuẫn tháng 3 ở căn tin
      await ui.showCurtain('Tháng Ba', 'NHỮNG VẾT GỢN ĐẦU TIÊN', 1200);
      state.mapId = 'canteen_ch2';
      state.playerPos = { x: 210, y: 400 };
      state.step = 'ch2_canteen_ready';
      state.objective = `Gặp ${state.lover.name} tại căn tin trường`;
      await this.enterState(state);
    },

    async advanceToChapter(state, nextChapter) {
      state.chapter = nextChapter;
      state.step = `ch${nextChapter}_start`;
      global.StoryLoveSave.saveGame(state);
      await this.enterState(state);
    }
  };

  global.StoryLoveStory = Story;
})(window);
