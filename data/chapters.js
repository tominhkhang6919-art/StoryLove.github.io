/* ==========================================================================
   STORY LOVE — Chapter Definitions, Maps, Collisions & Interactive Hotspots
   ========================================================================== */

(function (global) {
  'use strict';

  const Data = global.StoryLoveData || {};

  Data.CHAPTERS = {
    1: {
      id: 1,
      badge: 'CHƯƠNG 1',
      title: 'LÀM QUEN',
      subtitle: 'Ngày đầu năm học mới',
      memories: ['ch1_first_sight', 'ch1_fireworks']
    },
    2: {
      id: 2,
      badge: 'CHƯƠNG 2',
      title: 'TÌM HIỂU',
      subtitle: 'Những rung động của tình yêu',
      memories: ['ch2_gift', 'ch2_reconcile']
    },
    3: {
      id: 3,
      badge: 'CHƯƠNG 3',
      title: 'RẠN NỨT',
      subtitle: 'Những vết nứt trong tình cảm',
      memories: ['ch3_memory_puzzle']
    },
    4: {
      id: 4,
      badge: 'CHƯƠNG 4',
      title: 'KẾT CỤC',
      subtitle: 'Con phố mùa xuân và những lời nói',
      memories: ['ch4_ending']
    }
  };

  // Danh sách toàn bộ kỷ niệm có thể mở khóa trong Nhật ký / Bộ sưu tập
  Data.MEMORY_DEFINITIONS = [
    {
      id: 'ch1_first_sight',
      chapter: 1,
      title: 'Ánh nhìn ngày nhận lớp',
      desc: 'Khoảnh khắc vô tình bắt gặp một hình bóng, một nụ cười và ánh mắt vô tình chạm nhau với người ấy làm con tim tôi bồi hồi khó tả.',
      artType: 'classroom_first'
    },
    {
      id: 'ch1_study_sunset',
      chapter: 1,
      title: 'Buổi chiều ở lại học bài',
      desc: 'Ánh nắng ban chiều xuyên qua khung cửa sổ, nơi hai đứa chia sẻ với nhau những ước mơ, hoài bão của tuổi trẻ.',
      artType: 'study_sunset'
    },
    {
      id: 'ch1_park_walk',
      chapter: 1,
      title: 'Lối đi ở công viên',
      desc: 'Dạo bước dưới hàng cây công viên sau kỳ thi đầy mệt mỏi, với khoảng không gian yên tĩnh đến lạ.',
      artType: 'park_walk'
    },
    {
      id: 'ch1_fireworks',
      chapter: 1,
      title: 'Đêm pháo hoa khởi đầu',
      desc: 'Cùng nhau đứng dưới bầu trời đêm rực sáng pháo hoa ở công viên — một ký ức không thể nào quên (Tôi sẽ nhớ mãi....).',
      artType: 'fireworks_couple'
    },
    {
      id: 'ch2_gift',
      chapter: 2,
      title: 'Món quà từ trái tim',
      desc: 'Khoảnh khắc người ấy mỉm cười rạng rỡ trong bộ trang phục bạn chọn, và cái nắm tay ấm áp đầu tiên trong đời.',
      artType: 'gift_handhold'
    },
    {
      id: 'ch2_reconcile',
      chapter: 2,
      title: 'Sau cơn mưa tháng Ba',
      desc: 'Khi cả hai cùng nói lời xin lỗi và cho nhau sự thấu hiểu, cái nắm tay và nụ hôn khẽ khiến thế giới bên trong hai đứa dịu lại.',
      artType: 'reconcile_kiss'
    },
    {
      id: 'ch3_memory_puzzle',
      chapter: 3,
      title: 'Ánh sáng mới trong màn đêm',
      desc: 'Khi mọi mảnh ký ức được ghép lại trọn vẹn, một trái tim màu hồng - một tình yêu nồng cháy mãnh liệt lóe sáng mang theo những hy vọng về một khởi đầu mới.',
      artType: 'pink_heart_hope'
    },
    {
      id: 'ch4_ending',
      chapter: 4,
      title: 'Con phố mùa xuân',
      desc: 'Cuộc tái ngộ tại nơi câu chuyện từng rực rỡ nhất của tuổi thanh xuân, và quyết định cho tương lai của cả hai.',
      artType: 'spring_reunion'
    }
  ];

  // Các bản đồ tương tác (kích thước logic 960 x 600)
  Data.MAPS = {
    school_gate: {
      id: 'school_gate',
      name: 'Cổng trường',
      theme: 'theme-ch1-morning',
      weather: 'petals',
      spawn: { x: 160, y: 420 },
      walls: [
        { x: 0, y: 0, w: 960, h: 120 },
        { x: 40, y: 120, w: 150, h: 110 },
        { x: 770, y: 120, w: 150, h: 110 },
        { x: 380, y: 120, w: 200, h: 52 }
      ],
      decor: 'school_gate',
      hotspots: [
        {
          id: 'to_school_yard',
          x: 480,
          y: 195,
          radius: 62,
          icon: '🚪',
          label: 'Bước vào sân trường',
          action: 'event',
          eventId: 'ch1_enter_yard'
        }
      ]
    },

    school_yard: {
      id: 'school_yard',
      name: 'Sân trường',
      theme: 'theme-ch1-morning',
      weather: 'leaves',
      spawn: { x: 480, y: 490 },
      walls: [
        { x: 0, y: 0, w: 960, h: 115 },
        { x: 70, y: 180, w: 110, h: 110 },
        { x: 780, y: 180, w: 110, h: 110 },
        { x: 350, y: 115, w: 260, h: 65 }
      ],
      decor: 'school_yard',
      npcs: [
        {
          id: 'lover_yard',
          role: 'lover',
          x: 615,
          y: 255,
          facing: 'left'
        }
      ],
      hotspots: [
        {
          id: 'spot_lover_yard',
          x: 615,
          y: 265,
          radius: 78,
          icon: '✨',
          label: 'Nhìn về phía người ấy',
          action: 'event',
          eventId: 'ch1_yard_glimpse'
        },
        {
          id: 'to_classroom_1',
          x: 480,
          y: 195,
          radius: 65,
          icon: '🏫',
          label: 'Vào lớp học nhận chỗ',
          requiresFlag: 'ch1YardSeen',
          lockedHint: 'Hãy nhìn quanh sân trường một chút trước khi vào lớp.',
          action: 'event',
          eventId: 'ch1_enter_classroom'
        }
      ]
    },

    classroom_ch1: {
      id: 'classroom_ch1',
      name: 'Lớp học',
      theme: 'theme-ch1-morning',
      weather: 'sunbeams',
      spawn: { x: 165, y: 470 },
      walls: [
        { x: 0, y: 0, w: 960, h: 130 },
        { x: 250, y: 205, w: 140, h: 64 },
        { x: 520, y: 205, w: 140, h: 64 },
        { x: 250, y: 335, w: 140, h: 64 },
        { x: 520, y: 335, w: 140, h: 64 }
      ],
      decor: 'classroom',
      npcs: [
        {
          id: 'lover_seat',
          role: 'lover',
          x: 590,
          y: 230,
          facing: 'down'
        }
      ],
      hotspots: [
        {
          id: 'seat_below_lover',
          x: 590,
          y: 425,
          radius: 75,
          icon: '🪑',
          label: 'Ngồi vào bàn phía dưới người ấy',
          action: 'event',
          eventId: 'ch1_class_talk'
        }
      ]
    },

    food_street: {
      id: 'food_street',
      name: 'Khu ẩm thực cổng trường',
      theme: 'theme-ch1-morning',
      weather: 'leaves',
      spawn: { x: 140, y: 340 },
      walls: [
        { x: 0, y: 0, w: 960, h: 95 },
        { x: 145, y: 170, w: 100, h: 56 },
        { x: 365, y: 160, w: 100, h: 56 },
        { x: 200, y: 365, w: 100, h: 56 },
        { x: 515, y: 370, w: 100, h: 56 },
        { x: 740, y: 120, w: 110, h: 56 }
      ],
      decor: 'food_street',
      hotspots: [] // Tự động nạp từ Data.FOOD_STALLS trong missions.js
    },

    hallway_ch1: {
      id: 'hallway_ch1',
      name: 'Hành lang lớp học',
      theme: 'theme-ch1-afternoon',
      weather: 'sunbeams',
      spawn: { x: 170, y: 360 },
      companionFollow: true,
      walls: [
        { x: 0, y: 0, w: 960, h: 170 },
        { x: 0, y: 470, w: 960, h: 130 }
      ],
      decor: 'hallway',
      hotspots: [
        {
          id: 'hallway_study_door',
          x: 780,
          y: 255,
          radius: 74,
          icon: '📚',
          label: 'Cùng vào lớp học ôn bài',
          action: 'event',
          eventId: 'ch1_study_after_school'
        }
      ]
    },

    park_ch1: {
      id: 'park_ch1',
      name: 'Công viên',
      theme: 'theme-ch1-night',
      weather: 'fireworks',
      spawn: { x: 160, y: 420 },
      companionFollow: true,
      walls: [
        { x: 0, y: 0, w: 960, h: 115 },
        { x: 110, y: 160, w: 90, h: 90 },
        { x: 770, y: 160, w: 90, h: 90 }
      ],
      decor: 'park',
      hotspots: [
        {
          id: 'park_bench_spot',
          x: 520,
          y: 310,
          radius: 78,
          icon: '🎆',
          label: 'Ngồi xuống ghế đá ngắm trời đêm',
          action: 'event',
          eventId: 'ch1_park_ending'
        }
      ]
    },

    classroom_ch2: {
      id: 'classroom_ch2',
      name: 'Lớp học (Học kỳ mới)',
      theme: 'theme-ch2-warm',
      weather: 'petals',
      spawn: { x: 295, y: 315 },
      walls: [
        { x: 0, y: 0, w: 960, h: 130 },
        { x: 250, y: 205, w: 140, h: 64 },
        { x: 520, y: 205, w: 140, h: 64 }
      ],
      decor: 'classroom',
      npcs: [
        {
          id: 'lover_parallel',
          role: 'lover',
          x: 590,
          y: 300,
          facing: 'left'
        }
      ],
      hotspots: [
        {
          id: 'ch2_talk_lover',
          x: 520,
          y: 305,
          radius: 80,
          icon: '💬',
          label: 'Trò chuyện cùng người ấy',
          action: 'event',
          eventId: 'ch2_opening_talk'
        }
      ]
    },

    clothing_shop: {
      id: 'clothing_shop',
      name: 'Shop quần áo',
      theme: 'theme-ch2-warm',
      weather: 'sunbeams',
      spawn: { x: 480, y: 495 },
      walls: [
        { x: 0, y: 0, w: 960, h: 120 },
        { x: 150, y: 195, w: 130, h: 75 },
        { x: 415, y: 195, w: 130, h: 75 },
        { x: 680, y: 195, w: 130, h: 75 },
        { x: 180, y: 365, w: 130, h: 70 }
      ],
      decor: 'shop',
      hotspots: [] // Nạp động theo giới tính người thương trong missions.js
    },

    canteen_ch2: {
      id: 'canteen_ch2',
      name: 'Căn tin trường',
      theme: 'theme-ch2-cold',
      weather: 'leaves',
      spawn: { x: 210, y: 400 },
      walls: [
        { x: 0, y: 0, w: 960, h: 125 },
        { x: 240, y: 220, w: 150, h: 70 },
        { x: 560, y: 220, w: 150, h: 70 }
      ],
      decor: 'canteen',
      npcs: [
        {
          id: 'lover_canteen',
          role: 'lover',
          x: 640,
          y: 350,
          facing: 'left'
        }
      ],
      hotspots: [
        {
          id: 'ch2_conflict_spot',
          x: 590,
          y: 350,
          radius: 88,
          icon: '🌧',
          label: 'Gặp người ấy tại căn tin',
          action: 'event',
          eventId: 'ch2_march_conflict'
        }
      ]
    },

    bedroom_ch3: {
      id: 'bedroom_ch3',
      name: 'Không gian riêng',
      theme: 'theme-ch3-lonely',
      weather: 'rain',
      spawn: { x: 350, y: 380 },
      walls: [
        { x: 0, y: 0, w: 960, h: 140 },
        { x: 110, y: 150, w: 210, h: 120 },
        { x: 680, y: 150, w: 180, h: 90 }
      ],
      decor: 'bedroom',
      hotspots: [
        {
          id: 'ch3_phone_desk',
          x: 740,
          y: 280,
          radius: 85,
          icon: '📱',
          label: 'Kiểm tra điện thoại & tin nhắn',
          action: 'event',
          eventId: 'ch3_phone_sequence'
        }
      ]
    },

    spring_street: {
      id: 'spring_street',
      name: 'Con phố mùa xuân',
      theme: 'theme-ch4-spring',
      weather: 'petals',
      spawn: { x: 155, y: 390 },
      walls: [
        { x: 0, y: 0, w: 960, h: 130 },
        { x: 140, y: 150, w: 80, h: 80 },
        { x: 750, y: 150, w: 80, h: 80 }
      ],
      decor: 'spring_street',
      npcs: [
        {
          id: 'lover_reunion',
          role: 'lover',
          x: 645,
          y: 345,
          facing: 'left'
        }
      ],
      hotspots: [
        {
          id: 'ch4_reunion_spot',
          x: 610,
          y: 345,
          radius: 88,
          icon: '🌸',
          label: 'Tiến lại gần người ấy',
          action: 'event',
          eventId: 'ch4_reunion_dialogue'
        }
      ]
    }
  };

  global.StoryLoveData = Data;
})(window);
