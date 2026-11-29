/* The 15 Canva cards (cover design by Nghi Phương) offer a local and a visitor question.
   Each side has a family activity. Sides with a factual answer can also be scored in Hội làng. */
(function () {
  'use strict';
  const CARDS = {
    'hn-c2': {
      local: {
        topic: 'Văn hóa',
        q: { vi: 'Theo bạn, điều gì làm nên nét đặc trưng của người Tràng An / người Hà Nội?', en: 'What do you think makes the people of Tràng An – Hà Nội – who they are?' },
        act: { vi: "Cùng kể một lời chào hoặc cách mời khách mà nhà mình hay dùng.", en: "Share a greeting or a way your family welcomes guests." },
        prompt: { vi: "Nghĩ về cách chào hỏi, lời ăn tiếng nói hoặc cách mời khách.", en: "Think about greetings, ways of speaking or how people welcome a guest." },
      },
      visitor: {
        topic: 'Món ăn',
        q: { vi: 'Nếu có một buổi sáng dạo phố cổ Hà Nội, bạn muốn thử món ăn hay ghé góc phố nào đầu tiên, và vì sao?', en: 'If you had one morning to stroll through Hà Nội’s Old Quarter, which dish or street corner would you visit first, and why?' },
        act: { vi: "Cùng ghép một buổi dạo phố cổ tưởng tượng. Ai muốn góp một món ăn hoặc một góc phố.", en: "Plan an imaginary stroll through the Old Quarter. Anyone who wants to can suggest a dish or a street corner." },
        prompt: { vi: "Bạn có thể bắt đầu từ một hàng quà sáng hoặc một góc phố mình từng nghe kể.", en: "Start with a breakfast stall or a street corner you have heard about." },
      },
    },
    'th-c2': {
      local: {
        topic: 'Văn hóa',
        q: { vi: 'Theo bạn, giọng nói người Thanh Hóa có nét gần gũi, đặc trưng gì? Hãy minh họa bằng một từ địa phương hoặc câu chuyện vui.', en: 'What makes the Thanh Hóa accent warm and distinctive? Share a local word or a fun story to show it.' },
        act: { vi: "Ai muốn có thể chia sẻ một lời chào xứ Thanh để cả nhà thử đáp lại.", en: "Anyone who wants to can share a Thanh Hóa greeting for the family to try answering." },
        prompt: { vi: "Thử nhớ một cách gọi thân mật hoặc một từ bạn từng nghe ở nhà.", en: "Try recalling a familiar greeting or a word you have heard at home." },
      },
      visitor: {
        topic: 'Món ăn',
        q: { vi: 'Món đặc sản có vị chua nhẹ, thường được gói bằng lá chuối và được nhiều người mua làm quà khi đến Thanh Hóa là gì?', en: 'Which mildly sour speciality, wrapped in banana leaves, do visitors to Thanh Hóa often buy as a gift?' },
        act: { vi: "Cùng kể về một thức quà quê mà bạn muốn mời cả nhà thử.", en: "Share a treat from home that you would like the family to try." },
        answer: { vi: 'Nem chua Thanh Hóa.', en: 'Thanh Hóa nem chua (fermented pork rolls).' },
      },
    },
    'hcm-c1': {
      local: {
        topic: 'Địa danh',
        q: { vi: "Bạn thường gặp bạn bè ở đâu ngày trước? Ai muốn có thể kể về một nơi mình thích gặp bạn bây giờ.", en: "Where did you used to meet your friends? Anyone who wants to can share where they like meeting friends now." },
        act: { vi: "Cùng chọn một điểm hẹn tưởng tượng cho cả nhà và nói vì sao bạn thích nơi đó.", en: "Pick an imaginary meeting place for the family and say what you like about it." },
        prompt: { vi: "Có thể là sân chơi, quán quen hoặc một góc phố.", en: "It could be a playground, a familiar café or a street corner." },
      },
      visitor: {
        topic: 'Món ăn',
        q: { vi: "Bạn biết món nào có thể ăn ở Sài Gòn và gắn với một vùng đất khác? Cùng thử kể tên ba món.", en: "Which dishes can you eat in Sài Gòn that are associated with another region? Try naming three together." },
        act: { vi: "Cùng ghép một thực đơn tưởng tượng từ những món vừa kể.", en: "Put together an imaginary menu with the dishes you just named." },
        prompt: { vi: 'Ví dụ: bún bò Huế, mì Quảng, hủ tiếu Mỹ Tho, bánh canh Trảng Bàng.', en: 'For example: bún bò Huế, mì Quảng, Mỹ Tho noodle soup, Trảng Bàng thick noodle soup.' },
      },
    },
    'dn-c3': {
      local: {
        topic: 'Món ăn',
        q: { vi: 'Hãy phân biệt cao lầu và mì Quảng, và so sánh mì Quảng quê mình với thành phố hiện tại bạn đang sống khác nhau gì.', en: 'Tell cao lầu from mì Quảng, then compare the mì Quảng back home with the one in the city where you live now.' },
        act: { vi: "Cùng kể vài nguyên liệu bạn nhớ trong một tô mì Quảng.", en: "Share a few ingredients you remember from a bowl of mì Quảng." },
        prompt: { vi: 'Cao lầu là món riêng của Hội An, sợi vàng và dai, ăn gần như khô; mì Quảng sợi to, bản dẹt, chan ít nước dùng.', en: 'Cao lầu belongs to Hội An: chewy golden noodles served almost dry. Mì Quảng has wide flat noodles with a little broth.' },
      },
      visitor: {
        topic: 'Địa danh',
        q: { vi: 'Bãi biển nào của Đà Nẵng từng được tạp chí Forbes giới thiệu trong nhóm những bãi biển quyến rũ nhất hành tinh?', en: 'Which beach in Đà Nẵng was featured by Forbes among the most attractive beaches on the planet?' },
        act: { vi: "Tưởng tượng cả nhà đang ở Mỹ Khê. Bạn muốn nghe, ngắm hay làm gì ở biển?", en: "Imagine the family is at Mỹ Khê. What would you like to hear, see or do by the sea?" },
        answer: { vi: "Bãi biển Mỹ Khê ở Đà Nẵng.", en: "Mỹ Khê Beach in Đà Nẵng." },
      },
    },
    'hue-c1': {
      local: {
        coverDescriptions: {
          vi: [
            'Trên trái: Người đội nón và người mặc áo lễ bên bàn thắp nến.',
            'Trên giữa: Lối đi bằng đá dẫn tới cổng lớn có nhiều tầng mái.',
            'Trên phải: Cổng đỏ mái ngói mở vào sân có cây và đèn lồng.',
            'Giữa trái: Lớp bột vàng giòn phủ tôm và thịt băm, bên cạnh có rau xanh.',
            'Giữa phải: Nhóm người mặc áo lễ nhiều màu, cầm nhạc cụ trước cửa đỏ.',
            'Dưới trái: Dãy nhà sáng màu và lầu tròn trên sườn đồi có nhiều cây.',
            'Dưới giữa: Cầu thép nhiều nhịp bắc qua sông lúc hoàng hôn.',
            'Dưới phải: Tô nước dùng đỏ với sợi trắng, thịt thái lát và rau thơm.',
          ],
          en: [
            'Top left: A person in a conical hat and people in ceremonial robes beside a candlelit table.',
            'Top centre: A stone walkway leads to a grand gate with several tiers of roofs.',
            'Top right: A red tiled gate opens onto a courtyard with trees and lanterns.',
            'Middle left: Crisp golden batter topped with shrimp and minced meat, with greens beside it.',
            'Middle right: A group in colourful ceremonial robes holds instruments in front of red doors.',
            'Bottom left: Pale buildings and a round pavilion on a wooded hillside.',
            'Bottom centre: A steel bridge with several spans crosses a river at sunset.',
            'Bottom right: A bowl of red broth with white noodles, sliced meat and herbs.',
          ],
        },
        topic: 'Địa danh',
        q: { vi: "Mở mặt bìa và chọn một trong tám khung ảnh. Bạn đoán đó là địa danh hay món ăn nào?", en: "Open the cover and choose one of the eight photos. Which landmark or dish do you think it shows?" },
        act: { vi: "Cùng chọn một ảnh khiến bạn muốn ghé Huế và kể điều bạn muốn xem hoặc thử.", en: "Choose a photo that makes you want to visit Huế and share something you would like to see or try." },
        prompt: { vi: "Chú ý hình dáng, màu sắc hoặc chi tiết trong ảnh để cùng đoán.", en: "Use the shapes, colours or details in the photo to guess together." },
      },
      visitor: {
        topic: 'Món ăn',
        q: { vi: "Chọn một món trong danh sách bí mật rồi diễn tả để cả nhà cùng đoán.", en: "Choose one dish from the secret list and act it out for the family to guess." },
        act: { vi: "Cùng kể tên một món Huế bạn muốn thử. Ai thích có thể diễn tả thêm một món.", en: "Share one Huế dish you would like to try. Anyone who wants to can act out another dish." },
        secret: { vi: ['Bánh bột lọc', 'Cơm hến', 'Bánh ép'], en: ['Bánh bột lọc (tapioca dumplings)', 'Cơm hến (baby clam rice)', 'Bánh ép (pressed crispy cake)'] },
      },
    },
    'ct-c4': {
      local: {
        topic: 'Món ăn',
        q: { vi: "Kể tên một món hoặc một nơi bạn nhớ ở Cần Thơ, Hậu Giang hay Sóc Trăng.", en: "Name a dish or a place you remember in Cần Thơ, Hậu Giang or Sóc Trăng." },
        act: { vi: "Cùng chọn một điểm cho chuyến dạo miền Tây trong tưởng tượng.", en: "Choose a stop together for an imaginary trip around the Mekong Delta." },
        prompt: { vi: "Bạn có thể nghĩ đến một món ăn, khu chợ hoặc cảnh sông nước.", en: "Think of a dish, a market or a riverside scene." },
      },
      visitor: {
        topic: 'Món ăn',
        q: { vi: "Theo bạn, một nồi lẩu mắm có những nguyên liệu gì?", en: "What ingredients would you put in a lẩu mắm hotpot?" },
        act: { vi: "Cùng ghép một nồi lẩu mắm tưởng tượng. Ai muốn góp một nguyên liệu.", en: "Build an imaginary lẩu mắm hotpot together. Anyone who wants to can add an ingredient." },
      },
    },
    'bn-c2': {
      local: {
        topic: 'Văn hóa',
        q: { vi: 'Ở vùng Kinh Bắc, làng nào nổi tiếng với thứ rượu truyền thống được gọi là “rượu tiến vua”?', en: 'Which Kinh Bắc village is known for the traditional rice wine described as “wine offered to the king”?' },
        act: { vi: "Cùng thử nói một lời mời khách thân tình theo cách nhà mình.", en: "Share a friendly way your family welcomes a guest." },
        answer: { vi: 'Làng Vân (Vân Hà, Việt Yên, Bắc Giang cũ) với rượu làng Vân.', en: 'Vân village (Vân Hà, Việt Yên, formerly Bắc Giang) and its làng Vân rice wine.' },
      },
      visitor: {
        topic: 'Văn hóa',
        q: { vi: 'Bài “Qua cầu gió bay” có câu “Yêu nhau cởi áo ối à trao nhau”. Bài này thuộc thể loại dân ca nào?', en: '“Qua cầu gió bay” includes the line “Yêu nhau cởi áo ối à trao nhau”. What type of folk song is it?' },
        act: { vi: "Ai muốn có thể ngân nga một câu quan họ hoặc kể tên một làn điệu mình nhớ.", en: "Anyone who wants to can hum a line of quan họ or name a tune they remember." },
        answer: { vi: 'Dân ca quan họ Bắc Ninh (bài “Qua cầu gió bay”).', en: 'Bắc Ninh quan họ folk song (“Qua cầu gió bay”).' },
      },
    },
    'ag-c4': {
      local: {
        topic: 'Văn hóa',
        q: { vi: '“An Giang – xứ sở thần tiên” gắn với nhiều câu chuyện tâm linh. Vì sao lại có câu nói này?', en: '“An Giang, land of immortals” is tied to many spiritual tales. Why do people say this?' },
        act: { vi: "Cùng chia sẻ một địa danh, lễ hội hoặc câu chuyện về An Giang mà bạn muốn tìm hiểu thêm.", en: "Share a place, a festival or a story about An Giang that you would like to explore." },
        prompt: { vi: "Bạn có thể bắt đầu từ một nơi, một lễ hội hoặc một câu chuyện từng nghe.", en: "Start with a place, a festival or a story you have heard." },
      },
      visitor: {
        topic: 'Món ăn',
        q: { vi: "Kể tên một đặc sản An Giang bạn muốn thử. Nếu đã ăn cơm tấm Long Xuyên, bạn nhớ nhất điểm gì?", en: "Name one An Giang speciality you would like to try. If you have tried Long Xuyên broken rice, what do you remember most?" },
        act: { vi: "Cùng chọn một món cho chuyến khám phá ẩm thực An Giang trong tưởng tượng.", en: "Choose a dish together for an imaginary food trip around An Giang." },
      },
    },
    'dl-c2': {
      local: {
        topic: 'Địa danh',
        q: { vi: '“Hàng vạn cột đá hình lục giác, hình vuông hoặc tròn xếp khít lên nhau như những chiếc đĩa hay tổ ong khổng lồ vươn ra biển” đang miêu tả địa danh nào?', en: '“Thousands of hexagonal, square or round stone columns packed together like giant plates or a honeycomb reaching into the sea”: which place is this?' },
        act: { vi: "Dùng tay làm động tác sóng vỗ hoặc kể một chi tiết bạn muốn ngắm ở ghềnh đá.", en: "Use your hands to mimic a wave or share a detail you would like to see at the rocky shore." },
        answer: { vi: 'Gành Đá Đĩa (Phú Yên cũ, nay thuộc Đắk Lắk).', en: 'Gành Đá Đĩa, in the former Phú Yên Province, now part of Đắk Lắk.' },
      },
      visitor: {
        topic: 'Văn hóa',
        q: { vi: "Theo phong tục mẫu hệ của người Ê Đê ở Đắk Lắk, em bé thường mang họ của ai trong gia đình?", en: "Under the matrilineal custom of the Ê Đê in Đắk Lắk, whose family name does a child usually take?" },
        act: { vi: "Ai muốn có thể kể về một cách gọi thân thương hoặc lời chúc dành cho em bé ở nhà mình.", en: "Anyone who wants to can share a pet name or a good wish for a new baby in their family." },
        answer: { vi: "Em bé thường mang họ mẹ.", en: "The child usually takes the mother’s family name." },
      },
    },
    'nb-c2': {
      local: {
        topic: 'Văn hóa',
        q: { vi: "Khi nghe tiếng trống trong một lễ hội, bạn nhớ tới điệu múa, hình ảnh hay kỷ niệm nào?", en: "When you hear drums at a festival, what dance, scene or memory comes to mind?" },
        act: { vi: "Ngồi tại chỗ, cùng thử một nhịp trống bằng cách vỗ tay hoặc gõ nhẹ ngón tay.", en: "While seated, try making a drum rhythm together with a clap or a gentle finger tap." },
        prompt: { vi: "Có thể kể về một lễ hội ở Ninh Bình hoặc một dịp vui gần nhà.", en: "Think of a festival in Ninh Bình or a celebration near home." },
      },
      visitor: {
        topic: 'Địa danh',
        q: { vi: "“Thuyền con soi bóng dặm ngàn núi sông.\nMây trời xa cũng chung dòng thế gian.”\nHai câu này gợi bạn nhớ tới cảnh sông núi nào ở Ninh Bình?", en: "“A little boat mirrors a thousand miles of mountains and rivers.\nThe far-off clouds share the same stream of the world.”\nWhat riverside scene in Ninh Bình do these lines bring to mind?" },
        act: { vi: "Tưởng tượng cả nhà đang ngồi trên thuyền. Ai muốn góp một điều mình nhìn thấy hoặc nghe thấy.", en: "Imagine the family is on a boat. Anyone who wants to can share something they see or hear." },
        prompt: { vi: 'Quần thể danh thắng Tràng An (hoặc Tam Cốc – Bích Động), Ninh Bình.', en: 'Tràng An Scenic Landscape Complex (or Tam Cốc – Bích Động), Ninh Bình.' },
      },
    },
    'pt-c2': {
      local: {
        topic: 'Văn hóa',
        q: { vi: '“Có một loại hát đối đáp rất mộc mạc, thường vang lên vào mùa xuân, được UNESCO công nhận. Đó là gì?”', en: 'A simple call-and-response singing heard every spring, recognised by UNESCO. What is it?' },
        act: { vi: "Cùng nói một lời chúc xuân. Ai muốn có thể đáp lại bằng một lời chúc khác.", en: "Share a spring greeting. Anyone who wants to can reply with a greeting of their own." },
        answer: { vi: 'Hát Xoan Phú Thọ (di sản UNESCO).', en: 'Xoan singing of Phú Thọ (UNESCO heritage).' },
      },
      visitor: {
        topic: 'Địa danh',
        q: { vi: "Hồ thủy điện lớn nào trên sông Đà nằm ở khu vực Hòa Bình của tỉnh Phú Thọ?", en: "Which large hydroelectric reservoir on the Đà River lies in the Hòa Bình area of Phú Thọ Province?" },
        act: { vi: "Tưởng tượng cả nhà đang ngắm lòng hồ. Bạn muốn kể chi tiết nào cho người ở nhà?", en: "Imagine the family looking out over the reservoir. What detail would you tell someone back home about?" },
        answer: { vi: "Hồ Hòa Bình, còn gọi là hồ thủy điện Hòa Bình.", en: "Hòa Bình Lake, also known as the Hòa Bình hydroelectric reservoir." },
      },
    },
    'qng-c2': {
      local: {
        topic: 'Món ăn',
        q: { vi: '“Món don là món gì?”', en: 'What is “món don”?' },
        act: { vi: "Ai muốn có thể diễn tả cách ăn món don bằng động tác tay để cả nhà đoán.", en: "Anyone who wants to can mime eating món don with hand gestures for the family to guess." },
        answer: { vi: 'Món nấu từ con don, loài giống hến nhỏ ở sông Trà Khúc, thường ăn kèm bánh tráng.', en: 'A dish of don, a tiny clam-like shellfish from the Trà Khúc river, usually eaten with toasted rice paper.' },
      },
      visitor: {
        topic: 'Văn hóa',
        q: { vi: "Nếu tới Lý Sơn, bạn muốn tìm hiểu nghề đi biển hay chuyện trồng tỏi? Vì sao?", en: "If you visited Lý Sơn, would you be more curious about fishing or growing garlic? Why?" },
        act: { vi: "Cùng nghĩ một điều muốn hỏi người đi biển hoặc người trồng tỏi ở Lý Sơn.", en: "Think of a question you would ask a fisher or a garlic grower on Lý Sơn." },
        prompt: { vi: "Có thể hỏi về một công việc trong ngày hoặc điều họ thích ở nghề mình.", en: "You could ask about part of their day or what they enjoy about their work." },
      },
    },
    'qn-c2': {
      local: {
        topic: 'Nét đẹp',
        q: { vi: '“Nếu phải chọn một hình ảnh để đại diện cho con người nơi đây, bạn sẽ chọn hình ảnh nào?”', en: 'If you had to pick one image to stand for the people here, what would it be?' },
        act: { vi: "Cùng ghép các hình ảnh vừa kể thành một tấm bưu thiếp tưởng tượng về Quảng Ninh.", en: "Put the images you shared together into an imaginary postcard from Quảng Ninh." },
        prompt: { vi: "Thử nghĩ tới một công việc, khung cảnh hoặc cử chỉ bạn nhớ.", en: "Think of an occupation, a scene or a gesture you remember." },
      },
      visitor: {
        topic: 'Món ăn',
        q: { vi: "Kể tên một loại hải sản vỏ cứng bạn muốn thử khi ghé vịnh Hạ Long.", en: "Name one shelled seafood you would like to try on a visit to Hạ Long Bay." },
        act: { vi: "Cùng nói một cách chế biến cả nhà muốn thử với món vừa kể.", en: "Share one way the family would like to prepare the seafood you just named." },
        prompt: { vi: 'Cua biển, ghẹ, tôm hùm hoặc bề bề (tôm tít) — những đặc sản hải sản nổi tiếng vùng vịnh Hạ Long, Quảng Ninh.', en: 'Sea crab, blue swimmer crab, lobster or mantis shrimp — famous seafood specialities of Hạ Long Bay, Quảng Ninh.' },
      },
    },
    'qt-c2': {
      local: {
        topic: 'Địa danh',
        q: { vi: 'Tính đến năm 2026, khoảng bao nhiêu kilômét hang động đã được khảo sát ở Phong Nha – Kẻ Bàng?', en: 'By 2026, roughly how many kilometres of caves had been surveyed at Phong Nha – Kẻ Bàng?' },
        act: { vi: "Tưởng tượng cả nhà đang thám hiểm hang động. Ai muốn góp một chi tiết mình tò mò quan sát.", en: "Imagine the family exploring a cave. Anyone who wants to can share one detail they would look for." },
        answer: {
          vi: 'Khoảng 259 km qua 473 hang, theo số liệu khảo sát năm 2026.',
          en: 'About 259 km across 473 caves, based on figures reported in 2026.',
        },
      },
      visitor: {
        topic: 'Văn hóa',
        q: { vi: 'Vĩ tuyến 17 ngày và đêm là một bộ phim kinh điển trong thời kỳ kháng chiến chống Mỹ. Bối cảnh phim diễn ra ở đâu?', en: '“Vĩ tuyến 17 ngày và đêm” (The 17th Parallel, Day and Night) is a classic film of the resistance war against the US. Where is it set?' },
        act: { vi: "Cùng nối một câu chuyện tưởng tượng bắt đầu bằng “Bên dòng Bến Hải…”.", en: "Build an imaginary story together that starts with “By the Bến Hải River…”." },
        answer: { vi: 'Đôi bờ sông Bến Hải (cầu Hiền Lương), Quảng Trị.', en: 'Both banks of the Bến Hải river (Hiền Lương bridge), Quảng Trị.' },
      },
    },
    'sl-c2': {
      local: {
        topic: 'Văn hóa',
        q: { vi: '“Người Thái có một điệu múa vòng tròn rất vui, thường nhảy trong các ngày lễ hội. Tên điệu múa là gì?”', en: 'The Thái people have a joyful circle dance for festival days. What is it called?' },
        act: { vi: "Ngồi tại chỗ, cùng thử một động tác tay hoặc một nhịp nhẹ gợi nhớ điệu xòe.", en: "While seated, try a hand movement or a gentle rhythm inspired by the xòe dance." },
        answer: { vi: 'Múa xòe (Nghệ thuật Xòe Thái, UNESCO ghi danh năm 2021).', en: 'Xòe dance (the Art of Xòe Thái, UNESCO-listed in 2021).' },
      },
      visitor: {
        topic: 'Địa danh',
        q: { vi: '“Có một cao nguyên nổi tiếng với đồi chè, rừng thông và mùa hoa ban trắng xóa. Tên cao nguyên là gì?”', en: 'A plateau famous for tea hills, pine forests and a season of white ban flowers. What is it called?' },
        act: { vi: "Cùng kể một điều bạn muốn ngắm nếu cả nhà đi Mộc Châu.", en: "Share something you would like to see if the family visited Mộc Châu." },
        answer: { vi: 'Cao nguyên Mộc Châu.', en: 'The Mộc Châu plateau.' },
      },
    },
  };

  const ROLES = ['local', 'visitor'];
  const ROLE_KEY = { local: 'canva.role.local', visitor: 'canva.role.visitor' };
  const TAB_KEY = { local: 'canva.tab.local', visitor: 'canva.tab.visitor' }; // short labels on the card's tabs
  const byId = id => document.getElementById(id);
  const lang = () => (window.GoiVietI18n ? window.GoiVietI18n.lang() : 'vi');
  const T = (key, vars) => (window.GoiVietI18n ? window.GoiVietI18n.t(key, vars) : key);
  const pick = value => (value ? value[lang()] || value.vi : '');
  const has = card => Boolean(card && Object.prototype.hasOwnProperty.call(CARDS, card.id));
  const roles = new Map();   // the side chosen for each card in this session
  const secretOpen = new Set();
  const roleOf = card => roles.get(card.id) || 'local';
  const entry = (card, role = roleOf(card)) => CARDS[card.id][role];

  function questionFor(card, role = roleOf(card)) { return has(card) && entry(card, role) ? pick(entry(card, role).q) : null; }
  function question(card) { return questionFor(card); }
  function topicFor(card, role = roleOf(card)) {
    return has(card) ? entry(card, role)?.topic : null;
  }
  function guidanceFor(card, role = roleOf(card)) {
    if (!has(card)) return null;
    const data = entry(card, role);
    const text = pick(data?.answer || data?.prompt);
    return text ? { text, label: T(data.answer ? 'canva.answer' : 'canva.conversationPrompt') } : null;
  }
  function secretFor(card, role = roleOf(card)) { return has(card) && entry(card, role)?.secret ? pick(entry(card, role).secret) : null; }
  const coverDescriptionsFor = (card, role = roleOf(card)) => (has(card) && entry(card, role)?.coverDescriptions && pick(entry(card, role).coverDescriptions)) || [];
  const coverDescriptions = card => coverDescriptionsFor(card);
  // The Canva activity for the chosen side.
  function activityFor(card, role = roleOf(card)) {
    if (!has(card) || !entry(card, role).act) return null;
    return { text: pick(entry(card, role).act), vi: entry(card, role).act.vi, role, kind: T('canva.roleActivity', { role: T(ROLE_KEY[role]) }) };
  }
  const activity = card => activityFor(card);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function setRole(card, role) {
    if (!ROLES.includes(role) || roleOf(card) === role) return;
    roles.set(card.id, role);
    window.FolkAudio?.playOptionTap?.();
    if (typeof window.onCanvaRoleChange === 'function') window.onCanvaRoleChange(card);
    render(card);
    window.GoiVietCardTable?.render(card);
    const button = document.querySelector(`[data-canva-role="${role}"]`);
    if (button) button.focus();
  }

  function roleSwitch(card) {
    const wrap = el('div', 'canva-roles');
    wrap.setAttribute('role', 'radiogroup');
    wrap.setAttribute('aria-label', T('canva.rolePrompt'));
    ROLES.forEach(role => {
      const button = el('button', 'canva-role', T(TAB_KEY[role]));
      button.type = 'button';
      button.setAttribute('aria-label', T(ROLE_KEY[role]));
      button.dataset.canvaRole = role;
      button.setAttribute('role', 'radio');
      const on = roleOf(card) === role;
      button.setAttribute('aria-checked', String(on));
      button.tabIndex = on ? 0 : -1;
      button.addEventListener('click', () => setRole(card, role));
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
        event.preventDefault();
        setRole(card, role === 'local' ? 'visitor' : 'local');
      });
      wrap.append(button);
    });
    return wrap;
  }

  function triggerCanvaVerdict(card, outcome, btn) {
    if (state.activeCard !== card || !setCardOutcome(outcome)) return;
    const row = btn.closest('.canva-verdict-row');
    if (row) {
      row.querySelectorAll('.canva-verdict-btn').forEach(b => {
        b.setAttribute('aria-pressed', String(b.dataset.canvaVerdict === outcome));
      });
    }
    if (typeof announceSR === 'function') {
      announceSR(T(outcome === 'correct' ? 'canva.verdictRightSR' : 'canva.verdictWrongSR'));
    }
  }

  // Shows (or removes) the Canva question face. Called by renderActiveCard and after a language change.
  function render(card, place = typeof getDeckPlace === 'function' ? getDeckPlace() : null) {
    const front = byId('cardFrontState');
    const questionEl = byId('cardQuestionText');
    if (!front || !questionEl) return false;
    const standard = [byId('cardOptionsList'), byId('cardHintBox'), byId('cardSelectHint')?.parentElement].filter(Boolean);
    const on = has(card);
    front.classList.toggle('is-canva-card', on);
    standard.forEach(node => { node.style.display = on ? 'none' : ''; });
    questionEl.classList.toggle('canva-question', on);
    byId('canvaCardTop')?.remove();
    byId('canvaCardBottom')?.remove();
    if (!on) return false;
    const data = entry(card);

    const top = el('div', 'canva-card-top');
    top.id = 'canvaCardTop';
    top.append(el('p', 'canva-prompt', T('canva.rolePrompt')), roleSwitch(card));
    questionEl.before(top);
    questionEl.textContent = pick(data.q);

    const bottom = el('div', 'canva-card-bottom');
    bottom.id = 'canvaCardBottom';
    if (data.secret) {
      const open = secretOpen.has(card.id);
      const box = el('div', 'canva-secret');
      const toggle = el('button', 'btn-lg btn-secondary canva-secret-toggle', T(open ? 'canva.secretHide' : 'canva.secretShow'));
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', String(open));
      const list = el('ol', 'canva-secret-list');
      list.hidden = !open;
      pick(data.secret).forEach(item => list.append(el('li', '', item)));
      toggle.addEventListener('click', () => {
        if (secretOpen.has(card.id)) secretOpen.delete(card.id); else secretOpen.add(card.id);
        render(card, place);
        byId('canvaCardBottom')?.querySelector('.canva-secret-toggle')?.focus();
      });
      box.append(toggle, list);
      bottom.append(box);
    }
    const guidance = guidanceFor(card);
    if (guidance) {
      const extras = el('div', 'canva-card-extras');
      const details = el('details', 'canva-hint');
      details.append(el('summary', '', guidance.label), el('p', '', guidance.text));
      extras.append(details);
      bottom.append(extras);
    }

    const actions = el('div', 'canva-card-actions');
    if (data.answer && window.GoiVietPlayMode?.isFestive()) {
      const verdictRow = el('div', 'canva-verdict-row');
      const label = el('span', 'canva-card-note', T('canva.verdictGroup'));
      label.id = 'canvaVerdictLabel';
      verdictRow.setAttribute('role', 'group');
      verdictRow.setAttribute('aria-labelledby', label.id);
      verdictRow.append(label);
      for (const [outcome, key, cls] of [
        ['correct', 'canva.verdictRight', 'is-right'],
        ['wrong', 'canva.verdictWrong', 'is-wrong'],
      ]) {
        const btn = el('button', `canva-verdict-btn ${cls}`, T(key));
        btn.type = 'button';
        btn.dataset.canvaVerdict = outcome;
        btn.setAttribute('aria-pressed', String(state.activeCardOutcome === outcome));
        btn.addEventListener('click', () => triggerCanvaVerdict(card, outcome, btn));
        verdictRow.append(btn);
      }
      actions.append(verdictRow);
    }
    const open = el('button', 'btn-lg btn-teal canva-open', T('canva.openActivity'));
    open.type = 'button';
    open.addEventListener('click', () => { if (typeof flipCardToBack === 'function') flipCardToBack(); });
    actions.append(open);
    bottom.append(actions);
    questionEl.after(bottom);
    return true;
  }

  window.GoiVietCanvaCards = { has, render, question, questionFor, topicFor, guidanceFor, secretFor, activity, activityFor, coverDescriptions, coverDescriptionsFor, role: roleOf, cards: Object.keys(CARDS) };
})();
