/* ==========================================================================
   STORY LOVE — Anime-Style SVG Art Generator
   Tạo chân dung nhân vật (biểu cảm & trang phục), sprite di chuyển,
   bối cảnh bản đồ chi tiết, biểu tượng ghép ký ức và minh họa CG.
   ========================================================================== */

(function (global) {
  'use strict';

  const SvgArt = {
    // 1. Chân dung Visual Novel (hỗ trợ giới tính, cảm xúc & trang phục tặng ở Ch2)
    getPortraitSVG(gender, emotion, outfit) {
      const isFemale = gender === 'female';
      const emo = emotion || 'neutral';
      const isGifted = outfit === 'gifted';

      const hairColor = isFemale ? '#4b3648' : '#2d3448';
      const hairShade = isFemale ? '#362333' : '#1f2435';
      const eyeColor = isFemale ? '#b95c7f' : '#4a70a8';
      const skin = '#ffe6db';
      const skinShade = '#f6cfc0';

      // Biểu cảm mắt & miệng
      let eyesMarkup = '';
      if (emo === 'happy' || emo === 'shy') {
        eyesMarkup = `
          <path d="M77 95 Q85 88 93 95" fill="none" stroke="${hairShade}" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M127 95 Q135 88 143 95" fill="none" stroke="${hairShade}" stroke-width="3.2" stroke-linecap="round"/>
        `;
      } else if (emo === 'sad' || emo === 'worried' || emo === 'crying') {
        eyesMarkup = `
          <ellipse cx="85" cy="95" rx="6.5" ry="7.5" fill="${eyeColor}"/>
          <ellipse cx="135" cy="95" rx="6.5" ry="7.5" fill="${eyeColor}"/>
          <circle cx="83" cy="92" r="2.2" fill="#fff"/>
          <circle cx="133" cy="92" r="2.2" fill="#fff"/>
          <path d="M75 84 Q85 87 94 82" fill="none" stroke="${hairShade}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M126 82 Q135 87 145 84" fill="none" stroke="${hairShade}" stroke-width="2.4" stroke-linecap="round"/>
          ${emo === 'crying' ? '<path d="M81 103 Q79 114 82 119" stroke="#8ecbf5" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M139 103 Q141 114 138 119" stroke="#8ecbf5" stroke-width="2.5" fill="none" stroke-linecap="round"/>' : ''}
        `;
      } else {
        eyesMarkup = `
          <ellipse cx="85" cy="95" rx="6.8" ry="8.2" fill="${eyeColor}"/>
          <ellipse cx="135" cy="95" rx="6.8" ry="8.2" fill="${eyeColor}"/>
          <circle cx="83" cy="91.5" r="2.5" fill="#fff"/>
          <circle cx="133" cy="91.5" r="2.5" fill="#fff"/>
          <circle cx="87.5" cy="98" r="1.2" fill="#fff" opacity="0.8"/>
          <circle cx="137.5" cy="98" r="1.2" fill="#fff" opacity="0.8"/>
          <path d="M76 83 Q85 79 94 83" fill="none" stroke="${hairShade}" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M126 83 Q135 79 144 83" fill="none" stroke="${hairShade}" stroke-width="2.4" stroke-linecap="round"/>
        `;
      }

      if (emo === 'angry') {
        eyesMarkup = `
          <ellipse cx="85" cy="96" rx="6.5" ry="7.2" fill="${eyeColor}"/>
          <ellipse cx="135" cy="96" rx="6.5" ry="7.2" fill="${eyeColor}"/>
          <circle cx="83" cy="93" r="2" fill="#fff"/>
          <circle cx="133" cy="93" r="2" fill="#fff"/>
          <path d="M74 80 L94 87" stroke="${hairShade}" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M146 80 L126 87" stroke="${hairShade}" stroke-width="2.8" stroke-linecap="round"/>
        `;
      }

      let mouthMarkup = `<path d="M104 118 Q110 122 116 118" fill="none" stroke="#b5666e" stroke-width="2.4" stroke-linecap="round"/>`;
      if (emo === 'happy') {
        mouthMarkup = `<path d="M100 116 Q110 127 120 116 Z" fill="#e58796" stroke="#b5666e" stroke-width="1.8"/>`;
      } else if (emo === 'surprised') {
        mouthMarkup = `<ellipse cx="110" cy="119" rx="4.5" ry="5.5" fill="#e58796" stroke="#b5666e" stroke-width="1.8"/>`;
      } else if (emo === 'sad' || emo === 'worried' || emo === 'angry' || emo === 'crying') {
        mouthMarkup = `<path d="M102 121 Q110 115 118 121" fill="none" stroke="#a65b64" stroke-width="2.4" stroke-linecap="round"/>`;
      }

      const blush = (emo === 'shy' || emo === 'happy')
        ? `<ellipse cx="75" cy="107" rx="8" ry="4" fill="#f79bb4" opacity="0.58"/>
           <ellipse cx="145" cy="107" rx="8" ry="4" fill="#f79bb4" opacity="0.58"/>`
        : `<ellipse cx="75" cy="107" rx="6" ry="3" fill="#f79bb4" opacity="0.28"/>
           <ellipse cx="145" cy="107" rx="6" ry="3" fill="#f79bb4" opacity="0.28"/>`;

      // Trang phục: Đồng phục học sinh vs Trang phục quà tặng Chương 2
      let outfitMarkup = '';
      if (isFemale) {
        if (isGifted) {
          outfitMarkup = `
            <path d="M52 250 L74 156 Q110 165 146 156 L168 250 Z" fill="#f9c6d6"/>
            <path d="M74 156 Q110 182 146 156 L138 148 Q110 162 82 148 Z" fill="#fff5f8"/>
            <path d="M98 164 L110 174 L122 164" fill="none" stroke="#e27a9a" stroke-width="2.5"/>
            <circle cx="92" cy="195" r="3" fill="#fff" opacity="0.7"/>
            <circle cx="132" cy="212" r="3" fill="#fff" opacity="0.7"/>
          `;
        } else {
          outfitMarkup = `
            <path d="M50 250 L72 154 L148 154 L170 250 Z" fill="#fff9f4"/>
            <path d="M72 154 L110 186 L148 154 L138 146 L110 170 L82 146 Z" fill="#5e79a8"/>
            <path d="M100 178 L110 192 L120 178 L110 172 Z" fill="#e57896"/>
          `;
        }
      } else {
        if (isGifted) {
          outfitMarkup = `
            <path d="M46 250 L68 152 L152 152 L174 250 Z" fill="#a9d3f2"/>
            <path d="M84 148 L110 178 L136 148" fill="none" stroke="#fff" stroke-width="6"/>
            <path d="M110 178 L110 250" stroke="#7eb3dc" stroke-width="2"/>
          `;
        } else {
          outfitMarkup = `
            <path d="M46 250 L68 152 L152 152 L174 250 Z" fill="#445270"/>
            <path d="M86 150 L110 188 L134 150 Z" fill="#fff9f4"/>
            <path d="M105 162 L115 162 L113 205 L107 205 Z" fill="#d96b8a"/>
          `;
        }
      }

      const backHair = isFemale
        ? `<path d="M52 84 Q42 155 56 218 L164 218 Q178 155 168 84 Q158 32 110 32 Q62 32 52 84 Z" fill="${hairShade}"/>`
        : `<path d="M56 80 Q54 40 110 36 Q166 40 164 80 Q168 106 158 118 L62 118 Q52 106 56 80 Z" fill="${hairShade}"/>`;

      const frontHair = isFemale
        ? `<path d="M58 84 Q66 42 110 42 Q154 42 162 84 Q146 65 130 78 Q114 60 95 79 Q75 64 58 84 Z" fill="${hairColor}"/>
           <path d="M56 80 Q48 122 60 158" stroke="${hairColor}" stroke-width="11" fill="none" stroke-linecap="round"/>
           <path d="M164 80 Q172 122 160 158" stroke="${hairColor}" stroke-width="11" fill="none" stroke-linecap="round"/>
           <circle cx="152" cy="70" r="5" fill="#f7b8c8"/>`
        : `<path d="M58 84 Q65 40 110 38 Q155 40 162 84 Q146 62 126 76 Q112 58 92 78 Q74 62 58 84 Z" fill="${hairColor}"/>`;

      return `
        <svg viewBox="0 0 220 255" xmlns="http://www.w3.org/2000/svg">
          ${backHair}
          ${outfitMarkup}
          <rect x="98" y="128" width="24" height="28" rx="10" fill="${skinShade}"/>
          <path d="M68 84 Q68 134 110 138 Q152 134 152 84 Q152 50 110 50 Q68 50 68 84 Z" fill="${skin}"/>
          ${blush}
          ${eyesMarkup}
          ${mouthMarkup}
          ${frontHair}
        </svg>
      `;
    },

    // 2. Sprite nhân vật di chuyển trên bản đồ (top-down anime)
    getSpriteSVG(gender, facing, outfit) {
      const isFemale = gender === 'female';
      const hair = isFemale ? '#4b3648' : '#2d3448';
      const topColor = isFemale
        ? (outfit === 'gifted' ? '#f7b8c8' : '#fff9f4')
        : (outfit === 'gifted' ? '#9ed0f5' : '#4a5a7a');
      const bottomColor = isFemale
        ? (outfit === 'gifted' ? '#f39ab3' : '#5e79a8')
        : '#354059';

      const showFace = facing !== 'up';
      const eyeOffsetX = facing === 'left' ? -4 : (facing === 'right' ? 4 : 0);

      return `
        <svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg">
          <!-- Legs -->
          <rect x="21" y="57" width="6" height="16" rx="3" fill="#ffe1d5"/>
          <rect x="33" y="57" width="6" height="16" rx="3" fill="#ffe1d5"/>
          <rect x="20" y="69" width="8" height="5" rx="2" fill="#4d3d4a"/>
          <rect x="32" y="69" width="8" height="5" rx="2" fill="#4d3d4a"/>
          <!-- Body -->
          ${isFemale
            ? `<path d="M18 48 L42 48 L46 61 L14 61 Z" fill="${bottomColor}"/>`
            : `<rect x="19" y="48" width="22" height="14" rx="4" fill="${bottomColor}"/>`
          }
          <rect x="18" y="34" width="24" height="18" rx="6" fill="${topColor}" stroke="rgba(0,0,0,0.08)" stroke-width="1"/>
          <!-- Back Hair -->
          ${isFemale ? `<path d="M14 20 Q12 42 18 48 L42 48 Q48 42 46 20 Z" fill="${hair}"/>` : ''}
          <!-- Head -->
          <circle cx="30" cy="22" r="14" fill="#ffe6db"/>
          ${showFace
            ? `<circle cx="${25 + eyeOffsetX}" cy="23" r="2.1" fill="#3a2c38"/>
               <circle cx="${35 + eyeOffsetX}" cy="23" r="2.1" fill="#3a2c38"/>
               <ellipse cx="${22 + eyeOffsetX}" cy="26.5" rx="2.4" ry="1.2" fill="#f79bb4" opacity="0.55"/>
               <ellipse cx="${38 + eyeOffsetX}" cy="26.5" rx="2.4" ry="1.2" fill="#f79bb4" opacity="0.55"/>`
            : `<circle cx="30" cy="21" r="14.2" fill="${hair}"/>`
          }
          <!-- Front Hair -->
          <path d="M15 21 Q18 6 30 6 Q42 6 45 21 Q38 14 30 17 Q22 14 15 21 Z" fill="${hair}"/>
          ${isFemale ? `<circle cx="40" cy="14" r="2.8" fill="#f7b8c8"/>` : ''}
        </svg>
      `;
    },

    // 3. Bản đồ nền chi tiết bằng SVG
    getMapBackdropSVG(decor) {
      if (decor === 'school_gate') {
        return `
          <svg viewBox="0 0 960 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#b9e3f9"/><stop offset="100%" stop-color="#fdeef4"/></linearGradient>
            </defs>
            <rect width="960" height="600" fill="#eef5e8"/>
            <rect width="960" height="125" fill="url(#sky1)"/>
            <path d="M360 120 L600 120 L600 600 L360 600 Z" fill="#f4e6d8"/>
            <rect x="40" y="120" width="150" height="110" rx="14" fill="#d8e9d0" stroke="#9ac28f" stroke-width="3"/>
            <rect x="770" y="120" width="150" height="110" rx="14" fill="#d8e9d0" stroke="#9ac28f" stroke-width="3"/>
            <!-- Cổng trường -->
            <rect x="340" y="45" width="28" height="120" rx="6" fill="#fff9f4" stroke="#d8b9a8" stroke-width="3"/>
            <rect x="592" y="45" width="28" height="120" rx="6" fill="#fff9f4" stroke="#d8b9a8" stroke-width="3"/>
            <rect x="340" y="25" width="280" height="32" rx="8" fill="#f7b8c8"/>
            <text x="480" y="46" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">TRƯỜNG THPT MÙA XUÂN</text>
            <circle cx="115" cy="175" r="46" fill="#9bd08e"/>
            <circle cx="845" cy="175" r="46" fill="#9bd08e"/>
            <circle cx="130" cy="460" r="38" fill="#f7b8c8" opacity="0.5"/>
            <circle cx="830" cy="470" r="42" fill="#f7b8c8" opacity="0.5"/>
          </svg>`;
      }
      if (decor === 'school_yard') {
        return `
          <svg viewBox="0 0 960 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="600" fill="#f3ebd8"/>
            <rect width="960" height="120" fill="#bde4fa"/>
            <rect x="240" y="20" width="480" height="130" rx="10" fill="#fff8ef" stroke="#dfcbb8" stroke-width="3"/>
            <rect x="430" y="95" width="100" height="65" rx="6" fill="#9d7b66"/>
            <rect x="280" y="45" width="60" height="36" rx="4" fill="#b7dff7"/>
            <rect x="620" y="45" width="60" height="36" rx="4" fill="#b7dff7"/>
            <circle cx="125" cy="235" r="64" fill="#98cf8c"/>
            <circle cx="835" cy="235" r="64" fill="#98cf8c"/>
            <ellipse cx="480" cy="390" rx="220" ry="125" fill="#e8dcc8" stroke="#d5c5ad" stroke-width="3"/>
          </svg>`;
      }
      if (decor === 'classroom') {
        return `
          <svg viewBox="0 0 960 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="600" fill="#f6e6cf"/>
            <rect width="960" height="130" fill="#fff7ec"/>
            <!-- Bảng xanh -->
            <rect x="270" y="24" width="420" height="86" rx="8" fill="#3f6f58" stroke="#b98a64" stroke-width="8"/>
            <text x="480" y="72" text-anchor="middle" font-size="16" fill="#eef9f1">CHÀO MỪNG NĂM HỌC MỚI ✦</text>
            <!-- Cửa sổ nắng -->
            <rect x="45" y="22" width="140" height="84" rx="6" fill="#cbeafd" stroke="#d8b99c" stroke-width="4"/>
            <rect x="775" y="22" width="140" height="84" rx="6" fill="#cbeafd" stroke="#d8b99c" stroke-width="4"/>
            <!-- Bàn học -->
            <rect x="250" y="205" width="140" height="64" rx="10" fill="#d49e6a" stroke="#9e6d43" stroke-width="3"/>
            <rect x="520" y="205" width="140" height="64" rx="10" fill="#d49e6a" stroke="#9e6d43" stroke-width="3"/>
            <rect x="250" y="335" width="140" height="64" rx="10" fill="#d49e6a" stroke="#9e6d43" stroke-width="3"/>
            <rect x="520" y="335" width="140" height="64" rx="10" fill="#d49e6a" stroke="#9e6d43" stroke-width="3"/>
          </svg>`;
      }
      if (decor === 'food_street') {
        return `
          <svg viewBox="0 0 960 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="600" fill="#f5eadc"/>
            <rect width="960" height="96" fill="#c7e8fb"/>
            <path d="M0 295 L960 295" stroke="#e4d2bc" stroke-width="76"/>
            <!-- Các quầy hàng -->
            <rect x="145" y="170" width="100" height="56" rx="10" fill="#f7b8c8" stroke="#c96b85" stroke-width="3"/>
            <rect x="365" y="160" width="100" height="56" rx="10" fill="#f5a97f" stroke="#c7754e" stroke-width="3"/>
            <rect x="200" y="365" width="100" height="56" rx="10" fill="#d8c7f0" stroke="#8a74b0" stroke-width="3"/>
            <rect x="515" y="370" width="100" height="56" rx="10" fill="#a8d8f0" stroke="#5b97ba" stroke-width="3"/>
            <!-- Cây bàng và quầy ẩn -->
            <circle cx="855" cy="115" r="72" fill="#91ca86"/>
            <rect x="740" y="120" width="110" height="56" rx="10" fill="#ffe3b3" stroke="#d4984a" stroke-width="3"/>
          </svg>`;
      }
      if (decor === 'hallway') {
        return `
          <svg viewBox="0 0 960 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="600" fill="#f4e0cb"/>
            <rect width="960" height="170" fill="#fde5cc"/>
            <rect x="120" y="34" width="160" height="96" rx="6" fill="#f7ba8d" stroke="#c9956b" stroke-width="4"/>
            <rect x="400" y="34" width="160" height="96" rx="6" fill="#f7ba8d" stroke="#c9956b" stroke-width="4"/>
            <rect x="735" y="55" width="90" height="115" rx="6" fill="#9c7256"/>
            <rect y="470" width="960" height="130" fill="#dfc4a8"/>
          </svg>`;
      }
      if (decor === 'park' || decor === 'spring_street') {
        const isSpring = decor === 'spring_street';
        return `
          <svg viewBox="0 0 960 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="600" fill="${isSpring ? '#2f334f' : '#263449'}"/>
            <rect width="960" height="125" fill="${isSpring ? '#1f2340' : '#182238'}"/>
            <path d="M0 315 Q480 265 960 315 L960 405 Q480 355 0 405 Z" fill="${isSpring ? '#484963' : '#3a4659'}"/>
            <circle cx="155" cy="200" r="65" fill="${isSpring ? '#f4a8be' : '#4a7a62'}"/>
            <circle cx="815" cy="200" r="65" fill="${isSpring ? '#f4a8be' : '#4a7a62'}"/>
            <!-- Ghế đá & Đèn đường -->
            <rect x="465" y="275" width="110" height="28" rx="6" fill="#d9d5de"/>
            <circle cx="310" cy="145" r="22" fill="#ffe19c" opacity="0.75"/>
            <circle cx="670" cy="145" r="22" fill="#ffe19c" opacity="0.75"/>
          </svg>`;
      }
      if (decor === 'shop') {
        return `
          <svg viewBox="0 0 960 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="600" fill="#fdf2f6"/>
            <rect width="960" height="120" fill="#f9d8e4"/>
            <text x="480" y="68" text-anchor="middle" font-size="22" font-weight="700" fill="#a84c6b">BOUTIQUE PASTEL ✦</text>
            <rect x="150" y="195" width="130" height="75" rx="12" fill="#fff" stroke="#f2afc3" stroke-width="3"/>
            <rect x="415" y="195" width="130" height="75" rx="12" fill="#fff" stroke="#f2afc3" stroke-width="3"/>
            <rect x="680" y="195" width="130" height="75" rx="12" fill="#fff" stroke="#f2afc3" stroke-width="3"/>
            <rect x="180" y="365" width="130" height="70" rx="12" fill="#fff" stroke="#b6d9f0" stroke-width="3"/>
          </svg>`;
      }
      if (decor === 'canteen') {
        return `
          <svg viewBox="0 0 960 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="960" height="600" fill="#e5ebf2"/>
            <rect width="960" height="125" fill="#cbd7e6"/>
            <rect x="240" y="220" width="150" height="70" rx="12" fill="#fff" stroke="#b5c4d8" stroke-width="3"/>
            <rect x="560" y="220" width="150" height="70" rx="12" fill="#fff" stroke="#b5c4d8" stroke-width="3"/>
          </svg>`;
      }
      // bedroom
      return `
        <svg viewBox="0 0 960 600" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="960" height="600" fill="#232b42"/>
          <rect width="960" height="140" fill="#1b2135"/>
          <rect x="380" y="24" width="200" height="92" rx="8" fill="#32466b" stroke="#62779e" stroke-width="4"/>
          <rect x="110" y="150" width="210" height="120" rx="14" fill="#3c4768" stroke="#5b6a91" stroke-width="3"/>
          <rect x="680" y="150" width="180" height="90" rx="10" fill="#4f5672" stroke="#7681a3" stroke-width="3"/>
          <rect x="745" y="175" width="38" height="26" rx="4" fill="#9fd2ff" opacity="0.8"/>
        </svg>`;
    },

    // 4. Biểu tượng trò chơi Ghép Ký Ức (Chương 3) - Đủ 9 biểu tượng theo yêu cầu
    getMemoryCardIconSVG(symbolId) {
      switch (symbolId) {
        case 'heart':
          return `<svg width="40" height="40" viewBox="0 0 64 64"><path d="M32 54S10 39 10 23a12 12 0 0 1 22-6.8A12 12 0 0 1 54 23c0 16-22 31-22 31z" fill="#e86a88"/></svg>`;
        case 'smile':
          return `<svg width="40" height="40" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#ffd97d"/><circle cx="24" cy="27" r="3" fill="#4d3b2c"/><circle cx="40" cy="27" r="3" fill="#4d3b2c"/><path d="M22 38q10 9 20 0" fill="none" stroke="#4d3b2c" stroke-width="3.2" stroke-linecap="round"/></svg>`;
        case 'haha':
          return `<svg width="40" height="40" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#ffcf5c"/><path d="M20 26l6 4-6 4M44 26l-6 4 6 4" fill="none" stroke="#4d3b2c" stroke-width="3" stroke-linecap="round"/><path d="M20 38h24a12 12 0 0 1-24 0z" fill="#e65f75"/></svg>`;
        case 'sad':
          return `<svg width="40" height="40" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#a8c6e8"/><circle cx="24" cy="28" r="3" fill="#2d3b52"/><circle cx="40" cy="28" r="3" fill="#2d3b52"/><path d="M22 44q10-8 20 0" fill="none" stroke="#2d3b52" stroke-width="3" stroke-linecap="round"/><circle cx="43" cy="35" r="3" fill="#63aef2"/></svg>`;
        case 'happy':
          return `<svg width="40" height="40" viewBox="0 0 64 64"><circle cx="32" cy="32" r="24" fill="#ffb8cc"/><path d="M19 27q5-5 10 0M35 27q5-5 10 0" fill="none" stroke="#4d2b3b" stroke-width="3" stroke-linecap="round"/><path d="M21 37q11 11 22 0" fill="none" stroke="#4d2b3b" stroke-width="3.2" stroke-linecap="round"/><circle cx="18" cy="34" r="3" fill="#ff7aa2"/><circle cx="46" cy="34" r="3" fill="#ff7aa2"/></svg>`;
        case 'star':
          return `<svg width="40" height="40" viewBox="0 0 64 64"><polygon points="32,8 39,23 56,25 43,37 46,54 32,46 18,54 21,37 8,25 25,23" fill="#ffd25a" stroke="#e5a823" stroke-width="2"/></svg>`;
        case 'flag_it':
          return `<svg width="44" height="32" viewBox="0 0 60 40"><rect width="20" height="40" x="0" fill="#1f9d55"/><rect width="20" height="40" x="20" fill="#ffffff"/><rect width="20" height="40" x="40" fill="#e3342f"/><rect width="60" height="40" fill="none" stroke="#cfd6e2" stroke-width="2"/></svg>`;
        case 'flag_vn':
          return `<svg width="44" height="32" viewBox="0 0 60 40"><rect width="60" height="40" fill="#da251d"/><polygon points="30,9 33,18 43,18 35,24 38,33 30,27 22,33 25,24 17,18 27,18" fill="#ffff00"/></svg>`;
        case 'special_pink_heart':
          return `<svg width="52" height="52" viewBox="0 0 64 64"><defs><radialGradient id="sph"><stop offset="0%" stop-color="#ffd4e4"/><stop offset="100%" stop-color="#ff5c93"/></radialGradient></defs><path d="M32 56S8 40 8 22a13 13 0 0 1 24-7.2A13 13 0 0 1 56 22c0 18-24 34-24 34z" fill="url(#sph)" stroke="#fff" stroke-width="2"/></svg>`;
        default:
          return '✦';
      }
    },

    // 5. Minh họa CG & Ảnh Kỷ Niệm (tự động phản ánh giới tính người chơi/người thương)
    getSceneIllustrationSVG(artType, state) {
      const ctx = global.StoryLoveData.getGenderContext(state);
      const pColor = ctx.pGender === 'male' ? '#4a5a7a' : '#f7b8c8';
      const lColor = ctx.lGender === 'female'
        ? (state && state.flags && state.flags.loverOutfit === 'gifted' ? '#f7b8c8' : '#738db8')
        : (state && state.flags && state.flags.loverOutfit === 'gifted' ? '#95cbf5' : '#4a5a7a');

      const skyBg = {
        classroom_first: ['#cdeafd', '#fff6ec'],
        study_sunset: ['#f59e72', '#fbd3b6'],
        park_walk: ['#2c3e5e', '#4c6582'],
        fireworks_couple: ['#141a33', '#2d244d'],
        gift_handhold: ['#fde5ee', '#eef8fd'],
        reconcile_kiss: ['#f8cfd9', '#e2d7f4'],
        pink_heart_hope: ['#1e2540', '#382a4a'],
        spring_reunion: ['#252847', '#483b5c'],
        ending_happy: ['#181c3a', '#35264f'],
        ending_bittersweet: ['#1f263d', '#333d57']
      }[artType] || ['#fde8ef', '#eef7fd'];

      const hasFireworks = artType === 'fireworks_couple' || artType === 'ending_happy';
      const isKiss = artType === 'reconcile_kiss' || artType === 'ending_happy';
      const isSeparate = artType === 'ending_bittersweet';

      const fireworksSvg = hasFireworks ? `
        <g opacity="0.9">
          <circle cx="110" cy="70" r="32" fill="none" stroke="#ffd27d" stroke-width="2.5" stroke-dasharray="4 7"/>
          <circle cx="110" cy="70" r="14" fill="none" stroke="#ff9ebb" stroke-width="2" stroke-dasharray="2 5"/>
          <circle cx="380" cy="58" r="38" fill="none" stroke="#9ee3ff" stroke-width="2.5" stroke-dasharray="4 7"/>
          <circle cx="380" cy="58" r="16" fill="none" stroke="#ffe7a3" stroke-width="2" stroke-dasharray="2 5"/>
          <circle cx="245" cy="48" r="24" fill="none" stroke="#ffb3c9" stroke-width="2" stroke-dasharray="3 6"/>
        </g>` : '';

      const heartSvg = (artType === 'gift_handhold' || artType === 'reconcile_kiss' || artType === 'pink_heart_hope' || artType === 'ending_happy')
        ? `<path d="M250 112c0 0-16-11-16-22a8.5 8.5 0 0 1 16-4.5A8.5 8.5 0 0 1 266 90c0 11-16 22-16 22z" fill="#ff7fa4" opacity="0.92"/>`
        : '';

      const xLeft = isSeparate ? 155 : (isKiss ? 226 : 210);
      const xRight = isSeparate ? 345 : (isKiss ? 274 : 290);

      return `
        <svg viewBox="0 0 500 280" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="cgGrad_${artType}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${skyBg[0]}"/>
              <stop offset="100%" stop-color="${skyBg[1]}"/>
            </linearGradient>
          </defs>
          <rect width="500" height="280" fill="url(#cgGrad_${artType})"/>
          ${fireworksSvg}
          <path d="M0 215 Q250 198 500 215 L500 280 L0 280 Z" fill="rgba(22, 18, 30, 0.25)"/>
          ${heartSvg}
          <!-- Nhân vật trái -->
          <g transform="translate(${xLeft}, 145)">
            <circle cx="0" cy="0" r="21" fill="#ffe6db"/>
            <path d="M-21 0 Q-18 -24 0 -24 Q18 -24 21 0 Z" fill="${ctx.pGender === 'female' ? '#4b3648' : '#2d3448'}"/>
            <path d="M-20 24 L20 24 L26 88 L-26 88 Z" fill="${pColor}"/>
          </g>
          <!-- Nhân vật phải -->
          <g transform="translate(${xRight}, 148)">
            <circle cx="0" cy="0" r="20" fill="#ffe6db"/>
            <path d="M-20 0 Q-18 -23 0 -23 Q18 -23 20 0 Z" fill="${ctx.lGender === 'female' ? '#4b3648' : '#2d3448'}"/>
            <path d="M-19 23 L19 23 L25 85 L-25 85 Z" fill="${lColor}"/>
          </g>
        </svg>
      `;
    }
  };

  global.StoryLoveArt = SvgArt;
})(window);
