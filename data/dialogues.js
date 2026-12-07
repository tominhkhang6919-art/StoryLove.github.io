/* ==========================================================================
   STORY LOVE — Emotionally Rich Dialogues & Branching Script Data
   Toàn bộ lời thoại sử dụng biến động ({player}, {lover}, {favoriteFood}, v.v.)
   để luôn khớp giới tính đã chọn và dữ liệu có thể chỉnh sửa dễ dàng.
   ========================================================================== */

(function (global) {
  'use strict';

  const Data = global.StoryLoveData || {};

  // Các câu thoại ngắn khi đang di chuyển cùng nhau (Walking Dialogues)
  Data.WALKING_DIALOGUES = {
    ch1_hallway_walk: [
      { speaker: 'player', text: 'Hôm nay cậu có tiết học buổi chiều không?' },
      { speaker: 'lover', text: 'Có chứ, tiết ôn tập luôn đấy. Sao vậy {player}?' },
      { speaker: 'player', text: 'Tớ định rủ cậu ở lại học cùng sau giờ học, có gì không hiểu tụi mình trao đổi với nhau luôn.' },
      { speaker: 'lover', text: 'Vậy à... nghe hay á! Đi thôi, tụi mình về lớp trước khi trời tối nè.' }
    ],
    ch1_park_walk: [
      { speaker: 'lover', text: 'Gió buổi tối ở công viên mát thiệt he {player} hửm....' },
      { speaker: 'player', text: 'Àaa, đi cùng cậu thế này tự nhiên thấy mọi căng thẳng của kỳ thi, cuộc sống tan biến hết lunnn.' },
      { speaker: 'lover', text: 'Trời ơi khéo thế chứ... kkk Hay mình lại kia ngồi trên băng đá một lát đi.' }
    ]
  };

  // Các kịch bản Visual Novel chính theo từng sự kiện
  Data.DIALOGUES = {
    // ======================== CHƯƠNG 1 ========================
    ch1_intro: [
      { speaker: 'monologue', text: 'Tháng Chín. Ánh nắng đầu thu trải nhẹ qua tán phượng già trước cổng trường, mang theo hương giấy mới và một chút hồi hộp khó gọi tên.' },
      { speaker: 'monologue', text: 'Hôm nay là ngày nhận lớp. Mình hít một hơi thật sâu, bước qua cánh cổng trường đầu tiên nơi cấp 3 mà không hề biết rằng... chỉ ít phút nữa thôi, một người đặc biệt sẽ bước vào ký ức của mình một lần và... mãi mãi sau này!' }
    ],

    ch1_yard_glimpse: [
      { speaker: 'monologue', text: 'Giữa sân trường xôn xao tiếng cười nói, ánh mắt mình bỗng dừng lại nơi hàng cây bên phải.' },
      { speaker: 'monologue', text: '{lover}... Mái tóc khẽ bay trong gió, nụ cười dịu dàng khi nói chuyện với bạn cùng lớp khiến tim mình bỗng lỡ mất một nhịp và cứ ngắm mãi bạn ấy.' },
      { speaker: 'monologue', text: 'Không hiểu sao ngay khoảnh khắc ấy, mình chỉ mong rằng {lPronoun3} và mình sẽ có những trải nghiệm, hoạt động hay chung nhóm với nhau mà thôi.' }
    ],

    ch1_classroom_intro: [
      { speaker: 'monologue', text: 'Bước vào lớp học mới, mùi phấn bảng và gỗ bàn mới hòa vào nắng sớm. Ở dãy bàn đầu nơi giữa lớp, {lover} đang ngồi sắp xếp lại sách vở.' },
      { speaker: 'monologue', text: 'Mình còn đang ngần ngại tìm một chỗ trống thì bất ngờ...' },
      { speaker: 'lover', emotion: 'happy', text: 'Bạn ơi, ở đây còn trống này (ánh mắt, nụ cười nhẹ nhàng ấy làm tôi đứng hình mất vài giây). Cậu cũng học lớp này hả!' },
      { speaker: 'lover', emotion: 'shy', text: 'Chỗ phía dưới bàn tớ vẫn còn trống đấy. Đợi chút tớ đổi nhẹ sang đây một xíu nhé... vậy là cậu ngồi ngay phía dưới tớ luôn!' },
      { speaker: 'monologue', text: 'Khoảnh khắc {lover} chủ động đổi chỗ để mình được ngồi ngay phía dưới {lPronoun3}, lòng mình bỗng rộn ràng đến lạ. Vừa vui, lại vừa hồi hộp đến mức chẳng biết giấu ánh mắt đi đâu.' }
    ],

    ch1_class_conversation: [
      { speaker: 'lover', emotion: 'happy', text: 'Ngồi ở đây thoáng lắm, nhìn thẳng ra hàng cây luôn. À, nhà {player} có gần trường hông?' },
      {
        type: 'choice',
        speaker: 'player',
        prompt: 'Cậu trả lời thế nào để bắt chuyện tự nhiên nhất?',
        options: [
          {
            label: 'Cũng cách trường khoảng mười lăm phút đi xe thôi, sáng nào tớ cũng đi ngang công viên.',
            effects: { affection: 1, understanding: 1 },
            reply: [
              { speaker: 'player', text: 'Cũng cách trường khoảng mười lăm phút thôi, sáng nào tớ cũng đi ngang qua công viên chỗ quảng trường ấy.' },
              { speaker: 'lover', emotion: 'happy', text: 'Thật á? Tớ cũng thích đi con đường qua công viên đó lắm, buổi chiều mát rượi luôn!' }
            ]
          },
          {
            label: 'Hơi xa một chút, nhưng được học lớp này tự nhiên thấy đường đi ngắn hẳn.',
            effects: { affection: 2 },
            reply: [
              { speaker: 'player', text: 'Hơi xa một chút, nhưng vào lớp thấy cậu tự nhiên thấy quãng đường ngắn hẳn.' },
              { speaker: 'lover', emotion: 'shy', text: 'Hì, dẻo miệng thấy ghê á trời.' }
            ]
          }
        ]
      },
      { speaker: 'player', text: 'Còn sở thích của cậu thì sao? Lúc rảnh {lover} hay làm gì nhất?' },
      { speaker: 'lover', emotion: 'neutral', text: 'Tớ thích nghe nhạc, học bài với làm các hoạt động tập thể hay trước đám đông á. Cũng thích đi dạo ở công viên... À, với cả tớ rất thích môn Toán với Văn, nhưng Tiếng Anh thì hơi sợ một chút.' },
      { speaker: 'player', text: 'Tui cũng thích nghe nhạc đặc biệt là của Đen Vâu, thích làm vườn với sửa đồ linh tinh nữa! Thế còn món ăn vặt yêu thích của {lover} thì sao?' },
      { speaker: 'lover', emotion: 'happy', text: 'Nhắc mới nhớ, tớ cực kỳ thích món {favoriteFood} luôn! Cái {foodHint}, ăn một lần là nhớ mãi. Nhưng quanh trường ít chỗ bán đúng vị lắm.' },
      { speaker: 'monologue', text: 'Giọng nói hào hứng của {lover} khi nhắc tới "{favoriteFood}" khiến mình ghi nhớ ngay lập tức. Buổi sắp tới, mình nhất định phải đi quanh cổng trường tìm mua món ấy cho {lPronoun3}!' }
    ],

    ch1_food_success: [
      { speaker: 'player', text: '{lover} ơi, cậu nhìn xem tớ tìm được gì ngoài khu cổng trường nè!' },
      { speaker: 'lover', emotion: 'surprised', text: 'Ơi trời... {player} mua {favoriteFood} hả?! Cậu mua lúc nào thế, quầy đó đắt đợi lâu lắm á!' },
      { speaker: 'player', text: 'Tớ hỏi thăm mấy cô chú bán hàng một vòng đấy. Cậu ăn thử xem có đúng vị cậu thích không.' },
      { speaker: 'lover', emotion: 'happy', text: 'Ngon xuất sắc luôn! Cảm ơn {player} nhiều lắm nhé. Tự nhiên thấy hôm nay là ngày nhận lớp đáng nhớ nhất từ trước tới giờ!' },
      { speaker: 'monologue', text: 'Lúc thấy nụ cười của {lover}, mọi mệt nhọc lúc chạy khắp khu quầy hàng bỗng tan biến. Khoảng cách giữa hai đứa dường như vừa xích lại thêm một chút.' }
    ],

    ch1_food_fail: [
      { speaker: 'player', text: 'Xin lỗi {lover}... Tớ đi một vòng ngoài khu ẩm thực mà vẫn không mang đúng món {favoriteFood} về cho cậu được.' },
      { speaker: 'lover', emotion: 'neutral', text: 'À, không sao đâu {player}, cậu đừng quá bận tâm chuyện đó. Dù sao cũng cảm ơn cậu đã có lòng đi tìm giúp tớ.' },
      { speaker: 'narrator', text: 'Đúng lúc ấy, một vài người bạn bàn bên gọi tên {lover}. {lover} gật đầu chào bạn một tiếng rồi xoay sang trò chuyện rôm rả cùng nhóm bạn ấy.' },
      { speaker: 'monologue', text: 'Mình đứng yên nơi góc bàn, trong lòng dâng lên một chút tiếc nuối nhẹ. Giá như lúc nãy mình chịu khó hỏi kỹ người bán hơn một chút...' }
    ],

    ch1_pre_exam_hallway: [
      { speaker: 'narrator', text: 'Thời gian trôi nhanh như chớp mắt. Những hàng phượng ngoài sân trường bắt đầu đan lá dày hơn, báo hiệu kỳ kiểm tra mới đang cận kề.' },
      { speaker: 'lover', emotion: 'worried', text: 'Huhu {player} ơi, tuần sau kiểm tra Tiếng Anh rồi mà tui lo phần chia thì với giao tiếp...' },
      { speaker: 'player', text: 'Ơi, cậu đừng lo quá. Hôm nay học xong hay tụi mình ở lại lớp ôn bài cùng nhau nhe?' },
      { speaker: 'lover', emotion: 'happy', text: 'Thật hả? Có {player} học cùng thì tớ yên tâm hơn hẳn! Vậy lát nữa mình đi dọc hành lang qua lớp nhé.' }
    ],

    ch1_study_sunset_scene: [
      { speaker: 'narrator', text: 'Lớp học sau giờ tan trường yên tĩnh lạ thường. Ánh nắng chiều màu cam dịu dàng đổ dài qua khung cửa sổ, phủ lên mặt bàn gỗ một lớp bụi vàng óng.' },
      { speaker: 'player', text: 'Đoạn này cậu chỉ cần chú ý mốc thời gian là chọn đúng thì ngay. À mà ước mơ sau này của {lover} là gì thế?' },
      { speaker: 'lover', emotion: 'shy', text: 'Tớ hả, hmmm tui muốn được đi du lịch thiệt là nhiều nơi, được nhìn thấy những bầu trời thật đẹp... và nghề mà mình yêu thích với lại phải luôn có một người kiên nhẫn lắng nghe những câu chuyện hoặc luôn ở bên nghe tui tâm sự nữa.' },
      { speaker: 'monologue', text: 'Ánh nắng chiều hắt nhẹ lên sống mũi {lPronoun3}. Trong khoảnh khắc yên bình ấy, mình chỉ ước thời gian trôi chậm lại một chút để mình được ngồi cạnh {lover} lâu hơn nữa.' },
      { speaker: 'lover', emotion: 'happy', text: 'Nào, thử sức với 5 câu hỏi ôn tập Tiếng Anh A2 xem tụi mình đã sẵn sàng chưa nhé!' }
    ],

    ch1_outcome_both_success: [
      { speaker: 'lover', emotion: 'happy', text: 'Tuyệt vời quá! Nhờ học cùng {player} mà mấy câu tiếng Anh A2 trở nên dễ hiểu hẳn!' },
      { speaker: 'player', text: 'À mà {lover} ơi nay lần đầu hai đứa học chung mà trời cũng sắp tối rồi. Tui hong biết tối nay... {lover} có muốn cùng tớ ra công viên chơi không? Tớ nghe nói tối nay có sự kiện đặc biệt đấy.' },,
      { speaker: 'lover', emotion: 'shy', text: 'Đi... đi công viên cùng {player} hả? Ừm... tớ đồng ý!' }
    ],

    ch1_park_fireworks_scene: [
      { speaker: 'narrator', text: 'Bầu trời đêm trên công viên ngày xuân mát mẻ. Bỗng nhiên — ĐÙNG! ĐÙNG! Những chùm pháo hoa rực rỡ bung nở khắp khoảng trời.' },,
      { speaker: 'lover', emotion: 'happy', text: 'Ôi! Đẹp quá {player} ơi! Nhìn lúc nãy nó bắn liên tiếp kìa!' },
      { speaker: 'player', text: 'Pháo hoa đẹp thật... nhưng khoảnh khắc được đứng đây ngắm cùng {lover} mới là điều tớ nhớ nhất.' },
      { speaker: 'lover', emotion: 'shy', text: '{player} này... cảm ơn cậu nha. Vì đã luôn để ý từng sở thích nhỏ của tớ, từ món {favoriteFood} đến buổi tối hôm nay thật lòng á.' },
      { speaker: 'monologue', text: 'Dưới ánh sáng pháo hoa lấp lánh, nụ cười của {lover} in sâu vào tâm trí mình. Một kỷ niệm đầu đời trong veo mà có lẽ suốt đời mình sẽ không bao giờ quên.' }
    ],

    ch1_outcome_one_success: [
      { speaker: 'lover', emotion: 'happy', text: 'Cuối cùng cũng xong phần ôn thi rồi! Phù, nhẹ cả người.' },
      { speaker: 'player', text: 'Tối nay đi dạo công viên một chút cho thoáng nhé {lover}?' },
      { speaker: 'lover', emotion: 'neutral', text: 'Ừm, đi dạo một lát cũng được đấy. Dù tối nay trời hơi lặng gió và không có lễ hội pháo hoa như dự báo, nhưng đi cùng cậu vẫn rất vui.' }
    ],

    ch1_park_quiet_scene: [
      { speaker: 'narrator', text: 'Công viên buổi tối yên ả, chỉ có ánh đèn vàng hắt qua từng tán lá xanh rì.' },
      { speaker: 'lover', emotion: 'neutral', text: 'Hôm nay không có pháo hoa, nhưng ngồi hóng gió nói chuyện thế này cũng dễ chịu thật.' },
      { speaker: 'player', text: 'Ừ, chỉ cần cậu vui là được. Lần sau tụi mình sẽ còn nhiều dịp nữa mà.' },
      { speaker: 'monologue', text: 'Dù hơi tiếc vì bầu trời đêm không rực sáng pháo hoa, nhưng cái gật đầu đồng ý của {lover} vẫn khiến lòng mình ấm áp.' }
    ],

    ch1_outcome_both_fail: [
      { speaker: 'player', text: 'Ừm... {lover} ơi, tối nay cậu có rảnh ra công viên đi dạo với tớ một chút không?' },
      { speaker: 'lover', emotion: 'worried', text: 'Xin lỗi {player} nhé, hôm nay tớ hơi mệt với lại cần về nhà xem lại bài vở thêm nữa. Để dịp khác tụi mình đi sau nha.' },
      { speaker: 'monologue', text: 'Mình khẽ mỉm cười gật đầu để {lPronoun3} không áy náy, nhưng bước chân trên đường về bỗng nặng trĩu một nỗi buồn man mác. Có lẽ mình cần cố gắng nhiều hơn nữa...' }
    ],

    // ======================== CHƯƠNG 2 ========================
    ch2_opening: [
      { speaker: 'narrator', text: 'Bước sang năm học mới, chỗ ngồi trong lớp được xếp lại. Hai đứa ngồi ở hai dãy song song nhau — tuy không còn ngồi ngay trên dưới nữa, nhưng ánh mắt vẫn dễ dàng chạm nhau mỗi giờ ra chơi.' },
      { speaker: 'lover', emotion: 'happy', text: '{player} nè, cuối tuần này lớp mình định đi chơi đó. Cậu thích phong cách ăn mặc như thế nào?' },
      { speaker: 'player', text: 'Tớ thích nhìn người gọn gàng, đơn giản một chút. Còn {lover} thì sao? Cậu thích kiểu trang phục nào nhất?' },
      { speaker: 'lover', emotion: 'shy', text: 'Tớ hả? Tớ rất thích {outfitClue}! Nhất là kiểu {outfitClueDetail}, nhìn vừa dịu dàng lại vừa có cảm giác như thành công chúa vậy.' },
      { speaker: 'player', text: 'Vậy còn hình mẫu người thương của cậu thì sao?' },
      { speaker: 'lover', emotion: 'happy', text: 'Là một người biết lắng nghe, tinh tế một chút, nhớ những điều nhỏ xíu tớ từng kể... giống như... hmmmm cách cậu đang ngồi nghe tớ nói bây giờ vậy.' },
      { speaker: 'monologue', text: 'Lời gợi ý về "{outfitClue}" của {lover} khiến mình nảy ra một ý định: ghé ngay shop quần áo gần công viên để chọn một món quà bất ngờ cho {lPronoun3}!' }
    ],

    ch2_gift_success: [
      { speaker: 'player', text: '{lover} ơi, tớ có món quà nhỏ tặng cậu. Hy vọng hợp với gu của cậu.' },
      { speaker: 'lover', emotion: 'surprised', text: 'Ơ... đây là {correctGift} đúng không?! {player} nhớ kỹ những gì hôm bữa tui kể luôn hả!' },
      { speaker: 'narrator', text: 'Trong buổi hẹn kế tiếp ở công viên, {lover} đã mặc ngay món quà bạn tặng.' },
      { speaker: 'lover', emotion: 'happy', text: 'Hey! Cậu nhìn xem, mặc lên có hợp không? Tự nhiên tớ thấy hạnh phúc lắm luôn á.' },
      { speaker: 'monologue', text: 'Khi hai đứa dạo bước bên nhau, bàn tay {lover} khẽ chạm vào tay mình rồi cả hai nắm chặt lấy. Hơi ấm truyền qua lòng bàn tay của tôi — một khoảnh khắc mà cả đời này tôi sẽ mãi khắc ghi!' }
    ],

    ch2_gift_fail: [
      { speaker: 'player', text: 'Tặng cậu nè {lover}, tớ chọn mãi ở shop mới lấy món này đấy.' },
      { speaker: 'lover', emotion: 'neutral', text: 'Ồ... cảm ơn {player} đã tốn công chọn quà cho tớ nhé. Trông cũng khá lạ mắt...' },
      { speaker: 'monologue', text: 'Mình nhận ra ánh mắt {lover} hơi khựng lại một giây. {lPronoun3} vẫn lịch sự cảm ơn, nhưng món đồ này rõ ràng không phải thứ {lPronoun3} từng nhắc tới. Buổi hẹn hôm đó trôi qua khá lặng lẽ...' }
    ],

    ch2_march_conflict: [
      { speaker: 'narrator', text: 'Tháng Tư đến mang theo những cơn gió chướng và áp lực bài vở. Mối quan hệ tưởng chừng ngọt ngào bỗng xuất hiện những vết gợn đầu tiên.' },
      { speaker: 'lover', emotion: 'angry', text: '{player}, dạo này tớ thấy cậu không tập trung học gì hết á! Đã vậy lúc nãy cậu nói câu đùa vô tâm trước mặt mọi người làm tớ rất khó chịu.' },
      { speaker: 'player', text: 'Tớ chỉ nói vui thôi mà, sao cậu cứ phải làm căng thẳng mọi chuyện lên vậy hả? Với lại hôm qua cậu cũng tự nhiên khó chịu khi tớ chỉ hỏi bài mấy {otherClassmates} thôi chứ bộ.' },
      { speaker: 'lover', emotion: 'angry', text: 'Tại tớ không thích cậu cười nói thân thiết với những {otherClassmates} như vậy! Cậu có bao giờ chịu đặt mình vào cảm giác của tớ chưa?' },
      { speaker: 'player', text: 'Nhưng cậu kiểm soát quá mức như thế ai mà chịu nổi được chứ, chỉ là nói chuyện, nhắn tin bình thường thôi mà!' },
      { speaker: 'monologue', text: 'Không ai chịu nhún nhường ai. Mình đã vô tâm và thiếu suy nghĩ trong lời nói lẫn việc học; còn {lover} cũng đặt ra những đòi hỏi ghen tuông thái quá. Bầu không khí giữa hai đứa bỗng lặng đi sau chuỗi ngày vui vẻ cùng nhau. Và cảm giác như có một bức tường vô hình đang chặn 2 đứa với nhau.' },
      { speaker: 'monologue', text: 'Suốt mấy ngày liền sau đó, cả hai không nói với nhau một lời nào. Nhưng nếu cứ im lặng mãi thế này... mình sẽ mất {lPronoun3} thật sao?' }
    ],

    ch2_reconcile_success: [
      { speaker: 'player', text: '{lover} à... Cậu nghe tớ nói một chút được không?' },
      { speaker: 'player', text: 'Tớ xin lỗi. Dạo này tớ vừa lơ là việc học, lại hay nói năng thiếu suy nghĩ khiến cậu tổn thương. Tui cũng sẽ ít nói chuyện với các {otherClassmates} nữa. Tớ thực sự sai rồi.' },
      { speaker: 'lover', emotion: 'sad', text: '...Thực ra tớ cũng có lỗi. Tớ hơi ích kỷ, hay ghen tuông và cấm cản cậu vô lý. Tớ xin lỗi vì đã khiến cậu mệt mỏi và ngột ngạt mấy ngày nay nha.' },
      { speaker: 'lover', emotion: 'shy', text: 'Cảm ơn cậu vì đã chịu mở lời trước và cố gắng hiểu cho tớ.' },
      { speaker: 'narrator', text: 'Mọi hiểu lầm dần tan biến theo gió chiều tháng Tư. Bàn tay hai người lại tìm thấy nhau. Cái nắm tay siết chặt hơn trước, và trong khoảnh khắc thật gần, một nụ hôn khẽ chạm nhẹ lên khóe môi mang theo tất cả sự tha thứ.' },
      { speaker: 'monologue', text: 'Hai đứa cùng nhau chạy xe về và cười đùa với nhau trên con đường đã đi cùng nhau mấy tháng nay. Tưởng chừng sau cơn mưa ấy, cả hai đã đủ trưởng thành để giữ nhau mãi...' }
    ],

    ch2_reconcile_fail: [
      { speaker: 'monologue', text: 'Những câu chữ cứ nghẹn lại nơi cổ họng. Cả mình và {lover} đều bị cái tôi và sự bướng bỉnh giữ chân lại.' },
      { speaker: 'lover', emotion: 'sad', text: 'Thôi, có lẽ bây giờ cả hai đều cần thời gian yên tĩnh. Tớ về lớp trước đây.' },
      { speaker: 'monologue', text: 'Nhìn bóng lưng {lover} rời đi, mình biết vết nứt trong tháng Tư này vẫn chưa hề được vá lại. Hai đứa bước vào khoảng thời gian tiếp theo với một khoảng cách lặng lẽ đến đau lòng.' }
    ],

    // ======================== CHƯƠNG 3 ========================
    ch3_opening: [
      { speaker: 'narrator', text: 'Những tuần tiếp theo trôi qua nặng nề dưới bầu trời u ám. Mâu thuẫn không được giải quyết triệt để cứ thế âm ỉ lớn dần.' },
      { speaker: 'monologue', text: 'Từ chuyện mua sai món đồ, chuyện đến trễ vài phút, đến những lời chê bai buột miệng thốt ra trong lúc cáu gắt... cả hai dần cạn kiệt kiên nhẫn với nhau.' },
      { speaker: 'monologue', text: 'Trong lớp, hai đứa ngồi cách nhau chưa đầy vài bước chân mà như ở hai thế giới. Tin nhắn gửi đi chỉ còn lại những câu trả lời cụt ngủn, hời hợt và chẳng còn nhiệt như trước kia....' }
    ],

    ch3_breakup_phone: [
      { speaker: 'monologue', text: 'Và rồi điều đáng sợ nhất cũng đến. Chỉ vì một cuộc tranh cãi nhỏ qua màn hình điện thoại, hai chữ "hủy kết bạn" và "chặn liên lạc" hiện lên lạnh lùng.' },
      { speaker: 'monologue', text: 'Hai đứa chính thức chia tay.' },
      { speaker: 'monologue', text: 'Tệ hơn nữa... không lâu sau, người ta kể rằng {lover} đã có người mới. Mình cố tỏ ra bình thản, nhưng đêm nào căn phòng tối cũng chỉ còn lại tiếng mưa rơi ngoài cửa sổ và những giọt nước mắt trong lòng những gánh nặng vô hình.' },
      { speaker: 'monologue', text: 'Muốn quên đi tất cả... nhưng càng cố quên, từng góc nhỏ trong phòng, những cảnh vật trên đường về, từng dòng tin nhắn lại càng khiến tôi nhớ về {lPronoun3}.' }
    ],

    ch3_fb_saw_post: [
      { speaker: 'monologue', text: 'Vô tình lướt qua mạng xã hội của một người bạn chung, bài đăng mới của {lover} cùng người ấy hiện ngay trước mắt.' },
      { speaker: 'monologue', text: 'Mình chết lặng. Không tức giận, không oán trách — chỉ thấy lồng ngực trống rỗng và nhói lên một nỗi buồn không thấy đáy.' },
      { speaker: 'monologue', text: 'Trong sự im lặng kéo dài, từng trang ký ức cũ bỗng ùa về như một cuốn album đã nhuốm màu thời gian...' }
    ],

    ch3_memory_success: [
      { speaker: 'monologue', text: 'Khoảnh khắc hai lá cờ Ý và Việt Nam ghép thành cặp, biểu tượng Trái Tim Màu Hồng Đặc Biệt bỗng tỏa sáng rực rỡ giữa màn đêm!' },
      { speaker: 'narrator', text: '*Ting!* — Màn hình điện thoại chợt sáng lên một thông báo mới.' },
      { speaker: 'monologue', text: '{lover} đã gỡ chặn mình. Một dòng tin nhắn ngắn hiện lên: "Dạo này cậu ổn chứ?...". Chỉ một dòng nhỏ thôi, nhưng tim mình lại nhen nhóm lên một tia hy vọng mỏng manh.' }
    ],

    ch3_memory_fail: [
      { speaker: 'monologue', text: 'Những mảnh ký ức vẫn còn dang dở, và trên màn hình điện thoại, trạng thái "Bạn không thể nhắn tin cho người này" vẫn nằm im lìm.' },
      { speaker: 'monologue', text: 'Mình lặng lẽ kéo lên đọc lại từng dòng tin nhắn cũ từ những ngày đầu mới quen — khi cả hai còn nhắn cho nhau chúc ngủ ngon mỗi tối.' },
      { speaker: 'monologue', text: 'Nước mắt rơi nhòe trên mặt kính điện thoại. Dù thế nào, mình vẫn không thể ngừng nhớ về {lover}...' }
    ],

    // ======================== CHƯƠNG 4 ========================
    ch4_opening: [
      { speaker: 'narrator', text: 'Một năm rồi hai ba năm nữa lại khẽ xoay vòng. Mùa xuân trở lại trên con phố đầy sắc hoa — chính là con phố dẫn ra công viên nơi hai đứa từng đứng dưới bầu trời pháo hoa thuở nào.' },
      { speaker: 'monologue', text: 'Mình bước chậm dưới ánh đèn đường vàng dịu và những cánh hoa bay trong gió. Nghe đâu... {lover} cũng đã chia tay người ấy từ lâu.' },
      { speaker: 'monologue', text: 'Bỗng nhiên, ở phía cuối con đường hoa, một bóng dáng quen thuộc đứng dừng lại dưới ánh đèn...' }
    ],

    ch4_reunion_before_quiz: [
      { speaker: 'lover', emotion: 'surprised', text: 'Ủa... {player}?' },
      { speaker: 'player', text: '{lover}... hả? Lâu rồi không gặp. Không ngờ lại gặp cậu ở đúng con phố này. Cũng mấy năm rồi nhỉ, thời gian trôi nhanh thật ha.' },
      { speaker: 'narrator', text: 'Khoảnh khắc đầu tiên ngập trong sự ngượng ngùng. Cả hai đứng cách nhau vài bước chân, lắng nghe tiếng gió xuân xào xạc, tiếng xe cộ và tiếng người nôn nao ngày Tết.' },
      { speaker: 'lover', emotion: 'sad', text: 'Dạo trước... tớ đã chia tay rồi. Sau nhiều chuyện xảy ra, tớ mới nhận ra lúc trước bản thân mình đã trẻ con và cố chấp đến mức nào.' },
      { speaker: 'player', text: 'Tớ cũng vậy. Thời gian không có cậu, tớ mới thấm thía những lần mình vô tâm và thiếu tôn trọng cảm xúc của cậu. Giá như lúc ấy tớ chịu lắng nghe và nhận lỗi sớm hơn...' },
      { speaker: 'lover', emotion: 'neutral', text: 'Cả hai tụi mình đều đã thay đổi nhiều rồi nhỉ. Nhưng trước khi nói thêm thì... {player} có còn nhớ rõ những ký ức thật sự mà tụi mình đã cùng nhau đi qua trong khoảng thời gian ấy không?' }
    ],

    ch4_happy_ending: [
      { speaker: 'lover', emotion: 'happy', text: 'Cậu nhớ hết từng chuyện một... kể cả những điều nhỏ nhất mà tụi mình đã từng trải qua luôn.' },
      { speaker: 'player', text: 'Làm sao quên được khi tất cả những ngày tháng đó đều là thanh xuân đẹp nhất của tớ. Lần này tớ biết cách trân trọng cậu hơn rồi, {lover} à.' },
      { speaker: 'player', text: 'Khoảng thời gian xa nhau, mỗi ngày tớ đều luôn nhớ đến cậu. Dù không nói ra nhưng hình bóng của cậu cứ mãi hiện lên trong tâm trí tớ thôi.' },
      { speaker: 'lover', emotion: 'shy', text: 'Vậy hả, thiệt ra thời gian qua tớ cũng thấy mình sai nhiều lắm. Vậy... chúng mình cho nhau thêm một cơ hội mới, bắt đầu lại bằng sự thấu hiểu và tôn trọng nhau hơn, {player} đồng ý không? ' },
      { speaker: 'player', text: 'Tui đồng ý, tui cảm ơn {lover} nha, {player} hứa sẽ không làm cậu thất vọng. Lần này tớ sẽ nắm tay cậu thật chặt và chúng ta sẽ không cách xa nhau nữa. {player} yêu {lover}!' },
      { speaker: 'narrator', text: 'Cả hai cùng mỉm cười trong những giọt nước mắt hạnh phúc. Đôi bàn tay đan chặt lấy nhau, một nụ hôn nhẹ nhàng ấm áp khép lại bao ngày xa cách. Phía trên bầu trời đêm mùa xuân, những chùm pháo hoa rực sáng như chúc phúc cho hai trái tim tìm lại được nhau.' }
    ],

    ch4_bittersweet_ending: [
      { speaker: 'lover', emotion: 'sad', text: 'Có lẽ thời gian đã làm mờ đi nhiều mảnh ghép giữa tụi mình rồi, {player} nhỉ...' },
      { speaker: 'player', text: 'Ừ... nhưng dù thế nào, tớ vẫn luôn biết ơn vì đã có cậu trong những năm tháng tuổi trẻ đẹp nhất.' },
      { speaker: 'lover', emotion: 'neutral', text: 'Tớ cũng vậy. Cảm ơn cậu vì tất cả những kỷ niệm đã qua. Không còn giận hờn, cũng không trách móc nữa. Chúc {player} sau này luôn bình an và hạnh phúc nhé.' },
      { speaker: 'narrator', text: 'Cả hai trao cho nhau một nụ cười nhẹ nhàng lần cuối. Không oán trách, không níu kéo — hai bóng dáng từ từ quay lưng bước về hai phía ngược nhau dưới ánh đèn phố mùa xuân.' }
    ]
  };

  global.StoryLoveData = Data;
})(window);
