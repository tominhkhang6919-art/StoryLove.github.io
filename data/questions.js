/* ==========================================================================
   STORY LOVE — Quizzes, Word Scramble, Memory Symbols & Dynamic Ch4 Builder
   ========================================================================== */

(function (global) {
  'use strict';

  const Data = global.StoryLoveData || {};

  // CHƯƠNG 1 - NHIỆM VỤ 2: Trắc nghiệm tiếng Anh trình độ A2 (5 câu, đúng >= 3/5 đạt)
  Data.CH1_ENGLISH_QUIZ = [
    {
      question: '1. Choose the correct sentence: "Yesterday, we _____ together in the classroom after school."',
      options: ['study', 'studied', 'studying', 'will study'],
      correctIndex: 1
    },
    {
      question: '2. What does the word "thoughtful" mean when describing a friend?',
      options: [
        'Luôn quan tâm và nghĩ cho người khác',
        'Rất vội vàng và hay quên',
        'Không thích nói chuyện với ai',
        'Luôn đến lớp muộn'
      ],
      correctIndex: 0
    },
    {
      question: '3. Complete the conversation: "Would you like to go to the park after the exam?" — "_____"',
      options: [
        'Yes, I went yesterday.',
        'I am reading a book.',
        'That sounds wonderful! I would love to.',
        'No, it is a pencil.'
      ],
      correctIndex: 2
    },
    {
      question: '4. Choose the correct preposition: "Our school festival is _____ the evening."',
      options: ['on', 'at', 'in', 'to'],
      correctIndex: 2
    },
    {
      question: '5. Which word is the opposite of "lonely"?',
      options: ['accompanied / together', 'quiet', 'sad', 'empty'],
      correctIndex: 0
    }
  ];

  // CHƯƠNG 2 - NHIỆM VỤ 2: Ghép các chữ cái thành từ có nghĩa về làm lành
  // (Đã bỏ dấu/giữ khoảng trắng rõ ràng hoặc hiển thị cụm từ tiếng Việt chuẩn để người chơi ghép)
  Data.CH2_WORD_SCRAMBLE = [
    {
      answer: 'XIN LỖI',
      hint: 'Lời đầu tiên cần dũng cảm nói ra khi mình đã vô tâm.'
    },
    {
      answer: 'YÊU THƯƠNG',
      hint: 'Tình cảm chân thành giúp hai người vượt qua giận hờn.'
    },
    {
      answer: 'THẤU HIỂU',
      hint: 'Đặt mình vào cảm xúc của đối phương để lắng nghe.'
    },
    {
      answer: 'QUAN TÂM',
      hint: 'Những hành động nhỏ bé mỗi ngày để người kia thấy được trân trọng.'
    },
    {
      answer: 'HÒA GIẢI',
      hint: 'Cùng nhau gác lại mâu thuẫn để bước tiếp bên nhau.'
    }
  ];

  // CHƯƠNG 3 - NHIỆM VỤ: GHÉP KÝ ỨC
  // Gồm 6 cặp biểu tượng thông thường + 1 cặp ĐẶC BIỆT (Cờ Ý + Cờ Việt Nam) -> mở ra Trái tim màu hồng đặc biệt!
  Data.CH3_MEMORY_CARDS = [
    { pairKey: 'heart', symbolId: 'heart', label: 'Trái tim' },
    { pairKey: 'heart', symbolId: 'heart', label: 'Trái tim' },
    { pairKey: 'smile', symbolId: 'smile', label: 'Mặt cười' },
    { pairKey: 'smile', symbolId: 'smile', label: 'Mặt cười' },
    { pairKey: 'haha', symbolId: 'haha', label: 'Haha' },
    { pairKey: 'haha', symbolId: 'haha', label: 'Haha' },
    { pairKey: 'sad', symbolId: 'sad', label: 'Buồn' },
    { pairKey: 'sad', symbolId: 'sad', label: 'Buồn' },
    { pairKey: 'happy', symbolId: 'happy', label: 'Hạnh phúc' },
    { pairKey: 'happy', symbolId: 'happy', label: 'Hạnh phúc' },
    { pairKey: 'star', symbolId: 'star', label: 'Ngôi sao' },
    { pairKey: 'star', symbolId: 'star', label: 'Ngôi sao' },
    // Cặp đặc biệt: Cờ Ý & Cờ Việt Nam
    { pairKey: 'destiny_flags', symbolId: 'flag_it', label: 'Cờ Ý', isSpecialFlag: true },
    { pairKey: 'destiny_flags', symbolId: 'flag_vn', label: 'Cờ Việt Nam', isSpecialFlag: true }
  ];

  // CHƯƠNG 4 - NHIỆM VỤ CUỐI: KÝ ỨC CỦA CHÚNG TA
  // Tạo động 5 câu hỏi dựa TRỰC TIẾP trên dữ liệu và nhánh sự kiện mà người chơi đã thực sự trải qua!
  Data.buildCh4Questions = function (state) {
    const flags = (state && state.flags) || {};
    const missions = (state && state.missions) || {};
    const ctx = Data.getGenderContext(state);
    const favFoodName = Data.FAVORITE_FOOD.name;
    const giftCatalog = Data.GIFT_CATALOG[ctx.lGender];
    const correctGift = giftCatalog.items.find((i) => i.isCorrect);

    const questions = [];

    // Câu 1: Vị trí hai người từng ngồi trong lớp ở Chương 1
    questions.push({
      question: `Trong ngày nhận lớp đầu tiên ở Chương 1, ${ctx.loverName} đã chủ động đổi chỗ để bạn được ngồi ở đâu?`,
      options: [
        `Ngồi ngay phía dưới bàn của ${ctx.loverName}`,
        'Ngồi ở bàn đầu góc trái cách xa nhau hoàn toàn',
        'Ngồi ở cuối lớp cạnh cửa sổ một mình',
        'Không cùng học chung một lớp'
      ],
      correctIndex: 0
    });

    // Câu 2: Món ăn yêu thích (dùng biến dữ liệu động + phản ánh đúng kết quả M1)
    if (missions.ch1_food === 'success') {
      questions.push({
        question: `Ở Chương 1, bạn đã tìm mua đúng món ăn yêu thích nào mang về khiến ${ctx.loverName} rất vui?`,
        options: [
          favFoodName,
          'Bánh tráng nướng giòn cay',
          'Cá viên chiên sốt me',
          'Chè khúc bạch hạnh nhân'
        ],
        correctIndex: 0
      });
    } else {
      questions.push({
        question: `Ở Chương 1, món ăn yêu thích của ${ctx.loverName} mà khi ấy bạn vẫn chưa tìm mua kịp cho ${ctx.l.pronoun3} là gì?`,
        options: [
          favFoodName,
          'Phở bò tái lăn',
          'Gà rán cay phô mai',
          'Kem dâu tây ốc quế'
        ],
        correctIndex: 0
      });
    }

    // Câu 3: Kỷ niệm công viên cuối Chương 1 (thay đổi theo ma trận kết quả 2x2!)
    if (missions.ch1_food === 'success' && missions.ch1_quiz === 'success') {
      questions.push({
        question: `Sau bài kiểm tra tiếng Anh ở cuối Chương 1, hai bạn đã cùng nhau làm gì tại công viên?`,
        options: [
          'Cùng ngồi dưới bầu trời đêm và ngắm pháo hoa rực rỡ',
          'Chỉ đứng trú mưa ở cổng trường rồi ra về',
          'Cả hai đều từ chối gặp nhau',
          'Đi xem phim ở rạp trung tâm thương mại'
        ],
        correctIndex: 0
      });
    } else if (missions.ch1_food === 'success' || missions.ch1_quiz === 'success') {
      questions.push({
        question: `Sau bài kiểm tra tiếng Anh ở cuối Chương 1, buổi hẹn ở công viên của hai bạn đã diễn ra thế nào?`,
        options: [
          'Hai bạn đã cùng đi dạo ở công viên, nhưng hôm ấy không có pháo hoa',
          'Hai bạn cùng ngắm màn pháo hoa lớn kéo dài suốt một giờ',
          `${ctx.loverName} không đến và chặn liên lạc ngay hôm đó`,
          'Hai bạn cùng nhau đi mua sắm ở shop quần áo'
        ],
        correctIndex: 0
      });
    } else {
      questions.push({
        question: `Sau bài kiểm tra tiếng Anh ở cuối Chương 1, điều gì đã xảy ra khi bạn ngỏ lời mời đi chơi?`,
        options: [
          `${ctx.loverName} đã từ chối lời mời đi chơi lúc ấy`,
          'Hai bạn cùng ngắm pháo hoa rực rỡ ở công viên',
          'Hai bạn chuyển sang ngồi cạnh nhau ngay lập tức',
          'Cả hai cùng đi ăn lẩu đến khuya'
        ],
        correctIndex: 0
      });
    }

    // Câu 4: Món quà Chương 2 (dựa trên sự kiện thực tế bạn đã chọn!)
    if (missions.ch2_gift === 'success') {
      questions.push({
        question: `Ở Chương 2, món quà nào bạn chọn đúng theo sở thích khiến ${ctx.loverName} mặc ngay trong lần gặp tiếp theo?`,
        options: [
          correctGift.name,
          'Một đôi giày chạy bộ màu đỏ',
          'Một chiếc đồng hồ báo thức',
          'Một quyển vở ghi chép cũ'
        ],
        correctIndex: 0
      });
    } else {
      const chosen = flags.ch2GiftName || 'một món đồ chưa đúng sở thích';
      questions.push({
        question: `Ở Chương 2 tại shop quần áo, khi mua quà bất ngờ cho ${ctx.loverName}, điều gì đã thực sự xảy ra?`,
        options: [
          `Bạn đã chọn "${chosen}" — ${ctx.loverName} lịch sự cảm ơn nhưng chưa thực sự ưng ý`,
          `${ctx.loverName} mặc ngay bộ đồ bạn tặng và hai người nắm tay suốt buổi`,
          'Bạn quên không ghé shop quần áo nào cả',
          'Shop hôm đó đóng cửa nên không mua được gì'
        ],
        correctIndex: 0
      });
    }

    // Câu 5: Biến cố làm lành Chương 2 hoặc ký ức Chương 3 (dựa trên nhánh thực tế)
    if (missions.ch2_reconcile === 'success') {
      questions.push({
        question: `Sau cuộc cãi vã tháng Ba ở Chương 2, hai bạn đã làm gì để vượt qua giận hờn lúc ấy?`,
        options: [
          'Cả hai cùng nói lời xin lỗi, thấu hiểu nhau hơn và có khoảnh khắc nắm tay, hôn nhẹ',
          'Im lặng hoàn toàn từ ngày hôm đó cho đến hết năm học',
          'Đổi trường học ngay ngày hôm sau',
          'Không hề có bất kỳ cuộc cãi vã nào xảy ra'
        ],
        correctIndex: 0
      });
    } else if (missions.ch3_memory === 'success') {
      questions.push({
        question: `Ở Chương 3, sau khi ghép trọn vẹn những mảnh ký ức cùng cặp cờ Ý - Việt Nam, điều gì đã mang lại tia hy vọng?`,
        options: [
          `Biểu tượng trái tim màu hồng đặc biệt xuất hiện và ${ctx.loverName} đã gỡ chặn cho bạn`,
          'Bạn lập tức xóa toàn bộ số liên lạc và chuyển đi xa',
          `${ctx.loverName} đăng thêm bài viết khoe chuyến du lịch mới`,
          'Cả hai quay lại ngay trong đêm hôm đó mà không cần nói chuyện'
        ],
        correctIndex: 0
      });
    } else {
      questions.push({
        question: `Ở Chương 3 khi vẫn chưa được gỡ chặn, bạn đã làm gì trong căn phòng riêng vào đêm mưa?`,
        options: [
          'Mở lại những dòng tin nhắn cũ, đọc từng lời từng nói và bật khóc vì nhớ',
          'Đi dự tiệc sinh nhật ồn ào suốt đêm',
          'Cùng nhau ngắm pháo hoa ở công viên lần hai',
          'Tổ chức một buổi họp lớp đông đủ'
        ],
        correctIndex: 0
      });
    }

    return questions;
  };

  global.StoryLoveData = Data;
})(window);
