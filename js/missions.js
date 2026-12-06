/* ==========================================================================
   STORY LOVE — Dedicated Mission Systems (Chapters 1 - 4)
   ========================================================================== */

(function (global) {
  'use strict';

  const Missions = {
    isActive: false,

    showOverlay(html) {
      this.isActive = true;
      const overlay = document.getElementById('mission-overlay');
      const card = document.getElementById('mission-card');
      card.innerHTML = html;
      overlay.classList.remove('hidden');
    },

    hideOverlay() {
      this.isActive = false;
      const overlay = document.getElementById('mission-overlay');
      if (overlay) overlay.classList.add('hidden');
    },

    // =========================================================================
    // CHƯƠNG 1 - NHIỆM VỤ 1: MUA MÓN ĂN YÊU THÍCH (Khám phá quầy hàng trên map)
    // =========================================================================
    setupFoodStreetHotspots(state, onComplete) {
      const map = global.StoryLoveData.MAPS.food_street;
      const stalls = global.StoryLoveData.FOOD_STALLS;
      const favName = global.StoryLoveData.FAVORITE_FOOD.name;

      map.hotspots = stalls.map((s) => {
        const displayFood = s.isTarget ? favName : s.foodName;
        return {
          id: s.id,
          x: s.x,
          y: s.y,
          radius: 70,
          icon: s.isTarget ? '🍯' : '🍡',
          label: s.name,
          action: 'custom',
          onInteract: () => {
            this.openFoodStallDialog(s, displayFood, state, onComplete);
          }
        };
      });

      // Thêm điểm quay lại lớp nếu người chơi muốn về tay không (nhánh thất bại)
      map.hotspots.push({
        id: 'food_return_empty',
        x: 95,
        y: 340,
        radius: 62,
        icon: '🏫',
        label: 'Quay về lớp học',
        action: 'custom',
        onInteract: () => {
          this.showOverlay(`
            <span class="mission-badge">Nhiệm vụ 1 • Chương 1</span>
            <h3 class="mission-title">Quay về lớp học?</h3>
            <p class="mission-desc">Bạn vẫn chưa mua món nào cho ${global.StoryLoveUI.escapeHtml(state.lover.name)}. Nếu quay về lớp ngay bây giờ, nhiệm vụ tìm món ăn yêu thích sẽ thất bại.</p>
            <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;">
              <button id="btn-keep-looking" class="btn btn-secondary btn-sm" type="button">Tìm tiếp</button>
              <button id="btn-give-up-food" class="btn btn-primary btn-sm" type="button">Về lớp luôn</button>
            </div>
          `);
          document.getElementById('btn-keep-looking').onclick = () => this.hideOverlay();
          document.getElementById('btn-give-up-food').onclick = () => {
            this.hideOverlay();
            onComplete(false, null);
          };
        }
      });
    },

    openFoodStallDialog(stall, foodName, state, onComplete) {
      const vendorLine = global.StoryLoveData.formatText(stall.vendorLine, state);
      const favName = global.StoryLoveData.FAVORITE_FOOD.name;

      this.showOverlay(`
        <span class="mission-badge">Nhiệm vụ 1 • Mua món ăn yêu thích</span>
        <h3 class="mission-title">${global.StoryLoveUI.escapeHtml(stall.name)}</h3>
        <div class="mission-guide">
          <strong>Mục tiêu:</strong> Tìm đúng món <strong>${global.StoryLoveUI.escapeHtml(favName)}</strong> mà ${global.StoryLoveUI.escapeHtml(state.lover.name)} thích.<br/>
          <strong>Lưu ý:</strong> Bạn chỉ đủ tiền mua <strong>1 phần duy nhất</strong>, hãy hỏi người bán kỹ trước khi chọn mua!
        </div>
        <p style="font-style:italic;color:var(--text-main);background:#fff;padding:12px 14px;border-radius:12px;border:1px solid #ead8e2;">
          Người bán: "${global.StoryLoveUI.escapeHtml(vendorLine)}"
        </p>
        <div style="margin:14px 0;padding:12px 14px;border-radius:12px;background:#fff8fb;border:1px solid rgba(217,107,138,0.3);">
          <div style="font-weight:700;">Món đang bày bán: ${global.StoryLoveUI.escapeHtml(foodName)}</div>
          <div style="font-size:0.86rem;color:var(--text-soft);margin-top:4px;">${global.StoryLoveUI.escapeHtml(stall.desc)}</div>
        </div>
        <div style="display:flex;gap:10px;justify-content:flex-end;">
          <button id="btn-stall-leave" class="btn btn-secondary btn-sm" type="button">Đi hỏi quầy khác</button>
          <button id="btn-stall-buy" class="btn btn-primary btn-sm" type="button">Mua món này mang về</button>
        </div>
      `);

      document.getElementById('btn-stall-leave').onclick = () => {
        global.StoryLoveAudio.playSfx('click');
        this.hideOverlay();
      };
      document.getElementById('btn-stall-buy').onclick = () => {
        global.StoryLoveAudio.playSfx(stall.isTarget ? 'success' : 'fail');
        this.hideOverlay();
        onComplete(Boolean(stall.isTarget), foodName);
      };
    },

    // =========================================================================
    // CHƯƠNG 1 - NHIỆM VỤ 2: BÀI KIỂM TRA TIẾNG ANH A2 (5 câu, >= 3/5 đạt)
    // =========================================================================
    startCh1EnglishQuiz(state) {
      const questions = global.StoryLoveData.CH1_ENGLISH_QUIZ;
      return new Promise((resolve) => {
        let idx = 0;
        let score = 0;
        let selected = null;

        const render = () => {
          const q = questions[idx];
          this.showOverlay(`
            <span class="mission-badge">Nhiệm vụ 2 • Bài kiểm tra Tiếng Anh A2</span>
            <h3 class="mission-title">Câu hỏi ${idx + 1} / ${questions.length}</h3>
            <p class="mission-desc">Hoàn thành 5 câu trắc nghiệm Tiếng Anh trình độ A2. Trả lời đúng từ <strong>3/5 câu</strong> trở lên để đạt.</p>
            <div class="mission-guide"><strong>Hướng dẫn:</strong> Chọn 1 đáp án đúng nhất rồi nhấn "Xác nhận".</div>
            <div style="font-weight:600;font-size:1rem;margin-bottom:10px;">${global.StoryLoveUI.escapeHtml(q.question)}</div>
            <div class="quiz-options">
              ${q.options
                .map(
                  (opt, i) => `
                  <button type="button" class="quiz-opt-btn ${selected === i ? 'selected' : ''}" data-opt-idx="${i}">
                    ${String.fromCharCode(65 + i)}. ${global.StoryLoveUI.escapeHtml(opt)}
                  </button>`
                )
                .join('')}
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:16px;">
              <button id="btn-quiz-submit" class="btn btn-primary btn-sm" type="button" ${selected === null ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
                ${idx === questions.length - 1 ? 'Nộp bài' : 'Câu tiếp theo'}
              </button>
            </div>
          `);

          document.querySelectorAll('[data-opt-idx]').forEach((btn) => {
            btn.addEventListener('click', () => {
              global.StoryLoveAudio.playSfx('click');
              selected = Number(btn.getAttribute('data-opt-idx'));
              render();
            });
          });

          const subBtn = document.getElementById('btn-quiz-submit');
          if (subBtn && selected !== null) {
            subBtn.addEventListener('click', () => {
              if (selected === q.correctIndex) score++;
              idx++;
              selected = null;
              if (idx < questions.length) {
                render();
              } else {
                const passed = score >= 3;
                global.StoryLoveAudio.playSfx(passed ? 'success' : 'fail');
                this.showOverlay(`
                  <span class="mission-badge">Kết quả kiểm tra</span>
                  <h3 class="mission-title">Bạn đạt ${score} / ${questions.length} câu đúng</h3>
                  <p class="mission-desc">${
                    passed
                      ? 'Bạn đã nắm vững kiến thức và vượt qua bài kiểm tra Tiếng Anh A2!'
                      : 'Kết quả chưa đạt mức 3/5 câu như kỳ vọng, nhưng hãy cùng xem diễn biến tiếp theo nhé.'
                  }</p>
                  <div style="text-align:right;margin-top:14px;">
                    <button id="btn-quiz-finish" class="btn btn-primary btn-sm" type="button">Tiếp tục câu chuyện</button>
                  </div>
                `);
                document.getElementById('btn-quiz-finish').onclick = () => {
                  this.hideOverlay();
                  resolve({ passed, score });
                };
              }
            });
          }
        };

        render();
      });
    },

    // =========================================================================
    // CHƯƠNG 2 - NHIỆM VỤ 1: MÓN QUÀ BẤT NGỜ (Shop quần áo)
    // =========================================================================
    setupClothingShopHotspots(state, onComplete) {
      const map = global.StoryLoveData.MAPS.clothing_shop;
      const ctx = global.StoryLoveData.getGenderContext(state);
      const catalog = global.StoryLoveData.GIFT_CATALOG[ctx.lGender];
      const positions = [
        { x: 215, y: 270 },
        { x: 480, y: 270 },
        { x: 745, y: 270 },
        { x: 245, y: 440 }
      ];

      map.hotspots = catalog.items.map((item, idx) => ({
        id: item.id,
        x: positions[idx].x,
        y: positions[idx].y,
        radius: 68,
        icon: '🎁',
        label: `Xem: ${item.name}`,
        action: 'custom',
        onInteract: () => {
          this.showOverlay(`
            <span class="mission-badge">Nhiệm vụ 1 • Món quà bất ngờ</span>
            <h3 class="mission-title">${global.StoryLoveUI.escapeHtml(item.name)}</h3>
            <div class="mission-guide">
              <strong>Gợi ý đã nghe ở lớp:</strong> Hãy nhớ lại món đồ mà ${global.StoryLoveUI.escapeHtml(ctx.loverName)} từng kể là rất thích mặc!
            </div>
            <p style="margin:6px 0;"><strong>Loại trang phục:</strong> ${global.StoryLoveUI.escapeHtml(item.tag)}</p>
            <p class="mission-desc">${global.StoryLoveUI.escapeHtml(item.desc)}</p>
            <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:16px;">
              <button id="btn-gift-back" class="btn btn-secondary btn-sm" type="button">Xem kệ khác</button>
              <button id="btn-gift-choose" class="btn btn-primary btn-sm" type="button">Gói món quà này</button>
            </div>
          `);

          document.getElementById('btn-gift-back').onclick = () => {
            global.StoryLoveAudio.playSfx('click');
            this.hideOverlay();
          };
          document.getElementById('btn-gift-choose').onclick = () => {
            global.StoryLoveAudio.playSfx(item.isCorrect ? 'success' : 'fail');
            this.hideOverlay();
            onComplete(Boolean(item.isCorrect), item.name);
          };
        }
      }));
    },

    // =========================================================================
    // CHƯƠNG 2 - NHIỆM VỤ 2: HỌC CÁCH LÀM LÀNH (Ghép chữ cái thành từ có nghĩa)
    // =========================================================================
    startCh2WordScramble(state) {
      const rounds = global.StoryLoveData.CH2_WORD_SCRAMBLE.slice(0, 3); // 3 từ cốt lõi: XIN LỖI, YÊU THƯƠNG, THẤU HIỂU
      return new Promise((resolve) => {
        let roundIdx = 0;
        let mistakesLeft = 3;

        const initRound = () => {
          const wordObj = rounds[roundIdx];
          const targetNoSpace = wordObj.answer.replace(/\s+/g, '');
          const chars = targetNoSpace.split('');
          // Deterministic-friendly shuffle ensuring it differs from target
          const scrambled = chars.slice().sort(() => Math.random() - 0.5);
          if (scrambled.join('') === chars.join('') && scrambled.length > 1) {
            const tmp = scrambled[0];
            scrambled[0] = scrambled[scrambled.length - 1];
            scrambled[scrambled.length - 1] = tmp;
          }

          let pickedIndices = [];
          let feedback = '';

          const render = () => {
            const built = pickedIndices.map((i) => scrambled[i]).join('');
            const words = wordObj.answer.split(' ');
            let cursor = 0;
            const slotsHtml = words
              .map((w) => {
                const seg = w
                  .split('')
                  .map(() => {
                    const pos = cursor++;
                    const ch = built[pos] || '';
                    return `<button type="button" class="letter-slot" data-slot-pos="${pos}">${global.StoryLoveUI.escapeHtml(ch)}</button>`;
                  })
                  .join('');
                return `<div style="display:inline-flex;gap:6px;margin:0 8px;">${seg}</div>`;
              })
              .join('');

            this.showOverlay(`
              <span class="mission-badge">Nhiệm vụ 2 • Học cách làm lành</span>
              <h3 class="mission-title">Ghép chữ cái (${roundIdx + 1}/${rounds.length})</h3>
              <p class="mission-desc">Sắp xếp các chữ cái bị xáo trộn để tìm ra thông điệp giúp hai người làm hòa sau mâu thuẫn tháng Ba.</p>
              <div class="mission-guide">
                <strong>Gợi ý:</strong> ${global.StoryLoveUI.escapeHtml(wordObj.hint)}<br/>
                <strong>Lượt thử sai còn lại:</strong> ${mistakesLeft} lần
              </div>
              <div class="scramble-slots">${slotsHtml}</div>
              <div class="scramble-letters">
                ${scrambled
                  .map(
                    (ch, idx) => `
                    <button type="button" class="letter-tile ${pickedIndices.includes(idx) ? 'used' : ''}" data-tile-idx="${idx}">
                      ${global.StoryLoveUI.escapeHtml(ch)}
                    </button>`
                  )
                  .join('')}
              </div>
              ${feedback ? `<p style="text-align:center;color:#c93d5d;font-weight:600;margin:6px 0;">${feedback}</p>` : ''}
              <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;margin-top:16px;">
                <div>
                  <button id="btn-scramble-clear" class="btn btn-secondary btn-sm" type="button">Xóa xếp lại</button>
                  <button id="btn-scramble-giveup" class="btn btn-secondary btn-sm" type="button">Giữ im lặng</button>
                </div>
                <button id="btn-scramble-check" class="btn btn-primary btn-sm" type="button">Kiểm tra đáp án</button>
              </div>
            `);

            document.querySelectorAll('[data-tile-idx]').forEach((btn) => {
              btn.addEventListener('click', () => {
                const i = Number(btn.getAttribute('data-tile-idx'));
                if (!pickedIndices.includes(i)) {
                  global.StoryLoveAudio.playSfx('click');
                  pickedIndices.push(i);
                  feedback = '';
                  render();
                }
              });
            });

            document.querySelectorAll('[data-slot-pos]').forEach((btn) => {
              btn.addEventListener('click', () => {
                const pos = Number(btn.getAttribute('data-slot-pos'));
                if (pos < pickedIndices.length) {
                  pickedIndices.splice(pos, 1);
                  feedback = '';
                  render();
                }
              });
            });

            document.getElementById('btn-scramble-clear').onclick = () => {
              pickedIndices = [];
              feedback = '';
              render();
            };

            document.getElementById('btn-scramble-giveup').onclick = () => {
              global.StoryLoveAudio.playSfx('fail');
              this.hideOverlay();
              resolve(false);
            };

            document.getElementById('btn-scramble-check').onclick = () => {
              if (built.length < targetNoSpace.length) {
                feedback = 'Hãy ghép đủ tất cả các chữ cái trước khi kiểm tra!';
                render();
                return;
              }
              if (built === targetNoSpace) {
                global.StoryLoveAudio.playSfx('success');
                roundIdx++;
                if (roundIdx >= rounds.length) {
                  this.hideOverlay();
                  resolve(true);
                } else {
                  initRound();
                }
              } else {
                mistakesLeft--;
                global.StoryLoveAudio.playSfx('fail');
                if (mistakesLeft <= 0) {
                  this.hideOverlay();
                  resolve(false);
                } else {
                  pickedIndices = [];
                  feedback = `Chưa chính xác! Bạn còn ${mistakesLeft} lần thử sai.`;
                  render();
                }
              }
            };
          };

          render();
        };

        initRound();
      });
    },

    // =========================================================================
    // CHƯƠNG 3 - ĐIỆN THOẠI, FACEBOOK & ALBUM KÝ ỨC
    // =========================================================================
    showCh3PhoneDispute(state) {
      const ctx = global.StoryLoveData.getGenderContext(state);
      return new Promise((resolve) => {
        this.showOverlay(`
          <span class="mission-badge">Chương 3 • Tin nhắn rạn nứt</span>
          <div class="phone-frame">
            <div class="phone-topbar">
              <span>${global.StoryLoveUI.escapeHtml(ctx.loverName)}</span>
              <span>22:41</span>
            </div>
            <div class="phone-body">
              <div class="chat-bubble them">Sao hôm nay cậu lại trễ hẹn nữa vậy?</div>
              <div class="chat-bubble me">Tớ bận chút việc, nói xin lỗi rồi mà.</div>
              <div class="chat-bubble them">Lúc nào cũng hời hợt như thế. Chắc cậu chẳng còn để tâm đến cảm xúc của tớ nữa rồi.</div>
              <div class="chat-bubble me">Nếu cậu thấy mệt mỏi quá thì thôi vậy...</div>
              <div style="text-align:center;margin:14px 0;padding:10px;border-radius:10px;background:#fde9ee;color:#a8405c;font-size:0.82rem;font-weight:600;">
                ⚠ ${global.StoryLoveUI.escapeHtml(ctx.loverName)} đã hủy kết bạn và chặn tin nhắn của bạn.
              </div>
              <button id="btn-phone-next" class="btn btn-primary btn-sm" style="width:100%;" type="button">Đặt điện thoại xuống</button>
            </div>
          </div>
        `);
        document.getElementById('btn-phone-next').onclick = () => {
          global.StoryLoveAudio.playSfx('click');
          this.hideOverlay();
          resolve();
        };
      });
    },

    showCh3FacebookPost(state) {
      const ctx = global.StoryLoveData.getGenderContext(state);
      return new Promise((resolve) => {
        this.showOverlay(`
          <span class="mission-badge">Chương 3 • Mạng xã hội</span>
          <div class="phone-frame">
            <div class="phone-topbar">
              <span>Bảng tin Facebook</span>
              <span>Vừa xong</span>
            </div>
            <div class="phone-body">
              <div class="fb-post">
                <div class="fb-post-head">
                  <div style="width:36px;height:36px;border-radius:50%;background:#f7b8c8;display:flex;align-items:center;justify-content:center;font-weight:700;color:#fff;">
                    ${global.StoryLoveUI.escapeHtml(ctx.loverName.charAt(0))}
                  </div>
                  <div>
                    <div style="font-weight:700;font-size:0.9rem;">${global.StoryLoveUI.escapeHtml(ctx.loverName)}</div>
                    <div style="font-size:0.75rem;color:var(--text-soft);">Đang đi chơi cùng người mới • 🌍</div>
                  </div>
                </div>
                <p style="font-size:0.86rem;margin:0 0 10px;">Cuối tuần bình yên bên một người luôn lắng nghe mình ✨</p>
                <div style="height:120px;border-radius:10px;background:linear-gradient(135deg,#dfe8f5,#f7dce6);display:flex;align-items:center;justify-content:center;color:#6d7892;font-size:0.86rem;font-style:italic;">
                  [Ảnh chụp hai bóng dáng đi dạo cùng nhau]
                </div>
              </div>
              <button id="btn-fb-close" class="btn btn-secondary btn-sm" style="width:100%;margin-top:12px;" type="button">Tắt màn hình...</button>
            </div>
          </div>
        `);
        document.getElementById('btn-fb-close').onclick = () => {
          global.StoryLoveAudio.playSfx('click');
          this.hideOverlay();
          resolve();
        };
      });
    },

    showCh3FlashbackAlbum(state) {
      const slides = [
        { art: 'classroom_first', caption: 'Ngày đầu tiên ngồi ngay phía dưới bàn cậu, tim cứ đập liên hồi...' },
        { art: 'study_sunset', caption: 'Những buổi chiều nắng vàng ở lại lớp ôn bài và nói về ước mơ.' }
      ];
      if (state.missions.ch1_food === 'success' && state.missions.ch1_quiz === 'success') {
        slides.push({ art: 'fireworks_couple', caption: 'Đêm pháo hoa rực rỡ đầu tiên ở công viên mùa thu.' });
      }
      if (state.missions.ch2_gift === 'success') {
        slides.push({ art: 'gift_handhold', caption: 'Cái nắm tay ấm áp ngày cậu mặc chiếc áo quà tặng của tớ.' });
      }
      if (state.missions.ch2_reconcile === 'success') {
        slides.push({ art: 'reconcile_kiss', caption: 'Khoảnh khắc làm hòa dịu dàng sau cơn mưa tháng Ba.' });
      }

      return new Promise((resolve) => {
        const overlay = document.getElementById('flashback-overlay');
        const photoEl = document.getElementById('flashback-photo');
        const capEl = document.getElementById('flashback-caption');
        let idx = 0;

        const renderSlide = () => {
          const s = slides[idx];
          photoEl.innerHTML = global.StoryLoveArt.getSceneIllustrationSVG(s.art, state);
          capEl.textContent = s.caption;
        };

        const advanceSlide = () => {
          idx++;
          if (idx >= slides.length) {
            overlay.classList.add('hidden');
            overlay.removeEventListener('click', onClick);
            window.removeEventListener('keydown', onKey);
            resolve();
          } else {
            renderSlide();
          }
        };

        const onClick = () => advanceSlide();
        const onKey = (e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            advanceSlide();
          }
        };

        overlay.addEventListener('click', onClick);
        window.addEventListener('keydown', onKey);
        renderSlide();
        overlay.classList.remove('hidden');
      });
    },

    // =========================================================================
    // CHƯƠNG 3 - NHIỆM VỤ: GHÉP KÝ ỨC (Có cơ chế Cờ Ý + Cờ Việt Nam -> Trái tim hồng!)
    // =========================================================================
    startCh3MemoryMatch(state) {
      return new Promise((resolve) => {
        const rawCards = global.StoryLoveData.CH3_MEMORY_CARDS.map((c, idx) => Object.assign({ uid: idx }, c));
        const deck = rawCards.sort(() => Math.random() - 0.5);

        let flipped = [];
        let matchedKeys = new Set();
        let movesLeft = 18;
        let lockBoard = false;
        let specialUnlocked = false;

        const render = () => {
          const cardsHtml = deck
            .map((card, i) => {
              const isMatched = matchedKeys.has(card.pairKey);
              const isFlipped = flipped.includes(i) || isMatched;
              return `
                <button type="button" class="mem-card ${isFlipped ? 'flipped' : ''} ${isMatched ? 'matched' : ''}" data-card-idx="${i}">
                  ${
                    isFlipped
                      ? `${global.StoryLoveArt.getMemoryCardIconSVG(card.symbolId)}
                         <span class="mem-card-label">${global.StoryLoveUI.escapeHtml(card.label)}</span>`
                      : `<span>✦</span><span class="mem-card-label" style="color:#b7c3de;">Ký ức</span>`
                  }
                </button>`;
            })
            .join('');

          this.showOverlay(`
            <span class="mission-badge">Nhiệm vụ • Ghép Ký Ức</span>
            <h3 class="mission-title">Tìm lại những mảnh ghép (${matchedKeys.size}/7 cặp)</h3>
            <div class="mission-guide">
              <strong>Luật chơi rõ ràng:</strong> Lật 2 thẻ giống nhau để giữ mở.
              <strong>CƠ CHẾ ĐẶC BIỆT:</strong> Hai lá <strong>Cờ Ý 🇮🇹</strong> và <strong>Cờ Việt Nam 🇻🇳</strong> là một cặp định mệnh có thể ghép cùng nhau để đánh thức biểu tượng <strong>Trái tim màu hồng đặc biệt</strong>!<br/>
              <strong>Số lượt còn lại:</strong> ${movesLeft} lượt
            </div>
            <div class="memory-grid-board">${cardsHtml}</div>
            ${
              specialUnlocked
                ? `<div class="special-pink-heart-banner">
                     ${global.StoryLoveArt.getMemoryCardIconSVG('special_pink_heart')}
                     <div style="font-weight:700;color:#c93d6d;margin-top:4px;">Trái Tim Màu Hồng Đặc Biệt đã xuất hiện!</div>
                     <div style="font-size:0.84rem;color:var(--text-soft);">Sợi dây kết nối giữa hai người vẫn chưa hề đứt đoạn...</div>
                   </div>`
                : ''
            }
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:14px;">
              <button id="btn-mem-giveup" class="btn btn-secondary btn-sm" type="button">Buông xuôi trong im lặng</button>
              ${
                matchedKeys.size === 7
                  ? `<button id="btn-mem-finish" class="btn btn-primary btn-sm" type="button">Tiếp tục</button>`
                  : `<span style="font-size:0.82rem;color:var(--text-soft);">Ghép đủ 7 cặp trước khi hết lượt</span>`
              }
            </div>
          `);

          document.getElementById('btn-mem-giveup').onclick = () => {
            global.StoryLoveAudio.playSfx('fail');
            this.hideOverlay();
            resolve(false);
          };

          const finishBtn = document.getElementById('btn-mem-finish');
          if (finishBtn) {
            finishBtn.onclick = () => {
              this.hideOverlay();
              resolve(true);
            };
          }

          document.querySelectorAll('[data-card-idx]').forEach((btn) => {
            btn.addEventListener('click', () => {
              if (lockBoard || matchedKeys.size === 7) return;
              const idx = Number(btn.getAttribute('data-card-idx'));
              const card = deck[idx];
              if (flipped.includes(idx) || matchedKeys.has(card.pairKey)) return;

              global.StoryLoveAudio.playSfx('click');
              flipped.push(idx);
              render();

              if (flipped.length === 2) {
                lockBoard = true;
                movesLeft--;
                const [i1, i2] = flipped;
                const c1 = deck[i1];
                const c2 = deck[i2];

                if (c1.pairKey === c2.pairKey) {
                  matchedKeys.add(c1.pairKey);
                  if (c1.pairKey === 'destiny_flags') {
                    specialUnlocked = true;
                    global.StoryLoveAudio.playSfx('notify');
                  } else {
                    global.StoryLoveAudio.playSfx('success');
                  }
                  flipped = [];
                  lockBoard = false;
                  render();
                } else {
                  setTimeout(() => {
                    flipped = [];
                    lockBoard = false;
                    if (movesLeft <= 0 && matchedKeys.size < 7) {
                      global.StoryLoveAudio.playSfx('fail');
                      this.hideOverlay();
                      resolve(false);
                    } else {
                      render();
                    }
                  }, 700);
                }
              }
            });
          });
        };

        render();
      });
    },

    // =========================================================================
    // CHƯƠNG 4 - NHIỆM VỤ CUỐI: KÝ ỨC CỦA CHÚNG TA (5 câu động theo lịch sử chơi)
    // =========================================================================
    startCh4MemoriesQuiz(state) {
      const questions = global.StoryLoveData.buildCh4Questions(state);
      return new Promise((resolve) => {
        let idx = 0;
        let score = 0;
        let selected = null;

        const render = () => {
          const q = questions[idx];
          this.showOverlay(`
            <span class="mission-badge">Nhiệm vụ cuối • Ký Ức Của Chúng Ta</span>
            <h3 class="mission-title">Ký ức ${idx + 1} / ${questions.length}</h3>
            <p class="mission-desc">Trả lời chính xác ít nhất <strong>3/5 câu hỏi</strong> về những sự kiện mà chính bạn và ${global.StoryLoveUI.escapeHtml(state.lover.name)} đã trải qua.</p>
            <div style="font-weight:600;font-size:1rem;margin-bottom:10px;">${global.StoryLoveUI.escapeHtml(q.question)}</div>
            <div class="quiz-options">
              ${q.options
                .map(
                  (opt, i) => `
                  <button type="button" class="quiz-opt-btn ${selected === i ? 'selected' : ''}" data-ch4-opt="${i}">
                    ${String.fromCharCode(65 + i)}. ${global.StoryLoveUI.escapeHtml(opt)}
                  </button>`
                )
                .join('')}
            </div>
            <div style="display:flex;justify-content:flex-end;margin-top:16px;">
              <button id="btn-ch4-submit" class="btn btn-primary btn-sm" type="button" ${selected === null ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
                ${idx === questions.length - 1 ? 'Hoàn tất' : 'Câu tiếp theo'}
              </button>
            </div>
          `);

          document.querySelectorAll('[data-ch4-opt]').forEach((btn) => {
            btn.addEventListener('click', () => {
              global.StoryLoveAudio.playSfx('click');
              selected = Number(btn.getAttribute('data-ch4-opt'));
              render();
            });
          });

          const subBtn = document.getElementById('btn-ch4-submit');
          if (subBtn && selected !== null) {
            subBtn.addEventListener('click', () => {
              if (selected === q.correctIndex) score++;
              idx++;
              selected = null;
              if (idx < questions.length) {
                render();
              } else {
                const passed = score >= 3;
                global.StoryLoveAudio.playSfx(passed ? 'success' : 'fail');
                this.hideOverlay();
                resolve({ passed, score });
              }
            });
          }
        };

        render();
      });
    }
  };

  global.StoryLoveMissions = Missions;
})(window);
