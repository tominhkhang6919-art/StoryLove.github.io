/* ==========================================================================
   STORY LOVE — Editable Story Configuration & Character Data
   Bạn có thể dễ dàng thay đổi tên nhân vật, món ăn yêu thích, món quà,
   và cách xưng hô tại file này mà không cần sửa logic game.
   ========================================================================== */

(function (global) {
  'use strict';

  const Data = global.StoryLoveData || {};

  // Tên người thương mặc định (người chơi vẫn có thể sửa lúc bắt đầu)
  Data.DEFAULT_LOVERS = {
    female: 'Minh Anh',
    male: 'Gia Bảo'
  };

  // Biến dữ liệu riêng cho MÓN ĂN YÊU THÍCH ở Chương 1 (dễ dàng thay đổi tại đây)
  // Toàn bộ lời thoại, quầy hàng, nhiệm vụ và câu hỏi Chương 4 đều tự động đọc từ biến này.
  Data.FAVORITE_FOOD = {
    id: 'fav_food',
    name: 'Bánh mật ong hoa anh đào',
    stallName: 'Quầy cô Tư (Cuối ngõ cây bàng)',
    shortClue: 'vị ngọt dịu của mật ong, vỏ mềm thơm nhẹ',
    vendorHint: 'Món đó dạo này hiếm lắm, chỉ có quầy nhỏ khuất sau gốc bàng phía đông bắc mới làm đúng vị thôi!'
  };

  // Danh sách các món ăn khác tại khu ẩm thực gần cổng trường (dễ chỉnh sửa)
  Data.FOOD_STALLS = [
    {
      id: 'stall_1',
      name: 'Quầy Trà Sữa Mùa Hạ',
      x: 190,
      y: 235,
      foodId: 'bubble_tea',
      foodName: 'Trà sữa trân châu đường đen',
      desc: 'Ly trà sữa mát lạnh béo ngậy, rất hợp ngày nắng.',
      vendorLine: 'Ở đây cô bán trà sữa ngon nhất cổng trường nè con! Còn món {favoriteFood} hả? Hình như không phải ở đây đâu, thử hỏi thêm mấy quầy phía trong xem.'
    },
    {
      id: 'stall_2',
      name: 'Xe Bánh Tráng Nướng',
      x: 410,
      y: 225,
      foodId: 'rice_paper',
      foodName: 'Bánh tráng nướng giòn cay',
      desc: 'Thơm mùi hành phi và bơ, vị hơi cay nhẹ.',
      vendorLine: 'Bánh tráng giòn rụm đây! Mà con tìm {favoriteFood} à? Nghe bác bán hàng góc bên kia nói hôm nay có một quầy khuất phía trên bên phải mới bán đấy.'
    },
    {
      id: 'stall_3',
      name: 'Quầy Xiên Bẩn Tuổi Thơ',
      x: 245,
      y: 430,
      foodId: 'skewers',
      foodName: 'Cá viên chiên sốt me',
      desc: 'Đồ chiên nóng hổi chấm tương ớt.',
      vendorLine: 'Học sinh thích ăn vặt lắm! Tiếc là chú không bán {favoriteFood}, con đi lên góc trên bên phải gần tán cây xem sao nhé.'
    },
    {
      id: 'stall_4',
      name: 'Tiệm Chè Dừa Dầm',
      x: 560,
      y: 435,
      foodId: 'sweet_soup',
      foodName: 'Chè khúc bạch hạnh nhân',
      desc: 'Chè thanh mát ngọt dịu.',
      vendorLine: 'Chè ngon đây con ơi! Nếu tìm {favoriteFood} thì đi thẳng lên góc cuối bên phải, quầy nhỏ màu kem nhé.'
    },
    {
      id: 'stall_fav',
      name: 'Quầy Nhỏ Dưới Tán Bàng',
      x: 790,
      y: 185,
      isTarget: true,
      foodId: 'fav_food',
      foodName: null, // Tự động lấy từ Data.FAVORITE_FOOD.name
      desc: 'Một hộp bánh thơm dịu được gói giấy thủ công cẩn thận.',
      vendorLine: 'A, con tìm đúng chỗ rồi! Đây là phần {favoriteFood} cuối cùng cô giữ lại đó.'
    }
  ];

  // Dữ liệu quà tặng Chương 2 theo giới tính người thương
  Data.GIFT_CATALOG = {
    female: {
      correctId: 'gift_dress',
      clueKeyword: 'váy hoặc đầm',
      items: [
        {
          id: 'gift_dress',
          name: 'Váy đầm pastel dáng xòe nhẹ',
          tag: 'Váy / Đầm',
          desc: 'Chiếc váy màu hồng phấn nhẹ nhàng, đường may tinh tế, đúng gu dịu dàng.',
          isCorrect: true
        },
        {
          id: 'gift_hoodie',
          name: 'Áo hoodie nỉ đen oversize',
          tag: 'Áo khoác',
          desc: 'Chiếc áo rộng rãi cá tính, hợp phong cách năng động đường phố.',
          isCorrect: false
        },
        {
          id: 'gift_cap',
          name: 'Mũ lưỡi trai thể thao xanh đậm',
          tag: 'Phụ kiện',
          desc: 'Mũ thể thao gọn nhẹ, thường dùng khi đi dã ngoại.',
          isCorrect: false
        },
        {
          id: 'gift_bag',
          name: 'Balo vải canvas tối màu',
          tag: 'Túi xách',
          desc: 'Balo đựng sách vở tiện dụng hằng ngày.',
          isCorrect: false
        }
      ]
    },
    male: {
      correctId: 'gift_shirt',
      clueKeyword: 'áo sơ mi hoặc áo len nhẹ',
      items: [
        {
          id: 'gift_shirt',
          name: 'Áo sơ mi xanh nhạt thanh lịch',
          tag: 'Áo sơ mi',
          desc: 'Chiếc áo sơ mi vải mềm màu xanh trời dịu mắt, gọn gàng và ấm áp.',
          isCorrect: true
        },
        {
          id: 'gift_cap_m',
          name: 'Mũ lưỡi trai thể thao đen',
          tag: 'Phụ kiện',
          desc: 'Mũ thể thao cá tính năng động.',
          isCorrect: false
        },
        {
          id: 'gift_shorts',
          name: 'Quần short thể thao xám',
          tag: 'Đồ tập',
          desc: 'Trang phục mặc khi chạy bộ hoặc đá bóng.',
          isCorrect: false
        },
        {
          id: 'gift_belt',
          name: 'Thắt lưng da bản lớn',
          tag: 'Phụ kiện',
          desc: 'Phụ kiện da kiểu cổ điển hơi cứng nhắc.',
          isCorrect: false
        }
      ]
    }
  };

  // Trợ giúp đại từ xưng hô & ngữ cảnh theo giới tính đã chọn
  Data.getGenderContext = function (state) {
    const pGender = (state && state.player && state.player.gender) === 'female' ? 'female' : 'male';
    const lGender = pGender === 'male' ? 'female' : 'male';

    const playerName = (state && state.player && state.player.name) ? state.player.name : 'Bạn';
    const loverName = (state && state.lover && state.lover.name)
      ? state.lover.name
      : Data.DEFAULT_LOVERS[lGender];

    const playerMeta = pGender === 'male'
      ? {
          gender: 'male',
          pronoun3: 'cậu ấy',
          noun: 'bạn nam',
          person: 'chàng trai',
          selfWarm: 'anh',
          otherClassmates: 'bạn nữ khác'
        }
      : {
          gender: 'female',
          pronoun3: 'cô ấy',
          noun: 'bạn nữ',
          person: 'cô gái',
          selfWarm: 'em',
          otherClassmates: 'bạn nam khác'
        };

    const loverMeta = lGender === 'female'
      ? {
          gender: 'female',
          pronoun3: 'cô ấy',
          noun: 'bạn nữ',
          person: 'cô gái',
          partnerWord: 'bạn gái',
          warmCall: 'em',
          outfitClue: 'váy hoặc đầm',
          outfitClueDetail: 'váy hay đầm nhẹ nhàng màu pastel'
        }
      : {
          gender: 'male',
          pronoun3: 'anh ấy',
          noun: 'bạn nam',
          person: 'chàng trai',
          partnerWord: 'bạn trai',
          warmCall: 'anh',
          outfitClue: 'áo sơ mi hoặc áo len nhẹ',
          outfitClueDetail: 'áo sơ mi màu xanh trời nhẹ nhàng'
        };

    return {
      playerName,
      loverName,
      pGender,
      lGender,
      p: playerMeta,
      l: loverMeta
    };
  };

  // Thay thế biến động trong mọi câu thoại và mô tả
  Data.formatText = function (text, state) {
    if (!text) return '';
    const ctx = Data.getGenderContext(state);
    const giftCatalog = Data.GIFT_CATALOG[ctx.lGender];
    const correctGift = giftCatalog.items.find((i) => i.isCorrect);
    const chosenGiftName = (state && state.flags && state.flags.ch2GiftName) || (correctGift ? correctGift.name : '');

    return String(text)
      .replace(/\{player\}/g, ctx.playerName)
      .replace(/\{lover\}/g, ctx.loverName)
      .replace(/\{lPronoun3\}/g, ctx.l.pronoun3)
      .replace(/\{lNoun\}/g, ctx.l.noun)
      .replace(/\{lPerson\}/g, ctx.l.person)
      .replace(/\{lPartner\}/g, ctx.l.partnerWord)
      .replace(/\{pPronoun3\}/g, ctx.p.pronoun3)
      .replace(/\{pNoun\}/g, ctx.p.noun)
      .replace(/\{pPerson\}/g, ctx.p.person)
      .replace(/\{otherClassmates\}/g, ctx.p.otherClassmates)
      .replace(/\{outfitClue\}/g, ctx.l.outfitClue)
      .replace(/\{outfitClueDetail\}/g, ctx.l.outfitClueDetail)
      .replace(/\{favoriteFood\}/g, Data.FAVORITE_FOOD.name)
      .replace(/\{foodHint\}/g, Data.FAVORITE_FOOD.shortClue)
      .replace(/\{chosenGift\}/g, chosenGiftName)
      .replace(/\{correctGift\}/g, correctGift ? correctGift.name : '');
  };

  global.StoryLoveData = Data;
})(window);
