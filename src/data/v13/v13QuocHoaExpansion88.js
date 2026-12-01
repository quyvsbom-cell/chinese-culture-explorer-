(function () {
  "use strict";
  /* Chinese Culture Explorer v13.2 - Ca 07 (D3-C1, Goi 49-56): 88 Quoc Hoa Paintings (#73-#160) */
  var PAINTINGS_DATA = [
  {
    "id": "qh-073-lac-than-phu-do",
    "indexNum": 73,
    "titleVi": "Lạc Thần Phú Đồ",
    "titleEn": "Nymph of the Luo River",
    "titleZh": "洛神赋图",
    "artistZh": "顾恺之",
    "artistPinyin": "Gu Kaizhi",
    "artistVi": "Cố Khải Chi",
    "dynasty": "Đông Tấn (bản mô Tống)",
    "yearApprox": "tk. IV (bản Tống tk. XII)",
    "medium": "silk",
    "inkTechnique": "Cao cổ du ti miêu, thiết tuyến miêu, thiết sắc khoáng vật trên lụa",
    "dimensionsCm": "27.1 x 572.8",
    "museumHolding": "Bảo tàng Cố Cung Bắc Kinh",
    "tombstone": {
      "vi": "Trường quyển tự sự đầu tiên của hội họa cổ điển Trung Hoa, chuyển hóa bài phú lãng mạn của Tào Thực về cuộc kỳ ngộ bên sông Lạc thành chuỗi cảnh liên hoàn.",
      "en": "Earliest narrative handscroll in classical Chinese painting, translating Cao Zhi's poetic rhapsody on his encounter beside the Luo River into continuous pictorial episodes."
    },
    "brushworkAnatomy": {
      "vi": "Cố Khải Chi triển khai bút pháp cao cổ du ti miêu với nét mực mảnh đều, dẻo dai như sợi tơ xuân kéo dài trên nền lụa cổ. Đường viền y phục của Lạc Thần uốn lượn theo gió sông, tạo cảm giác phiêu dật nhẹ bẫng giữa không gian thần thoại. Bố cục trường quyển vận hành theo nguyên tắc dị thời đồng đồ: Tào Thực và Lạc Thần xuất hiện lặp lại nhiều lần từ phải sang trái, ngăn cách khéo léo bằng các dải đồi thấp, cụm tùng bách và mây lành. Tỷ lệ nhân vật lớn hơn núi non theo đúng đặc trưng sơ kỳ Lục Triều, khi sơn thủy còn đóng khung làm nền cho câu chuyện nhân vật. Bảng màu khoáng vật chu sa, thạch thanh và thạch lục được tô phẳng, tiết chế sắc độ để giữ nét mực làm trục thị giác chính.",
      "en": "Gu Kaizhi deploys the archaic gossamer-line technique, drawing continuous, tensile ink contours resembling unspun silk threads across aged silk. Flowing ribbons around the Luo River nymph billow smoothly, conveying weightless motion within a mythic setting. The handscroll follows a continuous narrative structure reading right to left, where Cao Zhi and the deity reappear across sequential scenes separated by low hills, pines, and auspicious clouds. Figures tower over mountains in accordance with Six Dynasties convention, where landscape elements serve as scenic dividers rather than dominant subjects. Flat washes of mineral cinnabar, azurite, and malachite remain restrained so the calligraphic line retains structural authority throughout the scroll."
    },
    "sealsAndColophons": [
      {
        "textZh": "乾隆御览之宝",
        "pinyin": "Qianlong yulan zhi bao",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Imperial inspection seal of Emperor Qianlong stamped at the upper opening of the Beijing scroll."
      },
      {
        "textZh": "石渠宝笈",
        "pinyin": "Shiqu baoji",
        "ownerVi": "Nội phủ triều Thanh",
        "noteEn": "Cataloging seal confirming inclusion in the Qing imperial painting inventory Shiqu Baoji."
      },
      {
        "textZh": "宣统御览之宝",
        "pinyin": "Xuantong yulan zhi bao",
        "ownerVi": "Thanh Phế Đế Phổ Nghi",
        "noteEn": "Late Qing imperial seal applied before the scroll left the Forbidden City and was later recovered."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 22,
        "yPct": 52,
        "titleVi": "Tào Thực ngoái nhìn bên bờ Lạc",
        "titleEn": "Cao Zhi Gazing Beside the Luo",
        "noteVi": "Nhân vật Tào Thực đứng cùng tùy tùng trên bờ đất cao, ánh mắt hướng về mặt nước mở màn cuộc gặp gỡ.",
        "noteEn": "Cao Zhi stands with his attendants on the riverbank, his gaze fixed toward the water to initiate the encounter."
      },
      {
        "xPct": 54,
        "yPct": 44,
        "titleVi": "Lạc Thần lướt sóng phiêu dật",
        "titleEn": "The Nymph Gliding on Waves",
        "noteVi": "Nét du ti miêu vẽ dải lụa bay ngược gió, làm nổi bật dáng đứng uyển chuyển như chim hồng kinh động.",
        "noteEn": "Gossamer-line drapery billows behind the deity, capturing her poised stance gliding over rippling currents."
      },
      {
        "xPct": 83,
        "yPct": 48,
        "titleVi": "Xa giá lục long rời cõi trần",
        "titleEn": "Six-Dragon Chariot Departing",
        "noteVi": "Sáu con rồng kéo cỗ xe mây đưa Lạc Thần khuất dạng giữa đoàn thủy quái và chim loan hộ giá.",
        "noteEn": "Six dragons pull the cloud chariot carrying the nymph away amid escorting water spirits and phoenixes."
      }
    ]
  },
  {
    "id": "qh-074-nu-su-cham-do",
    "indexNum": 74,
    "titleVi": "Nữ Sử Châm Đồ",
    "titleEn": "Admonitions of the Instructress to the Court Ladies",
    "titleZh": "女史箴图",
    "artistZh": "顾恺之",
    "artistPinyin": "Gu Kaizhi",
    "artistVi": "Cố Khải Chi",
    "dynasty": "Đông Tấn (bản mô Đường)",
    "yearApprox": "tk. IV (bản Đường tk. VI-VIII)",
    "medium": "silk",
    "inkTechnique": "Xuân tàm thổ ti miêu, thiết sắc cổ đạm trên lụa",
    "dimensionsCm": "24.8 x 348.2",
    "museumHolding": "Bảo tàng Anh, London",
    "tombstone": {
      "vi": "Trường quyển minh họa bài châm ngôn cung đình của Trương Hoa, lưu giữ chín trong mười hai phân đoạn gốc với kỹ pháp truyền thần kinh điển của Cố Khải Chi.",
      "en": "Courtly didactic handscroll illustrating Zhang Hua's poem, preserving nine of the original twelve scenes with Gu Kaizhi's celebrated spirit-resonance portraiture."
    },
    "brushworkAnatomy": {
      "vi": "Tác phẩm phô diễn bút pháp xuân tàm thổ ti miêu ở mức chuẩn mực cao nhất: mỗi đường nét thanh mảnh, đều lực, không lộ đầu mối khởi bút hay thu bút, tạo nhịp điệu khoan thai trang nhã. Cố Khải Chi tuân thủ thuyết dĩ hình tả thần, tập trung đặc tả ánh mắt, khóe miệng và cử chỉ bàn tay để bộc lộ nội tâm nhân vật thay vì tô bóng khối nổi. Không gian hầu như bỏ trống nền lụa trơn, chỉ xen kẽ các đoạn chữ khải chép lời châm ngôn của Trương Hoa để phân tách chín cảnh rời. Đặc biệt, phân đoạn núi non với thợ săn giương nỏ và chim hạc bay vòng đánh dấu bước thử nghiệm phối cảnh sơ khai giữa núi đá và nhân vật. Màu chu sa, son đào và lục khoáng được dặm mỏng vào dải áo, tạo độ tương phản ấm áp với nền lụa ngả nâu trầm.",
      "en": "The scroll exemplifies the spring-silkworm-spinning-silk line, where every stroke maintains uniform tensile fineness without visible brush starts or stops, producing dignified cadence. Following his doctrine of transmitting spirit through form, Gu Kaizhi concentrates psychological expression in subtle eye contact, hand gestures, and leaning postures rather than chiaroscuro modeling. Blank silk ground dominates the background, punctuated only by regular-script transcriptions of Zhang Hua's verses dividing the nine surviving episodes. The mountain vignette with a kneeling hunter aiming a crossbow marks an early compositional experiment balancing rocky peaks with human scale. Thin mineral washes of vermilion, ochre, and green accent sashes against the darkened silk."
    },
    "sealsAndColophons": [
      {
        "textZh": "弘文之印",
        "pinyin": "Hongwen zhi yin",
        "ownerVi": "Hoằng Văn Quán triều Đường",
        "noteEn": "Early Tang dynasty imperial academy seal verifying eighth-century court provenance."
      },
      {
        "textZh": "乾隆宸翰",
        "pinyin": "Qianlong chenhan",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Seal accompanying Emperor Qianlong's handwritten colophon and ink orchid painting appended to the scroll."
      },
      {
        "textZh": "项元汴印",
        "pinyin": "Xiang Yuanbian yin",
        "ownerVi": "Hạng Nguyên Biện (nhà sưu tập Minh)",
        "noteEn": "Collector seal of Ming connoisseur Xiang Yuanbian, who treasured the scroll in his Tianlai Pavilion."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 16,
        "yPct": 50,
        "titleVi": "Phùng Chiêu Nghi chắn gấu cứu vua",
        "titleEn": "Lady Feng Blocking the Bear",
        "noteVi": "Cảnh mở đầu kịch tính khi Phùng Chiêu Nghi bước lên đối diện con gấu đen để che chở Hán Nguyên Đế.",
        "noteEn": "Dramatic opening scene where Lady Feng steps fearlessly before a lunging bear to shield Emperor Yuan."
      },
      {
        "xPct": 52,
        "yPct": 55,
        "titleVi": "Cảnh trang điểm trước gương đồng",
        "titleEn": "Toilette Scene at the Bronze Mirror",
        "noteVi": "Hai cung nữ ngồi bên hộp sơn mài tròn, gương đồng đặt nghiêng tạo bố cục đối xứng đầy tinh tế.",
        "noteEn": "Two court ladies sit beside lacquer cosmetic boxes, angled around a bronze mirror in balanced symmetry."
      },
      {
        "xPct": 86,
        "yPct": 48,
        "titleVi": "Nữ Sử cầm bút ghi chép châm ngôn",
        "titleEn": "Instructress Recording Admonitions",
        "noteVi": "Nữ quan đứng thẳng lưng cầm bút lông và quyển lụa, khép lại trường quyển bằng hình ảnh lễ giáo.",
        "noteEn": "The upright court instructress holds brush and scroll, closing the sequence with calm moral authority."
      }
    ]
  },
  {
    "id": "qh-075-du-xuan-do",
    "indexNum": 75,
    "titleVi": "Du Xuân Đồ",
    "titleEn": "Strolling About in Spring",
    "titleZh": "游春图",
    "artistZh": "展子虔",
    "artistPinyin": "Zhan Ziqian",
    "artistVi": "Triển Tử Kiền",
    "dynasty": "Tùy",
    "yearApprox": "khoảng 581-618",
    "medium": "silk",
    "inkTechnique": "Thanh lục sơn thủy sơ kỳ, câu tuyến điền sắc, phấn điểm hoa đào",
    "dimensionsCm": "43.0 x 80.5",
    "museumHolding": "Bảo tàng Cố Cung Bắc Kinh",
    "tombstone": {
      "vi": "Bức tranh sơn thủy độc lập cổ nhất còn tồn tại của hội họa Trung Hoa, giải phóng cảnh quan khỏi vai trò phông nền để đặt thiên nhiên làm nhân vật trung tâm.",
      "en": "Oldest surviving independent landscape scroll in Chinese painting, freeing mountains and rivers from narrative backdrop status to make nature the primary subject."
    },
    "brushworkAnatomy": {
      "vi": "Triển Tử Kiền phá vỡ tỷ lệ Lục Triều khi thu nhỏ nhân vật, ngựa và thuyền mộc về kích thước hợp lý giữa không gian núi sông rộng mở, đạt đến chuẩn mực xa gần hợp lý. Đường nét câu lặc vẽ sườn núi mảnh và linh hoạt, hầu như chưa dùng thuân pháp mà tạo độ chập chùng bằng cách chồng lớp sắc thạch thanh, thạch lục và nê kim. Mặt hồ chiếm phần lớn trung cảnh, được vẽ bằng những nét sóng mảnh gợn ngang nối liền hai bờ xuân. Các khóm cây tùng, liễu rủ và hoa đào điểm trắng bằng phấn chì rải dọc triền đồi, gợi sức sống mùa xuân ấm áp. Bố cục mở rộng theo chiều ngang với góc nhìn từ trên cao đưa mắt người xem trượt theo kỵ sĩ qua cầu gỗ sang bờ bên kia.",
      "en": "Zhan Ziqian breaks Six Dynasties scale conventions by reducing riders, boats, and pavilions to believable proportions within an expansive river valley, achieving coherent spatial recession. Mountain ridges rely on slender, sinuous ink outlines rather than developed texture strokes, gaining depth through layered washes of mineral azurite, malachite, and touches of gold. A broad expanse of water anchors the midground, rendered with fine horizontal ripple lines bridging opposite shores. Pines, weeping willows, and lead-white peach blossoms dot the hillsides, evoking early spring warmth. The elevated horizontal perspective guides the eye smoothly from horsemen crossing a wooden bridge toward distant mist-veiled peaks."
    },
    "sealsAndColophons": [
      {
        "textZh": "展子虔游春图",
        "pinyin": "Zhan Ziqian Youchun tu",
        "ownerVi": "Tống Huy Tông Triệu Cát",
        "noteEn": "Six-character title inscription in Slender Gold calligraphy written by Emperor Huizong on the front silk."
      },
      {
        "textZh": "宣和中秘",
        "pinyin": "Xuanhe zhongbi",
        "ownerVi": "Nội phủ Bắc Tống",
        "noteEn": "Northern Song imperial collection seal from the Xuanhe reign confirming early court cataloging."
      },
      {
        "textZh": "张伯驹珍藏印",
        "pinyin": "Zhang Boju zhencang yin",
        "ownerVi": "Trương Bá Câu (nhà sưu tập cận đại)",
        "noteEn": "Seal of collector Zhang Boju, who sold his residence in 1946 to keep the scroll in China before donating it."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 24,
        "yPct": 64,
        "titleVi": "Đoàn kỵ sĩ du xuân qua cầu gỗ",
        "titleEn": "Spring Riders Crossing the Bridge",
        "noteVi": "Nhóm du khách cưỡi ngựa đi theo con đường ven núi hướng về chiếc cầu ván bắc ngang khe suối.",
        "noteEn": "Travelers on horseback follow the mountain path toward a timber bridge spanning an inlet."
      },
      {
        "xPct": 50,
        "yPct": 46,
        "titleVi": "Thuyền du ngoạn giữa mặt hồ rộng",
        "titleEn": "Pleasure Boat on Open Water",
        "noteVi": "Con thuyền nhỏ chở khách thưởng ngoạn nổi bật trên nền nước phẳng, làm thước đo chiều sâu không gian.",
        "noteEn": "A small boat carrying sightseers glides across open water, calibrating the vast scale of the bay."
      },
      {
        "xPct": 78,
        "yPct": 34,
        "titleVi": "Đình viện ẩn hiện dưới rặng đào xanh",
        "titleEn": "Courtyard Amid Blossoming Slopes",
        "noteVi": "Cụm kiến trúc mái ngói nép trong hẻm núi thạch lục, điểm xuyết những chấm trắng hoa đào nở rộ.",
        "noteEn": "A walled pavilion complex nestles within malachite ridges speckled with white spring blossoms."
      }
    ]
  },
  {
    "id": "qh-076-bo-lien-do",
    "indexNum": 76,
    "titleVi": "Bộ Liễn Đồ",
    "titleEn": "Emperor Taizong Receiving the Tibetan Envoy",
    "titleZh": "步辇图",
    "artistZh": "阎立本",
    "artistPinyin": "Yan Liben",
    "artistVi": "Diêm Lập Bản",
    "dynasty": "Đường (bản mô Tống)",
    "yearApprox": "641",
    "medium": "silk",
    "inkTechnique": "Thiết tuyến miêu, chu sa trọng thái, khắc họa chân dung lịch sử",
    "dimensionsCm": "38.5 x 129.6",
    "museumHolding": "Bảo tàng Cố Cung Bắc Kinh",
    "tombstone": {
      "vi": "Ký sự hội họa ghi lại buổi tiếp kiến lịch sử năm Trinh Quán thứ 15 khi Đường Thái Tông tiếp sứ giả Thổ Phồn Lộc Đông Tán đến cầu hôn Công chúa Văn Thành.",
      "en": "Historical court painting recording the 641 CE audience in which Emperor Taizong received Tibetan envoy Gar Tongtsen seeking Princess Wencheng in marriage."
    },
    "brushworkAnatomy": {
      "vi": "Diêm Lập Bản lược bỏ hoàn toàn phông cảnh kiến trúc, đặt mười ba nhân vật trực tiếp lên nền lụa trống để dồn toàn bộ sức nặng vào đối thoại ngoại giao giữa hai nhóm phải và trái. Bên phải, Đường Thái Tông ngồi vững chãi trên bộ liễn do chín cung nữ khiêng đỡ, gương mặt điềm tĩnh, dáng ngồi khoan thai làm điểm neo thị giác. Bên trái, ba nhân vật đứng thẳng thành hàng dọc tạo nhịp tĩnh đối lập với chuyển động uốn lượn của đoàn cung nữ cầm lọng và quạt lông. Nét thiết tuyến miêu chắc khỏe, sắc gọn vẽ nếp áo gấm hoa văn vòng tròn đặc trưng Thổ Phồn trên người sứ giả Lộc Đông Tán. Sắc đỏ chu sa của lễ quan dẫn đường, sắc trắng áo bào nhà vua và sắc nâu trầm của sứ giả tạo nên tam giác màu sắc rõ ràng, phân định tức thì địa vị từng nhân vật.",
      "en": "Yan Liben eliminates architectural setting altogether, placing thirteen figures directly against bare silk to focus attention on the diplomatic encounter between right and left groups. On the right, Emperor Taizong sits composed atop a sedan chair carried by nine palace attendants, anchoring the scroll with calm authority. On the left, three standing officials form a vertical counterpoint to the curving rhythm of attendants holding canopies and feather fans. Firm iron-wire ink lines trace the patterned brocade robe of Tibetan envoy Gar Tongtsen, capturing his weathered features and respectful posture. Vermilion court robes, the emperor's pale tunic, and the envoy's darker brocade establish a crisp chromatic hierarchy."
    },
    "sealsAndColophons": [
      {
        "textZh": "贞观十五年",
        "pinyin": "Zhenguan shiwu nian",
        "ownerVi": "Chương Bá Đoan (đề bạt triều Tống)",
        "noteEn": "Song dynasty seal-script colophon recording the fifteenth year of the Zhenguan reign and the historical marriage alliance."
      },
      {
        "textZh": "石渠宝笈",
        "pinyin": "Shiqu baoji",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Qing imperial inventory seal documenting the painting's preservation in the Forbidden City collection."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 72,
        "yPct": 50,
        "titleVi": "Đường Thái Tông trên kiệu bộ liễn",
        "titleEn": "Emperor Taizong on the Sedan Chair",
        "noteVi": "Hoàng đế Lý Thế Dân vận thường phục giản dị, ánh mắt điềm đạm toát lên uy nghi bậc minh quân Thịnh Đường.",
        "noteEn": "Emperor Li Shimin wears an understated informal robe, projecting serene imperial poise."
      },
      {
        "xPct": 24,
        "yPct": 52,
        "titleVi": "Sứ giả Thổ Phồn Lộc Đông Tán",
        "titleEn": "Tibetan Envoy Gar Tongtsen",
        "noteVi": "Lộc Đông Tán khoác áo gấm họa tiết chim muông liên châu, chắp tay cúi mình với thần thái cơ trí và cung kính.",
        "noteEn": "Gar Tongtsen wears a pearl-roundel brocade robe, clasping his hands with alert and deferential composure."
      },
      {
        "xPct": 86,
        "yPct": 44,
        "titleVi": "Cung nữ nâng lọng hoa và quạt lông",
        "titleEn": "Attendants Holding Canopy and Fans",
        "noteVi": "Nhóm cung nữ búi tóc cao, dáng đi mềm mại nâng đỡ kiệu gỗ và lọng che, tạo chuyển động uyển chuyển cho nửa phải.",
        "noteEn": "High-coiffed attendants lift the sedan poles and tall canopy, lending graceful motion to the right half."
      }
    ]
  },
  {
    "id": "qh-077-dao-luyen-do",
    "indexNum": 77,
    "titleVi": "Đảo Luyện Đồ",
    "titleEn": "Court Ladies Preparing Newly Woven Silk",
    "titleZh": "捣练图",
    "artistZh": "张萱",
    "artistPinyin": "Zhang Xuan",
    "artistVi": "Trương Huyên",
    "dynasty": "Đường (bản mô Tống Huy Tông)",
    "yearApprox": "tk. VIII (bản mô đầu tk. XII)",
    "medium": "silk",
    "inkTechnique": "Công bút trọng thái, du ti miêu, điểm kim hoa văn gấm lụa",
    "dimensionsCm": "37.0 x 145.3",
    "museumHolding": "Bảo tàng Mỹ thuật Boston",
    "tombstone": {
      "vi": "Bản mô trác tuyệt do Tống Huy Tông thực hiện theo nguyên tác của Trương Huyên, khắc họa ba công đoạn giã lụa, se chỉ và là lụa của mười hai phụ nữ quý tộc đời Đường.",
      "en": "Superb Northern Song copy by Emperor Huizong after Zhang Xuan, portraying twelve Tang court women pounding, sewing, and ironing newly woven silk."
    },
    "brushworkAnatomy": {
      "vi": "Bố cục trường quyển chia thành ba cụm lao động nối tiếp từ phải sang trái nhưng liên kết chặt chẽ bằng hướng nhìn và động tác cơ thể. Cụm đầu gồm bốn phụ nữ giã chày gỗ quanh máng đá với thế đứng xoay vòng nhịp nhàng; cụm giữa lắng lại ở tư thế ngồi khâu và quạt than; cụm cuối vươn dài theo tấm lụa trắng căng thẳng đang được là phẳng. Nét bút công bút mảnh sắc, mềm mại mô tả chuẩn xác vẻ đầy đặn phúc hậu theo thẩm mỹ Thịnh Đường. Điểm sáng kỹ thuật nằm ở hiệu ứng xuyên thấu của tấm khăn voan mỏng phủ vai và lớp lụa trắng căng giữa bốn người, nơi màu mực và phấn trắng được xử lý nhiều lớp tinh vi. Bảng màu rực rỡ gồm chu sa, lục ngọc, vàng thư và hoa văn gấm điểm kim giữ nguyên vẻ lộng lẫy cung đình dù miêu tả công việc thủ công.",
      "en": "The handscroll divides into three sequential labor groups reading right to left, unified through directional gazes and rhythmic posture. Four women pound silk around a wooden trough at the right; a quieter middle pair sews and fans glowing embers; the left group stretches a luminous bolt of white silk for ironing. Fine meticulous ink lines capture the full-figured grace favored during High Tang court culture. Technical mastery shines in the translucent gauze scarves draped over shoulders and the taut white silk sheet, rendered through delicate multi-layered mineral white and subtle ink shading. Rich vermilion, malachite, ochre, and gold-accented brocade motifs lend courtly splendor to everyday textile craft."
    },
    "sealsAndColophons": [
      {
        "textZh": "天水摹张萱捣练图",
        "pinyin": "Tianshui mo Zhang Xuan Daolian tu",
        "ownerVi": "Kim Chương Tông Hoàn Nhan Cảnh",
        "noteEn": "Title inscription by Emperor Zhangzong of Jin attributing this copy to Northern Song Emperor Huizong (Tianshui)."
      },
      {
        "textZh": "明昌御览",
        "pinyin": "Mingchang yulan",
        "ownerVi": "Nội phủ triều Kim",
        "noteEn": "Imperial inspection seal of the Jin dynasty Mingchang reign stamped along the mounting border."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 82,
        "yPct": 52,
        "titleVi": "Nhóm bốn phụ nữ giã lụa",
        "titleEn": "Four Women Pounding Silk",
        "noteVi": "Bốn nhân vật cầm chày gỗ theo các góc độ khác nhau quanh máng giã, một người vừa vén tay áo vừa ngoái nhìn.",
        "noteEn": "Four figures wield wooden pestles at varied angles around the trough, one pausing to adjust her sleeve."
      },
      {
        "xPct": 50,
        "yPct": 60,
        "titleVi": "Cung nữ ngồi quạt lò than hồng",
        "titleEn": "Attendant Fanning the Brazier",
        "noteVi": "Cô gái trẻ ngồi trên ghế thấp cầm quạt tròn, nghiêng mặt tránh hơi nóng từ lò than làm bàn là.",
        "noteEn": "A young attendant sits on a low stool fanning embers, turning her cheek slightly away from the heat."
      },
      {
        "xPct": 20,
        "yPct": 54,
        "titleVi": "Căng lụa là phẳng và bé gái nhìn lén",
        "titleEn": "Ironing Silk and Peeking Child",
        "noteVi": "Tấm lụa trắng kéo nghiêng tạo đường chéo mạnh mẽ, bên dưới là bé gái tò mò cúi đầu nhìn qua mặt lụa.",
        "noteEn": "The diagonal white silk sheet creates dynamic tension while a curious young girl peers underneath."
      }
    ]
  },
  {
    "id": "qh-078-quac-quoc-phu-nhan-du-xuan-do",
    "indexNum": 78,
    "titleVi": "Quắc Quốc Phu Nhân Du Xuân Đồ",
    "titleEn": "Lady Guoguo's Spring Outing",
    "titleZh": "虢国夫人游春图",
    "artistZh": "张萱",
    "artistPinyin": "Zhang Xuan",
    "artistVi": "Trương Huyên",
    "dynasty": "Đường (bản mô Tống)",
    "yearApprox": "tk. VIII (bản mô tk. XII)",
    "medium": "silk",
    "inkTechnique": "Công bút thiết sắc, tam bạch pháp, tuyến miêu uyển chuyển trên lụa",
    "dimensionsCm": "51.8 x 148.0",
    "museumHolding": "Bảo tàng tỉnh Liêu Ninh",
    "tombstone": {
      "vi": "Bức tranh mô tả đoàn kỵ mã tám con ngựa và chín nhân vật thuộc phủ Quắc Quốc Phu Nhân (chị gái Dương Quý Phi) du ngoạn tiết xuân tại Trường An.",
      "en": "Court painting depicting eight horses and nine riders from the household of Lady Guoguo, elder sister of Yang Guifei, riding out for a spring excursion in Chang'an."
    },
    "brushworkAnatomy": {
      "vi": "Trương Huyên chọn cách lược bỏ hoàn toàn cây cỏ, đường sá và cung điện, để tám tuấn mã cùng chín kỵ sĩ di chuyển tự do trên nền lụa trơn, gợi cảm giác không khí mùa xuân qua chính nhịp vó ngựa khoan thai và trang phục nhẹ nhàng. Bố cục sắp xếp theo hình thoi lỏng lẻo: ba kỵ sĩ dẫn đường ở bên trái tạo mũi tiến, hai phu nhân song hành ở trung tâm thu hút trọng tâm thị giác, và bốn nhân vật khép đuôi tạo nhịp hồi lưu. Nét bút mảnh dẻ, đều đặn phác họa từng đường cong lưng ngựa béo tròn kiểu Đường mã và nếp váy lụa rủ mềm trên yên gấm. Kỹ thuật tô mặt tam bạch pháp (chấm trắng trán, sống mũi, cằm) phối hợp cùng màu đỏ son, xanh lục, tím nhạt và trắng ngà mang lại độ trong trẻo, tươi sáng hiếm thấy trong tranh nhân vật cổ.",
      "en": "Zhang Xuan omits trees, roads, and architecture entirely, setting eight horses and nine riders across unadorned silk so the season emerges solely from relaxed riding posture and airy attire. The composition forms a buoyant diamond cadence: three vanguard riders establish forward pace at left, two noblewomen riding abreast command the center, and four trailing riders balance the rear. Delicate, even ink lines describe plump Tang steeds and supple silk skirts draped over patterned saddles. Traditional three-white facial highlighting pairs with crisp mineral vermilion, celadon green, soft violet, and ivory washes to impart luminous clarity without heavy visual weight."
    },
    "sealsAndColophons": [
      {
        "textZh": "天水摹张萱虢国夫人游春图",
        "pinyin": "Tianshui mo Zhang Xuan Guoguo furen youchun tu",
        "ownerVi": "Kim Chương Tông Hoàn Nhan Cảnh",
        "noteEn": "Jin imperial title inscription attributing this Song copy to Emperor Huizong's academy."
      },
      {
        "textZh": "明昌宝玩",
        "pinyin": "Mingchang baowan",
        "ownerVi": "Nội phủ triều Kim",
        "noteEn": "Imperial appreciation seal of the Mingchang era authenticating its northern court transmission."
      },
      {
        "textZh": "石渠宝笈",
        "pinyin": "Shiqu baoji",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Qing palace catalog seal placed prior to the scroll's eventual transfer to Shenyang."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 22,
        "yPct": 54,
        "titleVi": "Nữ kỵ sĩ cải nam trang dẫn đầu",
        "titleEn": "Vanguard Rider in Male Attire",
        "noteVi": "Một trong ba người mở đường mặc áo bào nam màu đỏ son, phản ánh phong trào nữ giới quý tộc mặc nam phục thời Đường.",
        "noteEn": "A leading rider wears a vermilion male robe, reflecting the High Tang court fashion for cross-dressing on horseback."
      },
      {
        "xPct": 50,
        "yPct": 48,
        "titleVi": "Hai phu nhân sóng bước trung tâm",
        "titleEn": "Central Pair of Noblewomen",
        "noteVi": "Hai nữ chủ nhân cưỡi ngựa hồng và ngựa trắng đi sóng đôi, gương mặt điềm tĩnh, trang điểm thanh nhã không phô trương.",
        "noteEn": "Two noblewomen ride abreast on bay and white horses, displaying composed expressions and understated elegance."
      },
      {
        "xPct": 78,
        "yPct": 56,
        "titleVi": "Nhũ mẫu bế bé gái trên lưng ngựa",
        "titleEn": "Nursemaid Holding a Child",
        "noteVi": "Nhân vật phía sau ôm đứa trẻ nhỏ trước yên ngựa, hai nữ tỳ kề bên giữ nhịp cho toàn đoàn du xuân.",
        "noteEn": "A rear attendant cradles a young girl in front of her saddle, flanked by two maids completing the procession."
      }
    ]
  },
  {
    "id": "qh-079-tram-hoa-si-nu-do",
    "indexNum": 79,
    "titleVi": "Trâm Hoa Sĩ Nữ Đồ",
    "titleEn": "Court Ladies Adorning Their Hair with Flowers",
    "titleZh": "簪花仕女图",
    "artistZh": "周昉",
    "artistPinyin": "Zhou Fang",
    "artistVi": "Chu Phảng",
    "dynasty": "Trung Đường",
    "yearApprox": "khoảng 780-810",
    "medium": "silk",
    "inkTechnique": "Du ti miêu, công bút trọng thái, kỹ pháp vẽ sa mỏng xuyên thấu",
    "dimensionsCm": "46.0 x 180.0",
    "museumHolding": "Bảo tàng tỉnh Liêu Ninh",
    "tombstone": {
      "vi": "Tuyệt phẩm tranh sĩ nữ thời Trung Đường của Chu Phảng, đặc tả năm quý phụ cùng một thị nữ trong vườn thượng uyển với búi tóc cài hoa mẫu đơn và áo sa mỏng trong suốt.",
      "en": "Mid-Tang court-lady masterpiece attributed to Zhou Fang, portraying five noblewomen and an attendant in a palace garden wearing floral hairpieces and sheer gauze."
    },
    "brushworkAnatomy": {
      "vi": "Chu Phảng tổ chức bố cục dàn ngang chậm rãi gồm sáu nhân vật cao lớn xếp trải trên nền lụa sẫm, điểm xuyết bằng hai chú chó cảnh, một con sếu trắng và cụm hoa mộc lan bên tảng đá Thái Hồ. Nét bút du ti miêu mềm mại, trôi chảy vẽ nếp váy dài quét đất và dải lụa uốn cong nhịp nhàng theo bước đi khoan thai. Đỉnh cao kỹ thuật nằm ở cách thể hiện tấm áo sa mỏng màu trắng đục phủ lên bờ vai trần và váy đỏ: họa sĩ dùng mực loãng kết hợp phấn trắng tô nhiều lớp mỏng, điểm họa tiết hoa kim tuyến để da thịt ẩn hiện tự nhiên dưới lớp vải. Gương mặt bầu bĩnh, lông mày lá liễu ngắn và ánh mắt trầm lắng khắc họa trọn vẹn vẻ ung dung xen lẫn nỗi tịch mịch trong thâm cung Trung Đường.",
      "en": "Zhou Fang arranges six stately figures across an unhurried horizontal expanse of darkened silk, accented by two lapdogs, a white crane, and a magnolia bush beside a garden rock. Fluid gossamer-line ink contours trace floor-length skirts and looping ribbons that sway with slow, measured steps. The supreme technical feat lies in the translucent gauze capes draped over bare shoulders and crimson skirts: layered pale washes and white pigment dotted with floral motifs allow flesh tones to glow subtly beneath the fabric. Full cheeks, short moth-like eyebrows, and pensive gazes evoke both aristocratic splendor and the quiet isolation of mid-Tang palace life."
    },
    "sealsAndColophons": [
      {
        "textZh": "绍兴",
        "pinyin": "Shaoxing",
        "ownerVi": "Tống Cao Tông Triệu Cấu",
        "noteEn": "Southern Song imperial Shaoxing reign seal stamped at the painting's lower edge."
      },
      {
        "textZh": "乾隆御览之宝",
        "pinyin": "Qianlong yulan zhi bao",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Emperor Qianlong's inspection seal confirming its Qing palace registry."
      },
      {
        "textZh": "安仪周家珍藏",
        "pinyin": "An Yizhou jia zhencang",
        "ownerVi": "An Kỳ (nhà sưu tập đầu Thanh)",
        "noteEn": "Collection seal of early Qing connoisseur An Qi, who recorded the scroll in his treatise Moyuan Huiguan."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 16,
        "yPct": 50,
        "titleVi": "Quý phụ cầm phất trần đùa chó cảnh",
        "titleEn": "Noblewoman Teasing a Lapdog",
        "noteVi": "Nhân vật bên trái tay cầm phất trần đuôi ngựa, cúi mắt nhìn chú chó nhỏ nhảy chồm tạo điểm khởi đầu sinh động.",
        "noteEn": "The leftmost lady holds a horsetail flywhisk, glancing down at a playful lapdog to open the scene."
      },
      {
        "xPct": 52,
        "yPct": 44,
        "titleVi": "Quý phụ cài hoa mẫu đơn dưới lớp sa mỏng",
        "titleEn": "Peony Hairpiece and Sheer Gauze",
        "noteVi": "Kỹ pháp vẽ vải sa xuyên thấu phô bày rõ bờ vai và cánh tay dưới lớp áo lưới điểm hoa vàng tinh xảo.",
        "noteEn": "Translucent gauze technique reveals shoulders and arms softly beneath gold-patterned sheer silk."
      },
      {
        "xPct": 85,
        "yPct": 54,
        "titleVi": "Hạc trắng và quý phụ bắt bướm",
        "titleEn": "White Crane and Butterfly",
        "noteVi": "Quý phụ bên phải nâng nhẹ tay cầm con bướm nhỏ bên cạnh chim sếu đang sải bước, cân bằng nhịp điệu toàn cuộn.",
        "noteEn": "At far right, a lady gently holds a butterfly near a striding crane, closing the horizontal rhythm."
      }
    ]
  },
  {
    "id": "qh-080-ngu-nguu-do",
    "indexNum": 80,
    "titleVi": "Ngũ Ngưu Đồ",
    "titleEn": "Five Oxen",
    "titleZh": "五牛图",
    "artistZh": "韩滉",
    "artistPinyin": "Han Huang",
    "artistVi": "Hàn Hoàng",
    "dynasty": "Trung Đường",
    "yearApprox": "khoảng 723-787",
    "medium": "paper",
    "inkTechnique": "Thô bút câu tuyến, tiêu mặc điểm nhãn, đạm thái trên giấy ma cổ",
    "dimensionsCm": "20.8 x 139.8",
    "museumHolding": "Bảo tàng Cố Cung Bắc Kinh",
    "tombstone": {
      "vi": "Tác phẩm hội họa trên giấy cổ nhất còn nguyên vẹn của Trung Quốc, do tể tướng nhà Đường Hàn Hoàng vẽ năm con trâu với năm tư thế và cá tính hoàn toàn khác biệt.",
      "en": "Oldest surviving Chinese painting on paper, painted by Tang chancellor Han Huang depicting five oxen in distinct postures and temperaments."
    },
    "brushworkAnatomy": {
      "vi": "Khác với nét du ti miêu mềm mại của tranh cung đình, Hàn Hoàng sử dụng ngòi bút thô khỏe, hơi khô trên chất liệu giấy ma cổ có độ thấm mực cao, tạo nên đường viền gân guốc bám sát khung xương và bắp thịt loài vật. Năm con trâu được xếp dàn hàng ngang trên nền giấy bỏ trống hoàn toàn, chỉ điểm đúng một bụi gai nhỏ bên phải để con trâu đầu tiên cọ sừng. Mỗi con mang một góc nhìn giải phẫu khác nhau: đi nghiêng, ngoái đầu, nhìn thẳng chính diện, ngẩng cổ rống và bước thong thả, tránh tuyệt đối sự lặp lại đơn điệu. Phần sống mũi, hốc mắt và mí mắt được nhấn bằng mực đặc kết hợp lớp màu nâu vàng, xám lam loang nhẹ tạo cảm giác khối thể chân thực. Chính sự tiết chế bối cảnh khiến sức nặng hình thể và thần thái nhẫn nại của bầy trâu trở nên nổi bật tuyệt đối.",
      "en": "Departing from sleek courtly outlines, Han Huang wields a robust, slightly dry brush on absorbent hemp paper, laying down muscular contours that hug skeletal structure and heavy hide. Five oxen proceed across an empty paper ground punctuated only by a single thorny shrub at far right where the first ox scratches its neck. Each animal occupies a distinct anatomical angle—striding in profile, turning back, facing dead-on, bellowing upward, and ambling forward—preventing visual monotony. Concentrated black ink accents the muzzles, horns, and expressive eyes, while diluted ochre and slate washes build convincing sculptural volume without cluttering the background."
    },
    "sealsAndColophons": [
      {
        "textZh": "赵孟頫跋",
        "pinyin": "Zhao Mengfu ba",
        "ownerVi": "Triệu Mạnh Phủ (triều Nguyên)",
        "noteEn": "Three celebrated colophons by Yuan master Zhao Mengfu praising the scroll as a rare surviving Tang treasure."
      },
      {
        "textZh": "乾隆御题",
        "pinyin": "Qianlong yuti",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Imperial poetic inscription and seals added by Emperor Qianlong above the oxen."
      },
      {
        "textZh": "项子京家珍藏",
        "pinyin": "Xiang Zijing jia zhencang",
        "ownerVi": "Hạng Nguyên Biện (triều Minh)",
        "noteEn": "Seal of Ming collector Xiang Yuanbian recording the scroll's passage through his famed family gallery."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 86,
        "yPct": 52,
        "titleVi": "Trâu đầu cọ cổ vào bụi gai",
        "titleEn": "First Ox Scratching Against Thorns",
        "noteVi": "Con trâu bên phải cúi đầu cọ sừng vào bụi gai đỏ nhỏ, mở đầu nhịp điệu tự nhiên đầy sinh khí.",
        "noteEn": "The rightmost ox lowers its head to rub against a thorny bush, initiating a lifelike rural rhythm."
      },
      {
        "xPct": 50,
        "yPct": 50,
        "titleVi": "Trâu chính diện ánh mắt trầm tĩnh",
        "titleEn": "Frontal Ox with Calm Gaze",
        "noteVi": "Con trâu ở giữa hướng thẳng mặt về phía người xem, đôi mắt mực đặc và cặp sừng cân xứng tạo điểm nhấn trung tâm.",
        "noteEn": "The central ox faces directly outward, its dark ink eyes and balanced horns anchoring the entire scroll."
      },
      {
        "xPct": 16,
        "yPct": 54,
        "titleVi": "Trâu khoác dây cương đỏ bước đi",
        "titleEn": "Bridled Ox Striding Left",
        "noteVi": "Con trâu cuối cùng mang dây mũi đỏ, bước chậm rãi về bên trái với vẻ thuần hậu, khép lại trường quyển.",
        "noteEn": "The leftmost ox wears a red nose-cord and walks steadily forward, bringing the frieze to a measured close."
      }
    ]
  },
  {
    "id": "qh-081-chieu-da-bach-do",
    "indexNum": 81,
    "titleVi": "Chiếu Dạ Bạch Đồ",
    "titleEn": "Night-Shining White",
    "titleZh": "照夜白图",
    "artistZh": "韩干",
    "artistPinyin": "Han Gan",
    "artistVi": "Hàn Cán",
    "dynasty": "Thịnh Đường",
    "yearApprox": "khoảng 750",
    "medium": "paper",
    "inkTechnique": "Bạch miêu thủy mặc, vận nhiễm đạm mặc trên giấy",
    "dimensionsCm": "30.8 x 34.0",
    "museumHolding": "Bảo tàng Nghệ thuật Metropolitan, New York",
    "tombstone": {
      "vi": "Chân dung chiến mã yêu thích của Đường Huyền Tông do danh họa vẽ ngựa Hàn Cán thực hiện bằng mực đơn sắc, lột tả khí chất bất kham dù đang bị buộc bên trụ gỗ.",
      "en": "Monochrome ink portrait by Tang master Han Gan of Emperor Xuanzong's favorite charger, capturing untamed imperial vigor while tethered to a hitching post."
    },
    "brushworkAnatomy": {
      "vi": "Hàn Cán dồn toàn bộ năng lượng tạo hình vào một khung giấy gần vuông mà không cần bất kỳ cảnh vật phụ trợ nào ngoài chiếc cọc buộc ngựa dựng thẳng bên trái. Đường nét mực đen đanh chắc, có độ nhấn nhả sắc bén khắc họa phần đầu ngựa ngửa cao, mắt mở trừng, lỗ mũi phồng rộng và bờm dựng ngược như đang hí vang. Để tạo độ căng phồng cho phần ngực và hông tròn chắc, họa sĩ phủ nhiều lớp mực loãng chuyển sắc tinh tế từ viền ngoài vào tâm thân, để chừa nền giấy sáng tạo cảm giác bộ lông trắng phát sáng trong đêm. Bốn vó ngựa mảnh dẻ nhưng đầy lực đẩy, nhấc cao khỏi mặt đất trong tư thế chồm giật khỏi dây buộc. Dù phần đuôi và một số nét chân đã chịu tổn hại theo thời gian, sức căng nội tại của hình khối vẫn giữ trọn tinh thần kiêu hùng của kỵ mã Thịnh Đường.",
      "en": "Han Gan concentrates explosive graphic force within a near-square paper sheet, including no setting other than a vertical wooden hitching post at left. Taut, incisive ink outlines describe the stallion's upturned head, flaring nostrils, wide rolling eye, and bristling mane as it whinnies against restraint. Layered washes of diluted ink softly shade the flanks and rounded chest, leaving bare paper highlights that evoke a white coat glowing in darkness. Slender, spring-loaded legs kick and paw restlessly against the tether, contrasting fragile ankles with a powerful barrel torso. Even with historical losses near the tail, the drawing radiates the fierce spirit of High Tang imperial steeds."
    },
    "sealsAndColophons": [
      {
        "textZh": "韩干画照夜白",
        "pinyin": "Han Gan hua Zhaoyebai",
        "ownerVi": "Nam Đường Hậu Chủ Lý Dục",
        "noteEn": "Six-character inscription by Southern Tang ruler Li Yu identifying Han Gan as the painter of Night-Shining White."
      },
      {
        "textZh": "彦远",
        "pinyin": "Yanyuan",
        "ownerVi": "Trương Ngạn Viễn (nhà lý luận Đường)",
        "noteEn": "Signature and seal of Tang art historian Zhang Yanyuan, author of Lidai Minghua Ji."
      },
      {
        "textZh": "米芾审定",
        "pinyin": "Mi Fu shending",
        "ownerVi": "Mễ Phất (danh gia Bắc Tống)",
        "noteEn": "Authentication seal of Northern Song painter-connoisseur Mi Fu confirming early provenance."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 44,
        "yPct": 28,
        "titleVi": "Đầu ngựa ngửa cao mắt trừng phẫn nộ",
        "titleEn": "Upturned Head and Rolling Eye",
        "noteVi": "Ánh mắt mở to, tai vểnh ngược và miệng há rộng truyền tải tức thì khí chất bất kham của tuấn mã.",
        "noteEn": "Wide eyes, pinned ears, and parted jaws convey immediate resistance and untamed vitality."
      },
      {
        "xPct": 22,
        "yPct": 48,
        "titleVi": "Cọc gỗ và dây buộc căng thẳng",
        "titleEn": "Hitching Post and Taut Tether",
        "noteVi": "Trục thẳng đứng của chiếc cọc gỗ đối chọi trực tiếp với thân ngựa chồm nghiêng, khuếch đại lực kéo thị giác.",
        "noteEn": "The rigid vertical post opposes the stallion's lunging diagonal, amplifying physical tension."
      },
      {
        "xPct": 58,
        "yPct": 60,
        "titleVi": "Kỹ thuật vận nhiễm mực tạo khối thân",
        "titleEn": "Ink-Wash Modeling of the Torso",
        "noteVi": "Các lớp mực nhạt loang dần quanh sống lưng và hông làm nổi bật độ tròn căng của cơ bắp trên nền giấy trắng.",
        "noteEn": "Graduated grey ink washes around the ribs and hindquarters sculpt muscular fullness against bare paper."
      }
    ]
  },
  {
    "id": "qh-082-giang-pham-lau-cac-do",
    "indexNum": 82,
    "titleVi": "Giang Phàm Lâu Các Đồ",
    "titleEn": "Sailing Boats and a Riverside Mansion",
    "titleZh": "江帆楼阁图",
    "artistZh": "李思训",
    "artistPinyin": "Li Sixun",
    "artistVi": "Lý Tư Huấn",
    "dynasty": "Thịnh Đường (bản cổ mô)",
    "yearApprox": "khoảng 651-716",
    "medium": "silk",
    "inkTechnique": "Kim bích thanh lục sơn thủy, giới họa lâu các, câu tuyến nê kim",
    "dimensionsCm": "101.9 x 54.7",
    "museumHolding": "Bảo tàng Cố Cung Quốc gia, Đài Bắc",
    "tombstone": {
      "vi": "Tác phẩm tiêu biểu cho phong cách kim bích sơn thủy của Lý Tư Huấn, kết hợp đá núi thạch thanh thạch lục rực rỡ với kiến trúc giới họa tinh vi bên sông rộng.",
      "en": "Signature work of Li Sixun's gold-and-green landscape idiom, uniting luminous azurite-malachite crags with precise ruled-line riverside architecture."
    },
    "brushworkAnatomy": {
      "vi": "Bức trục dọc mở ra không gian giang sơn hùng tráng theo kết cấu góc chéo kinh điển: dãy núi đá và lâu các đồ sộ chiếm trọn nửa dưới bên phải, nhường nửa trên bên trái cho mặt sông rộng mở với những cánh buồm nhỏ đi vào sương khói. Lý Tư Huấn vận dụng lối vẽ kim bích thanh lục sơn thủy: nét mực đen mảnh phác rõ gờ đá góc cạnh, sau đó phủ dày khoáng chất thạch thanh, thạch lục và viền sáng bằng nê kim trên đỉnh vách. Cụm lâu các hai tầng bên bờ sông được dựng bằng kỹ pháp giới họa chuẩn xác từng xà ngang, lan can và mái cong nhưng vẫn hòa quyện tự nhiên trong tán tùng cổ và hoa đào điểm trắng. Các nhân vật du khách đi bộ ven đường núi và chèo thuyền dưới bến tạo thước đo tỷ lệ, giúp toàn bộ khung cảnh vừa có vẻ lộng lẫy cung đình vừa gợi cảm giác mênh mông của trời nước.",
      "en": "This hanging scroll organizes a sweeping river vista along a bold diagonal: craggy hills and a riverside mansion anchor the lower right, opening the upper left to broad water dotted with distant sails. In the gold-and-green landscape tradition, crisp ink outlines define faceted rocks layered thickly with mineral azurite and malachite, accented along ridges with subtle mineral gold. The multi-story waterfront pavilion follows precise ruled-line architectural drawing, detailing eaves and balustrades nestled amid gnarled pines and white-blossomed trees. Tiny figures strolling paths and boarding boats establish monumental scale, balancing courtly decorative brilliance with atmospheric spatial depth."
    },
    "sealsAndColophons": [
      {
        "textZh": "石渠宝笈",
        "pinyin": "Shiqu baoji",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Qing imperial inventory seal verifying the scroll's inclusion in the palace catalog."
      },
      {
        "textZh": "乾隆鉴赏",
        "pinyin": "Qianlong jianshang",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Emperor Qianlong connoisseurship seal accompanying his poetic inscription mounted above."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 68,
        "yPct": 72,
        "titleVi": "Lâu các giới họa ẩn trong rừng tùng",
        "titleEn": "Ruled-Line Mansion Amid Pines",
        "noteVi": "Ngôi lầu hai tầng bên bến sông dựng bằng nét thước tinh tế, kèo cột và lan can rõ ràng giữa tán cây cổ thụ.",
        "noteEn": "The two-story riverside mansion displays exact architectural joinery framed by ancient pine branches."
      },
      {
        "xPct": 28,
        "yPct": 34,
        "titleVi": "Cánh buồm nhỏ lướt trên mặt sông xa",
        "titleEn": "Distant Sails on the River",
        "noteVi": "Hai thuyền buồm no gió đi ngang khoảng nước rộng, tạo điểm dẫn mắt về phía dãy núi mờ chân trời.",
        "noteEn": "Two sailboats glide across the open expanse, pulling the gaze toward hazy distant peaks."
      },
      {
        "xPct": 76,
        "yPct": 44,
        "titleVi": "Vách đá thạch thanh điểm sắc lục",
        "titleEn": "Azurite and Malachite Crags",
        "noteVi": "Các khối đá dựng đứng chuyển sắc từ xanh lam đậm sang lục ngọc tươi, phô diễn chất liệu khoáng vật thời Đường.",
        "noteEn": "Steep rock faces transition from deep azurite to bright malachite, displaying classic Tang mineral color."
      }
    ]
  },
  {
    "id": "qh-083-phuc-sinh-phong-kinh-do",
    "indexNum": 83,
    "titleVi": "Phục Sinh Phóng Kinh Đồ",
    "titleEn": "Scholar Fu Sheng Transmitting the Classics",
    "titleZh": "伏生授经图",
    "artistZh": "吴道子",
    "artistPinyin": "Wu Daozi",
    "artistVi": "Ngô Đạo Tử (bản cổ mô Đường)",
    "dynasty": "Đường (bản cổ mô)",
    "yearApprox": "tk. VIII (bản cổ mô)",
    "medium": "silk",
    "inkTechnique": "Lan diệp miêu, thuần thái cổ pháp, đặc tả cốt cách lão nho",
    "dimensionsCm": "25.4 x 44.7",
    "museumHolding": "Bảo tàng Mỹ thuật Thành phố Osaka",
    "tombstone": {
      "vi": "Tác phẩm cổ mô theo truyền thống nhân vật họa đời Đường gắn với bút pháp Ngô Đạo Tử và Vương Duy, khắc họa đại nho Phục Sinh chín mươi tuổi truyền giảng Thượng Thư.",
      "en": "Classical Tang-tradition figure scroll associated with the Wu Daozi and Wang Wei lineage, portraying the ninety-year-old scholar Fu Sheng dictating the Book of Documents."
    },
    "brushworkAnatomy": {
      "vi": "Tranh tập trung tuyệt đối vào hình tượng đại nho Phục Sinh ngồi bán thân trên chiếc kỷ gỗ thấp, lược bỏ mọi chi tiết nền lụa để tôn bật khí phách học giả. Đường nét y phục vận dụng bút pháp lan diệp miêu có độ thanh đậm biến hóa mạnh, gợi nhớ phong cách Ngô đới đương phong của Ngô Đạo Tử kết hợp sự trầm lắng của văn nhân Đường. Điểm gây ấn tượng mạnh nhất là kỹ thuật giải phẫu chân thực: bờ vai gầy guộc lộ rõ xương đòn, lồng ngực hõm sâu, bàn tay gân guốc chỉ thẳng vào quyển trục đang mở trải trước mặt. Khuôn mặt đầy nếp nhăn nhưng đôi mắt sáng quắc, miệng hơi mở như đang chậm rãi đọc lại từng thiên kinh điển lưu giữ trong trí nhớ. Tông màu nâu đất, mực trầm và sắc son nhạt trên dải sách tạo bầu không khí trang nghiêm, cổ kính.",
      "en": "The scroll focuses tightly on the aged scholar Fu Sheng seated beside a low wooden lectern against bare silk, stripping away environmental distraction to spotlight scholarly resolve. Drapery contours alternate boldly between slender and swelling strokes reminiscent of Wu Daozi's orchid-leaf brushwork, tempered by Tang literati restraint. Anatomical realism stands out sharply: emaciated shoulders reveal prominent collarbones and ribs, while bony fingers point directly at an unfurled bamboo-and-silk scroll. Deep facial creases surround bright, focused eyes and slightly parted lips as he recites the memorized classic aloud. Muted earth ochre, charcoal ink, and touches of pale cinnabar sustain a solemn, austere register."
    },
    "sealsAndColophons": [
      {
        "textZh": "宣和殿宝",
        "pinyin": "Xuanhe dian bao",
        "ownerVi": "Nội phủ Bắc Tống",
        "noteEn": "Northern Song palace seal indicating inclusion in Emperor Huizong's Xuanhe catalog."
      },
      {
        "textZh": "乾隆御览之宝",
        "pinyin": "Qianlong yulan zhi bao",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Qing imperial inspection seal impressed before the work entered the Abe collection in Osaka."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 34,
        "titleVi": "Diện mạo chín mươi tuổi của Phục Sinh",
        "titleEn": "Ninety-Year-Old Visage of Fu Sheng",
        "noteVi": "Nét mực mảnh khắc sâu nếp nhăn trán và gò má cao, đối lập với ánh nhìn minh mẫn kiên định.",
        "noteEn": "Fine ink lines etch deep forehead wrinkles and hollow cheeks, contrasting with a lucid, resolute gaze."
      },
      {
        "xPct": 54,
        "yPct": 62,
        "titleVi": "Bờ vai gầy và đôi tay chỉ kinh điển",
        "titleEn": "Emaciated Frame and Pointing Hands",
        "noteVi": "Cấu trúc xương quai xanh và ngón tay khẳng khiu được tả thực tinh tế, nhấn mạnh tuổi cao trí bền.",
        "noteEn": "Exposed collarbones and sinewy fingers pointing at the open text emphasize enduring intellectual devotion."
      },
      {
        "xPct": 28,
        "yPct": 70,
        "titleVi": "Kỷ gỗ cổ và quyển Thượng Thư mở trải",
        "titleEn": "Low Lectern and Unfurled Scroll",
        "noteVi": "Chiếc bàn thấp vẽ gọn chắc nâng đỡ cuộn văn bản cổ, tạo trụ đỡ hình học cho toàn bộ bố cục.",
        "noteEn": "A sturdy low wooden table supports the open manuscript, providing geometric stability to the figure."
      }
    ]
  },
  {
    "id": "qh-084-han-hy-tai-da-yen-do",
    "indexNum": 84,
    "titleVi": "Hàn Hy Tải Dạ Yến Đồ",
    "titleEn": "Night Revels of Han Xizai",
    "titleZh": "韩熙载夜宴图",
    "artistZh": "顾闳中",
    "artistPinyin": "Gu Hongzhong",
    "artistVi": "Cố Hoành Trung",
    "dynasty": "Nam Đường (bản mô Tống)",
    "yearApprox": "khoảng 961-975",
    "medium": "silk",
    "inkTechnique": "Công bút trọng thái, thiết tuyến miêu, bố cục bình phong liên hoàn",
    "dimensionsCm": "28.7 x 335.5",
    "museumHolding": "Bảo tàng Cố Cung Bắc Kinh",
    "tombstone": {
      "vi": "Trường quyển tự sự năm hồi nổi tiếng của Cố Hoành Trung, ghi lại buổi yến tiệc đêm tại phủ đại thần Hàn Hy Tải theo mật lệnh thám thính của Nam Đường Hậu Chủ Lý Dục.",
      "en": "Celebrated five-act narrative handscroll by Gu Hongzhong documenting an evening banquet at Minister Han Xizai's residence under secret commission from Southern Tang ruler Li Yu."
    },
    "brushworkAnatomy": {
      "vi": "Cố Hoành Trung chia trường quyển dài hơn ba mét thành năm phân cảnh liên tiếp từ phải sang trái: nghe tỳ bà, xem múa Lục Yêu, tạm nghỉ rửa tay, hòa tấu thanh quản và tiễn khách lúc tàn canh. Thủ pháp tài tình nhất là dùng các tấm bình phong vẽ tranh thủy mặc, giường sập và bàn tiệc đặt chéo làm vách ngăn tự nhiên giữa từng khung thời gian mà vẫn giữ dòng chảy thị giác liền mạch. Nét bút công bút sắc mảnh, chuẩn mực đặc tả chi tiết từ họa tiết hoa văn thảm gấm, nhạc cụ gỗ đến kiểu dáng bàn ghế triều Ngũ Đại. Sự đối lập tâm lý hiện rõ trên gương mặt Hàn Hy Tải: giữa không khí đàn hát rộn rã và sắc đỏ xanh rực rỡ của y phục khách khứa, vị chủ nhân cao lớn đội mũ đen luôn giữ ánh mắt trầm tư, cô độc, lột tả bi kịch ẩn nhẫn của trí thức Nam Đường trước vận nước suy vong.",
      "en": "Gu Hongzhong structures the three-meter handscroll into five continuous acts reading right to left: listening to the pipa, watching the Liuyao dance, resting between sets, enjoying wind music, and bidding farewell. Folding landscape screens, low couches, and banquet tables serve as architectural dividers separating temporal episodes while maintaining uninterrupted visual flow. Crisp, meticulous outlines record Five Dynasties furniture joinery, patterned carpets, porcelain vessels, and musical instruments with documentary accuracy. Psychological contrast centers on Han Xizai himself: amid lively performances and bright cinnabar and malachite costumes, the tall, black-capped host repeatedly displays brooding detachment, capturing a statesman feigning indulgence during a fragile reign."
    },
    "sealsAndColophons": [
      {
        "textZh": "石渠宝笈",
        "pinyin": "Shiqu baoji",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Qing imperial inventory seal confirming the scroll's preservation in the Forbidden City."
      },
      {
        "textZh": "史弥远跋",
        "pinyin": "Shi Miyuan ba",
        "ownerVi": "Sử Di Viễn (tể tướng Nam Tống)",
        "noteEn": "Southern Song colophon signed by chancellor Shi Miyuan praising the scroll's lifelike portraiture."
      },
      {
        "textZh": "董其昌跋",
        "pinyin": "Dong Qichang ba",
        "ownerVi": "Đổng Kỳ Xương (danh họa triều Minh)",
        "noteEn": "Ming connoisseur Dong Qichang's trailing colophon analyzing the painting's composition and transmission."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 86,
        "yPct": 52,
        "titleVi": "Hồi một: Lắng nghe khúc tỳ bà",
        "titleEn": "Act One: Listening to the Pipa",
        "noteVi": "Hàn Hy Tải ngồi trên giường lớn cùng tân khách, mọi ánh nhìn hội tụ vào nữ nhạc công đang gảy đàn tỳ bà.",
        "noteEn": "Han Xizai sits on a large dais with guests, every gaze converging on the female pipa musician."
      },
      {
        "xPct": 56,
        "yPct": 54,
        "titleVi": "Hồi hai: Đánh trống nhịp điệu múa Lục Yêu",
        "titleEn": "Act Two: Drumming for the Dance",
        "noteVi": "Chủ nhân tự tay cầm dùi gõ trống lớn giữ nhịp cho vũ nữ Vương Ốc Sơn xoay mình uyển chuyển.",
        "noteEn": "The host personally beats a tall drum to accompany dancer Wang Wushan in mid-turn."
      },
      {
        "xPct": 24,
        "yPct": 50,
        "titleVi": "Hồi bốn: Ngồi quạt nghe hòa tấu sáo trúc",
        "titleEn": "Act Four: Cooling Off to Wind Music",
        "noteVi": "Hàn Hy Tải phanh ngực áo ngồi ghế bành cầm quạt, đối diện hàng năm nữ nhạc công thổi sáo và tiêu đều nhịp.",
        "noteEn": "Loosening his robe on an armchair with a fan, Han listens to five women playing flutes in unison."
      }
    ]
  },
  {
    "id": "qh-085-tao-xuan-do",
    "indexNum": 85,
    "titleVi": "Tảo Xuân Đồ",
    "titleEn": "Early Spring",
    "titleZh": "早春图",
    "artistZh": "郭熙",
    "artistPinyin": "Guo Xi",
    "artistVi": "Quách Hy",
    "dynasty": "Bắc Tống",
    "yearApprox": "1072",
    "medium": "silk",
    "inkTechnique": "Vân đầu thuân, giải trảo chi, thủy mặc đạm thiết sắc, Tam Viễn pháp",
    "dimensionsCm": "158.3 x 108.1",
    "museumHolding": "Bảo tàng Cố Cung Quốc gia, Đài Bắc",
    "tombstone": {
      "vi": "Đỉnh cao sơn thủy Bắc Tống có ký niên chính xác năm Hy Ninh thứ năm (1072) của Quách Hy, hiện thực hóa trọn vẹn lý thuyết Lâm Tuyền Cao Trí và bố cục Tam Viễn.",
      "en": "Dated 1072 Northern Song landscape masterpiece by Guo Xi, fully realizing the atmospheric ideals and Three Distances perspective codified in his treatise Linquan Gaozhi."
    },
    "brushworkAnatomy": {
      "vi": "Quách Hy xây dựng trục núi trung tâm uốn lượn theo hình chữ S dâng vọt từ tiền cảnh lên đỉnh trời, tạo cảm giác cả khối núi đá đang vặn mình thức giấc sau mùa đông giá lạnh. Kỹ thuật đặc trưng vân đầu thuân sử dụng những nét cọ ướt xoay tròn mềm mại, nhiều tầng mực loang tạo bề mặt đá xốp ẩm như mây cuộn, tương phản với nét khô sắc nhọn của cành thông già dạng giải trảo chi (càng cua) vươn ra từ vách đá. Tác phẩm tích hợp nhuần nhuyễn thuyết Tam Viễn: góc nhìn cao viễn ngước lên đỉnh chủ, thâm viễn xoáy sâu vào thung lũng mờ sương bên phải, và bình viễn trải phẳng ra dòng sông xa bên trái. Các chi tiết sinh hoạt nhỏ bé như ngư ông kéo lưới, người đi núi và mái chùa ẩn hiện trong hẻm đá mang hơi ấm nhân gian vào không gian vũ trụ hùng vĩ.",
      "en": "Guo Xi builds a monumental S-curved mountain mass surging from foreground boulders to the upper summit, making the terrain appear to stir and awaken after winter frost. His signature cloud-head texture strokes employ wet, rolling ink washes that give crags billowing, organic volume, sharply offset by dry, hooked crab-claw pine branches gripping rocky ledges. The scroll integrates all three spatial perspectives from his treatise: high distance looking up the central peak, deep distance peering into misty right-hand gorges, and level distance opening across quiet left-hand waterways. Minute travelers, fishermen, and tucked-away temple eaves humanize the vast seasonal transformation."
    },
    "sealsAndColophons": [
      {
        "textZh": "早春壬子年郭熙画",
        "pinyin": "Zaochun Renzi nian Guo Xi hua",
        "ownerVi": "Quách Hy (tự đề năm 1072)",
        "noteEn": "Artist's own inscription along the middle left margin dating the scroll precisely to the Renzi year (1072)."
      },
      {
        "textZh": "乾隆御题诗",
        "pinyin": "Qianlong yuti shi",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Imperial poem inscribed in the upper right sky in 1759 praising Guo Xi's seasonal vitality."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 22,
        "titleVi": "Đỉnh chủ sơn uốn lượn nét vân đầu thuân",
        "titleEn": "Central Peak with Cloud-Head Strokes",
        "noteVi": "Khối đỉnh núi chính cuộn tròn như mây vần vũ nhờ các lớp mực ướt nhạt đan xen tinh tế.",
        "noteEn": "The towering central peak billows like gathering clouds through layered wet ink-wash strokes."
      },
      {
        "xPct": 44,
        "yPct": 76,
        "titleVi": "Cặp tùng cổ cành giải trảo chi",
        "titleEn": "Ancient Pines with Crab-Claw Branches",
        "noteVi": "Hai thân tùng xoắn vặn mọc trên gờ đá tiền cảnh với nhánh cây vươn sắc như càng cua đặc trưng phái Lý Quách.",
        "noteEn": "Twisted foreground pines extend sharp, clawed twigs characteristic of the Li-Guo landscape school."
      },
      {
        "xPct": 72,
        "yPct": 58,
        "titleVi": "Ngôi chùa ẩn trong hẻm sương sâu",
        "titleEn": "Mountain Temple in Deep Mist",
        "noteVi": "Mái đình gỗ lộ ra giữa khe núi mù sương bên phải, mở chiều sâu thâm viễn cho toàn bức trục.",
        "noteEn": "Wooden pavilion roofs emerge from right-hand gorge mist, establishing the scroll's deep-distance recess."
      }
    ]
  },
  {
    "id": "qh-086-khe-son-hanh-lu-do",
    "indexNum": 86,
    "titleVi": "Khê Sơn Hành Lữ Đồ",
    "titleEn": "Travelers Among Mountains and Streams",
    "titleZh": "溪山行旅图",
    "artistZh": "范宽",
    "artistPinyin": "Fan Kuan",
    "artistVi": "Phạm Khoan",
    "dynasty": "Bắc Tống",
    "yearApprox": "khoảng 1000",
    "medium": "silk",
    "inkTechnique": "Vũ điểm thuân, mực đậm dày chất cảm đá hoa cương, thủy mặc trên lụa",
    "dimensionsCm": "206.3 x 103.3",
    "museumHolding": "Bảo tàng Cố Cung Quốc gia, Đài Bắc",
    "tombstone": {
      "vi": "Tác phẩm chân tích duy nhất được công nhận rộng rãi của Phạm Khoan, biểu tượng tối thượng của sơn thủy tượng đài Bắc Tống với khối núi chủ chiếm hai phần ba bức trục.",
      "en": "Sole widely accepted surviving masterpiece by Fan Kuan, defining Northern Song monumental landscape art with a sheer central cliff occupying two-thirds of the scroll."
    },
    "brushworkAnatomy": {
      "vi": "Phạm Khoan chia không gian bức trục cao hơn hai mét thành ba tầng tách bạch nhưng gắn kết bằng dải sương mù trắng xóa cắt ngang chân núi. Tầng cận cảnh là khối đá lớn dựng bên phải; tầng trung cảnh là đồi cây thấp có ngôi chùa ẩn trong rừng già và con đường nhỏ men suối; tầng hậu cảnh là bức tường đá sừng sững vươn thẳng lên mép trên, bị xẻ dọc bởi một dải thác mảnh trắng buốt. Toàn bộ mặt đá khổng lồ được dệt kín bằng hàng vạn nét vũ điểm thuân (chấm mưa) ngắn, chắc và dày đặc, tạo sức nặng địa chất như đá hoa cương vùng Thiểm Tây. Dưới góc phải, đoàn lừa thồ hàng và hai người phu đường nhỏ bé đến mức gần như tan vào bóng cây, làm bật lên sự tương phản choáng ngợp giữa con người hữu hạn và thiên nhiên vĩnh cửu. Chữ ký ẩn hai chữ Phạm Khoan giấu khéo trong tán lá dưới đoàn lừa là chi tiết kiểm định nổi tiếng bậc nhất lịch sử hội họa Trung Hoa.",
      "en": "Fan Kuan organizes the two-meter hanging scroll into three clear spatial planes unified by a band of luminous mist cutting across the mountain base. A massive boulder anchors the foreground; a wooded ridge bearing a secluded temple defines the middle ground; behind it rises a sheer granite monolith bisected by a threadlike waterfall. Thousands of dense, vertical raindrop texture strokes pack the cliff face, conveying austere geological mass inspired by Shaanxi peaks. At the lower right, a tiny mule train and two drivers appear dwarfed beneath overhanging foliage, dramatizing human humility before timeless nature. Fan Kuan's minute two-character signature hides discreetly among the leaves beside the muleteers."
    },
    "sealsAndColophons": [
      {
        "textZh": "范宽",
        "pinyin": "Fan Kuan",
        "ownerVi": "Phạm Khoan (chữ ký ẩn trong tán cây)",
        "noteEn": "Tiny two-character artist signature concealed within the lower-right foliage behind the mule train, rediscovered in 1958."
      },
      {
        "textZh": "北宋范中立溪山行旅图",
        "pinyin": "Beisong Fan Zhongli Xishan xinglu tu",
        "ownerVi": "Đổng Kỳ Xương (đề bạt triều Minh)",
        "noteEn": "Inscription at the upper left by Ming master Dong Qichang authenticating the scroll as Fan Kuan's masterpiece."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 28,
        "titleVi": "Vách đá vũ điểm thuân và thác mảnh",
        "titleEn": "Raindrop-Stroke Cliff and Waterfall",
        "noteVi": "Hàng nghìn nét chấm mưa dọc phủ dày sườn núi đá, chia đôi bởi dòng thác trắng đổ thẳng xuống hẻm sương.",
        "noteEn": "Dense vertical raindrop strokes build the sheer cliff face, split by a slender white cascade plunging into mist."
      },
      {
        "xPct": 74,
        "yPct": 84,
        "titleVi": "Đoàn lừa hành lữ và chữ ký ẩn Phạm Khoan",
        "titleEn": "Mule Train and Hidden Signature",
        "noteVi": "Đoàn bốn con lừa thồ hàng đi qua lối mòn bên suối; ngay phía sau lùm cây là hai chữ Phạm Khoan viết cực nhỏ.",
        "noteEn": "Four laden mules follow the streamside track where Fan Kuan's tiny signature rests inside the tree leaves."
      },
      {
        "xPct": 34,
        "yPct": 62,
        "titleVi": "Cổ tự ẩn hiện trong rừng cây trung cảnh",
        "titleEn": "Secluded Temple in Midground Woods",
        "noteVi": "Mái chùa nhô nhẹ trên đồi cây dày đặc, làm điểm nối thị giác giữa tiền cảnh gần và bức tường đá hậu cảnh.",
        "noteEn": "Temple rooftops peek through dense trees, bridging the foreground bank and the towering rear cliff."
      }
    ]
  },
  {
    "id": "qh-087-van-hac-tung-phong-do",
    "indexNum": 87,
    "titleVi": "Vạn Hác Tùng Phong Đồ",
    "titleEn": "Wind in Pines Among a Myriad Valleys",
    "titleZh": "万壑松风图",
    "artistZh": "李唐",
    "artistPinyin": "Li Tang",
    "artistVi": "Lý Đường",
    "dynasty": "Bắc Tống",
    "yearApprox": "1124",
    "medium": "silk",
    "inkTechnique": "Phủ phách thuân, thủy mặc thiết thanh lục đạm, cấu trúc vách đá sắc cạnh",
    "dimensionsCm": "188.7 x 139.8",
    "museumHolding": "Bảo tàng Cố Cung Quốc gia, Đài Bắc",
    "tombstone": {
      "vi": "Kiệt tác chuyển giao lịch sử từ sơn thủy tượng đài Bắc Tống sang phong cách sắc bén Nam Tống, được Lý Đường ký niên năm Tuyên Hòa thứ sáu (1124) ngay trước biến cố Tĩnh Khang.",
      "en": "Pivotal landscape hanging scroll dated 1124 by Li Tang, bridging Northern Song monumental composition with the crisp axe-cut brushwork that defined Southern Song academy painting."
    },
    "brushworkAnatomy": {
      "vi": "Lý Đường vẫn giữ cấu trúc núi chủ ở giữa của truyền thống Bắc Tống nhưng đẩy cận cảnh tiến sát hơn vào tầm mắt người xem, tạo cảm giác trực diện và hùng tráng. Đóng góp mang tính bước ngoặt của tác phẩm là kỹ pháp phủ phách thuân (nét rìu bổ): họa sĩ đặt nghiêng bụng bút, quét những vệt mực mạnh, vuông vức và sắc lẹm lên sườn núi để mô phỏng thớ đá chẻ góc cạnh rắn chắc. Giữa các khe vách dựng đứng là dòng suối bậc thang đổ dồn qua hẻm đá, vây quanh bởi rừng tùng cổ vặn xoắn đón gió núi. Bảng màu thủy mặc trầm hùng được tăng cường bằng các lớp xanh lục nhạt và nâu đá trên tán thông và gờ vách, tạo cảm giác lạnh trong và rắn rỏi. Trên vách đá cao bên trái, dòng chữ ký niên viết gọn ghẽ xác định rõ thời điểm sáng tác ngay trong Họa viện Tuyên Hòa.",
      "en": "Li Tang preserves the central monumental peak of Northern Song tradition while pulling the foreground rocks and pine grove dramatically closer to the viewer. His transformative innovation is the axe-cut texture stroke: tilting the brush sideways, he drags bold, faceted strokes across cliff walls to suggest sheer, chiseled stone planes. Cascading mountain streams zigzag downward through rocky gorges bordered by wind-twisted pines. Deep ink tones gain crisp atmospheric chill through restrained washes of pale malachite green and mineral ochre along ridges and foliage. A neat inscription on the upper left cliff face records the 1124 Xuanhe date during Li Tang's imperial academy tenure."
    },
    "sealsAndColophons": [
      {
        "textZh": "皇宋宣和甲辰春河阳李唐笔",
        "pinyin": "Huangsong Xuanhe jiachen chun Heyang Li Tang bi",
        "ownerVi": "Lý Đường (tự đề năm 1124)",
        "noteEn": "Eleven-character signature painted directly onto the left cliff face recording the spring of 1124."
      },
      {
        "textZh": "乾隆御览之宝",
        "pinyin": "Qianlong yulan zhi bao",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Imperial inspection seal of Emperor Qianlong documenting its Qing palace provenance."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 24,
        "titleVi": "Đỉnh núi chính với nét phủ phách thuân",
        "titleEn": "Summit Carved with Axe-Cut Strokes",
        "noteVi": "Các mảng đá chẻ góc cạnh hiện lên rắn đanh nhờ những nhát cọ nghiêng dứt khoát của Lý Đường.",
        "noteEn": "Chiseled rock planes stand out sharply through Li Tang's bold, slanted axe-cut ink strokes."
      },
      {
        "xPct": 22,
        "yPct": 34,
        "titleVi": "Dòng đề khoản năm Tuyên Hòa Giáp Thìn",
        "titleEn": "1124 Inscription on the Left Cliff",
        "noteVi": "Mười một chữ ký niên khắc họa trực tiếp trên sườn đá cao bên trái, xác thực niên đại trước khi Bắc Tống sụp đổ.",
        "noteEn": "Eleven characters inscribed directly on the upper left rock face date the scroll to spring 1124."
      },
      {
        "xPct": 58,
        "yPct": 72,
        "titleVi": "Rừng tùng cổ và dòng suối bậc thang",
        "titleEn": "Ancient Pines and Stepped Stream",
        "noteVi": "Những gốc tùng thân xoắn vươn tán đậm vây quanh dòng thác trắng len lỏi qua bậc đá tiền cảnh.",
        "noteEn": "Gnarled pine trunks with dark needle clusters frame white cascades tumbling over stepped foreground boulders."
      }
    ]
  },
  {
    "id": "qh-088-giang-son-thu-sac-do",
    "indexNum": 88,
    "titleVi": "Giang Sơn Thu Sắc Đồ",
    "titleEn": "Autumn Colors over Rivers and Mountains",
    "titleZh": "江山秋色图",
    "artistZh": "赵伯驹",
    "artistPinyin": "Zhao Boju",
    "artistVi": "Triệu Bá Câu",
    "dynasty": "Tống (Nam Tống sơ kỳ)",
    "yearApprox": "khoảng 1120-1182",
    "medium": "silk",
    "inkTechnique": "Đại thanh lục sơn thủy, tiểu phủ phách thuân, thiết sắc khoáng vật trên lụa",
    "dimensionsCm": "55.6 x 323.2",
    "museumHolding": "Bảo tàng Cố Cung Bắc Kinh",
    "tombstone": {
      "vi": "Trường quyển đại thanh lục sơn thủy lộng lẫy gắn với tôn thất nhà Tống Triệu Bá Câu, hòa quyện sắc khoáng vật xanh biếc thời Đường với bút pháp thuân nhiễm mềm mại thời Tống.",
      "en": "Resplendent blue-and-green landscape handscroll attributed to Song imperial kinsman Zhao Boju, merging Tang mineral brilliance with refined Song ink texturing."
    },
    "brushworkAnatomy": {
      "vi": "Triệu Bá Câu nối tiếp di sản thanh lục sơn thủy của Lý Tư Huấn nhưng làm mới hoàn toàn bằng cách kết hợp thủy mặc văn nhân với màu khoáng vật rực rỡ. Trên khổ lụa dài hơn ba mét, những dãy núi trùng điệp nhô cao rồi hạ thấp theo nhịp điệu sóng lượn, xen kẽ thung lũng mở rộng, cầu gỗ bắc qua khe suối và các cụm thôn xóm ven sông. Nét mực vẽ sườn núi vận dụng tiểu phủ phách thuân gọn sắc, sau đó phủ các lớp thạch thanh, thạch lục, chu sa và vàng thư lên tán lá phong thu để tạo bảng màu ấm lạnh hòa quyện mà không bị chói gắt. Khắp trường quyển là hàng chục tiểu cảnh sinh hoạt tỉ mỉ: kỵ sĩ đi đường núi, khách bộ hành qua cầu, thuyền câu giữa hồ và gia đình sum vầy trong sân viện. Độ trong trẻo của màu khoáng cùng sự tinh xảo trong kiến trúc giới họa biến bức tranh thành chuẩn mực của trường phái thanh lục thời Tống.",
      "en": "Zhao Boju revives Li Sixun's blue-and-green heritage by fusing vivid mineral pigments with nuanced Song ink brushwork. Across the three-meter silk scroll, mountain ranges rise and subside in sweeping waves interrupted by open valleys, timber bridges, and riverside hamlets. Crisp small axe-cut ink strokes articulate cliff facets beneath luminous layers of azurite, malachite, vermilion, and ochre autumn foliage, achieving chromatic richness without garishness. Dozens of lively genre vignettes—horsemen on mountain tracks, pedestrians crossing bridges, anglers, and courtyard gatherings—populate the terrain. Clear mineral tonality and refined architectural drawing make the scroll a touchstone of Song blue-and-green painting."
    },
    "sealsAndColophons": [
      {
        "textZh": "乾隆御览之宝",
        "pinyin": "Qianlong yulan zhi bao",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Qing imperial inspection seal impressed alongside Emperor Qianlong's poetic colophons."
      },
      {
        "textZh": "王铎跋",
        "pinyin": "Wang Duo ba",
        "ownerVi": "Vương Đạc (thư pháp gia Minh mạt Thanh sơ)",
        "noteEn": "Colophon by master calligrapher Wang Duo praising the scroll's synthesis of mineral color and brushwork."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 24,
        "yPct": 58,
        "titleVi": "Cầu gỗ bắc ngang khe núi mùa thu",
        "titleEn": "Timber Bridge Over an Autumn Gorge",
        "noteVi": "Lữ khách băng qua chiếc cầu ván giữa hai triền núi điểm sắc lá phong đỏ và tùng xanh đậm.",
        "noteEn": "Travelers cross a plank bridge linking slopes accented with crimson autumn maples and deep pines."
      },
      {
        "xPct": 54,
        "yPct": 38,
        "titleVi": "Dãy núi thạch thanh thạch lục trùng điệp",
        "titleEn": "Layered Azurite and Malachite Peaks",
        "noteVi": "Núi đá chuyển sắc mượt mà từ nâu ấm chân đồi lên xanh lam khoáng vật rực rỡ trên đỉnh cao.",
        "noteEn": "Mountain ridges grade smoothly from warm ochre bases to vivid mineral azurite crowns."
      },
      {
        "xPct": 80,
        "yPct": 62,
        "titleVi": "Trang viện ven sông và mái ngói giới họa",
        "titleEn": "Riverside Estate in Ruled-Line Detail",
        "noteVi": "Cụm nhà ngói có tường bao nép bên bến nước phẳng lặng, vẽ chuẩn xác từng nhịp mái và hành lang.",
        "noteEn": "A walled waterside compound displays exact eaves and corridors overlooking calm river shallows."
      }
    ]
  },
  {
    "id": "qh-089-thuy-hac-do",
    "indexNum": 89,
    "titleVi": "Thụy Hạc Đồ",
    "titleEn": "Auspicious Cranes",
    "titleZh": "瑞鹤图",
    "artistZh": "宋徽宗赵佶",
    "artistPinyin": "Song Huizong Zhao Ji",
    "artistVi": "Tống Huy Tông Triệu Cát",
    "dynasty": "Bắc Tống",
    "yearApprox": "1112",
    "medium": "silk",
    "inkTechnique": "Công bút hoa điểu hoàng gia, thạch thanh bình đồ, Sấu Kim Thể đề bạt",
    "dimensionsCm": "51.0 x 138.2",
    "museumHolding": "Bảo tàng tỉnh Liêu Ninh",
    "tombstone": {
      "vi": "Tác phẩm tiêu biểu nhất của hoàng đế nghệ sĩ Tống Huy Tông, khắc họa điềm lành hai mươi con hạc trắng bay lượn trên nóc điện Tuyên Đức thành Biện Kinh đêm Nguyên Tiêu năm 1112.",
      "en": "Signature painting by artist-emperor Song Huizong recording the auspicious evening in 1112 when twenty white cranes circled above Xuan De Gate in Kaifeng."
    },
    "brushworkAnatomy": {
      "vi": "Tống Huy Tông thiết lập bố cục táo bạo chưa từng có trong lịch sử tranh hoa điểu cung đình: toàn bộ kiến trúc điện Tuyên Đức bị hạ thấp xuống đúng một phần tư đáy tranh, chỉ lộ phần mái ngói lưu ly, đấu củng và hai con si vẫn chầu trời giữa làn mây ngũ sắc, nhường ba phần tư phía trên cho bầu trời xanh lam thẳm. Hai mươi con hạc trắng được vẽ bằng công bút tinh xảo đến từng sợi lông cánh, mỗi con một tư thế sải cánh, ngoái cổ hay hạ đậu trên bờ nóc không hề trùng lặp. Nền trời phủ đều màu thạch thanh pha mực nhạt, làm nổi bật tuyệt đối thân hạc trắng muốt điểm chỏm đầu son đỏ và đuôi mực đen. Phía trái trường quyển là bài ký và bài thơ thất ngôn do chính Huy Tông viết bằng thư pháp Sấu Kim Thể sắc mảnh như lưỡi kiếm, tạo sự thống nhất hoàn hảo giữa thi, thư và họa cung đình Bắc Tống.",
      "en": "Emperor Huizong devises an audacious composition unprecedented in court bird-and-flower art: the monumental palace roof of Xuan De Gate drops into the lower quarter amid swirling clouds, surrendering three-quarters of the silk to deep cerulean sky. Twenty white cranes soar and wheel overhead in individually varied postures—gliding, banking, turning, and perching on the ridge finials—without a single repeated silhouette. Even mineral blue washes set off luminous lead-white plumage accented with crisp black tail tips and vermilion crowns. To the left, Huizong's personal prose record and heptasyllabic poem in razor-sharp Slender Gold calligraphy unite poetry, brushwork, and imperial aesthetics."
    },
    "sealsAndColophons": [
      {
        "textZh": "政和壬辰上元之次夕",
        "pinyin": "Zhenghe renchen shangyuan zhi cixi",
        "ownerVi": "Tống Huy Tông Triệu Cát (Sấu Kim Thể tự đề)",
        "noteEn": "Autograph Slender Gold inscription by Emperor Huizong recording the event on the night after the 1112 Lantern Festival."
      },
      {
        "textZh": "御书",
        "pinyin": "Yushu",
        "ownerVi": "Tống Huy Tông Triệu Cát",
        "noteEn": "Calabash-shaped imperial calligraphy seal stamped directly over Huizong's stylized cipher signature (Tianxia Yiren)."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 34,
        "titleVi": "Đàn hạc trắng sải cánh trên nền trời xanh",
        "titleEn": "Flock of Cranes Against Cerulean Sky",
        "noteVi": "Mười tám con hạc bay lượn đa dạng góc độ, nét lông trắng sắc nét nổi bật trên lớp màu thạch thanh đồng nhất.",
        "noteEn": "Eighteen airborne cranes wheel at varied angles, their crisp white feathers glowing against uniform mineral blue."
      },
      {
        "xPct": 52,
        "yPct": 78,
        "titleVi": "Mái điện Tuyên Đức và hai con hạc đậu nóc",
        "titleEn": "Palace Roof with Two Perched Cranes",
        "noteVi": "Chi tiết đấu củng và bờ nóc vẽ giới họa chính xác, hai con hạc đứng đối xứng trên đôi si vẫn giữa mây lành.",
        "noteEn": "Ruled-line brackets and ridge tiles anchor the lower edge while two cranes perch symmetrically on the finials."
      },
      {
        "xPct": 18,
        "yPct": 48,
        "titleVi": "Bài ký và thơ đề bằng Sấu Kim Thể",
        "titleEn": "Slender Gold Imperial Colophon",
        "noteVi": "Nét chữ mảnh gân guốc đặc trưng của Triệu Cát ghi chép tường tận điềm lành đêm 16 tháng Giêng năm 1112.",
        "noteEn": "Huizong's razor-fine Slender Gold script documents the auspicious sighting on the sixteenth night of the first lunar month."
      }
    ]
  },
  {
    "id": "qh-090-thinh-cam-do",
    "indexNum": 90,
    "titleVi": "Thính Cầm Đồ",
    "titleEn": "Listening to the Qin",
    "titleZh": "听琴图",
    "artistZh": "宋徽宗赵佶",
    "artistPinyin": "Song Huizong Zhao Ji",
    "artistVi": "Tống Huy Tông",
    "dynasty": "Bắc Tống",
    "yearApprox": "khoảng 1100-1125",
    "medium": "silk",
    "inkTechnique": "Công bút nhân vật cung đình, thiết sắc thanh nhã, trúc tùng tinh tả",
    "dimensionsCm": "147.2 x 51.3",
    "museumHolding": "Bảo tàng Cố Cung Bắc Kinh",
    "tombstone": {
      "vi": "Bức trục đứng thanh tao của Tống Huy Tông (hoặc họa viện dưới chỉ đạo trực tiếp của ông), mô tả đạo sĩ áo đen gảy cổ cầm dưới gốc tùng cho hai vị quan thưởng âm.",
      "en": "Refined hanging scroll attributed to Emperor Huizong depicting a Daoist-robed zither player performing beneath an ancient pine for two attentive court officials."
    },
    "brushworkAnatomy": {
      "vi": "Bố cục bức trục dọc tuân theo hình tam giác cân tĩnh tại: người gảy cổ cầm mặc đạo bào huyền sắc ngồi chính giữa phía trên, đối diện hai vị quan mặc áo đỏ và áo xanh ngồi thấp hơn trên đôn đá hai bên, cùng một tiểu đồng đứng chắp tay bên trái. Điểm đặc sắc nhất là nghệ thuật vẽ âm thanh bằng sự tĩnh lặng: bàn tay người gảy đàn đặt nhẹ trên dây cầm, vị quan áo đỏ cúi đầu nhắm hờ mắt lắng nghe, còn vị quan áo xanh ngẩng mặt hướng trọn ánh nhìn về phía nhạc công. Phía sau nhân vật là thân tùng cổ thẳng vươn cùng dây lăng tiêu hoa đỏ leo quấn và khóm trúc xanh mảnh dẻ vẽ công bút sắc sảo, giúp khung cảnh sân vườn cung đình thêm thanh u. Chiếc kỷ đá nhỏ đặt lư hương cổ ở tiền cảnh trung tâm tạo trục cân xứng hoàn hảo và khép kín vòng tròn lắng nghe.",
      "en": "The vertical hanging scroll rests on a serene triangular arrangement: the black-robed qin player sits elevated at center, flanked below by red- and green-robed listeners on garden stools and a quiet boy attendant at left. Sound becomes visible through posture alone: poised fingers touch the silk strings while the crimson-robed official bows in deep concentration and his green-robed companion gazes upward intently. Behind them, an upright pine entwined with flowering trumpet vines and crisp green bamboo stalks forms an austere garden backdrop rendered with fine academy precision. A small stone incense stand at bottom center seals the circular focus of musical absorption."
    },
    "sealsAndColophons": [
      {
        "textZh": "听琴图",
        "pinyin": "Tingqin tu",
        "ownerVi": "Tống Huy Tông Triệu Cát",
        "noteEn": "Three-character title written in Slender Gold script at the upper right, accompanied by the emperor's cipher at lower left."
      },
      {
        "textZh": "吟征调商灶下桐",
        "pinyin": "Yin zhi diao shang zaoxia tong",
        "ownerVi": "Thái Kinh (tể tướng Bắc Tống)",
        "noteEn": "Poem inscribed at the upper left by Grand Councilor Cai Jing praising the ruler's sublime qin melody."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 52,
        "titleVi": "Nhân vật mặc đạo bào đen gảy cổ cầm",
        "titleEn": "Black-Robed Qin Player",
        "noteVi": "Thân hình thẳng tắp, mũ đạo sĩ và áo bào đen tạo trọng tâm uy nghiêm giữa sắc xanh của tùng trúc.",
        "noteEn": "Upright posture, Daoist cap, and dark robe establish a serene focal point amid surrounding greenery."
      },
      {
        "xPct": 26,
        "yPct": 72,
        "titleVi": "Vị quan áo đỏ cúi đầu nhập thần",
        "titleEn": "Red-Robed Official Absorbed in Music",
        "noteVi": "Thế ngồi nghiêng đầu nhẹ và hai tay giấu trong tay áo rộng diễn tả trạng thái tĩnh tâm thưởng nhạc.",
        "noteEn": "Tilted head and hands tucked inside wide crimson sleeves convey total meditative absorption."
      },
      {
        "xPct": 52,
        "yPct": 22,
        "titleVi": "Cổ tùng quấn dây lăng tiêu hoa đỏ",
        "titleEn": "Ancient Pine with Trumpet Vines",
        "noteVi": "Nét lá thông tỉa từng kim sắc nét kết hợp chùm hoa đỏ cam buông rủ tạo điểm nhấn màu sắc phía trên.",
        "noteEn": "Individually inked pine needles pair with drooping orange-red blossoms to enliven the upper register."
      }
    ]
  },
  {
    "id": "qh-091-muc-truc-do",
    "indexNum": 91,
    "titleVi": "Mực Trúc Đồ",
    "titleEn": "Ink Bamboo",
    "titleZh": "墨竹图",
    "artistZh": "文同",
    "artistPinyin": "Wen Tong",
    "artistVi": "Văn Đồng",
    "dynasty": "Bắc Tống",
    "yearApprox": "khoảng 1018-1079",
    "medium": "silk",
    "inkTechnique": "Thủy mặc tả ý, nồng diện đạm bối, bút pháp thư pháp nhập họa",
    "dimensionsCm": "131.6 x 105.4",
    "museumHolding": "Bảo tàng Cố Cung Quốc gia, Đài Bắc",
    "tombstone": {
      "vi": "Tác phẩm kinh điển của Văn Đồng, người sáng lập Hồ Châu trúc phái và khởi nguồn thành ngữ hung hữu thành trúc, đưa kỹ pháp thư pháp thuần túy vào tranh mực trúc.",
      "en": "Canonical ink-bamboo hanging scroll by Wen Tong, founder of the Huzhou Bamboo School and source of the idiom having the complete bamboo in mind before lifting the brush."
    },
    "brushworkAnatomy": {
      "vi": "Văn Đồng chỉ dùng duy nhất một cành trúc rủ ngược từ góc trên bên trái, uốn cong mạnh thành chữ S mềm mại rồi vươn vọt sang phải mà lấp đầy khí thế toàn bộ bức trục lớn. Toàn bộ tác phẩm chỉ sử dụng mực đen đơn sắc trên nền lụa cổ, không tô màu hay vẽ thêm tảng đá nào. Kỹ thuật đột phá nồng diện đạm bối thể hiện rõ qua cách phân tầng sắc độ lá: những chiếc lá hướng về phía người xem được quét bằng mực đậm dày dặn, trong khi lá ở mặt sau hoặc khuất sâu dùng mực nhạt loãng, tạo chiều sâu lập thể tức thì mà không cần ánh sáng đổ bóng. Mỗi nét lá trúc mang trọn khí lực của chữ lệ và chữ thảo với điểm khởi bút chắc, thân lá no mực và đầu lá vuốt nhọn như mũi kiếm. Nhịp điệu thưa dày giữa các đốt thân và chùm lá toát lên cốt cách thanh cao, chính trực của sĩ đại phu Bắc Tống.",
      "en": "Wen Tong commands an expansive hanging scroll using a single inverted bamboo branch sweeping down from the upper left in a resilient S-curve before springing rightward. Painted exclusively in monochrome ink on silk without rocks or color, the scroll showcases his celebrated dark-front, light-back foliage technique: leaves facing forward are brushed in dense black ink, while overlapping rear leaves appear in pale grey wash, creating instant spatial depth without shading. Each leaf stroke channels calligraphic energy from clerical and cursive script, beginning firmly, swelling at mid-blade, and tapering to a razor point. Balanced intervals of nodes and clustered leaves embody Northern Song literati integrity."
    },
    "sealsAndColophons": [
      {
        "textZh": "静闲居士",
        "pinyin": "Jingxian jushi",
        "ownerVi": "Văn Đồng (ấn triện tác giả)",
        "noteEn": "Rare artist seal impressed on the scroll linking it directly to Wen Tong's Huzhou studio."
      },
      {
        "textZh": "乾隆御览之宝",
        "pinyin": "Qianlong yulan zhi bao",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Qing imperial inspection seal confirming its entry into the palace Shiqu Baoji catalog."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 26,
        "yPct": 34,
        "titleVi": "Đoạn thân trúc uốn chữ S rủ ngược",
        "titleEn": "Inverted S-Curve Bamboo Stalk",
        "noteVi": "Thân trúc vẽ liền mạch từng đốt có độ chuyển áp lực tinh tế, tạo thế vươn đàn hồi mạnh mẽ từ mép trái.",
        "noteEn": "Segmented stalks drawn with controlled brush pressure create a taut, springy arc from the left margin."
      },
      {
        "xPct": 58,
        "yPct": 52,
        "titleVi": "Tầng lá nồng diện đạm bối",
        "titleEn": "Dark-Front and Light-Back Leaves",
        "noteVi": "Sự tương phản sắc độ giữa lá mực đậm phía trước và lá mực loãng phía sau dựng nên không gian ba chiều sống động.",
        "noteEn": "Contrast between dense black foreground leaves and pale grey background leaves generates immediate depth."
      },
      {
        "xPct": 78,
        "yPct": 44,
        "titleVi": "Đầu lá vuốt nhọn mang bút lực thư pháp",
        "titleEn": "Calligraphic Tapered Leaf Tips",
        "noteVi": "Những chùm lá vươn ra khoảng trống bên phải thu bút sắc gọn như nét phẩy của đại gia thư pháp.",
        "noteEn": "Outstretched leaves projecting into open silk finish with sharp calligraphic flicks."
      }
    ]
  },
  {
    "id": "qh-092-kho-moc-quai-thach-do",
    "indexNum": 92,
    "titleVi": "Khô Mộc Quái Thạch Đồ",
    "titleEn": "Wood and Rock",
    "titleZh": "枯木怪石图",
    "artistZh": "苏轼",
    "artistPinyin": "Su Shi",
    "artistVi": "Tô Thức",
    "dynasty": "Bắc Tống",
    "yearApprox": "khoảng 1080-1089",
    "medium": "paper",
    "inkTechnique": "Khô bút thảo thư nhập họa, thủy mặc văn nhân tả ý trên giấy",
    "dimensionsCm": "26.3 x 50.0",
    "museumHolding": "Sưu tập tư nhân (nguyên tàng bộ sưu tập Abe Nhật Bản)",
    "tombstone": {
      "vi": "Tác phẩm hội họa chân tích cực hiếm của đại văn hào Tô Thức (Tô Đông Pha), biểu tượng khai sinh tinh thần văn nhân họa trọng khí vận hơn hình tự.",
      "en": "Extremely rare surviving painting by Northern Song polymath Su Shi, manifesto of literati ink painting prioritizing inner spirit and calligraphic expression over literal likeness."
    },
    "brushworkAnatomy": {
      "vi": "Tô Thức giải phóng hoàn toàn hội họa khỏi tiêu chuẩn tả thực cung đình khi đặt một gốc cây khô xoắn vặn như sừng hươu bên cạnh tảng quái thạch cuộn xoáy và vài nhánh trúc non gai góc trên mảnh giấy nhỏ. Kỹ thuật phi bạch khô bút lấy thẳng từ thư pháp hành thảo: nét mực quét vòng quanh tảng đá tựa như vỏ ốc xoắn trôn, vừa dồn nén u uất vừa bung tỏa khí phách bất khuất của bậc sĩ phu nhiều lần bị biếm trích. Thân cây khô uốn cong đột ngột rồi đâm hai nhánh nhọn chĩa thẳng lên khoảng giấy trống, phá vỡ mọi quy ước hài hòa êm đẹp thường thấy. Phía sau tảng đá, vài khóm trúc nhỏ và cỏ dại chấm bằng mực đậm sắc tạo điểm tựa mặt đất tối giản. Giá trị lịch sử của cuộn tranh còn nhân lên bội phần nhờ hai bài thơ đề bạt nguyên bản của Mễ Phất và Lưu Lương Tả ngay phía sau họa tâm.",
      "en": "Su Shi breaks decisively with courtly realism by placing a gnarled, antler-like withered tree beside a swirling, vortex-shaped boulder and spiky dwarf bamboo on a modest paper sheet. Employing dry flying-white brushwork borrowed directly from cursive calligraphy, he coils ink lines around the rock like a spiral shell, channeling the pent-up frustration and resilience of an exiled statesman. The dry trunk twists abruptly before thrusting forked limbs upward into empty paper, defying conventional decorative balance. Sparse dark ink strokes behind the boulder anchor brief shoots of bamboo and wild grass. Contemporary colophons by Mi Fu and Liu Liangzuo attached directly behind the painting confirm its towering stature in literati history."
    },
    "sealsAndColophons": [
      {
        "textZh": "米芾题诗",
        "pinyin": "Mi Fu tishi",
        "ownerVi": "Mễ Phất (đồng thời Bắc Tống)",
        "noteEn": "Autograph poetic colophon by Northern Song calligrapher Mi Fu celebrating Su Shi's untrammeled brushwork."
      },
      {
        "textZh": "刘良佐跋",
        "pinyin": "Liu Liangzuo ba",
        "ownerVi": "Lưu Lương Tả (bạn hữu thời Bắc Tống)",
        "noteEn": "Direct contemporary colophon by scholar Liu Liangzuo mounted immediately after the painting."
      },
      {
        "textZh": "王厚之印",
        "pinyin": "Wang Houzhi yin",
        "ownerVi": "Vương Hậu Chi (nhà sưu tập Nam Tống)",
        "noteEn": "Southern Song collector seal confirming early transmission among connoisseurs."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 34,
        "yPct": 58,
        "titleVi": "Tảng quái thạch cuộn xoáy nét khô bút",
        "titleEn": "Vortex-Shaped Rock in Dry Brush",
        "noteVi": "Những vòng mực khô cuộn tròn liên tiếp như ruột ốc diễn tả nội tâm uất kết nhưng bền bỉ của Tô Đông Pha.",
        "noteEn": "Concentric dry-ink spirals coil like a snail shell, externalizing Su Shi's turbulent yet steadfast spirit."
      },
      {
        "xPct": 54,
        "yPct": 34,
        "titleVi": "Cành khô vặn xoắn vươn như sừng hươu",
        "titleEn": "Antler-Like Withered Branches",
        "noteVi": "Thân cây gầy guộc ngoặt gấp rồi chẻ nhánh sắc nhọn bằng nét thảo thư dứt khoát trên nền giấy trống.",
        "noteEn": "The lean trunk bends sharply and splits into jagged twigs drawn with cursive calligraphic force."
      },
      {
        "xPct": 72,
        "yPct": 68,
        "titleVi": "Khóm trúc non mọc sau tảng đá",
        "titleEn": "Dwarf Bamboo Behind the Rock",
        "noteVi": "Vài nét trúc sắc mảnh mực đậm mọc vút lên sau đá, tạo nhịp đối trọng nhỏ gọn nhưng đầy sinh lực.",
        "noteEn": "Crisp dark ink shoots spring up behind the boulder, offering a taut, vital counterpoint to the dead tree."
      }
    ]
  },
  {
    "id": "qh-093-tay-vien-nha-tap-do",
    "indexNum": 93,
    "titleVi": "Tây Viên Nhã Tập Đồ",
    "titleEn": "Elegant Gathering in the Western Garden",
    "titleZh": "西园雅集图",
    "artistZh": "李公麟",
    "artistPinyin": "Li Gonglin",
    "artistVi": "Lý Công Lân",
    "dynasty": "Bắc Tống (truyền bản cổ)",
    "yearApprox": "khoảng 1087",
    "medium": "paper",
    "inkTechnique": "Bạch miêu thủy mặc thuần túy, hành vân lưu thủy miêu, không thiết sắc",
    "dimensionsCm": "28.5 x 315.0",
    "museumHolding": "Bảo tàng Cố Cung Quốc gia, Đài Bắc (hệ truyền bản cổ)",
    "tombstone": {
      "vi": "Kiệt tác nhân vật họa bạch miêu gắn với Lý Công Lân, ghi lại buổi tao ngộ văn chương huyền thoại của mười sáu bậc danh sĩ Bắc Tống như Tô Thức, Hoàng Đình Kiên và Mễ Phất tại Tây Viên.",
      "en": "Classic monochrome baimiao figure scroll associated with Li Gonglin portraying the famed literary gathering of sixteen Northern Song luminaries including Su Shi, Huang Tingjian, and Mi Fu."
    },
    "brushworkAnatomy": {
      "vi": "Lý Công Lân kế thừa đường nét cổ điển của Cố Khải Chi và Ngô Đạo Tử nhưng lược bỏ hoàn toàn màu sắc để nâng kỹ thuật bạch miêu (vẽ nét mực đen thuần túy) lên tầm nghệ thuật độc lập. Toàn bộ trường quyển tổ chức mười sáu vị danh sĩ cùng thị đồng thành năm cụm hoạt động trong khu vườn thanh u đầy tùng, trúc, chuối cảnh và suối đá: Tô Thức mài mực viết chữ, Lý Công Lân vẽ tranh Quy Khứ Lai Đồ, Trần Cảnh Nguyên gảy đàn Nguyễn, Mễ Phất đề chữ lên vách đá và thiền sư Viên Thông đàm đạo cùng Lưu Cự Tế. Đường nét hành vân lưu thủy miêu uyển chuyển, thanh đậm nhịp nhàng làm bật lên chất vải áo bào mềm rủ cùng khí độ ung dung của từng văn nhân. Không cần sắc đỏ hay xanh, chính sự biến hóa tinh vi của độ đậm nhạt nét mực và khoảng trống mặt giấy đã tái hiện trọn vẹn đỉnh cao phong lưu học thuật thời Bắc Tống.",
      "en": "Li Gonglin inherits linear mastery from Gu Kaizhi and Wu Daozi while eliminating color entirely, elevating pure monochrome ink-outline drawing (baimiao) into an autonomous art form. The scroll arranges sixteen eminent scholars and attendants into five relaxed groups amid pines, plantains, bamboo, and garden streams: Su Shi writing calligraphy, Li Gonglin painting, Chen Jingyuan strumming a lute, Mi Fu inscribing a cliff face, and Master Yuantong conversing on Buddhist doctrine. Flowing cloud-and-water ink lines modulate smoothly in thickness, distinguishing crisp silk robes from individual scholarly temperaments. Pure line rhythm and generous blank paper sustain the refined aura of Northern Song literati culture."
    },
    "sealsAndColophons": [
      {
        "textZh": "西园雅集图记",
        "pinyin": "Xiyuan yaji tu ji",
        "ownerVi": "Mễ Phất (bài ký kinh điển)",
        "noteEn": "Classic descriptive record attributed to Mi Fu identifying each scholar, posture, and activity within the garden."
      },
      {
        "textZh": "石渠宝笈",
        "pinyin": "Shiqu baoji",
        "ownerVi": "Nội phủ triều Thanh",
        "noteEn": "Qing imperial inventory seal marking the canonical palace transmission of the composition."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 22,
        "yPct": 56,
        "titleVi": "Tô Thức cầm bút đề chữ bên bàn đá",
        "titleEn": "Su Shi Writing at the Garden Table",
        "noteVi": "Tô Đông Pha đội mũ cao cầm bút lông viết chữ trên giấy trải, vây quanh là Vương Sân, Sái Triệu và Lý Chi Nghi.",
        "noteEn": "Su Shi wears a tall scholar's cap while writing at a stone table surrounded by admiring friends."
      },
      {
        "xPct": 52,
        "yPct": 50,
        "titleVi": "Lý Công Lân họa tranh và Trần Cảnh Nguyên gảy đàn",
        "titleEn": "Li Gonglin Painting and Lute Recital",
        "noteVi": "Cụm trung tâm quy tụ Hoàng Đình Kiên xem tranh và các danh sĩ thưởng tiếng đàn Nguyễn dưới tán tùng.",
        "noteEn": "The central group gathers Huang Tingjian viewing a scroll alongside companions listening to the lute."
      },
      {
        "xPct": 82,
        "yPct": 44,
        "titleVi": "Mễ Phất ngẩng đầu đề chữ lên vách đá",
        "titleEn": "Mi Fu Inscribing the Cliff Face",
        "noteVi": "Mễ Phất vung bút viết đại tự lên tảng đá cao bên suối, thể hiện cá tính phóng khoáng nổi tiếng của ông.",
        "noteEn": "Mi Fu reaches upward to brush large characters onto a garden crag, capturing his exuberant personality."
      }
    ]
  },
  {
    "id": "qh-094-van-co-quy-han-do",
    "indexNum": 94,
    "titleVi": "Văn Cơ Quy Hán Đồ",
    "titleEn": "Lady Wenji's Return to China",
    "titleZh": "文姬归汉图",
    "artistZh": "陈居中",
    "artistPinyin": "Chen Juzhong",
    "artistVi": "Trần Cư Trung (bộ cổ Tống)",
    "dynasty": "Nam Tống",
    "yearApprox": "khoảng 1201-1204",
    "medium": "silk",
    "inkTechnique": "Công bút nhân vật mã họa, thiết sắc tinh tế, phối cảnh thảo nguyên sa mạc",
    "dimensionsCm": "147.4 x 107.7",
    "museumHolding": "Bảo tàng Cố Cung Quốc gia, Đài Bắc",
    "tombstone": {
      "vi": "Bức trục lớn giàu bi cảm của họa sĩ Họa viện Nam Tống Trần Cư Trung, khắc họa khoảnh khắc Thái Văn Cơ chia ly Tả Hiền Vương và hai con nhỏ trên thảo nguyên để trở về đất Hán.",
      "en": "Poignant Southern Song academy hanging scroll by Chen Juzhong portraying poet Cai Wenji bidding farewell to her Xiongnu husband and two young children before returning to Han China."
    },
    "brushworkAnatomy": {
      "vi": "Trần Cư Trung xử lý một đề tài lịch sử đầy giằng xé nội tâm bằng bố cục mở rộng theo đường chéo từ khu lều trại Hung Nô ở trung cảnh phải xuống đoàn kỵ mã đón dâu ở góc dưới trái. Dưới gốc liễu khẳng khiu giữa thảo nguyên mênh mông, Thái Văn Cơ và Tả Hiền Vương ngồi đối diện trên tấm thảm lông giữa buổi tiệc tiễn biệt, bên cạnh là hai đứa trẻ ngây thơ níu áo mẹ tạo nên tâm điểm xúc động mạnh mẽ. Nét bút công bút mảnh chắc đặc tả tỉ mỉ từng nếp mũ lông thú, dây cương da, cung tên, cờ đuôi nheo và từng thớ lông trên mười mấy con ngựa chiến thảo nguyên. Bảng màu đất vàng sa mạc, nâu sẫm của lều nỉ tương phản với sắc đỏ son, xanh lam trên y phục quý tộc và yên ngựa, khiến bầu không khí chia ly vừa trang trọng vừa man mác nỗi cô quạnh biên ải. Đặt trong bối cảnh Nam Tống mất nửa giang sơn phương Bắc, tác phẩm còn gửi gắm tâm sự hoài cố hương sâu kín của thời đại.",
      "en": "Chen Juzhong stages this emotionally torn historical episode along a sweeping diagonal descending from the Xiongnu yurt encampment at center right to the waiting Han escort at lower left. Beneath a sparse steppe willow, Cai Wenji and the Xiongnu chieftain sit facing one another on a felt carpet at their farewell meal, while her two young children cling nearby as the emotional center. Fine academy brushwork records fur-trimmed hats, leather harnesses, bows, fluttering banners, and muscular steppe horses with documentary precision. Earthy desert ochres and dark felt tents contrast with crimson and mineral blue robes, evoking austere frontier solitude. Painted during the Southern Song loss of northern territories, the scene resonates with quiet longing for home."
    },
    "sealsAndColophons": [
      {
        "textZh": "陈居中",
        "pinyin": "Chen Juzhong",
        "ownerVi": "Trần Cư Trung (chữ ký tác giả)",
        "noteEn": "Artist signature inscribed discreetly near the lower edge verifying Southern Song academy authorship."
      },
      {
        "textZh": "乾隆御题诗",
        "pinyin": "Qianlong yuti shi",
        "ownerVi": "Thanh Cao Tông Càn Long",
        "noteEn": "Imperial poem inscribed in the upper sky reflecting on Cai Wenji's sorrowful homecoming."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 58,
        "yPct": 56,
        "titleVi": "Tiệc tiễn biệt dưới trướng nỉ Hung Nô",
        "titleEn": "Farewell Banquet by the Felt Yurt",
        "noteVi": "Thái Văn Cơ và Tả Hiền Vương ngồi đối diện trên thảm, hai con nhỏ quấn quýt bên mẹ trong phút giây ly biệt.",
        "noteEn": "Cai Wenji and the Xiongnu prince sit opposite on a carpet as their two children cling close before parting."
      },
      {
        "xPct": 28,
        "yPct": 78,
        "titleVi": "Đoàn kỵ mã và ngựa chiến thảo nguyên",
        "titleEn": "Escort Horsemen and Steppe Steeds",
        "noteVi": "Bầy ngựa thắng yên gấm và lính hộ tống đứng chờ ở góc trái dưới, thể hiện tài vẽ ngựa xuất chúng của Trần Cư Trung.",
        "noteEn": "Saddled steeds and armed escorts wait at lower left, showcasing Chen Juzhong's celebrated equine draftsmanship."
      },
      {
        "xPct": 76,
        "yPct": 34,
        "titleVi": "Rặng liễu biên ải và cờ hiệu trong gió",
        "titleEn": "Frontier Willows and Wind-Swept Banners",
        "noteVi": "Tán liễu thưa cùng ngọn cờ bay nghiêng trên nền thảo nguyên trống trải tô đậm cảm giác gió lạnh biên thùy.",
        "noteEn": "Sparse willow boughs and streaming banners against open plains heighten the chill of the northern frontier."
      }
    ]
  },
  {
    "id": "qh-095-dap-ca-do",
    "indexNum": 95,
    "titleVi": "Đạp Ca Đồ",
    "titleEn": "Singing and Stomping on a Country Path",
    "titleZh": "踏歌图",
    "artistZh": "马远",
    "artistPinyin": "Mǎ Yuǎn",
    "artistVi": "Mã Viễn",
    "dynasty": "Nam Tống",
    "yearApprox": "Khoảng 1190–1224",
    "medium": "silk",
    "inkTechnique": "Đại phủ phách thuấn, thủy mặc đạm thái",
    "dimensionsCm": "192.5 x 111.0 cm",
    "museumHolding": "Cố Cung Bác Vật Viện, Bắc Kinh",
    "tombstone": {
      "vi": "Trục họa khổ lớn tiêu biểu của Viện thể Nam Tống do Mã Viễn sáng tác dưới triều Ninh Tông. Tác phẩm ghép hai tầng không gian tương phản giữa đỉnh núi mờ sương trên cao và con đường bờ đê rộn nhịp nông dân say rượu ca hát bên dưới.",
      "en": "A monumental Southern Song court hanging scroll painted by Ma Yuan during Emperor Ningzong's reign. The scroll pairs towering misty peaks above with a lively embankment below where peasants stomp and sing after a bountiful harvest."
    },
    "brushworkAnatomy": {
      "vi": "Mã Viễn tổ chức bố cục theo nguyên tắc thượng hư hạ thực và đối trọng chéo đặc trưng của phong cách Mã nhất giác. Khối đá cận cảnh góc dưới bên trái được tạo hình bằng đại phủ phách thuấn với cạnh bút nghiêng, nét chém sắc gọn như rìu bổ, tương phản rõ rệt với dải sương mù lưu bạch rộng lớn cắt ngang lưng chừng tranh. Tán tùng bách vươn nhánh gãy góc cứng cáp, lá tùng chấm mực đậm tạo nhịp điệu chắc khỏe. Phía trên, đỉnh núi nhọn vươn thẳng vào khoảng không mờ nhạt được nhuộm mực loãng nhiều lớp kết hợp màu thanh lục nhẹ, gợi không khí ẩm ướt sau mưa vùng Giang Nam. Cụm nhân vật nông phu đi dọc bờ đê vẽ bằng nét chiết lô miêu tinh tế, thân hơi nghiêng, tay vung nhịp đạp ca, tạo đối trọng sinh động trước sự trầm tĩnh của sơn thủy.",
      "en": "Ma Yuan structures the hanging scroll through a diagonal balance of dense foreground mass against expansive mist-filled void. The craggy boulders in the lower left are carved with broad axe-cut texture strokes applied with a slanted brush, yielding crisp geometric facets that contrast sharply with the luminous silk reserve across the middle register. Gnarled pine branches bend at taut angles with clusters of dark ink needles anchoring the edge. Above the vaporous band, towering peaks emerge in pale ink washes tinted with muted mineral green, evoking humid Jiangnan air after rain. Along the winding dike below, four peasants rendered in crisp iron-wire drapery lines sway in rhythmic motion, enlivening the quiet monumental landscape."
    },
    "sealsAndColophons": [
      {
        "textZh": "宿雨清畿甸，朝阳丽帝城。丰年人乐业，垅上踏歌行。",
        "pinyin": "Sù yǔ qīng jī diàn, zhāo yáng lì dì chéng. Fēng nián rén lè yè, lǒng shàng tà gē xíng.",
        "ownerVi": "Tống Ninh Tông Triệu Khoáng (ngự đề thất ngôn tuyệt cú)",
        "noteEn": "Imperial quatrain inscribed at the upper right by Emperor Ningzong celebrating clear skies after rain and joyful harvest singing."
      },
      {
        "textZh": "马远",
        "pinyin": "Mǎ Yuǎn",
        "ownerVi": "Mã Viễn (lạc khoản gốc trái phía dưới)",
        "noteEn": "Artist signature inscribed discreetly near the lower-left cliff face."
      },
      {
        "textZh": "乾隆御览之宝",
        "pinyin": "Qiánlóng yùlǎn zhī bǎo",
        "ownerVi": "Thanh Cao Tông Càn Long (ấn giám thưởng)",
        "noteEn": "Imperial inspection seal of Emperor Qianlong stamped in the upper margin."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 58,
        "yPct": 82,
        "titleVi": "Nhóm nông phu đạp ca trên bờ đê",
        "titleEn": "Singing Peasants on the Dike",
        "noteVi": "Bốn nhân vật mặc áo vải thô, người chống gậy, kẻ vỗ tay nhún bước theo nhịp, nét vẽ gọn và giàu biểu cảm.",
        "noteEn": "Four rustic figures in coarse tunics clap and step in rhythm along the narrow embankment, drawn with brisk, expressive contours."
      },
      {
        "xPct": 22,
        "yPct": 68,
        "titleVi": "Tảng đá lớn và đại phủ phách thuấn",
        "titleEn": "Foreground Cliff with Axe-Cut Strokes",
        "noteVi": "Cạnh bút nằm nghiêng quét mực đậm nhạt tạo mặt đá góc cạnh, làm trụ thị giác vững cho toàn bộ nửa dưới.",
        "noteEn": "Broad angled brushstrokes define sharp rock planes in graded ink, grounding the lower-left corner."
      },
      {
        "xPct": 72,
        "yPct": 22,
        "titleVi": "Ngự đề của Tống Ninh Tông",
        "titleEn": "Emperor Ningzong Imperial Colophon",
        "noteVi": "Bốn câu thơ chữ hành khải thanh thoát nằm trên khoảng trống lụa sáng, gắn kết trực tiếp ý thơ với cảnh họa.",
        "noteEn": "Four lines of graceful running-standard calligraphy sit in the luminous upper reserve, uniting poetic theme and painting."
      }
    ]
  },
  {
    "id": "qh-096-thuy-do-thap-nhi-canh",
    "indexNum": 96,
    "titleVi": "Thủy Đồ Thập Nhị Cảnh",
    "titleEn": "Twelve Views of Water",
    "titleZh": "水图十二景",
    "artistZh": "马远",
    "artistPinyin": "Mǎ Yuǎn",
    "artistVi": "Mã Viễn",
    "dynasty": "Nam Tống",
    "yearApprox": "Khoảng 1222",
    "medium": "silk",
    "inkTechnique": "Câu tuyến bạch miêu kết hợp nhiễm đạm thái",
    "dimensionsCm": "26.8 x 41.6 cm (mỗi tờ, 12 tờ)",
    "museumHolding": "Cố Cung Bác Vật Viện, Bắc Kinh",
    "tombstone": {
      "vi": "Bộ sách diệp gồm 12 bức vẽ thuần túy về nước do Mã Viễn thực hiện, mỗi tờ mang tên đề riêng của Dương Hoàng hậu triều Nam Tống. Bộ tranh ghi lại mười hai trạng thái biến hóa của sóng nước từ mặt hồ lặng gió đến cuộn trào Hoàng Hà.",
      "en": "A twelve-leaf album devoted exclusively to studies of water by Ma Yuan, each leaf titled by Empress Yang of the Southern Song. The sequence catalogs twelve distinct states of water, from placid autumn pools to surging Yellow River rapids."
    },
    "brushworkAnatomy": {
      "vi": "Trong bộ Thủy Đồ Thập Nhị Cảnh, Mã Viễn loại bỏ gần như toàn bộ núi đá, cây cối và nhân vật để đưa mặt nước thành chủ thể độc lập duy nhất. Họa sĩ vận dụng biến hóa nét trung phong mảnh sắc với tốc độ đi bút linh hoạt: ở tờ Thu Thủy Hồi Ba, đường sóng chạy song song nhịp nhàng rồi xoáy nhẹ; ở tờ Hoàng Hà Nghịch Lưu, nét bút tung hoành mạnh mẽ, chồng lớp tạo xoáy nước cuộn dâng dữ dội; còn ở tờ Hàn Đường Thanh Thiển, các nét ngắt quãng thưa thớt hòa cùng lớp mực xanh xám loãng gợi mặt ao mùa đông trong vắt. Kỹ thuật nhuộm màu đạm thái bằng hoa thanh và phấn trắng chấm nhẹ trên đầu ngọn sóng giúp bọt nước nổi rõ trên nền lụa cổ, biến vật thể vô định hình thành cấu trúc thị giác có nhịp điệu chặt chẽ.",
      "en": "In Twelve Views of Water, Ma Yuan strips away mountains, trees, and figures so that water stands alone as the primary pictorial subject. He modulates fine centered-tip linework with shifting speed and pressure: in Autumn Waters Swelling, parallel ripples coil gently inward; in Yellow River Breaching Its Course, aggressive overlapping arcs build violent crests; in Clear Shallows of a Cold Pond, sparse broken lines float over translucent washes to convey wintry stillness. Subtle tints of indigo and touches of shell white along wave tips lift the foam off the silk ground, turning fluid motion into disciplined rhythmic pattern."
    },
    "sealsAndColophons": [
      {
        "textZh": "洞庭风细 / 层次波澜 / 黄河逆流 / 寒塘清浅",
        "pinyin": "Dòngtíng fēng xì / Céngcì bōlán / Huánghé nìliú / Hántáng qīngqiǎn",
        "ownerVi": "Dương Hoàng hậu (Dương Muội Tử, đề tên từng tờ)",
        "noteEn": "Poetic four-character leaf titles inscribed in refined calligraphy by Empress Yang."
      },
      {
        "textZh": "丙申御览",
        "pinyin": "Bǐngshēn yùlǎn",
        "ownerVi": "Ấn giám định nội phủ triều Thanh",
        "noteEn": "Qing court catalog seal recording imperial viewing in the bingshen year."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 52,
        "titleVi": "Xoáy sóng Hoàng Hà Nghịch Lưu",
        "titleEn": "Surging Vortices in Yellow River Rapids",
        "noteVi": "Các nét câu tuyến cong gắt đan chéo theo chiều ngược dòng, diễn tả áp lực dòng chảy xiết và bọt sóng tung cao.",
        "noteEn": "Interlocking curved contours thrust against the current, capturing hydraulic force and cresting spray."
      },
      {
        "xPct": 25,
        "yPct": 35,
        "titleVi": "Lớp sóng gợn gió Động Đình",
        "titleEn": "Gentle Wind Ripples on Dongting",
        "noteVi": "Đường mực mảnh đều kéo dài ngang khung lụa với khoảng hở nhỏ tạo cảm giác gió thu lướt nhẹ trên mặt hồ rộng.",
        "noteEn": "Even, horizontal ink filaments spaced cleanly across the silk convey a light autumn breeze skimming the lake."
      },
      {
        "xPct": 82,
        "yPct": 20,
        "titleVi": "Đề tự của Dương Hoàng hậu",
        "titleEn": "Calligraphic Title by Empress Yang",
        "noteVi": "Nét chữ khải pha hành mềm mại ở góc trên từng tờ, xác lập chủ đề và cảm xúc riêng biệt cho mỗi dạng sóng.",
        "noteEn": "Supple regular-running script in the upper corner establishes the distinct mood of each water study."
      }
    ]
  },
  {
    "id": "qh-097-khe-son-thanh-vien-do",
    "indexNum": 97,
    "titleVi": "Khê Sơn Thanh Viễn Đồ",
    "titleEn": "Pure and Remote View of Streams and Mountains",
    "titleZh": "溪山清远图",
    "artistZh": "夏圭",
    "artistPinyin": "Xià Guī",
    "artistVi": "Hạ Khuê",
    "dynasty": "Nam Tống",
    "yearApprox": "Khoảng 1200–1230",
    "medium": "paper",
    "inkTechnique": "Đại phủ phách thuấn, tha nê đới thủy thuấn, thuần thủy mặc",
    "dimensionsCm": "46.5 x 889.1 cm",
    "museumHolding": "Cố Cung Bác Vật Viện, Đài Bắc",
    "tombstone": {
      "vi": "Trường quyển thủy mặc trên giấy dài gần chín mét của Hạ Khuê, đại diện tiêu biểu cho khuynh hướng Hạ bán biên thời Nam Tống. Cuộn tranh dẫn người xem đi qua chuỗi cảnh sông núi, cầu gỗ, tùng cổ và thuyền chài mở ra rồi khép lại trong sương khói.",
      "en": "An ink-on-paper handscroll nearly nine meters long by Xia Gui, epitomizing the one-side compositional aesthetic of Southern Song court painting. The scroll guides viewers across shifting sequences of cliffs, timber bridges, pines, and distant boats."
    },
    "brushworkAnatomy": {
      "vi": "Khác với đa số họa phẩm viện thể vẽ trên lụa, Hạ Khuê chọn chất liệu giấy hút mực mạnh để phát huy tối đa sắc độ khô, ướt, đậm, nhạt của thủy mặc thuần túy. Bố cục trường quyển triển khai theo nhịp đóng mở liên hoàn: các khối vách đá dựng đứng áp sát một bên mép tranh nhường nửa còn lại cho mặt nước mênh mông và khoảng trống sương mù, tạo nên danh xưng Hạ bán biên. Bút pháp nổi bật là kỹ thuật tha nê đới thủy thuấn kết hợp đại phủ phách thuấn: đầu bút thấm nhiều nước ở phần bụng nhưng chấm mực đặc ở mũi, quét một nét nghiêng đã hiện rõ cả khối sáng tối lẫn độ nhám bề mặt đá. Nét vẽ nhân vật, cầu tre và mái đình chỉ vài chấm mực gọn sắc nhưng giữ tỷ lệ không gian cực kỳ chuẩn xác.",
      "en": "Departing from the court preference for silk, Xia Gui paints on absorbent paper to maximize tonal shifts between dry, wet, dense, and pale ink. The long handscroll unfolds in alternating closed and open passages, clustering steep cliffs along one margin while leaving the opposite expanse open to misty water—the hallmark of his half-side framing. His signature technique pairs broad axe-cut strokes with mud-dragging wet washes: loading the brush belly with water and the tip with dark ink, a single slanted sweep models both rock volume and rough texture simultaneously. Tiny travelers, wooden bridges, and pavilions rendered in minimal ink dots anchor the vast spatial scale."
    },
    "sealsAndColophons": [
      {
        "textZh": "溪山清远",
        "pinyin": "Xīshān qīngyuǎn",
        "ownerVi": "Đề dẫn đầu quyển đời Minh",
        "noteEn": "Frontispiece title inscription naming the handscroll Pure and Remote View of Streams and Mountains."
      },
      {
        "textZh": "陈川跋语",
        "pinyin": "Chén Chuān báyǔ",
        "ownerVi": "Trần Xuyên (đề bạt đời Minh, ghi nhận bút lực Hạ Khuê)",
        "noteEn": "Ming dynasty colophon by Chen Chuan praising Xia Gui's mastery of ink tonalities and spatial voids."
      },
      {
        "textZh": "乾隆鉴赏",
        "pinyin": "Qiánlóng jiànshǎng",
        "ownerVi": "Thanh Cao Tông Càn Long (ấn giám thưởng)",
        "noteEn": "Imperial appreciation seal of Emperor Qianlong affirming the scroll's inclusion in the Qing court collection."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 28,
        "yPct": 62,
        "titleVi": "Vách đá lớn với tha nê đới thủy thuấn",
        "titleEn": "Cliff Face with Wet Dragged Ink",
        "noteVi": "Nét bút nghiêng bản rộng vừa chấm mực đậm vừa loang nước nhẹ, tạo độ sắc cạnh và ẩm mượt đặc trưng trên mặt giấy.",
        "noteEn": "Wide slanted strokes blend dark ink edges into wet pale washes, articulating sharp stone planes on absorbent paper."
      },
      {
        "xPct": 54,
        "yPct": 70,
        "titleVi": "Cầu gỗ bắc qua khe núi",
        "titleEn": "Timber Bridge over the Gorge",
        "noteVi": "Nhịp cầu thanh mảnh kết nối hai bờ đá, có du khách nhỏ đi qua làm điểm đo tỷ lệ cho không gian bao la.",
        "noteEn": "A slender trestle bridge links opposing banks, with miniature travelers establishing human scale against the towering cliffs."
      },
      {
        "xPct": 78,
        "yPct": 44,
        "titleVi": "Mặt nước lưu bạch và thuyền xa",
        "titleEn": "Open Water Reserve and Distant Boat",
        "noteVi": "Khoảng giấy trắng rộng không vẽ sóng, chỉ điểm một con thuyền nhỏ và dãy núi mờ để mở sâu tầm mắt.",
        "noteEn": "Unpainted paper forms a tranquil river expanse punctuated only by a distant skiff and faint mountain silhouettes."
      }
    ]
  },
  {
    "id": "qh-098-tu-canh-son-thuy",
    "indexNum": 98,
    "titleVi": "Tứ Cảnh Sơn Thủy",
    "titleEn": "Landscapes of the Four Seasons",
    "titleZh": "四景山水图",
    "artistZh": "刘松年",
    "artistPinyin": "Liú Sōngnián",
    "artistVi": "Lưu Tùng Niên",
    "dynasty": "Nam Tống",
    "yearApprox": "Khoảng 1190–1225",
    "medium": "silk",
    "inkTechnique": "Tiểu phủ phách thuấn, công bút thanh lục trọng thái",
    "dimensionsCm": "41.3 x 69.5 cm (mỗi quyển, 4 quyển)",
    "museumHolding": "Cố Cung Bác Vật Viện, Bắc Kinh",
    "tombstone": {
      "vi": "Bộ bốn bức thủ quyển mô tả cảnh xuân, hạ, thu, đông tại biệt nghiệp quý tộc vùng Tây Hồ Lâm An do Lưu Tùng Niên sáng tác. Tranh kết hợp bút pháp kiến trúc giới họa chuẩn xác với sắc màu thanh lục tươi sáng của họa viện Nam Tống.",
      "en": "A set of four handscrolls by Liu Songnian depicting spring, summer, autumn, and winter around an aristocratic estate near West Lake in Lin'an. The paintings fuse precise architectural linework with crisp blue-and-green mineral pigments."
    },
    "brushworkAnatomy": {
      "vi": "Lưu Tùng Niên thuộc nhóm Nam Tống Tứ Gia, nổi tiếng bởi lối vẽ công chỉnh, chặt chẽ và không gian kiến trúc tinh vi. Bốn bức xuân, hạ, thu, đông giữ chung mạch bối cảnh sơn trang ven hồ nhưng thay đổi triệt để sắc độ và khí hậu: cảnh xuân chấm hoa đào hồng và liễu xanh mềm mại quanh cầu đá; cảnh hạ mở hiên thủy tạ hóng mát giữa sen nở và bóng cây rậm; cảnh thu nhuộm lá phong đỏ rực bên đình đọc sách; cảnh đông dùng phấn trắng tô mái ngói, cành tùng và mặt tuyết lạnh. Đá núi trong cả bốn quyển đều dùng tiểu phủ phách thuấn gọn ghẽ, đường nét thẳng dứt khoát rồi phủ màu thạch thanh, thạch lục mỏng đều, giúp chi tiết cầu gỗ, lan can và nhân vật sĩ đại phu nổi bật hài hòa.",
      "en": "One of the Four Masters of the Southern Song, Liu Songnian is celebrated for meticulous craftsmanship and poised architectural settings. Across the four seasonal scrolls, a lakeside villa shifts through distinct atmospheric moods: spring brings blooming peach blossoms and tender willows beside a stone bridge; summer opens a waterside pavilion to lotus breezes; autumn sets crimson maples around a scholar's study; winter layers lead white over snow-laden pines and tiled eaves. Rocks are faceted with crisp small axe-cut strokes glazed in thin malachite and azurite washes, while refined ruled lines articulate railings, bridges, and leisurely scholars."
    },
    "sealsAndColophons": [
      {
        "textZh": "刘松年画",
        "pinyin": "Liú Sōngnián huà",
        "ownerVi": "Lưu Tùng Niên (lạc khoản trên thân cây hoặc bờ đá)",
        "noteEn": "Artist signature inscribed quietly along the tree trunk and stone bank."
      },
      {
        "textZh": "乾隆御览之宝 / 嘉庆御览之宝",
        "pinyin": "Qiánlóng yùlǎn zhī bǎo / Jiāqìng yùlǎn zhī bǎo",
        "ownerVi": "Hoàng đế Càn Long và Gia Khánh triều Thanh",
        "noteEn": "Imperial inspection seals of Emperors Qianlong and Jiaqing confirming Qing palace provenance."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 34,
        "yPct": 58,
        "titleVi": "Thủy tạ mùa hạ và nét giới họa",
        "titleEn": "Summer Waterside Pavilion",
        "noteVi": "Kết cấu cột, mái ngói, bình phong và lan can gỗ vẽ bằng nét thước chuẩn xác, bên trong có sĩ nhân ngồi nghỉ.",
        "noteEn": "Pillars, eaves, folding screens, and balustrades are drawn with measured architectural precision framing a resting scholar."
      },
      {
        "xPct": 68,
        "yPct": 42,
        "titleVi": "Rừng phong đỏ cảnh thu",
        "titleEn": "Crimson Maples in Autumn",
        "noteVi": "Lá phong chấm chu sa và yên chi chồng lớp trên tán mực loãng, tạo điểm nhấn ấm giữa nền lụa cổ trầm.",
        "noteEn": "Layered dabs of cinnabar and rouge over diluted ink washes create warm autumn accents against aged silk."
      },
      {
        "xPct": 22,
        "yPct": 76,
        "titleVi": "Mái tuyết trắng và cầu đá cảnh đông",
        "titleEn": "Snow-Blanketed Bridge in Winter",
        "noteVi": "Phấn trắng tô dày vừa phải trên lưng cầu và cành thông, tương phản với nền trời nhuộm mực xám lạnh.",
        "noteEn": "Mineral white highlights rest along the arched bridge and pine boughs against a cool ink-washed winter sky."
      }
    ]
  },
  {
    "id": "qh-099-thai-vi-do",
    "indexNum": 99,
    "titleVi": "Thái Vi Đồ",
    "titleEn": "Gathering Wild Herbs",
    "titleZh": "采薇图",
    "artistZh": "李唐",
    "artistPinyin": "Lǐ Táng",
    "artistVi": "Lý Đường",
    "dynasty": "Nam Tống",
    "yearApprox": "Khoảng 1127–1150",
    "medium": "silk",
    "inkTechnique": "Tiểu phủ phách thuấn, đinh đầu thử vĩ miêu, đạm thái",
    "dimensionsCm": "27.2 x 90.5 cm",
    "museumHolding": "Cố Cung Bác Vật Viện, Bắc Kinh",
    "tombstone": {
      "vi": "Thủ quyển nhân vật cố sự của Lý Đường, khắc họa Bá Di và Thúc Tề thời Thương mạt ẩn cư trên núi Thủ Dương, thà hái rau vi ăn chứ không chịu hưởng lộc nhà Chu. Tác phẩm gửi gắm khí tiết trung nghĩa trong bối cảnh Nam Tống mới thiên đô.",
      "en": "A narrative handscroll by Li Tang portraying Boyi and Shuqi, late Shang loyalists who retreated to Mount Shouyang to gather wild vetch rather than serve the Zhou dynasty. Painted after the Song court fled south, it expresses steadfast loyalty."
    },
    "brushworkAnatomy": {
      "vi": "Lý Đường đặt toàn bộ trọng tâm câu chuyện vào cuộc đối thoại lặng lẽ giữa Bá Di và Thúc Tề dưới gốc tùng cổ trên sườn núi đá. Nếp áo hai nhân vật vẽ bằng đinh đầu thử vĩ miêu với khởi bút nhấn chắc, thu bút sắc nhọn và gãy góc, truyền tải khí chất cương trực nhưng tiều tụy sau thời gian dài chịu đói. Gương mặt Bá Di gầy hốc hác, ánh mắt kiên định hướng về phía Thúc Tề đang cúi người lắng nghe, bên cạnh là giỏ tre và cuốc nhỏ hái rau vi. Khối đá nền phía sau áp dụng tiểu phủ phách thuấn sắc gọn, hòa cùng tán phong và thân tùng vặn xoắn tạo khung vòm khép kín ôm lấy nhân vật, loại bỏ mọi chi tiết thừa để dồn trọn sức nặng tâm lý vào tư thế và ánh nhìn.",
      "en": "Li Tang concentrates the narrative on a quiet exchange between Boyi and Shuqi beneath an ancient pine on a rocky ledge. Their robes are drawn with nail-head rat-tail brushstrokes—firmly pressed at the start and tapering sharply at angular turns—conveying austere resolve despite physical deprivation. Boyi's gaunt face and steady gaze meet Shuqi's attentive posture, flanked by a bamboo basket and small hoe for digging wild herbs. Behind them, chiseled boulders rendered with crisp small axe-cut strokes and twisting pine boughs form a protective enclosure, eliminating extraneous scenery to focus full emotional weight on stance and expression."
    },
    "sealsAndColophons": [
      {
        "textZh": "河阳李唐画伯夷叔齐",
        "pinyin": "Héyáng Lǐ Táng huà Bóyí Shūqí",
        "ownerVi": "Lý Đường (lạc khoản trên vách đá bên trái)",
        "noteEn": "Artist's nine-character signature on the left cliff face identifying both painter and historical subjects."
      },
      {
        "textZh": "宋高宗御府收藏印及宋元名家题跋",
        "pinyin": "Sòng Gāozōng yùfǔ shōucáng yìn jí Sòng Yuán míngjiā tíbá",
        "ownerVi": "Nội phủ Nam Tống và các học giả Tống - Nguyên (như Tống Kỳ, Khưu Viễn)",
        "noteEn": "Southern Song palace seals paired with Song and Yuan literary colophons praising the scroll's moral gravity."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 44,
        "yPct": 58,
        "titleVi": "Thần thái cương trực của Bá Di",
        "titleEn": "Resolute Expression of Boyi",
        "noteVi": "Khuôn mặt gầy guộc, râu thưa, hai tay ôm gối với nét áo gấp khúc cứng cỏi, khắc họa rõ khí tiết bất khuất.",
        "noteEn": "Gaunt features, sparse beard, and angular folded drapery around clasped knees capture Boyi's unyielding moral stance."
      },
      {
        "xPct": 62,
        "yPct": 64,
        "titleVi": "Giỏ tre và cuốc nhỏ hái rau vi",
        "titleEn": "Herb Basket and Digging Hoe",
        "noteVi": "Đạo cụ tối giản đặt sát bên Thúc Tề, trực tiếp xác định tích cổ núi Thủ Dương mà không cần chữ giải thích.",
        "noteEn": "A simple woven basket and iron hoe resting beside Shuqi directly identify the Mount Shouyang legend."
      },
      {
        "xPct": 26,
        "yPct": 42,
        "titleVi": "Vách đá lạc khoản Lý Đường",
        "titleEn": "Inscribed Cliff with Li Tang Signature",
        "noteVi": "Vết rìu chém sắc gọn tạo mặt đá phẳng nhám, nơi Lý Đường đề chín chữ nhỏ ghi quê quán Hà Dương.",
        "noteEn": "Faceted axe-cut rock planes frame the discreet nine-character signature recording Li Tang's native Heyang."
      }
    ]
  },
  {
    "id": "qh-100-luc-quan-tu-do",
    "indexNum": 100,
    "titleVi": "Lục Quân Tử Đồ",
    "titleEn": "Six Gentlemen in Zen Splashed Ink",
    "titleZh": "六君子图",
    "artistZh": "梁楷",
    "artistPinyin": "Liáng Kǎi",
    "artistVi": "Lương Khải",
    "dynasty": "Nam Tống",
    "yearApprox": "Khoảng 1200–1230",
    "medium": "paper",
    "inkTechnique": "Giảm bút bát mặc, Thiền họa thủy mặc phóng khoáng",
    "dimensionsCm": "73.0 x 32.0 cm",
    "museumHolding": "Bộ sưu tập Thiền họa Tống - Nhật (hệ truyền bản Lương Khải)",
    "tombstone": {
      "vi": "Tác phẩm Thiền họa gắn với mạch giảm bút bát mặc của Lương Khải thời Nam Tống, tối giản hình khối chỉ còn vài mảng mực đẫm và nét thảo tốc độ cao. Tranh chuyển hóa đề tài sáu hình tượng thanh cao thành không gian ngộ đạo tĩnh tại và dứt khoát.",
      "en": "A Southern Song Chan ink work associated with Liang Kai's abbreviated splashed-ink idiom, paring form down to bold tonal washes and rapid cursive strokes. The composition translates six noble motifs into an austere space of sudden clarity."
    },
    "brushworkAnatomy": {
      "vi": "Rời bỏ danh vị đãi chiếu họa viện Nam Tống để theo đuổi mỹ học Thiền tông, Lương Khải cắt bỏ toàn bộ đường viền tỉ mỉ của lối công bút nhằm hướng tới trạng thái đốn ngộ ngay trên mặt giấy. Ở bản vẽ Lục Quân Tử Đồ theo mạch giảm bút bát mặc này, bố cục để trống hơn hai phần ba diện tích giấy, tạo vùng không gian trắng rộng mở cho thị giác nghỉ ngơi. Các mảng thân cành hoặc hình khối chính được đặt bằng bút lông bản rộng thấm mực nước đậm nhạt xen kẽ, kết thúc bằng vài nét khô sắc tốc độ nhanh giống bút pháp thảo thư. Sự tương phản mạnh giữa mảng mực ướt loang tự nhiên và điểm nhấn mực tiêu đặc ở trọng tâm tạo nhịp điệu dứt khoát, không lặp nét và không sửa chữa, phản ánh tinh thần trực chỉ nhân tâm của Thiền họa cuối Nam Tống.",
      "en": "Having rejected court honors at the Southern Song Painting Academy for Chan monastic circles, Liang Kai stripped away meticulous outlines in pursuit of immediacy on absorbent paper. In this abbreviated splashed-ink rendering of Six Gentlemen, more than two-thirds of the sheet remains unpainted reserve, giving the composition breathing room. Core forms are laid down with a broad, wet-loaded brush combining pale and saturated ink pools, punctuated by rapid dry-brush accents akin to wild cursive calligraphy. The sharp tension between freely bleeding washes and concentrated burnt-ink focal marks admits no retouching, embodying the direct, unhesitating spirit of late Southern Song Chan painting."
    },
    "sealsAndColophons": [
      {
        "textZh": "梁楷",
        "pinyin": "Liáng Kǎi",
        "ownerVi": "Lương Khải (lạc khoản giản lược mép tranh)",
        "noteEn": "Abbreviated artist signature inscribed briskly along the lower margin."
      },
      {
        "textZh": "禅月清风",
        "pinyin": "Chányuè qīngfēng",
        "ownerVi": "Ấn giám thưởng Thiền lâm Tống - Nhật",
        "noteEn": "Monastic appreciation seal linking the scroll to Sino-Japanese Chan temple collections."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 45,
        "yPct": 62,
        "titleVi": "Mảng mực bát mặc trung tâm",
        "titleEn": "Central Splashed-Ink Mass",
        "noteVi": "Lớp mực ướt loang tự nhiên trên thớ giấy tạo chuyển độ sáng tối liền mạch chỉ trong một lần hạ bút.",
        "noteEn": "A single wet-loaded ink wash bleeds across paper fibers to produce seamless tonal modeling without outline."
      },
      {
        "xPct": 64,
        "yPct": 48,
        "titleVi": "Nét giảm bút tốc độ cao",
        "titleEn": "High-Speed Abbreviated Strokes",
        "noteVi": "Vài nét bút khô mảnh quét ngang dứt khoát như thảo thư, chốt cấu trúc và hướng chuyển động cho cụm hình.",
        "noteEn": "A few brisk dry-brush strokes cut across the wet ink like cursive script, locking the compositional rhythm."
      },
      {
        "xPct": 25,
        "yPct": 26,
        "titleVi": "Khoảng lưu bạch Thiền ý",
        "titleEn": "Expansive Chan Negative Space",
        "noteVi": "Diện tích giấy trắng rộng phía trên cân bằng khối mực đặc bên dưới, gợi trạng thái tĩnh lặng và hư không.",
        "noteEn": "Generous unpainted paper above counterbalances the dark ink core below, evoking stillness and emptiness."
      }
    ]
  },
  {
    "id": "qh-101-bat-mac-tien-nhan-do",
    "indexNum": 101,
    "titleVi": "Bát Mặc Tiên Nhân Đồ",
    "titleEn": "Immortal in Splashed Ink",
    "titleZh": "泼墨仙人图",
    "artistZh": "梁楷",
    "artistPinyin": "Liáng Kǎi",
    "artistVi": "Lương Khải",
    "dynasty": "Nam Tống",
    "yearApprox": "Khoảng 1200–1220",
    "medium": "paper",
    "inkTechnique": "Bát mặc đại tả ý, giảm bút nhân vật",
    "dimensionsCm": "48.7 x 27.7 cm",
    "museumHolding": "Cố Cung Bác Vật Viện, Đài Bắc",
    "tombstone": {
      "vi": "Kiệt tác nhân vật đại tả ý trên giấy của Lương Khải, vẽ vị tiên ông bụng phệ, áo rộng phanh ngực đang bước đi lảo đảo trong cơn say. Toàn bức chỉ dùng hơn mười mảng mực đậm nhạt nhưng khắc họa trọn vẹn thần thái tự tại siêu thoát.",
      "en": "Liang Kai's celebrated splashed-ink figure study on paper depicts a potbellied immortal strolling unsteadily in loose robes. Executed in barely a dozen broad ink washes, the work captures exuberant, untrammeled spirit."
    },
    "brushworkAnatomy": {
      "vi": "Bát Mặc Tiên Nhân Đồ đánh dấu bước ngoặt lớn từ lối vẽ nhân vật đường nét sang nghệ thuật tạo hình bằng mảng mực thuần túy. Lương Khải sử dụng bút lông to bản thấm đẫm nước và mực, quét mạnh thành những mảng lớn ở hai vai, tay áo rộng và vạt bào rủ xuống, để nước mực tự thẩm thấu và loang nhẹ thành các sắc độ xám đậm nhạt tự nhiên. Phần thắt lưng và đôi giày chấm bằng mực tiêu đặc nhất nhằm giữ trọng tâm thị giác cho dáng đi xiêu vẹo. Trái ngược hoàn toàn với thân hình vẽ cực thoáng, ngũ quan trên gương mặt—trán hói cao, mắt híp nhỏ, mũi và miệng cười hóm hỉnh—lại được điểm bằng vài nét mảnh gọn và tinh tế. Mười mấy nét bút không thừa không thiếu đã đẩy nghệ thuật giảm bút Nam Tống lên đỉnh cao tả thần.",
      "en": "Immortal in Splashed Ink marks a decisive break from linear figure painting toward pure tonal massing. Liang Kai wields a broad, heavily loaded brush to sweep wide ink planes across the shoulders, billowing sleeves, and sagging robe, allowing moisture to bleed naturally into graded grays. The sash and slippers are anchored with the darkest burnt ink to stabilize the figure's tipsy stride. In sharp contrast to the fluid body washes, the facial features—bulging forehead, squinting eyes, small nose, and sly smile—are set down with a handful of crisp, delicate touches. In little more than a dozen strokes, the painting reaches the summit of abbreviated expressive portraiture."
    },
    "sealsAndColophons": [
      {
        "textZh": "梁楷",
        "pinyin": "Liáng Kǎi",
        "ownerVi": "Lương Khải (lạc khoản nhỏ bên phải phía dưới)",
        "noteEn": "Small two-character artist signature placed discreetly along the lower-right edge."
      },
      {
        "textZh": "乾隆御题诗：地行不识名和姓，大似高阳旧酒徒",
        "pinyin": "Qiánlóng yùtí shī: Dìxíng bù shí míng hé xìng, dà sì Gāoyáng jiù jiǔtú",
        "ownerVi": "Thanh Cao Tông Càn Long (ngự đề thơ thất ngôn trên khoảng trống phía trên)",
        "noteEn": "Poetic inscription by Emperor Qianlong above the figure comparing the unnamed immortal to an ancient wine-loving sage."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 34,
        "titleVi": "Ngũ quan điểm bút cực giản",
        "titleEn": "Minimalist Facial Features",
        "noteVi": "Trán dô lớn chừa trắng, mắt mũi miệng gom gọn ở phần dưới gương mặt bằng vài chấm mực mảnh đầy dí dỏm.",
        "noteEn": "A broad unpainted forehead rises above eyes, nose, and grin compressed into a few witty, fine ink touches."
      },
      {
        "xPct": 46,
        "yPct": 56,
        "titleVi": "Mảng mực bát mặc thân áo",
        "titleEn": "Broad Splashed-Ink Robe Washes",
        "noteVi": "Bút bản rộng quét ngang dọc tạo độ chuyển đậm nhạt liên tục cho tay áo và ngực bụng mà không cần đường viền.",
        "noteEn": "Wide brush sweeps establish the volume of sleeves and torso through shifting wet ink tones rather than contour lines."
      },
      {
        "xPct": 52,
        "yPct": 82,
        "titleVi": "Nét mực tiêu ở vạt áo và bước chân",
        "titleEn": "Burnt-Ink Accents at Hem and Feet",
        "noteVi": "Những nét mực đen đặc và ngắn ở gấu áo tạo lực kéo trọng trường, làm rõ dáng bước lảo đảo sinh động.",
        "noteEn": "Short strokes of dense black ink along the lower hem ground the figure and convey his swaying gait."
      }
    ]
  },
  {
    "id": "qh-102-luc-thi-do",
    "indexNum": 102,
    "titleVi": "Lục Thị Đồ",
    "titleEn": "Six Persimmons",
    "titleZh": "六柿图",
    "artistZh": "牧溪法常",
    "artistPinyin": "Mùxī Fǎcháng",
    "artistVi": "Mục Khê Pháp Thường",
    "dynasty": "Nam Tống",
    "yearApprox": "Khoảng 1250–1275",
    "medium": "paper",
    "inkTechnique": "Thuần thủy mặc ngũ sắc, vô cốt điểm nhiễm",
    "dimensionsCm": "36.2 x 38.1 cm",
    "museumHolding": "Long Quang Viện, Chùa Đại Đức (Daitoku-ji), Kyoto",
    "tombstone": {
      "vi": "Bức tĩnh vật thủy mặc Thiền họa trứ danh của thiền sư Mục Khê Pháp Thường, chỉ vẽ sáu quả hồng xếp hàng ngang trên nền giấy trắng. Dù bị giới bình họa chính thống thời Minh - Thanh xem nhẹ, tác phẩm lại được tôn vinh bậc nhất trong mỹ học Thiền Nhật Bản.",
      "en": "A renowned Chan ink still life by the monk-painter Muqi Fachang showing six persimmons arranged across bare paper. Overlooked by orthodox Ming-Qing critics, the scroll became a foundational icon of Zen aesthetics in Japan."
    },
    "brushworkAnatomy": {
      "vi": "Lục Thị Đồ là bài học kinh điển về mặc phân ngũ sắc—dùng duy nhất mực đen và nước để tạo ra đầy đủ sắc độ, khối lượng và cảm giác chất liệu. Sáu quả hồng đặt lệch nhẹ về nửa dưới mặt giấy, không có mặt bàn, bóng đổ hay đường chân trời, tạo cảm giác vừa trôi nổi vừa ổn định nhờ sự phân bổ trọng lượng thị giác tinh tế. Quả đậm nhất ở vị trí thứ ba từ phải sang mang mực đặc bóng mịn, làm mỏ neo cho toàn bố cục; quả ngoài cùng bên phải chỉ phác bằng đường viền mực loãng trong suốt như ánh sáng xuyên qua vỏ mỏng; bốn quả còn lại chuyển dần qua các cấp xám trung gian. Từng cuống hồng chấm bằng nét bút khô cứng, gãy gọn như chữ khải cổ, tạo điểm dừng sắc nét trên thân quả tròn mềm.",
      "en": "Six Persimmons is a masterclass in the classical principle of ink dividing into five tones, conveying volume, weight, and surface sheen solely through water and carbon ink. The six fruits sit low on the sheet without table, shadow, or horizon, achieving quiet equilibrium through careful tonal weighting. The third fruit from the right, saturated in velvety black ink, anchors the row; the rightmost persimmon is outlined in a pale translucent wash that reads like light passing through thin skin; the remaining four step through nuanced middle grays. Each calyx is struck with crisp, angular dry strokes reminiscent of archaic calligraphy, punctuating the soft rounded forms."
    },
    "sealsAndColophons": [
      {
        "textZh": "牧溪",
        "pinyin": "Mùxī",
        "ownerVi": "Mục Khê Pháp Thường (ấn vuông chu văn góc dưới)",
        "noteEn": "Square relief seal of the monk-painter Muqi stamped in the lower margin."
      },
      {
        "textZh": "龙光院传世宝藏铭记",
        "pinyin": "Lóngguāngyuàn chuánshì bǎocáng míngjì",
        "ownerVi": "Long Quang Viện, chùa Đại Đức (Kyoto, Nhật Bản)",
        "noteEn": "Temple provenance documentation recording long-term preservation at Ryoko-in, Daitoku-ji."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 58,
        "yPct": 68,
        "titleVi": "Quả hồng mực đặc làm trọng tâm",
        "titleEn": "Dense Black Anchor Persimmon",
        "noteVi": "Lớp mực đậm nhất toàn tranh tạo độ nặng thị giác, giữ cân bằng cho hai quả sáng màu ở rìa phải và rìa trái.",
        "noteEn": "The darkest ink tone in the scroll supplies visual gravity, balancing the paler fruits at either flank."
      },
      {
        "xPct": 78,
        "yPct": 66,
        "titleVi": "Quả hồng mực loãng ngoài cùng bên phải",
        "titleEn": "Translucent Pale Persimmon",
        "noteVi": "Chỉ dùng một vòng mực rất nhạt và khoảng giấy trắng bên trong, gợi độ chín mọng và ánh sáng dịu.",
        "noteEn": "A single pale ring enclosing bare paper suggests translucent ripeness and quiet luminosity."
      },
      {
        "xPct": 44,
        "yPct": 58,
        "titleVi": "Nét chấm cuống quả theo bút pháp thư pháp",
        "titleEn": "Calligraphic Calyx Accents",
        "noteVi": "Bốn nét chấm sắc gọn bằng đầu bút khô tạo độ tương phản cứng mềm rõ rệt với khối mực ướt của thân quả.",
        "noteEn": "Crisp dry-tip dots form the calyxes, setting sharp calligraphic accents against soft wet washes."
      }
    ]
  },
  {
    "id": "qh-103-phu-dung-cam-ke-do",
    "indexNum": 103,
    "titleVi": "Phù Dung Cẩm Kê Đồ",
    "titleEn": "Golden Pheasant and Cotton Rose",
    "titleZh": "芙蓉锦鸡图",
    "artistZh": "赵佶",
    "artistPinyin": "Zhào Jí",
    "artistVi": "Triệu Cát (Tống Huy Tông)",
    "dynasty": "Bắc Tống / Nam Tống viện bản",
    "yearApprox": "Khoảng 1101–1125",
    "medium": "silk",
    "inkTechnique": "Song câu điền thái công bút hoa điểu",
    "dimensionsCm": "81.5 x 53.6 cm",
    "museumHolding": "Cố Cung Bác Vật Viện, Bắc Kinh",
    "tombstone": {
      "vi": "Trục họa hoa điểu công bút điển hình của Họa viện Tống dưới danh hiệu Tống Huy Tông Triệu Cát. Bức tranh mô tả chim trĩ ngũ sắc đậu trên cành phù dung trĩu xuống, ngoái đầu nhìn đôi bướm trắng đang bay giữa sắc thu thanh nhã.",
      "en": "A quintessential Song court bird-and-flower hanging scroll bearing the signature and calligraphy of Emperor Huizong (Zhao Ji). A golden pheasant perches on a bending cotton-rose branch, glancing back at two white butterflies."
    },
    "brushworkAnatomy": {
      "vi": "Phù Dung Cẩm Kê Đồ thể hiện trình độ quan sát vật lý chuẩn xác và kỹ thuật công bút song câu điền thái đạt độ tinh xảo cực cao của họa viện hoàng gia Tống. Điểm đặc sắc nhất trong bố cục là độ cong trĩu xuống rất thực của cành phù dung dưới sức nặng của con chim trĩ, kết hợp hướng nhìn ngoái lại của đầu chim tạo đường dẫn thị giác khép kín lên đôi bướm góc trên bên phải. Từng lớp lông cổ màu vàng rực, lông lưng xanh lục và lông đuôi nâu chấm trắng đều được tỉa bằng bút lông cực mảnh chồng nhiều lớp màu khoáng (thạch hoàng, chu sa, thạch lục, hồ phấn) không lộ nét thô. Cánh hoa phù dung nhuộm màu chuyển sắc từ hồng phớt sang trắng, gân lá đi nét mực mảnh sắc, cân bằng hoàn hảo với bài thơ sấu kim thể mảnh cứng ở góc trên bên phải.",
      "en": "Golden Pheasant and Cotton Rose exemplifies the Song imperial academy's fusion of empirical observation with meticulous double-outline color filling. The compositional centerpiece is the realistic downward arc of the cotton-rose branch under the pheasant's weight, while the bird's backward glance directs the viewer's eye toward two fluttering white butterflies in the upper right. Every feather—golden ruff, emerald mantle, and barred tail—is built through repeated washes of mineral pigments (orpiment, cinnabar, malachite, and shell white) finished with hair-fine detailing. Softly graded pink-to-white petals and crisp leaf veins harmonize with the razor-sharp Slender Gold calligraphy inscribed above."
    },
    "sealsAndColophons": [
      {
        "textZh": "秋劲拒霜盛，峨冠锦羽鸡。已知全五德，安逸胜凫鹥。",
        "pinyin": "Qiū jìn jùshuāng shèng, éguān jǐnyǔ jī. Yǐ zhī quán wǔdé, ānyì shèng fúyī.",
        "ownerVi": "Tống Huy Tông Triệu Cát (ngự đề thơ ngũ ngôn thể Sấu Kim)",
        "noteEn": "Emperor Huizong's Slender Gold quatrain praising the pheasant's Five Virtues amid autumn cotton roses."
      },
      {
        "textZh": "宣和殿御制并书 / 天下一人（押）",
        "pinyin": "Xuānhédiàn yùzhì bìng shū / Tiānxià yīrén (yā)",
        "ownerVi": "Tống Huy Tông (lạc khoản và hoa áp Thiên Hạ Nhất Nhân)",
        "noteEn": "Imperial signature and stylized monogram cipher authenticating the palace studio work."
      },
      {
        "textZh": "宣和 / 政和 / 乾隆御览之宝",
        "pinyin": "Xuānhé / Zhènghé / Qiánlóng yùlǎn zhī bǎo",
        "ownerVi": "Ấn niên hiệu Tống Huy Tông và ấn giám thưởng Càn Long",
        "noteEn": "Northern Song reign seals paired with Emperor Qianlong's imperial collection stamp."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 46,
        "yPct": 54,
        "titleVi": "Bộ lông ngũ sắc và dáng trĩu cành",
        "titleEn": "Plumage Detail and Bending Branch",
        "noteVi": "Lông chim tỉa từng sợi mảnh bằng màu khoáng rực rỡ, cành phù dung uốn cong tự nhiên theo trọng lượng cơ thể chim.",
        "noteEn": "Fine mineral-pigment brushwork renders layered plumage as the branch flexes realistically beneath the bird's claws."
      },
      {
        "xPct": 76,
        "yPct": 34,
        "titleVi": "Đôi bướm trắng và đường dẫn ánh nhìn",
        "titleEn": "Pair of White Butterflies",
        "noteVi": "Hai cánh bướm phủ phấn trắng mỏng tạo điểm đối trọng nhẹ ở góc trên phải, kéo ánh nhìn từ đầu chim trĩ vươn lên.",
        "noteEn": "Delicate white-pigment butterflies float in the upper right, completing the diagonal gaze line from the pheasant."
      },
      {
        "xPct": 82,
        "yPct": 16,
        "titleVi": "Bài thơ chữ Sấu Kim của Tống Huy Tông",
        "titleEn": "Slender Gold Calligraphic Inscription",
        "noteVi": "Nét chữ mảnh sắc, đầu bút móc gọn đặc trưng Sấu Kim thể đặt trang trọng trên khoảng lụa trống.",
        "noteEn": "Crisp, tensile strokes of Slender Gold script sit cleanly in the upper-right silk reserve."
      }
    ]
  },
  {
    "id": "qh-104-xuyen-tien-hang-hai-do",
    "indexNum": 104,
    "titleVi": "Xuyên Tiễn Hàng Hải Đồ",
    "titleEn": "Song Maritime Merchant Vessel Crossing Waves",
    "titleZh": "穿箭航海图",
    "artistZh": "宋代佚名",
    "artistPinyin": "Sòngdài Yìmíng",
    "artistVi": "Vô danh họa sư Nam Tống",
    "dynasty": "Nam Tống",
    "yearApprox": "Khoảng 1160–1240",
    "medium": "silk",
    "inkTechnique": "Giới họa thuyền biển, thủy mặc đạm thái",
    "dimensionsCm": "31.5 x 64.2 cm",
    "museumHolding": "Học hệ tư liệu hải họa Nam Tống (bảo tàng hàng hải và cổ họa Tống)",
    "tombstone": {
      "vi": "Bức tranh giới họa hàng hải thời Tống mô tả thương thuyền phúc thuyền vượt sóng dữ như mũi tên xuyên nước trên tuyến Hải thượng Ty lộ. Tác phẩm ghi nhận kỹ thuật đóng tàu khoang kín nước, buồm nan tre và cấu trúc bánh lái đặc trưng của thương thuyền Nam Tống.",
      "en": "A Song-era maritime ruled-line painting depicting a seagoing merchant vessel slicing like an arrow through heavy swells along the Maritime Silk Road. The scroll documents Song shipbuilding features including battened sails and axial rudders."
    },
    "brushworkAnatomy": {
      "vi": "Tác phẩm vận dụng kỹ thuật giới họa chuẩn xác vốn thịnh hành trong xưởng họa Nam Tống để tái hiện cấu trúc cơ khí phức tạp của đại thương thuyền viễn dương. Thân tàu vẽ nghiêng nhẹ góc ba phần tư, phô bày rõ sống mũi cao vút, mạn gỗ ghép nhiều tầng, cột buồm chính dựng thẳng cùng hệ thống dây chằng căng gió và cánh buồm nan tre đặc trưng vùng Mân - Chiết. Quanh thân thuyền, họa sĩ dùng nét câu tuyến sóng nước gấp khúc và vòng xoáy liên hoàn kết hợp lớp mực xanh chàm nhạt để diễn tả tốc độ rẽ sóng mạnh mẽ như mũi tên lao đi. Trên boong, các thủy thủ kích thước nhỏ đang kéo dây buồm và quan sát hướng gió, được chấm bút linh hoạt bằng mực đậm, làm nổi bật quy mô đồ sộ của con tàu giữa đại dương mênh mông.",
      "en": "The painting employs the disciplined ruled-line drafting tradition of Southern Song workshops to document the engineering of an oceangoing merchant ship. Positioned at a dynamic three-quarter angle, the hull displays a high flared bow, layered timber planking, tall mainmast, taut rigging, and the multi-battened mat sails characteristic of Fujian and Zhejiang shipyards. Around the keel, tightly coiled ink wave contours glazed in pale indigo convey rapid forward momentum as the prow cuts through swells like a launched arrow. Miniature sailors hauling halyards and scanning the horizon are rendered in crisp dark dots, emphasizing the vessel's monumental scale against open sea."
    },
    "sealsAndColophons": [
      {
        "textZh": "海舶通蕃",
        "pinyin": "Hǎibó tōngfān",
        "ownerVi": "Ấn đề mục cổ thư hàng hải đời Tống - Nguyên",
        "noteEn": "Period collector seal referencing overseas maritime trade vessels."
      },
      {
        "textZh": "市舶遗风",
        "pinyin": "Shìbó yífēng",
        "ownerVi": "Đề ký giám thưởng thời Minh - Thanh về thương cảng Tuyền Châu - Minh Châu",
        "noteEn": "Later connoisseurship colophon linking the vessel type to the Song Maritime Trade Superintendencies at Quanzhou and Mingzhou."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 42,
        "titleVi": "Cánh buồm nan tre căng gió",
        "titleEn": "Battened Bamboo-Mat Main Sail",
        "noteVi": "Các thanh nan tre ngang chia mặt buồm thành nhiều nếp thẳng đều, phản ánh công nghệ điều chỉnh góc gió tiên tiến thời Tống.",
        "noteEn": "Horizontal bamboo battens divide the sail into rigid panels, illustrating Song-era aerodynamic sail control."
      },
      {
        "xPct": 70,
        "yPct": 68,
        "titleVi": "Mũi tàu rẽ sóng xuyên nước",
        "titleEn": "Prows Slicing Heavy Swells",
        "noteVi": "Đường sóng cuộn tròn kết hợp chấm phấn trắng ở bọt nước làm rõ lực xé nước và tốc độ tiến về phía trước của thương thuyền.",
        "noteEn": "Coiling wave lines accented with shell-white spray convey the force and speed of the bow cutting through open sea."
      },
      {
        "xPct": 30,
        "yPct": 60,
        "titleVi": "Kết cấu khoang lái và thủy thủ trên boong",
        "titleEn": "Stern Cabin and Deck Crew",
        "noteVi": "Buồng chỉ huy nhiều cửa sổ ở đuôi tàu và nhóm thủy thủ đang thao tác dây néo được vẽ sắc nét theo đúng tỷ lệ.",
        "noteEn": "A multi-windowed stern deckhouse and active crew members handling rigging are rendered with strict proportional clarity."
      }
    ]
  },
  {
    "id": "qh-105-canh-chuc-do",
    "indexNum": 105,
    "titleVi": "Canh Chức Đồ",
    "titleEn": "Pictures of Tilling and Weaving",
    "titleZh": "耕织图",
    "artistZh": "楼璹",
    "artistPinyin": "Lóu Shú",
    "artistVi": "Lâu Thọ",
    "dynasty": "Nam Tống",
    "yearApprox": "Khoảng 1132–1145",
    "medium": "silk",
    "inkTechnique": "Bạch miêu công bút kết hợp đạm thái tự sự",
    "dimensionsCm": "32.5 x 1034.0 cm (hệ truyền bản Tống - Nguyên)",
    "museumHolding": "Phòng trưng bày Nghệ thuật Freer (bản mô Nguyên Trình Khởi) & Bảo tàng Tỉnh Hắc Long Giang (bản Tàm Chức Đồ Nam Tống)",
    "tombstone": {
      "vi": "Bộ tranh thơ khuyến nông nổi tiếng do huyện lệnh Ư Tiềm là Lâu Thọ sáng tác dâng lên Tống Cao Tông, hệ thống hóa 21 công đoạn trồng lúa và 24 công đoạn trồng dâu nuôi tằm dệt lụa. Tác phẩm mở đầu truyền thống đồ phổ nông tang kéo dài đến tận triều Thanh.",
      "en": "A landmark agricultural and sericultural picture-poem cycle created by County Magistrate Lou Shou for Emperor Gaozong, codifying 21 rice-farming stages and 24 silk-weaving steps. It initiated an enduring visual manual tradition across later dynasties."
    },
    "brushworkAnatomy": {
      "vi": "Lâu Thọ xây dựng Canh Chức Đồ theo cấu trúc tự sự liên hoàn, mỗi công đoạn lao động là một phân cảnh độc lập nối tiếp nhau bằng bờ ruộng, hàng liễu, mương nước và mái nhà tranh vùng Giang Nam. Đường nét chủ đạo thuộc lối bạch miêu mảnh chắc, rõ ràng, ưu tiên tính chính xác của công cụ sản xuất như cày khúc viên, guồng đạp nước long cốt, khung cửi dệt gấm và chậu ươm tơ. Nhân vật nông phu và tàm phụ có dáng điệu cúi, gánh, đạp, quay tơ hết sức sinh động, trang phục giản dị được nhuộm màu đạm thái nhẹ bằng nâu đất, xanh chàm và vàng nhạt. Nhờ phối hợp chặt chẽ giữa hình họa tường minh và bài thơ ngũ ngôn giải thích bên cạnh, bộ tranh đạt giá trị song song về mỹ thuật phong tục và sử liệu kỹ thuật nông nghiệp thời Nam Tống.",
      "en": "Lou Shou organizes Pictures of Tilling and Weaving as a continuous narrative frieze in which each labor stage unfolds within its own vignette linked by paddies, irrigation canals, willows, and Jiangnan thatched cottages. Crisp, even baimiao ink contours prioritize technical clarity for implements such as curved-beam plows, dragon-bone treadle pumps, reeling basins, and drawlooms. Farmers and silk weavers stoop, carry, tread, and spin with natural bodily weight, tinted lightly in earthen ochre, muted indigo, and soft buff washes. Paired directly with five-character explanatory poems, the cycle balances genre artistry with precise documentation of Southern Song rural technology."
    },
    "sealsAndColophons": [
      {
        "textZh": "耕图二十一诗 / 织图二十四诗",
        "pinyin": "Gēngtú èrshíyī shī / Zhītú èrshísì shī",
        "ownerVi": "Lâu Thọ (nguyên tác thơ ngũ ngôn kèm từng phân cảnh)",
        "noteEn": "Lou Shou's original forty-five five-character poems detailing each step of wet-rice farming and silk production."
      },
      {
        "textZh": "贵织山堂 / 乾隆御览之宝",
        "pinyin": "Guìzhī Shāntáng / Qiánlóng yùlǎn zhī bǎo",
        "ownerVi": "Thanh Cao Tông Càn Long (lưu trữ tại Quý Chức Sơn Đường, Viên Minh Viên)",
        "noteEn": "Qing imperial storage and viewing seals from the Hall of Honoring Weaving at the Yuanmingyuan."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 24,
        "yPct": 62,
        "titleVi": "Cảnh cày bừa và guồng nước long cốt",
        "titleEn": "Plowing and Dragon-Bone Waterwheel",
        "noteVi": "Cấu tạo trục gỗ, bàn đạp và máng dẫn nước được mô tả rành mạch, cho thấy trình độ thủy lợi lúa nước vùng Chiết Giang.",
        "noteEn": "Wooden axles, foot treadles, and water troughs are rendered with mechanical accuracy reflecting Zhejiang irrigation craft."
      },
      {
        "xPct": 54,
        "yPct": 55,
        "titleVi": "Cảnh ươm tơ và khung cửi dệt lụa",
        "titleEn": "Silk Reeling and Drawloom Weaving",
        "noteVi": "Phụ nữ ngồi bên bếp ươm kén và khung dệt gỗ phức tạp, nét vẽ thanh gọn làm rõ đường chỉ tơ mảnh.",
        "noteEn": "Women tend simmering cocoon basins and complex timber looms, with fine ink lines tracing delicate silk threads."
      },
      {
        "xPct": 80,
        "yPct": 28,
        "titleVi": "Thơ ngũ ngôn đề vịnh công đoạn",
        "titleEn": "Five-Character Agricultural Poem",
        "noteVi": "Chữ đề ngay ngắn phía trên phân cảnh giúp người xem đọc hiểu trọn vẹn quy trình thời vụ và nỗi vất vả nhà nông.",
        "noteEn": "Neat poetic inscriptions above each vignette explain seasonal timing and the diligence of rural labor."
      }
    ]
  },
  {
    "id": "qh-106-phu-xuan-son-cu-do",
    "indexNum": 106,
    "titleVi": "Phú Xuân Sơn Cư Đồ",
    "titleEn": "Dwelling in the Fuchun Mountains",
    "titleZh": "富春山居图",
    "artistZh": "黄公望",
    "artistPinyin": "Huáng Gōngwàng",
    "artistVi": "Hoàng Công Vọng",
    "dynasty": "Nguyên",
    "yearApprox": "1347–1350",
    "medium": "paper",
    "inkTechnique": "Phi ma thuấn trường tuyến, khô thấp tịnh dụng, thuần thủy mặc",
    "dimensionsCm": "31.8 x 51.4 cm (Thặng Sơn Đồ) & 33.0 x 636.9 cm (Vô Dụng Sư Quyển)",
    "museumHolding": "Bảo tàng Tỉnh Chiết Giang, Hàng Châu (Thặng Sơn Đồ) & Cố Cung Bác Vật Viện, Đài Bắc (Vô Dụng Sư Quyển)",
    "tombstone": {
      "vi": "Trường quyển thủy mặc đỉnh cao của Hoàng Công Vọng vẽ cảnh sông núi Phú Xuân tặng đạo hữu Vô Dụng Sư. Bị lửa đốt tách đôi năm 1650 thành hai đoạn Thặng Sơn Đồ và Vô Dụng Sư Quyển, tác phẩm là mẫu mực tối thượng của sơn thủy văn nhân thời Nguyên.",
      "en": "Huang Gongwang's supreme ink handscroll portraying the Fuchun River valley for his Daoist friend Master Wuyong. Split by fire in 1650 into The Remaining Mountain and The Master Wuyong Scroll, it defines Yuan literati landscape painting."
    },
    "brushworkAnatomy": {
      "vi": "Hoàng Công Vọng sáng tác Phú Xuân Sơn Cư Đồ trong suốt ba đến bốn năm theo nhịp cảm hứng bất chợt, đạt tới sự tự do tuyệt đối giữa quy phạm và ngẫu hứng. Khởi đầu từ đoạn Thặng Sơn Đồ với cụm đồi thấp và hàng cây bờ nước, mạch núi mở rộng sang Vô Dụng Sư Quyển qua những dãy gò thoai thoải, đỉnh chủ cao vút giữa tranh rồi lắng dần xuống bãi cát phẳng và mặt sông mênh mông. Họa sĩ nâng kỹ thuật phi ma thuấn kế thừa từ Đổng Nguyên - Cự Nhiên lên tầm mới bằng nét bút dài, mềm, hơi khô, đan chồng nhiều lớp từ nhạt đến đậm để tạo cấu trúc đất đá xốp nhẹ. Điểm nhấn đặc trưng là các chấm rêu đài điểm tròn dày bằng mực đặc trên sống núi cùng những gốc tùng, bách, thủy đình phác rất khoáng đạt, hòa quyện hoàn toàn bút pháp thư pháp vào nhịp thở sơn thủy.",
      "en": "Painted intermittently over three to four years as inspiration struck, Dwelling in the Fuchun Mountains unites structural discipline with effortless spontaneity. Opening in The Remaining Mountain with low knolls and shoreline trees, the terrain expands across The Master Wuyong Scroll through rolling ridges, a monumental central peak, and tranquil river sandbars. Huang Gongwang transforms the hemp-fiber texture strokes of Dong Yuan and Juran into long, supple, slightly dry lines built up in translucent layers from pale gray to deep ink, giving the hillsides an airy, porous volume. Clusters of dark mossy dots along ridge crests and loosely sketched pines and waterside pavilions fuse calligraphic cadence directly into landscape form."
    },
    "sealsAndColophons": [
      {
        "textZh": "至正七年，仆归富春山居，无用师偕往，暇日于南楼援笔写成此卷",
        "pinyin": "Zhìzhèng qīnián, pú guī Fùchūn shānjū, Wúyòngshī xié wǎng, xiárì yú nánlóu yuánbǐ xiěchéng cǐjuǎn",
        "ownerVi": "Hoàng Công Vọng (đề bạt tự thuật cuối Vô Dụng Sư Quyển, năm 1350)",
        "noteEn": "Huang Gongwang's 1350 colophon recounting the scroll's multi-year creation at his Fuchun retreat for Master Wuyong."
      },
      {
        "textZh": "董其昌、沈周、邹之麟等历代名家题跋",
        "pinyin": "Dǒng Qíchāng, Shěn Zhōu, Zōu Zhīlín děng lìdài míngjiā tíbá",
        "ownerVi": "Thẩm Chu, Đổng Kỳ Xương, Trâu Chi Lân (các đại gia Minh - Thanh đề bạt)",
        "noteEn": "Historic colophons by Shen Zhou, Dong Qichang, and Zou Zhilin tracing the scroll's transmission and reverence."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 16,
        "yPct": 58,
        "titleVi": "Đoạn Thặng Sơn Đồ mở đầu cuộn tranh",
        "titleEn": "The Remaining Mountain Opening Segment",
        "noteVi": "Đoạn đầu dài 51.4 cm bị cháy tách rời năm 1650, giữ nguyên vết lửa ở mép giấy và bố cục gò núi mở nhịp.",
        "noteEn": "The 51.4 cm opening fragment saved from the 1650 fire preserves scorch marks alongside the introductory hills."
      },
      {
        "xPct": 52,
        "yPct": 44,
        "titleVi": "Đỉnh chủ sơn với phi ma thuấn chồng lớp",
        "titleEn": "Central Peak in Layered Hemp-Fiber Strokes",
        "noteVi": "Nhiều lớp nét mực khô nhạt và đậm đan chéo tạo khối núi vững mà thoáng, điểm rêu mực đặc dọc sống núi.",
        "noteEn": "Successive dry and moist ink layers construct a breathing mountain mass accented with dark moss dots along the crest."
      },
      {
        "xPct": 82,
        "yPct": 64,
        "titleVi": "Thủy đình và bãi cát cuối quyển",
        "titleEn": "Waterside Pavilion and Distant Sandbar",
        "noteVi": "Không gian mở thoáng về cuối tranh với mái đình nhỏ, hàng lau thưa và mặt sông rộng khép lại nhịp điệu trường quyển.",
        "noteEn": "A modest pavilion, sparse reeds, and an expansive river flat bring the long handscroll to a serene close."
      }
    ]
  },
  {
    "id": "qh-107-dung-tat-trai-do",
    "indexNum": 107,
    "titleVi": "Dung Tất Trai Đồ",
    "titleEn": "The Rongxi Studio",
    "titleZh": "容膝斋图",
    "artistZh": "倪瓒",
    "artistPinyin": "Ní Zàn",
    "artistVi": "Nghê Toản",
    "dynasty": "Nguyên",
    "yearApprox": "1372",
    "medium": "paper",
    "inkTechnique": "Chiết đới thuấn, khô bút khát mặc, nhất hà lưỡng ngạn",
    "dimensionsCm": "74.7 x 35.5 cm",
    "museumHolding": "Cố Cung Bác Vật Viện, Đài Bắc",
    "tombstone": {
      "vi": "Trục họa sơn thủy cuối đời của Nghê Toản vẽ năm 1372, thể hiện trọn vẹn bố cục nhất hà lưỡng ngạn đặc trưng: bờ gần có vài cây khô và đình trống, khoảng giữa là mặt sông trắng mênh mông, xa xa là dãy đồi thấp lặng lẽ.",
      "en": "A late hanging scroll painted by Ni Zan in 1372, crystallizing his iconic one-river-two-banks layout: a sparse foreground spit with an empty pavilion, a wide unpainted river expanse, and quiet distant hills."
    },
    "brushworkAnatomy": {
      "vi": "Dung Tất Trai Đồ là kết tinh thuần khiết của mỹ học tiêu đạm, thanh tĩnh và tuyệt đối vắng bóng nhân vật trong tranh Nghê Toản. Bố cục chia ba tầng rành mạch theo công thức nhất hà lưỡng ngạn: tiền cảnh là bãi đá thấp bên trái với năm thân cây khẳng khiu đan chéo và một thảo đình hoàn toàn trống trải; trung cảnh để trắng hoàn toàn tạo cảm giác mặt nước hồ Thái Hồ bao la không gợn sóng; hậu cảnh là dải núi thấp trải ngang dịu mắt. Toàn tranh vận dụng chiết đới thuấn—đường bút đi ngang rồi gập vuông góc xuống như dải lụa gấp—bằng đầu bút nghiêng khô ráo và mực rất nhạt, chỉ chấm vài điểm mực đậm ở gốc rễ và tán lá nhỏ để giữ độ sắc. Sự tiết chế mực nước tối đa biến bức tranh nhỏ thành không gian tinh thần thanh cao, lạnh mà không khô cứng.",
      "en": "The Rongxi Studio distills Ni Zan's aesthetic of austere restraint and uninhabited serenity. Structured cleanly into his classic one-river-two-banks scheme, the foreground bank holds five slender trees beside an empty thatched pavilion, the middle register leaves raw paper untouched to evoke the vast stillness of Lake Tai, and low horizontal hills close the horizon. Ni Zan relies on folded-ribbon texture strokes—running horizontally before turning sharply downward—executed with a dry, slanted brush in pale gray ink, accented sparingly with darker ink touches in foliage and rock crevices. Such extreme economy of means turns a modest paper scroll into an airy, cool realm of quiet withdrawal."
    },
    "sealsAndColophons": [
      {
        "textZh": "壬子岁七月五日，云林生写",
        "pinyin": "Rénzǐ suì qīyuè wǔrì, Yúnlínsheng xiě",
        "ownerVi": "Nghê Toản (lạc khoản năm 1372 bên góc trên phải)",
        "noteEn": "Ni Zan's original 1372 signature using his sobriquet Yunlinsheng."
      },
      {
        "textZh": "屋角春风多杏花，小斋容膝度年华",
        "pinyin": "Wūjiǎo chūnfēng duō xìnghuā, xiǎozhāi róngxī dù niánhuá",
        "ownerVi": "Nghê Toản (đề thơ bổ sung năm 1374 tặng thầy thuốc Phan Nhân Trọng)",
        "noteEn": "Follow-up 1374 poetic inscription by Ni Zan dedicating the scroll to physician Pan Renzhong's modest Rongxi Studio."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 34,
        "yPct": 72,
        "titleVi": "Thảo đình không người bên bờ đá",
        "titleEn": "Uninhabited Thatched Pavilion",
        "noteVi": "Bốn cột mảnh và mái tranh phác bằng vài nét khô gọn, biểu trưng cho tâm thế ẩn dật không vướng bụi trần.",
        "noteEn": "Four slender posts and a lightly sketched thatched roof symbolize scholarly detachment and solitude."
      },
      {
        "xPct": 48,
        "yPct": 48,
        "titleVi": "Khoảng mặt sông lưu bạch rộng mở",
        "titleEn": "Unpainted River Expanse",
        "noteVi": "Không một nét sóng hay thuyền bè, khoảng giấy trắng tự thân tạo nên chiều sâu không gian và sự tĩnh lặng.",
        "noteEn": "Completely untouched paper generates atmospheric distance and hushed stillness between near and far shores."
      },
      {
        "xPct": 58,
        "yPct": 28,
        "titleVi": "Núi xa bằng chiết đới thuấn khô bút",
        "titleEn": "Distant Hills in Folded-Ribbon Strokes",
        "noteVi": "Nét bút nghiêng khô quét ngang rồi gập thẳng đứng tạo khối đá phẳng góc cạnh đặc trưng phong cách Nghê Toản.",
        "noteEn": "Dry slanted strokes sweep horizontally and break vertically to form Ni Zan's hallmark angular rock planes."
      }
    ]
  },
  {
    "id": "qh-108-ngu-phu-do",
    "indexNum": 108,
    "titleVi": "Ngư Phủ Đồ",
    "titleEn": "Fishermen",
    "titleZh": "渔父图",
    "artistZh": "吴镇",
    "artistPinyin": "Wú Zhèn",
    "artistVi": "Ngô Trấn",
    "dynasty": "Nguyên",
    "yearApprox": "1342–1352",
    "medium": "paper",
    "inkTechnique": "Thấp bút phi ma thuấn, thảo thư đề từ, mặc vận hồn hậu",
    "dimensionsCm": "32.5 x 562.2 cm (bản thủ quyển Freer) / 84.7 x 29.7 cm (bản trục Bảo tàng Thượng Hải)",
    "museumHolding": "Bảo tàng Thượng Hải & Phòng trưng bày Nghệ thuật Freer, Washington D.C.",
    "tombstone": {
      "vi": "Tác phẩm tiêu biểu của Mai Hoa Đạo Nhân Ngô Trấn thuộc nhóm Nguyên Tứ Gia, khắc họa cảnh ngư phủ thả câu trên sông thu thanh vắng. Mỗi cảnh thuyền chài đi kèm bài từ Ngư Phụ Tử viết bằng thảo thư phóng khoáng, hòa nhất thi - thư - họa.",
      "en": "A signature work by Wu Zhen (the Plum Blossom Daoist), one of the Four Masters of the Yuan, depicting solitary fishermen drifting along quiet autumn rivers. Paired with Fisherman lyrics in vigorous cursive script, it unifies poetry, calligraphy, and painting."
    },
    "brushworkAnatomy": {
      "vi": "Ngô Trấn mang đến sắc thái trầm hùng và đẫm mực, đối lập rõ rệt với vẻ khô thanh của Nghê Toản. Trên nền giấy, họa sĩ dùng trung phong đầu bút tròn mập thấm nhiều nước mực, vẽ những gò đất tròn đầy bằng phi ma thuấn ngắn và mập, sau đó phủ các chấm rêu hồ tiêu điểm dày và ướt dọc theo mép đá. Thân thuyền và dáng người ngư phủ buông cần không đi nét tỉa nhỏ mà phác nhanh bằng vài nét bút dứt khoát, mềm dẻo nhưng tràn đầy sức nặng tinh thần. Khoảng mặt nước để rộng giúp các bài từ Ngư Phụ Tử viết bằng hành thảo phóng khoáng đứng xen kẽ như một phần cấu trúc của cảnh quan, biến nhịp chữ và nhịp mái chèo thành một dòng chảy thị giác thống nhất, giàu chất ẩn dật văn nhân thời Nguyên.",
      "en": "Wu Zhen brings a lush, wet-ink weightiness that contrasts directly with Ni Zan's dry austerity. Using a blunt, rounded centered brush loaded with moist ink, he shapes gently mounded riverbanks with broad hemp-fiber strokes and dark, juicy moss dots clustered along the contours. Rather than detailing anatomy, he sets down boats and seated anglers in swift, plump calligraphic strokes that carry quiet gravity. Generous stretches of open water accommodate his Fisherman lyrics written in bold running-cursive script, integrating text columns directly into the pictorial rhythm so brushwork and verse flow together as an emblem of Yuan reclusion."
    },
    "sealsAndColophons": [
      {
        "textZh": "西风吹叶满湖边，初换秋衣独慨然。梅花道人戏作",
        "pinyin": "Xīfēng chuī yè mǎn húbiān, chū huàn qiūyī dú kǎirán. Méihuā Dàorén xìzuò",
        "ownerVi": "Ngô Trấn (hiệu Mai Hoa Đạo Nhân, tự đề từ Ngư Phụ Tử)",
        "noteEn": "Wu Zhen's autograph Fisherman lyric signed as the Plum Blossom Daoist describing autumn winds along the lake."
      },
      {
        "textZh": "嘉兴吴镇仲圭书画记",
        "pinyin": "Jiāxīng Wú Zhèn Zhòngguī shūhuà jì",
        "ownerVi": "Ngô Trấn (ấn danh hiệu chính thức)",
        "noteEn": "Artist's studio seal recording his native Jiaxing and courtesy name Zhonggui."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 42,
        "yPct": 68,
        "titleVi": "Thuyền chài và ngư phủ thả cần",
        "titleEn": "Skiff and Solitary Angler",
        "noteVi": "Chỉ vài nét bút tròn đậm phác mũi thuyền, mái chèo và bóng người câu cá, gợi vẻ ung dung tách biệt thế sự.",
        "noteEn": "A handful of rounded dark strokes define hull, oar, and angler, projecting calm independence from worldly affairs."
      },
      {
        "xPct": 22,
        "yPct": 52,
        "titleVi": "Bờ đất và chấm rêu mực ướt",
        "titleEn": "Moist Riverbank and Moss Dots",
        "noteVi": "Mực ướt loang êm trên thớ giấy kết hợp các chấm mực đặc dày tạo chất đất ẩm mượt đặc trưng của Ngô Trấn.",
        "noteEn": "Wet ink washes topped with dense round moss dots create Wu Zhen's signature earthy richness."
      },
      {
        "xPct": 72,
        "yPct": 28,
        "titleVi": "Bài từ Ngư Phụ Tử viết thảo thư",
        "titleEn": "Cursive Fisherman Lyric Inscription",
        "noteVi": "Hàng chữ hành thảo mập khỏe thả tự do trên khoảng nước trống, gắn liền mạch thơ với hình tượng thuyền câu.",
        "noteEn": "Vigorous running-cursive calligraphy floats across the unpainted water, linking lyrical voice to the drifting boat."
      }
    ]
  },
  {
    "id": "qh-109-thanh-bien-an-cu-do",
    "indexNum": 109,
    "titleVi": "Thanh Biện Ẩn Cư Đồ",
    "titleEn": "Dwelling in the Qingbian Mountains",
    "titleZh": "青卞隐居图",
    "artistZh": "王蒙",
    "artistPinyin": "Wáng Méng",
    "artistVi": "Vương Mông",
    "dynasty": "Nguyên",
    "yearApprox": "1366",
    "medium": "paper",
    "inkTechnique": "Ngưu mao thuấn, giải tác thuấn, tiêu mặc điểm đài",
    "dimensionsCm": "140.6 x 42.2 cm",
    "museumHolding": "Bảo tàng Thượng Hải",
    "tombstone": {
      "vi": "Trục họa sơn thủy khổ cao trứ danh của Vương Mông sáng tác năm 1366, mô tả vùng núi Thanh Biện ở Hồ Châu quê ngoại ông. Với bố cục dày đặc cuộn xoáy và bút pháp giải tác thuấn dày công, tác phẩm được Đổng Kỳ Xương tôn là đệ nhất Vương Mông.",
      "en": "Wang Meng's celebrated 1366 hanging scroll depicting the Qingbian Mountains near Huzhou. Distinguished by dense surging mass and tangled unraveling-rope brushwork, it was praised by Dong Qichang as Wang Meng's finest painting."
    },
    "brushworkAnatomy": {
      "vi": "Trái ngược hoàn toàn với sự thưa thoáng của Nghê Toản, Vương Mông lấp đầy gần như toàn bộ khung giấy cao bằng khối núi đá cuồn cuộn như rồng vươn từ chân tranh lên đỉnh trời. Họa sĩ kết hợp nhuần nhuyễn giải tác thuấn và ngưu mao thuấn—những nét bút mảnh, dài, uốn lượn rối chặt nhưng không hề hỗn loạn—để dệt nên kết cấu địa chất dày nặng và giàu nội lực. Trong cấu trúc dày đặc đó, Vương Mông khéo léo mở ra những khe sáng hẹp bằng khoảng giấy trắng ở dòng thác mảnh, đường mòn ngoằn ngoèo và khoảng sân nhà ẩn sĩ dưới chân núi, giúp bức tranh vẫn thở được và có chiều sâu thăm thẳm. Sắc mực chuyển biến cực phong phú từ xám tro loãng ở sườn mây đến mực tiêu đen đậm ở tán tùng và chấm rêu, phản ánh tâm trạng bất an nhưng kiên định của văn nhân cuối triều Nguyên.",
      "en": "In complete contrast to Ni Zan's sparse voids, Wang Meng packs the tall paper scroll with writhing geological forms that surge upward like a coiled dragon from base to summit. He weaves unraveling-rope and ox-hair texture strokes—long, fibrous, twisting lines layered densely without losing clarity—to build palpable mass and internal tension. Within this crowded terrain, narrow channels of unpainted paper carve out a cascading waterfall, a winding mountain path, and a scholar's courtyard below, allowing light and air to circulate through the composition. Tonal shifts move from silvery mist washes to dense burnt-ink pine needles and moss dots, channeling the restless energy of the final Yuan years."
    },
    "sealsAndColophons": [
      {
        "textZh": "至正二十六年四月，黄鹤山人王蒙为赵叔明画青卞隐居图",
        "pinyin": "Zhìzhèng èrshíliùnián sìyuè, Huánghè Shānrén Wáng Méng wèi Zhào Shūmíng huà Qīngbiàn yǐnjū tú",
        "ownerVi": "Vương Mông (hiệu Hoàng Hạc Sơn Nhân, đề năm 1366 tặng Triệu Thúc Minh)",
        "noteEn": "Wang Meng's 1366 inscription dedicating the scroll to his cousin Zhao Shuming."
      },
      {
        "textZh": "天下第一王叔明画",
        "pinyin": "Tiānxià dìyī Wáng Shūmíng huà",
        "ownerVi": "Đổng Kỳ Xương (đề tán trên thi đường đời Minh)",
        "noteEn": "Ming critic Dong Qichang's famous endorsement ranking this scroll first among all works by Wang Meng."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 52,
        "yPct": 26,
        "titleVi": "Đỉnh núi cuộn xoáy bằng giải tác thuấn",
        "titleEn": "Surging Summit in Unraveling-Rope Strokes",
        "noteVi": "Hàng trăm nét bút mảnh uốn lượn đan chồng nhiều lớp tạo cảm giác khối đá đang chuyển động và vặn xoắn mạnh mẽ.",
        "noteEn": "Hundreds of sinuous overlapping brushstrokes create the sensation of twisting, restless geological uplift."
      },
      {
        "xPct": 44,
        "yPct": 56,
        "titleVi": "Khe thác sáng và đường mòn giữa vách đá",
        "titleEn": "Luminous Waterfall and Mountain Path",
        "noteVi": "Dải lưu bạch hẹp len giữa hai sườn núi tối mực, dẫn mắt người xem xuyên sâu vào lòng sơn cốc.",
        "noteEn": "A narrow ribbon of untouched paper threads between dark cliffs, drawing the eye deep into the mountain gorge."
      },
      {
        "xPct": 38,
        "yPct": 82,
        "titleVi": "Thảo đường ẩn sĩ dưới chân núi",
        "titleEn": "Recluse Courtyard at the Mountain Base",
        "noteVi": "Mái nhà nhỏ nép sau rừng tùng rậm, nơi ẩn sĩ đọc sách tạo đối lập tĩnh động trước thế núi cuồn cuộn phía trên.",
        "noteEn": "A quiet studio tucked behind dense pines offers a tranquil anchor beneath the turbulent peaks above."
      }
    ]
  },
  {
    "id": "qh-110-thuoc-hoa-thu-sac-do",
    "indexNum": 110,
    "titleVi": "Thước Hoa Thu Sắc Đồ",
    "titleEn": "Autumn Colors on the Qiao and Hua Mountains",
    "titleZh": "鹊华秋色图",
    "artistZh": "赵孟頫",
    "artistPinyin": "Zhào Mèngfǔ",
    "artistVi": "Triệu Mạnh Phủ",
    "dynasty": "Nguyên",
    "yearApprox": "1295",
    "medium": "paper",
    "inkTechnique": "Phục cổ thanh lục đạm thái, phi ma thuấn và hà diệp thuấn",
    "dimensionsCm": "28.4 x 90.2 cm",
    "museumHolding": "Cố Cung Bác Vật Viện, Đài Bắc",
    "tombstone": {
      "vi": "Thủ quyển danh tác của Triệu Mạnh Phủ vẽ năm 1295 tặng học giả Chu Mật, hồi tưởng cảnh sắc mùa thu hai ngọn núi Thước Sơn và Hoa Bất Chú Sơn tại Tế Nam quê gốc họ Chu. Tác phẩm mở ra trào lưu phục cổ và thư họa đồng nguyên của hội họa văn nhân thời Nguyên.",
      "en": "Zhao Mengfu's landmark 1295 handscroll painted for scholar Zhou Mi, evoking the autumn scenery of Mount Qiao and Mount Huabuzhu near Jinan. The scroll launched the archaistic revival and calligraphic brushwork ideal of Yuan literati painting."
    },
    "brushworkAnatomy": {
      "vi": "Triệu Mạnh Phủ chủ động bỏ qua lối tả thực không gian sâu hun hút của họa viện Nam Tống để quay về tinh thần cổ phác thời Đường và Ngũ Đại. Bố cục đặt hai ngọn núi mang hình khối tương phản trên cùng một dải đồng bằng đầm lầy: bên phải là Hoa Bất Chú Sơn chóp nhọn dựng đứng như măng đá vẽ bằng hà diệp thuấn kết hợp màu thạch thanh đậm, bên trái là Thước Sơn dáng vòm tròn mềm mại tạo khối bằng phi ma thuấn nhẹ tay. Giữa hai núi trải rộng các dải đất thấp, hàng cây lá đỏ, lá xanh và mái nhà làng chài được sắp xếp theo tỷ lệ cổ sơ giàu tính nhịp điệu hơn là phép phối cảnh quang học. Màu thanh lục, chu sa và giả thạch được pha loãng thấm êm vào giấy, kết hợp nét bút trung phong gọn sắc như viết triện lệ, đặt nền móng cho lý thuyết thư họa bản lai đồng của nghệ thuật Nguyên - Minh.",
      "en": "Zhao Mengfu deliberately sets aside Southern Song atmospheric illusionism to revive the antique simplicity of Tang and Five Dynasties masters. Across a flat marshland plain, he juxtaposes two contrasting peaks: to the right, steep conical Mount Huabuzhu rendered in lotus-vein strokes and rich azurite; to the left, rounded Mount Qiao modeled in gentle hemp-fiber brushwork. Low spits of land, clusters of autumn-tinted trees, and fishing huts are arranged with archaic clarity rather than optical perspective. Diluted mineral blues, greens, cinnabar, and ochre sink softly into the paper alongside centered-tip strokes drawn with seal-and-clerical calligraphic discipline, inaugurating the Yuan literati ideal that calligraphy and painting share one root."
    },
    "sealsAndColophons": [
      {
        "textZh": "公谨父，齐人也。余通守齐州，罢官来归，为公谨说齐之山川，独华不注最知名",
        "pinyin": "Gōngjǐn fù, Qírén yě. Yú tōngshǒu Qízhōu, bàguān láiguī, wèi Gōngjǐn shuō Qí zhī shānchuān, dú Huábùzhù zuì zhīmíng",
        "ownerVi": "Triệu Mạnh Phủ (tự đề năm Nguyên Trinh nguyên niên 1295 tặng Chu Mật)",
        "noteEn": "Zhao Mengfu's 1295 autograph colophon explaining how he painted Jinan's famous peaks from memory for Zhou Mi."
      },
      {
        "textZh": "鹊华秋色（乾隆御题引首及九则题跋）",
        "pinyin": "Quèhuá qiūsè (Qiánlóng yùtí yǐnshǒu jí jiǔ zé tíbá)",
        "ownerVi": "Thanh Cao Tông Càn Long cùng các danh gia Nguyên - Minh như Phạm Thụ, Đổng Kỳ Xương",
        "noteEn": "Emperor Qianlong's frontispiece and nine inscriptions alongside Yuan-Ming colophons including Dong Qichang."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 76,
        "yPct": 44,
        "titleVi": "Đỉnh nhọn Hoa Bất Chú Sơn",
        "titleEn": "Conical Peak of Mount Huabuzhu",
        "noteVi": "Ngọn núi tam giác sắc nét nhuộm xanh thạch thanh, tạo điểm cao ấn tượng ở nửa phải cuộn tranh.",
        "noteEn": "A sharp triangular peak washed in mineral blue rises abruptly as the focal landmark on the right."
      },
      {
        "xPct": 24,
        "yPct": 48,
        "titleVi": "Dáng vòm tròn Thước Sơn",
        "titleEn": "Rounded Silhouette of Mount Qiao",
        "noteVi": "Sườn núi thoai thoải vẽ bằng phi ma thuấn mềm mại, đối ứng hài hòa với chóp nhọn bên phải.",
        "noteEn": "Broad, gentle slopes articulated in hemp-fiber strokes counterbalance the steep peak across the marsh."
      },
      {
        "xPct": 50,
        "yPct": 68,
        "titleVi": "Rừng cây thu và xóm chài đầm lầy",
        "titleEn": "Autumn Trees and Marshland Village",
        "noteVi": "Tán cây điểm chu sa, vàng đất và xanh lục xen kẽ quanh mái tranh và thuyền chài nhỏ theo tỷ lệ cổ phác.",
        "noteEn": "Cinnabar, ochre, and green foliage dots cluster around thatched cottages and skiffs in archaic proportions."
      }
    ]
  },
  {
    "id": "qh-111-thuy-thon-do",
    "indexNum": 111,
    "titleVi": "Thủy Thôn Đồ",
    "titleEn": "Water Village",
    "titleZh": "水村图",
    "artistZh": "赵孟頫",
    "artistPinyin": "Zhào Mèngfǔ",
    "artistVi": "Triệu Mạnh Phủ",
    "dynasty": "Nguyên",
    "yearApprox": "1302",
    "medium": "paper",
    "inkTechnique": "Thuần thủy mặc phi ma thuấn, bút pháp bình đạm thiên chân",
    "dimensionsCm": "24.9 x 120.5 cm",
    "museumHolding": "Cố Cung Bác Vật Viện, Bắc Kinh",
    "tombstone": {
      "vi": "Thủ quyển thủy mặc trên giấy của Triệu Mạnh Phủ vẽ năm 1302 tặng Tiền Đức Quân, miêu tả cảnh làng nước Giang Nam yên bình với đồi thấp, cầu gỗ, nhà tranh và thuyền đánh cá. Tác phẩm chuyển hẳn từ sắc màu phục cổ sang thủy mặc văn nhân thuần khiết.",
      "en": "Zhao Mengfu's 1302 ink-on-paper handscroll painted for Qian Dejun, portraying a serene Jiangnan water village of low hills, wooden bridges, cottages, and fishing boats. It marks his decisive turn toward pure monochrome literati ink."
    },
    "brushworkAnatomy": {
      "vi": "Chỉ bảy năm sau Thước Hoa Thu Sắc Đồ, Triệu Mạnh Phủ trong Thủy Thôn Đồ hoàn toàn từ bỏ sắc màu khoáng thạch để khai thác vẻ đẹp bình đạm của thủy mặc trên giấy. Cuộn tranh mở ra theo nhịp bình viễn nhẹ nhàng: bờ sông trải dài với hàng liễu, tre trúc, rặng lau sậy và những mái nhà đơn sơ nép sau gò đất thấp, phía xa là rặng núi nhấp nhô mờ nhẹ. Toàn bộ sườn đồi và bờ bãi được vẽ bằng phi ma thuấn mềm mại, nét bút linh hoạt vừa có độ khô sắc của hành thư vừa giữ sắc mực trong trẻo, không hề tô đè nặng nề. Những chi tiết cầu nhỏ, cọc phơi lưới và chiếc thuyền câu đặt rải rác tự nhiên, mở ra trực tiếp con đường thẩm mỹ cho cả bốn đại gia sơn thủy Nguyên Tứ Gia về sau.",
      "en": "Seven years after Autumn Colors on the Qiao and Hua Mountains, Zhao Mengfu abandons mineral pigments altogether in Water Village to explore pure monochrome ink on paper. Unfolding in a calm level-distance view, the scroll links gentle shorelines of willows, reeds, and modest cottages against softly undulating distant hills. Slopes and embankments are built with supple hemp-fiber strokes whose dry, brisk cadence mirrors running-script calligraphy while keeping the ink translucent and unlabored. Small footbridges, drying nets, and drifting skiffs punctuate the open water naturally, directly charting the monochrome aesthetic that the Four Masters of the Yuan would expand."
    },
    "sealsAndColophons": [
      {
        "textZh": "大德六年十一月望日，为钱德钧作。子昂",
        "pinyin": "Dàdé liùnián shíyīyuè wàngrì, wèi Qián Déjūn zuò. Zǐáng",
        "ownerVi": "Triệu Mạnh Phủ (lạc khoản năm 1302 tặng Tiền Đức Quân)",
        "noteEn": "Zhao Mengfu's 1302 inscription signed with his courtesy name Zi'ang dedicating the scroll to Qian Dejun."
      },
      {
        "textZh": "陆德原、钱良右、董其昌等四十余家历代题跋",
        "pinyin": "Lù Déyuán, Qián Liángyòu, Dǒng Qíchāng děng sìshí yú jiā lìdài tíbá",
        "ownerVi": "Hơn 40 học giả và giám thưởng gia Nguyên - Minh - Thanh",
        "noteEn": "More than forty colophons by Yuan, Ming, and Qing connoisseurs attesting to the scroll's canonical status."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 28,
        "yPct": 64,
        "titleVi": "Xóm nhà tranh và cầu gỗ ven bờ",
        "titleEn": "Thatched Village and Timber Footbridge",
        "noteVi": "Nét mực khô gọn dựng khung nhà và nhịp cầu đơn sơ, hòa tự nhiên vào cụm cây thấp bên mép nước.",
        "noteEn": "Crisp dry-ink strokes sketch modest dwellings and a footbridge tucked among shoreline trees."
      },
      {
        "xPct": 55,
        "yPct": 48,
        "titleVi": "Dải đồi thấp bằng phi ma thuấn mảnh",
        "titleEn": "Low Hills in Supple Hemp-Fiber Strokes",
        "noteVi": "Đường thuấn dài mềm đan nhẹ không tô đậm, giữ bề mặt giấy sáng thoáng và thanh nhã.",
        "noteEn": "Long, light texture strokes model the rolling hills without heavy shading, preserving airy paper luminosity."
      },
      {
        "xPct": 78,
        "yPct": 60,
        "titleVi": "Khóm lau sậy và thuyền câu xa",
        "titleEn": "Reed Banks and Distant Fishing Boat",
        "noteVi": "Vài nét phẩy cỏ sắc như thảo thư kết hợp con thuyền nhỏ mở rộng không gian bình viễn về cuối cuộn.",
        "noteEn": "Calligraphic reed flicks and a tiny skiff extend the peaceful level-distance horizon toward the scroll's end."
      }
    ]
  },
  {
    "id": "qh-112-thu-giao-am-ma-do",
    "indexNum": 112,
    "titleVi": "Thu Giao Ẩm Mã Đồ",
    "titleEn": "Watering Horses in the Autumn Suburbs",
    "titleZh": "秋郊饮马图",
    "artistZh": "赵孟頫",
    "artistPinyin": "Zhào Mèngfǔ",
    "artistVi": "Triệu Mạnh Phủ",
    "dynasty": "Nguyên",
    "yearApprox": "1312",
    "medium": "silk",
    "inkTechnique": "Thiết tuyến miêu, thiết sắc công bút an mã kết hợp thanh lục đạm thái",
    "dimensionsCm": "23.6 x 59.0 cm",
    "museumHolding": "Cố Cung Bác Vật Viện, Bắc Kinh",
    "tombstone": {
      "vi": "Thủ quyển nhân vật an mã trên lụa của Triệu Mạnh Phủ vẽ năm 1312, mô tả viên mục mã mặc áo đỏ cưỡi ngựa dẫn đàn mười con tuấn mã ra bờ nước mùa thu. Tác phẩm kết hợp chuẩn mực vẽ ngựa thời Đường với không khí thơ mộng văn nhân thời Nguyên.",
      "en": "Zhao Mengfu's 1312 silk handscroll showing a red-robed groom leading ten spirited horses to water along an autumn stream. The scroll blends Tang-dynasty equestrian modeling with the lyrical atmosphere of Yuan literati painting."
    },
    "brushworkAnatomy": {
      "vi": "Thu Giao Ẩm Mã Đồ cho thấy khả năng làm chủ đồng thời cả bút pháp công bút nhân vật an mã lẫn sơn thủy thanh lục của Triệu Mạnh Phủ. Trên mặt lụa ấm, mười con ngựa với các tư thế chạy nhảy, cúi uống nước, ngoái cổ và gặm cỏ được bố trí theo tuyến lượn sóng mềm mại từ phải sang trái, phá vỡ cảm giác dàn hàng đơn điệu. Thân ngựa dựng hình bằng thiết tuyến miêu mảnh đều, căng khỏe, sau đó vờn bóng nhẹ bằng mực loãng và màu khoáng để tạo khối cơ bắp tròn chắc mà vẫn giữ vẻ thanh thoát. Viên mục mã mặc bào đỏ chu sa cầm roi giữ vị trí trung tâm, làm điểm màu nổi bật giữa sắc xanh ngọc của bãi cỏ, lá thu đỏ vàng và thân cổ thụ rủ cành góc trái.",
      "en": "Watering Horses in the Autumn Suburbs demonstrates Zhao Mengfu's command of both Tang-style equestrian draftsmanship and lyrical autumn landscape. Across the warm silk scroll, ten horses—galloping, drinking, grazing, and glancing back—move in a rhythmic undulating line from right to left that avoids rigid symmetry. Each equine form is contoured with taut, even iron-wire lines and subtly modeled with ink and mineral washes to convey firm musculature without heaviness. At center, the groom in a cinnabar-red robe provides a vivid focal accent amidst malachite-green turf, autumn-tinted foliage, and gnarled riverside trees."
    },
    "sealsAndColophons": [
      {
        "textZh": "秋郊饮马图 / 皇庆元年十一月，子昂",
        "pinyin": "Qiūjiāo yǐnmǎ tú / Huángqìng yuánnián shíyīyuè, Zǐáng",
        "ownerVi": "Triệu Mạnh Phủ (tự đề tên tranh và niên hiệu Hoàng Khánh nguyên niên 1312)",
        "noteEn": "Zhao Mengfu's 1312 title inscription and signature dating the scroll to the first year of the Huangqing era."
      },
      {
        "textZh": "柯九思、乾隆御题诗及清宫石渠宝笈诸玺",
        "pinyin": "Kē Jiǔsī, Qiánlóng yùtí shī jí Qīnggōng Shíqú Bǎojí zhūxǐ",
        "ownerVi": "Kha Cửu Tư (nhà giám định thời Nguyên) và Thanh Cao Tông Càn Long",
        "noteEn": "Yuan connoisseur Ke Jiusi's colophon paired with Qianlong's imperial poem and Shiqu Baoji catalog seals."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 52,
        "yPct": 58,
        "titleVi": "Viên mục mã áo đỏ cưỡi ngựa giữa đàn",
        "titleEn": "Red-Robed Groom Guiding the Herd",
        "noteVi": "Sắc đỏ chu sa trên tấm áo nổi bật giữa nền cỏ xanh, ánh nhìn và động tác cầm roi dẫn dắt toàn bộ nhịp điệu đàn ngựa.",
        "noteEn": "The groom's cinnabar tunic stands out against green turf, his posture and riding crop directing the herd's movement."
      },
      {
        "xPct": 24,
        "yPct": 68,
        "titleVi": "Cặp ngựa cúi đầu uống nước bên bờ suối",
        "titleEn": "Horses Drinking at the Stream",
        "noteVi": "Nét thiết tuyến miêu chuẩn xác khắc họa độ cong cổ ngựa và bắp chân phản chiếu bên mép nước thu trong tĩnh.",
        "noteEn": "Taut iron-wire contours trace arched necks and slender legs beside the tranquil autumn stream."
      },
      {
        "xPct": 78,
        "yPct": 62,
        "titleVi": "Nhóm tuấn mã phi nước kiệu bên phải",
        "titleEn": "Trotting Horses on the Right",
        "noteVi": "Ba con ngựa lông đốm và nâu sẫm chuyển động nối đuôi nhau, tạo lực đẩy thị giác hướng vào trung tâm cuộn tranh.",
        "noteEn": "Dappled and bay horses trot forward in staggered overlap, propelling visual rhythm into the scroll's center."
      }
    ]
  },
  {
    "id": "qh-113-trung-son-xuat-du-do",
    "indexNum": 113,
    "titleVi": "Trung Sơn Xuất Du Đồ",
    "titleEn": "Zhong Kui Traveling",
    "titleZh": "中山出游图",
    "artistZh": "龚开",
    "artistPinyin": "Gōng Kāi",
    "artistVi": "Cung Khai",
    "dynasty": "Tống mạt Nguyên sơ",
    "yearApprox": "Khoảng 1280–1304",
    "medium": "paper",
    "inkTechnique": "Thuần thủy mặc bạch miêu kết hợp bác mặc tả ý",
    "dimensionsCm": "32.8 x 169.5 cm",
    "museumHolding": "Phòng trưng bày Nghệ thuật Freer, Washington D.C.",
    "tombstone": {
      "vi": "Thủ quyển nhân vật quỷ quái độc đáo của di dân Nam Tống Cung Khai, mô tả Chung Quỳ cùng em gái ngồi kiệu do đoàn tiểu quỷ gầy guộc khiêng đi du ngoạn. Ẩn sau nét vẽ hài hước kỳ dị là nỗi châm biếm sâu cay trước thời cuộc giao thời Tống - Nguyên.",
      "en": "An extraordinary ink handscroll by Song loyalist Gong Kai showing the demon-queller Zhong Kui and his sister carried in palanquins by a procession of gaunt goblins. Beneath the grotesque humor lies sharp satire of the Song-Yuan transition."
    },
    "brushworkAnatomy": {
      "vi": "Cung Khai triển khai toàn bộ cuộn Trung Sơn Xuất Du Đồ trên nền giấy trắng hoàn toàn không có phông cảnh núi sông, để chuỗi nhân vật và tiểu quỷ tự tạo thành nhịp điệu diễu hành kịch tính từ phải sang trái. Chung Quỳ có râu tóc rậm đen được quét bằng bút khô mực đặc đầy uy lực, ngồi vững trên kiệu nhìn thẳng về phía trước; đi sau là em gái Chung Quỳ trang điểm đậm với sắc mực đen bóng trên gò má tạo hiệu ứng trào phúng. Đám tiểu quỷ gầy trơ xương khiêng kiệu, vác hành lý, gánh mèo và bầu rượu được vẽ bằng nét bút linh hoạt, lúc mảnh sắc như tơ lúc đậm nhòe, phóng đại xương sườn và biểu cảm nhọc nhằn nhưng tinh nghịch. Lối tương phản mực tiêu đặc và mực xám loãng giúp đoàn rước hiện lên vừa kỳ ảo vừa sắc sảo như một vở hí kịch phê phán xã hội.",
      "en": "Gong Kai stages Zhong Kui Traveling across completely bare paper with no landscape backdrop, letting the procession of figures generate a theatrical right-to-left cadence. Zhong Kui's bristling beard and fierce gaze are built with bold dry burnt-ink strokes as he rides upright in his sedan chair, followed by his sister whose heavy ink-blot cheek makeup strikes a wry, satirical note. The retinue of emaciated goblins hoisting palanquins, jugs, luggage, and a pet cat are drawn with agile, varied linework that exaggerates bony ribs and comic strain. Stark contrasts between velvety black ink and pale translucent grays turn the ghostly parade into biting social allegory."
    },
    "sealsAndColophons": [
      {
        "textZh": "髯君家本住中山，驾言出游安所适。淮阴龚开自题",
        "pinyin": "Ránjūn jiā běn zhù Zhōngshān, jiàyán chūyóu ān suǒ shì. Huáiyīn Gōng Kāi zìtí",
        "ownerVi": "Cung Khai (bài tự đề dài cuối quyển giải thích ẩn dụ Chung Quỳ)",
        "noteEn": "Gong Kai's lengthy autograph poem and prose colophon articulating the ironies behind Zhong Kui's outing."
      },
      {
        "textZh": "元明二十余家名士题跋及项元汴收藏印",
        "pinyin": "Yuán Míng èrshí yú jiā míngshì tíbá jí Xiàng Yuánbiàn shōucáng yìn",
        "ownerVi": "Các danh sĩ Nguyên - Minh và nhà sưu tập Hạng Nguyên Biện",
        "noteEn": "Over twenty Yuan and Ming literary colophons accompanied by Ming collector Xiang Yuanbian's seals."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 28,
        "yPct": 52,
        "titleVi": "Chung Quỳ ngồi kiệu và râu tóc mực tiêu",
        "titleEn": "Zhong Kui in His Palanquin",
        "noteVi": "Bộ râu rậm và đôi mắt trợn tròn vẽ bằng mực đặc kết hợp bút khô, tạo trung tâm uy nghi giữa đoàn quỷ.",
        "noteEn": "Dense burnt-ink whiskers and piercing eyes establish Zhong Kui's commanding presence amid the spectral retinue."
      },
      {
        "xPct": 58,
        "yPct": 54,
        "titleVi": "Kiệu em gái Chung Quỳ trang điểm mực đen",
        "titleEn": "Zhong Kui's Sister with Ink-Rouged Cheeks",
        "noteVi": "Cung Khai dùng mực đen thay phấn hồng trên má nhân vật, tạo nét trào lộng độc nhất vô nhị trong hội họa cổ.",
        "noteEn": "Gong Kai substitutes dark ink washes for rouge on her cheeks, achieving an unforgettable satirical twist."
      },
      {
        "xPct": 82,
        "yPct": 62,
        "titleVi": "Đoàn tiểu quỷ gánh hành lý phía sau",
        "titleEn": "Bony Goblin Porters Trailing Behind",
        "noteVi": "Các tiểu quỷ thân hình khẳng khiu vác hũ rượu, ô che và túi hành lý với dáng chạy lúp xúp đầy kịch tính.",
        "noteEn": "Skeletal goblins scurry behind bearing wine jars, parasols, and bundles in lively caricatured motion."
      }
    ]
  },
  {
    "id": "qh-114-tuy-tuong-do",
    "indexNum": 114,
    "titleVi": "Túy Tượng Đồ",
    "titleEn": "Drunken Figures and Steeds",
    "titleZh": "醉象图",
    "artistZh": "任仁发",
    "artistPinyin": "Rèn Rénfā",
    "artistVi": "Nhậm Nhân Phát",
    "dynasty": "Nguyên",
    "yearApprox": "Khoảng 1300–1325",
    "medium": "silk",
    "inkTechnique": "Du ti miêu công bút thiết sắc, tả thần nhân vật an mã",
    "dimensionsCm": "35.2 x 210.7 cm",
    "museumHolding": "Hệ tác phẩm nhân vật an mã Nhậm Nhân Phát (bảo tàng tư nhân và công lập Trung Hoa)",
    "tombstone": {
      "vi": "Thủ quyển nhân vật và thú cưỡi thiết sắc tinh xảo của quan thủy lợi kiêm danh họa thời Nguyên Nhậm Nhân Phát. Gắn cùng mạch đề tài say rượu cưỡi ngựa nổi tiếng như Ngũ Vương Túy Quy Đồ, tranh thể hiện bút pháp du ti miêu điêu luyện và khả năng quan sát cử chỉ xuất thần.",
      "en": "A finely colored silk handscroll of tipsy figures and mounts by Ren Renfa, the Yuan hydraulic official and master equestrian painter. Allied with his celebrated drunken-return themes, it displays taut silk-thread linework and vivid behavioral observation."
    },
    "brushworkAnatomy": {
      "vi": "Nhậm Nhân Phát kế thừa trực tiếp truyền thống vẽ nhân vật an mã thời Đường của Hàn Cán và Lý Công Lân, nhưng đưa vào độ tinh tế tâm lý đặc trưng của văn nhân thời Nguyên. Toàn bức vẽ trên lụa mịn với kỹ thuật du ti miêu—đường nét mảnh như sợi tơ nhưng chắc khỏe và liên tục—khắc họa chuẩn xác cấu trúc xương khớp của thú cưỡi cùng độ rủ tự nhiên của áo bào quý tộc. Điểm đắt giá nhất nằm ở sự đối lập giữa vẻ chao đảo, má ửng đỏ và ánh mắt lơ mơ của các nhân vật đang say với dáng bước trầm tĩnh, căng cơ và ánh nhìn cảnh giác của vật cưỡi cũng như các tùy tùng dìu đỡ bên cạnh. Bảng màu cổ nhã gồm đỏ son, xanh đá, nâu vàng và trắng phấn được nhuộm nhiều lớp mỏng trên nền lụa, tạo độ sâu khối mà không hề phô trương, biến cảnh say rượu thành bức họa nhân sinh giàu chất châm biếm nhẹ nhàng.",
      "en": "Ren Renfa inherits the Tang equestrian mastery of Han Gan and Li Gonglin while infusing it with the psychological nuance of Yuan literati art. Painted on fine silk with gossamer-thread linework—slender yet tensile and unbroken—the scroll renders anatomical structure and draping robes with crisp discipline. Its focal achievement lies in the contrast between the swaying postures, flushed cheeks, and unfocused gazes of the intoxicated riders against the poised stride of their mounts and the attentive steadiness of attendants supporting them. Restrained mineral pigments of cinnabar, azurite, ochre, and shell white are glazed in thin layers across the silk, producing sculptural volume and subtle social wit."
    },
    "sealsAndColophons": [
      {
        "textZh": "月山道人任仁发画",
        "pinyin": "Yuèshān Dàorén Rèn Rénfā huà",
        "ownerVi": "Nhậm Nhân Phát (hiệu Nguyệt Sơn Đạo Nhân, lạc khoản cuối tranh)",
        "noteEn": "Artist signature using Ren Renfa's Daoist sobriquet Yueshan Daoren."
      },
      {
        "textZh": "石渠宝笈续编著录 / 乾隆御览之宝",
        "pinyin": "Shíqú Bǎojí Xùbiān zhùlù / Qiánlóng yùlǎn zhī bǎo",
        "ownerVi": "Thạch Cừ Bảo Cấp Tục Biên và ấn giám thưởng Càn Long",
        "noteEn": "Imperial catalog record and Emperor Qianlong's viewing seal documenting Qing palace provenance."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 46,
        "yPct": 54,
        "titleVi": "Thần thái say nghiêng của nhân vật trung tâm",
        "titleEn": "Swaying Posture of the Central Rider",
        "noteVi": "Thân người nghiêng hẳn về một bên, gò má phớt hồng yên chi và nếp áo xô lệch thể hiện sinh động trạng thái say mềm.",
        "noteEn": "A tilted torso, rouge-flushed cheeks, and rumpled sleeves vividly capture unsteady intoxication."
      },
      {
        "xPct": 68,
        "yPct": 58,
        "titleVi": "Tùy tùng dìu đỡ và nét du ti miêu",
        "titleEn": "Attendants Drawn in Gossamer-Thread Lines",
        "noteVi": "Bàn tay bám chặt đai lưng và nét mặt chăm chú của người hầu đối lập rõ với vẻ buông lỏng của chủ nhân.",
        "noteEn": "Focused expressions and firm grips of supporting attendants contrast sharply with their master's slack posture."
      },
      {
        "xPct": 26,
        "yPct": 64,
        "titleVi": "Hình khối cơ bắp và bước đi của thú cưỡi",
        "titleEn": "Anatomical Modeling of the Mount",
        "noteVi": "Lớp màu khoáng vờn sáng tối êm mượt dọc ức và chân tạo cảm giác nặng chắc nhưng linh hoạt.",
        "noteEn": "Smoothly graded mineral washes across chest and flanks give the mount solid weight and poise."
      }
    ]
  },
  {
    "id": "qh-115-mac-mai-do",
    "indexNum": 115,
    "titleVi": "Mặc Mai Đồ",
    "titleEn": "Ink Plum Blossoms",
    "titleZh": "墨梅图",
    "artistZh": "王冕",
    "artistPinyin": "Wáng Miǎn",
    "artistVi": "Vương Miện",
    "dynasty": "Nguyên",
    "yearApprox": "Khoảng 1350–1359",
    "medium": "paper",
    "inkTechnique": "Thuần thủy mặc điểm biện, đảo bút tà chi, thi thư họa nhất thể",
    "dimensionsCm": "31.9 x 50.9 cm",
    "museumHolding": "Cố Cung Bác Vật Viện, Bắc Kinh",
    "tombstone": {
      "vi": "Thủ quyển mặc mai trên giấy trứ danh của Vương Miện cuối thời Nguyên, vẽ một cành mai cổ vươn ngang mặt giấy trắng với hàng chục bông hoa nở rộ bằng mực loãng. Bài thơ tự đề bất hủ khẳng định khí tiết thanh cao không cầu người khen.",
      "en": "Wang Mian's famous late-Yuan ink-on-paper handscroll portraying a single gnarled plum branch stretching horizontally with luminous pale-ink blossoms. Its celebrated autograph poem declares quiet integrity that seeks no worldly praise."
    },
    "brushworkAnatomy": {
      "vi": "Vương Miện đưa thể loại mặc mai từ lối câu viền cánh hoa cầu kỳ thời Tống sang kỹ thuật điểm biện mực loãng phóng khoáng và đầy khí cốt. Toàn bộ bố cục chỉ tập trung vào một nhánh mai lớn đâm ngang từ mép phải sang trái, chia nhánh phụ vươn chéo lên trên và rủ nhẹ xuống dưới, tạo hình chữ chi uyển chuyển nhưng rắn rỏi như kiếm sắc. Thân cành già vẽ bằng trung phong kết hợp trắc phong, biến chuyển liên tục giữa mực khô xám nhạt và mực đậm sắc nét ở các đốt cành. Các bông hoa mai dày đặc được chấm trực tiếp bằng mực rất loãng thành năm cánh tròn mềm, sau đó điểm đài hoa và nhị mai bằng mực tiêu đen mảnh như mũi kim, giúp từng chùm hoa sáng bừng trên mặt giấy trắng mà không cần dùng chút màu sắc nào.",
      "en": "Wang Mian transforms monochrome plum painting from meticulous Song outlining into bold, spirited ink-dot blossoms. The entire composition centers on a single aged bough thrusting across the paper from right to left, sending out sharp diagonal shoots that balance tensile vigor with graceful sway. The main branch alternates between dry gray scuffs and dark ink knots drawn with calligraphic force. Abundant five-petaled blossoms are stamped directly in pale translucent washes, then finished with needle-fine burnt-ink calyxes and stamens so the clusters seem to glow cleanly against bare paper without a drop of color."
    },
    "sealsAndColophons": [
      {
        "textZh": "吾家洗砚池头树，个个花开淡墨痕。不要人夸好颜色，只流清气满乾坤。",
        "pinyin": "Wú jiā xǐyàn chítóu shù, gègè huākāi dànmò hén. Bùyào rén kuā hǎo yánsè, zhǐ liú qīngqì mǎn qiánkūn.",
        "ownerVi": "Vương Miện (bài thơ thất ngôn tuyệt cú Mặc Mai bất hủ đề góc trái)",
        "noteEn": "Wang Mian's renowned quatrain stating that his pale-ink blossoms seek no praise for color, only to leave pure fragrance filling heaven and earth."
      },
      {
        "textZh": "会稽王冕元章",
        "pinyin": "Kuàijī Wáng Miǎn Yuánzhāng",
        "ownerVi": "Vương Miện (lạc khoản và ấn hiệu Cối Kê)",
        "noteEn": "Artist's signature and seal naming his native Kuaiji and courtesy name Yuanzhang."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 68,
        "yPct": 58,
        "titleVi": "Thân mai cổ vươn ngang mạnh mẽ",
        "titleEn": "Gnarled Horizontal Plum Bough",
        "noteVi": "Nét bút vừa khô vừa ướt tạo độ gồ ghề vỏ cây và lực vươn sắc bén như nét thư pháp triện thảo.",
        "noteEn": "Alternating dry and moist strokes capture rough bark texture and the tensile thrust of calligraphic brushwork."
      },
      {
        "xPct": 44,
        "yPct": 46,
        "titleVi": "Chùm hoa mai điểm mực loãng và nhị tiêu mặc",
        "titleEn": "Pale-Ink Blossoms with Burnt-Ink Stamens",
        "noteVi": "Cánh hoa chấm mực xám trong trẻo tương phản với chấm nhị đen sắc nhọn, gợi vẻ thanh khiết giữa sương lạnh.",
        "noteEn": "Translucent gray petals contrast with crisp black stamens, evoking crisp purity in winter frost."
      },
      {
        "xPct": 20,
        "yPct": 34,
        "titleVi": "Bài thơ Mặc Mai tự đề của Vương Miện",
        "titleEn": "Wang Mian's Autograph Quatrain",
        "noteVi": "Bốn câu thơ hành thư phóng khoáng nằm cân đối ở khoảng trống bên trái, nâng cành mai thành tuyên ngôn nhân cách.",
        "noteEn": "Four lines of buoyant running script occupy the left reserve, elevating the plum bough into a statement of character."
      }
    ]
  },
  {
    "id": "qh-116-tuyet-son-hong-thu-do",
    "indexNum": 116,
    "titleVi": "Tuyết Sơn Hồng Thụ Đồ",
    "titleEn": "Snowy Mountains and Red Trees",
    "titleZh": "雪山红树图",
    "artistZh": "高克恭",
    "artistPinyin": "Gāo Kègōng",
    "artistVi": "Cao Khắc Cung",
    "dynasty": "Nguyên",
    "yearApprox": "Khoảng 1290–1310",
    "medium": "silk",
    "inkTechnique": "Mễ điểm vân sơn kết hợp phi ma thuấn và đạm thái chu sa",
    "dimensionsCm": "182.3 x 106.7 cm (hệ đại trục Cao Khắc Cung)",
    "museumHolding": "Hệ đại trục sơn thủy Cao Khắc Cung (Cố Cung Bác Vật Viện, Đài Bắc & bộ sưu tập cổ họa Nguyên)",
    "tombstone": {
      "vi": "Trục họa sơn thủy khổ lớn gắn với phong cách Mễ thị vân sơn pha trộn Đổng - Cự của danh họa gốc Tây Vực Cao Khắc Cung thời Nguyên sơ. Bức tranh đối chiếu sắc trắng lạnh của đỉnh núi phủ tuyết và mây ngang với cụm cây lá đỏ ấm áp dưới chân thung lũng.",
      "en": "A monumental hanging scroll in the early Yuan cloud-mountain idiom of Central Asian-descended master Gao Kegong, blending Mi-school ink dots with Dong-Ju structure. Snow-dusted peaks and horizontal cloud bands contrast with warm red trees in the valley below."
    },
    "brushworkAnatomy": {
      "vi": "Cao Khắc Cung nổi tiếng với danh xưng Nam Triệu Bắc Cao, đứng ngang hàng Triệu Mạnh Phủ trong buổi đầu phục hưng sơn thủy văn nhân thời Nguyên. Trong Tuyết Sơn Hồng Thụ Đồ, bố cục trục đứng dựng khối chủ sơn đồ sộ ở chính giữa, được cắt ngang lưng chừng bởi dải mây trắng mịn vắt ngang để tạo chiều sâu không gian và độ ẩm khí hậu. Phần đỉnh tuyết và sườn núi kết hợp lối phi ma thuấn trầm chắc của Đổng Nguyên với hàng lớp mễ điểm nằm ngang ướt đẫm mực, tạo hiệu ứng sương tuyết hòa quyện mềm mại trên nền lụa cổ. Ở tiền cảnh chân núi, họa sĩ điểm cụm cổ thụ lá đỏ bằng chu sa và yên chi trầm ấm bên cạnh khe suối và cầu gỗ nhỏ, tạo cú đối lập nóng lạnh đầy thi vị giữa băng tuyết trên cao và hơi ấm nhân gian bên dưới.",
      "en": "Paired with Zhao Mengfu in the early Yuan saying Zhao in the South, Gao in the North, Gao Kegong fused Mi-family misty brushwork with sturdy Dong-Ju structure. In Snowy Mountains and Red Trees, a towering central peak anchors the vertical silk format, bisected mid-slope by a luminous horizontal band of cloud that generates deep atmospheric recession. Snow-blanketed ridges combine firm hemp-fiber lines with dense horizontal ink dots, yielding a soft wintry mist across the silk. In the foreground valley, clumps of crimson foliage accented in muted cinnabar and rouge beside a stream and timber bridge establish a poised warm-versus-cool contrast against the icy heights above."
    },
    "sealsAndColophons": [
      {
        "textZh": "房山高克恭画",
        "pinyin": "Fángshān Gāo Kègōng huà",
        "ownerVi": "Cao Khắc Cung (hiệu Phòng Sơn, lạc khoản truyền thống)",
        "noteEn": "Traditional artist signature using Gao Kegong's sobriquet Fangshan."
      },
      {
        "textZh": "邓文原、李衎、乾隆御览诸印跋",
        "pinyin": "Dèng Wényuán, Lǐ Kàn, Qiánlóng yùlǎn zhū yìnbá",
        "ownerVi": "Đặng Văn Nguyên, Lý Khản (bạn đồng thời nhà Nguyên) và ấn giám thưởng Càn Long",
        "noteEn": "Yuan literary endorsements and Qing imperial inspection seals documenting the scroll's pedigree."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 24,
        "titleVi": "Đỉnh tuyết phủ và mễ điểm vân sơn",
        "titleEn": "Snowy Summit and Mi-School Ink Dots",
        "noteVi": "Các chấm mực ngang ướt chồng lớp quanh viền núi chừa sáng tạo cảm giác tuyết đọng hòa trong mây lạnh.",
        "noteEn": "Layered horizontal wet ink dots frame luminous silk reserves to suggest snow merging with wintry clouds."
      },
      {
        "xPct": 48,
        "yPct": 48,
        "titleVi": "Dải mây trắng vắt ngang lưng núi",
        "titleEn": "Horizontal Cloud Band",
        "noteVi": "Lớp lụa sáng nhuộm mực loãng tách bạch đỉnh chủ sơn phía trên với chân núi và thung lũng phía dưới.",
        "noteEn": "A pale misty band divides the monumental upper summit from the wooded valley floor below."
      },
      {
        "xPct": 34,
        "yPct": 76,
        "titleVi": "Cụm cây lá đỏ và cầu nhỏ tiền cảnh",
        "titleEn": "Red-Leafed Trees and Valley Bridge",
        "noteVi": "Sắc chu sa trầm ấm trên tán cây bên suối tạo điểm nhấn thị giác đối trọng hoàn hảo với khối tuyết trắng phía trên.",
        "noteEn": "Warm cinnabar foliage beside the valley stream provides a vivid thermal counterweight to the snowy peaks."
      }
    ]
  },
  {
    "id": "qh-117-lu-son-cao-do",
    "indexNum": 117,
    "titleVi": "Lư Sơn Cao Đồ",
    "titleEn": "Lofty Mount Lu",
    "titleZh": "庐山高图",
    "artistZh": "沈周",
    "artistPinyin": "Shen Zhou",
    "artistVi": "Thẩm Chu",
    "dynasty": "Minh",
    "yearApprox": "1467",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiển giáng (Mực nước và màu khoáng nhạt trên giấy)",
    "dimensionsCm": "193.8 x 98.1 cm",
    "museumHolding": "Bảo tàng Cố cung Đài Bắc (National Palace Museum, Taipei)",
    "tombstone": {
      "vi": "Thẩm Chu (1427-1509), Lư Sơn Cao Đồ, năm Thành Hóa thứ 3 (1467), trục treo giấy bản, thủy mặc thiển giáng, 193.8 x 98.1 cm, Bảo tàng Cố cung Đài Bắc.",
      "en": "Shen Zhou (1427-1509), Lofty Mount Lu, dated 1467 (Ming dynasty), hanging scroll, ink and light color on paper, 193.8 x 98.1 cm, National Palace Museum, Taipei."
    },
    "brushworkAnatomy": {
      "vi": "Thẩm Chu sáng tác bức trục treo khổ lớn này vào năm bốn mươi mốt tuổi để chúc thọ thầy học Trần Khoan bảy mươi tuổi, mượn hình tượng núi Lư Sơn sừng sững để ví với đức hạnh cao dày của bậc tôn sư. Bố cục dựng theo phép cao viễn Bắc Tống nhưng vận dụng toàn bộ ngữ pháp bút mực của Vương Mông thời Nguyên. Toàn bộ thân núi điệp trùng được kiến tạo bằng lớp nét giải tác thuân và ngưu mao thuân xoắn cuộn, khô ướt xen kẽ, chồng đắp từ mực nhạt sang mực đậm rồi điểm đài dày đặc dọc sống núi. Thác nước trắng xóa đổ thẳng từ khe đá giữa tầng mây mù tạo trục sáng xuyên suốt, dẫn mắt người xem xuống bãi đá tiền cảnh nơi một văn nhân nhỏ bé đứng chắp tay ngước nhìn đỉnh cao.",
      "en": "Painted at age forty-one to celebrate the seventieth birthday of his teacher Chen Kuan, Shen Zhou turns Mount Lu into a vertical emblem of moral stature. While the monumental hanging scroll adopts Northern Song high-distance elevation, its surface texture thoroughly absorbs the Yuan idiom of Wang Meng. Overlapping peaks rise through tightly coiled unraveling-hemp and ox-hair texture strokes, layered from pale washes to dense dry ink and crowned with clustered moss dots along every ridge. A bright waterfall plunges down the central cleft through drifting mist, anchoring the visual axis and guiding the gaze toward a solitary scholar standing on the foreground ledge in quiet reverence."
    },
    "sealsAndColophons": [
      {
        "textZh": "庐山高（沈周篆书自题长歌）",
        "pinyin": "Lu Shan Gao (Shen Zhou zhuanshu ziti changge)",
        "ownerVi": "Thẩm Chu (Tác giả tự đề bài Lư Sơn Cao của Âu Dương Tu)",
        "noteEn": "Artist inscription in clerical-seal inspired calligraphy transcribing Ouyang Xiu's ode to Mount Lu and dedicating the scroll to Master Chen Kuan in 1467."
      },
      {
        "textZh": "启南 / 石田",
        "pinyin": "Qi Nan / Shi Tian",
        "ownerVi": "Thẩm Chu (Hiệu Thạch Điền, tự Khải Nam)",
        "noteEn": "Pair of artist seals impressed below the dedication, authenticating Shen Zhou's mature Wu School brushwork."
      },
      {
        "textZh": "乾隆御览之宝",
        "pinyin": "Qianlong yulan zhi bao",
        "ownerVi": "Càn Long Hoàng đế (Thanh nội phủ giám tàng)",
        "noteEn": "Imperial inspection seal of the Qianlong Emperor recorded in the Shiqu Baoji catalog of the Qing palace collection."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 52,
        "yPct": 24,
        "titleVi": "Đỉnh núi và nét giải tác thuân",
        "titleEn": "Summit Ridges and Unraveling-Hemp Strokes",
        "noteVi": "Các lớp nét bút xoắn chặt kiểu Vương Mông chồng lên nhau tạo khối núi nặng chắc, điểm xuyết hàng trăm chấm đài mực đậm.",
        "noteEn": "Coiled Wang Meng-style texture strokes build dense geological mass along the upper peak, punctuated by rhythmic dark ink moss dots."
      },
      {
        "xPct": 47,
        "yPct": 53,
        "titleVi": "Dải thác trắng và làn mây cắt ngang",
        "titleEn": "Central Cascade and Mist Band",
        "noteVi": "Khoảng giấy để trắng tinh khiết làm nổi bật dòng thác đổ giữa vách đá sẫm, đồng thời tách biệt tầng núi trung cảnh và hậu cảnh.",
        "noteEn": "Reserved blank paper carves a luminous waterfall down the dark cliff face while mist separates middle cliffs from the distant peak."
      },
      {
        "xPct": 49,
        "yPct": 86,
        "titleVi": "Văn nhân ngước nhìn trên ghềnh đá",
        "titleEn": "Solitary Scholar on the Foreground Ledge",
        "noteVi": "Hình tượng văn nhân nhỏ bé chắp tay giữa hai cụm tùng bách nhấn mạnh tỷ lệ hùng vĩ của ngọn núi và lòng kính trọng tôn sư.",
        "noteEn": "The diminutive robed figure framed by foreground pines establishes monumental scale and embodies filial respect for the elderly teacher."
      }
    ]
  },
  {
    "id": "qh-118-dong-trang-do-sach",
    "indexNum": 118,
    "titleVi": "Đông Trang Đồ Sách",
    "titleEn": "Album of the East Estate",
    "titleZh": "东庄图册",
    "artistZh": "沈周",
    "artistPinyin": "Shen Zhou",
    "artistVi": "Thẩm Chu",
    "dynasty": "Minh",
    "yearApprox": "khoảng 1471-1495",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiết sắc (Mực nước và màu thực vật khoáng chất nhẹ trên giấy)",
    "dimensionsCm": "28.6 x 33.0 cm (mỗi tờ, hiện còn 21 tờ)",
    "museumHolding": "Bảo tàng Nam Kinh (Nanjing Museum)",
    "tombstone": {
      "vi": "Thẩm Chu (1427-1509), Đông Trang Đồ Sách, thời Minh (khoảng 1471-1495), sách họa giấy bản thiết sắc, mỗi tờ 28.6 x 33.0 cm (hiện tồn 21 tờ), Bảo tàng Nam Kinh.",
      "en": "Shen Zhou (1427-1509), Album of the East Estate, Ming dynasty (ca. 1471-1495), album of 21 extant leaves, ink and color on paper, 28.6 x 33.0 cm each, Nanjing Museum."
    },
    "brushworkAnatomy": {
      "vi": "Bộ sách họa này ghi lại cảnh quan viên lâm thực địa tại Đông Trang của Ngô Khoan ở Tô Châu, mở đầu cho dòng tranh ký sự vườn cảnh văn nhân Ngô Môn. Khác với vẻ uy nghi đồ sộ của Lư Sơn Cao Đồ, Thẩm Chu chọn lối bút thô mộc, trung phong trầm ổn kết hợp phi ma thuân thoáng nhẹ để tả cầu gỗ, tường đất, ao sen, rừng trúc và thư phòng. Mỗi tờ sách bố trí theo cấu trúc bình viễn thân mật, mở góc nhìn từ trên cao hơi nghiêng xuống để người xem dạo bước qua từng khu vườn. Gam màu khoáng thanh nhã gồm hoa thanh, giả thạch và thạch lục loãng phủ mỏng trên lớp mực ấm, giữ trọn hơi thở đời thường thanh đạm của giới sĩ phu Giang Nam.",
      "en": "Documenting the actual Suzhou garden estate of his patron and friend Wu Kuan, this album inaugurated the Wu School tradition of topographical garden painting. Moving away from monumental grandeur, Shen Zhou employs blunt, centered brushlines and loose hemp-fiber strokes to render timber bridges, earthen walls, lotus ponds, bamboo groves, and pavilions. Each leaf adopts an intimate, slightly elevated level-distance perspective that invites visual strolling across enclosed courtyards. Diluted indigo, ochre, and malachite washes rest lightly over warm ink tones, preserving the unpretentious daily rhythm and quiet poise of Jiangnan literati estate life."
    },
    "sealsAndColophons": [
      {
        "textZh": "石田 / 启南",
        "pinyin": "Shi Tian / Qi Nan",
        "ownerVi": "Thẩm Chu (Tác giả)",
        "noteEn": "Personal seals of Shen Zhou placed selectively on album leaves, pairing his studio name Shitian with his courtesy name Qinan."
      },
      {
        "textZh": "李东阳篆书引首与吴宽跋",
        "pinyin": "Li Dongyang zhuanshu yinshou yu Wu Kuan ba",
        "ownerVi": "Lý Đông Dương và Ngô Khoan (Chủ nhân Đông Trang)",
        "noteEn": "Seal-script frontispiece by Grand Secretary Li Dongyang accompanied by literary inscriptions from Wu Kuan naming each garden site."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 34,
        "yPct": 58,
        "titleVi": "Thư phòng và hành lang gỗ đơn sơ",
        "titleEn": "Rustic Study and Timber Corridor",
        "noteVi": "Nét kiến trúc không dùng thước kẻ giới họa mà vẽ tay tự do bằng nét mực chắc gọn, mang vẻ ấm áp gần gũi.",
        "noteEn": "Freehand architectural lines avoid mechanical ruled precision, giving the tiled roofs and open windows an approachable scholarly warmth."
      },
      {
        "xPct": 68,
        "yPct": 42,
        "titleVi": "Khóm trúc và hàng liễu phủ màu nhạt",
        "titleEn": "Bamboo Grove and Tinted Willows",
        "noteVi": "Lá trúc điểm từng cụm chữ nhân rõ ràng, hòa cùng lớp màu hoa thanh loãng tạo cảm giác gió mát ven ao.",
        "noteEn": "Crisp ink foliage clusters layered with pale indigo washes evoke cool breezes moving across the estate water garden."
      },
      {
        "xPct": 50,
        "yPct": 80,
        "titleVi": "Cầu ván nhỏ và bờ đá thấp",
        "titleEn": "Low Footbridge and Garden Embankment",
        "noteVi": "Đường dẫn uốn lượn từ tiền cảnh vào trung tâm kéo người xem bước vào không gian ẩn dật thanh nhã của Ngô Khoan.",
        "noteEn": "A winding foreground bank and simple plank bridge draw the viewer directly into the tranquil interior of Wu Kuan's retreat."
      }
    ]
  },
  {
    "id": "qh-119-co-tung-truc-thach-do",
    "indexNum": 119,
    "titleVi": "Cổ Tùng Trúc Thạch Đồ",
    "titleEn": "Old Pine, Bamboo, and Rock",
    "titleZh": "古松竹石图",
    "artistZh": "文徵明",
    "artistPinyin": "Wen Zhengming",
    "artistVi": "Văn Trưng Minh",
    "dynasty": "Minh",
    "yearApprox": "khoảng 1545-1555",
    "medium": "paper",
    "inkTechnique": "Thủy mặc (Mực nước thuần túy trên giấy bản)",
    "dimensionsCm": "132.5 x 51.2 cm",
    "museumHolding": "Bảo tàng Cố cung Bắc Kinh (The Palace Museum, Beijing)",
    "tombstone": {
      "vi": "Văn Trưng Minh (1470-1559), Cổ Tùng Trúc Thạch Đồ, thời Minh (khoảng 1545-1555), trục treo giấy bản thủy mặc, 132.5 x 51.2 cm, Bảo tàng Cố cung Bắc Kinh.",
      "en": "Wen Zhengming (1470-1559), Old Pine, Bamboo, and Rock, Ming dynasty (ca. 1545-1555), hanging scroll, ink on paper, 132.5 x 51.2 cm, The Palace Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Bước sang tuổi bát tuần, Văn Trưng Minh đạt tới độ thuần thục khi dung hòa khí cốt thư pháp vào đề tài tùng trúc thạch truyền thống từ thời Triệu Mạnh Phủ và Ngô Trấn. Thân tùng già vươn chéo từ góc dưới phải rồi uốn gập mạnh mẽ như rồng lượn, được dựng bằng nét khô phi bạch đan xen chấm vảy rồng tròn chắc. Bên cạnh khối đá Thái Hồ sắc cạnh vẽ bằng trắc phong quét gãy góc là cụm trúc non thanh mảnh dùng bút pháp hành khải sắc bén, lá trúc vút nhọn giàu đàn tính. Sự đối lập giữa thân tùng gân guốc già nua, phiến đá lạnh cứng và khóm trúc tươi mướt tạo nên nhịp điệu thị giác chặt chẽ trên nền giấy trắng thoáng rộng.",
      "en": "In his eighties, Wen Zhengming fused calligraphic bone structure with the classic scholar motif of old pine, bamboo, and rock pioneered by Zhao Mengfu and Wu Zhen. The gnarled pine trunk surges diagonally from the lower right before twisting sharply upward, built with dry flying-white strokes and tightly arrayed bark scales. Beside an angular Taihu rock carved by brisk slanted brushwork, slender bamboo stalks rise with crisp clerical-style precision, their tapering leaves flicked cleanly in dark ink. The visual contrast among ancient weathered timber, hard stone facets, and supple foliage creates disciplined tension across the spare paper ground."
    },
    "sealsAndColophons": [
      {
        "textZh": "徵明 / 衡山",
        "pinyin": "Zhengming / Hengshan",
        "ownerVi": "Văn Trưng Minh (Hiệu Hành Sơn cư sĩ)",
        "noteEn": "Standard late-career seals of Wen Zhengming stamped alongside his slender running-script colophon at the upper left."
      },
      {
        "textZh": "停云馆印",
        "pinyin": "Tingyun Guan yin",
        "ownerVi": "Văn Trưng Minh (Thư phòng Đình Vân Quán)",
        "noteEn": "Studio seal of Tingyun Guan, the Suzhou workshop where Wen Zhengming trained two generations of Wu School painters."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 58,
        "yPct": 34,
        "titleVi": "Cành tùng uốn khúc và kim tùng sắc bén",
        "titleEn": "Twisting Pine Boughs and Crisp Needles",
        "noteVi": "Từng cụm lá tùng xếp quạt đan dày bằng mực đậm trung phong, giữ vững sức căng ngay cả ở những nhánh vươn ra mép tranh.",
        "noteEn": "Fan-shaped pine needle clusters drawn in firm centered ink maintain structural rigor even along the outermost twisting branches."
      },
      {
        "xPct": 38,
        "yPct": 68,
        "titleVi": "Phiến đá lạ với nét quét trắc phong",
        "titleEn": "Angular Garden Rock in Slanted Brushwork",
        "noteVi": "Lối vạch đá gãy gọn, chừa mặt sáng trắng làm nổi bật cấu trúc lỗ hổng đặc trưng của đá Thái Hồ.",
        "noteEn": "Sharp angled contours and reserved white planes emphasize the eroded hollows characteristic of prized Taihu scholar rocks."
      },
      {
        "xPct": 72,
        "yPct": 76,
        "titleVi": "Khóm trúc mảnh vút bằng bút ý thư pháp",
        "titleEn": "Calligraphic Bamboo Leaves",
        "noteVi": "Mỗi lá trúc mang nhịp điệu nhấn nhả của nét phiệt trong khải thư, bổ sung độ thanh thoát bên cạnh gốc tùng già.",
        "noteEn": "Each bamboo leaf mirrors the tapered downward stroke of regular script calligraphy, adding crisp levity beside the aged trunk."
      }
    ]
  },
  {
    "id": "qh-120-son-trung-tinh-ngoa-do",
    "indexNum": 120,
    "titleVi": "Sơn Trung Tĩnh Ngọa Đồ",
    "titleEn": "Resting Quietly in the Mountains",
    "titleZh": "山中静卧图",
    "artistZh": "文徵明",
    "artistPinyin": "Wen Zhengming",
    "artistVi": "Văn Trưng Minh",
    "dynasty": "Minh",
    "yearApprox": "khoảng 1535-1550",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiển giáng (Mực nước và màu khoáng nhạt thanh nhã trên giấy)",
    "dimensionsCm": "116.4 x 36.8 cm",
    "museumHolding": "Bảo tàng Cố cung Đài Bắc (National Palace Museum, Taipei)",
    "tombstone": {
      "vi": "Văn Trưng Minh (1470-1559), Sơn Trung Tĩnh Ngọa Đồ, thời Minh (khoảng 1535-1550), trục treo giấy bản thủy mặc thiển giáng, 116.4 x 36.8 cm, Bảo tàng Cố cung Đài Bắc.",
      "en": "Wen Zhengming (1470-1559), Resting Quietly in the Mountains, Ming dynasty (ca. 1535-1550), hanging scroll, ink and light color on paper, 116.4 x 36.8 cm, National Palace Museum, Taipei."
    },
    "brushworkAnatomy": {
      "vi": "Bức trục treo hẹp dài này tiêu biểu cho phong cách tế bút tinh nhã của Văn Trưng Minh sau khi từ quan tại Hàn Lâm Viện trở về Tô Châu ẩn cư. Bố cục chồng tầng theo chiều dọc dày đặc nhưng không hề bí bách nhờ những dải sương trắng và dòng suối quanh co mở lối thở giữa các vách núi. Nét bút mảnh dẻ, đều đặn với kiểu phi ma thuân tinh tế và chấm rêu điểm đặt có trật tự như nhịp thơ luật. Ở khoảng giữa thấp hơn, một gian thảo đường nép dưới tán tùng cổ thụ ôm lấy vị ẩn sĩ nằm tĩnh dưỡng đọc sách, biến toàn bộ cảnh núi non thành biểu tượng của tâm cảnh thanh tĩnh xa lánh chốn quan trường.",
      "en": "This tall, narrow hanging scroll exemplifies Wen Zhengming's refined fine-brush manner after retiring from the Hanlin Academy to Suzhou. Steep vertical mountain tiers stack densely yet remain airy through winding streams and pale mist bands that open breathing space between rocky cliffs. Delicate, controlled hemp-fiber texture strokes and evenly paced moss dots give the mountainside a measured poetic cadence. Nestled in the lower middle register beneath sheltering pines, a thatched pavilion frames a recluse resting peacefully with books, turning the entire mountain enclosure into a visual sanctuary of scholarly withdrawal from official life."
    },
    "sealsAndColophons": [
      {
        "textZh": "文徵明印 / 悟言室印",
        "pinyin": "Wen Zhengming yin / Wuyan Shi yin",
        "ownerVi": "Văn Trưng Minh (Ấn tên và ấn thư phòng Ngộ Ngôn Thất)",
        "noteEn": "Paired personal and studio seals of Wen Zhengming beneath his poetic inscription celebrating mountain solitude."
      },
      {
        "textZh": "石渠宝笈 / 宣统御览之宝",
        "pinyin": "Shiqu Baoji / Xuantong yulan zhi bao",
        "ownerVi": "Thanh nội phủ giám tàng",
        "noteEn": "Imperial Qing collection seals documenting the scroll's preservation inside the Forbidden City archive."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 19,
        "titleVi": "Bài thơ đề họa hành thư thanh tú",
        "titleEn": "Slender Running-Script Poetic Inscription",
        "noteVi": "Hàng chữ hành thư thẳng hàng, thanh thoát ở khoảng trống góc trên gắn kết chặt chẽ ý thơ và dáng núi.",
        "noteEn": "Neat columns of slender running-script calligraphy occupy the upper sky, binding the literary theme directly to the towering peaks."
      },
      {
        "xPct": 46,
        "yPct": 62,
        "titleVi": "Thảo đường và ẩn sĩ tĩnh ngọa",
        "titleEn": "Thatched Pavilion and Reclining Scholar",
        "noteVi": "Vị văn nhân nằm nghiêng nhìn ra dòng suối trong gian nhà tranh nhỏ, điểm tụ cảm xúc yên ả của toàn bức họa.",
        "noteEn": "The scholar resting inside the modest thatched hut facing the brook acts as the quiet emotional anchor of the scroll."
      },
      {
        "xPct": 62,
        "yPct": 83,
        "titleVi": "Cụm tùng bách tiền cảnh đa tầng lá",
        "titleEn": "Foreground Pines with Layered Foliage",
        "noteVi": "Lá cây kết hợp nhiều kiểu chấm và khoanh tròn tỉ mỉ, phủ lớp màu xanh nhạt và nâu ấm rất dịu mắt.",
        "noteEn": "Varied circular and clustered leaf patterns tinted with muted blue-green and warm umber frame the foreground stream."
      }
    ]
  },
  {
    "id": "qh-121-thu-phong-hoan-phien-do",
    "indexNum": 121,
    "titleVi": "Thu Phong Hoàn Phiến Đồ",
    "titleEn": "Court Lady with a Fan in the Autumn Breeze",
    "titleZh": "秋风纨扇图",
    "artistZh": "唐寅",
    "artistPinyin": "Tang Yin",
    "artistVi": "Đường Dần",
    "dynasty": "Minh",
    "yearApprox": "khoảng 1510-1520",
    "medium": "paper",
    "inkTechnique": "Thủy mặc (Mực nước thuần túy, bút pháp thiết tuyến kết hợp đinh đầu thử vĩ)",
    "dimensionsCm": "77.1 x 39.3 cm",
    "museumHolding": "Bảo tàng Thượng Hải (Shanghai Museum)",
    "tombstone": {
      "vi": "Đường Dần (1470-1524), Thu Phong Hoàn Phiến Đồ, thời Minh (khoảng 1510-1520), trục treo giấy bản thủy mặc, 77.1 x 39.3 cm, Bảo tàng Thượng Hải.",
      "en": "Tang Yin (1470-1524), Court Lady with a Fan in the Autumn Breeze, Ming dynasty (ca. 1510-1520), hanging scroll, ink on paper, 77.1 x 39.3 cm, Shanghai Museum."
    },
    "brushworkAnatomy": {
      "vi": "Đường Dần mượn điển tích Ban Tiệp Dư vịnh quạt lụa bị bỏ quên khi gió thu về để gửi gắm nỗi ngậm ngùi công danh dang dở sau vụ án khoa cử năm Hoằng Trị thứ mười hai. Toàn bộ tác phẩm chỉ dùng mực nước trên giấy trắng nhưng vẫn tạo được sức nặng tạo hình đáng kinh ngạc. Nhân vật mỹ nhân đứng nghiêng cầm quạt tròn lụa trắng, tà áo dài bay nhẹ được vẽ bằng lối đinh đầu thử vĩ miêu sắc sảo, chuyển nhịp thanh đậm mượt mà đầy khí vận. Nền sau tối giản với khối đá Thái Hồ quét rìu búa sắc cạnh, vài cành trúc nhỏ và bụi hoa cúc, để lại khoảng trắng lớn phía trên cho bài thơ thất ngôn tuyệt cú viết bằng hành thư phóng khoáng.",
      "en": "Drawing on the Han dynasty allegory of Lady Ban's silk fan discarded as autumn chills arrive, Tang Yin voices his own grief over a ruined official career after the 1499 examination scandal. Executed strictly in monochrome ink on paper, the figure achieves remarkable sculptural presence. The standing lady turns gently with a round silk fan, her flowing drapery rendered in crisp nail-head and rat-tail lines that swell and taper with effortless calligraphic momentum. Behind her, a sharp axe-cut garden rock, sparse bamboo stalks, and autumn asters anchor the lower ground, leaving generous white space above for a melancholic quatrain in fluent running script."
    },
    "sealsAndColophons": [
      {
        "textZh": "秋来纨扇合收藏，何事佳人重感伤。请把世情详细看，大都谁不逐炎凉。晋昌唐寅画并题",
        "pinyin": "Qiu lai wanshan he shoucang, heshi jiaren chong ganshang. Qing ba shiqing xiangxi kan, dadou shui bu zhu yanliang. Jinchang Tang Yin hua bing ti",
        "ownerVi": "Đường Dần (Tác giả tự đề bài thơ thất ngôn tuyệt cú)",
        "noteEn": "Tang Yin's famous quatrain reflecting on the fickleness of human favor, comparing the discarded autumn fan to worldly fortune."
      },
      {
        "textZh": "南京解元 / 六如居士",
        "pinyin": "Nanjing Jieyuan / Liuru Jushi",
        "ownerVi": "Đường Dần (Ấn Giải nguyên Nam Kinh và hiệu Lục Như cư sĩ)",
        "noteEn": "Artist seals recalling his top-ranked provincial examination honor in Nanjing alongside his later Buddhist lay sobriquet Liuru."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 44,
        "yPct": 52,
        "titleVi": "Nét mặt thanh tú và chiếc quạt lụa tròn",
        "titleEn": "Wistful Expression and Round Silk Fan",
        "noteVi": "Khuôn mặt vẽ bằng nét tế bút tối giản nhưng toát lên vẻ u sầu kín đáo, tay nâng chiếc quạt tròn như giữ lại mùa hạ đã qua.",
        "noteEn": "Minimal fine lines capture a poised, wistful gaze as the lady lifts her round fan in quiet reflection on passing warmth."
      },
      {
        "xPct": 46,
        "yPct": 74,
        "titleVi": "Nếp áo dài với bút pháp đinh đầu thử vĩ",
        "titleEn": "Flowing Robes in Nail-Head Rat-Tail Lines",
        "noteVi": "Đường nét áo lụa nhấn đầu sắc, vuốt đuôi mảnh đầy nhịp điệu, làm hiện rõ chuyển động của làn gió thu.",
        "noteEn": "Dynamic drapery strokes press firmly at the start and taper cleanly to sharp tips, visualizing the sweep of an autumn breeze."
      },
      {
        "xPct": 68,
        "yPct": 22,
        "titleVi": "Bài thơ tự đề mang tâm sự thế thái",
        "titleEn": "Autograph Quatrain on Worldly Fickleness",
        "noteVi": "Thư pháp hành thư mang phong vị Triệu Mạnh Phủ và Lý Ung, phóng khoáng mà trầm lắng ở góc trên phải.",
        "noteEn": "Fluent running script influenced by Zhao Mengfu and Li Yong balances the vertical composition from the upper right."
      }
    ]
  },
  {
    "id": "qh-122-dao-hoa-am-do",
    "indexNum": 122,
    "titleVi": "Đào Hoa Am Đồ",
    "titleEn": "Peach Blossom Studio",
    "titleZh": "桃花庵图",
    "artistZh": "唐寅",
    "artistPinyin": "Tang Yin",
    "artistVi": "Đường Dần",
    "dynasty": "Minh",
    "yearApprox": "khoảng 1505-1515",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiết sắc (Mực nước và màu khoáng hồng phấn, xanh lục trên giấy)",
    "dimensionsCm": "31.2 x 108.5 cm",
    "museumHolding": "Bảo tàng Mỹ thuật Tô Châu (Suzhou Museum)",
    "tombstone": {
      "vi": "Đường Dần (1470-1524), Đào Hoa Am Đồ, thời Minh (khoảng 1505-1515), thủ quyển giấy bản thủy mặc thiết sắc, 31.2 x 108.5 cm, Bảo tàng Mỹ thuật Tô Châu.",
      "en": "Tang Yin (1470-1524), Peach Blossom Studio, Ming dynasty (ca. 1505-1515), handscroll, ink and color on paper, 31.2 x 108.5 cm, Suzhou Museum."
    },
    "brushworkAnatomy": {
      "vi": "Tác phẩm khắc họa Đào Hoa Am, khu vườn ẩn cư tại phía bắc thành Tô Châu nơi Đường Dần sống bằng nghề bán tranh và ngâm vịnh Đào Hoa Am Ca. Cuộn thủ quyển mở ra theo trình tự từ phải sang trái, dẫn người xem qua chiếc cầu gỗ nhỏ bắc ngang dòng suối xuân, xuyên qua rặng đào nở rộ chấm phấn hồng nhạt để vào ngôi nhà tranh mở cửa đón gió. Đường Dần kết hợp tài tình giữa đại phủ phách thuân gọn gàng kế thừa viện thể Nam Tống với nét mực ẩm nhuần của văn nhân Ngô Môn. Cảnh sắc tươi tắn nhưng vẫn giữ nét thanh đạm, cô đọng khí chất ngạo nghễ mà tiêu dao của vị tài tử Giang Nam.",
      "en": "This handscroll depicts Peach Blossom Studio, the northern Suzhou retreat where Tang Yin supported himself through painting and composed his celebrated Song of the Peach Blossom Hut. Unrolling from right to left, the composition guides the eye over a small wooden bridge across a spring brook, through blooming peach trees accented with pale mineral pink, and toward an open thatched cottage. Tang Yin merges crisp Southern Song axe-cut rock modeling learned from Zhou Chen with moist, lyrical ink washes favored by Wu School literati. Fresh spring hues remain restrained, distilling the carefree yet proud spirit of the Suzhou master."
    },
    "sealsAndColophons": [
      {
        "textZh": "桃花坞里桃花庵，桃花庵里桃花仙（唐寅题桃花庵歌节录）",
        "pinyin": "Taohua wu li Taohua An, Taohua An li taohua xian",
        "ownerVi": "Đường Dần (Tự đề thi phẩm Đào Hoa Am Ca)",
        "noteEn": "Famous opening verse from Tang Yin's Song of the Peach Blossom Studio celebrating a life of wine, blossoms, and independence."
      },
      {
        "textZh": "吴趋 / 唐伯虎",
        "pinyin": "Wu Qu / Tang Bohu",
        "ownerVi": "Đường Dần (Tự Bá Hổ, ấn Ngô Xu)",
        "noteEn": "Artist seals pairing his Suzhou regional epithet Wu Qu with his well-known courtesy name Tang Bohu."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 76,
        "yPct": 58,
        "titleVi": "Cầu gỗ và lối vào vườn đào",
        "titleEn": "Wooden Bridge and Orchard Entrance",
        "noteVi": "Nhịp cầu mảnh vắt qua khe nước mở đầu không gian dẫn nhập, tách biệt thế giới náo nhiệt bên ngoài với chốn ẩn cư.",
        "noteEn": "A modest footbridge over the brook marks the narrative threshold separating the busy city from the secluded orchard."
      },
      {
        "xPct": 48,
        "yPct": 44,
        "titleVi": "Rặng đào chấm phấn hồng và mực nhạt",
        "titleEn": "Blossoming Peach Trees in Pink Wash",
        "noteVi": "Cành đào vươn khỏe khoắn bằng nét mực đậm, điểm hoa bằng phấn trắng pha chu sa loãng tạo sắc xuân thanh nhã.",
        "noteEn": "Dark ink branches support delicate clusters of pale cinnabar and white pigment, giving the grove a lively spring glow."
      },
      {
        "xPct": 24,
        "yPct": 55,
        "titleVi": "Ngôi am tranh và văn nhân thưởng trà",
        "titleEn": "Thatched Studio and Seated Scholar",
        "noteVi": "Trong ngôi nhà tranh đơn sơ, vị văn nhân ngồi tựa cửa sổ ngắm hoa, hiện thân cho lối sống thanh bần tự tại của Đường Dần.",
        "noteEn": "Inside the humble thatched pavilion, a seated scholar gazes out at the blossoms, embodying Tang Yin's self-reliant retirement."
      }
    ]
  },
  {
    "id": "qh-123-han-cung-xuan-hieu-do",
    "indexNum": 123,
    "titleVi": "Hán Cung Xuân Hiểu Đồ",
    "titleEn": "Spring Morning in the Han Palace",
    "titleZh": "汉宫春晓图",
    "artistZh": "仇英",
    "artistPinyin": "Qiu Ying",
    "artistVi": "Cừu Anh",
    "dynasty": "Minh",
    "yearApprox": "khoảng 1540-1550",
    "medium": "silk",
    "inkTechnique": "Công bút trọng thái thanh lục (Màu khoáng đậm, giới họa kiến trúc trên lụa)",
    "dimensionsCm": "30.6 x 574.1 cm",
    "museumHolding": "Bảo tàng Cố cung Đài Bắc (National Palace Museum, Taipei)",
    "tombstone": {
      "vi": "Cừu Anh (khoảng 1494-1552), Hán Cung Xuân Hiểu Đồ, thời Minh (khoảng 1540-1550), thủ quyển lụa bản trọng thái, 30.6 x 574.1 cm, Bảo tàng Cố cung Đài Bắc.",
      "en": "Qiu Ying (ca. 1494-1552), Spring Morning in the Han Palace, Ming dynasty (ca. 1540-1550), handscroll, ink and heavy color on silk, 30.6 x 574.1 cm, National Palace Museum, Taipei."
    },
    "brushworkAnatomy": {
      "vi": "Trải dài gần sáu mét lụa mịn, Hán Cung Xuân Hiểu Đồ là đỉnh cao của công bút trọng thái và kiến trúc giới họa thời Minh. Cừu Anh dựng một không gian cung điện liên hoàn gồm lầu gác, hành lang, hồ nước và vườn hoa mùa xuân nơi hơn một trăm mười lăm cung nữ sinh hoạt từ sớm mai tới chiều muộn: trang điểm, tưới hoa, đánh đàn, chơi cờ, thưởng vũ và vẽ chân dung theo điển tích Mao Diên Thọ họa Vương Chiêu Quân. Nét bút du ti miêu mảnh như sợi tơ kiểm soát chuẩn xác từng nếp áo, mái ngói và lan can chạm trổ. Màu khoáng thạch thanh, thạch lục, chu sa và phấn trắng được tô nhiều lớp trong trẻo, lộng lẫy mà không hề chói gắt.",
      "en": "Stretching nearly six meters across fine silk, Spring Morning in the Han Palace stands at the summit of Ming dynasty meticulous heavy-color and ruled-line architectural painting. Qiu Ying constructs a continuous palace complex of pavilions, verandas, ponds, and blossoming courtyards populated by over one hundred fifteen court ladies engaged in daily leisure: dressing, tending flowers, playing qin and chess, dancing, and sitting for a portrait alluding to Mao Yanshou painting Wang Zhaojun. Hair-fine gossamer ink lines control every robe fold and carved balustrade with flawless poise, while layered mineral azurite, malachite, cinnabar, and lead white radiate aristocratic brilliance without harshness."
    },
    "sealsAndColophons": [
      {
        "textZh": "仇英实父制 / 十洲",
        "pinyin": "Qiu Ying Shifu zhi / Shizhou",
        "ownerVi": "Cừu Anh (Tự Thực Phụ, hiệu Thập Châu)",
        "noteEn": "Artist signature and gourd-shaped Shizhou seal placed discreetly on a foreground garden rock near the scroll's conclusion."
      },
      {
        "textZh": "项子京家珍藏 / 墨林秘玩",
        "pinyin": "Xiang Zijing jia zhencang / Molin miwan",
        "ownerVi": "Hạng Nguyên Biện (Nhà sưu tầm và bảo trợ nghệ thuật đời Minh)",
        "noteEn": "Collector seals of Xiang Yuanbian, the wealthy Ming connoisseur who hosted and patronized Qiu Ying for years."
      },
      {
        "textZh": "乾隆御览之宝 / 石渠宝笈",
        "pinyin": "Qianlong yulan zhi bao / Shiqu Baoji",
        "ownerVi": "Càn Long Hoàng đế (Thanh nội phủ)",
        "noteEn": "Qing imperial palace seals verifying the scroll's entry into the Qianlong imperial painting catalog."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 82,
        "yPct": 50,
        "titleVi": "Khúc dạo đầu cổng cung và hàng liễu sớm",
        "titleEn": "Palace Gate and Morning Willows",
        "noteVi": "Làn sương xuân phủ nhẹ quanh cổng thành son đỏ, mở màn nhịp điệu chậm rãi trước khi bước vào khu nội viện nhộn nhịp.",
        "noteEn": "Soft morning mist wraps the vermilion palace gate and budding willows, setting a calm prelude before the lively inner courtyards."
      },
      {
        "xPct": 48,
        "yPct": 52,
        "titleVi": "Họa sĩ cung đình họa dung cung nữ",
        "titleEn": "Court Painter Rendering a Lady's Portrait",
        "noteVi": "Cảnh họa công ngồi trước giá vẽ tả dung mạo cung nữ giữa sân điện gợi điển tích Mao Diên Thọ vẽ Vương Chiêu Quân đời Hán.",
        "noteEn": "A male painter sits with brush poised before a court lady, referencing the famous Han dynasty tale of Mao Yanshou and Wang Zhaojun."
      },
      {
        "xPct": 18,
        "yPct": 48,
        "titleVi": "Hòa tấu cầm sáo và vũ điệu giữa lầu son",
        "titleEn": "Musical Ensemble and Terrace Dance",
        "noteVi": "Kiến trúc giới họa chuẩn xác kết hợp sắc áo lục, đỏ, vàng tạo nên điểm cao trào rực rỡ ở đoạn cuối thủ quyển.",
        "noteEn": "Precise ruled-line pavilions frame musicians and dancers in mineral reds and greens, bringing the handscroll to a festive finale."
      }
    ]
  },
  {
    "id": "qh-124-dao-nguyen-tien-canh-do",
    "indexNum": 124,
    "titleVi": "Đào Nguyên Tiên Cảnh Đồ",
    "titleEn": "Peach Blossom Spring",
    "titleZh": "桃源仙境图",
    "artistZh": "仇英",
    "artistPinyin": "Qiu Ying",
    "artistVi": "Cừu Anh",
    "dynasty": "Minh",
    "yearApprox": "khoảng 1545-1552",
    "medium": "silk",
    "inkTechnique": "Đại thanh lục trọng thái (Màu khoáng thạch thanh, thạch lục đậm trên lụa)",
    "dimensionsCm": "175.0 x 66.7 cm",
    "museumHolding": "Bảo tàng Thiên Tân (Tianjin Museum)",
    "tombstone": {
      "vi": "Cừu Anh (khoảng 1494-1552), Đào Nguyên Tiên Cảnh Đồ, thời Minh (khoảng 1545-1552), trục treo lụa bản thanh lục trọng thái, 175.0 x 66.7 cm, Bảo tàng Thiên Tân.",
      "en": "Qiu Ying (ca. 1494-1552), Peach Blossom Spring, Ming dynasty (ca. 1545-1552), hanging scroll, ink and heavy blue-green color on silk, 175.0 x 66.7 cm, Tianjin Museum."
    },
    "brushworkAnatomy": {
      "vi": "Lấy cảm hứng từ Đào Hoa Nguyên Ký của Đào Uyên Minh, Cừu Anh tái sinh dòng sơn thủy đại thanh lục thời Đường-Tống bằng một bút pháp tinh khiết và chặt chẽ. Bố cục trục đứng chia ba tầng rõ rệt: tiền cảnh là bờ suối tùng đào sum suê, trung cảnh có cây cầu đá nhỏ và ba vị cao sĩ mặc áo trắng gảy đàn thưởng cảnh, hậu cảnh là dãy núi dựng đứng cuộn mây trắng bồng bềnh. Mọi vách đá đều được viền nét câu lặc sắc gọn, vẩy phủ phách nhẹ rồi nhuộm chồng nhiều lớp thạch thanh và thạch lục rực rỡ. Khói mây tô bằng phấn trắng mịn uốn lượn quanh chân núi tạo chiều sâu huyền ảo như cõi tiên tách biệt hoàn toàn khỏi trần thế.",
      "en": "Inspired by Tao Yuanming's prose fable of an earthly utopia, Qiu Ying revives the Tang and Song blue-green landscape manner with extraordinary technical clarity. The tall vertical scroll unfolds in three balanced registers: a lush foreground bank of pines and blooming peaches, a middle terrace with a stone bridge where three white-robed scholars play the qin, and towering cliffs veiled in billowing white clouds. Every rocky crag is cleanly outlined, lightly modeled with crisp axe-cut strokes, and glazed in luminous mineral azurite and malachite. Softly blended white cloud bands drift across the valleys, sealing this idyllic sanctuary away from the mundane world."
    },
    "sealsAndColophons": [
      {
        "textZh": "仇英实父制 / 十洲仙史",
        "pinyin": "Qiu Ying Shifu zhi / Shizhou Xianshi",
        "ownerVi": "Cừu Anh (Ký tên và ấn Thập Châu Tiên Sử)",
        "noteEn": "Signature and seal of Qiu Ying inscribed neatly along the lower rocky bank, using his Daoist-flavored sobriquet Shizhou Xianshi."
      },
      {
        "textZh": "虚斋审定 / 庞莱臣珍赏印",
        "pinyin": "Xuzhai shending / Pang Laichen zhenshang yin",
        "ownerVi": "Bàng Nguyên Tế (Nhà sưu tầm Hư Trai thời cận đại)",
        "noteEn": "Connoisseurship seals of Pang Yuanji (Xuzhai), whose renowned collection safeguarded this painting before its entry into Tianjin Museum."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 42,
        "yPct": 64,
        "titleVi": "Ba vị cao sĩ gảy đàn bên khe suối",
        "titleEn": "Three White-Robed Scholars by the Stream",
        "noteVi": "Y phục trắng tinh khôi nổi bật giữa nền đá xanh lục và hoa đào hồng, tạo điểm tụ thanh nhã cho toàn bộ trục tranh.",
        "noteEn": "Crisp white robes stand out sharply against deep mineral greens and pink blossoms, forming the narrative heart of the composition."
      },
      {
        "xPct": 58,
        "yPct": 26,
        "titleVi": "Đỉnh núi đại thanh lục và mây phấn trắng",
        "titleEn": "Blue-Green Crags and Billowing Clouds",
        "noteVi": "Lớp khoáng thạch thanh và thạch lục chồng dày nhưng vẫn giữ độ trong, tương phản mềm mại với dải mây trắng uốn lượn.",
        "noteEn": "Dense mineral azurite and malachite glazes retain crystalline translucency against soft, curling bands of powdered white cloud."
      },
      {
        "xPct": 26,
        "yPct": 78,
        "titleVi": "Gốc tùng cổ và cành đào ven cầu",
        "titleEn": "Foreground Pine and Flowering Peach",
        "noteVi": "Lá tùng vẽ từng cụm kim đều tăm tắp, đan xen cùng sắc đào rực rỡ báo hiệu mùa xuân vĩnh cửu nơi Đào Nguyên.",
        "noteEn": "Meticulously drawn pine needles interweave with bright peach sprays along the foreground bank, signaling eternal spring."
      }
    ]
  },
  {
    "id": "qh-125-tuyet-son-hanh-lu",
    "indexNum": 125,
    "titleVi": "Tuyết Sơn Hành Lữ",
    "titleEn": "Travelers in Snowy Mountains",
    "titleZh": "雪山行旅图",
    "artistZh": "戴进",
    "artistPinyin": "Dai Jin",
    "artistVi": "Đới Tiến",
    "dynasty": "Minh",
    "yearApprox": "khoảng 1440-1460",
    "medium": "silk",
    "inkTechnique": "Thủy mặc thiển sắc (Phủ phách thuân Chiết Phái và mực loang tả tuyết trên lụa)",
    "dimensionsCm": "148.2 x 86.4 cm",
    "museumHolding": "Bảo tàng Cố cung Bắc Kinh (The Palace Museum, Beijing)",
    "tombstone": {
      "vi": "Đới Tiến (1388-1462), Tuyết Sơn Hành Lữ, thời Minh (khoảng 1440-1460), trục treo lụa bản thủy mặc thiển sắc, 148.2 x 86.4 cm, Bảo tàng Cố cung Bắc Kinh.",
      "en": "Dai Jin (1388-1462), Travelers in Snowy Mountains, Ming dynasty (ca. 1440-1460), hanging scroll, ink and light color on silk, 148.2 x 86.4 cm, The Palace Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Là vị khai sơn của Chiết Phái đầu thời Minh, Đới Tiến kế thừa trực tiếp khí phách viện thể Nam Tống của Mã Viễn và Hạ Khuê rồi đẩy lên sắc thái phóng túng, sắc bén hơn. Trong Tuyết Sơn Hành Lữ, toàn bộ bầu trời và mặt nước được nhuộm mực loang xám lạnh để làm bật lên lớp tuyết trắng phủ dày trên sống núi, mái lều và cành thông gãy gió. Các vách đá dựng đứng phía trái bị chém vát dứt khoát bằng đại phủ phách thuân nghiêng bút mạnh mẽ, tạo tương phản ánh sáng gắt gao đầy kịch tính. Dọc con đường mòn hẹp men chân núi, đoàn lữ khách cưỡi lừa và gánh hàng cúi mình đi ngược gió tuyết, thổi hơi thở nhân sinh sống động vào khung cảnh băng giá.",
      "en": "As the founder of the early Ming Zhe School, Dai Jin inherited the dramatic Southern Song academy idiom of Ma Yuan and Xia Gui while sharpening its linear energy. In Travelers in Snowy Mountains, cool gray ink washes darken the sky and river so that reserved blank silk glows as heavy snow blanketing peaks, thatched eaves, and wind-bent pines. Steep left-hand cliffs are carved with bold, slanted broad axe-cut strokes that generate stark tonal contrast and rugged physical tension. Along the narrow lower mountain trail, donkey riders and porters hunch against the freezing wind, injecting human endurance into the austere winter wilderness."
    },
    "sealsAndColophons": [
      {
        "textZh": "静庵 / 钱塘戴进",
        "pinyin": "Jing'an / Qiantang Dai Jin",
        "ownerVi": "Đới Tiến (Hiệu Tĩnh Am, người Tiền Đường - Hàng Châu)",
        "noteEn": "Artist signature and studio seal Jing'an identifying Dai Jin's native Qiantang origin and leadership of the Zhe School."
      },
      {
        "textZh": "嘉庆御览之宝",
        "pinyin": "Jiaqing yulan zhi bao",
        "ownerVi": "Gia Khánh Hoàng đế (Thanh nội phủ)",
        "noteEn": "Imperial inspection seal of the Jiaqing Emperor attesting to the scroll's Qing court provenance."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 28,
        "yPct": 35,
        "titleVi": "Vách đá chém rìu đại phủ phách thuân",
        "titleEn": "Cliffs Modeled with Broad Axe-Cut Strokes",
        "noteVi": "Lối nghiêng bút quét mạnh mực đậm tạo các diện đá sắc cạnh, chừa đỉnh trắng làm tuyết đọng đặc trưng của Chiết Phái.",
        "noteEn": "Forceful slanted ink strokes carve angular cliff faces while reserved unpainted crowns mimic heavy winter snowdrifts."
      },
      {
        "xPct": 44,
        "yPct": 78,
        "titleVi": "Đoàn hành lữ vượt đường tuyết",
        "titleEn": "Travelers and Pack Donkeys on the Trail",
        "noteVi": "Các nhân vật nhỏ bé khoác áo tơi đội nón lá được vẽ gọn chắc nhưng giàu động tác, tạo mạch tự sự cho cảnh đông.",
        "noteEn": "Compact figures in straw raincoats and wide hats lean forward along the snowy path, anchoring the narrative scale."
      },
      {
        "xPct": 74,
        "yPct": 24,
        "titleVi": "Nền trời nhuộm mực loang tương phản",
        "titleEn": "Ink-Washed Winter Sky",
        "noteVi": "Kỹ thuật hồng vân thác tuyết dùng mực xám phủ đều nền trời khiến dãy núi xa phủ tuyết sáng rực lên đầy chiều lạnh.",
        "noteEn": "Even gray ink washes across the upper sky use the classic reserve-snow technique to make distant snow-covered ridges gleam."
      }
    ]
  },
  {
    "id": "qh-126-thanh-son-bach-van-do",
    "indexNum": 126,
    "titleVi": "Thanh Sơn Bạch Vân Đồ",
    "titleEn": "Green Mountains and White Clouds",
    "titleZh": "青山白云图",
    "artistZh": "董其昌",
    "artistPinyin": "Dong Qichang",
    "artistVi": "Đổng Kỳ Xương",
    "dynasty": "Minh",
    "yearApprox": "khoảng 1615-1630",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiển giáng (Mực khô ẩm tương sinh, cấu trúc hình học phái Tùng Giang)",
    "dimensionsCm": "124.6 x 45.8 cm",
    "museumHolding": "Bảo tàng Thượng Hải (Shanghai Museum)",
    "tombstone": {
      "vi": "Đổng Kỳ Xương (1555-1636), Thanh Sơn Bạch Vân Đồ, thời Minh (khoảng 1615-1630), trục treo giấy bản thủy mặc thiển giáng, 124.6 x 45.8 cm, Bảo tàng Thượng Hải.",
      "en": "Dong Qichang (1555-1636), Green Mountains and White Clouds, Ming dynasty (ca. 1615-1630), hanging scroll, ink and light color on paper, 124.6 x 45.8 cm, Shanghai Museum."
    },
    "brushworkAnatomy": {
      "vi": "Tác phẩm hiện thực hóa triệt để thuyết Nam Bắc Tông và mỹ học cấu trúc thuần túy của Đổng Kỳ Xương, lãnh tụ phái Tùng Giang cuối thời Minh. Thay vì miêu tả tự nhiên theo lối tả thực, ông tái tổ chức khối núi thành những mô-đun hình học khúc chiết, đan cài sáng tối rõ rệt theo nguyên tắc khai hợp và thế long mạch. Vách núi dựng từ nét phi ma thuân thưa thoáng của Đổng Nguyên kết hợp khối gấp khúc mang hơi hướng Hoàng Công Vọng, phủ thêm lớp mực nhạt và màu thanh lục mỏng manh. Khoảng mây trắng để trống cắt ngang giữa thân núi tạo cảm giác không gian đảo chiều kỳ lạ, tách bút mực khỏi công năng minh họa để trở thành nghệ thuật kiến trúc thị giác độc lập.",
      "en": "This hanging scroll crystallizes the Southern-Northern School theory and structural formalism of Dong Qichang, leader of the late Ming Songjiang School. Rather than mimicking optical scenery, he reorganizes cliffs into interlocking geometric volumes governed by stark light-dark planes and surging dragon-vein rhythms. Mountain contours fuse Dong Yuan's loose hemp-fiber strokes with the faceted ledges of Huang Gongwang, lightly tinted in pale ink and translucent green. Crisp bands of blank paper slice horizontally across the peaks as white clouds, deliberately destabilizing spatial depth so that brushwork stands as autonomous visual architecture rather than literal landscape description."
    },
    "sealsAndColophons": [
      {
        "textZh": "玄宰 / 董其昌印",
        "pinyin": "Xuanzai / Dong Qichang yin",
        "ownerVi": "Đổng Kỳ Xương (Tự Huyền Tể, hiệu Tư Bạch)",
        "noteEn": "Paired artist seals stamped beneath his terse running-script colophon referencing the Song master Dong Yuan."
      },
      {
        "textZh": "太史氏",
        "pinyin": "Taishishi",
        "ownerVi": "Đổng Kỳ Xương (Ấn chức quan Hàn Lâm sử quan)",
        "noteEn": "Official studio seal referencing Dong Qichang's distinguished service in the Ming Hanlin Academy."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 30,
        "titleVi": "Khối núi hình học và tương phản sáng tối",
        "titleEn": "Faceted Mountain Planes and Tonal Contrast",
        "noteVi": "Mặt sáng để giấy trắng đối lập trực tiếp với sườn tối chồng nét khô, tạo cảm giác kết cấu vững chắc như điêu khắc.",
        "noteEn": "Unpainted lit facets abut heavily hatched dark slopes, giving the upper peaks a crisp, sculptural tectonic rhythm."
      },
      {
        "xPct": 52,
        "yPct": 54,
        "titleVi": "Dải mây trắng để trống chia tầng không gian",
        "titleEn": "Reserved White Cloud Band",
        "noteVi": "Khoảng mây không viền nét cắt ngang sườn núi, ngắt mạch khối đá nặng và mở nhịp thở thoáng đãng.",
        "noteEn": "An unoutlined horizontal void of blank paper acts as drifting mist, breaking the dense vertical mass and shifting spatial planes."
      },
      {
        "xPct": 35,
        "yPct": 82,
        "titleVi": "Cụm cổ thụ tối giản ở bờ tiền cảnh",
        "titleEn": "Sparse Foreground Trees",
        "noteVi": "Thân cây vẽ thẳng gọn với tán lá điểm mực ngang kiểu Mễ Phất, đặt nền vững chắc cho trục núi vươn cao phía sau.",
        "noteEn": "Upright trunks crowned with horizontal Mi-style ink dots establish a calm structural base beneath the rising cliffs."
      }
    ]
  },
  {
    "id": "qh-127-kieu-thuy-dam-tham",
    "indexNum": 127,
    "titleVi": "Kiều Thủy Đàm Thâm",
    "titleEn": "Deep Pool and High Waters",
    "titleZh": "乔水潭深图",
    "artistZh": "蓝瑛",
    "artistPinyin": "Lan Ying",
    "artistVi": "Lam Anh",
    "dynasty": "Minh",
    "yearApprox": "khoảng 1640-1655",
    "medium": "silk",
    "inkTechnique": "Mội cốt thanh lục kết hợp thiết sắc (Màu khoáng đậm và nét thuân góc cạnh trên lụa)",
    "dimensionsCm": "168.5 x 61.4 cm",
    "museumHolding": "Bảo tàng Chiết Giang (Zhejiang Provincial Museum)",
    "tombstone": {
      "vi": "Lam Anh (1585-1664), Kiều Thủy Đàm Thâm, cuối Minh (khoảng 1640-1655), trục treo lụa bản thiết sắc, 168.5 x 61.4 cm, Bảo tàng Chiết Giang.",
      "en": "Lan Ying (1585-1664), Deep Pool and High Waters, late Ming dynasty (ca. 1640-1655), hanging scroll, ink and color on silk, 168.5 x 61.4 cm, Zhejiang Provincial Museum."
    },
    "brushworkAnatomy": {
      "vi": "Được mệnh danh là bậc thầy cuối cùng của truyền thống Chiết Phái và khai sáng Vũ Lâm Phái tại Hàng Châu, Lam Anh dung hợp kỹ thuật chuyên nghiệp công phu với tinh thần phỏng cổ của Tống Nguyên. Trong Kiều Thủy Đàm Thâm, vách núi cao dựng sừng sững bên vực nước sâu thẳm được xử lý bằng lối nét vuông vức, mạnh dạn kết hợp mảng màu thạch thanh, thạch lục và chu sa rực rỡ lấy cảm hứng từ Trương Tăng Do thời Lục Triều. Bút pháp trên thân đá khỏe khoắn, góc cạnh và giàu sức nặng, tương phản rõ với mặt đầm phẳng lặng và hàng cây lá đỏ điểm xuyết ven bờ. Tác phẩm cho thấy bước chuyển táo bạo từ trang trí cung đình sang màu sắc biểu cảm cá tính cuối thời Minh.",
      "en": "Celebrated as the final master of the Zhe School lineage and founder of the Wulin School in Hangzhou, Lan Ying bridges professional craftsmanship with Song-Yuan antiquarian study. In Deep Pool and High Waters, towering cliffs plunging into a dark abyss are constructed with crisp, angular brushwork paired with saturated mineral azurite, malachite, and vermilion inspired by Six Dynasties boneless color traditions. Vigorous, blocky rock facets carry palpable physical weight, set against the still mirror of the deep pool and clusters of crimson autumn foliage along the rocky bank. The scroll captures late Ming painting's bold pivot toward expressive chromatic intensity."
    },
    "sealsAndColophons": [
      {
        "textZh": "蓝瑛之印 / 田叔父",
        "pinyin": "Lan Ying zhi yin / Tian Shufu",
        "ownerVi": "Lam Anh (Tự Điền Thúc, hiệu Điệp Tẩu)",
        "noteEn": "Standard late-career seals of Lan Ying accompanying his bold running-script dedication at the upper left."
      },
      {
        "textZh": "蝶叟 / 石头陀",
        "pinyin": "Die Sou / Shi Toutuo",
        "ownerVi": "Lam Anh (Biệt hiệu Điệp Tẩu và Thạch Đầu Đà)",
        "noteEn": "Additional studio seals reflecting Lan Ying's prolific Hangzhou workshop output during the Ming-Qing transition."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 54,
        "yPct": 28,
        "titleVi": "Vách núi khối vuông phủ sắc thanh lục",
        "titleEn": "Angular Cliffs in Mineral Blue-Green",
        "noteVi": "Nét viền đá gãy gọn dứt khoát kết hợp mảng màu khoáng đậm tạo khối hình sắc nét và rực rỡ.",
        "noteEn": "Sharp geometric rock outlines filled with dense mineral blues and greens give the upper cliffs striking sculptural brilliance."
      },
      {
        "xPct": 36,
        "yPct": 62,
        "titleVi": "Vực nước sâu và dòng thác đổ",
        "titleEn": "Deep Mountain Pool and Plunging Stream",
        "noteVi": "Dải thác trắng cắt qua hẻm đá tối rồi lan thành mặt đầm tĩnh lặng, điều tiết mật độ thị giác của trung cảnh.",
        "noteEn": "A bright cascade cuts through the shadowed gorge into a quiet pool, balancing the heavy rocky masses around it."
      },
      {
        "xPct": 66,
        "yPct": 78,
        "titleVi": "Hàng cây lá đỏ điểm chu sa",
        "titleEn": "Autumn Trees Accented in Vermilion",
        "noteVi": "Những cụm lá chấm chu sa và phấn trắng nổi bật trên nền đá xanh, dấu ấn màu sắc rất riêng của Lam Anh.",
        "noteEn": "Clusters of vermilion and ochre foliage sparkle against the cool green rock bank, a hallmark of Lan Ying's palette."
      }
    ]
  },
  {
    "id": "qh-128-kho-qua-hoa-thuong-son-thuy",
    "indexNum": 128,
    "titleVi": "Khổ Qua Hòa Thượng Sơn Thủy",
    "titleEn": "Landscapes by the Bitter Melon Monk",
    "titleZh": "苦瓜和尚山水图",
    "artistZh": "石涛",
    "artistPinyin": "Shitao",
    "artistVi": "Thạch Đào",
    "dynasty": "Thanh sơ",
    "yearApprox": "khoảng 1691-1700",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiết sắc (Nhất hoạch pháp, phá mặc và điểm đài phóng khoáng trên giấy)",
    "dimensionsCm": "29.5 x 48.2 cm (mỗi tờ sách họa)",
    "museumHolding": "Bảo tàng Cố cung Bắc Kinh (The Palace Museum, Beijing)",
    "tombstone": {
      "vi": "Thạch Đào (1642-1707), Khổ Qua Hòa Thượng Sơn Thủy, thời Thanh sơ (khoảng 1691-1700), sách họa giấy bản thủy mặc thiết sắc, mỗi tờ 29.5 x 48.2 cm, Bảo tàng Cố cung Bắc Kinh.",
      "en": "Shitao (1642-1707), Landscapes by the Bitter Melon Monk, early Qing dynasty (ca. 1691-1700), album leaves, ink and color on paper, 29.5 x 48.2 cm each, The Palace Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Đặt nền móng cho mỹ học Nhất Hoạch Pháp trong Khổ Qua Hòa Thượng Họa Ngữ Lục, Thạch Đào phá vỡ hoàn toàn khuôn mẫu phỏng cổ cứng nhắc của phái Chính Thống đầu thời Thanh. Mỗi trang sơn thủy là một thực nghiệm táo bạo về bố cục và mực nước: vách đá có thể cắt chéo góc, treo lơ lửng trên khoảng giấy trắng hoặc cuộn xoáy bằng lối phá mặc ướt đẫm rồi chấm thêm hàng loạt chấm rêu mực đậm tươi tắn. Ông sử dụng màu hoa thanh, giả thạch và chu sa pha trực tiếp với mực loang để tạo sắc khí ẩm ướt của núi rừng Hoàng Sơn và Giang Nam. Tinh thần Sưu Tận Kỳ Phong Đả Thảo Cảo hiện rõ qua từng nét bút sống động, bất quy tắc mà tràn đầy sinh lực tự nhiên.",
      "en": "Embodying the Single Brushstroke philosophy articulated in his Treatise on Painting, Shitao shatters the rigid orthodox copying formulas of early Qing academicism. Each landscape leaf stages a bold experiment in composition and wet ink: cliffs slice diagonally across the page, hover above blank voids, or billow through soaked broken-ink washes animated by lively dark moss dots. Shitao blends indigo, burnt umber, and vermilion directly into moist ink to capture the humid atmosphere of Mount Huang and Jiangnan hills. True to his motto of searching out all extraordinary peaks for rough drafts, every stroke pulses with spontaneous, unscripted vitality."
    },
    "sealsAndColophons": [
      {
        "textZh": "搜尽奇峰打草稿（石涛自题画跋）",
        "pinyin": "Soujin qifeng da caogao (Shitao ziti huaba)",
        "ownerVi": "Thạch Đào (Tuyên ngôn nghệ thuật nổi tiếng của Khổ Qua Hòa Thượng)",
        "noteEn": "Shitao's celebrated dictum declaring that he gathered all extraordinary peaks into rough drafts before forging his own pictorial law."
      },
      {
        "textZh": "苦瓜和尚 / 膏盲子济 / 大涤子",
        "pinyin": "Kugua Heshang / Gaohuangzi Ji / Dadizi",
        "ownerVi": "Thạch Đào (Các biệt hiệu Khổ Qua Hòa Thượng, Đại Địch Tử)",
        "noteEn": "Iconic monk and Daoist studio seals documenting Shitao's independent life in Yangzhou after abandoning monastic robes."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 42,
        "yPct": 34,
        "titleVi": "Mảng phá mặc ướt đẫm và chấm đài tự do",
        "titleEn": "Wet Broken-Ink Washes and Free Moss Dots",
        "noteVi": "Mực đậm thả trực tiếp vào lớp mực nhạt còn ướt tạo hiệu ứng loang tự nhiên, điểm thêm chấm đài dày mỏng bất định.",
        "noteEn": "Dark ink dropped into damp pale washes blooms organically across the cliff mass, accented by irregular energetic moss dots."
      },
      {
        "xPct": 68,
        "yPct": 58,
        "titleVi": "Cắt góc táo bạo và khoảng trống mở",
        "titleEn": "Bold Diagonal Cropping and Open Void",
        "noteVi": "Bố cục không đóng khung truyền thống mà để sườn núi trôi ra mép giấy, kéo dài cảm giác không gian vô tận.",
        "noteEn": "Unconventional framing lets rocky slopes run off the paper edge, expanding the compact album leaf into vast open space."
      },
      {
        "xPct": 26,
        "yPct": 74,
        "titleVi": "Mái lều nhỏ và bóng người ẩn hiện",
        "titleEn": "Modest Hut and Diminutive Figure",
        "noteVi": "Vài nét bút gọn gàng chấm phá hình dáng văn nhân ngồi ngắm núi, kết nối cảm xúc con người với thiên nhiên phóng khoáng.",
        "noteEn": "A few swift brushstrokes suggest a lone figure watching the hills, anchoring human contemplation within the sweeping terrain."
      }
    ]
  },
  {
    "id": "qh-129-thanh-tuong-thu-hoa-ban",
    "indexNum": 129,
    "titleVi": "Thanh Tương Thư Họa Bản",
    "titleEn": "Calligraphy and Painting Draft Scroll by Qingxiang",
    "titleZh": "清湘书画稿",
    "artistZh": "石涛",
    "artistPinyin": "Shitao",
    "artistVi": "Thạch Đào",
    "dynasty": "Thanh sơ",
    "yearApprox": "1696",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thuần túy (Mực khô, mực cháy và bút ý hành thảo trên giấy tuyên)",
    "dimensionsCm": "29.4 x 421.8 cm",
    "museumHolding": "Bảo tàng Cố cung Bắc Kinh (The Palace Museum, Beijing)",
    "tombstone": {
      "vi": "Thạch Đào (1642-1707), Thanh Tương Thư Họa Bản, năm Khang Hy thứ 35 (1696), thủ quyển giấy bản thủy mặc, 29.4 x 421.8 cm, Bảo tàng Cố cung Bắc Kinh.",
      "en": "Shitao (1642-1707), Calligraphy and Painting Draft Scroll by Qingxiang, dated 1696 (early Qing dynasty), handscroll, ink on paper, 29.4 x 421.8 cm, The Palace Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Thực hiện năm 1696 tại Dương Châu khi Thạch Đào ở đỉnh cao sáng tạo, thủ quyển dài hơn bốn mét này kết hợp liên tục giữa hoa điểu, lan trúc, sơn thủy phóng bút và các đoạn thơ văn viết bằng hành thảo xen lệ thư. Toàn bộ tác phẩm dùng duy nhất mực nước trên giấy tuyên thô, phô diễn trọn vẹn năm sắc độ mực từ tiêu mặc sắc gắt đến đạm mặc loãng như sương. Thạch Đào không tách rời ranh giới giữa viết chữ và vẽ tranh: nét cành mai gãy khúc nối thẳng vào dòng chữ nghiêng ngả phóng túng, tạo thành một dòng chảy thị giác không ngừng nghỉ. Đây là bản thảo sống động cho thấy tốc độ tư duy và bản lĩnh làm chủ ngòi bút tuyệt đối của Thanh Tương Lão Nhân.",
      "en": "Created in Yangzhou in 1696 at the height of Shitao's creative maturity, this four-meter handscroll weaves together ink orchids, bamboo, blossoming plum, abbreviated landscapes, and vigorous calligraphy blending running, cursive, and clerical scripts. Working solely in monochrome ink on absorbent paper, he deploys the full tonal spectrum from scorched black to mist-like gray. Shitao dissolves the boundary between writing and depiction: gnarled plum branches surge directly into leaning columns of poetry, generating uninterrupted rhythmic flow from right to left. The scroll reads as an intimate studio manifesto of speed, spontaneity, and total brush command."
    },
    "sealsAndColophons": [
      {
        "textZh": "清湘陈人济 / 瞎尊者",
        "pinyin": "Qingxiang Chenren Ji / Xia Zunzhe",
        "ownerVi": "Thạch Đào (Hiệu Thanh Tương Trần Nhân và Hạt Tôn Giả)",
        "noteEn": "Signature and witty seal Xia Zunzhe (Blind Venerable), expressing Shitao's refusal to conform to mundane visual conventions."
      },
      {
        "textZh": "前有龙眠济",
        "pinyin": "Qian you Longmian Ji",
        "ownerVi": "Thạch Đào (Ấn tự hào nối tiếp truyền thống Lý Công Lân)",
        "noteEn": "Seal aligning Shitao's creative lineage with the Northern Song master Li Gonglin (Longmian) while asserting his own voice."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 78,
        "yPct": 50,
        "titleVi": "Khóm lan trúc quét bằng bút thảo thư",
        "titleEn": "Orchids and Bamboo in Cursive Brushwork",
        "noteVi": "Lá lan vút cong một mạch không dừng bút, đậm nhạt biến hóa ngay trong một nét vạch duy nhất.",
        "noteEn": "Sweeping orchid blades arc in single unbroken strokes whose ink tone shifts organically from rich black to dry gray."
      },
      {
        "xPct": 48,
        "yPct": 46,
        "titleVi": "Đoạn thư pháp hành lệ đan xen hình họa",
        "titleEn": "Calligraphy Interwoven with Pictorial Forms",
        "noteVi": "Chữ viết to nhỏ lệch hàng tự do, tạo nhịp đối thoại trực tiếp với các mảng đá và cành cây hai bên.",
        "noteEn": "Irregularly sized characters tilt dynamically across the paper, engaging in direct visual dialogue with neighboring rocks and branches."
      },
      {
        "xPct": 19,
        "yPct": 54,
        "titleVi": "Tiểu cảnh sơn thủy kết thúc bằng mực cháy",
        "titleEn": "Abbreviated Landscape Finale in Scorched Ink",
        "noteVi": "Đoạn cuối cuộn thu lại bằng vài nét núi khô ráo và con thuyền nhỏ, khép lại nhịp điệu cuộn trào bằng khoảng lặng.",
        "noteEn": "The scroll closes with dry, scorched-ink hills and a tiny skiff, resolving the energetic cadence into calm silence."
      }
    ]
  },
  {
    "id": "qh-130-ha-hoa-thuy-dieu-do",
    "indexNum": 130,
    "titleVi": "Hà Hoa Thủy Điểu Đồ",
    "titleEn": "Lotus and Waterbirds",
    "titleZh": "荷花水鸟图",
    "artistZh": "八大山人（朱耷）",
    "artistPinyin": "Bada Shanren (Zhu Da)",
    "artistVi": "Bát Đại Sơn Nhân (Chu Đạp)",
    "dynasty": "Thanh sơ",
    "yearApprox": "khoảng 1692-1696",
    "medium": "paper",
    "inkTechnique": "Đại tả ý thủy mặc (Bát mặc tả lá sen và nét bút trung phong cô đọng trên giấy)",
    "dimensionsCm": "121.7 x 60.4 cm",
    "museumHolding": "Bảo tàng Thượng Hải (Shanghai Museum)",
    "tombstone": {
      "vi": "Bát Đại Sơn Nhân Chu Đạp (1626-1705), Hà Hoa Thủy Điểu Đồ, thời Thanh sơ (khoảng 1692-1696), trục treo giấy bản thủy mặc, 121.7 x 60.4 cm, Bảo tàng Thượng Hải.",
      "en": "Bada Shanren, Zhu Da (1626-1705), Lotus and Waterbirds, early Qing dynasty (ca. 1692-1696), hanging scroll, ink on paper, 121.7 x 60.4 cm, Shanghai Museum."
    },
    "brushworkAnatomy": {
      "vi": "Là hậu duệ hoàng tộc nhà Minh sống ẩn dật sau biến cố mất nước, Chu Đạp gửi gắm nỗi u uất và khí tiết kiêu hãnh vào thế giới hoa điểu thủy mặc cực giản. Toàn bức tranh bố cục nghiêng lệch táo bạo: tảng đá đầu nặng chân nhẹ chênh vênh ở mép phải đỡ lấy chú chim thủy điểu co một chân ngủ lặng lẽ, đôi mắt trắng dã liếc ngược lên trời. Phía trên, tán lá sen khổng lồ quét bằng đại bút bát mặc xám đậm đổ rủ xuống như chiếc ô che chở, đối trọng với cọng sen vươn dài mảnh khảnh kéo ngang mặt giấy. Không một nét thừa, khoảng trống mênh mông quanh con chim trở thành không gian tâm lý cô độc lạnh lẽo mà đầy sức nặng.",
      "en": "A descendant of the fallen Ming imperial house living in reclusive exile, Zhu Da channels silent defiance and grief into radically minimalist ink flower-and-bird imagery. The scroll hinges on perilous asymmetry: a top-heavy, precarious rock jutting from the right supports a single-legged waterbird hunched in stillness, its square white eye rolling skyward in cold disdain. Above, a huge lotus leaf swept in broad pooled gray ink droops like a heavy canopy, counterbalanced by a slender arching stem slicing across the void. Stripped of every superfluous stroke, the vast blank paper surrounding the solitary bird vibrates with stark psychological tension."
    },
    "sealsAndColophons": [
      {
        "textZh": "八大山人写",
        "pinyin": "Bada Shanren xie",
        "ownerVi": "Bát Đại Sơn Nhân Chu Đạp (Chữ ký hóa thành hình tượng Khốc Chi - Tiếu Chi)",
        "noteEn": "Signature written in four compressed cursive characters deliberately resembling both ku zhi (weeping at it) and xiao zhi (laughing at it)."
      },
      {
        "textZh": "八大山人 / 涉事",
        "pinyin": "Bada Shanren / She Shi",
        "ownerVi": "Bát Đại Sơn Nhân (Ấn danh và ấn Thiệp Sự)",
        "noteEn": "Classic late-period seals impressed beneath the signature, authenticating Zhu Da's mature minimalist phase."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 56,
        "yPct": 68,
        "titleVi": "Đôi mắt trắng dã nhìn ngược của chim thủy điểu",
        "titleEn": "Upward-Glancing White Eye of the Waterbird",
        "noteVi": "Lối vẽ mắt vuông tròng đen dồn lên góc trên tạo thần thái khinh bạc, lạnh lùng đặc trưng của di dân nhà Minh.",
        "noteEn": "A squared eye with the pupil pushed to the upper rim conveys aloof defiance, the signature motif of Ming loyalist art."
      },
      {
        "xPct": 44,
        "yPct": 28,
        "titleVi": "Tán lá sen quét đại bút bát mặc",
        "titleEn": "Broad Ink-Wash Lotus Leaf",
        "noteVi": "Một vài đường quét mực lớn no nước đủ tạo độ dày nặng và chiều cong của lá sen rủ xuống trong gió thu.",
        "noteEn": "Just a few saturated broad washes establish the heavy drooping mass of an autumn lotus leaf arching over the bird."
      },
      {
        "xPct": 72,
        "yPct": 82,
        "titleVi": "Phiến đá chênh vênh không bệ đỡ",
        "titleEn": "Precarious Top-Heavy Rock",
        "noteVi": "Khối đá tròn nặng phía trên nhưng thu hẹp ở chân gợi cảm giác bất an, mất điểm tựa của thời cuộc giao thời.",
        "noteEn": "The unstable rock balancing on a narrow base visually echoes the displaced vulnerability of a fallen dynasty."
      }
    ]
  },
  {
    "id": "qh-131-co-tung-ngung-thach",
    "indexNum": 131,
    "titleVi": "Cô Tùng Ngưng Thạch",
    "titleEn": "Solitary Pine and Poised Rock",
    "titleZh": "孤松怪石图",
    "artistZh": "八大山人（朱耷）",
    "artistPinyin": "Bada Shanren (Zhu Da)",
    "artistVi": "Bát Đại Sơn Nhân",
    "dynasty": "Thanh sơ",
    "yearApprox": "khoảng 1695-1702",
    "medium": "paper",
    "inkTechnique": "Thủy mặc đại tả ý (Bút trung phong hàm súc kiểu triện thư trên giấy tuyên)",
    "dimensionsCm": "138.4 x 52.6 cm",
    "museumHolding": "Bảo tàng Cố cung Bắc Kinh (The Palace Museum, Beijing)",
    "tombstone": {
      "vi": "Bát Đại Sơn Nhân Chu Đạp (1626-1705), Cô Tùng Ngưng Thạch, thời Thanh sơ (khoảng 1695-1702), trục treo giấy bản thủy mặc, 138.4 x 52.6 cm, Bảo tàng Cố cung Bắc Kinh.",
      "en": "Bada Shanren, Zhu Da (1626-1705), Solitary Pine and Poised Rock, early Qing dynasty (ca. 1695-1702), hanging scroll, ink on paper, 138.4 x 52.6 cm, The Palace Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Giai đoạn cuối đời, nét bút của Bát Đại Sơn Nhân lắng đọng thành lối trung phong tròn chắc, chậm rãi như nét triện thư cổ, loại bỏ hoàn toàn vẻ sắc nhọn phô trương. Trong Cô Tùng Ngưng Thạch, một thân tùng cô độc vươn lên từ khe đá quái dị rồi vặn mình uốn cong về bên trái, cành nhánh thưa thớt điểm vài cụm kim tùng mực đậm dứt khoát. Phiến đá dưới gốc được khoanh bằng nét mực ẩm viền thưa, hầu như không thuân tỉa cầu kỳ nhưng vẫn mang trọng lượng trầm ổn lạ thường. Sự kết hợp giữa thế cây kiên cường vươn ngược và khối đá tĩnh lặng tạo nên một cấu trúc cân bằng đầy nội lực, gợi hình ảnh bậc quân tử giữ tiết tháo giữa gió sương.",
      "en": "In his final decade, Bada Shanren's brushwork settled into slow, rounded, centered lines rooted in ancient seal script, shedding all outward sharpness. In Solitary Pine and Poised Rock, a lone pine rises from an eccentric boulder before wrenching dramatically leftward, its sparse limbs accented by decisive dark clusters of needles. The grounding boulder is outlined in broad, moist contours with minimal interior texturing yet projects unexpected physical gravity. The dialogue between the defiant twisting trunk and the silent, poised stone achieves an austere equilibrium that embodies steadfast integrity amid harsh seasonal change."
    },
    "sealsAndColophons": [
      {
        "textZh": "八大山人画",
        "pinyin": "Bada Shanren hua",
        "ownerVi": "Bát Đại Sơn Nhân (Ký tên lối chữ tròn gọn cuối đời)",
        "noteEn": "Late-period signature showing the rounded, serene calligraphic discipline characteristic of Zhu Da's works after age seventy."
      },
      {
        "textZh": "可得神仙 / 八大山人",
        "pinyin": "Ke de shenxian / Bada Shanren",
        "ownerVi": "Bát Đại Sơn Nhân (Ấn Khả Đắc Thần Tiên)",
        "noteEn": "Pair of seals reflecting the artist's Daoist retreat and inner detachment during his final years in Nanchang."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 32,
        "titleVi": "Thân tùng vặn mình bằng nét trung phong tròn",
        "titleEn": "Twisting Pine Trunk in Rounded Brushstrokes",
        "noteVi": "Đường viền thân cây chậm rãi, lực bút nén sâu vào giấy tuyên tạo cảm giác gỗ cổ rắn chắc như sắt nguội.",
        "noteEn": "Slow, deeply weighted centered lines press into the paper, giving the bent trunk the resilient toughness of aged iron."
      },
      {
        "xPct": 62,
        "yPct": 74,
        "titleVi": "Khối đá quái dị tối giản nét thuân",
        "titleEn": "Minimalist Eccentric Boulder",
        "noteVi": "Chỉ vài đường khoanh mực lớn và mảng loang xám nhạt đủ định hình khối đá rắn rỏi đỡ lấy toàn bộ tán tùng.",
        "noteEn": "Spare sweeping outlines and pale ink pools define a solid rocky anchor without cluttered interior shading."
      },
      {
        "xPct": 24,
        "yPct": 22,
        "titleVi": "Chữ ký Khốc Chi Tiếu Chi ở góc trên",
        "titleEn": "Signature and Seals in the Upper Void",
        "noteVi": "Bốn chữ ký cùng dấu ấn son đỏ đặt cân xứng trong khoảng trắng rộng, giữ thế ổn định cho cành tùng nghiêng lệch.",
        "noteEn": "The compact signature and vermilion seals counterbalance the leftward thrust of the upper pine canopy."
      }
    ]
  },
  {
    "id": "qh-132-hoang-son-do-sach",
    "indexNum": 132,
    "titleVi": "Hoàng Sơn Đồ Sách",
    "titleEn": "Album of Mount Huang",
    "titleZh": "黄山图册",
    "artistZh": "弘仁（渐江）",
    "artistPinyin": "Hongren (Jianjiang)",
    "artistVi": "Hoằng Nhân (Tiệm Giang)",
    "dynasty": "Thanh sơ",
    "yearApprox": "khoảng 1656-1663",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiển sắc (Kiệt bút trung phong, chiết đới thuân hình học phái Tân An)",
    "dimensionsCm": "21.4 x 18.4 cm (mỗi tờ, trọn bộ 60 tờ)",
    "museumHolding": "Bảo tàng Cố cung Bắc Kinh (The Palace Museum, Beijing)",
    "tombstone": {
      "vi": "Hoằng Nhân - Tiệm Giang (1610-1664), Hoàng Sơn Đồ Sách, thời Thanh sơ (khoảng 1656-1663), sách họa giấy bản thủy mặc thiển sắc, 60 tờ, mỗi tờ 21.4 x 18.4 cm, Bảo tàng Cố cung Bắc Kinh.",
      "en": "Hongren, Jianjiang (1610-1664), Album of Mount Huang, early Qing dynasty (ca. 1656-1663), album of 60 leaves, ink and light color on paper, 21.4 x 18.4 cm each, The Palace Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Sáu mươi trang sách nhỏ này kết tinh nhiều năm vân du ký họa thực địa của thiền sư Hoằng Nhân khắp các danh thắng Hoàng Sơn như Thiên Đô Phong, Liên Hoa Phong, Sư Tử Lâm và Quang Minh Đỉnh. Kế thừa tinh thần thanh lãnh của Nghê Toản thời Nguyên rồi tinh luyện thành ngôn ngữ hình học riêng của phái Tân An, ông dựng những khối đá hoa cương dựng đứng bằng nét kiệt bút khô mảnh, vuông vức và sắc lạnh. Gần như không dùng nét thuân dày đặc hay mực ướt loang lổ, bề mặt vách đá để trắng sáng trong veo, chỉ điểm vài lớp mực loãng hoặc màu giả thạch cực nhẹ. Giữa không gian tĩnh lặng như pha lê ấy, những cây thông Hoàng Sơn nhỏ bé bám chặt khe đá tỏa ra vẻ thanh khiết siêu thoát.",
      "en": "These sixty intimate leaves distill years of direct mountain observation by the monk painter Hongren across celebrated Mount Huang landmarks including Tiandu Peak, Lotus Peak, and Lion Grove. Refining the cool austerity of Yuan master Ni Zan into the geometric clarity of the Xin'an School, he builds sheer granite columns with dry, crisp, linear outlines and angular folded-ribbon planes. Avoiding heavy interior texturing or wet ink pooling, he leaves rock facets luminous and bare, touching them only with whisper-thin washes of gray ink or pale ochre. Clinging to these crystalline cliffs, tiny twisted Huangshan pines project serene, otherworldly purity."
    },
    "sealsAndColophons": [
      {
        "textZh": "渐江 / 弘仁 / 家在黄山白岳之间",
        "pinyin": "Jianjiang / Hongren / Jia zai Huangshan Baiyue zhi jian",
        "ownerVi": "Hoằng Nhân (Hiệu Tiệm Giang, ấn Gia Tại Hoàng Sơn Bạch Nhạc Chi Gian)",
        "noteEn": "Signature seals of Hongren including his famous geographic seal declaring his home lies between Mount Huang and Mount Baiyue."
      },
      {
        "textZh": "隶书景名藏款（天都峰、莲花峰等六十景）",
        "pinyin": "Lishu jingming cangkuan",
        "ownerVi": "Hoằng Nhân (Tự đề tên 60 danh thắng bằng lệ thư ẩn trên vách đá)",
        "noteEn": "Sixty actual Mount Huang site names inscribed in crisp clerical script tucked directly onto the rocky ledges of each leaf."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 34,
        "titleVi": "Cấu trúc đá hoa cương hình học khô ráo",
        "titleEn": "Dry Geometric Granite Architecture",
        "noteVi": "Các khối đá vuông vức xếp chồng thẳng đứng bằng nét kiệt bút mảnh dẻ, tạo độ trong trẻo lạnh thanh đặc trưng.",
        "noteEn": "Crisp dry-brush outlines stack vertical granite blocks into clean geometric planes with an unmistakably cool, translucent clarity."
      },
      {
        "xPct": 32,
        "yPct": 62,
        "titleVi": "Thông Hoàng Sơn bám vách đá cheo leo",
        "titleEn": "Huangshan Pines Clinging to Cliffs",
        "noteVi": "Thân thông gầy guộc vươn ngang khỏi khe đá, lá thông điểm gọn như những dấu lặng giữa vách núi trắng.",
        "noteEn": "Slender pines reach outward from narrow rock fissures, their crisp dark needles punctuating the bright unpainted stone."
      },
      {
        "xPct": 68,
        "yPct": 78,
        "titleVi": "Tên địa danh khắc ẩn bằng lệ thư",
        "titleEn": "Clerical-Script Site Inscription",
        "noteVi": "Hoằng Nhân đề tên từng thắng cảnh bằng nét lệ thư cổ kính ngay trên tảng đá, biến tranh thành nhật ký du sơn.",
        "noteEn": "Hongren tucks the real topographical name in antique clerical script onto a rock face, turning the album into a visual travelogue."
      }
    ]
  },
  {
    "id": "qh-133-tam-son-phong-huu",
    "indexNum": 133,
    "titleVi": "Tầm Sơn Phỏng Hữu",
    "titleEn": "Visiting a Friend in the Mountains",
    "titleZh": "寻山访友图",
    "artistZh": "髡残（石溪）",
    "artistPinyin": "Kuncan (Shixi)",
    "artistVi": "Côn Tàn (Thạch Khê)",
    "dynasty": "Thanh sơ",
    "yearApprox": "khoảng 1660-1666",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiển giáng (Khô bút thương mãng, giải tác thuân chồng lớp trên giấy)",
    "dimensionsCm": "112.8 x 54.6 cm",
    "museumHolding": "Bảo tàng Nam Kinh (Nanjing Museum)",
    "tombstone": {
      "vi": "Côn Tàn - Thạch Khê (1612-1673), Tầm Sơn Phỏng Hữu, thời Thanh sơ (khoảng 1660-1666), trục treo giấy bản thủy mặc thiển giáng, 112.8 x 54.6 cm, Bảo tàng Nam Kinh.",
      "en": "Kuncan, Shixi (1612-1673), Visiting a Friend in the Mountains, early Qing dynasty (ca. 1660-1666), hanging scroll, ink and light color on paper, 112.8 x 54.6 cm, Nanjing Museum."
    },
    "brushworkAnatomy": {
      "vi": "Đối lập hoàn toàn với vẻ thanh đạm khô mảnh của Hoằng Nhân, thiền sư Côn Tàn dựng nên một thế giới sơn lâm rậm rạp, thâm trầm và ấm áp hơi thở đất trời tại vùng núi Ngưu Thủ Nam Kinh. Nối tiếp mạch bút Vương Mông thời Nguyên, ông dùng ngòi bút hói lông rậm rạp chà xát chồng nhiều lớp nét giải tác thuân và khô bút sần sùi, phủ thêm màu giả thạch nâu đỏ và hoa thanh trầm ấm. Toàn bộ mặt tranh phủ kín núi đá, rừng cây, khe suối và mây quẩn, chỉ mở một lối đi nhỏ quanh co dẫn vị khách chống gậy tiến về ngôi thảo am ẩn sâu trong thung lũng. Bút lực nặng nề, thô phác nhưng tràn đầy khí vận thiền định sâu lắng.",
      "en": "Standing in sharp contrast to Hongren's sparse crystalline geometry, the monk painter Kuncan constructs a dense, earthy, deeply resonant mountain sanctuary inspired by the hills around Nanjing. Extending the Yuan brushwork of Wang Meng, he works with a worn, shaggy brush to layer coarse unraveling-hemp strokes and rough dry-ink scrubbing over warm reddish-ochre and muted indigo washes. Thick forests, craggy ridges, and swirling valley mist pack almost the entire scroll, opening only a narrow winding path where a visitor with a staff approaches a secluded hermitage. The rough, heavily layered texture radiates meditative weight and tactile warmth."
    },
    "sealsAndColophons": [
      {
        "textZh": "石溪 / 残道人 / 介丘",
        "pinyin": "Shixi / Can Daoren / Jieqiu",
        "ownerVi": "Côn Tàn (Hiệu Thạch Khê, Tàn Đạo Nhân, Giới Khâu)",
        "noteEn": "Monastic seals of Kuncan impressed beside his dense, expressive running-script colophon recounting mountain solitude."
      },
      {
        "textZh": "电住道人",
        "pinyin": "Dianzhu Daoren",
        "ownerVi": "Côn Tàn (Biệt hiệu Điện Trụ Đạo Nhân)",
        "noteEn": "Additional personal seal referencing Kuncan's Buddhist retreat at Bao'en Temple in Nanjing."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 46,
        "yPct": 30,
        "titleVi": "Nét bút hói chồng lớp kiểu thương mãng",
        "titleEn": "Dense Shaggy Brushwork on Upper Peaks",
        "noteVi": "Lớp nét khô rậm rạp phủ màu nâu giả thạch tạo độ dày xốp, ấm áp và trầm mặc cho dãy núi trùng điệp.",
        "noteEn": "Thick layers of dry, scrubby strokes glazed in warm burnt umber build an earthy, deeply shadowed mountain mass."
      },
      {
        "xPct": 58,
        "yPct": 58,
        "titleVi": "Ngôi am tranh nép trong thung lũng mây",
        "titleEn": "Hermitage Nestled in Mist",
        "noteVi": "Mái nhà tranh ẩn hiện giữa tán cây rậm và làn khói trắng là đích đến của chuyến tầm sơn phỏng hữu.",
        "noteEn": "A thatched mountain retreat half-veiled by dense foliage and drifting valley mist marks the destination of the journey."
      },
      {
        "xPct": 34,
        "yPct": 82,
        "titleVi": "Lữ khách chống gậy men theo khe suối",
        "titleEn": "Staff-Bearing Visitor on the Lower Path",
        "noteVi": "Hình ảnh vị khách bước qua cầu nhỏ giữa rừng thu mở đầu tuyến dẫn mắt đi sâu vào tầng núi kín phía trên.",
        "noteEn": "A lone visitor crossing a rustic foreground bridge initiates the winding visual ascent into the enclosed peaks."
      }
    ]
  },
  {
    "id": "qh-134-phong-hoang-cong-vong-son-thuy",
    "indexNum": 134,
    "titleVi": "Phỏng Hoàng Công Vọng Sơn Thủy",
    "titleEn": "Landscape in the Style of Huang Gongwang",
    "titleZh": "仿黄公望山水图",
    "artistZh": "王时敏",
    "artistPinyin": "Wang Shimin",
    "artistVi": "Vương Thời Mẫn",
    "dynasty": "Thanh sơ",
    "yearApprox": "1666",
    "medium": "silk",
    "inkTechnique": "Thủy mặc thiển sắc (Phi ma thuân mềm mại, phàn đầu và điểm đài kiểu Hoàng Công Vọng trên lụa)",
    "dimensionsCm": "195.6 x 84.8 cm",
    "museumHolding": "Bảo tàng Mỹ thuật Metropolitan, New York (The Metropolitan Museum of Art)",
    "tombstone": {
      "vi": "Vương Thời Mẫn (1592-1680), Phỏng Hoàng Công Vọng Sơn Thủy, năm Khang Hy thứ 5 (1666), trục treo lụa bản thủy mặc thiển sắc, 195.6 x 84.8 cm, Bảo tàng Mỹ thuật Metropolitan, New York.",
      "en": "Wang Shimin (1592-1680), Landscape in the Style of Huang Gongwang, dated 1666 (early Qing dynasty), hanging scroll, ink and light color on silk, 195.6 x 84.8 cm, The Metropolitan Museum of Art, New York."
    },
    "brushworkAnatomy": {
      "vi": "Là vị trưởng lão đứng đầu Tứ Vương và học trò chân truyền của Đổng Kỳ Xương, Vương Thời Mẫn dành cả đời nghiên cứu Phú Xuân Sơn Cư Đồ của Hoàng Công Vọng. Bức trục treo khổ lớn này thể hiện trọn vẹn lý tưởng dung hòa bút mực ôn nhuận với bố cục chuẩn mực của phái Lâu Đông. Dãy núi chính vươn lên theo thế chữ S mềm mại từ tiền cảnh cây cầu và rừng thông, qua ngôi thôn nhỏ bên sườn đồi đến đỉnh núi phủ đầy các khối đá phàn đầu tròn trịa. Nét phi ma thuân chải dài êm ái, khô ướt hòa quyện, kết hợp hàng chấm đài ngang đều đặn dọc sống núi tạo nên vẻ trang nghiêm, thư thái và mẫu mực của sơn thủy chính thống đầu thời Thanh.",
      "en": "As the senior patriarch of the Four Wangs and direct pupil of Dong Qichang, Wang Shimin devoted his career to codifying the Yuan brushwork of Huang Gongwang. This monumental hanging scroll exemplifies the Loudong School ideal of mellow, disciplined brushwork paired with balanced architectural structure. The main range ascends along a graceful S-curve from foreground pines and a bridge, past a sheltered hillside hamlet, to summits crowned with rounded alum-lump boulders. Long, supple hemp-fiber strokes blend dry and moist ink evenly, accented by orderly horizontal moss dots along every ridge to project classical poise and serene authority."
    },
    "sealsAndColophons": [
      {
        "textZh": "西庐老人王时敏画",
        "pinyin": "Xilu Laoren Wang Shimin hua",
        "ownerVi": "Vương Thời Mẫn (Hiệu Tây Lư Lão Nhân, tự Tốn Chi)",
        "noteEn": "Late-life signature of Wang Shimin adopting his studio title Old Man of the West Hut alongside a dedication honoring Huang Gongwang."
      },
      {
        "textZh": "王时敏印 / 烟客 / 归村",
        "pinyin": "Wang Shimin yin / Yanke / Guicun",
        "ownerVi": "Vương Thời Mẫn (Ấn Yên Khách và Quy Thôn)",
        "noteEn": "Classic artist seals reflecting his retirement to his Taicang estate following the fall of the Ming dynasty."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 24,
        "titleVi": "Khối đá phàn đầu và chấm đài kiểu Tử Cửu",
        "titleEn": "Alum-Lump Boulders and Moss Dots",
        "noteVi": "Các tảng đá tròn xếp tầng trên đỉnh núi kết hợp chấm mực ngang đều tay tái hiện chuẩn mực pháp độ Hoàng Công Vọng.",
        "noteEn": "Rounded alum-lump rocks stacked along the summit with rhythmic moss dots codify Huang Gongwang's classic mountain grammar."
      },
      {
        "xPct": 54,
        "yPct": 58,
        "titleVi": "Xóm nhà ẩn giữa sườn đồi thoai thoải",
        "titleEn": "Hillside Village in Calm Middle Ground",
        "noteVi": "Cụm mái nhà đơn giản nằm gọn trong khe núi có sương mỏng bao quanh, làm dịu đi chiều cao đồ sộ của trục tranh.",
        "noteEn": "Simple tiled roofs tucked into a mist-softened plateau humanize the monumental vertical climb of the composition."
      },
      {
        "xPct": 34,
        "yPct": 84,
        "titleVi": "Rừng cây tiền cảnh với năm dạng lá khác biệt",
        "titleEn": "Foreground Trees with Varied Foliage Patterns",
        "noteVi": "Vương Thời Mẫn phối hợp thuần thục lá chấm ngang, lá khoanh tròn và lá tùng chẻ quạt bằng sắc mực ấm trầm.",
        "noteEn": "Wang Shimin juxtaposes horizontal dots, circular leaves, and pine fans in rich, mellow ink tones along the lower bank."
      }
    ]
  },
  {
    "id": "qh-135-bot-hai-yen-dao",
    "indexNum": 135,
    "titleVi": "Bột Hải Yến Đào",
    "titleEn": "Swallows and Waves over the Bohai Sea",
    "titleZh": "渤海燕涛图",
    "artistZh": "王鉴",
    "artistPinyin": "Wang Jian",
    "artistVi": "Vương Giám",
    "dynasty": "Thanh sơ",
    "yearApprox": "khoảng 1665-1672",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiết sắc thanh lục (Mực tích mặc chồng lớp kết hợp màu khoáng nhạt trên giấy)",
    "dimensionsCm": "136.2 x 62.5 cm",
    "museumHolding": "Bảo tàng Thượng Hải (Shanghai Museum)",
    "tombstone": {
      "vi": "Vương Giám (1598-1677), Bột Hải Yến Đào, thời Thanh sơ (khoảng 1665-1672), trục treo giấy bản thủy mặc thiết sắc, 136.2 x 62.5 cm, Bảo tàng Thượng Hải.",
      "en": "Wang Jian (1598-1677), Swallows and Waves over the Bohai Sea, early Qing dynasty (ca. 1665-1672), hanging scroll, ink and color on paper, 136.2 x 62.5 cm, Shanghai Museum."
    },
    "brushworkAnatomy": {
      "vi": "Nổi tiếng trong Tứ Vương nhờ khả năng kết hợp nhuần nhị giữa màu sắc thanh tú và lối tích mặc sâu dày, Vương Giám đem đến một khung cảnh duyên hải rộng lớn và hùng tráng trong Bột Hải Yến Đào. Bố cục mở rộng tầm mắt ra mặt biển dâng sóng với những đường thủy văn mảnh uốn lượn đều đặn, ôm lấy dãy núi đá nhô ra bờ biển phía trái. Các khối đá được cấu trúc bằng những nếp gấp chữ Y sắc nét, chồng nhiều lượt mực khô ướt rồi nhuộm mỏng hoa thanh và giả thạch để tạo độ ẩm mặn của gió biển. Phía không trung thoáng rộng, đàn chim yến điểm bằng vài nét mực đậm bay lượn trên đầu sóng, tạo điểm động thanh thoát giữa thế núi biển trầm hùng.",
      "en": "Distinguished among the Four Wangs for pairing luminous color with deeply accumulated ink washes, Wang Jian crafts an expansive coastal panorama in Swallows and Waves over the Bohai Sea. The composition opens across rhythmic, finely drawn ocean swells rolling beneath rugged headlands jutting from the left. Rocky promontories are articulated through crisp Y-shaped structural folds, built up with repeated dry and moist ink layers before receiving translucent washes of indigo and ochre that evoke salty coastal air. Across the broad sky above the crests, swift dark-ink swallows wheel in flight, lending crisp motion to the solemn mountain-and-sea expanse."
    },
    "sealsAndColophons": [
      {
        "textZh": "湘碧 / 染香庵主",
        "pinyin": "Xiangbi / Ranxiang Anzhu",
        "ownerVi": "Vương Giám (Hiệu Tương Bích, Nhiễm Hương Am Chủ)",
        "noteEn": "Signature seals of Wang Jian using his well-known sobriquets Xiangbi and Master of the Fragrance-Steeped Studio."
      },
      {
        "textZh": "王鉴之印 / 圆照",
        "pinyin": "Wang Jian zhi yin / Yuanzhao",
        "ownerVi": "Vương Giám (Tự Viên Chiếu)",
        "noteEn": "Personal seals placed beneath his inscription synthesizing the Song coastal manner with Yuan literati brushwork."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 28,
        "yPct": 44,
        "titleVi": "Mũi đá dựng đứng với kết cấu gấp chữ Y",
        "titleEn": "Coastal Headland with Y-Shaped Folds",
        "noteVi": "Các mảng đá phân diện rõ ràng bằng nét mực chồng lớp sâu, phủ thêm màu xanh lam dịu tạo cảm giác vững chãi.",
        "noteEn": "Layered ink washes and crisp Y-shaped rock divisions tinted in cool indigo give the coastal cliff strong sculptural mass."
      },
      {
        "xPct": 62,
        "yPct": 72,
        "titleVi": "Sóng biển vẽ bằng nét thủy văn mảnh đều",
        "titleEn": "Rolling Waves in Fine Linear Strokes",
        "noteVi": "Đường sóng uốn lượn mềm mại nhưng chặt chẽ, biến hóa nhịp điệu từ chân đá gập ghềnh ra ngoài khơi xa.",
        "noteEn": "Delicate, rhythmic wave lines ripple outward from the rocky base, conveying the steady swell of the open sea."
      },
      {
        "xPct": 66,
        "yPct": 26,
        "titleVi": "Đàn chim yến chao liệng trên đầu sóng",
        "titleEn": "Swallows Gliding Above the Sea",
        "noteVi": "Vài nét bút gọn sắc điểm hình cánh chim giữa khoảng giấy trống làm bừng sáng chiều sâu của bầu trời biển.",
        "noteEn": "Crisp dark ink strokes sketch soaring swallows across the empty sky, activating the vast upper expanse."
      }
    ]
  },
  {
    "id": "qh-136-khang-hy-nam-tuan-do-quyen-3",
    "indexNum": 136,
    "titleVi": "Khang Hy Nam Tuần Đồ Quyển III",
    "titleEn": "The Kangxi Emperor's Southern Inspection Tour, Scroll Three",
    "titleZh": "康熙南巡图（第三卷）",
    "artistZh": "王翚（主笔，杨晋等合绘）",
    "artistPinyin": "Wang Hui (with Yang Jin and assistants)",
    "artistVi": "Vương Huy",
    "dynasty": "Thanh",
    "yearApprox": "1691-1698",
    "medium": "silk",
    "inkTechnique": "Công bút thanh lục thiết sắc kết hợp bút pháp Nam Bắc Tông trên lụa",
    "dimensionsCm": "67.8 x 1393.8 cm",
    "museumHolding": "Bảo tàng Mỹ thuật Metropolitan, New York (The Metropolitan Museum of Art)",
    "tombstone": {
      "vi": "Vương Huy (1632-1717) chủ bút cùng Dương Tấn và các họa sĩ cung đình, Khang Hy Nam Tuần Đồ Quyển III (Tế Nam đến Thái Sơn), thời Thanh (1691-1698), thủ quyển lụa bản thiết sắc, 67.8 x 1393.8 cm, Bảo tàng Mỹ thuật Metropolitan, New York.",
      "en": "Wang Hui (1632-1717) and studio assistants, The Kangxi Emperor's Southern Inspection Tour, Scroll Three: Ji'nan to Mount Tai, Qing dynasty (1691-1698), handscroll, ink and color on silk, 67.8 x 1393.8 cm, The Metropolitan Museum of Art, New York."
    },
    "brushworkAnatomy": {
      "vi": "Là quyển thứ ba trong bộ trường quyển mười hai cuốn ghi lại chuyến nam tuần năm 1689 của Hoàng đế Khang Hy, tác phẩm dài gần mười bốn mét này thể hiện năng lực tổng hợp Nam Bắc Tông phi thường của Vương Huy. Cuộn tranh dẫn người xem đi từ thành Tế Nam trù phú qua những cánh đồng, thôn xóm, phố thị đến chân Đông Nhạc Thái Sơn uy nghi nơi nhà vua hành lễ tế trời. Dù chưa từng trực tiếp tới Sơn Đông, Vương Huy đã vận dụng tài tình lối núi hùng vĩ Bắc Tống kết hợp nét bút mềm mại văn nhân Giang Nam để dựng cảnh. Hàng nghìn nhân vật nhỏ xíu, từ đội kỵ binh hộ giá đến thương nhân và nông dân ven đường, được Dương Tấn và nhóm phụ tá vẽ sắc nét, hòa quyện vào sắc xanh lục tươi sáng của đồng bằng Hoa Bắc.",
      "en": "The third of twelve monumental handscrolls documenting the Kangxi Emperor's 1689 southern inspection tour, this nearly fourteen-meter masterpiece showcases Wang Hui's unmatched synthesis of Northern and Southern landscape traditions. Unrolling from the walled city of Ji'nan across fertile plains, market villages, and river crossings, the narrative culminates at the sacred heights of Mount Tai where the emperor performs imperial sacrifices. Working from maps and reports without visiting Shandong himself, Wang Hui merges Northern Song mountain grandeur with fluent Jiangnan brushwork. Thousands of tiny figures—imperial cavalry, officials, merchants, and villagers painted with Yang Jin—animate the bright blue-green panorama with documentary precision."
    },
    "sealsAndColophons": [
      {
        "textZh": "石渠宝笈 / 乾隆御览之宝 / 嘉庆御览之宝",
        "pinyin": "Shiqu Baoji / Qianlong yulan zhi bao / Jiaqing yulan zhi bao",
        "ownerVi": "Thanh nội phủ (Triều Càn Long và Gia Khánh)",
        "noteEn": "Imperial Qing palace seals authenticating Scroll Three as part of the official court documentary cycle commissioned by Kangxi."
      },
      {
        "textZh": "康熙南巡图第三卷（宫廷墨书题签与地名贴签）",
        "pinyin": "Kangxi Nanxun Tu di san juan",
        "ownerVi": "Nội vụ phủ triều Khang Hy (Tiêu đề và nhãn địa danh)",
        "noteEn": "Court calligraphic title label and small cartographic captions identifying Ji'nan, the Yellow River plain, and Mount Tai."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 78,
        "yPct": 52,
        "titleVi": "Thành Tế Nam và phố thị sầm uất",
        "titleEn": "Walled City of Ji'nan and Market Streets",
        "noteVi": "Cấu trúc tường thành, cầu cống và cửa hiệu san sát tái hiện diện mạo đô thị thịnh vượng đầu triều Khang Hy.",
        "noteEn": "Detailed city ramparts, bridges, and bustling shopfronts record the prosperous urban fabric of early Qing Shandong."
      },
      {
        "xPct": 48,
        "yPct": 56,
        "titleVi": "Đoàn ngự giá và kỵ binh hộ tống",
        "titleEn": "Imperial Retinue and Escort Cavalry",
        "noteVi": "Đoàn quân cờ xí chỉnh tề hộ tống Hoàng đế Khang Hy cưỡi ngựa đi giữa hai hàng dân chúng quỳ nghênh đón.",
        "noteEn": "Disciplined bannermen and mounted guards escort the Kangxi Emperor past kneeling local officials and townspeople."
      },
      {
        "xPct": 16,
        "yPct": 34,
        "titleVi": "Đông Nhạc Thái Sơn vươn cao giữa mây xanh",
        "titleEn": "Sacred Mount Tai Rising Above the Clouds",
        "noteVi": "Vương Huy mượn khí thế đỉnh núi Bắc Tống phủ màu thanh lục rực rỡ để tôn vinh nghi lễ tế sơn của đế vương.",
        "noteEn": "Northern Song-inspired blue-green peaks soar into mist at the scroll's climax, framing the imperial rites at Mount Tai."
      }
    ]
  },
  {
    "id": "qh-137-can-long-de-dai-duyet-do",
    "indexNum": 137,
    "titleVi": "Càn Long Đế Đại Duyệt Đồ",
    "titleEn": "The Qianlong Emperor in Ceremonial Armor on Horseback",
    "titleZh": "乾隆皇帝大阅图",
    "artistZh": "郎世宁（Giuseppe Castiglione）",
    "artistPinyin": "Lang Shining (Giuseppe Castiglione)",
    "artistVi": "Lang Thế Ninh (Giuseppe Castiglione)",
    "dynasty": "Thanh",
    "yearApprox": "1739",
    "medium": "silk",
    "inkTechnique": "Trung Tây hợp bích (Kỹ thuật sáng tối giải phẫu phương Tây pha màu khoáng truyền thống trên lụa)",
    "dimensionsCm": "332.5 x 232.0 cm",
    "museumHolding": "Bảo tàng Cố cung Bắc Kinh (The Palace Museum, Beijing)",
    "tombstone": {
      "vi": "Lang Thế Ninh - Giuseppe Castiglione (1688-1766), Càn Long Đế Đại Duyệt Đồ, năm Càn Long thứ 4 (1739), trục treo lụa bản trọng thái, 332.5 x 232.0 cm, Bảo tàng Cố cung Bắc Kinh.",
      "en": "Lang Shining, Giuseppe Castiglione (1688-1766), The Qianlong Emperor in Ceremonial Armor on Horseback, dated 1739 (Qing dynasty), hanging scroll, ink and heavy color on silk, 332.5 x 232.0 cm, The Palace Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Sáng tác nhân lễ duyệt binh Bát Kỳ tại Nam Uyển năm 1739 khi Hoàng đế Càn Long mới hai mươi chín tuổi, bức trục treo khổng lồ cao hơn ba mét này là đỉnh cao của phong cách cung đình Trung Tây hợp bích. Họa sĩ Dòng Tên Giuseppe Castiglione xử lý gương mặt nhà vua và thân hình chiến mã trắng bằng giải phẫu chuẩn xác và khối sáng tối dịu nhẹ, tránh bóng đổ gắt để hợp thẩm mỹ hoàng gia Trung Hoa. Bộ giáp trụ bằng gấm vàng đính đinh đồng, mũ trụ khảm ngọc trai cùng yên cương nạm bảo thạch được tỉa tả tinh vi tới từng sợi kim tuyến. Ngược lại, dãy núi đồi và khóm thông phía nền sau lại vận dụng bút pháp truyền thống nhẹ nhàng, tạo hậu cảnh khoáng đạt tôn nổi dáng vẻ uy nghi của vị quân vương trên lưng ngựa.",
      "en": "Commemorating the 1739 Eight Banners military review at Nanyuan when the Qianlong Emperor was twenty-nine, this towering hanging scroll represents the zenith of Sino-European court painting. Jesuit artist Giuseppe Castiglione models the emperor's calm face and his white charger with accurate anatomical proportion and gentle frontal shading, deliberately softening cast shadows to suit Chinese imperial taste. Golden silk armor studded with gilt rivets, a pearl-crested helmet, and a jewel-encrusted saddle are rendered with microscopic metallic brilliance. In contrast, rolling hills and pines in the background adopt restrained traditional Chinese washes, elevating the mounted sovereign in crisp silhouette."
    },
    "sealsAndColophons": [
      {
        "textZh": "乾隆御览之宝 / 石渠宝笈",
        "pinyin": "Qianlong yulan zhi bao / Shiqu Baoji",
        "ownerVi": "Càn Long Hoàng đế (Thanh nội phủ giám tàng)",
        "noteEn": "Imperial Qing seals validating this monumental ceremonial portrait preserved inside the Forbidden City."
      },
      {
        "textZh": "无作者款印（清宫造办处档案著录郎世宁奉敕恭绘）",
        "pinyin": "Wu zuozhe kuanyin (Qinggong Zaobanchu dang'an zhulu Lang Shining fengchi gonghui)",
        "ownerVi": "Hồ sơ Tạo Biện Xứ triều Thanh (Xác nhận Lang Thế Ninh phụng chỉ vẽ)",
        "noteEn": "Unsigned on the silk surface in accordance with imperial portrait protocol, yet thoroughly documented in Qing Imperial Household archives as Castiglione's work."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 49,
        "yPct": 28,
        "titleVi": "Chân dung Càn Long trẻ tuổi theo lối sáng tối dịu",
        "titleEn": "Imperial Portrait with Soft Frontal Shading",
        "noteVi": "Khuôn mặt vua tròn đầy, ánh mắt điềm tĩnh, sử dụng nguồn sáng chính diện để tạo khối nổi tự nhiên mà không để vệt tối nặng.",
        "noteEn": "Frontal illumination sculpts the young emperor's composed features smoothly without the harsh chiaroscuro avoided by Qing patrons."
      },
      {
        "xPct": 50,
        "yPct": 48,
        "titleVi": "Bộ giáp lễ phục gấm vàng và cung tên Bát Kỳ",
        "titleEn": "Gilt Ceremonial Armor and Bow Case",
        "noteVi": "Từng hàng đinh tán vàng, hoa văn rồng thêu nổi và bao cung tên chạm khắc được thể hiện bằng độ chính xác quang học.",
        "noteEn": "Rows of gilt studs, embroidered dragon motifs, and the embroidered quiver showcase extraordinary material realism."
      },
      {
        "xPct": 46,
        "yPct": 68,
        "titleVi": "Chiến mã trắng với cấu trúc giải phẫu phương Tây",
        "titleEn": "White Imperial Charger in Anatomical Detail",
        "noteVi": "Cơ bắp cổ, vai và bước chân dứt khoát của tuấn mã được tạo khối bằng lớp phấn trắng và xám mịn màng trên nền lụa.",
        "noteEn": "Subtle gray and white glazes model the horse's muscular neck, shoulders, and poised stride across the silk ground."
      }
    ]
  },
  {
    "id": "qh-138-bach-tuan-do",
    "indexNum": 138,
    "titleVi": "Bách Tuấn Đồ",
    "titleEn": "One Hundred Horses",
    "titleZh": "百骏图",
    "artistZh": "郎世宁（Giuseppe Castiglione）",
    "artistPinyin": "Lang Shining (Giuseppe Castiglione)",
    "artistVi": "Lang Thế Ninh (Giuseppe Castiglione)",
    "dynasty": "Thanh",
    "yearApprox": "1728",
    "medium": "silk",
    "inkTechnique": "Trung Tây hợp bích (Phối cảnh điểm tụ phương Tây kết hợp công bút khoáng sắc trên lụa)",
    "dimensionsCm": "94.5 x 776.2 cm",
    "museumHolding": "Bảo tàng Cố cung Đài Bắc (National Palace Museum, Taipei)",
    "tombstone": {
      "vi": "Lang Thế Ninh - Giuseppe Castiglione (1688-1766), Bách Tuấn Đồ, năm Ung Chính thứ 6 (1728), thủ quyển lụa bản trọng thái, 94.5 x 776.2 cm, Bảo tàng Cố cung Đài Bắc.",
      "en": "Lang Shining, Giuseppe Castiglione (1688-1766), One Hundred Horses, dated 1728 (Qing dynasty), handscroll, ink and color on silk, 94.5 x 776.2 cm, National Palace Museum, Taipei."
    },
    "brushworkAnatomy": {
      "vi": "Hoàn thành năm 1728 dưới triều Ung Chính, thủ quyển dài gần tám mét này phô diễn trọn vẹn tài năng dung hợp mỹ thuật Phục Hưng Ý với truyền thống họa mã Trung Hoa của Lang Thế Ninh. Đúng một trăm con ngựa với đủ mọi sắc lông và tư thế khác biệt — phi nước đại, uống nước, nô đùa, nằm nghỉ dưới tán tùng cổ thụ hay bơi qua sông — được bố trí nhịp nhàng dọc thảo nguyên ven sông mùa thu. Từng cơ bắp, gân chân và ánh lông mượt mà của ngựa đều tuân thủ giải phẫu và sáng tối phương Tây, kết hợp đường chân trời hạ thấp theo phối cảnh tụ điểm tạo chiều sâu mênh mông. Trong khi đó, thân cây tùng già, vách đá và bụi cỏ lại sử dụng nét viền công bút và sắc khoáng dịu ấm đậm chất cung đình Thanh.",
      "en": "Completed in 1728 during the Yongzheng reign, this nearly eight-meter handscroll achieves an extraordinary synthesis of Italian Renaissance naturalism and Chinese horse-painting heritage. Exactly one hundred horses—galloping, grazing, rolling, wading, swimming, and resting beneath gnarled autumn trees—unfold in rhythmic groups along a sprawling riverside pasture. Every equine flank, sinew, and glossy coat is modeled with Western anatomical precision and subtle light-and-shade gradation, anchored within a unified low horizon that generates vast spatial recession. Meanwhile, aged pines, riverside boulders, and reeds retain refined Chinese ink contours and warm mineral washes tailored to Qing court aesthetics."
    },
    "sealsAndColophons": [
      {
        "textZh": "雍正六年春三月臣郎世宁恭画",
        "pinyin": "Yongzheng liunian chun sanyue chen Lang Shining gonghua",
        "ownerVi": "Lang Thế Ninh (Khoản đề chính thức dâng lên Hoàng đế Ung Chính năm 1728)",
        "noteEn": "Formal court signature recording that minister Lang Shining respectfully painted the scroll in the third spring month of 1728."
      },
      {
        "textZh": "臣世宁 / 恭画",
        "pinyin": "Chen Shining / Gonghua",
        "ownerVi": "Lang Thế Ninh (Ấn cung đình của họa sĩ)",
        "noteEn": "Pair of official Qing court seals affixed immediately below Castiglione's signature at the scroll's end."
      },
      {
        "textZh": "乾隆御览之宝 / 嘉庆御览之宝 / 宣统御览之宝",
        "pinyin": "Qianlong yulan zhi bao / Jiaqing yulan zhi bao / Xuantong yulan zhi bao",
        "ownerVi": "Tam triều Hoàng đế nhà Thanh (Càn Long, Gia Khánh, Tuyên Thống)",
        "noteEn": "Successive Qing imperial inspection seals tracing the scroll's unbroken custody in the palace treasure archive."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 76,
        "yPct": 58,
        "titleVi": "Đàn ngựa lội nước qua bến sông mùa thu",
        "titleEn": "Horses Wading and Swimming Across the River",
        "noteVi": "Làn nước xanh trong phản chiếu bóng ngựa cùng những gợn sóng mảnh thể hiện khả năng xử lý quang học tinh tế.",
        "noteEn": "Translucent river washes and delicate ripples model horses emerging onto the far bank with remarkable optical realism."
      },
      {
        "xPct": 48,
        "yPct": 54,
        "titleVi": "Nhóm ngựa nghỉ ngơi và nô đùa dưới gốc cổ thụ",
        "titleEn": "Horses Resting and Sparring Beneath Ancient Trees",
        "noteVi": "Độ đa dạng tư thế từ ngựa nằm lăn trên cỏ đến hai con chồm lên đùa giỡn cho thấy kỹ năng phác thảo thực địa bậc thầy.",
        "noteEn": "Poses ranging from rolling steeds to playfully rearing pairs reveal Castiglione's rigorous life-drawing preparation."
      },
      {
        "xPct": 22,
        "yPct": 46,
        "titleVi": "Người chăn ngựa và đoạn kết phối cảnh mở",
        "titleEn": "Grooms and Distant Horizon Finale",
        "noteVi": "Các mục đồng mặc trang phục Thanh sơ chăm sóc đàn ngựa bên rặng liễu, khép lại trường quyển bằng tầm nhìn thoáng rộng.",
        "noteEn": "Early Qing grooms tend the herd beside riverside willows as the low horizon fades smoothly into autumn mist."
      }
    ]
  },
  {
    "id": "qh-139-lan-truc-thach-do-trinh-ban-kieu",
    "indexNum": 139,
    "titleVi": "Lan Trúc Thạch Đồ",
    "titleEn": "Orchids, Bamboo, and Rocks",
    "titleZh": "兰竹石图",
    "artistZh": "郑板桥",
    "artistPinyin": "Zhèng Bǎnqiáo",
    "artistVi": "Trịnh Bản Kiều",
    "dynasty": "Thanh",
    "yearApprox": "Khoảng 1753-1762 (Càn Long trung kỳ)",
    "medium": "paper",
    "inkTechnique": "Thủy mặc tả ý trên giấy tuyên sinh; kết hợp bút pháp thư pháp Lục Phân Bán Thư vào nét vẩy lá lan và thân trúc, dùng mực khô phác khối đá Thái Hồ.",
    "dimensionsCm": "172.5 x 95.8",
    "museumHolding": "Bảo tàng Cố Cung Bắc Kinh",
    "tombstone": {
      "vi": "Trịnh Bản Kiều (1693-1765), Lan Trúc Thạch Đồ, trục đứng thủy mặc trên giấy tuyên, thời Càn Long nhà Thanh, Bảo tàng Cố Cung Bắc Kinh.",
      "en": "Zheng Banqiao (1693-1765), Orchids, Bamboo, and Rocks, hanging scroll, ink on xuan paper, Qianlong reign of the Qing dynasty, Palace Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Trịnh Bản Kiều tổ chức bố cục theo trục chéo vươn cao, đặt khối đá lớn dựng đứng ở mép dưới bên trái làm điểm tựa trọng lượng cho các đốt trúc vươn xiên sang phải. Kỹ thuật vẽ trúc tuân thủ khẩu quyết Nhãn Trung Chi Trúc chuyển hóa thành Hung Trung Chi Trúc và Thủ Trung Chi Trúc, mỗi đốt thân được kéo dứt khoát bằng trung phong chứa mực đậm, chừa khe sáng hẹp giữa các đốt để tạo cảm giác đàn hồi. Lá trúc đánh theo chữ Cá và chữ Giới với tốc độ nhanh, phân tách sắc độ mực đậm ở tiền cảnh và mực loãng ở hậu cảnh nhằm mở chiều sâu không gian. Khóm lan mọc từ khe đá được vẽ bằng nét chuyển bút uyển chuyển như thảo thư, uốn cong nhưng giữ lực cốt cứng cáp. Khối đá chỉ phác viền bằng mực khô, bỏ hẳn kỹ thuật thuân sát rườm rà để nhường khoảng trống lớn phía trên cho bài đề từ viết bằng thể Lục Phân Bán Thư pha trộn lệ thư, khải thư và hành thư.",
      "en": "Zheng Banqiao anchors the vertical composition with a steep angular rock at the lower left, counterbalancing slender bamboo stalks that lean diagonally toward the upper right. Each bamboo culm is executed in a single decisive centered-tip stroke with dark ink, leaving crisp white intervals at the nodes to convey botanical tension and upward spring. Bamboo leaves cluster in swift character-like groupings, alternating dense foreground ink against diluted background washes to establish atmospheric depth without linear perspective. Wild orchids emerge from rocky crevices in sinuous calligraphic sweeps that bend gracefully while maintaining resilient bone structure. Rather than applying heavy interior texturing strokes, the artist outlines the rock in dry dragged ink, preserving an expansive upper void for his signature Six-and-a-Half Script inscription blending clerical, regular, and running calligraphy into the pictorial balance."
    },
    "sealsAndColophons": [
      {
        "textZh": "咬定青山不放松，立根原在破岩中",
        "pinyin": "Yǎo dìng qīngshān bù fàngsōng, lì gēn yuán zài pò yán zhōng",
        "ownerVi": "Trịnh Bản Kiều tự đề thi (câu thơ nổi tiếng thường đề trên tranh trúc đá)",
        "noteEn": "Autograph poetic colophon celebrating bamboo roots gripping fractured mountain rock against shifting winds."
      },
      {
        "textZh": "郑燮之印 / 二十年来兴化县",
        "pinyin": "Zhèng Xiè zhī yìn / Èrshí nián lái Xīnghuà xiàn",
        "ownerVi": "Trịnh Bản Kiều (danh ấn bạch văn và nhàn chương chu văn)",
        "noteEn": "Artist name seal in intaglio paired with a relief leisure seal referencing his native Xinghua county."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 24,
        "yPct": 72,
        "titleVi": "Khối đá mực khô và khe lan",
        "titleEn": "Dry-Ink Rock and Orchid Crevice",
        "noteVi": "Đường viền đá quét nhanh bằng bút khô tạo độ xốp, làm nền tôn sắc mực ẩm mượt của cánh hoa lan.",
        "noteEn": "Dry-brush angular outlines define the rock mass with minimal interior wash, contrasting against moist orchid petals."
      },
      {
        "xPct": 58,
        "yPct": 46,
        "titleVi": "Đốt trúc trung phong và lá chữ Cá",
        "titleEn": "Centered-Tip Culms and Ge-Shaped Leaves",
        "noteVi": "Lá trúc đan lớp mực đậm và mực nhạt tạo độ dày không gian rõ rệt mà vẫn giữ nhịp điệu thanh thoát.",
        "noteEn": "Layered dark and pale ink leaf clusters build spatial depth while maintaining crisp calligraphic rhythm."
      },
      {
        "xPct": 76,
        "yPct": 20,
        "titleVi": "Đề bạt Lục Phân Bán Thư",
        "titleEn": "Six-and-a-Half Script Colophon",
        "noteVi": "Chữ viết lớn nhỏ xen kẽ nghiêng lệch có chủ đích, gắn kết trực tiếp với hướng vươn của ngọn trúc.",
        "noteEn": "Irregularly sized characters tilt and interlock across the upper right, visually echoing the swaying bamboo tips."
      }
    ]
  },
  {
    "id": "qh-140-quy-nhan-do-kim-nong",
    "indexNum": 140,
    "titleVi": "Quý Nhạn Đồ",
    "titleEn": "Returning Wild Geese among Reeds",
    "titleZh": "归雁图",
    "artistZh": "金农",
    "artistPinyin": "Jīn Nóng",
    "artistVi": "Kim Nông",
    "dynasty": "Thanh",
    "yearApprox": "Khoảng 1755-1760 (Càn Long trung kỳ)",
    "medium": "paper",
    "inkTechnique": "Thủy mặc đạm thiết sắc trên giấy tuyên; vận dụng bút pháp Tất Thư (chữ sơn mài) đầu vuông nét phẳng kết hợp mực tiêu mặc và mực loãng tạo hình chim nhạn và lau sậy.",
    "dimensionsCm": "118.4 x 42.6",
    "museumHolding": "Bảo tàng Nam Kinh",
    "tombstone": {
      "vi": "Kim Nông (1687-1763), Quý Nhạn Đồ, trục đứng thủy mặc đạm sắc trên giấy, thời Càn Long nhà Thanh, Bảo tàng Nam Kinh.",
      "en": "Jin Nong (1687-1763), Returning Wild Geese among Reeds, hanging scroll, ink and light color on paper, Qianlong reign of the Qing dynasty, Nanjing Museum."
    },
    "brushworkAnatomy": {
      "vi": "Là nhân vật đứng đầu nhóm Dương Châu Bát Quái, Kim Nông bắt đầu vẽ chuyên sâu sau tuổi năm mươi nên tạo hình hoàn toàn thoát khỏi lối mòn viện thể. Trong Quý Nhạn Đồ, ông xử lý thân chim nhạn bằng những mảng mực đậm phẳng và chắc, rút gọn chi tiết lông vũ thành vài nét gạt gọn gàng giàu chất cổ phác. Khóm lau sậy bên bờ nước không vờn mềm mại mà kéo thành những vệt thẳng góc cạnh, chịu ảnh hưởng trực tiếp từ bút pháp Tất Thư phẳng ngang mảnh dọc do chính ông sáng tạo. Không gian mặt nước bỏ trắng gần như tuyệt đối, tận dụng khoảng lưu bạch rộng lớn để gợi cảm giác sương thu mênh mang nơi Giang Nam. Sắc nâu ấm pha chút mực nhạt điểm nhẹ trên mỏ, chân chim và ngọn lau giúp tổng thể trầm tĩnh, cô tịch và đậm khí vị kim thạch cổ kính.",
      "en": "As the senior figure of the Eight Eccentrics of Yangzhou, Jin Nong turned seriously to painting after age fifty, bypassing academic conventions entirely. In Returning Wild Geese among Reeds, he builds the birds with flat, resolute ink planes, distilling plumage into a few archaic strokes that prize blunt sincerity over illusionism. The riverside reeds are drawn with squared-off, angular pulls directly derived from his famous Lacquer Script calligraphy, where horizontal strokes sit thick and heavy while vertical strokes remain razor-thin. Vast expanses of untouched paper stand in for autumn mist and open water, isolating the descending geese in quiet stillness. Restrained touches of warm umber and pale ochre tint the beaks, reed tassels, and shoreline, anchoring the scroll in an austere antiquarian aesthetic rooted in epigraphic rubbings."
    },
    "sealsAndColophons": [
      {
        "textZh": "杭郡金农画记",
        "pinyin": "Hángjùn Jīn Nóng huà jì",
        "ownerVi": "Kim Nông (đề khoản bằng Tất Thư đặc trưng)",
        "noteEn": "Autograph signature in Jin Nong's square-edged Lacquer Script identifying himself as a native of Hangzhou."
      },
      {
        "textZh": "冬心先生 / 金吉金印",
        "pinyin": "Dōngxīn xiānshēng / Jīn Jíjīn yìn",
        "ownerVi": "Kim Nông (hiệu ấn Đông Tâm Tiên Sinh và danh ấn Kim Cát Kim)",
        "noteEn": "Studio sobriquet seal Master Dongxin paired with the artist's personal intaglio name seal."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 44,
        "yPct": 34,
        "titleVi": "Chim nhạn sải cánh mực đậm",
        "titleEn": "Dark-Ink Descending Goose",
        "noteVi": "Cánh chim tạo hình bằng nét phẳng góc cạnh, lược bỏ tỉa lông cầu kỳ để nhấn mạnh khí thế cổ phác.",
        "noteEn": "Broad, flattened brush planes shape the outstretched wings, prioritizing archaic vigor over fine feather detail."
      },
      {
        "xPct": 30,
        "yPct": 76,
        "titleVi": "Khóm lau sậy bút pháp Tất Thư",
        "titleEn": "Lacquer-Script Reed Stems",
        "noteVi": "Thân lau kéo dứt khoát bằng đầu bút dẹt, chuyển đậm nhạt đột ngột giống nét chữ khắc bia thời Hán.",
        "noteEn": "Flat-tipped brush pulls render the reeds with crisp geometric turns reminiscent of Han stele engravings."
      },
      {
        "xPct": 72,
        "yPct": 18,
        "titleVi": "Đề khoản chữ sơn mài cổ kính",
        "titleEn": "Lacquer Script Inscription Block",
        "noteVi": "Các hàng chữ vuông vức xếp sát nhau như tấm bia đá nhỏ, cân bằng trực tiếp với cụm lau ở góc dưới trái.",
        "noteEn": "Tightly packed rectangular characters form a stele-like column balancing the reed clump at lower left."
      }
    ]
  },
  {
    "id": "qh-141-quy-thu-do-la-sinh",
    "indexNum": 141,
    "titleVi": "Quỷ Thú Đồ",
    "titleEn": "Ghost Amusement Scroll",
    "titleZh": "鬼趣图",
    "artistZh": "罗聘",
    "artistPinyin": "Luó Pìn",
    "artistVi": "La Sính",
    "dynasty": "Thanh",
    "yearApprox": "Khoảng 1766 (Càn Long năm thứ 31)",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiết sắc trên giấy tuyên; kết hợp nét bạch miêu thanh mảnh với kỹ thuật rửa mực loãng nhiều lớp (hồng nhiễm) và chấm màu khoáng tạo bầu khí âm u châm biếm.",
    "dimensionsCm": "27.5 x 48.0 (mỗi tờ trong trường quyển 8 đoạn)",
    "museumHolding": "Bộ sưu tập tư nhân Hồng Kông (từng qua tay nhiều danh gia Thanh - Dân Quốc)",
    "tombstone": {
      "vi": "La Sính (1733-1799), Quỷ Thú Đồ (Quỷ Thú Đồ quyển 8 đoạn), thủ quyển thủy mặc thiết sắc trên giấy, thời Càn Long nhà Thanh.",
      "en": "Luo Ping (1733-1799), Ghost Amusement Scroll (eight-leaf handscroll), ink and light color on paper, Qianlong reign of the Qing dynasty."
    },
    "brushworkAnatomy": {
      "vi": "Là đệ tử chân truyền của Kim Nông và là người trẻ nhất trong Dương Châu Bát Quái, La Sính sáng tác tám bức Quỷ Thú Đồ để mượn hình tượng ma quỷ châm biếm thói hư tật xấu của giới quan lại và thị dân đương thời. Ông vận dụng kỹ thuật rửa mực loãng chồng nhiều lớp kết hợp chấm màu lục lam và nâu xám, khiến thân hình các hồn ma thoắt ẩn thoắt hiện giữa làn sương âm u mà không cần đường viền cứng. Trái ngược với mảng sương mờ ảo, các bộ xương khô, đôi mắt hốc hác và nếp áo rách được phác bằng nét bút mảnh sắc, độ nhấn nhả linh hoạt như tuyến du ti miêu. Một số phân đoạn cho thấy ảnh hưởng rõ rệt từ tranh giải phẫu phương Tây truyền vào Trung Hoa thế kỷ mười tám, nhất là cách xử lý khung xương sườn và khớp chi có tỷ lệ cấu trúc hợp lý nhưng vẫn giữ trọn tinh thần thủy mặc văn nhân.",
      "en": "The youngest of the Eight Eccentrics of Yangzhou and chief disciple of Jin Nong, Luo Ping painted this eight-section handscroll to satirize bureaucratic greed and urban vanity through spectral imagery. He builds eerie atmospheric depth by layering pale wet ink washes with muted mineral greens and smoky grays, allowing ghostly forms to materialize and dissolve without rigid outlines. Against these misty veils, skeletal ribcages, hollow eye sockets, and tattered garments are delineated with incisive, supple linear strokes. Several frames reveal an unexpected awareness of eighteenth-century Western anatomical prints circulating in China, visible in the structured articulation of skulls and limb joints seamlessly assimilated into traditional literati ink play. Extensive colophons by leading Qianlong scholars frame the scenes, transforming macabre folklore into razor-sharp social commentary."
    },
    "sealsAndColophons": [
      {
        "textZh": "两峰道人罗聘画",
        "pinyin": "Liǎngfēng dàorén Luó Pìn huà",
        "ownerVi": "La Sính (đề khoản hiệu Lưỡng Phong Đạo Nhân)",
        "noteEn": "Artist signature using his Daoist sobriquet Liangfeng Daoren across the scroll sequence."
      },
      {
        "textZh": "纪昀、钱大昕、袁枚等名家题跋",
        "pinyin": "Jì Yún, Qián Dàxīn, Yuán Méi děng míngjiā tíbá",
        "ownerVi": "Kỷ Quân, Tiền Đại Hân, Viên Mai và hơn một trăm danh sĩ thời Càn Long",
        "noteEn": "Over one hundred poetic colophons inscribed by eminent Qianlong literati including Ji Yun, Qian Daxin, and Yuan Mei."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 32,
        "yPct": 52,
        "titleVi": "Bộ xương khô và nét giải phẫu",
        "titleEn": "Skeletal Figure and Linear Anatomy",
        "noteVi": "Khung xương sườn và khớp tay dựng bằng nét mực mảnh chính xác, kết hợp bóng đổ nhẹ kiểu đồng bản phương Tây.",
        "noteEn": "Fine ink contours articulate ribs and joints with subtle shading informed by imported anatomical engravings."
      },
      {
        "xPct": 64,
        "yPct": 44,
        "titleVi": "Lớp sương mực loãng âm u",
        "titleEn": "Layered Spectral Ink Wash",
        "noteVi": "Nhiều lớp mực xám pha lục lam loang ướt tự nhiên tạo cảm giác gió lạnh và chuyển động chập chờn.",
        "noteEn": "Wet-on-wet gray and pale viridian washes create drifting mist and unsettling phantom motion."
      },
      {
        "xPct": 84,
        "yPct": 28,
        "titleVi": "Ấn chương và đề bạt danh sĩ",
        "titleEn": "Literati Colophons and Seals",
        "noteVi": "Các bài thơ bình luận của giới học giả Càn Long mở rộng chiều sâu trào phúng từ hình họa sang văn chương.",
        "noteEn": "Scholarly inscriptions turn the visual satire into a collective literary dialogue among eighteenth-century intellectuals."
      }
    ]
  },
  {
    "id": "qh-142-hoa-dieu-do-sach-uong-si-than",
    "indexNum": 142,
    "titleVi": "Hoa Điểu Đồ Sách",
    "titleEn": "Album of Flowers and Birds",
    "titleZh": "花鸟图册",
    "artistZh": "汪士慎",
    "artistPinyin": "Wāng Shìshèn",
    "artistVi": "Uông Sĩ Thận",
    "dynasty": "Thanh",
    "yearApprox": "Khoảng 1735-1748 (Càn Long sơ kỳ)",
    "medium": "paper",
    "inkTechnique": "Thủy mặc đạm thiết sắc trên giấy tuyên; kết hợp nét khoanh cánh hoa mai thanh mảnh (quyển mai pháp), mực khô cành già và chấm nhụy tiêu mặc sắc gọn.",
    "dimensionsCm": "26.8 x 34.2 (mỗi trang sách)",
    "museumHolding": "Bảo tàng Thượng Hải",
    "tombstone": {
      "vi": "Uông Sĩ Thận (1686-1759), Hoa Điểu Đồ Sách, sách trang thủy mặc đạm sắc trên giấy, thời Càn Long nhà Thanh, Bảo tàng Thượng Hải.",
      "en": "Wang Shishen (1686-1759), Album of Flowers and Birds, album leaves, ink and light color on paper, early Qianlong reign of the Qing dynasty, Shanghai Museum."
    },
    "brushworkAnatomy": {
      "vi": "Uông Sĩ Thận nổi tiếng với lối vẽ hoa mai, hoa thủy tiên và chim nhỏ thanh nhã giữa nhóm Dương Châu Bát Quái, giữ trọn sự trong trẻo ngay cả khi mắt trái bị mù vào năm năm mươi tư tuổi. Trong tập Hoa Điểu Đồ Sách, mỗi trang đều theo nguyên tắc sơ mật đối lập nghiêm ngặt: cành mai vươn chéo sắc gọn chia mặt giấy thành hai vùng bất đối xứng, một bên dày đặc nụ hoa và chim đậu, bên kia bỏ trắng hoàn toàn cho khí vận lưu thông. Cánh hoa được khoanh tròn bằng đầu bút mảnh nhúng mực nhạt, sau đó chấm đài hoa và nhụy bằng tiêu mặc đậm để bật lên độ tươi tắn thanh cao. Đôi chim nhỏ trên cành được phác bằng vài nhát bút đẫm nước, không tả lông tỉ mỉ mà tập trung bắt thần thái nghiêng đầu lắng nghe. Dòng thơ ngũ ngôn viết bằng thể lệ thư xen hành thư ở góc đối diện hoàn thiện bố cục thanh đạm và tinh khiết.",
      "en": "Wang Shishen stood out among the Eight Eccentrics of Yangzhou for his crystalline elegance in plum blossoms, narcissus, and small birds, sustaining remarkable clarity even after losing sight in his left eye at age fifty-four. Each leaf of this album balances dense clusters against generous negative space: a taut plum branch slices diagonally across the paper, concentrating blossoms and a perched bird on one side while leaving the opposite margin airy and open. Blossoms are outlined in delicate pale-ink circles punctuated by crisp scorched-ink calyxes and stamens that lift the flowers off the page. Small songbirds are rendered in swift, moist ink touches that capture alert posture rather than microscopic feathering. Poetic inscriptions in refined clerical-inflected running script anchor the empty corner, unifying calligraphy and botanical study into a serene meditative rhythm."
    },
    "sealsAndColophons": [
      {
        "textZh": "巢林汪士慎写",
        "pinyin": "Cháolín Wāng Shìshèn xiě",
        "ownerVi": "Uông Sĩ Thận (hiệu Sào Lâm)",
        "noteEn": "Autograph signature using his studio name Chaolin, literally Nest in the Woods."
      },
      {
        "textZh": "尚留一目看梅花 / 近人",
        "pinyin": "Shàng liú yī mù kàn méihuā / Jìnrén",
        "ownerVi": "Uông Sĩ Thận (nhàn chương nổi tiếng sau khi hỏng mắt trái)",
        "noteEn": "Famous leisure seal reading Still retaining one eye to view plum blossoms, paired with his courtesy name Jinren."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 35,
        "yPct": 42,
        "titleVi": "Vòng cánh hoa mai thanh mảnh",
        "titleEn": "Delicate Outlined Plum Blossoms",
        "noteVi": "Cánh hoa khoanh bằng mực nhạt đều tay, điểm chấm đài hoa bằng tiêu mặc tạo tương phản thanh tao.",
        "noteEn": "Pale circular petal outlines meet sharp scorched-ink calyx dots, producing airy tonal contrast."
      },
      {
        "xPct": 62,
        "yPct": 58,
        "titleVi": "Chim nhỏ tả ý trên cành",
        "titleEn": "Expressive Ink Songbird",
        "noteVi": "Lưng và đuôi chim vẽ gọn bằng vài nét quét mực ẩm, tập trung vào điểm mắt sắc linh hoạt.",
        "noteEn": "A handful of moist brush sweeps form the bird's back and tail, brought alive by a single sharp eye dot."
      },
      {
        "xPct": 22,
        "yPct": 20,
        "titleVi": "Đề thơ và ấn Sào Lâm",
        "titleEn": "Poetic Colophon and Chaolin Seal",
        "noteVi": "Dòng đề chữ thanh thoát phối hợp ấn son nhỏ ở mép trên tạo nhịp cân bằng nhẹ nhàng cho trang sách.",
        "noteEn": "Slender calligraphic lines and a compact vermilion seal stabilize the open upper-left field."
      }
    ]
  },
  {
    "id": "qh-143-tam-tuong-hoa-pham-hoang-than",
    "indexNum": 143,
    "titleVi": "Tam Tướng Họa Phẩm",
    "titleEn": "Three-Character Figures Album",
    "titleZh": "三相画品",
    "artistZh": "黄慎",
    "artistPinyin": "Huáng Shèn",
    "artistVi": "Hoàng Thận",
    "dynasty": "Thanh",
    "yearApprox": "Khoảng 1740-1760 (Càn Long trung kỳ)",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiết sắc trên giấy tuyên; đưa cuồng thảo thư pháp trực tiếp vào y văn nhân vật, nét bút đứt nối rung chuyển mạnh kết hợp khuôn mặt tả thực tinh tế.",
    "dimensionsCm": "31.5 x 42.0 (mỗi tờ trong bộ tranh nhân vật)",
    "museumHolding": "Bảo tàng Tỉnh Phúc Kiến",
    "tombstone": {
      "vi": "Hoàng Thận (1687-1772), Tam Tướng Họa Phẩm, bộ tranh nhân vật thủy mặc thiết sắc trên giấy, thời Càn Long nhà Thanh, Bảo tàng Tỉnh Phúc Kiến.",
      "en": "Huang Shen (1687-1772), Three-Character Figures Album, ink and light color on paper, Qianlong reign of the Qing dynasty, Fujian Museum."
    },
    "brushworkAnatomy": {
      "vi": "Xuất thân từ Ninh Hóa tỉnh Phúc Kiến, Hoàng Thận khởi đầu với lối công bút tỉ mỉ rồi chuyển hẳn sang đại tả ý cuồng phóng sau khi chịu ảnh hưởng từ cuồng thảo của Hoài Tố. Trong Tam Tướng Họa Phẩm, ông khắc họa ba sắc thái nhân thế gồm ẩn sĩ, ngư tiều và thị dân bình dị bằng lối tương phản bút pháp cực mạnh. Trang phục nhân vật được vẽ bằng những vệt bút gãy khúc, đứt đoạn rồi nối liền bất ngờ với độ đậm nhạt thay đổi liên tục, tạo cảm giác vải thô đang bay phần phật trước gió. Ngược lại, khuôn mặt, ánh mắt, khóe miệng và bàn tay vẫn được tỉa bằng nét mảnh chắc và điểm sắc hồng nâu nhạt, giữ vững độ sinh động tâm lý và tính chân thực của đời sống lao động. Khoảng nền để trống gần như hoàn toàn giúp từng cử chỉ xoay người, chống gậy hay nâng chén hiện lên sắc nét với nhịp điệu kịch tính cao.",
      "en": "Born in Ninghua, Fujian, Huang Shen began as a meticulous fine-line figure painter before pivoting to bold, freehand expression inspired by the wild cursive calligraphy of Tang master Huaisu. In Three-Character Figures Album, he portrays three social archetypes—recluses, laborers, and townsfolk—through stark technical contrast. Drapery and robes unfold in broken, staccato, twisting strokes whose ink density surges from wet black to dry flying-white, conveying coarse cloth rippling in the wind. Against this calligraphic turbulence, faces, eyes, beards, and hands remain carefully articulated with restrained linear precision and pale ochre-flesh washes, preserving vivid psychological individuality. By stripping away architectural backdrops and leaving the paper bare, Huang Shen directs full focus onto gesture, posture, and the buoyant energy of everyday human character."
    },
    "sealsAndColophons": [
      {
        "textZh": "瘿瓢子黄慎写",
        "pinyin": "Yǐngpiáozǐ Huáng Shèn xiě",
        "ownerVi": "Hoàng Thận (hiệu Anh Biều Tử)",
        "noteEn": "Autograph signature in wild cursive script bearing his sobriquet Yingpiaozi."
      },
      {
        "textZh": "黄慎 / 恭懋",
        "pinyin": "Huáng Shèn / Gōngmào",
        "ownerVi": "Hoàng Thận (danh ấn và tự ấn Cung Mậu)",
        "noteEn": "Matched pair of personal name and courtesy-name seals grounding the cascading cursive inscription."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 46,
        "yPct": 30,
        "titleVi": "Thần thái khuôn mặt tả thực",
        "titleEn": "Expressive Facial Characterization",
        "noteVi": "Nếp nhăn, ánh mắt và chòm râu được tỉa gọn bằng nét mảnh, tương phản rõ với áo bào phóng khoáng bên dưới.",
        "noteEn": "Fine, measured lines capture wrinkles, alert eyes, and whiskers, contrasting sharply with the wild drapery below."
      },
      {
        "xPct": 52,
        "yPct": 66,
        "titleVi": "Nếp áo bút pháp cuồng thảo",
        "titleEn": "Wild-Cursive Robe Drapery",
        "noteVi": "Đường viền áo gãy khúc đứt nối liên hoàn, phô diễn tốc độ vận bút và sắc độ khô ướt đột ngột.",
        "noteEn": "Broken, looping ink lines sweep across the garments, translating wild cursive calligraphy directly into cloth folds."
      },
      {
        "xPct": 78,
        "yPct": 22,
        "titleVi": "Hàng đề khoản thảo thư buông thả",
        "titleEn": "Cascading Cursive Colophon",
        "noteVi": "Chữ thảo kéo dài thành chuỗi dọc mềm dẻo, hòa nhịp cùng tư thế nghiêng của nhân vật chính.",
        "noteEn": "Flowing cursive calligraphy cascades down the right margin, echoing the figure's dynamic stance."
      }
    ]
  },
  {
    "id": "qh-144-thu-giang-ngu-dich-nham-ba-nien",
    "indexNum": 144,
    "titleVi": "Thu Giang Ngư Địch",
    "titleEn": "Fisherman's Flute on an Autumn River",
    "titleZh": "秋江渔笛图",
    "artistZh": "任伯年",
    "artistPinyin": "Rèn Bónián",
    "artistVi": "Nhậm Bá Niên",
    "dynasty": "Thanh mạt",
    "yearApprox": "Khoảng 1882-1888 (Quang Tự triều)",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiết sắc trên giấy tuyên; kết hợp nét đinh đầu thử vĩ uyển chuyển của nhân vật với kỹ thuật một cốt điểm màu hoa thanh, giả thạch và bạch phấn tả liễu thu mặt nước.",
    "dimensionsCm": "134.5 x 65.2",
    "museumHolding": "Bảo tàng Thượng Hải",
    "tombstone": {
      "vi": "Nhậm Bá Niên (1840-1896), Thu Giang Ngư Địch, trục đứng thủy mặc thiết sắc trên giấy, thời Quang Tự nhà Thanh, Bảo tàng Thượng Hải.",
      "en": "Ren Bonian (1840-1896), Fisherman's Flute on an Autumn River, hanging scroll, ink and color on paper, Guangxu reign of the late Qing dynasty, Shanghai Museum."
    },
    "brushworkAnatomy": {
      "vi": "Là trụ cột của Hải Phái tại Thượng Hải cuối thế kỷ mười chín, Nhậm Bá Niên dung hòa thành công kỹ thuật nhân vật cổ điển của Trần Hồng Thụ với bút mực linh hoạt và thị hiếu đô thị tươi sáng. Trong Thu Giang Ngư Địch, con thuyền lá câu đặt chéo ở phần dưới mặt tranh, nơi ngư ông ngồi tựa mạn thuyền thổi sáo dưới tán liễu rủ lả lướt. Nếp áo nhân vật dùng nét đinh đầu thử vĩ chuyển động nhanh, dứt khoát và có lực bật rõ rệt, trong khi gương mặt phác họa bằng nét mảnh giàu hơi thở chân dung ký họa hiện đại. Cành liễu rủ phía trên vẩy xuống theo nhịp sóng chéo mềm mại, xen giữa mực xám ẩm và màu xanh hoa thanh pha nâu giả thạch để gợi gió thu se lạnh. Vài vệt màu nước loang ngang ở chân thuyền tạo cảm giác dòng sông đang trôi êm, kết nối tinh thần ẩn dật cổ truyền với thị giác thanh thoát của hội họa Thượng Hải.",
      "en": "As the foremost master of the late nineteenth-century Shanghai School, Ren Bonian bridged the archaic figure lineage of Chen Hongshou with swift, luminous brushwork attuned to urban collectors. In Fisherman's Flute on an Autumn River, a slender skiff cuts diagonally across the lower foreground as a fisherman leans comfortably against the gunwale playing a bamboo flute beneath trailing willow boughs. His garments are drawn with crisp nail-head rat-tail strokes full of elastic speed, while his face displays the lifelike observation of contemporary portraiture. Overhead, sweeping willow tendrils cascade in rhythmic ink and indigo-ochre washes that register the chill breeze of autumn. Broad horizontal strokes of pale wash anchor the boat in rippling water, marrying classical reclusive poetry with the fresh color harmony and accessible charm of Shanghai School painting."
    },
    "sealsAndColophons": [
      {
        "textZh": "山阴任颐伯年父写于海上",
        "pinyin": "Shānyīn Rèn Yí Bónián fǔ xiě yú Hǎishàng",
        "ownerVi": "Nhậm Bá Niên (đề khoản ghi quê quán Sơn Âm và nơi sáng tác tại Thượng Hải)",
        "noteEn": "Autograph signature identifying the artist as Ren Yi (Bonian) of Shanyin painting in Shanghai."
      },
      {
        "textZh": "任颐印 / 伯年",
        "pinyin": "Rèn Yí yìn / Bónián",
        "ownerVi": "Nhậm Bá Niên (bộ ấn danh tự chuẩn mực)",
        "noteEn": "Paired personal name and courtesy-name seals impressed beneath the upright running-script colophon."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 68,
        "titleVi": "Ngư ông thổi sáo trên mạn thuyền",
        "titleEn": "Flute-Playing Fisherman in Skiff",
        "noteVi": "Thế ngồi nghiêng tự nhiên với nét áo đinh đầu thử vĩ chắc khỏe và nét mặt thanh thản sống động.",
        "noteEn": "A relaxed leaning posture combines crisp calligraphic drapery lines with vivid, naturalistic facial features."
      },
      {
        "xPct": 36,
        "yPct": 26,
        "titleVi": "Tán liễu thu vẩy mực hoa thanh",
        "titleEn": "Sweeping Autumn Willow Boughs",
        "noteVi": "Các sợi cành liễu buông dài dẻo dai, điểm lá bằng mực loãng pha giả thạch gợi ánh chiều thu.",
        "noteEn": "Long, whip-like willow tendrils drop diagonally across the upper space, dotted with ochre and indigo leaves."
      },
      {
        "xPct": 76,
        "yPct": 78,
        "titleVi": "Mũi thuyền và vệt sóng mặt sông",
        "titleEn": "Boat Prow and River Wash",
        "noteVi": "Vài nhát bút nằm ngang nhẹ tay tạo ảo giác nước trôi, giữ khoảng trống thoáng đạt cho toàn trục tranh.",
        "noteEn": "Economical horizontal ink washes suggest moving river currents while keeping the lower waterscape open."
      }
    ]
  },
  {
    "id": "qh-145-quan-tien-chuc-tho-nham-ba-nien",
    "indexNum": 145,
    "titleVi": "Quần Tiên Chúc Thọ",
    "titleEn": "Immortals Offering Birthday Greetings",
    "titleZh": "群仙祝寿图",
    "artistZh": "任伯年",
    "artistPinyin": "Rèn Bónián",
    "artistVi": "Nhậm Bá Niên",
    "dynasty": "Thanh mạt",
    "yearApprox": "1878 (Quang Tự năm thứ 4)",
    "medium": "paper",
    "inkTechnique": "Công bút kết hợp tiểu tả ý trọng sắc trên giấy tuyên kim tiên (giấy phủ nhũ vàng 12 bức thông cảnh); dùng màu khoáng chu sa, thạch thanh, thạch lục và phấn trắng rực rỡ.",
    "dimensionsCm": "206.5 x 59.5 (mỗi bức trong bộ 12 bức bình phong liên hoàn)",
    "museumHolding": "Bảo tàng Nghệ thuật Trung Hoa Thượng Hải (nguyên Bảo tàng Mỹ thuật Thượng Hải)",
    "tombstone": {
      "vi": "Nhậm Bá Niên (1840-1896), Quần Tiên Chúc Thọ, bộ 12 bức thông cảnh trọng sắc trên giấy kim tiên, năm 1878, Bảo tàng Nghệ thuật Trung Hoa Thượng Hải.",
      "en": "Ren Bonian (1840-1896), Immortals Offering Birthday Greetings, set of twelve gold-ground hanging scrolls, ink and heavy mineral color on gold paper, 1878, China Art Museum, Shanghai."
    },
    "brushworkAnatomy": {
      "vi": "Được coi là tác phẩm nhân vật quy mô lớn tiêu biểu nhất của Nhậm Bá Niên, bộ mười hai bức thông cảnh Quần Tiên Chúc Thọ vẽ trên nền giấy phủ nhũ vàng lộng lẫy để mừng thọ các bậc danh gia Thượng Hải. Trên mặt tranh nối liền dài hơn bảy mét, hơn bốn mươi vị tiên nhân, đồng tử, hươu trắng, chim hạc và sư tử xanh tụ hội hướng về Tây Vương Mẫu ở trung tâm trong cấu trúc đăng đối nhưng tràn đầy chuyển động. Nhậm Bá Niên phối hợp điêu luyện giữa nét thiết tuyến miêu chắc khỏe ở y phục lễ nghi với lối vẽ tả ý phóng khoáng ở mây lành, cổ tùng và đá thái hồ. Các mảng màu khoáng nguyên chất gồm đỏ chu sa, xanh thạch thanh, lục khổng tước và trắng hồ phấn đặt trực tiếp lên nền giấy nhũ vàng tạo hiệu ứng huy hoàng rực rỡ mà không bị chói gắt nhờ lớp mực đậm đóng vai trò nhịp ngắt cân bằng thị giác.",
      "en": "Widely regarded as Ren Bonian's most ambitious figure masterpiece, this twelve-scroll continuous screen unfolds across more than seven meters of luminous gold-dusted paper. Over forty Daoist immortals, attendants, cranes, deer, and mythical mounts converge toward the Queen Mother of the West in a grand processional choreography that maintains visual continuity across every scroll boundary. Ren blends taut iron-wire contours on ceremonial robes with freehand washes on billowing clouds, ancient pines, and garden rocks. Pure mineral pigments—cinnabar red, azurite blue, malachite green, and lead white—glow intensely against the golden ground, prevented from appearing gaudy by crisp black ink accents that anchor drapery folds and hairpieces. The ensemble exemplifies the peak of Shanghai School decorative splendor, uniting auspicious folk iconography with disciplined classical draftsmanship."
    },
    "sealsAndColophons": [
      {
        "textZh": "光绪戊寅春二月山阴任颐伯年敬写",
        "pinyin": "Guāngxù wùyín chūn èryuè Shānyīn Rèn Yí Bónián jìng xiě",
        "ownerVi": "Nhậm Bá Niên (đề niên đại tháng 2 năm Mậu Dần 1878)",
        "noteEn": "Dated dedication from the second lunar month of 1878 respectfully signed by Ren Yi (Bonian) of Shanyin."
      },
      {
        "textZh": "伯年长寿 / 任颐之印",
        "pinyin": "Bónián chángshòu / Rèn Yí zhī yìn",
        "ownerVi": "Nhậm Bá Niên (ấn cát tường và danh ấn)",
        "noteEn": "Auspicious longevity seal paired with the artist's formal name seal on the concluding scroll."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 42,
        "titleVi": "Tây Vương Mẫu và cụm mây ngũ sắc",
        "titleEn": "Queen Mother of the West and Cloud Cluster",
        "noteVi": "Nhân vật trung tâm khoác lễ phục đỏ chu sa và xanh thạch thanh nổi bật giữa nền nhũ vàng lộng lẫy.",
        "noteEn": "The central deity wears cinnabar and azurite robes that radiate richly against the gold-dusted paper."
      },
      {
        "xPct": 24,
        "yPct": 62,
        "titleVi": "Đoàn tiên nhân và linh thú chúc thọ",
        "titleEn": "Procession of Immortals and Auspicious Beasts",
        "noteVi": "Từng nhân vật có dáng đứng, góc quay và biểu cảm riêng biệt, nối liền mạch qua các mép trục tranh.",
        "noteEn": "Distinct gestures, glances, and mythical mounts link adjacent scrolls into a seamless festive parade."
      },
      {
        "xPct": 78,
        "yPct": 34,
        "titleVi": "Cổ tùng và chim hạc cát tường",
        "titleEn": "Ancient Pine and Auspicious Cranes",
        "noteVi": "Tán tùng vặn xoắn bằng mực đậm làm khung tự nhiên khép lại nhịp chuyển động phía bên phải.",
        "noteEn": "Gnarled dark-ink pine branches frame the right flank, stabilizing the vibrant mineral palette."
      }
    ]
  },
  {
    "id": "qh-146-hoa-qua-truc-ngo-xuong-thac",
    "indexNum": 146,
    "titleVi": "Hoa Quả Trục",
    "titleEn": "Hanging Scroll of Flowers and Fruits",
    "titleZh": "花果图轴",
    "artistZh": "吴昌硕",
    "artistPinyin": "Wú Chāngshuò",
    "artistVi": "Ngô Xương Thạc",
    "dynasty": "Thanh mạt - Dân Quốc",
    "yearApprox": "Khoảng 1914-1918 (Dân Quốc sơ kỳ)",
    "medium": "paper",
    "inkTechnique": "Đại tả ý thiết sắc trên giấy tuyên; lấy bút pháp triện thư Thạch Cổ Văn nhập họa, phối màu Tây dương hồng (yên chi đỏ thắm), đằng hoàng và mặc đậm hùng hậu.",
    "dimensionsCm": "148.2 x 79.4",
    "museumHolding": "Bảo tàng Chiết Giang",
    "tombstone": {
      "vi": "Ngô Xương Thạc (1844-1927), Hoa Quả Trục, trục đứng đại tả ý thiết sắc trên giấy, giai đoạn cuối Thanh - đầu Dân Quốc, Bảo tàng Chiết Giang.",
      "en": "Wu Changshuo (1844-1927), Hanging Scroll of Flowers and Fruits, hanging scroll, ink and color on paper, early Republic era, Zhejiang Provincial Museum."
    },
    "brushworkAnatomy": {
      "vi": "Ngô Xương Thạc mở ra kỷ nguyên mới cho hoa điểu đại tả ý bằng nguyên tắc Dĩ Thư Nhập Họa, đưa thẳng khí lực trung phong viên kính của văn bia Thạch Cổ Văn thời Tiên Tần vào từng cành cây và tán lá. Trong Hoa Quả Trục, những trái đào tiên, quả lựu và cành tỳ bà căng tròn được phết bằng màu đỏ Tây dương hồng pha đằng hoàng rực rỡ, đặt sát những mảng lá rộng quét mực đậm ướt đẫm để tạo hiệu ứng đối chọi nóng lạnh đầy uy lực. Cành dây leo quấn xoắn như nét thảo thư cuồn cuộn từ trên xuống dưới, mang độ nặng và sức ma sát của dao khắc đá kim thạch. Bố cục thường dồn khối nặng ở góc chéo rồi giữ một cột dài bên cạnh cho dòng đề thơ viết bằng hành thảo rắn rỏi kèm loạt ấn triện do chính ông tự khắc, thống nhất thi, thư, họa, ấn thành một chỉnh thể hùng tráng.",
      "en": "Wu Changshuo transformed late-imperial flower-and-fruit painting by channeling the round, heavy centered-tip vigor of pre-Qin Stone Drum seal script directly into brushwork. In Hanging Scroll of Flowers and Fruits, ripe peaches, pomegranates, and loquats swell with saturated aniline crimson and gamboge yellow, set immediately against broad, drenched black-ink leaves for dramatic chromatic punch. Twisting vines coil downward with the tactile resistance of a seal-carver's blade biting into stone. Wu concentrates visual mass along a forceful diagonal axis, reserving a vertical corridor for robust running-script verse and multiple vermilion seals carved by his own hand. Poetry, calligraphy, painting, and seal engraving lock together into a monumental, epigraphic aesthetic that reshaped twentieth-century Chinese ink art."
    },
    "sealsAndColophons": [
      {
        "textZh": "苦铁道人吴昌硕画于禅甓轩",
        "pinyin": "Kǔtiě dàorén Wú Chāngshuò huà yú Chánpìxuān",
        "ownerVi": "Ngô Xương Thạc (hiệu Khổ Thiết Đạo Nhân tại trai hiệu Thiền Bích Hiên)",
        "noteEn": "Autograph colophon signed as Kutie Daoren at his Shanghai studio Chanpixuan."
      },
      {
        "textZh": "俊卿之印 / 仓硕 / 雄甲辰",
        "pinyin": "Jùnqīng zhī yìn / Cāngshuò / Xióng Jiǎchén",
        "ownerVi": "Ngô Xương Thạc (tự khắc bộ ấn danh tự và ấn năm sinh Giáp Thìn)",
        "noteEn": "Self-carved seals bearing his courtesy name Junqing, sobriquet Cangshuo, and birth-year emblem Jiachen."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 44,
        "yPct": 54,
        "titleVi": "Cụm quả đỏ thắm và lá đại mặc",
        "titleEn": "Crimson Fruits and Heavy-Ink Foliage",
        "noteVi": "Màu đỏ yên chi rực rỡ đặt trực tiếp cạnh mảng lá quét mực đen dày tạo lực thị giác mạnh mẽ.",
        "noteEn": "Saturated crimson fruit forms sit directly beside broad black-ink leaves for intense tonal contrast."
      },
      {
        "xPct": 62,
        "yPct": 34,
        "titleVi": "Dây leo bút pháp Thạch Cổ Văn",
        "titleEn": "Stone-Drum Script Coiling Vines",
        "noteVi": "Nét cành đi trung phong tròn nặng, chuyển hướng dứt khoát như nét triện khắc trên trống đá cổ.",
        "noteEn": "Heavy centered-tip vines twist with the archaic weight and elasticity of Stone Drum inscriptions."
      },
      {
        "xPct": 22,
        "yPct": 26,
        "titleVi": "Đề khoản dài và ấn triện tự khắc",
        "titleEn": "Long Inscription and Self-Carved Seals",
        "noteVi": "Chữ hành thảo phóng khoáng và vết son khắc đao mạnh mẽ tạo trụ cân bằng cho khối hoa quả bên phải.",
        "noteEn": "Vigorous calligraphy and chiseled vermilion seals form a structural pillar balancing the right-side foliage."
      }
    ]
  },
  {
    "id": "qh-147-ho-lo-kim-thach-an-trien-hoa-ngo-xuong-thac",
    "indexNum": 147,
    "titleVi": "Hồ Lô Kim Thạch Ấn Triện Họa",
    "titleEn": "Gourds in Epigraphic Seal-Script Style",
    "titleZh": "葫芦图",
    "artistZh": "吴昌硕",
    "artistPinyin": "Wú Chāngshuò",
    "artistVi": "Ngô Xương Thạc",
    "dynasty": "Thanh mạt - Dân Quốc",
    "yearApprox": "1915 (Ất Mão, tuổi 72)",
    "medium": "paper",
    "inkTechnique": "Đại tả ý thủy mặc thiết sắc trên giấy tuyên; dùng bút dương hào lớn quét một cốt đằng hoàng pha chu tiêu tạo dáng hồ lô, dây leo đi nét triện thảo sắc nặng đậm chất kim thạch.",
    "dimensionsCm": "137.5 x 67.8",
    "museumHolding": "Bảo tàng Cố Cung Bắc Kinh",
    "tombstone": {
      "vi": "Ngô Xương Thạc (1844-1927), Hồ Lô Kim Thạch Ấn Triện Họa (Hồ Lô Đồ), trục đứng thiết sắc trên giấy, năm 1915, Bảo tàng Cố Cung Bắc Kinh.",
      "en": "Wu Changshuo (1844-1927), Gourds in Epigraphic Seal-Script Style, hanging scroll, ink and color on paper, 1915, Palace Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Hồ lô là đề tài biểu trưng cho phúc lộc trường tồn mà Ngô Xương Thạc đặc biệt ưa chuộng vào giai đoạn chín muồi ngoài bảy mươi tuổi. Ông dùng bút lông dê khổ lớn chấm đẫm màu đằng hoàng pha chút giả thạch, đặt bút xoay một vòng đầy đặn theo lối một cốt để tạo thân hồ lô căng bóng mà không cần viền mực ngoài. Quanh quả vàng là những tán lá rộng quét mực đậm ướt xen kẽ phi bạch khô, rồi phủ lên trên bằng mạng lưới dây leo uốn lượn như rồng bay rút thẳng từ bút pháp cuồng thảo và triện thư cổ. Nét đặc sắc nhất nằm ở khí vị kim thạch ấn triện thấm đẫm toàn tranh: các đường gân lá, cuống quả và từng nét chữ đề thơ đều mang sức nặng gồ ghề như dấu đục trên mặt đồng, mặt đá, kết hợp loạt ấn son khắc bằng đao pháp độn đao sắc bén của hội trưởng Tây Lĩnh Ấn Xã.",
      "en": "Gourds, traditional emblems of abundant fortune and longevity, became one of Wu Changshuo's signature subjects during his vigorous seventies. Loading a large sheep-hair brush with bright gamboge yellow blended with warm ochre, he shapes each plump gourd in a single boneless rotating sweep without ink outlines. Surrounding the luminous yellow fruits, broad ink-soaked leaves alternate wet pooling with dry flying-white textures, threaded through by coiling tendrils executed with the muscular tension of seal and cursive calligraphy. Epigraphic seal-carving aesthetics permeate every inch: leaf veins, knotted stems, and the lengthy poetic colophon share the blunt, weathered bite of bronze and stone inscriptions. Stamped with bold vermilion seals carved by Wu himself as founding president of the Xiling Seal Art Society, the scroll fuses painting and seal art into one sculptural whole."
    },
    "sealsAndColophons": [
      {
        "textZh": "依样画葫芦，老缶七十二岁",
        "pinyin": "Yī yàng huà húlú, Lǎofǒu qīshí èr suì",
        "ownerVi": "Ngô Xương Thạc (tự trào hiệu Lão Phẫu năm 72 tuổi)",
        "noteEn": "Playful autograph colophon quoting the idiom drawing a gourd from a model, signed Old Fou at age seventy-two."
      },
      {
        "textZh": "吴俊之印 / 苦铁不朽 / 归仁里民",
        "pinyin": "Wú Jùn zhī yìn / Kǔtiě bùxiǔ / Guīrén lǐmín",
        "ownerVi": "Ngô Xương Thạc (tam ấn kim thạch đặc trưng)",
        "noteEn": "Three self-carved epigraphic seals including Kutie Immortal and Citizen of Guiren Lane."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 52,
        "yPct": 58,
        "titleVi": "Quả hồ lô vàng kỹ thuật một cốt",
        "titleEn": "Boneless Gamboge-Yellow Gourds",
        "noteVi": "Thân quả phết gọn bằng hai nhát bút tròn đầy màu đằng hoàng, tạo độ căng mọng và ánh sáng tự nhiên.",
        "noteEn": "Plump boneless strokes of rich gamboge yellow build glowing spherical volume without ink contours."
      },
      {
        "xPct": 38,
        "yPct": 38,
        "titleVi": "Mạng dây leo kim thạch cuồn cuộn",
        "titleEn": "Epigraphic Coiling Tendrils",
        "noteVi": "Dây leo kéo một hơi dài đầy lực cốt, uốn xoắn liên hoàn tạo nhịp dẫn mắt từ đỉnh xuống đáy tranh.",
        "noteEn": "Continuous seal-script tendrils spiral downward, binding the composition with kinetic sculptural energy."
      },
      {
        "xPct": 78,
        "yPct": 24,
        "titleVi": "Cụm ấn triện Tây Lĩnh Ấn Xã",
        "titleEn": "Xiling Seal Art Society Impressions",
        "noteVi": "Vết son đỏ thẫm với cạnh vỡ tự nhiên kiểu đao pháp độn đao đối thoại trực tiếp với sắc vàng hồ lô.",
        "noteEn": "Weathered vermilion seal impressions converse chromatically with the warm yellow gourds below."
      }
    ]
  },
  {
    "id": "qh-148-hong-mai-do-trieu-chi-khiem",
    "indexNum": 148,
    "titleVi": "Hồng Mai Đồ",
    "titleEn": "Red Plum Blossoms",
    "titleZh": "红梅图",
    "artistZh": "赵之谦",
    "artistPinyin": "Zhào Zhīqiān",
    "artistVi": "Triệu Chi Khiêm",
    "dynasty": "Thanh mạt",
    "yearApprox": "Khoảng 1865-1872 (Đồng Trị triều)",
    "medium": "paper",
    "inkTechnique": "Tả ý thiết sắc trên giấy tuyên; đưa nét khải thư Ngụy Bi phương kính vào cành mai gãy góc, điểm hoa bằng chu sa và yên chi trong trẻo kết hợp chấm đài tiêu mặc.",
    "dimensionsCm": "132.0 x 63.5",
    "museumHolding": "Bảo tàng Cố Cung Bắc Kinh",
    "tombstone": {
      "vi": "Triệu Chi Khiêm (1829-1884), Hồng Mai Đồ, trục đứng thiết sắc trên giấy, thời Đồng Trị nhà Thanh, Bảo tàng Cố Cung Bắc Kinh.",
      "en": "Zhao Zhiqian (1829-1884), Red Plum Blossoms, hanging scroll, ink and color on paper, Tongzhi reign of the late Qing dynasty, Palace Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Triệu Chi Khiêm là người tiên phong đưa nghệ thuật chữ bia Bắc Ngụy và sắc màu khoáng rực rỡ vào dòng hoa điểu văn nhân cuối Thanh, mở đường trực tiếp cho Ngô Xương Thạc và Hải Phái. Trong Hồng Mai Đồ, thân cây mai già vươn chéo mạnh mẽ từ cạnh phải sang trái bằng những nét bút vuông cạnh sắc sảo, mô phỏng đường đục dứt khoát của văn bia Ngụy Bi. Các nhánh con đâm thẳng đầy khí lực, mang trên mình từng chùm hoa đỏ thắm chấm bằng màu chu sa pha yên chi theo lối một cốt tươi sáng. Nhờ giữ độ trong của màu nước trên nền giấy tuyên và điểm chấm đài hoa bằng tiêu mặc đậm, sắc đỏ trở nên thanh nhã thay vì nặng nề. Hàng chữ đề thơ dài viết bằng thể Ngụy Bi pha hành thư ở khoảng trống trên cao hoàn chỉnh cân bằng thị giác với khối cành hoa dày đặc bên dưới.",
      "en": "Zhao Zhiqian pioneered the fusion of Northern Wei stele calligraphy with radiant mineral color in late Qing bird-and-flower painting, directly paving the way for Wu Changshuo and the Shanghai School. In Red Plum Blossoms, a gnarled trunk thrusts diagonally across the scroll in faceted, square-shouldered strokes adapted from chiseled Northern Wei stone inscriptions. Crisp young shoots spring outward bearing dense clusters of crimson blossoms dabbed in translucent cinnabar and rouge using a boneless wash method. Sharp dots of scorched black ink mark each calyx and stamen, keeping the vivid red palette crisp and refined rather than heavy. An elongated inscription in stele-inflected running script descends through the open upper space, establishing poised structural equilibrium against the blossoming boughs below."
    },
    "sealsAndColophons": [
      {
        "textZh": "撝叔赵之谦写于京师",
        "pinyin": "Huīshū Zhào Zhīqiān xiě yú Jīngshī",
        "ownerVi": "Triệu Chi Khiêm (tự Huy Thúc đề khoản sáng tác tại kinh đô)",
        "noteEn": "Autograph signature using his courtesy name Huishu, noting execution in the capital Beijing."
      },
      {
        "textZh": "赵之谦印 / 悲盦",
        "pinyin": "Zhào Zhīqiān yìn / Bēi'ān",
        "ownerVi": "Triệu Chi Khiêm (danh ấn và hiệu ấn Bi Am nổi tiếng)",
        "noteEn": "Personal name seal paired with his celebrated studio seal Bei'an carved in fluid stele-script style."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 58,
        "yPct": 56,
        "titleVi": "Thân mai cổ nét bia Bắc Ngụy",
        "titleEn": "Wei-Stele Trunk Brushwork",
        "noteVi": "Thân cây đi nét vuông vức gãy góc, tận dụng mực khô lộ giấy tạo cảm giác vỏ cây phong sương.",
        "noteEn": "Angular, faceted strokes with dry flying-white passages evoke weathered plum bark and carved stone."
      },
      {
        "xPct": 34,
        "yPct": 44,
        "titleVi": "Chùm hoa hồng mai một cốt",
        "titleEn": "Boneless Cinnabar Blossoms",
        "noteVi": "Từng cánh hoa chấm gọn bằng màu chu sa pha yên chi, bật sáng nhờ chấm nhụy tiêu mặc sắc nét.",
        "noteEn": "Translucent cinnabar petals glow cleanly against scorched-ink calyx dots and slender twigs."
      },
      {
        "xPct": 24,
        "yPct": 18,
        "titleVi": "Đề khoản thể Ngụy Bi thanh thoát",
        "titleEn": "Northern Wei Style Inscription",
        "noteVi": "Nét chữ khải hành vuông tròn hài hòa, thể hiện mối liên hệ mật thiết giữa thư pháp và hội họa của họ Triệu.",
        "noteEn": "Crisp stele-derived calligraphy anchors the upper margin, demonstrating unity of script and brushwork."
      }
    ]
  },
  {
    "id": "qh-149-tung-thach-truong-xuan-hu-coc",
    "indexNum": 149,
    "titleVi": "Tùng Thạch Trường Xuân",
    "titleEn": "Pine and Rock of Eternal Spring",
    "titleZh": "松石长春图",
    "artistZh": "虚谷",
    "artistPinyin": "Xūgǔ",
    "artistVi": "Hư Cốc",
    "dynasty": "Thanh mạt",
    "yearApprox": "Khoảng 1885-1895 (Quang Tự triều)",
    "medium": "paper",
    "inkTechnique": "Can bút thiên phong (bút khô nghiêng ngòi) trên giấy tuyên; tạo hình thân tùng và đá thái hồ bằng các mảng nét cắt góc lạnh lẽo, phối màu thạch lục nhạt và giả thạch thanh nhã.",
    "dimensionsCm": "138.6 x 66.4",
    "museumHolding": "Bảo tàng Thượng Hải",
    "tombstone": {
      "vi": "Hư Cốc (1823-1896), Tùng Thạch Trường Xuân, trục đứng thủy mặc thiết sắc trên giấy, thời Quang Tự nhà Thanh, Bảo tàng Thượng Hải.",
      "en": "Xugu (1823-1896), Pine and Rock of Eternal Spring, hanging scroll, ink and color on paper, Guangxu reign of the late Qing dynasty, Shanghai Museum."
    },
    "brushworkAnatomy": {
      "vi": "Hư Cốc xuất thân võ quan nhà Thanh rồi xuất gia làm tăng, đi lại giữa Dương Châu và Thượng Hải, tạo dựng phong cách lạnh lùng, thanh tịnh độc nhất vô nhị trong Hải Phái. Trong Tùng Thạch Trường Xuân, ông sử dụng tuyệt kỹ can bút thiên phong: đầu bút gần như khô mực, nghiêng ngang kéo nhanh và ngắt nhịp liên tục để dựng nên thân tùng gồ ghề cùng khối đá có diện cắt hình học sắc lạnh. Kim tùng không vẽ thành cụm tròn đều mà xòe thành những chùm nét khô sắc nhọn như mũi kim băng, pha chút xanh thạch lục nhạt và nâu ấm rất tiết chế. Cấu trúc mảng sáng tối gần như mang cảm thức lập thể sơ khai, loại bỏ hoàn toàn vẻ ướt át phô trương thường thấy ở tranh thương mại đương thời, giữ lại không khí thiền định trong veo và sức sống bền bỉ của tùng đá.",
      "en": "Originally a Qing military officer who took Buddhist monastic vows, Xugu moved between Yangzhou and Shanghai while forging the most coolly austere visual language of the Shanghai School. In Pine and Rock of Eternal Spring, he deploys his signature dry-brush slanted-tip technique, dragging an almost moistureless brush in rapid, staccato pulls to sculpt gnarled pine bark and faceted garden rocks. Pine needles radiate in crisp, frosty clusters tinted with restrained mineral green and pale umber rather than lush wet washes. The fractured geometric planes of rock and foliage lend the scroll an almost proto-modern structural clarity, stripping away decorative sentimentality in favor of quiet monastic poise and crisp visual tension."
    },
    "sealsAndColophons": [
      {
        "textZh": "倦鹤虚谷写",
        "pinyin": "Juànhè Xūgǔ xiě",
        "ownerVi": "Hư Cốc (đề khoản hiệu Quyện Hạc)",
        "noteEn": "Autograph signature using his poetic sobriquet Juanhe, meaning Weary Crane."
      },
      {
        "textZh": "虚谷书画 / 三十七峰草堂",
        "pinyin": "Xūgǔ shūhuà / Sānshíqī fēng cǎotáng",
        "ownerVi": "Hư Cốc (danh ấn và trai hiệu Tam Thập Thất Phong Thảo Đường)",
        "noteEn": "Artist seal paired with his studio emblem Thatched Hall of Thirty-Seven Peaks."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 42,
        "yPct": 34,
        "titleVi": "Tán kim tùng bút khô lạnh lẽo",
        "titleEn": "Dry-Brush Pine Needle Clusters",
        "noteVi": "Nét kim tùng sắc mảnh kéo bằng bút khô nghiêng ngòi, điểm xanh thạch lục nhạt tạo vẻ thanh lãnh.",
        "noteEn": "Sharp, dry slanted-tip strokes build airy pine needles lightly washed in cool mineral green."
      },
      {
        "xPct": 58,
        "yPct": 68,
        "titleVi": "Khối đá cắt diện hình học",
        "titleEn": "Faceted Geometric Rock",
        "noteVi": "Các mảng đá dựng bằng nét xước đứt đoạn, gợi cấu trúc đa diện cứng cỏi và trong trẻo.",
        "noteEn": "Broken, dry rubbing strokes divide the rock into crisp angular facets with restrained shading."
      },
      {
        "xPct": 24,
        "yPct": 18,
        "titleVi": "Đề khoản mảnh gầy của Quyện Hạc",
        "titleEn": "Slender Inscription of Weary Crane",
        "noteVi": "Chữ viết gầy cứng, nghiêng nhẹ đầy cá tính, đồng điệu với nhịp nét gãy gọn của cành tùng.",
        "noteEn": "Lean, angular calligraphy mirrors the crisp, staccato cadence of the dry-brush pine boughs."
      }
    ]
  },
  {
    "id": "qh-150-van-son-hong-bien-ly-kha-nhiem",
    "indexNum": 150,
    "titleVi": "Vạn Sơn Hồng Biến",
    "titleEn": "Ten Thousand Crimson Hills",
    "titleZh": "万山红遍",
    "artistZh": "李可染",
    "artistPinyin": "Lǐ Kěrǎn",
    "artistVi": "Lý Khả Nhiễm",
    "dynasty": "Cận hiện đại (Thế kỷ XX)",
    "yearApprox": "1964",
    "medium": "paper",
    "inkTechnique": "Tích mặc trọng sắc chu sa trên giấy tuyên; kết hợp kỹ thuật chồng nhiều lớp mực đậm (tích mặc) với chu sa cổ lấy từ kho Cố Cung và hiệu ứng ánh sáng ngược (nghịch quang) từ hội họa phương Tây.",
    "dimensionsCm": "135.5 x 85.0 (bản Bảo tàng Họa viện Bắc Kinh 1964; bản đấu giá 1964 là 131 x 84)",
    "museumHolding": "Họa viện Bắc Kinh (bộ 7 phiên bản 1962-1964)",
    "tombstone": {
      "vi": "Lý Khả Nhiễm (1907-1989), Vạn Sơn Hồng Biến, trục đứng tích mặc trọng sắc chu sa trên giấy tuyên, năm 1964, Họa viện Bắc Kinh.",
      "en": "Li Keran (1907-1989), Ten Thousand Crimson Hills, hanging scroll, accumulated ink and cinnabar on xuan paper, 1964, Beijing Fine Art Academy."
    },
    "brushworkAnatomy": {
      "vi": "Lấy cảm hứng từ câu thơ Vạn sơn hồng biến, tầng lâm tận nhiễm trong bài từ Thấm Viên Xuân Trường Sa, Lý Khả Nhiễm thực hiện bảy phiên bản từ năm 1962 đến năm 1964, trong đó loạt tác phẩm năm 1964 đạt đỉnh cao về quy mô và sắc độ. Ông áp dụng bố cục đỉnh thiên lập địa kiểu sơn thủy Bắc Tống, đẩy khối núi dựng kín gần trọn mặt giấy nhưng chừa khe thác trắng chảy ngoằn ngoèo từ đỉnh xuống thung lũng làm mạch thở sáng rực. Kỹ thuật tích mặc đặc trưng của Lý Khả Nhiễm chồng hàng chục lớp mực ướt và mực khô lên nhau cho đến khi vách đá đạt độ đen trầm sâu thẳm, sau đó phủ đè lớp chu sa khoáng nguyên chất tạo sắc đỏ trầm hùng rực lửa. Hiệu ứng ánh sáng ngược học từ hội họa phương Tây khiến mái ngói trắng nhỏ bé dưới chân núi và dòng suối bạc bừng sáng nổi bật giữa nền đỏ đen hùng vĩ.",
      "en": "Inspired by the poetic line ten thousand hills dyed crimson, forest layers steeped in red, Li Keran painted seven versions between 1962 and 1964, culminating in his monumental 1964 hanging scrolls. Adopting the towering Northern Song full-frame mountain format, he fills nearly the entire sheet with sheer crags while carving a luminous white waterfall down the central gorge as a visual breathing channel. Through his signature accumulated-ink method, Li layers dozens of wet and dry ink washes until the cliffs achieve velvety charcoal depth, then overpaints pure mineral cinnabar to ignite the autumn canopy in glowing vermilion. Incorporating Western backlighting principles, he allows stark white cottage walls at the mountain base and silver cascade ribbons to gleam sharply against the dense red-and-black mass."
    },
    "sealsAndColophons": [
      {
        "textZh": "万山红遍，层林尽染。一九六四年秋九月写毛主席词意于北京西山",
        "pinyin": "Wànshān hóngbiàn, cénglín jìnrǎn. Yījiǔliùsì nián qiū jiǔyuè xiě Máo zhǔxí cíyì yú Běijīng Xīshān",
        "ownerVi": "Lý Khả Nhiễm (đề khoản tháng 9 năm 1964 tại Tây Sơn, Bắc Kinh)",
        "noteEn": "Autograph inscription dated autumn 1964 at Beijing's Western Hills citing the poetic theme."
      },
      {
        "textZh": "可染 / 河山如画 / 师牛堂",
        "pinyin": "Kěrǎn / Héshān rúhuà / Shīniútáng",
        "ownerVi": "Lý Khả Nhiễm (danh ấn, nhàn chương Hà Sơn Như Họa và trai hiệu Sư Ngưu Đường)",
        "noteEn": "Artist name seal paired with his famous leisure seal Rivers and Mountains Like a Painting and studio seal Shiniutang."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 28,
        "titleVi": "Đỉnh núi tích mặc phủ chu sa",
        "titleEn": "Accumulated-Ink and Cinnabar Peaks",
        "noteVi": "Hàng chục lớp mực trầm làm nền sâu cho lớp chu sa khoáng bừng sáng mà vẫn giữ độ dày nặng.",
        "noteEn": "Layered charcoal ink underpins pure mineral cinnabar, creating luminous red foliage with monumental weight."
      },
      {
        "xPct": 46,
        "yPct": 58,
        "titleVi": "Khe thác lưu bạch cắt dọc vách đá",
        "titleEn": "White Waterfall Cutting the Gorge",
        "noteVi": "Dải giấy trắng bỏ trống kéo dài từ đỉnh núi tạo luồng sáng xuyên suốt khối tích mặc dày đặc.",
        "noteEn": "Unpainted white paper snakes down the dark ravine, injecting stark luminosity and vertical rhythm."
      },
      {
        "xPct": 34,
        "yPct": 82,
        "titleVi": "Cụm mái nhà trắng dưới chân núi",
        "titleEn": "Whitewashed Village Cottages",
        "noteVi": "Vài chấm tường trắng và mái đen nhỏ xíu tạo tỷ lệ đối sánh làm dãy núi phía trên thêm sừng sững.",
        "noteEn": "Tiny white walls and dark roofs establish human scale, amplifying the towering grandeur of the cliffs above."
      }
    ]
  },
  {
    "id": "qh-151-giang-son-nhu-thu-da-kieu-pho-bao-thach-quan-son-nguyet",
    "indexNum": 151,
    "titleVi": "Giang Sơn Như Thử Đa Kiều - Nghiên cứu Phác thảo",
    "titleEn": "This Land So Rich in Beauty - Preparatory Study",
    "titleZh": "江山如此多娇（画稿）",
    "artistZh": "傅抱石、关山月",
    "artistPinyin": "Fù Bàoshí, Guān Shānyuè",
    "artistVi": "Phó Bảo Thạch & Quan Sơn Nguyệt",
    "dynasty": "Cận hiện đại (Thế kỷ XX)",
    "yearApprox": "1959",
    "medium": "paper",
    "inkTechnique": "Thủy mặc trọng sắc trên giấy tuyên; kết hợp Bảo Thạch thuân (tán phong phóng khoáng của Phó Bảo Thạch) với kỹ thuật tả tùng, tuyết sơn và màu trong sáng của Lĩnh Nam Phái (Quan Sơn Nguyệt).",
    "dimensionsCm": "90.0 x 145.0 (phác thảo nghiên cứu; tác phẩm hoàn thiện tại Đại lễ đường Nhân dân là 550 x 900)",
    "museumHolding": "Bảo tàng Nam Kinh và Bảo tàng Mỹ thuật Trung Quốc",
    "tombstone": {
      "vi": "Phó Bảo Thạch (1904-1965) & Quan Sơn Nguyệt (1912-2000), Giang Sơn Như Thử Đa Kiều - Nghiên cứu Phác thảo, giấy tuyên thiết sắc, năm 1959, Bảo tàng Nam Kinh.",
      "en": "Fu Baoshi (1904-1965) and Guan Shanyue (1912-2000), This Land So Rich in Beauty - Preparatory Study, ink and color on xuan paper, 1959, Nanjing Museum."
    },
    "brushworkAnatomy": {
      "vi": "Để thực hiện bức quốc họa khổng lồ cao 5,5 mét rộng 9 mét treo tại Đại lễ đường Nhân dân Bắc Kinh dịp kỷ niệm mười năm quốc khánh năm 1959, Phó Bảo Thạch và Quan Sơn Nguyệt đã vẽ nhiều bản phác thảo nghiên cứu nhằm giải bài toán bố cục chưa từng có tiền lệ. Bản nghiên cứu phác thảo nén gọn toàn bộ địa lý bốn mùa Trung Hoa vào một khung hình duy nhất: tiền cảnh bên phải là cây thông xanh cổ thụ và dãy núi Giang Nam trù phú do Quan Sơn Nguyệt đảm nhiệm bằng bút pháp Lĩnh Nam tinh tế; trung cảnh là thác nước và Trường Thành uốn lượn kết nối với dãy núi tuyết trắng phía tây bắc do Phó Bảo Thạch quét bằng kỹ thuật Bảo Thạch thuân tán phong cuồn cuộn. Vầng thái dương đỏ thắm nhô lên giữa biển mây ở góc trên bên phải quy tụ toàn bộ nhịp điệu sáng tối, mở ra mô hình sơn thủy đại sảnh hiện đại tách khỏi quy chuẩn thưởng ngoạn thư phòng truyền thống.",
      "en": "Commissioned in 1959 for the Great Hall of the People in Beijing, Fu Baoshi and Guan Shanyue produced rigorous preparatory studies to solve the unprecedented challenge of translating scroll painting into a 5.5-by-9-meter architectural centerpiece. This compositional study compresses China's seasonal and geographic diversity into one panoramic frame: lush southern pines and verdant foreground peaks painted by Guan Shanyue with Lingnan School clarity give way to roaring cataracts, the winding Great Wall, and snow-covered northern ranges swept in by Fu Baoshi's tempestuous split-tip Baoshi texture strokes. A glowing vermilion sun rises through billowing clouds at upper right, unifying warm foreground greens with cool highland whites. The study reveals how two distinct regional masters calibrated brush scale, ink saturation, and spatial recession for monumental public viewing."
    },
    "sealsAndColophons": [
      {
        "textZh": "江山如此多娇（毛体题额构图定位）",
        "pinyin": "Jiāngshān rúcǐ duōjiāo",
        "ownerVi": "Đề tự định vị bố cục góc trên trái",
        "noteEn": "Title placement in the upper-left sky calibrating calligraphic weight against the rising red sun."
      },
      {
        "textZh": "抱石私印 / 关山月印",
        "pinyin": "Bàoshí sīyìn / Guān Shānyuè yìn",
        "ownerVi": "Phó Bảo Thạch và Quan Sơn Nguyệt (ấn hợp tác sáng tác)",
        "noteEn": "Joint artist seals verifying the collaborative authorship of the 1959 preparatory work."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 26,
        "yPct": 68,
        "titleVi": "Tùng xanh tiền cảnh của Quan Sơn Nguyệt",
        "titleEn": "Guan Shanyue's Foreground Pines",
        "noteVi": "Cành tùng chắc khỏe tả thực bằng nét sắc gọn và màu xanh trầm làm khung dẫn mắt vào thung lũng.",
        "noteEn": "Crisp, verdant pine boughs rendered in Lingnan brushwork anchor the foreground and frame the valley."
      },
      {
        "xPct": 54,
        "yPct": 46,
        "titleVi": "Thác nước và núi Bảo Thạch thuân",
        "titleEn": "Cataract and Baoshi Texture Cliffs",
        "noteVi": "Nét bút tòe ngòi quét chéo dồn dập tạo cảm giác hơi nước mù mịt và địa chất hùng vĩ.",
        "noteEn": "Split-tip sweeping strokes generate roaring cascades and rugged mountain geology across the midground."
      },
      {
        "xPct": 80,
        "yPct": 22,
        "titleVi": "Vầng thái dương đỏ và đỉnh tuyết bắc",
        "titleEn": "Rising Red Sun and Northern Snow Peaks",
        "noteVi": "Ánh đỏ cam loang nhẹ qua tầng mây trắng, gắn kết vùng núi tuyết lạnh phía xa với toàn khung hình.",
        "noteEn": "Warm vermilion sunbeams wash across distant snow peaks, unifying the entire panoramic horizon."
      }
    ]
  },
  {
    "id": "qh-152-ngu-cong-di-son-tu-bi-hong",
    "indexNum": 152,
    "titleVi": "Ngu Công Di Sơn",
    "titleEn": "The Foolish Old Man Removes the Mountains",
    "titleZh": "愚公移山",
    "artistZh": "徐悲鸿",
    "artistPinyin": "Xú Bēihóng",
    "artistVi": "Từ Bi Hồng",
    "dynasty": "Cận hiện đại (Thế kỷ XX)",
    "yearApprox": "1940",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thiết sắc kết hợp tạo hình giải phẫu phương Tây trên giấy tuyên khổ lớn; dựng hình bằng nét mực đậm chắc khỏe, vờn khối cơ bắp bằng sắc nâu giả thạch và mực xám có nguồn sáng rõ ràng.",
    "dimensionsCm": "144.0 x 421.0",
    "museumHolding": "Nhà Tưởng niệm Từ Bi Hồng (Bắc Kinh)",
    "tombstone": {
      "vi": "Từ Bi Hồng (1895-1953), Ngu Công Di Sơn, hoành bức thủy mặc thiết sắc trên giấy tuyên, năm 1940, Nhà Tưởng niệm Từ Bi Hồng, Bắc Kinh.",
      "en": "Xu Beihong (1895-1953), The Foolish Old Man Removes the Mountains, horizontal scroll, ink and color on xuan paper, 1940, Xu Beihong Memorial Museum, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Sáng tác năm 1940 tại Ấn Độ trong giai đoạn gian khổ nhất của cuộc kháng chiến chống Nhật, hoành bức dài hơn bốn mét Ngu Công Di Sơn lấy điển tích trong sách Liệt Tử để cổ vũ ý chí kiên trì vượt nghịch cảnh. Từ Bi Hồng trực tiếp đưa kiến thức giải phẫu học và ký họa hình thể châu Âu vào chất liệu giấy tuyên mực nho. Bên phải bức tranh, sáu tráng niên lực lưỡng để trần nửa thân trên vung cuốc đào núi với các khối cơ vai, cơ lưng và bắp tay được dựng chính xác qua nét viền mực đậm phối vờn bóng giả thạch ấm. Bên trái, cụ Ngu Công râu bạc dáng trầm tĩnh cùng phụ nữ, trẻ em gánh đá đối thoại nhịp nhàng với cụm lao động cơ bắp bên phải. Sự kết hợp giữa bố cục phù điêu cổ điển phương Tây và nét bút thư pháp rắn rỏi đánh dấu bước chuyển căn bản của nhân vật họa Trung Quốc thế kỷ hai mươi.",
      "en": "Painted in 1940 while visiting India during the bleakest phase of the Second Sino-Japanese War, this four-meter horizontal scroll draws on the Liezi parable to rally national perseverance. Xu Beihong directly integrates European anatomical modeling and life-drawing rigor into traditional Chinese ink on xuan paper. Across the right half, six muscular shirtless laborers swing heavy hoes in rhythmic unison, their shoulders, torsos, and taut limbs sculpted with decisive dark contours and warm ochre-ink shading that obeys a unified light source. On the left, the white-bearded patriarch stands calmly alongside women and children hauling rubble, balancing heroic physical strain with generational resolve. Merging Western frieze-like spatial solidity with calligraphic line tension, the mural-scaled scroll established a foundational template for modern Chinese realist figure painting."
    },
    "sealsAndColophons": [
      {
        "textZh": "廿九年七月，悲鸿写于喜马拉雅山麓大吉岭",
        "pinyin": "Niànjiǔ nián qīyuè, Bēihóng xiě yú Xǐmǎlāyǎ shānlù Dàjílǐng",
        "ownerVi": "Từ Bi Hồng (đề khoản tháng 7 năm Dân Quốc 29 tức 1940 tại Darjeeling dưới chân Himalaya)",
        "noteEn": "Autograph inscription dated July 1940 recording creation in Darjeeling at the foot of the Himalayas."
      },
      {
        "textZh": "东海王孙 / 悲鸿",
        "pinyin": "Dōnghǎi wángsūn / Bēihóng",
        "ownerVi": "Từ Bi Hồng (ấn hiệu Đông Hải Vương Tôn và danh ấn Bi Hồng)",
        "noteEn": "Artist seals Donghai Wangsun and Beihong anchoring the left margin colophon."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 68,
        "yPct": 52,
        "titleVi": "Nhóm tráng niên vung cuốc đào núi",
        "titleEn": "Muscular Laborers Swinging Hoes",
        "noteVi": "Khối cơ thể dựng chuẩn xác theo giải phẫu phương Tây, dùng nét mực đậm và bóng giả thạch tạo lực nâng mạnh.",
        "noteEn": "Anatomically modeled torsos and raised arms combine dark ink outlines with warm ochre shading for dramatic power."
      },
      {
        "xPct": 24,
        "yPct": 56,
        "titleVi": "Cụ Ngu Công râu bạc chỉ huy",
        "titleEn": "The Patriarch Directing the Work",
        "noteVi": "Áo dài truyền thống phác bằng nét mực phóng khoáng, tạo điểm tựa tinh thần điềm tĩnh đối lập nhóm lực điền.",
        "noteEn": "Flowing ink robes define the calm elder, providing narrative balance against the strenuous excavation on the right."
      },
      {
        "xPct": 44,
        "yPct": 78,
        "titleVi": "Trẻ nhỏ và phụ nữ gánh đá",
        "titleEn": "Women and Children Carrying Rubble",
        "noteVi": "Nhân vật phụ đặt thấp nối liền hai cụm chính, nhấn mạnh thông điệp tiếp nối qua nhiều thế hệ.",
        "noteEn": "Lower-register figures bridge the two main groups, illustrating the parable's theme of multi-generational persistence."
      }
    ]
  },
  {
    "id": "qh-153-tom-cua-sau-to-lien-hoan-te-bach-thach",
    "indexNum": 153,
    "titleVi": "Tôm Cua Sáu Tờ Liên Hoàn",
    "titleEn": "Six-Leaf Linked Series of Shrimps and Crabs",
    "titleZh": "墨虾螃蟹六帧连环图",
    "artistZh": "齐白石",
    "artistPinyin": "Qí Báishí",
    "artistVi": "Tề Bạch Thạch",
    "dynasty": "Cận hiện đại (Thế kỷ XX)",
    "yearApprox": "Khoảng 1945-1952 (vãn niên tuổi 85-92)",
    "medium": "paper",
    "inkTechnique": "Thủy mặc thuần túy trên giấy tuyên sinh; kiểm soát tuyệt đối năm sắc độ mực (tiêu, nùng, trọng, đạm, thanh) và kỹ thuật thấm loang tự nhiên tạo vỏ tôm trong suốt và mai cua cứng cáp.",
    "dimensionsCm": "102.0 x 34.0 (mỗi bức trong bộ 6 tờ liên hoàn)",
    "museumHolding": "Họa viện Bắc Kinh",
    "tombstone": {
      "vi": "Tề Bạch Thạch (1864-1957), Tôm Cua Sáu Tờ Liên Hoàn, bộ 6 bức thủy mặc trên giấy tuyên, giai đoạn vãn niên, Họa viện Bắc Kinh.",
      "en": "Qi Baishi (1864-1957), Six-Leaf Linked Series of Shrimps and Crabs, set of six scrolls, ink on raw xuan paper, late period, Beijing Fine Art Academy."
    },
    "brushworkAnatomy": {
      "vi": "Tề Bạch Thạch dành hơn sáu mươi năm quan sát tôm cua sống trong chậu nước tại thư phòng để đạt tới cảnh giới Diệu Tại Tự Dữ Bất Tự Chi Gian. Trong bộ sáu tờ liên hoàn này, mặt giấy tuyên trắng hoàn toàn không vẽ một vệt sóng nào nhưng sự chuyển động của đàn tôm và bước bò ngang của cua vẫn gợi rõ độ trong suốt của làn nước. Mỗi con tôm được tạo hình bằng vài nét bút đẫm nước kiểm soát sắc độ chuẩn xác: đầu tôm phết bằng ba vệt mực xám có độ loang mượt, châm một vệt mực đậm dọc lưng khi giấy còn ẩm để tạo cảm giác lớp vỏ trong thấu quang, tiếp đó kéo đôi càng mảnh gấp khúc và những sợi râu dài uyển chuyển có lực đàn hồi. Ở các tờ vẽ cua, ông dùng nét bút rộng ngang chứa mực đậm đặt dứt khoát tạo mai cua cứng cỏi, đối lập với đôi chân cua sắc nhọn và sinh động, kết nối sáu khung tranh thành một mạch sống tự nhiên tinh giản tối đa.",
      "en": "Qi Baishi spent over six decades studying live shrimps and crabs in a studio basin to attain his famous ideal of likeness lying between resemblance and non-resemblance. Across this six-scroll linked sequence, not a single ripple line is drawn, yet the crisp buoyancy of swimming shrimps and sideways scuttling of crabs conjure crystal-clear water purely through unpainted paper. Each shrimp relies on calibrated moisture control on absorbent xuan paper: translucent gray strokes form the carapace, a touch of dark ink bleeds softly along the head ridge to suggest internal translucency, and springy, hair-thin antennae arc outward with elastic vitality. On the companion crab leaves, blunt horizontal ink slabs capture the hard shell, contrasting with jagged, nimble legs. Together, the six scrolls demonstrate total mastery over ink tonalities and minimal spatial choreography."
    },
    "sealsAndColophons": [
      {
        "textZh": "白石老人九十岁作",
        "pinyin": "Báishí lǎorén jiǔshí suì zuò",
        "ownerVi": "Tề Bạch Thạch (đề khoản hiệu Bạch Thạch Lão Nhân tuổi chín mươi)",
        "noteEn": "Autograph signature inscribed by Old Man Baishi in his nineties with bold, blunt brushwork."
      },
      {
        "textZh": "齐大 / 木人 / 借山翁",
        "pinyin": "Qí Dà / Mùrén / Jièshān wēng",
        "ownerVi": "Tề Bạch Thạch (ấn tự khắc đao pháp đơn đao trực nhập)",
        "noteEn": "Self-carved seals cut with Qi's forceful single-stroke knife method, including Carpenter and Old Man of Borrowed Mountain."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 44,
        "yPct": 38,
        "titleVi": "Đầu tôm thấm mực trong thấu quang",
        "titleEn": "Translucent Wet-Ink Shrimp Carapace",
        "noteVi": "Chấm mực đậm trên nền mực xám còn ướt tạo độ loang tự nhiên gợi lớp vỏ mỏng trong suốt.",
        "noteEn": "Dark ink touched into wet gray wash bleeds softly to mimic the transparent shell of a live shrimp."
      },
      {
        "xPct": 62,
        "yPct": 62,
        "titleVi": "Sợi râu tôm mảnh có lực đàn hồi",
        "titleEn": "Elastic Sweeping Antennae",
        "noteVi": "Đường râu kéo nhanh bằng mũi bút sắc, uốn cong uyển chuyển gợi lực cản của dòng nước vô hình.",
        "noteEn": "Swift, needle-fine strokes curve across the white void, conveying the gentle resistance of unseen water."
      },
      {
        "xPct": 30,
        "yPct": 72,
        "titleVi": "Mai cua nét bút ngang dứt khoát",
        "titleEn": "Blunt Horizontal Crab Shell",
        "noteVi": "Hai nhát bút ngang dày mực dựng khối mai cứng cáp, đối lập với bộ càng và chân cua gãy góc linh hoạt.",
        "noteEn": "Two broad, dark brush dabs establish the rigid carapace, offset by agile, angular jointed legs."
      }
    ]
  },
  {
    "id": "qh-154-trang-giang-van-ly-do-truong-dai-thien",
    "indexNum": 154,
    "titleVi": "Tràng Giang Vạn Lý Đồ",
    "titleEn": "Ten Thousand Miles of the Yangtze River",
    "titleZh": "长江万里图",
    "artistZh": "张大千",
    "artistPinyin": "Zhāng Dàqiān",
    "artistVi": "Trương Đại Thiên",
    "dynasty": "Cận hiện đại (Thế kỷ XX)",
    "yearApprox": "1968",
    "medium": "silk",
    "inkTechnique": "Bát mặc bát thái (đổ mực đổ màu khoáng thạch thanh, thạch lục) kết hợp công bút thanh lục sơn thủy truyền thống trên trường quyển lụa dài gần 20 mét.",
    "dimensionsCm": "53.2 x 1979.5",
    "museumHolding": "Bảo tàng Lịch sử Đài Bắc",
    "tombstone": {
      "vi": "Trương Đại Thiên (1899-1983), Tràng Giang Vạn Lý Đồ, trường quyển bát mặc bát thái trên lụa, năm 1968, Bảo tàng Lịch sử Đài Bắc.",
      "en": "Zhang Daqian (1899-1983), Ten Thousand Miles of the Yangtze River, handscroll, splashed ink and mineral color on silk, 1968, National Museum of History, Taipei."
    },
    "brushworkAnatomy": {
      "vi": "Hoàn thành năm 1968 tại Brazil nhân dịp mừng thọ bảy mươi tuổi của bạn thân Trương Quần, trường quyển bằng lụa dài gần hai mươi mét này tổng kết trọn vẹn đời nghệ thuật của Trương Đại Thiên từ cổ điển đến hiện đại. Mở cuộn tranh từ phải sang trái, người xem đi qua vùng Đô Giang Yển, hẻm núi Tam Hiệp hiểm trở, núi Hoàng Sơn mù sương rồi mở rộng ra cửa biển Ngô Tùng mênh mông. Ở những đoạn đầu, ông phác họa làng mạc, cầu gỗ, thuyền buồm và sườn núi bằng nét bút thanh lục tinh tế kế thừa truyền thống Tống Nguyên. Càng về sau, Trương Đại Thiên giải phóng hoàn toàn kỹ thuật bát mặc bát thái: đổ trực tiếp mực đậm cùng sắc xanh thạch thanh, thạch lục nguyên chất lên mặt lụa ẩm để màu tự chảy loang thành những khối mây núi bán trừu tượng rực rỡ, rồi mới điểm nhẹ vài mái nhà và cánh buồm làm điểm neo không gian.",
      "en": "Completed in 1968 in Brazil for his friend Zhang Qun's seventieth birthday, this nearly twenty-meter silk handscroll synthesizes Zhang Daqian's entire trajectory from classical connoisseurship to modernist innovation. Unrolling from right to left, the panorama traces the Yangtze from Dujiangyan and the precipitous Three Gorges past misty river towns to the wide estuary near Wusong. Early passages employ refined Song-Yuan linear draftsmanship to depict timber bridges, riverside hamlets, and terraced ridges. Progressively, Zhang unleashes his mature splashed-ink and splashed-color technique, pouring pools of dense black ink, azurite blue, and malachite green directly onto dampened silk. As mineral pigments flow into semi-abstract atmospheric mountain masses, tiny crisply brushed sailboats and roofs reassert human scale, bridging millennium-old blue-green landscape traditions with twentieth-century abstract expression."
    },
    "sealsAndColophons": [
      {
        "textZh": "戊申秋日大千居士张爰写于八德园",
        "pinyin": "Wùshēn qiūrì Dàqiān jūshì Zhāng Yuán xiě yú Bādéyuán",
        "ownerVi": "Trương Đại Thiên (đề khoản mùa thu năm Mậu Thân 1968 tại Bát Đức Viên, Brazil)",
        "noteEn": "Autograph colophon dated autumn 1968 at his Brazilian estate Badeyuan, signed Layman Daqian Zhang Yuan."
      },
      {
        "textZh": "张爰之印 / 大千居士 / 己亥己巳戊寅辛酉",
        "pinyin": "Zhāng Yuán zhī yìn / Dàqiān jūshì / Jǐhài Jǐsì Wùyín Xīnyǒu",
        "ownerVi": "Trương Đại Thiên (bộ ấn danh tự và ấn Bát Tự năm sinh)",
        "noteEn": "Signature seals paired with Zhang's personal Eight-Character birth-date seal impressed on the silk scroll."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 22,
        "yPct": 50,
        "titleVi": "Mảng bát thái thạch thanh thạch lục",
        "titleEn": "Splashed Azurite and Malachite Masses",
        "noteVi": "Sắc xanh khoáng đổ trực tiếp lên nền mực ẩm tạo dãy núi bán trừu tượng lấp lánh ánh sáng.",
        "noteEn": "Poured azurite and malachite pigments merge over damp ink to form luminous semi-abstract cliffs."
      },
      {
        "xPct": 54,
        "yPct": 62,
        "titleVi": "Hẻm núi Tam Hiệp và thuyền buồm nhỏ",
        "titleEn": "Three Gorges Cliffs and Tiny Sailboats",
        "noteVi": "Những con thuyền tỉa nét mảnh nổi bật giữa dòng nước trắng giúp định vị quy mô địa lý hùng tráng.",
        "noteEn": "Delicately inked riverboats glide through narrow gorges, anchoring the monumental scale of the cliffs."
      },
      {
        "xPct": 82,
        "yPct": 44,
        "titleVi": "Cửa sông mở rộng trong sương mù",
        "titleEn": "Misty Estuary Horizon",
        "noteVi": "Lụa để trống rộng rãi kết hợp lớp mực loãng nhẹ khép lại hành trình vạn dặm bằng nhịp điệu lắng đọng.",
        "noteEn": "Expansive bare silk and soft diluted washes bring the twenty-meter river journey to a serene open close."
      }
    ]
  },
  {
    "id": "qh-155-don-hoang-hang-257-ty-ba-ban-sinh-do",
    "indexNum": 155,
    "titleVi": "Đôn Hoàng Hang 257 Tỳ Ba Bản Sinh Đồ",
    "titleEn": "Dunhuang Mogao Cave 257 Jataka Narrative Mural",
    "titleZh": "敦煌莫高窟第257窟本生故事壁画（鹿王本生等）",
    "artistZh": "北魏敦煌画工",
    "artistPinyin": "Běiwèi Dūnhuáng huàgōng",
    "artistVi": "Họa công Đôn Hoàng thời Bắc Ngụy",
    "dynasty": "Bắc Ngụy",
    "yearApprox": "Khoảng 439-534 (thế kỷ V - đầu thế kỷ VI)",
    "medium": "paper",
    "inkTechnique": "Bích họa sắc tố khoáng trên nền vữa đất sét trộn rơm phủ lớp phấn trắng (dữ liệu nền chuẩn hóa paper); kết hợp nét thiết tuyến miêu chắc khỏe với kỹ thuật vờn sáng tối Tây Vực (ao đột pháp) trên nền đỏ thổ chu.",
    "dimensionsCm": "96.0 x 385.0 (dải bích họa bản sinh tiêu biểu trên vách tây hang 257)",
    "museumHolding": "Hang đá Mạc Cao Đôn Hoàng (Viện Nghiên cứu Đôn Hoàng, Cam Túc)",
    "tombstone": {
      "vi": "Họa công Đôn Hoàng thời Bắc Ngụy, Đôn Hoàng Hang 257 Tỳ Ba Bản Sinh Đồ (dải bích họa Bản Sinh tiêu biểu gồm Lộc Vương Bản Sinh trên vách tây), bích họa khoáng vật trên vữa đất, thế kỷ V-VI, Hang Mạc Cao, Cam Túc.",
      "en": "Northern Wei Dunhuang muralists, Dunhuang Mogao Cave 257 Jataka Narrative Mural (west-wall narrative frieze including the Nine-Colored Deer Jataka), mineral pigments on mud-plaster wall, 5th-6th century, Mogao Caves, Gansu."
    },
    "brushworkAnatomy": {
      "vi": "Hang 257 là một trong những hang đá tiêu biểu nhất thời Bắc Ngụy tại Mạc Cao Đôn Hoàng, nổi danh với hệ thống bích họa truyện Bản Sinh kể lại các tiền kiếp xả thân cứu độ của Đức Phật. Toàn bộ cốt truyện được triển khai trên một dải băng ngang dài theo cấu trúc tự sự độc đáo: sự kiện khởi đầu từ hai đầu trái phải rồi hội tụ về cao trào ở chính giữa, ngăn cách các phân cảnh bằng những chóp núi tam giác cách điệu vẽ theo kiểu nhân đại ư sơn thời Lục Triều. Bút pháp thể hiện bước giao thoa đặc sắc giữa tuyến nét trung nguyên linh hoạt và kỹ thuật vờn sáng tối ao đột pháp truyền từ Tây Vực qua Con đường Tơ lụa. Trên nền đỏ thổ chu ấm áp rải đầy cánh hoa rơi, hình tượng linh lộc chín màu, đoàn xa giá hoàng gia và các nhân vật bản sinh hiện lên sống động với màu xanh thạch thanh, lục khổng tước và trắng hồ phấn bền bỉ qua mười lăm thế kỷ.",
      "en": "Cave 257 stands among the premier Northern Wei sanctuaries at the Mogao Caves in Dunhuang, celebrated for its continuous horizontal Jataka murals recounting compassionate past lives of the Buddha. The narrative unfolds along a distinctive dual-entry frieze: episodes begin simultaneously at both ends and converge toward the climactic encounter at center, separated by stylized triangular peaks where figures tower larger than hills in Six Dynasties fashion. Executed in mineral pigments over straw-tempered clay plaster, the brushwork fuses supple Central Plains ink outlines with Western Regions chiaroscuro shading imported along the Silk Road. Against a warm iron-oxide red ground strewn with drifting floral motifs, the luminous Nine-Colored Deer, royal chariots, and narrative figures retain vivid azurite, malachite, and white highlights after fifteen centuries."
    },
    "sealsAndColophons": [
      {
        "textZh": "榜题墨书残迹（北魏写经体）",
        "pinyin": "Bǎngtí mòshū cánjì (Běiwèi xiějīngtǐ)",
        "ownerVi": "Họa công và thư lại thời Bắc Ngụy (khung bảng đề giải thích tình tiết truyện Bản Sinh)",
        "noteEn": "Rectangular cartouches originally inscribed in Northern Wei sutra-script ink identifying each narrative episode."
      },
      {
        "textZh": "莫高窟第257窟西壁中层本生故事画",
        "pinyin": "Mògāokū dì èrbǎi wǔshíqī kū xībì zhōngcéng běnshēng gùshìhuà",
        "ownerVi": "Hồ sơ phân loại di sản của Viện Nghiên cứu Đôn Hoàng",
        "noteEn": "Dunhuang Academy archival designation locating the mural along the middle register of Cave 257's west wall."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 52,
        "titleVi": "Cảnh cao trào ở trục trung tâm",
        "titleEn": "Central Narrative Climax",
        "noteVi": "Hai tuyến thời gian từ trái và phải hội tụ tại điểm đối diện giữa linh lộc và đoàn xa giá hoàng gia.",
        "noteEn": "Dual narrative threads entering from both margins meet at center in the decisive encounter with the royal retinue."
      },
      {
        "xPct": 24,
        "yPct": 44,
        "titleVi": "Núi tam giác ngăn cảnh Lục Triều",
        "titleEn": "Six Dynasties Triangular Space-Cell Peaks",
        "noteVi": "Các dãy núi hình nêm phủ màu xanh lục và trắng phân tách không gian, thời gian trên cùng dải tường.",
        "noteEn": "Stylized wedge-shaped peaks in mineral green and white partition sequential time zones along one continuous band."
      },
      {
        "xPct": 76,
        "yPct": 58,
        "titleVi": "Kỹ thuật vờn sáng tối Tây Vực",
        "titleEn": "Silk Road Chiaroscuro Shading",
        "noteVi": "Khuôn mặt và thân thể nhân vật dùng lớp màu đậm quanh viền sáng ở giữa tạo độ nổi ba chiều cổ điển.",
        "noteEn": "Darker perimeter shading around bright facial highlights reflects Central Asian modeling fused with Chinese line."
      }
    ]
  },
  {
    "id": "qh-156-don-hoang-hang-220-duoc-su-kinh-bien",
    "indexNum": 156,
    "titleVi": "Đôn Hoàng Hang 220 Dược Sư Kinh Biến",
    "titleEn": "Dunhuang Mogao Cave 220 Medicine Buddha Sutra Illustration",
    "titleZh": "敦煌莫高窟第220窟药师经变",
    "artistZh": "初唐敦煌画工（翟氏家窟）",
    "artistPinyin": "Chūtáng Dūnhuáng huàgōng (Zhái shì jiākū)",
    "artistVi": "Họa công Đôn Hoàng thời Sơ Đường",
    "dynasty": "Đường (Sơ Đường)",
    "yearApprox": "642 (Trinh Quán năm thứ 16)",
    "medium": "paper",
    "inkTechnique": "Bích họa công bút trọng sắc khoáng vật trên nền vữa đất trộn rơm (dữ liệu nền chuẩn hóa paper); dùng nét lan diệp miêu và thiết tuyến miêu siêu mịn kết hợp thếp vàng, thạch thanh, thạch lục, chu sa rực rỡ.",
    "dimensionsCm": "370.0 x 518.0 (vách bắc hang 220)",
    "museumHolding": "Hang đá Mạc Cao Đôn Hoàng (Viện Nghiên cứu Đôn Hoàng, Cam Túc)",
    "tombstone": {
      "vi": "Họa công Sơ Đường, Đôn Hoàng Hang 220 Dược Sư Kinh Biến, bích họa khoáng vật trên vữa đất, năm 642 (Trinh Quán thứ 16), Hang Mạc Cao, Cam Túc.",
      "en": "Early Tang muralists, Dunhuang Mogao Cave 220 Medicine Buddha Sutra Illustration, mineral pigments and gold leaf on mud plaster, dated 642 CE, Mogao Caves, Gansu."
    },
    "brushworkAnatomy": {
      "vi": "Được phát hiện năm 1943 sau khi bóc lớp bích họa thời Tống đắp chồng bên ngoài, bức Dược Sư Kinh Biến trên vách bắc Hang 220 có ghi rõ niên đại năm Trinh Quán thứ mười sáu (642), đánh dấu thời khắc bùng nổ của mỹ thuật Đường đại. Trên diện tích gần hai mươi mét vuông, bảy vị Dược Sư Lưu Ly Quang Như Lai đứng uy nghi song song trên đài sen dưới bảy lọng báu, mỗi tôn tượng có thủ ấn, y phục và đài hoa khác biệt tinh tế. Phía trước Phật đài là công trình Đăng Lâu và cây đèn rực sáng với hai mươi tám nhạc công tấu đủ nhạc cụ Trung Nguyên lẫn Tây Vực như tỳ bà, không hầu, tiêu, trống lưng. Nổi bật ở trung tâm sàn diễn là hai nhóm vũ công đang xoay tròn cuồng nhiệt trong điệu múa Hồ Toàn Vũ, dải lụa tung bay bằng nét bút uốn lượn như mây cuốn, phô bày không khí thịnh thế và kỹ thuật tạo hình chuẩn mực bậc nhất thời Đường.",
      "en": "Uncovered in 1943 beneath an overpainted Song-era wall layer, the north-wall Medicine Buddha Sutra Illustration in Cave 220 carries an exact date of 642 CE, standing as a benchmark of early Tang monumental art. Across nearly twenty square meters, seven Medicine Buddhas stand side by side on lotus pedestals beneath jeweled canopies, each differentiated by hand gestures, drapery patterns, and floral thrones. Before them rises a grand lantern tower flanked by twenty-eight musicians playing Central Plains and Silk Road instruments including pipa, konghou harp, flutes, and waist drums. At the energetic core of the terrace, paired dancers whirl dynamically in the Sogdian Hu Xuan dance, their silk ribbons whipping through space in taut, flowing calligraphic lines. Mineral azurite, malachite, cinnabar, and gold leaf preserve the radiant splendor of cosmopolitan Tang court culture."
    },
    "sealsAndColophons": [
      {
        "textZh": "大唐贞观十六年岁次壬寅翟家窟题记",
        "pinyin": "Dà Táng Zhēnguān shíliù nián suìcì rényín Zhái jiākū tíjì",
        "ownerVi": "Gia tộc họ Trạch tại Đôn Hoàng (minh văn xác định chính xác niên đại năm 642)",
        "noteEn": "Original donor inscription dating the Zhai family cave precisely to the sixteenth year of Zhenguan (642 CE)."
      },
      {
        "textZh": "药师琉璃光如来本愿功德经变相榜题",
        "pinyin": "Yàoshī Liúlíguāng Rúlái běnyuàn gōngdé jīng biànxiàng bǎngtí",
        "ownerVi": "Bảng đề kinh văn thời Sơ Đường",
        "noteEn": "Calligraphic cartouches citing passages from the Medicine Buddha Sutra to identify the seven Buddhas and twelve vows."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 34,
        "titleVi": "Bảy vị Dược Sư Lưu Ly Quang Phật",
        "titleEn": "Seven Standing Medicine Buddhas",
        "noteVi": "Bảy tôn tượng dàn ngang cân đối trên đài sen, từng lọng báu và họa tiết áo cà sa đều khác biệt tinh xảo.",
        "noteEn": "Seven Buddhas stand in stately alignment, each distinguished by unique canopies, mudras, and robe ornaments."
      },
      {
        "xPct": 50,
        "yPct": 76,
        "titleVi": "Vũ công múa Hồ Toàn Vũ và Đăng Lâu",
        "titleEn": "Whirling Hu Xuan Dancers and Lamp Tower",
        "noteVi": "Dải lụa bay xoáy quanh tháp đèn rực rỡ, kết nối hai dàn nhạc công đối xứng hai bên sân đài.",
        "noteEn": "Billowing ribbons frame spinning dancers beside a glowing lantern tower flanked by twin court orchestras."
      },
      {
        "xPct": 20,
        "yPct": 72,
        "titleVi": "Dàn nhạc công tỳ bà và không hầu",
        "titleEn": "Orchestra with Pipa and Harp",
        "noteVi": "Nét mực siêu mịn khắc họa chuẩn xác từng nhạc cụ Tây Vực và tư thế hòa tấu sống động thời Trinh Quán.",
        "noteEn": "Crisp linear brushwork records Tang musical instruments and expressive seated postures with documentary precision."
      }
    ]
  },
  {
    "id": "qh-157-cung-vinh-lac-dien-tam-thanh-bich-hoa-trieu-nguyen",
    "indexNum": 157,
    "titleVi": "Cung Vĩnh Lạc Điện Tam Thanh Bích họa Triều Nguyên",
    "titleEn": "Yongle Palace Hall of Three Pure Ones - Homage to the Highest Power Mural",
    "titleZh": "永乐宫三清殿《朝元图》壁画",
    "artistZh": "马君祥等元代民间画师",
    "artistPinyin": "Mǎ Jūnxiáng děng Yuándài mínjiān huàshī",
    "artistVi": "Mã Quân Tường và đoàn họa sư thời Nguyên",
    "dynasty": "Nguyên",
    "yearApprox": "1325 (Thái Định năm thứ 2)",
    "medium": "paper",
    "inkTechnique": "Bích họa công bút trọng sắc trên nền vữa đất sét cát rơm (dữ liệu nền chuẩn hóa paper); kế thừa tinh hoa Ngô Đạo Tử với nét lan diệp miêu, thuần thái miêu dài hàng mét phối màu khoáng và kỹ thuật lập phấn thiếp kim.",
    "dimensionsCm": "426.8 x 9468.0 (tổng diện tích 403.34 mét vuông bao quanh điện Tam Thanh)",
    "museumHolding": "Cung Vĩnh Lạc (Nhuế Thành, tỉnh Sơn Tây)",
    "tombstone": {
      "vi": "Mã Quân Tường và đoàn họa sư thời Nguyên, Bích họa Triều Nguyên Đồ tại Điện Tam Thanh Cung Vĩnh Lạc, bích họa khoáng vật và thiếp kim trên vữa đất, năm 1325, Nhuế Thành, Sơn Tây.",
      "en": "Ma Junxiang and Yuan workshop masters, Homage to the Highest Power (Chaoyuan Tu), Hall of the Three Pure Ones, Yongle Palace, mineral pigments and gold leaf on mud plaster, 1325, Ruicheng, Shanxi."
    },
    "brushworkAnatomy": {
      "vi": "Bao phủ trọn vẹn bốn bức tường cao hơn bốn mét dài gần chín mươi lăm mét bên trong điện Tam Thanh (Vô Cực Điện) của Cung Vĩnh Lạc, Triều Nguyên Đồ là đỉnh cao của nghệ thuật bích họa Đạo giáo Trung Hoa. Đoàn họa sư do Mã Quân Tường dẫn dắt đã dàn dựng hai trăm tám mươi sáu vị thần tiên cao từ hai đến ba mét tiến hành nghi lễ triều bái Nguyên Thủy Thiên Tôn, xoay quanh tám vị chủ tôn gồm Ngọc Hoàng, Tây Vương Mẫu, Đông Vương Công và Nam Bắc Đẩu Tinh Quân. Nét bút dài liền mạch kéo suốt hai mét không đứt đoạn, vận dụng thuần thục lan diệp miêu và thiết tuyến miêu để tạo nếp áo bay bổng theo khí lực Ngô Đới Đương Phong. Hệ màu trọng sắc phối hợp đỏ chu sa, lục khổng tước, lam thạch thanh cùng kỹ thuật đắp nổi lập phấn thiếp kim trên mũ miện và giáp trụ tạo hiệu ứng lộng lẫy uy nghiêm mà vẫn giữ cấu trúc nhân vật chặt chẽ, mạch lạc.",
      "en": "Spanning 94.68 meters in length and over four meters in height inside the Hall of the Three Pure Ones at Yongle Palace, Homage to the Highest Power marks the zenith of Yuan Daoist mural art. Master Ma Junxiang and his workshop orchestrated 286 life-sized and colossal deities—some exceeding three meters tall—processing solemnly around eight principal sovereigns including the Jade Emperor and Queen Mother of the West. Unbroken calligraphic outlines stretch up to two meters in a single fluent pull, reviving Tang master Wu Daozi's wind-swept drapery rhythm through orchid-leaf and iron-wire brushwork. Rich mineral cinnabar, malachite, and azurite harmonize across overlapping ceremonial groups, while raised gesso-and-gold-leaf relief adorns crowns, armor plates, and ritual tablets. Subtle variations in glance, age, and stance transform an enormous pantheon into a living celestial court."
    },
    "sealsAndColophons": [
      {
        "textZh": "泰定二年岁次乙丑，洛阳马君祥男马七等画",
        "pinyin": "Tàidìng èr nián suìcì yǐchǒu, Luòyáng Mǎ Jūnxiáng nán Mǎ Qī děng huà",
        "ownerVi": "Minh văn đề ký của họa sư Mã Quân Tường và con trai Mã Thất năm 1325",
        "noteEn": "Wall inscription dated 1325 recording master painter Ma Junxiang of Luoyang and his son Ma Qi as lead artists."
      },
      {
        "textZh": "永乐宫三清殿东、西、北壁朝元图神祇位次记",
        "pinyin": "Yǒnglègōng Sānqīngdiàn dōng, xī, běibì Cháoyuántú shénqí wèicì jì",
        "ownerVi": "Hệ thống bố trí thần vị Đạo giáo Toàn Chân thời Nguyên",
        "noteEn": "Iconographic register documenting the Quanzhen Daoist celestial hierarchy across the east, west, and north walls."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 36,
        "titleVi": "Ngọc Hoàng và các vị Chủ Tôn",
        "titleEn": "Jade Emperor and Principal Deities",
        "noteVi": "Tám vị chủ tôn cao hơn ba mét ngồi uy nghi làm trục neo nhịp điệu cho toàn bộ đoàn rước hai trăm tám mươi sáu vị thần.",
        "noteEn": "Eight towering sovereign deities anchor the visual cadence of the 286-figure celestial procession."
      },
      {
        "xPct": 26,
        "yPct": 58,
        "titleVi": "Dải áo nét bút dài Ngô Đới Đương Phong",
        "titleEn": "Wind-Swept Calligraphic Drapery",
        "noteVi": "Đường viền y phục kéo liền mạch đầy nội lực, tạo cảm giác gió tiên thổi dạt suốt chiều dài bức tường.",
        "noteEn": "Unbroken two-meter ink lines sweep through silk robes, animating the procession with buoyant celestial breeze."
      },
      {
        "xPct": 76,
        "yPct": 48,
        "titleVi": "Mũ miện và giáp trụ đắp nổi thếp vàng",
        "titleEn": "Raised Gold-Leaf Crowns and Armor",
        "noteVi": "Kỹ thuật lập phấn thiếp kim tạo độ nổi thật dưới ánh sáng nghiêng, tăng vẻ huy hoàng cho hàng võ tướng hộ pháp.",
        "noteEn": "Gesso relief gilded with gold leaf catches raking hall light across martial guardians' armor and headdresses."
      }
    ]
  },
  {
    "id": "qh-158-phap-hai-tu-bac-kinh-minh-dai-bich-hoa",
    "indexNum": 158,
    "titleVi": "Pháp Hải Tự Bắc Kinh Minh đại Bích họa",
    "titleEn": "Ming Dynasty Murals of Fahai Temple, Beijing",
    "titleZh": "北京法海寺大雄宝殿明代壁画",
    "artistZh": "宛福清、王恕等明代宫廷画士",
    "artistPinyin": "Wǎn Fúqīng, Wáng Shù děng Míngdài gōngtíng huàshì",
    "artistVi": "Uyển Phúc Thanh, Vương Thứ và họa sĩ cung đình nhà Minh",
    "dynasty": "Minh (Chính Thống)",
    "yearApprox": "1439-1443 (Chính Thống năm thứ 4 đến thứ 8)",
    "medium": "paper",
    "inkTechnique": "Bích họa cung đình công bút trọng sắc khoáng vật trên nền vữa vôi cát sợi gai (dữ liệu nền chuẩn hóa paper); đỉnh cao kỹ thuật lập phấn thiếp kim (lịch phấn thiếp kim) và họa tơ lưới bán trong suốt trên sa mỏng.",
    "dimensionsCm": "236.7 mét vuông (10 bức lớn quanh Đại Hùng Bảo Điện)",
    "museumHolding": "Chùa Pháp Hải (Thạch Cảnh Sơn, Bắc Kinh)",
    "tombstone": {
      "vi": "Uyển Phúc Thanh, Vương Thứ và đoàn họa sĩ cung đình nhà Minh, Bích họa Đại Hùng Bảo Điện Chùa Pháp Hải, bích họa khoáng vật và lập phấn thiếp kim trên vữa tường, 1439-1443, Bắc Kinh.",
      "en": "Wan Fuqing, Wang Shu, and Ming imperial court painters, Murals of the Mahavira Hall at Fahai Temple, mineral pigments and raised gold leaf on lime-plaster wall, 1439-1443, Beijing."
    },
    "brushworkAnatomy": {
      "vi": "Được xây dựng theo sắc lệnh của thái giám Lý Đồng dưới triều Minh Anh Tông, bích họa trong Đại Hùng Bảo Điện chùa Pháp Hải do mười lăm họa sĩ cung đình đứng đầu là Uyển Phúc Thanh và Vương Thứ trực tiếp thực hiện, giữ nguyên chất lượng tinh mỹ bậc nhất của hội họa hoàng gia thế kỷ mười lăm. Toàn bộ mười mảng tường khắc họa Thủy Nguyệt Quan Âm, Văn Thù, Phổ Hiền và Đế Thích Phạm Thiên Lễ Phật Đồ với bảy mươi bảy nhân vật mang thần thái trang nghiêm sống động. Điểm đạt đến đỉnh tuyệt kỹ nằm ở phép lịch phấn thiếp kim đắp nổi từng đường gân mũ báu, chuỗi anh lạc và hoa văn áo gấm bằng bảy lớp vàng ròng sáng rực. Trên tấm khăn choàng mỏng của Thủy Nguyệt Quan Âm, họa sĩ dùng đầu bút nhỏ như sợi tóc vẽ hàng nghìn mắt lưới lục giác đều tăm tắp bằng màu trắng hồ phấn, tạo hiệu ứng voan lụa xuyên thấu chân thực đến mức khó tin trên mặt tường vữa.",
      "en": "Commissioned by court eunuch Li Tong during the Zhengtong reign and painted by fifteen imperial artisans led by Wan Fuqing and Wang Shu, the Fahai Temple murals preserve Ming court painting at its highest technical refinement. Ten wall panels totaling 236.7 square meters depict Water-Moon Guanyin, Manjusri, Samantabhadra, and the Procession of the Twenty Devas with seventy-seven figures of poised majesty. The murals represent the summit of raised gesso-and-gold-leaf craftsmanship, where seven layers of pure gold highlight crowns, necklaces, and brocade patterns in crisp three-dimensional relief. Across Water-Moon Guanyin's diaphanous shawl, painters drew thousands of microscopic hexagonal mesh stars in fine white pigment, achieving an astonishing illusion of gossamer silk over mineral-pigment robes."
    },
    "sealsAndColophons": [
      {
        "textZh": "正统八年法海禅寺碑记（记录画士宛福清、王恕等十五人名录）",
        "pinyin": "Zhèngtǒng bā nián Fǎhǎi Chánsì bēijì (jìlù huàshì Wǎn Fúqīng, Wáng Shù děng shíwǔ rén mínglù)",
        "ownerVi": "Văn bia chùa Pháp Hải năm Chính Thống thứ 8 (1443)",
        "noteEn": "1443 temple stele recording the exact names of fifteen imperial court painters led by Wan Fuqing and Wang Shu."
      },
      {
        "textZh": "大雄宝殿北壁水月观音与帝释梵天礼佛护法图",
        "pinyin": "Dàxióngbǎodiàn běibì Shuǐyuè Guānyīn yǔ Dìshì Fàntiān lǐfó hùfǎtú",
        "ownerVi": "Danh mục bảo vật quốc gia chùa Pháp Hải, Bắc Kinh",
        "noteEn": "Heritage designation covering Water-Moon Guanyin and the Twenty Devas murals on the Mahavira Hall walls."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 50,
        "yPct": 44,
        "titleVi": "Tấm voan xuyên thấu của Thủy Nguyệt Quan Âm",
        "titleEn": "Translucent Gauze Shawl of Water-Moon Guanyin",
        "noteVi": "Hàng nghìn ô lưới hoa sáu cánh vẽ bằng nét trắng siêu mảnh tạo cảm giác lụa mỏng nhìn thấu làn da.",
        "noteEn": "Thousands of hair-thin white hexagonal floral meshes create an astonishing translucent silk veil over the figure."
      },
      {
        "xPct": 28,
        "yPct": 38,
        "titleVi": "Mũ báu và chuỗi ngọc lập phấn thiếp kim",
        "titleEn": "Raised Gesso and Gold-Leaf Regalia",
        "noteVi": "Hoa văn đắp nổi thếp vàng thật phản chiếu ánh sáng dịu nhẹ trong điện tối, giữ nguyên độ sắc qua gần sáu trăm năm.",
        "noteEn": "Raised relief lines gilded in pure gold leaf shimmer softly in the dim hall after nearly six centuries."
      },
      {
        "xPct": 74,
        "yPct": 62,
        "titleVi": "Đoàn Nhị Thập Chư Thiên và áo gấm khoáng vật",
        "titleEn": "Twenty Devas in Mineral-Pigment Brocades",
        "noteVi": "Màu đỏ chu sa, xanh thạch thanh và lục khổng tước phối họa tiết rồng phượng sắc sảo theo chuẩn cung đình Minh.",
        "noteEn": "Cinnabar, azurite, and malachite brocades display dragon and floral medallions executed to imperial court standards."
      }
    ]
  },
  {
    "id": "qh-159-khai-hoang-mon-dan-ha-lam-phong-mien",
    "indexNum": 159,
    "titleVi": "Khải Hoàng Môn Đan Hà",
    "titleEn": "Crimson Sunset Cliffs of Danxia",
    "titleZh": "丹霞秋色（凯皇门丹霞）",
    "artistZh": "林风眠",
    "artistPinyin": "Lín Fēngmián",
    "artistVi": "Lâm Phong Miên",
    "dynasty": "Cận hiện đại (Thế kỷ XX)",
    "yearApprox": "Khoảng 1958-1965",
    "medium": "paper",
    "inkTechnique": "Thủy mặc phối màu bột thủy phấn (gouache) trên giấy tuyên khổ vuông đặc trưng; kết hợp hòa sắc ấn tượng phương Tây, ánh sáng rực rỡ với nhịp điệu nét mực phương Đông.",
    "dimensionsCm": "68.0 x 68.0 (khổ vuông kinh điển của Lâm Phong Miên)",
    "museumHolding": "Bảo tàng Nghệ thuật Trung Hoa Thượng Hải",
    "tombstone": {
      "vi": "Lâm Phong Miên (1900-1991), Khải Hoàng Môn Đan Hà, tranh thủy mặc màu bột trên giấy tuyên khổ vuông, khoảng 1958-1965, Bảo tàng Nghệ thuật Trung Hoa Thượng Hải.",
      "en": "Lin Fengmian (1900-1991), Crimson Sunset Cliffs of Danxia, ink and gouache on square xuan paper, circa 1958-1965, China Art Museum, Shanghai."
    },
    "brushworkAnatomy": {
      "vi": "Là người đặt nền móng cho trào lưu dung hợp mỹ thuật Trung Tây thế kỷ hai mươi, Lâm Phong Miên từ bỏ định dạng trục đứng hay trường quyển cổ truyền để sáng tạo khổ tranh vuông khoảng sáu mươi tám phân cân đối như khung cửa sổ hiện đại. Trong Khải Hoàng Môn Đan Hà, ông kết hợp trực tiếp mực nho đen thẫm với màu bột thủy phấn đục, tạo nên bề mặt sắc màu dày dặn và phát sáng như tranh sơn dầu nhưng vẫn giữ độ thấm thoáng của giấy tuyên. Dãy núi đá đỏ rực dưới ánh chiều tà được phết bằng những mảng cam chu sa, vàng nghệ và tím thẫm đan xen theo nguyên lý tương phản bổ túc của trường phái Dã thú và Ấn tượng Pháp. Phía trước là hàng cây đen mảnh vươn thẳng cùng mặt nước phản chiếu ánh hoàng hôn, rút gọn mọi chi tiết rườm rà thành nhịp điệu hình mảng tinh khiết đầy chất thơ và nỗi cô liêu hiện đại.",
      "en": "A pioneering architect of twentieth-century East-West artistic synthesis, Lin Fengmian abandoned traditional vertical hanging scrolls in favor of an intimate 68-by-68-centimeter square format functioning like a modern visual window. In Crimson Sunset Cliffs of Danxia, he blends dense Chinese ink with opaque gouache pigments on xuan paper, achieving luminous chromatic density comparable to oil painting while retaining absorbent paper texture. Flaming vermilion, cadmium orange, and deep violet planes construct the sunset cliffs using Fauvist and Impressionist color harmonies. Against this incandescent backdrop, slender black tree trunks and horizontal water reflections establish crisp calligraphic rhythm, distilling landscape into pure poetic geometry suffused with quiet modern melancholy."
    },
    "sealsAndColophons": [
      {
        "textZh": "林风眠",
        "pinyin": "Lín Fēngmián",
        "ownerVi": "Lâm Phong Miên (chữ ký ngắn gọn đặt ở góc dưới theo thói quen hội họa hiện đại)",
        "noteEn": "Minimalist lower-corner signature adopting modern easel-painting convention rather than lengthy classical colophons."
      },
      {
        "textZh": "林风眠印",
        "pinyin": "Lín Fēngmián yìn",
        "ownerVi": "Lâm Phong Miên (ấn son vuông nhỏ sắc nét)",
        "noteEn": "Compact square vermilion seal grounding the vibrant gouache-and-ink composition."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 52,
        "yPct": 34,
        "titleVi": "Mảng vách đá đỏ cam thủy phấn",
        "titleEn": "Luminous Gouache Crimson Cliffs",
        "noteVi": "Lớp màu bột đục quét chồng lên nền mực đen tạo hiệu ứng ánh hoàng hôn rực cháy giàu chiều sâu.",
        "noteEn": "Opaque vermilion and amber gouache layered over dark ink creates glowing sunset luminosity."
      },
      {
        "xPct": 28,
        "yPct": 56,
        "titleVi": "Hàng thân cây mực đậm cắt dọc",
        "titleEn": "Vertical Black-Ink Tree Trunks",
        "noteVi": "Những nét mực đen chắc khỏe vươn thẳng tạo khung nhịp điệu phương Đông giữa khối màu nóng rực.",
        "noteEn": "Crisp dark-ink trunks slice vertically across warm color fields, maintaining Eastern linear cadence."
      },
      {
        "xPct": 64,
        "yPct": 78,
        "titleVi": "Mặt nước phản chiếu hoàng hôn",
        "titleEn": "Sunset Water Reflections",
        "noteVi": "Các vệt bút nằm ngang pha trắng và vàng cam gợi ánh sáng lấp lánh trên dòng sông lúc chiều muộn.",
        "noteEn": "Horizontal strokes of pale ochre and white capture shimmering dusk reflections across the calm water."
      }
    ]
  },
  {
    "id": "qh-160-hoa-ha-van-minh-hoang-tan-hong",
    "indexNum": 160,
    "titleVi": "Hoa Hạ Văn Minh",
    "titleEn": "Civilization of Huaxia - Dense Accumulated-Ink Landscape",
    "titleZh": "华夏文明（黑密厚重山水）",
    "artistZh": "黄宾虹",
    "artistPinyin": "Huáng Bīnhóng",
    "artistVi": "Hoàng Tân Hồng",
    "dynasty": "Cận hiện đại (Thế kỷ XX)",
    "yearApprox": "Khoảng 1952-1954 (vãn niên giai đoạn Hắc Tân Hồng)",
    "medium": "paper",
    "inkTechnique": "Tích mặc thâm trọng trên giấy tuyên; vận dụng trọn vẹn Ngũ Bút Pháp (bình, viên, lưu, trọng, biến) và Thất Mặc Pháp (nùng, đạm, phá, bát, tích, tiêu, túc mặc), kết hợp điểm sắc hoa thanh và giả thạch trong lòng mực đen.",
    "dimensionsCm": "116.5 x 52.0",
    "museumHolding": "Bảo tàng Chiết Giang (bộ sưu tập di tặng Hoàng Tân Hồng)",
    "tombstone": {
      "vi": "Hoàng Tân Hồng (1865-1955), Hoa Hạ Văn Minh (sơn thủy tích mặc thâm trọng), trục đứng thủy mặc thiết sắc trên giấy tuyên, khoảng 1952-1954, Bảo tàng Chiết Giang.",
      "en": "Huang Binhong (1865-1955), Civilization of Huaxia - Dense Accumulated-Ink Landscape, hanging scroll, accumulated ink and light color on xuan paper, circa 1952-1954, Zhejiang Provincial Museum."
    },
    "brushworkAnatomy": {
      "vi": "Vào thập niên cuối đời ở tuổi tám mươi tám đến chín mươi, Hoàng Tân Hồng đạt tới đỉnh cao biến pháp mang tên Hắc Tân Hồng với bút pháp hắc, mật, hậu, trọng. Trong Hoa Hạ Văn Minh, ông chồng chất hơn mười lớp nét thuân, điểm đài và túc mặc (mực để qua đêm) lên cùng một khối núi, biến sườn đá thành cấu trúc trầm hùng dày đặc như đồng thau và đá cổ. Điểm kỳ diệu nằm ở khả năng giữ độ trong sáng ngay giữa khối mực đen thẫm: mỗi lớp mực chờ khô hẳn rồi mới chồng lớp kế tiếp, chừa những khe trắng nhỏ li ti như mắt sáng để không khí vẫn luân chuyển tự do theo nguyên tắc Hắc Trung Hữu Bạch. Đan xen trong lớp tích mặc là các chấm màu xanh hoa thanh và nâu giả thạch ẩn hiện kín đáo, biến dãy núi non trùng điệp thành khúc tráng ca nội tại về chiều sâu lịch sử và tinh thần kiên định của văn hóa Hoa Hạ.",
      "en": "During his late eighties and nineties, Huang Binhong reached the summit of his Black Binhong transformation defined by darkness, density, thickness, and weight. In Civilization of Huaxia, he orchestrates his celebrated Five Brush Methods and Seven Ink Methods, building mountain masses through more than ten successive layers of texture strokes, moss dots, and overnight ink until the cliffs take on the solemn heft of archaic bronze. Crucially, the dense black never turns muddy or dead: each layer dries before the next is applied, leaving tiny breathing pinpricks of white paper so luminosity circulates from within. Subdued touches of indigo and warm ochre glimmer deep inside the dark weave, turning rugged hills and secluded pavilions into an inward meditation on the enduring vitality of classical Chinese landscape painting."
    },
    "sealsAndColophons": [
      {
        "textZh": "九十叟宾虹写",
        "pinyin": "Jiǔshí sǒu Bīnhóng xiě",
        "ownerVi": "Hoàng Tân Hồng (đề khoản hiệu Cửu Thập Tẩu Tân Hồng)",
        "noteEn": "Autograph signature inscribed by Ninety-Year-Old Elder Binhong in archaic seal-inflected running script."
      },
      {
        "textZh": "黄宾虹 / 冰上鸿飞馆",
        "pinyin": "Huáng Bīnhóng / Bīngshàng hóngfēi guǎn",
        "ownerVi": "Hoàng Tân Hồng (danh ấn và trai hiệu Băng Thượng Hồng Phi Quán)",
        "noteEn": "Personal name seal paired with his celebrated studio seal Hall of Wild Geese Flying Over Ice."
      }
    ],
    "zoomHotspots": [
      {
        "xPct": 48,
        "yPct": 32,
        "titleVi": "Đỉnh núi tích mặc mười lớp trong sáng",
        "titleEn": "Ten-Layer Luminous Accumulated Ink",
        "noteVi": "Nhiều lớp túc mặc và tiêu mặc chồng lên nhau nhưng vẫn giữ khe sáng li ti giúp khối núi thở sâu.",
        "noteEn": "Successive layers of overnight and scorched ink retain crisp micro-voids that keep the dark peak radiant."
      },
      {
        "xPct": 34,
        "yPct": 58,
        "titleVi": "Nét thuân và chấm rêu túc mặc",
        "titleEn": "Overnight-Ink Moss Dots and Texture Strokes",
        "noteVi": "Chấm đài dày đặc đi kèm nét bút rung động kiểu kim thạch tạo nhịp chuyển động nội tại mạnh mẽ.",
        "noteEn": "Dense moss dots and epigraphic brush rhythms animate the cliffs with internal sculptural energy."
      },
      {
        "xPct": 62,
        "yPct": 78,
        "titleVi": "Khe nước lưu bạch và nhà ẩn sĩ",
        "titleEn": "White Stream Void and Hermit Dwellings",
        "noteVi": "Khoảng trắng ở chân núi mở lối cho ánh sáng và dòng suối, cân bằng trọn vẹn sức nặng phần trên.",
        "noteEn": "Unpainted paper at the base opens a luminous stream corridor balancing the dense dark summit above."
      }
    ]
  }
];

  window.CCE_V13_PAINTINGS_88 = PAINTINGS_DATA;
})();
