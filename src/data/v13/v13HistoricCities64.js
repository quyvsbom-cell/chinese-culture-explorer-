(function () {
  "use strict";
  /* Chinese Culture Explorer v13.2 - Ca 05 (D2-C2, Goi 33-40): 64 Historic Tier 2-3 Cities & 12306 HSR */
  var CITIES_DATA = [
  {
    "id": "city-01-luoyang",
    "nameZh": "洛阳",
    "pinyin": "Luòyáng",
    "hanViet": "Lạc Dương",
    "nameVi": "Lạc Dương",
    "nameEn": "Luoyang",
    "provinceId": "henan",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "洛阳龙门站",
        "stationNameEn": "Luoyang Longmen Railway Station",
        "keyLines": [
          "Xulan HSR (徐兰高铁)",
          "Zhengxi HSR (郑西高铁)"
        ],
        "travelMinFromHub": 36
      }
    ],
    "historicalRoleVi": "Lạc Dương tọa lạc tại lưu vực sông Y và sông Lạc, được xem là cố đô của 13 triều đại kéo dài hơn 1.500 năm từ thời Hạ (Nhị Lý Đầu), Tây Chu, Đông Chu, Đông Hán, Tào Ngụy, Tây Tấn, Bắc Ngụy đến Tùy, Đường và Hậu Lương. Thành cổ từng là điểm khởi đầu phía đông của Con đường Tơ lụa dưới triều Đông Hán, đồng thời là trung tâm tiếp nhận Phật giáo sớm nhất tại Trung Nguyên với Bạch Mã Tự thành lập năm 68. Thời Bắc Ngụy Hiếu Văn Đế thiên đô từ Bình Thành về Lạc Dương năm 493, hệ thống quy hoạch đô thị bàn cờ và nghệ thuật tạc tượng hang đá Long Môn đạt đến chuẩn mực cổ điển. Đến thời Đường và Võ Chu, Thần Đô Lạc Dương giữ chức năng trung tâm hành chính, học thuật và thương mại liên vùng nối liền hệ thống Đại Vận Hà.",
    "historicalRoleEn": "Situated in the Yi and Luo river basin, Luoyang served as the imperial capital for 13 dynasties spanning more than 1,500 years, from the Xia site at Erlitou and the Zhou courts through Eastern Han, Cao Wei, Western Jin, Northern Wei, Sui, Tang, and Later Liang. Under the Eastern Han, the city functioned as the eastern terminus of the Silk Road and received Buddhism early with the founding of White Horse Temple in 68 CE. When Emperor Xiaowen of Northern Wei moved the court here from Pingcheng in 493 CE, Luoyang set structural benchmarks in grid-based urban planning and Buddhist grotto sculpture at Longmen. During the Sui and Tang eras, it anchored the Grand Canal network as a major administrative and commercial hub.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Quần thể Hang đá Long Môn (tây sơn Phụng Tiên Tự, hang Bân Dương, hang Vạn Phật) và dạo bờ đông sông Y ngắm toàn cảnh vách đá.",
      "Chiều Ngày 1: Ghé Bảo tàng Lạc Dương xem cổ vật thời Hạ - Thương - Chu và gốm Tam Thái Đường, sau đó thăm Bạch Mã Tự và khu điện thờ quốc tế.",
      "Sáng Ngày 2: Khám phá Công viên Di chỉ Quốc gia Nhị Lý Đầu tìm hiểu văn hóa thời Hạ và thăm Bảo tàng Cổ mộ Lạc Dương với hệ thống mộ gạch dưới lòng đất.",
      "Chiều Ngày 2: Tham quan Công viên Di chỉ Thành Tùy Đường (Minh Đường, Thiên Đường, Ứng Thiên Môn) và dạo phố cổ Lạc Ấp vào buổi tối."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Explore the Longmen Grottoes along the Yi River, focusing on Fengxian Temple, Binyang Caves, and the Ten Thousand Buddhas Cave on the West Hill.",
      "Day 1 Afternoon: Visit the Luoyang Museum for bronze ritual vessels and Tang Tricolor ceramics, followed by White Horse Temple.",
      "Day 2 Morning: Tour the Erlitou Site Museum of the Xia Capital and descend into the underground brick tomb chambers of the Luoyang Ancient Tombs Museum.",
      "Day 2 Afternoon: Walk through the Sui-Tang Luoyang City National Heritage Park (Mingtang, Tiantang, and Yingtian Gate) before ending the evening in Luoyi Ancient City."
    ],
    "signatureDishes": [
      {
        "zh": "洛阳水席",
        "pinyin": "Luòyáng Shuǐxí",
        "vi": "Thủy tịch Lạc Dương (tiệc 24 món canh truyền thống)",
        "en": "Luoyang Water Banquet (traditional 24-course soup feast)"
      },
      {
        "zh": "牡丹燕菜",
        "pinyin": "Mǔdān Yàncài",
        "vi": "Mẫu đơn yến thái (củ cải thái sợi tạo hình hoa mẫu đơn)",
        "en": "Peony Swallow Dish (shredded radish soup sculpted like a peony)"
      },
      {
        "zh": "牛肉汤",
        "pinyin": "Niúròu Tāng",
        "vi": "Canh thịt bò Lạc Dương ăn kèm bánh nướng cắt sợi",
        "en": "Luoyang Beef Soup served with shredded flatbread"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Lạc Dương với tượng ngựa đen gốm Tam Thái thời Đường, đỉnh đồng phương đỉnh thời Tây Chu và chén ngọc bạch ngọc thời Tào Ngụy; Bảo tàng Di chỉ Hạ Đô Nhị Lý Đầu với long hình khí khảm đá lam ngọc dài 70 cm và tước đồng cổ nhất Trung Quốc.",
    "museumMustSeeEn": "Luoyang Museum, featuring the Tang Tricolor glazed black horse, Western Zhou bronze square ding vessels, and a Cao Wei white jade cup; Erlitou Site Museum of the Xia Capital, displaying the 70 cm turquoise dragon artifact and the earliest known bronze jue wine vessel.",
    "vietnamConnectionVi": "Trong lịch sử giao lưu văn hóa Đông Á, mô hình quy hoạch kinh thành Lạc Dương thời Đường và hệ thống điển chế Nho - Phật truyền từ Trung Nguyên đã ảnh hưởng đến cấu trúc kinh đô Thăng Long thời Lý - Trần. Ngoài ra, nhiều sứ thần Đại Việt đi sứ phương Bắc thời Lê - Nguyễn từng qua vùng Hà Nam, ghi chép về cố đô Lạc Dương và tục thưởng hoa mẫu đơn trong các tập Bắc sứ thi tập."
  },
  {
    "id": "city-02-kaifeng",
    "nameZh": "开封",
    "pinyin": "Kāifēng",
    "hanViet": "Khai Phong",
    "nameVi": "Khai Phong",
    "nameEn": "Kaifeng",
    "provinceId": "henan",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "开封北站",
        "stationNameEn": "Kaifeng North Railway Station",
        "keyLines": [
          "Xulan HSR (徐兰高铁)"
        ],
        "travelMinFromHub": 20
      },
      {
        "stationZh": "宋城路站",
        "stationNameEn": "Songchenglu Railway Station",
        "keyLines": [
          "Zhengkai Intercity Railway (郑开城际铁路)"
        ],
        "travelMinFromHub": 33
      }
    ],
    "historicalRoleVi": "Khai Phong cổ xưng Đại Lương và Biện Kinh, là kinh đô của 8 vương triều gồm nước Ngụy thời Chiến Quốc, Hậu Lương, Hậu Tấn, Hậu Hán, Hậu Chu thời Ngũ Đại, Bắc Tống, Kim hậu kỳ và chính quyền Đại Thuận ngắn ngủi. Thời Bắc Tống (960-1127), Biện Kinh là đô thị đông dân nhất thế giới với hơn một triệu cư dân, xóa bỏ chế độ phường thị khép kín kiểu Đường để mở ra kinh tế thương mại ban đêm, tiền giấy Giao Tử và mạng lưới giao thông thủy Biện Hà. Đặc trưng địa chất độc nhất của Khai Phong là hiện tượng Thành chồng lên Thành với 6 tầng thành cổ nằm sâu từ 3 đến 12 mét dưới mặt đất hiện đại do bồi tụ phù sa từ các trận vỡ đê Hoàng Hà qua nhiều thế kỷ.",
    "historicalRoleEn": "Historically known as Daliang and Bianjing, Kaifeng served as the capital of eight regimes, including the Warring States State of Wei, four Five Dynasties courts, the Northern Song, and the late Jin Dynasty. During the Northern Song (960-1127), Bianjing ranked among the largest cities in the world with over one million residents, abolishing Tang-era walled ward curfews to foster night markets, commercial guilds, and Bian River canal trade. Geologically, repeated Yellow River floods buried successive capitals, creating a unique stratified archaeology of six ancient cities stacked 3 to 12 meters beneath the modern street level.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Công viên Thanh Minh Thượng Hà Viên tái hiện kiến trúc, bến thuyền và đời sống thị dân Biện Kinh thời Bắc Tống theo tranh Trương Trạch Đoan.",
      "Chiều Ngày 1: Ghé Công viên Long Đình tìm hiểu nền cung điện Bắc Tống và thăm Thiết Tháp (Tháp chùa Khai Bảo) ốp gạch men lưu ly xây năm 1049.",
      "Sáng Ngày 2: Tham quan Phủ Khai Phong tìm hiểu thiết chế tư pháp thời Tống, tiếp đó viếng chùa Đại Tướng Quốc và thăm di chỉ Cổ Mã Đạo dưới lòng đất.",
      "Chiều Ngày 2: Khám phá Bảo tàng Khai Phong và thưởng thức ẩm thực đêm tại Chợ đêm Cổ Lâu."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Explore Millennium City Park (Qingming Riverside Landscape Garden), a full-scale architectural recreation of Northern Song Bianjing based on Zhang Zeduan's scroll.",
      "Day 1 Afternoon: Walk through Dragon Pavilion Park atop the former imperial palace axis, then visit the glazed-brick Iron Pagoda built in 1049.",
      "Day 2 Morning: Tour Kaifeng Prefecture to examine Song judicial architecture, followed by Daxiangguo Temple and the subterranean Ancient Horseway excavation.",
      "Day 2 Afternoon: Visit the Kaifeng Museum and taste street dishes at the Drum Tower Night Market."
    ],
    "signatureDishes": [
      {
        "zh": "开封灌汤包",
        "pinyin": "Kāifēng Guàntāngbāo",
        "vi": "Bánh bao súp Khai Phong vỏ mỏng nhân nước dùng thịt heo",
        "en": "Kaifeng Soup Dumplings with thin skin and savory pork broth"
      },
      {
        "zh": "鲤鱼焙面",
        "pinyin": "Lǐyú Bèimiàn",
        "vi": "Cá chép Hoàng Hà sốt chua ngọt phủ mì sợi chiên giòn",
        "en": "Sweet-and-Sour Yellow River Carp topped with crispy hair-thin noodles"
      },
      {
        "zh": "桶子鸡",
        "pinyin": "Tǒngzǐ Jī",
        "vi": "Gà luộc nước dùng cổ truyền Khai Phong thịt dai giòn",
        "en": "Kaifeng Barrel-Simmered Chicken marinated in aged master stock"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Khai Phong với mô hình khảo cổ mặt cắt 6 tầng thành cổ Biện Kinh, bia đá khắc chữ Do Thái Khai Phong thời Minh và bộ sưu tập gốm Quan Diêu Bắc Tống; tại chùa Đại Tướng Quốc có tượng Quan Âm nghìn mắt nghìn tay tạc từ một thân cây bạch quả thời Thanh.",
    "museumMustSeeEn": "Kaifeng Museum, showcasing stratigraphic cross-sections of the six buried ancient cities, Ming-era steles of the Kaifeng Jewish community, and Northern Song Guan ware; inside Daxiangguo Temple stands a Qing-era Thousand-Armed Guanyin carved from a single ginkgo trunk.",
    "vietnamConnectionVi": "Giai đoạn Bắc Tống định đô tại Biện Kinh trùng khớp với thời kỳ xây dựng nhà nước độc lập của nhà Đinh, Tiền Lê và nhà Lý tại Đại Cồ Việt - Đại Việt. Sau chiến thắng trên phòng tuyến sông Như Nguyệt (1077), các đoàn sứ bộ nhà Lý thường xuyên tiến cống và đàm phán biên giới trực tiếp tại triều đình Biện Kinh; đồng thời hình tượng Bao Công ở Phủ Khai Phong trở thành điển tích văn hóa đại chúng quen thuộc tại Việt Nam."
  },
  {
    "id": "city-03-zhengzhou",
    "nameZh": "郑州",
    "pinyin": "Zhèngzhōu",
    "hanViet": "Trịnh Châu",
    "nameVi": "Trịnh Châu",
    "nameEn": "Zhengzhou",
    "provinceId": "henan",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "郑州东站",
        "stationNameEn": "Zhengzhou East Railway Station",
        "keyLines": [
          "Jingguang HSR (京广高铁)",
          "Xulan HSR (徐兰高铁)",
          "Zhengyu HSR (郑渝高铁)",
          "Jizheng HSR (济郑高铁)"
        ],
        "travelMinFromHub": 150
      },
      {
        "stationZh": "郑州站",
        "stationNameEn": "Zhengzhou Railway Station",
        "keyLines": [
          "Jingguang Railway (京广铁路)",
          "Longhai Railway (陇海铁路)"
        ],
        "travelMinFromHub": 165
      }
    ],
    "historicalRoleVi": "Trịnh Châu là tỉnh lỵ Hà Nam và là một trong tám đại cố đô Trung Quốc nhờ di chỉ Thành cổ nhà Thương (Bạc Đô) có niên đại khoảng 3.600 năm với chu vi tường đất nện dài gần 7 km vẫn hiện hữu giữa trung tâm đô thị hiện đại. Trên địa bàn Trịnh Châu còn có quần thể di tích Thiên Địa Chi Trung tại Đăng Phong gồm Thiếu Lâm Tự, Đài quan sát thiên văn Chu Công thời Nguyên và Thư viện Tung Dương, một trong tứ đại thư viện thời Tống. Bước vào thế kỷ 20, việc giao cắt hai trục đường sắt huyết mạch Kinh - Quảng và Lũng - Hải đã biến Trịnh Châu thành đầu mối đường sắt chữ Mễ trung tâm lớn nhất nội địa Trung Quốc, định hình mạng lưới vận tải và logistics Trung Nguyên.",
    "historicalRoleEn": "Zhengzhou is the capital of Henan Province and one of China's Eight Great Ancient Capitals, anchored by the 3,600-year-old Shang Dynasty city walls whose rammed-earth perimeter of nearly 7 kilometers still runs through the modern downtown. Its Dengfeng district holds the UNESCO-listed Historic Monuments of Dengfeng, including Shaolin Monastery, the Yuan-era Gaocheng Astronomical Observatory, and Songyang Academy. In the twentieth century, the intersection of the Beijing-Guangzhou and Longhai railways transformed Zhengzhou into inland China's central rail interchange, now expanded into a major octagonal high-speed rail and air-cargo logistics hub.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Dành trọn buổi sáng tại Bảo tàng Hà Nam chiêm ngưỡng chín đại quốc bảo Trung Nguyên từ thời đồ đá mới Giả Hồ đến thời Thương, Chu và Tống.",
      "Chiều Ngày 1: Tham quan Bảo tàng Di chỉ Thành Thương Trịnh Châu và đi bộ dọc đoạn tường thành đất nện 3.600 năm tuổi, sau đó ghé Tháp Kỷ niệm Nhị Thất.",
      "Sáng Ngày 2: Di chuyển tới Đăng Phong thăm quần thể Thiếu Lâm Tự, Rừng Tháp (Tháp Lâm) và xem biểu diễn võ thuật truyền thống.",
      "Chiều Ngày 2: Thăm Thư viện Tung Dương với cây bách cổ thời Hán và Đài quan sát thiên văn Quách Thủ Kính trước khi quay về trung tâm Trịnh Châu."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Spend the morning at the Henan Museum viewing nine national treasures spanning the Neolithic Jiahu culture through the Shang, Zhou, and Song dynasties.",
      "Day 1 Afternoon: Visit the Zhengzhou Shang Dynasty Ruins Museum, walk along the 3,600-year-old rammed-earth city wall, and stop by Erqi Memorial Tower.",
      "Day 2 Morning: Travel to Dengfeng to tour Shaolin Monastery, the Pagoda Forest, and a traditional martial arts demonstration.",
      "Day 2 Afternoon: Explore Songyang Academy with its Han-era cypresses and the Gaocheng Astronomical Observatory before returning to central Zhengzhou."
    ],
    "signatureDishes": [
      {
        "zh": "河南烩面",
        "pinyin": "Hénán Huìmiàn",
        "vi": "Mì sợi bản to nấu nước dùng xương cừu (Hội miến Hà Nam)",
        "en": "Henan Braised Noodles (wide hand-pulled noodles in mutton broth)"
      },
      {
        "zh": "胡辣汤",
        "pinyin": "Húlàtāng",
        "vi": "Súp cay tiêu đen thịt bò ăn sáng đặc trưng Trung Nguyên",
        "en": "Hulatang (peppery spiced beef and gluten breakfast soup)"
      },
      {
        "zh": "葛记焖饼",
        "pinyin": "Gějì Mènbǐng",
        "vi": "Bánh sợi hầm thịt heo kho kiểu Cát Ký",
        "en": "Geji Braised Shredded Pancake with slow-cooked pork"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Hà Nam (Henan Museum) là điểm đến số một với sáo xương Giả Hồ 8.000 năm tuổi, đỉnh đồng Đỗ Lĩnh Phương Đỉnh thời Thương, tượng cú bằng đồng Phụ Hảo, hộp đồng Liên Hạc Phương Hồ thời Xuân Thu và kim giản cầu phúc của Võ Tắc Thiên.",
    "museumMustSeeEn": "Henan Museum houses China's premier Central Plains collection, including the 8,000-year-old Jiahu bone flute, the Shang-era Duling bronze square ding, the Fu Hao bronze owl zun, the Spring and Autumn Lotus-and-Crane bronze hu, and Empress Wu Zetian's gold slip.",
    "vietnamConnectionVi": "Trịnh Châu là trung tâm trung chuyển quan trọng trên tuyến đường sắt liên vận Á - Âu và mạng lưới logistics hàng không kết nối với các trung tâm sản xuất điện tử tại Bắc Ninh, Hải Phòng và Hà Nội. Về văn hóa, Thiếu Lâm Tự tại Đăng Phong có liên hệ trực tiếp đến dòng Thiền và võ học truyền bá vào Việt Nam qua nhiều thế hệ, trong khi hệ thống gốm và đồ đồng thời Thương - Chu tại Bảo tàng Hà Nam thường được giới khảo cổ học Việt Nam đối chiếu khi nghiên cứu thời đại đồ đồng Đông Sơn."
  },
  {
    "id": "city-04-taiyuan",
    "nameZh": "太原",
    "pinyin": "Tàiyuán",
    "hanViet": "Thái Nguyên",
    "nameVi": "Thái Nguyên",
    "nameEn": "Taiyuan",
    "provinceId": "shanxi",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "太原南站",
        "stationNameEn": "Taiyuan South Railway Station",
        "keyLines": [
          "Daxi HSR (大西高铁)",
          "Shitai Passenger Railway (石太客专)",
          "Zhengtai HSR (郑太高铁)"
        ],
        "travelMinFromHub": 150
      }
    ],
    "historicalRoleVi": "Thái Nguyên cổ gọi là Tấn Dương, do Triệu Giản Tử xây dựng năm 497 TCN bên bờ sông Phần và từng giữ vai trò chiến lược phòng thủ phương Bắc suốt hơn 2.500 năm. Thời Bắc Tề, Tấn Dương là biệt đô phía tây; đến cuối thời Tùy, Lý Uyên và Lý Thế Dân khởi binh từ Tấn Dương lập nên triều Đường, khiến nơi đây được tôn xưng là Long Thành hay Bắc Đô. Trong giai đoạn Ngũ Đại Thập Quốc, Tấn Dương lần lượt là căn cứ của Hậu Đường, Hậu Tấn, Hậu Hán và kinh đô Bắc Hán cho đến khi Tống Thái Tông san phẳng thành cũ năm 979 và lập thành Thái Nguyên mới ở phía bắc. Từ thời Minh - Thanh đến cận đại, Thái Nguyên là trung tâm hành chính Sơn Tây, cái nôi công nghiệp luyện kim và mạng lưới thương nhân Tấn Thương.",
    "historicalRoleEn": "Founded in 497 BCE as Jinyang along the Fen River, Taiyuan guarded the northern frontier of the Shanxi plateau for over 2,500 years. It served as the secondary capital of Northern Qi and the launching base where Li Yuan and Li Shimin rose to establish the Tang Dynasty, earning the title of Northern Capital. During the Five Dynasties era, Jinyang anchored Later Tang, Later Jin, Later Han, and Northern Han until Song Emperor Taizong razed the old city in 979 CE and relocated the prefectural seat north. From the Ming and Qing dynasties onward, Taiyuan consolidated its status as Shanxi's administrative center and a major industrial base.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Tấn Từ (Jinci) ở ngoại ô tây nam, chiêm ngưỡng điện Thánh Mẫu thời Bắc Tống với 43 tượng thị nữ đất sét tô màu và cầu Ngư Chiểu Phi Lương.",
      "Chiều Ngày 1: Khám phá Bảo tàng Sơn Tây tìm hiểu lịch sử nước Tấn, nghệ thuật phù điêu Bắc Triều và hệ thống ngân hiệu Tấn Thương.",
      "Sáng Ngày 2: Thăm Hang đá Thiên Long Sơn hoặc núi Mông Sơn ngắm đại tượng Phật tạc trên vách đá thời Bắc Tề, tiếp đó ghé Bảo tàng Mộ bích họa Bắc Tề Từ Hiển Tú.",
      "Chiều Ngày 2: Tham quan chùa Song Tháp (Vĩnh Tộ Tự) xây thời Minh và dạo phố ẩm thực Chung Lâu - Phố Thực phẩm Thái Nguyên."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour Jinci Temple complex southwest of the city, studying the Northern Song Hall of the Holy Mother, its 43 painted clay attendants, and the Flying Bridge over Fish Pond.",
      "Day 1 Afternoon: Visit the Shanxi Museum to trace the Jin State bronzes, Northern Dynasties stone carvings, and Shanxi merchant banking history.",
      "Day 2 Morning: Explore Tianlongshan Grottoes or the Mengshan Giant Buddha from the Northern Qi era, followed by the Taiyuan Northern Qi Wall Painting Museum.",
      "Day 2 Afternoon: See the Ming-era Twin Pagoda Temple (Yongzuo Temple) and stroll along Bell Tower Street and Food Street."
    ],
    "signatureDishes": [
      {
        "zh": "太原头脑",
        "pinyin": "Tàiyuán Tóunǎo",
        "vi": "Canh Đầu Não Thái Nguyên (cháo thuốc bắc thịt cừu do Phó Sơn sáng tạo)",
        "en": "Taiyuan Tounao (medicinal mutton and lotus-root morning stew)"
      },
      {
        "zh": "过油肉",
        "pinyin": "Guòyóuròu",
        "vi": "Thịt heo chiên chao dầu xào mộc nhĩ và măng (Quá du nhục)",
        "en": "Guoyourou (flash-fried tender pork slices with wood ear mushrooms)"
      },
      {
        "zh": "刀削面",
        "pinyin": "Dāoxiāomiàn",
        "vi": "Mì cắt dao Sơn Tây chan sốt thịt băm cà chua hoặc nước hầm",
        "en": "Shanxi Knife-Cut Noodles with savory minced pork sauce"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Sơn Tây với Tấn Hầu Điểu Tôn (bình đồng hình chim phượng thời Tây Chu), quách đá chạm khắc tinh xảo của Ngư Hoằng người Túc Đặc thời Tùy và bộ sưu tập tượng Phật đá Bắc Triều; Bảo tàng Mộ bích họa Bắc Tề giữ nguyên bích họa mộ Từ Hiển Tú dài hơn 330 mét vuông.",
    "museumMustSeeEn": "Shanxi Museum, home to the Western Zhou Marquis of Jin Bird-shaped Bronze Zun, the Sui-era Sogdian marble sarcophagus of Yu Hong, and Northern Dynasties sculptures; the Taiyuan Northern Qi Wall Painting Museum preserves over 330 square meters of original frescoes in Xu Xianxiu's tomb.",
    "vietnamConnectionVi": "Gỗ quý, quế và thảo dược từ vùng núi Việt Nam từng đi vào mạng lưới phân phối nội địa của thương nhân Tấn Thương thông qua các tuyến thương mại đường bộ phía Nam thời Minh - Thanh. Ở góc độ kiến trúc học, các công trình khung gỗ thời Tống như điện Thánh Mẫu ở Tấn Từ thường được các nhà nghiên cứu kiến trúc cổ Việt Nam so sánh về kỹ thuật đấu củng với đình chùa cổ Bắc Bộ."
  },
  {
    "id": "city-05-datong",
    "nameZh": "大同",
    "pinyin": "Dàtóng",
    "hanViet": "Đại Đồng",
    "nameVi": "Đại Đồng",
    "nameEn": "Datong",
    "provinceId": "shanxi",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "大同南站",
        "stationNameEn": "Datong South Railway Station",
        "keyLines": [
          "Dazhang HSR (大张高铁)",
          "Dayuan HSR (大原高铁)"
        ],
        "travelMinFromHub": 110
      }
    ],
    "historicalRoleVi": "Đại Đồng cổ danh Bình Thành, nằm tại cửa ngõ giao thoa giữa thảo nguyên Mông Cổ và cao nguyên Hoàng Thổ. Năm 398, Đạo Vũ Đế Thác Bạt Khuê của nhà Bắc Ngụy định đô tại Bình Thành trong gần một thế kỷ (398-494), tạo nên cuộc dung hợp quy mô lớn giữa văn hóa du mục Tiên Ti, Phật giáo Tây Vực và thể chế Trung Nguyên, mà đỉnh cao là quần thể Hang đá Vân Cương. Thời Liêu và Kim (thế kỷ 11-12), Đại Đồng được nâng lên làm Tây Kinh với những đại điện kết cấu gỗ đồ sộ như Hoa Nghiêm Tự và Thiện Hóa Tự vẫn tồn tại nguyên vẹn. Đến triều Minh, Đại Đồng là trọng trấn hàng đầu trong Cửu Biên phòng thủ Trường Thành với tường thành đất bọc gạch kiên cố và Cửu Long Bích xây cho Đại Vương Chu Quế.",
    "historicalRoleEn": "Historically called Pingcheng, Datong sits on the strategic boundary between the Mongolian steppe and the Loess Plateau. From 398 to 494 CE, it served as the capital of the Xianbei-led Northern Wei Dynasty, fostering a major fusion of nomadic, Central Asian Buddhist, and Central Plains traditions materialized in the Yungang Grottoes. Under the Liao and Jin dynasties (11th-12th centuries), Datong operated as the Western Capital, leaving monumental timber halls at Huayan and Shanhua monasteries. During the Ming Dynasty, it anchored the Nine Garrisons along the Great Wall as a fortified military stronghold.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Quần thể Hang đá Vân Cương (Di sản Thế giới UNESCO), tập trung vào năm hang Đàm Diệu (hang 16-20) và các hang đôi tinh xảo thời Bắc Ngụy.",
      "Chiều Ngày 1: Quay về thành cổ Đại Đồng thăm Hoa Nghiêm Tự (Đại Hùng Bảo Điện và Bạc Già Giáo Tạng Điện thời Liêu - Kim), Thiện Hóa Tự và Cửu Long Bích thời Minh.",
      "Sáng Ngày 2: Di chuyển về huyện Hồn Nguyên tham quan Huyền Không Tự (Chùa Treo) bám trên vách đá dựng đứng núi Hằng Sơn và leo Bắc Nhạc Hằng Sơn.",
      "Chiều Ngày 2: Ghé thăm Bảo tàng Đại Đồng xem cổ vật thời Bắc Ngụy và Liêu - Kim, sau đó đi dạo trên tường thành cổ Đại Đồng lúc hoàng hôn."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Explore the UNESCO-listed Yungang Grottoes, prioritizing the five Tanyao Caves (Caves 16-20) and the richly painted Northern Wei paired caves.",
      "Day 1 Afternoon: Return to Datong Ancient City to visit Huayan Monastery, Shanhua Monastery (Liao-Jin timber halls), and the Ming-era Nine-Dragon Screen.",
      "Day 2 Morning: Travel to Hunyuan County to visit the Hanging Monastery (Xuankong Temple) anchored to the cliffside of Mount Heng, followed by a walk up Mount Heng.",
      "Day 2 Afternoon: Tour the Datong Museum for Northern Wei and Liao-Jin artifacts, then walk the ramparts of the Datong Ancient City Wall at sunset."
    ],
    "signatureDishes": [
      {
        "zh": "大同刀削面",
        "pinyin": "Dàtóng Dāoxiāomiàn",
        "vi": "Mì cắt dao Đại Đồng ăn kèm trứng kho, đậu phụ khô và thịt kho tàu",
        "en": "Datong Knife-Cut Noodles served with braised pork, spiced tofu, and tea egg"
      },
      {
        "zh": "浑源凉粉",
        "pinyin": "Húnyuán Liángfěn",
        "vi": "Thạch khoai tây Hồn Nguyên trộn giấm lâu năm, ớt chưng và đậu tằm chiên",
        "en": "Hunyuan Potato Jelly tossed with aged vinegar, chili oil, and crispy broad beans"
      },
      {
        "zh": "百花烧麦",
        "pinyin": "Bǎihuā Shāomài",
        "vi": "Xíu mại Bách Hoa viền vỏ tạo nếp như cánh hoa nhân thịt cừu hoặc heo",
        "en": "Hundred-Flower Shaomai (pleated steamed dumplings with mutton or pork)"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Đại Đồng với bình phong sơn mài vẽ truyện Liệt Nữ mộ Tư Mã Kim Long thời Bắc Ngụy, bộ chén bạc mạ vàng phong cách Ba Tư - Sasan và tượng hộ pháp gốm men thời Liêu; tại Hoa Nghiêm Tự có tượng Bồ Tát chắp tay lộ răng thời Liêu nổi tiếng.",
    "museumMustSeeEn": "Datong Museum, preserving the Northern Wei lacquered wooden screen from Sima Jinlong's tomb, Sasanian-style gilt silver vessels, and Liao-era glazed tomb guardians; Huayan Monastery houses the celebrated Liao clay statue of the Smiling Bodhisattva.",
    "vietnamConnectionVi": "Nghệ thuật kiến trúc gỗ thời Liêu - Kim tại Hoa Nghiêm Tự và kỹ thuật tạo tượng Phật giáo thời Bắc Ngụy ở Vân Cương là tư liệu đối sánh quan trọng cho các chuyên gia bảo tồn di sản Việt Nam khi nghiên cứu quá trình chuyển biến từ Phật giáo Ấn Độ - Trung Á sang phong cách Đông Á. Ngoài ra, tượng Phật đất sét sơn thếp tại Hoa Nghiêm Tự cho thấy nhiều điểm tương đồng về kỹ pháp tạo hình với tượng chùa cổ đồng bằng Bắc Bộ."
  },
  {
    "id": "city-06-pingyao",
    "nameZh": "平遥",
    "pinyin": "Píngyáo",
    "hanViet": "Bình Dao",
    "nameVi": "Bình Dao",
    "nameEn": "Pingyao",
    "provinceId": "shanxi",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "平遥古城站",
        "stationNameEn": "Pingyao Gucheng Railway Station",
        "keyLines": [
          "Daxi HSR (大西高铁)"
        ],
        "travelMinFromHub": 32
      }
    ],
    "historicalRoleVi": "Bình Dao là huyện thành cổ được bảo tồn nguyên vẹn nhất thời Minh - Thanh tại Trung Quốc và được UNESCO công nhận là Di sản Thế giới năm 1997. Tường thành Bình Dao mở rộng năm 1370 dưới triều Minh Hồng Vũ dài 6,16 km, thiết kế theo bố cục Quy Thành với 72 địch lâu và 3.000 lỗ châu mai tượng trưng cho thất thập nhị hiền và tam thiên đệ tử Khổng Tử. Sang thế kỷ 19, Bình Dao trở thành trung tâm tài chính quốc gia của nhà Thanh sau khi Lôi Lữ Thái thành lập phiếu hiệu Nhật Thăng Xương năm 1823, mở đầu hệ thống hối phiếu và chi nhánh chuyển tiền liên tỉnh đầu tiên tại Trung Quốc. Toàn bộ mạng lưới phố cổ, huyện nha, thương điếm và tứ hợp viện vẫn giữ cấu trúc gốc cho đến ngày nay.",
    "historicalRoleEn": "Pingyao is China's best-preserved Ming and Qing county seat, inscribed as a UNESCO World Heritage Site in 1997. Expanded in 1370 during the early Ming Dynasty, its 6.16-kilometer city wall follows a tortoise-shaped plan featuring 72 watchtowers and 3,000 crenels symbolizing Confucius's disciples. In the nineteenth century, Pingyao became the financial heart of Qing China after Lei Lutai founded Rishengchang Draft Bank in 1823, pioneering nationwide remittance drafts and inter-provincial branch banking. Its intact grid of traditional courtyard residences, government offices, and merchant guilds preserves an unbroken urban fabric.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Lên tường thành cổ Bình Dao đi bộ đoạn Nam Môn - Tây Môn ngắm toàn cảnh mái ngói cổ, sau đó tham quan Phiếu hiệu Nhật Thăng Xương và Bảo tàng Hối phiếu Trung Quốc.",
      "Chiều Ngày 1: Khám phá Huyện nha cổ Bình Dao (xem tái hiện xử án), phố cổ Nam Đại Nhai, Thị Lâu và Bảo tàng Tiêu cục Đồng Hưng Công.",
      "Sáng Ngày 2: Di chuyển ra ngoại ô tây nam thăm Song Lâm Tự chiêm ngưỡng hơn 2.000 tượng đất sét tô màu thời Tống - Nguyên - Minh - Thanh.",
      "Chiều Ngày 2: Ghé Trấn Quốc Tự ở phía đông bắc xem Vạn Phật Điện kết cấu gỗ năm 963 thời Ngũ Đại và thăm Mã Gia Đại Viện."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Walk the Pingyao Ancient City Wall between the South and West Gates, then tour Rishengchang Draft Bank and the China Draft Bank Museum.",
      "Day 1 Afternoon: Visit the Pingyao County Government Office (Yamen), stroll down South Street past the Market Tower, and explore the Tongxinggong Armed Escort Agency.",
      "Day 2 Morning: Travel southwest of the walled town to Shuanglin Temple, famous for over 2,000 painted clay sculptures spanning the Song through Qing dynasties.",
      "Day 2 Afternoon: Visit Zhenguo Temple northeast of town to see the 963 CE Ten Thousand Buddhas Hall, one of China's oldest surviving wooden structures, followed by the Ma Family Courtyard."
    ],
    "signatureDishes": [
      {
        "zh": "平遥牛肉",
        "pinyin": "Píngyáo Niúròu",
        "vi": "Thịt bò muối hầm thảo mộc Bình Dao (Di sản phi vật thể quốc gia)",
        "en": "Pingyao Cured Beef (braised aged beef cured with traditional spices)"
      },
      {
        "zh": "平遥碗托",
        "pinyin": "Píngyáo Wǎntuō",
        "vi": "Bánh bột kiều mạch hấp bát ăn lạnh trộn giấm và ớt (Oản thác)",
        "en": "Pingyao Wantuo (steamed buckwheat flour cakes sliced with vinegar and chili)"
      },
      {
        "zh": "栲栳栳",
        "pinyin": "Kǎolǎolao",
        "vi": "Mì yến mạch cuộn tổ ong hấp chín chấm sốt cà chua thịt cừu",
        "en": "Kaolaolao (honeycomb-shaped steamed oat flour rolls with mutton-tomato sauce)"
      }
    ],
    "museumMustSeeVi": "Phiếu hiệu Nhật Thăng Xương lưu giữ sổ cái gốc, dấu mộc chống giả bằng mật mã Hán tự và hầm bạc ngầm thời Thanh; chùa Song Lâm Tự bảo tồn tượng Vi Đà và tượng Quan Âm tự tại được đánh giá là kiệt tác điêu khắc đất sét tô màu thời Minh.",
    "museumMustSeeEn": "Rishengchang Draft Bank displays original Qing account ledgers, coded anti-counterfeit woodblock seals, and underground silver vaults; Shuanglin Temple preserves masterpieces of Ming painted clay sculpture, notably the dynamic Skanda (Weituo) and Seated Guanyin figures.",
    "vietnamConnectionVi": "Mô hình bảo tồn di sản đô thị gắn với cộng đồng cư dân tại Bình Dao thường được các nhà quy hoạch Việt Nam tham khảo trong quá trình bảo tồn Đô thị cổ Hội An và Khu phố cổ Hà Nội. Cả Bình Dao và Hội An đều là hai đô thị thương mại truyền thống được UNESCO công nhận cùng thập niên 1990, phản ánh sự phát triển của mạng lưới thương nghiệp và tín dụng Đông Á thời cận đại."
  },
  {
    "id": "city-07-anyang",
    "nameZh": "安阳",
    "pinyin": "Ānyáng",
    "hanViet": "An Dương",
    "nameVi": "An Dương",
    "nameEn": "Anyang",
    "provinceId": "henan",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "安阳东站",
        "stationNameEn": "Anyang East Railway Station",
        "keyLines": [
          "Jingguang HSR (京广高铁)"
        ],
        "travelMinFromHub": 45
      }
    ],
    "historicalRoleVi": "An Dương nằm ở cực bắc tỉnh Hà Nam, là nơi tọa lạc của Ân Khư, kinh đô cuối cùng của nhà Thương kéo dài 255 năm qua 12 đời vua (khoảng 1300-1046 TCN). Việc phát hiện giáp cốt văn (chữ khắc trên mai rùa và xương thú) từ năm 1899 và các đợt khai quật khảo cổ từ năm 1928 đã xác thực lịch sử triều Thương bằng vật chứng trực tiếp, đồng thời chứng minh hệ thống chữ Hán hoàn chỉnh sớm nhất tại Đông Á. An Dương còn gắn liền với Kinh Dịch tại Ưu Lý Thành (nơi Chu Văn Vương diễn dịch 64 quẻ), quê hương danh tướng Nhạc Phi tại Thang Âm, và từng là kinh đô Nghiệp Thành của Tào Ngụy, Hậu Triệu, Nhiễm Ngụy, Tiền Yên, Đông Ngụy và Bắc Tề ở khu vực giáp ranh phía bắc.",
    "historicalRoleEn": "Located in northernmost Henan, Anyang is home to Yinxu, the final capital of the Shang Dynasty for 255 years across twelve kings (circa 1300-1046 BCE). The recognition of oracle bone inscriptions in 1899 and systematic excavations beginning in 1928 verified Shang dynastic history archaeologically and documented the earliest mature Chinese writing system. Anyang also includes Youli City, where King Wen of Zhou traditionally arranged the 64 hexagrams of the I Ching, Tangyin as the birthplace of Song general Yue Fei, and the nearby ancient capital of Ye that served six northern dynasties.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Bảo tàng Ân Khư (tòa nhà mới khai trương năm 2024) xem gần 4.000 hiện vật đồ đồng, ngọc khí, xe ngựa và giáp cốt văn thời Thương.",
      "Chiều Ngày 1: Khám phá Khu di chỉ Cung điện Tông miếu Ân Khư, Mộ Phụ Hảo (ngôi mộ vương thất nhà Thương duy nhất chưa bị trộm) và hố xe ngựa.",
      "Sáng Ngày 2: Thăm Bảo tàng Chữ viết Trung Quốc theo dõi tiến trình phát triển chữ viết từ giáp cốt văn, kim văn đến chữ in hiện đại, sau đó ghé chùa Văn Phong với tháp bát giác dựng thời Ngũ Đại.",
      "Chiều Ngày 2: Di chuyển xuống huyện Thang Âm thăm Miếu Nhạc Phi và Di chỉ Ưu Lý Thành (nơi lưu truyền nguồn gốc Kinh Dịch)."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the new Yinxu Museum (opened in 2024) displaying nearly 4,000 Shang bronzes, jades, chariots, and oracle bones.",
      "Day 1 Afternoon: Walk through the Yinxu Palace and Royal Ancestral Shrine Ruins, the intact Tomb of Lady Fu Hao, and the excavated chariot pits.",
      "Day 2 Morning: Visit the National Museum of Chinese Writing to trace script evolution from oracle bones to modern typography, then see the Five Dynasties Wenfeng Pagoda.",
      "Day 2 Afternoon: Head to Tangyin County to visit the Yue Fei Temple and Youli City, traditionally linked to the compilation of the I Ching."
    ],
    "signatureDishes": [
      {
        "zh": "道口烧鸡",
        "pinyin": "Dàokǒu Shāojī",
        "vi": "Gà quay hầm thảo mộc Đạo Khẩu (một trong tứ đại danh kê Trung Quốc)",
        "en": "Daokou Braised Chicken simmered in aged spiced stock"
      },
      {
        "zh": "安阳扁粉菜",
        "pinyin": "Ānyáng Biǎnfěncài",
        "vi": "Miến bản dẹt khoai lang nấu đậu phụ, huyết heo và rau cải",
        "en": "Anyang Flat Sweet-Potato Noodle Stew with tofu, pork blood, and greens"
      },
      {
        "zh": "安阳血糕",
        "pinyin": "Ānyáng Xuègāo",
        "vi": "Bánh kiều mạch huyết heo chiên giòn chấm nước tỏi ớt",
        "en": "Anyang Buckwheat and Pork-Blood Cake pan-fried with garlic chili sauce"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Ân Khư (khu mới và khu di chỉ) lưu giữ đại đỉnh đồng Á Trường Ngưu Tôn, bộ giáp cốt văn Hoa Đông H3, 23 hố xe ngựa thời Thương và hàng trăm ngọc khí từ mộ nữ tướng Phụ Hảo; Bảo tàng Chữ viết Trung Quốc trưng bày hệ thống bản rập kim văn và chữ viết các dân tộc thiểu số.",
    "museumMustSeeEn": "Yinxu Museum holds the Shang bronze Ox-shaped Zun of Ya Chang, the Huayuanzhuang East H3 oracle bone cache, 23 excavated Shang chariot pits, and jade carvings from Lady Fu Hao's tomb; the National Museum of Chinese Writing presents comprehensive rubbings of bronze scripts and minority writing systems.",
    "vietnamConnectionVi": "Hệ thống giáp cốt văn khai quật tại An Dương là khởi nguồn trực tiếp của chữ Hán cổ, vốn là cơ sở hình thành chữ Hán - Nôm trong hơn một thiên niên kỷ lịch sử văn hiến Việt Nam. Ngoài ra, tư tưởng Kinh Dịch gắn với Ưu Lý Thành tại An Dương đã ảnh hưởng sâu rộng đến triết học, y học cổ truyền và thư tịch Nho học Việt Nam từ thời Lý - Trần đến thời Nguyễn."
  },
  {
    "id": "city-08-nanyang",
    "nameZh": "南阳",
    "pinyin": "Nányáng",
    "hanViet": "Nam Dương",
    "nameVi": "Nam Dương",
    "nameEn": "Nanyang",
    "provinceId": "henan",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "南阳东站",
        "stationNameEn": "Nanyang East Railway Station",
        "keyLines": [
          "Zhengyu HSR (郑渝高铁)"
        ],
        "travelMinFromHub": 68
      }
    ],
    "historicalRoleVi": "Nam Dương tọa lạc trong bồn địa Nam Dương màu mỡ, nơi tiếp giáp lưu vực Hoàng Hà và Trường Giang, cổ xưng Uyển Thành. Thời Đông Hán, Quang Vũ Đế Lưu Tú xuất thân từ Nam Dương và khởi binh trung hưng nhà Hán, khiến Nam Dương được tôn làm Nam Đô với kinh tế luyện sắt, dệt lụa và nghệ thuật điêu khắc đá mộ Hán phát triển rực rỡ. Vùng đất này là quê hương hoặc nơi cư trú của bốn danh nhân kiệt xuất: Thương thánh Phạm Lãi, Khoa thánh Trương Hành (nhà thiên văn chế tạo địa động nghi), Y thánh Trương Trọng Cảnh (tác giả Thương Hàn Tạp Bệnh Luận) và Trí thánh Gia Cát Lượng (ẩn cư tại Ngọa Long Cương trước khi xuất sơn giúp Lưu Bị). Thời Minh - Thanh, Xã Kỳ cổ trấn tại Nam Dương là cảng đường thủy sầm uất nối thương lộ trà vạn lý từ Phúc Kiến lên phía Bắc.",
    "historicalRoleEn": "Situated in the fertile Nanyang Basin bridging the Yellow and Yangtze watersheds, Nanyang was historically known as Wan. Emperor Guangwu (Liu Xiu) launched the Eastern Han restoration from here, earning the city the title Southern Capital and spurring iron smelting, silk weaving, and Han stone relief carving. Nanyang is celebrated for four major historical figures: merchant-statesman Fan Li, astronomer Zhang Heng (inventor of the seismoscope), physician Zhang Zhongjing (author of the Treatise on Cold Damage), and strategist Zhuge Liang, who resided at Wolonggang. During the Ming and Qing periods, Sheqi Ancient Town served as a major river-to-overland transshipment port on the Ten-Thousand-Mile Tea Route.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Ngọa Long Cương Vũ Hầu Từ (nơi Gia Cát Lượng cày ruộng đọc sách suốt 10 năm) và tìm hiểu bia ký thư pháp Nhạc Phi chép Xuất Sư Biểu.",
      "Chiều Ngày 1: Viếng Y Thánh Từ (đền thờ và mộ Trương Trọng Cảnh), sau đó thăm Bảo tàng Đá chạm khắc thời Hán Nam Dương xem nghệ thuật phù điêu thiên văn và đời sống Hán đại.",
      "Sáng Ngày 2: Khám phá Phủ nha cổ Nam Dương (phủ nha cấp tri phủ thời Minh - Thanh bảo tồn nguyên vẹn nhất Trung Quốc) và Bảo tàng Nam Dương.",
      "Chiều Ngày 2: Di chuyển tới Xã Kỳ cổ trấn tham quan Sơn Thiểm Hội Quán với nghệ thuật chạm gỗ, chạm đá tinh xảo thời Thanh."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit Wolonggang Wuhou Temple, the traditional hermitage of Zhuge Liang, and view the carved stone stele of Yue Fei's calligraphy of the Chu Shi Biao.",
      "Day 1 Afternoon: Tour the Medical Saint Temple (shrine and tomb of Zhang Zhongjing), then explore the Nanyang Museum of Han Dynasty Stone Carvings.",
      "Day 2 Morning: Walk through the Nanyang Prefectural Yamen, China's most complete surviving Ming-Qing prefectural government complex, and visit the Nanyang Museum.",
      "Day 2 Afternoon: Travel to Sheqi Ancient Town to inspect the Shanxi-Shaanxi Guild Hall, noted for its intricate Qing wood and stone carvings."
    ],
    "signatureDishes": [
      {
        "zh": "南阳黄牛肉",
        "pinyin": "Nányáng Huángniúròu",
        "vi": "Thịt bò vàng Nam Dương hầm ngũ vị (giống bò nổi tiếng Trung Nguyên)",
        "en": "Nanyang Yellow Cattle Braised Beef cooked with aromatic spices"
      },
      {
        "zh": "方城烩面",
        "pinyin": "Fāngchéng Huìmiàn",
        "vi": "Mì hội Phương Thành nước dùng thịt cừu nấu cùng dầu ớt cừu",
        "en": "Fangcheng Braised Noodles in rich mutton broth with chili mutton oil"
      },
      {
        "zh": "镇平烧鸡",
        "pinyin": "Zhènpíng Shāojī",
        "vi": "Gà hầm thảo mộc Trấn Bình thơm mềm róc xương",
        "en": "Zhenping Spiced Braised Chicken"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Đá chạm khắc thời Hán Nam Dương (thành lập năm 1935, sớm nhất Trung Quốc về thể loại này) với hơn 2.000 phiến đá phù điêu mô tả chòm sao, Hằng Nga bay lên trăng và vũ nhạc cung đình Đông Hán; Sơn Thiểm Hội Quán tại Xã Kỳ nổi bật với đại bích chạm đá Đại Bái Điện.",
    "museumMustSeeEn": "Nanyang Museum of Han Dynasty Stone Carvings (founded in 1935 as China's oldest museum of its kind) holds over 2,000 relief slabs depicting constellations, Chang'e ascending to the moon, and Han banquets; the Shanxi-Shaanxi Guild Hall in Sheqi showcases monumental Qing stone and wood carvings.",
    "vietnamConnectionVi": "Tác phẩm Thương Hàn Tạp Bệnh Luận của Trương Trọng Cảnh tại Nam Dương là một trong những bộ y thư kinh điển đặt nền móng cho Đông y Việt Nam, được danh y Tuệ Tĩnh và Hải Thượng Lãn Ông Lê Hữu Trác trích dẫn, biện chứng và vận dụng rộng rãi trong Hải Thượng Y Tông Tâm Lĩnh. Bên cạnh đó, hình tượng Gia Cát Lượng tại Ngọa Long Cương qua Tam Quốc Diễn Nghĩa có sức ảnh hưởng rộng rãi trong văn học và nghệ thuật tuồng chèo Việt Nam."
  },
  {
    "id": "city-09-baoding",
    "nameZh": "保定",
    "pinyin": "Bǎodìng",
    "hanViet": "Bảo Định",
    "nameVi": "Bảo Định",
    "nameEn": "Baoding",
    "provinceId": "hebei",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "保定东站",
        "stationNameEn": "Baoding East Railway Station",
        "keyLines": [
          "Jingguang HSR (京广高铁)",
          "Jinbao Railway (津保铁路)"
        ],
        "travelMinFromHub": 41
      }
    ],
    "historicalRoleVi": "Bảo Định nằm ở phía tây nam Bắc Kinh, tên gọi mang hàm ý bảo vệ đại đô và ổn định thiên hạ, giữ chức năng cửa ngõ phía nam kinh kỳ từ thời Bắc Tống, Nguyên đến Minh - Thanh. Trong hơn 240 năm dưới triều Thanh (từ thời Ung Chính đến năm 1911), Bảo Định là trị sở của Tổng đốc Trực Lệ, cơ quan hành chính cấp tỉnh đứng đầu cả nước với các nhân vật lịch sử như Tăng Quốc Phiên, Lý Hồng Chương và Viên Thế Khải từng đảm nhiệm. Đầu thế kỷ 20, Trường Quân sự Lục quân Bảo Định trở thành học viện quân sự cận đại quy mô lớn đầu tiên của Trung Quốc, đào tạo hơn 10.000 sĩ quan. Khu vực Bảo Định còn bao gồm Thanh Tây Lăng (quần thể lăng mộ 4 hoàng đế nhà Thanh tại huyện Dịch) và di chỉ lăng mộ Vương hầu Trung Sơn thời Tây Hán tại Mãn Thành.",
    "historicalRoleEn": "Positioned southwest of Beijing, Baoding served as the southern defensive gateway to the imperial capital from the Northern Song and Yuan through the Ming and Qing dynasties. For over 240 years under the Qing, it housed the Zhili Governor-General's Office, the empire's highest-ranking provincial administration led by figures such as Zeng Guofan, Li Hongzhang, and Yuan Shikai. In the early twentieth century, the Baoding Military Academy became China's first major modern military college, training over 10,000 officers. Baoding's surrounding counties also hold the UNESCO-listed Western Qing Tombs and the Western Han Mancheng tombs.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Phủ Tổng đốc Trực Lệ (tòa nha môn cấp tỉnh bảo tồn nguyên vẹn nhất thời Thanh) và đi bộ sang Cổ Liên Hoa Trì (vườn lâm viên học thuật từ thời Nguyên - Thanh).",
      "Chiều Ngày 1: Dạo Phố Tây Đại Nhai (phố thương mại kiến trúc dân quốc và cuối Thanh), thăm Đại Từ Các xây từ thời Nguyên và Bảo tàng Trường Quân sự Bảo Định.",
      "Sáng Ngày 2: Di chuyển tới huyện Mãn Thành tham quan Lăng mộ Hán Mãn Thành (mộ Trung Sơn Tĩnh Vương Lưu Thắng và Đậu Quán trên vách núi Lăng Sơn).",
      "Chiều Ngày 2: Khám phá quần thể Thanh Tây Lăng tại huyện Dịch (Thái Lăng của Ung Chính và Sùng Lăng của Quang Tự) hoặc ghé hồ Bạch Dương Điến."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Zhili Governor-General's Office, China's best-preserved Qing provincial government complex, then walk next door to the Ancient Lotus Pond garden.",
      "Day 1 Afternoon: Stroll along historic West Street, visit the Yuan-era Daci Pavilion, and explore the Baoding Military Academy Memorial Hall.",
      "Day 2 Morning: Travel to Mancheng District to enter the rock-cut Western Han Tombs of Prince Liu Sheng and Consort Dou Wan inside Lingshan Mountain.",
      "Day 2 Afternoon: Visit the Western Qing Tombs in Yi County (including Emperor Yongzheng's Tailing and Emperor Guangxu's Chongling) or explore Baiyangdian Lake."
    ],
    "signatureDishes": [
      {
        "zh": "驴肉火烧",
        "pinyin": "Lǘròu Huǒshāo",
        "vi": "Bánh nướng giòn kẹp thịt lừa hầm (Lư nhục hỏa thiêu Bảo Định)",
        "en": "Baoding Donkey Burger (crispy round baked flatbread stuffed with braised donkey meat)"
      },
      {
        "zh": "保定槐茂酱菜",
        "pinyin": "Bǎodìng Huáimào Jiàngcài",
        "vi": "Dưa muối tương Hòe Mậu truyền thống từ năm 1671",
        "en": "Huaimao Fermented Pickled Vegetables (heritage brand since 1671)"
      },
      {
        "zh": "直隶官府菜（李鸿章烩菜）",
        "pinyin": "Lǐ Hóngzhāng Huìcài",
        "vi": "Món hầm thập cẩm Lý Hồng Chương thuộc ẩm thực Quan phủ Trực Lệ",
        "en": "Li Hongzhang Hodgepodge Stew (signature Zhili Official Cuisine)"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Phủ Tổng đốc Trực Lệ với hệ thống đại đường, công văn và ấn tín thời Thanh; di chỉ Lăng mộ Hán Mãn Thành (nơi phát hiện Kim Lũ Ngọc Y và Đèn Trường Tín Cung hiện trưng bày tại Bảo tàng Hà Bắc) cùng Bảo tàng Cổ Liên Hoa Trì lưu giữ hơn 200 bia đá thư pháp cổ.",
    "museumMustSeeEn": "The Zhili Governor-General's Office Museum displays Qing administrative halls and archives; the Mancheng Han Tombs site exhibits the rock-cut burial chambers where the Jade Burial Suits and Changxin Palace Lamp were unearthed; Ancient Lotus Pond holds over 200 classical calligraphy steles.",
    "vietnamConnectionVi": "Trong lịch sử ngoại giao cận đại cuối thế kỷ 19, Lý Hồng Chương khi giữ chức Tổng đốc Trực Lệ tại Bảo Định là nhân vật trực tiếp đàm phán và ký kết các điều ước với Pháp liên quan đến tình hình Bắc Kỳ và chủ quyền Đại Nam (như Hòa ước Thiên Tân 1885). Ngoài ra, học thuyết quân sự cận đại từ Trường Quân sự Bảo Định cũng có ảnh hưởng gián tiếp đến một số sĩ quan và nhà hoạt động cách mạng vùng Đông Á đầu thế kỷ 20."
  },
  {
    "id": "city-10-zhengding",
    "nameZh": "正定",
    "pinyin": "Zhèngdìng",
    "hanViet": "Chính Định",
    "nameVi": "Chính Định",
    "nameEn": "Zhengding",
    "provinceId": "hebei",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "正定机场站",
        "stationNameEn": "Zhengding Airport Railway Station",
        "keyLines": [
          "Jingguang HSR (京广高铁)"
        ],
        "travelMinFromHub": 65
      }
    ],
    "historicalRoleVi": "Chính Định cổ gọi là Thường Sơn và Chân Định, nằm phía bắc sông Hô Đà gần Thạch Gia Trang, từng hợp cùng Bắc Kinh và Bảo Định tạo thành Bắc phương Tam Hùng Trấn. Nơi đây là quê hương của Triệu Đà (người lập nước Nam Việt), danh tướng Triệu Vân thời Tam Quốc và thiền sư Lâm Tế Nghĩa Huyền (tổ sư sáng lập dòng Thiền Lâm Tế tại chùa Lâm Tế thế kỷ 9). Kiến trúc sư Lương Tư Thành từng ca ngợi Chính Định là bảo tàng kiến trúc cổ ngoài trời nhờ sở hữu Cửu Lâu Tứ Tháp Bát Đại Tự, quy tụ đủ các công trình gỗ, gạch và tháp Phật giáo từ thời Đường, Ngũ Đại, Bắc Tống, Kim, Nguyên đến Minh - Thanh trong một không gian huyện thành gọn gàng.",
    "historicalRoleEn": "Historically known as Changshan and Zhending north of the Hutuo River near Shijiazhuang, Zhengding formed one of northern China's three major garrison towns alongside Beijing and Baoding. It is the ancestral birthplace of Zhao Tuo (founder of Nanyue), Three Kingdoms general Zhao Yun, and ninth-century Zen master Linji Yixuan, founder of the Linji (Rinzai) school of Chan Buddhism. Architectural historian Liang Sicheng praised Zhengding as an open-air museum of ancient Chinese architecture, preserving nine historic pavilions, four pagodas, and eight major monasteries spanning the Tang through Qing dynasties.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Dành trọn buổi sáng khám phá Long Hưng Tự (Đại Phật Tự) chiêm ngưỡng điện Ma Ni thời Bắc Tống, tượng Quan Âm đồng cao 21,3 m và bia Long Tạng Tự thời Tùy năm 586.",
      "Chiều Ngày 1: Thăm cụm Tứ Tháp gồm Lăng Tiêu Tháp (chùa Thiên Ninh), Hoa Tháp (chùa Quảng Huệ), Trừng Linh Tháp (chùa Lâm Tế) và Tu Di Tháp (chùa Khai Nguyên).",
      "Sáng Ngày 2: Tham quan Văn Miếu Chính Định (nơi có Đại Thành Điện kết cấu gỗ thời Ngũ Đại), Huyện Văn Miếu và Bảo tàng Chính Định.",
      "Chiều Ngày 2: Ghé Dinh Quốc Công Vinh Quốc Phủ (phim trường Hồng Lâu Mộng 1987) và lên Tường thành Nam Môn Chính Định ngắm hoàng hôn và đèn lồng đêm."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Spend the morning at Longxing Monastery studying the Northern Song Mani Hall, the 21.3-meter bronze Guanyin statue, and the 586 CE Sui-era Longzang Temple Stele.",
      "Day 1 Afternoon: Tour Zhengding's Four Pagodas: Lingxiao Pagoda (Tianning Temple), Hua Pagoda (Guanghui Temple), Chengling Pagoda (Linji Temple), and Xumi Pagoda (Kaiyuan Temple).",
      "Day 2 Morning: Visit the Zhengding Confucian Temple to see its Five Dynasties Dacheng Hall, followed by the Zhengding Museum.",
      "Day 2 Afternoon: Walk through Rongguo Mansion (built for the 1987 television adaptation of Dream of the Red Chamber) and climb the South Gate of the Ancient City Wall at dusk."
    ],
    "signatureDishes": [
      {
        "zh": "正定八大碗",
        "pinyin": "Zhèngdìng Bādàwǎn",
        "vi": "Bát đại oản Chính Định (8 bát thịt hầm hấp truyền thống)",
        "en": "Zhengding Eight Great Bowls (eight traditional steamed meat dishes)"
      },
      {
        "zh": "正定崩肝",
        "pinyin": "Zhèngdìng Bēnggān",
        "vi": "Gan bò kho khô Chính Định cắt lát mỏng ăn nguội",
        "en": "Zhengding Spiced Braised Beef Liver served thinly sliced"
      },
      {
        "zh": "马家卤鸡",
        "pinyin": "Mǎjiā Lǔjī",
        "vi": "Gà kho thảo mộc Mã Gia (ẩm thực Hồi giáo truyền thống từ thời Thanh)",
        "en": "Ma Family Spiced Braised Chicken (Qing-era Halal heritage dish)"
      }
    ],
    "museumMustSeeVi": "Long Hưng Tự lưu giữ tượng Quan Âm nghìn mắt nghìn tay bằng đồng đúc năm 971 cao 21,3 mét, tượng Ngũ Thái Huyền Tố Đảo Tọa Quan Âm thời Minh và bia Long Tạng Tự thời Tùy (được Khang Hữu Vi đánh giá là đệ nhất khải thư); chùa Khai Nguyên bảo tồn bia cự thạch Bì Hưu nặng 107 tấn thời Hậu Đường.",
    "museumMustSeeEn": "Longxing Monastery houses the 21.3-meter bronze Thousand-Armed Guanyin cast in 971 CE, the Ming-era colorful clay Seated Guanyin facing north, and the 586 CE Longzang Temple Stele; Kaiyuan Temple preserves a 107-ton stone bixi tortoise base from the Later Tang Dynasty.",
    "vietnamConnectionVi": "Chính Định có hai sợi dây liên hệ sử học và tôn giáo trực tiếp với Việt Nam: thứ nhất, đây là quê hương của Triệu Đà (người huyện Chân Định), nhân vật lập nước Nam Việt và gắn liền với giai đoạn lịch sử Cổ Loa thế kỷ 2 TCN; thứ hai, chùa Lâm Tế tại Chính Định là tổ đình của Thiền phái Lâm Tế, dòng thiền có sức lan tỏa mạnh mẽ tại Đàng Trong và Đàng Ngoài từ thế kỷ 17 đến ngày nay thông qua các thiền sư Nguyên Thiều, Liễu Quán và Chuyết Công."
  },
  {
    "id": "city-11-qufu",
    "nameZh": "曲阜",
    "pinyin": "Qūfù",
    "hanViet": "Khúc Phụ",
    "nameVi": "Khúc Phụ",
    "nameEn": "Qufu",
    "provinceId": "shandong",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "曲阜东站",
        "stationNameEn": "Qufu East Railway Station",
        "keyLines": [
          "Jinghu HSR (京沪高铁)",
          "Rilan HSR (日兰高铁)"
        ],
        "travelMinFromHub": 32
      }
    ],
    "historicalRoleVi": "Khúc Phụ nằm ở tây nam tỉnh Sơn Đông, từng là đô thành nước Lỗ suốt hơn 800 năm thời Tây Chu, Xuân Thu và Chiến Quốc (do Chu Công Đán lập phong quốc) và là quê hương của Khổng Tử (551-479 TCN), người đặt nền móng cho hệ thống tư tưởng Nho giáo Đông Á. Từ thời Hán Vũ Đế độc tôn Nho thuật, các triều đại Hán, Đường, Tống, Nguyên, Minh, Thanh liên tục mở rộng quần thể Tam Khổng gồm Khổng Miếu (tế lễ), Khổng Phủ (phủ đệ Diễn Thánh Công) và Khổng Lâm (nghĩa trang gia tộc họ Khổng kéo dài hơn 2.400 năm). Năm 1994, quần thể Tam Khổng được UNESCO ghi danh Di sản Thế giới, trở thành trung tâm nghiên cứu kinh điển Nho học và lễ nhạc truyền thống quy mô nhất Trung Quốc.",
    "historicalRoleEn": "Located in southwestern Shandong, Qufu served as the capital of the State of Lu for over 800 years from the Western Zhou through the Warring States period and is the birthplace of Confucius (551-479 BCE). After Emperor Wu of Han elevated Confucianism to state orthodoxy, successive dynasties expanded the Three Confucian Sites (San Kong): the Temple of Confucius for state rituals, the Kong Family Mansion for the Dukes Yansheng, and the Cemetery of Confucius spanning more than 2,400 years of family burials. Inscribed as a UNESCO World Heritage Site in 1994, Qufu remains the primary institutional center of Confucian scholarship and ritual architecture.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Dự nghi lễ khai thành tại Vạn Nhận Cung Tường, sau đó tham quan Khổng Miếu (Hạnh Đàn, Đại Thành Điện với 10 cột đá chạm rồng cuộn và khu bia đá Hán Ngụy).",
      "Chiều Ngày 1: Khám phá Khổng Phủ (Diễn Thánh Công Phủ) tìm hiểu nếp sống gia tộc họ Khổng qua các triều Minh - Thanh, tiếp đó thăm Khổng Lâm.",
      "Sáng Ngày 2: Tham quan Bảo tàng Khổng Tử (thiết kế bởi kiến trúc sư Ngô Lương Dung) với hàng trăm nghìn hồ sơ lưu trữ Khổng Phủ và đồ tế lễ thời Thương - Chu.",
      "Chiều Ngày 2: Di chuyển tới Thánh Cảnh Ni Sơn (nơi tương truyền Khổng Tử ra đời) thăm Đại Học Đường và xem chương trình lễ nhạc Kim Thanh Ngọc Chấn."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Attend the morning gate-opening ceremony at Wanren Wall, then tour the Temple of Confucius including the Apricot Pavilion, Dacheng Hall's ten dragon-carved stone pillars, and the Han-Wei stele forest.",
      "Day 1 Afternoon: Walk through the Kong Family Mansion to see the administrative and residential courtyards of the Dukes Yansheng, followed by the Cemetery of Confucius.",
      "Day 2 Morning: Explore the Confucius Museum, housing Ming-Qing Kong Family Archives and Shang-Zhou ritual bronzes.",
      "Day 2 Afternoon: Travel to Nishan Sacred Land, the traditional birthplace of Confucius, to visit the Great Learning Hall and attend the ritual music performance."
    ],
    "signatureDishes": [
      {
        "zh": "孔府豆腐",
        "pinyin": "Kǒngfǔ Dòufu",
        "vi": "Đậu phụ Khổng Phủ om nước dùng gà (ẩm thực Phủ đệ họ Khổng)",
        "en": "Kong Family Braised Tofu simmered in clear chicken broth"
      },
      {
        "zh": "诗礼银杏",
        "pinyin": "Shīlǐ Yínxìng",
        "vi": "Bạch quả ninh đường phèn mật ong (Thi Lễ Ngân Hạnh)",
        "en": "Poetry-and-Ritual Candied Ginkgo Nuts"
      },
      {
        "zh": "曲阜熏豆腐",
        "pinyin": "Qūfù Xūn Dòufu",
        "vi": "Đậu phụ hun khói mùn cưa gỗ bách Khúc Phụ",
        "en": "Qufu Cypress-Smoked Tofu"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Khổng Tử lưu giữ bộ Thập Cúng (10 món tế khí bằng đồng mạ men thời Càn Long), hơn 300.000 hồ sơ gốc Khổng Phủ thời Minh - Thanh, đồ đồng nước Lỗ thời Thương - Chu và các bản khắc gỗ Tứ Thư Ngũ Kinh; tại Khổng Miếu có bộ bia đá chữ lệ thời Hán (Ất Dĩnh Bi, Lễ Khí Bi, Sử Thần Bi).",
    "museumMustSeeEn": "The Confucius Museum holds the Qing Qianlong Ten Ritual Vessels, over 300,000 original Ming-Qing Kong Family Archives, Shang-Zhou State of Lu bronzes, and early woodblocks of the Four Books; the Temple of Confucius preserves famous Han clerical-script steles including the Yiying and Liqi steles.",
    "vietnamConnectionVi": "Hệ thống kiến trúc và lễ chế của Khổng Miếu Khúc Phụ là khuôn mẫu trực tiếp cho Văn Miếu - Quốc Tử Giám Thăng Long (lập năm 1070 dưới triều Lý Thánh Tông) cũng như Văn Miếu Huế thời Nguyễn. Hơn một thiên niên kỷ khoa cử Nho học Việt Nam với các bậc danh nho như Chu Văn An, Nguyễn Trãi, Lê Quý Đôn đều lấy kinh điển xuất phát từ nước Lỗ - Khúc Phụ làm chuẩn mực đạo đức và trị quốc."
  },
  {
    "id": "city-12-taian",
    "nameZh": "泰安",
    "pinyin": "Tàiān",
    "hanViet": "Thái An",
    "nameVi": "Thái An",
    "nameEn": "Tai'an",
    "provinceId": "shandong",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "泰安站",
        "stationNameEn": "Tai'an Railway Station",
        "keyLines": [
          "Jinghu HSR (京沪高铁)"
        ],
        "travelMinFromHub": 17
      }
    ],
    "historicalRoleVi": "Thái An hình thành dưới chân Đông Nhạc Thái Sơn, ngọn núi đứng đầu Ngũ Nhạc Trung Quốc với ý nghĩa Quốc Thái Dân An. Từ thời Tần Thủy Hoàng năm 219 TCN, Hán Vũ Đế, Đường Cao Tông, Đường Huyền Tông, Tống Chân Tông đến Khang Hi và Càn Long thời Thanh, 12 vị hoàng đế đã đích thân lên Thái Sơn cử hành đại lễ Phong Thiền tế trời đất để xác lập tính chính danh thiên mệnh. Dưới chân núi, Đại Miếu là quần thể tế tự thần Đông Nhạc có quy mô điện đường cung đình ngang hàng Cố Cung Bắc Kinh và Khổng Miếu Khúc Phụ. Trên địa bàn Thái An còn có di chỉ văn hóa Đại Vấn Khẩu (niên đại 4300-2500 TCN), một mắt xích quan trọng của văn minh tiền sử hạ du Hoàng Hà. Năm 1987, Thái Sơn trở thành Di sản Thế giới hỗn hợp (thiên nhiên và văn hóa) đầu tiên của Trung Quốc.",
    "historicalRoleEn": "Tai'an grew at the southern foot of Mount Tai (Taishan), the foremost of China's Five Great Mountains whose name signifies national peace and stability. Beginning with Qin Shi Huang in 219 BCE and continuing through Emperor Wu of Han, Tang emperors Gaozong and Xuanzong, Song Emperor Zhenzong, and Qing emperors Kangxi and Qianlong, twelve monarchs ascended Mount Tai to conduct Fengshan sacrifices legitimizing imperial rule. At the base stands Dai Temple, an imperial shrine complex rivaling the Forbidden City in palace architecture. Tai'an also contains the Neolithic Dawenkou culture type-site (4300-2500 BCE), and Mount Tai became China's first mixed natural and cultural UNESCO World Heritage Site in 1987.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Đại Miếu (cổng Chính Dương Môn, Thiên Huống Điện với bích họa Đông Nhạc Đại Đế xuất tuần thời Tống và rừng bia đá Tần - Hán).",
      "Chiều Ngày 1: Bắt đầu hành trình chinh phục Thái Sơn từ Hồng Môn hoặc đi xe trung chuyển lên Trung Thiên Môn, leo 18 khúc quanh (Thập Bát Bàn) qua Nam Thiên Môn, nghỉ đêm trên đỉnh ngắm hoàng hôn.",
      "Sáng Ngày 2: Đón bình minh tại Nhật Quan Phong, thăm Ngọc Hoàng Đỉnh (1.545 m), Bích Hà Từ và Vô Tự Bi thời Hán, sau đó đi cáp treo xuống núi.",
      "Chiều Ngày 2: Tham quan Bảo tàng Di chỉ Đại Vấn Khẩu ở phía nam thành phố tìm hiểu gốm cổ 6.000 năm trước khi ra ga Thái An."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Explore Dai Temple, including Zhengyang Gate, Tiankuang Hall with its Song-era mural of the Mount Tai Deity's procession, and the Qin-Han stele courtyards.",
      "Day 1 Afternoon: Begin the Mount Tai ascent from Red Gate or take the shuttle to Mid-Heaven Gate, climb the Eighteen Bends to South Heaven Gate, and stay near the summit for sunset.",
      "Day 2 Morning: Watch sunrise at Sun-Viewing Peak, visit Jade Emperor Peak (1,545 m), Azure Cloud Temple, and the Wordless Stele, then descend by cable car.",
      "Day 2 Afternoon: Visit the Dawenkou Archaeological Site Museum south of the city to examine 6,000-year-old Neolithic pottery before departing from Tai'an Station."
    ],
    "signatureDishes": [
      {
        "zh": "泰山三美",
        "pinyin": "Tàishān Sānměi",
        "vi": "Thái Sơn Tam Mỹ (canh cải thảo, đậu phụ và nước suối Thái Sơn)",
        "en": "Three Beauties of Mount Tai (napa cabbage and tofu simmered in mountain spring water)"
      },
      {
        "zh": "泰安煎饼卷大葱",
        "pinyin": "Tàiān Jiānbǐng Juǎn Dàcōng",
        "vi": "Bánh tráng kê ngũ cốc cuốn hành barô chấm tương ngọt",
        "en": "Tai'an Millet Crepe rolled with sweet scallion and fermented bean paste"
      },
      {
        "zh": "泰山赤鳞鱼",
        "pinyin": "Tàishān Chìlínyú",
        "vi": "Cá vảy đỏ Thái Sơn hấp gừng hành (đặc sản suối núi)",
        "en": "Steamed Mount Tai Red-Scale Mountain Fish"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Thái An (nằm ngay trong khuôn viên Đại Miếu) lưu giữ hai mảnh Tần Khắc Thạch năm 209 TCN do Lý Tư viết chữ tiểu triện, bích họa Khải Tất Hồi Loan Đồ dài 62 mét thời Bắc Tống, cùng bộ Trầm Hương Sư Tử, Ngọc Khuê và Hồ Lô Ôn Lương thời Thanh.",
    "museumMustSeeEn": "The Tai'an Museum inside Dai Temple preserves two fragments of the 209 BCE Qin Dynasty Stele inscribed by Li Si in Small Seal script, the 62-meter Northern Song mural in Tiankuang Hall, and three Qing imperial treasures (jade tablet, agarwood lion, and warm-cool jade vessel).",
    "vietnamConnectionVi": "Trong thơ ca cổ điển và thành ngữ Việt Nam, hình ảnh Thái Sơn (như câu Công cha như núi Thái Sơn) đã trở thành biểu tượng quen thuộc về sự vững chãi và đạo hiếu. Bên cạnh đó, nghi lễ tế Nam Giao của các triều đại Lý, Trần, Lê, Nguyễn tại Thăng Long và Phú Xuân có chung nguồn gốc lễ chế tế thiên địa Đông Á với truyền thống Phong Thiền tại Thái Sơn."
  },
  {
    "id": "city-13-jinan",
    "nameZh": "济南",
    "pinyin": "Jǐnán",
    "hanViet": "Tế Nam",
    "nameVi": "Tế Nam",
    "nameEn": "Jinan",
    "provinceId": "shandong",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "济南西站",
        "stationNameEn": "Jinan West Railway Station",
        "keyLines": [
          "Jinghu HSR (京沪高铁)",
          "Jizheng HSR (济郑高铁)"
        ],
        "travelMinFromHub": 85
      },
      {
        "stationZh": "济南东站",
        "stationNameEn": "Jinan East Railway Station",
        "keyLines": [
          "Jiqing HSR (济青高铁)",
          "Shiji HSR (石济客专)"
        ],
        "travelMinFromHub": 95
      }
    ],
    "historicalRoleVi": "Tế Nam là tỉnh lỵ Sơn Đông, mang tên gọi vùng đất phía nam sông Tế cổ đại và được mệnh danh là Tuyền Thành nhờ hơn 72 danh tuyền phun trào tự nhiên từ tầng đá vôi ngầm giữa lòng phố cổ. Ngoại ô phía đông Tế Nam là di chỉ Thành Tử Nhai thuộc văn hóa Long Sơn (khoảng 2500-2000 TCN), nơi phát hiện kỹ thuật gốm đen vỏ trứng siêu mỏng. Từ thời Xuân Thu (đất Lịch Hạ của nước Tề) qua thời Tống đến Minh - Thanh, Tế Nam luôn là trung tâm hành chính, giáo dục và văn học lớn, quê hương của hai bậc thầy từ khúc Tống đại là Lý Thanh Chiếu và Tân Khí Tật. Đầu thế kỷ 20, Tế Nam chủ động mở thương phụ tự khai năm 1904 dọc tuyến đường sắt Giao - Tế và Tân - Phố, tạo nên khu phố thương mại cận đại kết hợp kiến trúc Hoa - Âu.",
    "historicalRoleEn": "Jinan, the capital of Shandong Province, takes its name from its position south of the ancient Ji River and is renowned as the City of Springs for its 72 natural karst artesian springs bubbling inside the old town. To its east lies the Chengziya site of the Neolithic Longshan culture (2500-2000 BCE), famous for eggshell-thin black pottery. From the Spring and Autumn period through the Ming and Qing dynasties, Jinan served as a major provincial and literary center, producing Song ci-poetry masters Li Qingzhao and Xin Qiji. In 1904, Jinan opened a self-initiated commercial port district linked to the Jiaoji and Jinpu railways, leaving a distinct early-modern architectural quarter.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Công viên Bào Đột Tuyền (Thiên hạ đệ nhất tuyền) và Nhà tưởng niệm Lý Thanh Chiếu, sau đó đi bộ tới Ngũ Long Đàm và Hắc Hổ Tuyền xem người dân địa phương lấy nước suối.",
      "Chiều Ngày 1: Dạo phố cổ Khúc Thủy Đình Nhai và Phù Dung Nhai, đi thuyền ngắm hồ Đại Minh Hồ và lên tháp Siêu Nhiên Lâu khi lên đèn.",
      "Sáng Ngày 2: Khám phá Bảo tàng Sơn Đông tìm hiểu văn hóa Đại Vấn Khẩu, Long Sơn và nước Tề - Lỗ, sau đó thăm Thiên Phật Sơn ngắm tượng Phật tạc đá thời Tùy - Đường.",
      "Chiều Ngày 2: Tham quan khu Lão Thương Phụ (nhà cổ kiến trúc đầu thế kỷ 20) và Bảo tàng Di chỉ Thành Tử Nhai (nếu đi hướng Chương Khâu)."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit Baotu Spring Park and the Li Qingzhao Memorial Hall, then walk to Five Dragon Pool and Black Tiger Spring where residents draw fresh spring water.",
      "Day 1 Afternoon: Stroll through Qushuiting Street and Furong Street, take a boat across Daming Lake, and view Chaoran Pavilion illuminated at dusk.",
      "Day 2 Morning: Tour the Shandong Museum for Dawenkou, Longshan, and Qi-Lu artifacts, then ascend Thousand Buddha Mountain to see Sui-Tang cliff carvings.",
      "Day 2 Afternoon: Walk through the 1904 Old Commercial Port district with its early twentieth-century brick architecture, or visit the Chengziya Longshan Site Museum."
    ],
    "signatureDishes": [
      {
        "zh": "九转大肠",
        "pinyin": "Jiǔzhuǎn Dàcháng",
        "vi": "Lòng heo kho Cửu Chuyển đủ năm vị chua cay mặn ngọt đắng (Lỗ thái)",
        "en": "Nine-Turn Braised Pork Intestines (classic Lu cuisine balancing five flavors)"
      },
      {
        "zh": "糖醋黄河鲤鱼",
        "pinyin": "Tángcù Huánghé Lǐyú",
        "vi": "Cá chép Hoàng Hà chiên xù tạo dáng uốn cong sốt chua ngọt",
        "en": "Sweet-and-Sour Yellow River Carp sculpted in a leaping arc"
      },
      {
        "zh": "把子肉",
        "pinyin": "Bǎziròu",
        "vi": "Thịt ba chỉ buộc lạt kho xì dầu Tế Nam ăn kèm cơm trắng",
        "en": "Jinan Bazirou (thick-cut soy-braised pork belly tied with rush grass)"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Sơn Đông lưu giữ chén gốm đen vỏ trứng văn hóa Long Sơn dày chỉ 0,2-0,5 mm, bộ binh pháp Tôn Tử và Tôn Tẫn viết trên thẻ tre Ngân Tước Sơn thời Tây Hán, đại phủ đồng Á Sửu Việt thời Thương và mũ cửu lưu của Lỗ Vương Chu Đàn thời Minh.",
    "museumMustSeeEn": "The Shandong Museum exhibits 0.2-mm-thick Longshan eggshell black pottery goblets, Western Han bamboo slips of Sun Tzu's Art of War and Sun Bin's Military Methods from Yinqueshan, the Shang bronze Yachou battle-axe, and the Ming Prince of Lu ceremonial crown.",
    "vietnamConnectionVi": "Tác phẩm Binh pháp Tôn Tử (với bản thẻ tre cổ nhất phát hiện tại Sơn Đông và lưu giữ tại Bảo tàng Sơn Đông, Tế Nam) được nghiên cứu sâu rộng trong lịch sử quân sự Việt Nam. Trong lĩnh vực giáo dục và thương mại hiện đại, Đại học Sơn Đông tại Tế Nam là một trong những trường tiếp nhận đông lưu học sinh Việt Nam theo học ngành Hán ngữ, kinh tế và kỹ thuật."
  },
  {
    "id": "city-14-qingdao",
    "nameZh": "青岛",
    "pinyin": "Qīngdǎo",
    "hanViet": "Thanh Đảo",
    "nameVi": "Thanh Đảo",
    "nameEn": "Qingdao",
    "provinceId": "shandong",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "青岛北站",
        "stationNameEn": "Qingdao North Railway Station",
        "keyLines": [
          "Jiqing HSR (济青高铁)",
          "Qingyan Railway (青盐铁路)"
        ],
        "travelMinFromHub": 100
      },
      {
        "stationZh": "青岛站",
        "stationNameEn": "Qingdao Railway Station",
        "keyLines": [
          "Jiaoji Passenger Railway (胶济客专)"
        ],
        "travelMinFromHub": 115
      }
    ],
    "historicalRoleVi": "Thanh Đảo nằm trên bờ nam bán đảo Sơn Đông hướng ra Hoàng Hải, có lịch sử hàng hải từ thời Tề - Hán với thương cảng Lang Gia và núi Lao Sơn, một trong những thánh địa Đạo giáo Toàn Chân ven biển nổi tiếng. Từ năm 1891, triều Thanh cho xây dựng cầu cảng Trạm Kiều và đồn trú quân sự tại Giao Áo. Giai đoạn Đức thuê tô giới (1898-1914) đã định hình bố cục đô thị hiện đại đầu tiên của Thanh Đảo với hệ thống thoát nước ngầm, ga đường sắt Giao - Tế, nhà máy bia Thanh Đảo (1903) và quần thể biệt thự mái ngói đỏ tường vàng dọc vịnh Giao Châu. Sự kiện tranh chấp chủ quyền Thanh Đảo tại Hội nghị Hòa bình Paris năm 1919 là ngòi nổ trực tiếp dẫn đến Phong trào Ngũ Tứ tại Trung Quốc. Ngày nay, Thanh Đảo là cảng container nước sâu hàng đầu Đông Bắc Á và trung tâm công nghiệp đóng tàu, điện gia dụng.",
    "historicalRoleEn": "Positioned on the southern coast of the Shandong Peninsula facing the Yellow Sea, Qingdao traces its maritime roots to the ancient Qi-Han port of Langya and Mount Lao, a coastal center of Quanzhen Daoism. After the Qing court established a naval garrison and built Zhanqiao Pier in 1891, the German leasehold period (1898-1914) laid out the city's modern urban grid, underground drainage, the Jiaoji Railway terminus, Tsingtao Brewery (1903), and red-tiled European villas overlooking Jiaozhou Bay. Disputes over Qingdao's sovereignty at the 1919 Paris Peace Conference directly sparked China's May Fourth Movement. Today, Qingdao operates one of East Asia's largest deep-water container ports.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Cầu cảng Trạm Kiều (biểu tượng từ năm 1891), Nhà thờ Thiên Chúa giáo đường Chiết Giang, Công viên Đồi Tín Hiệu ngắm toàn cảnh mái ngói đỏ và Dinh Toàn quyền Đức cũ.",
      "Chiều Ngày 1: Dạo khu Bát Đại Quan với kiến trúc biệt thự đa phong cách châu Âu (Hoa Thạch Lâu, Công Chúa Lâu), đi bộ ra Quảng trường Ngũ Tứ và Trung tâm Thuyền buồm Olympic.",
      "Sáng Ngày 2: Khám phá Bảo tàng Bia Thanh Đảo tại nhà máy gạch đỏ năm 1903 thưởng thức bia tươi nguyên bản, sau đó ghé Phố văn hóa Đại Học Lộ và Bảo tàng Nghệ thuật Thanh Đảo.",
      "Chiều Ngày 2: Di chuyển ra danh thắng Lao Sơn ven biển thăm Thái Thanh Cung (đạo quán cổ hơn 2.000 năm) và ngắm cảnh núi sát biển."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Walk out onto Zhanqiao Pier (built in 1891), visit St. Michael's Cathedral, climb Signal Hill Park for panoramic views of the red-tiled old town, and tour the former German Governor's Residence.",
      "Day 1 Afternoon: Stroll through the Badaguan historic villa quarter (Huashi Villa and Princess Villa), then continue along the waterfront to May Fourth Square and the Olympic Sailing Center.",
      "Day 2 Morning: Tour the Tsingtao Beer Museum inside the original 1903 red-brick brewery for fresh unfiltered beer tastings, followed by University Road and the Qingdao Art Museum.",
      "Day 2 Afternoon: Head east to coastal Mount Lao (Laoshan) to visit Taiqing Palace, a Daoist complex with over two millennia of history overlooking the Yellow Sea."
    ],
    "signatureDishes": [
      {
        "zh": "辣炒蛤蜊",
        "pinyin": "Làchǎo Gélí",
        "vi": "Ngao xào cay tỏi ớt ăn kèm bia tươi Thanh Đảo",
        "en": "Spicy Stir-Fried Clams paired with fresh Tsingtao draft beer"
      },
      {
        "zh": "海肠捞饭",
        "pinyin": "Hǎicháng Lāofàn",
        "vi": "Cơm chan sốt trùng biển xào hẹ và thịt băm kiểu Giao Đông",
        "en": "Sea-Cucumber-Worm (Urechis) Gravy over Steamed Rice with chives"
      },
      {
        "zh": "鲅鱼水饺",
        "pinyin": "Bàyú Shuǐjiǎo",
        "vi": "Sủi cảo nhân cá thu tươi Giao Đông cỡ lớn",
        "en": "Jiaodong Spanish Mackerel Boiled Dumplings"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Bia Thanh Đảo trưng bày dây chuyền sản xuất bia bằng đồng của Đức từ đầu thế kỷ 20 và hệ thống hầm lên men cổ; Bảo tàng Thành phố Thanh Đảo lưu giữ hai tượng Phật đá cao lớn thời Bắc Ngụy và ấn ngọc thời Minh; Bảo tàng Hải quân Trung Quốc trưng bày tàu ngầm và khu trục hạm lịch sử.",
    "museumMustSeeEn": "The Tsingtao Beer Museum preserves early twentieth-century German copper brewing kettles and historic fermentation cellars; the Qingdao Municipal Museum holds two monumental Northern Wei stone Buddha statues and Ming jade seals; the Chinese Navy Museum displays decommissioned naval vessels.",
    "vietnamConnectionVi": "Cảng Thanh Đảo là một trong những cảng biển đối tác vận tải container trực tiếp lớn nhất kết nối với Cảng Hải Phòng, Cảng Cái Mép - Thị Vải và Cảng Cát Lái, trung chuyển lượng lớn thiết bị điện tử, nguyên phụ liệu dệt may và nông thủy sản giữa Sơn Đông và Việt Nam. Đồng thời, các tập đoàn công nghiệp gốc Thanh Đảo như Haier (Aqua), Hisense và Sailun đã đầu tư nhà máy sản xuất quy mô lớn tại Việt Nam."
  },
  {
    "id": "city-15-handan",
    "nameZh": "邯郸",
    "pinyin": "Hándān",
    "hanViet": "Hàm Đan",
    "nameVi": "Hàm Đan",
    "nameEn": "Handan",
    "provinceId": "hebei",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "邯郸东站",
        "stationNameEn": "Handan East Railway Station",
        "keyLines": [
          "Jingguang HSR (京广高铁)"
        ],
        "travelMinFromHub": 115
      }
    ],
    "historicalRoleVi": "Hàm Đan nằm ở cực nam tỉnh Hà Bắc, là một trong số hiếm đô thị Trung Quốc giữ nguyên tên gọi suốt hơn 3.100 năm không đổi kể từ thời Thương - Chu. Năm 386 TCN, Triệu Kính Hầu dời đô về Hàm Đan, đưa nơi đây trở thành đô thành cường thịnh của nước Triệu suốt 158 năm thời Chiến Quốc, gắn liền với cuộc cải cách Hồ phục kỵ xạ của Triệu Vũ Linh Vương và nơi sinh của Tần Thủy Hoàng Doanh Chính năm 259 TCN. Hàm Đan còn được gọi là Kinh đô Thành ngữ Trung Quốc vì có hơn 1.500 thành ngữ cổ điển bắt nguồn từ lịch sử vùng đất này như Hàm Đan học bộ, Phụ kinh thỉnh tội, Hoàn bích quy Triệu và Hoàng Lương nhất mộng. Trên địa bàn Hàm Đan còn có quần thể hang đá Hưởng Đường Sơn thời Bắc Tề và di chỉ lò gốm Từ Châu Diêu.",
    "historicalRoleEn": "Situated in southernmost Hebei, Handan is among the rare Chinese cities that have kept the exact same name for over 3,100 years since the Shang and Zhou eras. From 386 BCE, it served for 158 years as the capital of the Warring States State of Zhao, witnessing King Wuling's cavalry reforms and the birth of Qin Shi Huang in 259 BCE. Handan is celebrated as China's Capital of Idioms, originating more than 1,500 classical expressions such as Returning the Jade Intact to Zhao and Carrying Thorns to Ask Forgiveness. Its jurisdiction also encompasses the Northern Qi Xiangtangshan Grottoes and the historic Cizhou porcelain kilns.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Bảo tàng Hàm Đan tìm hiểu văn hóa Từ Sơn 8.000 năm, đồ đồng nước Triệu và hệ thống gốm vẽ mực đen trắng Từ Châu Diêu.",
      "Chiều Ngày 1: Lên Võ Linh Tùng Đài (nơi Triệu Vũ Linh Vương duyệt quân kỵ xạ), dạo ngõ Hồi Xa Hạng (điển tích Lạn Tương Như nhường đường Liêm Pha) và thăm Công viên Di chỉ Thành Vương Triệu.",
      "Sáng Ngày 2: Di chuyển tới khu Phong Phong tham quan Hang đá Hưởng Đường Sơn (Bắc Hưởng Đường và Nam Hưởng Đường) chiêm ngưỡng nghệ thuật tạc tượng thời Bắc Tề.",
      "Chiều Ngày 2: Ghé Thành cổ Quảng Phủ (thủy thành cổ bao quanh bởi hào sen và là cái nôi của Thái Cực Quyền phái Dương - phái Võ) trước khi quay lại trung tâm."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit the Handan Museum to explore the 8,000-year-old Cishan Neolithic culture, State of Zhao bronzes, and black-and-white painted Cizhou ceramics.",
      "Day 1 Afternoon: Climb Wuling Congtai Pavilion where King Wuling reviewed his cavalry, walk down Huiche Alley (site of Lin Xiangru yielding to Lian Po), and tour the Zhao King City Ruins.",
      "Day 2 Morning: Travel to Fengfeng Mining District to explore the Northern Qi Xiangtangshan Buddhist Grottoes (North and South caves).",
      "Day 2 Afternoon: Visit Guangfu Ancient Town, a moated Ming-Qing walled town surrounded by wetlands and revered as the birthplace of Yang and Wu styles of Tai Chi."
    ],
    "signatureDishes": [
      {
        "zh": "永年驴肉香肠",
        "pinyin": "Yǒngnián Lǘròu Xiāngcháng",
        "vi": "Lạp xưởng thịt lừa Vĩnh Niên thái lát chấm nước tỏi giấm",
        "en": "Yongnian Braised Donkey Sausage served with garlic vinegar"
      },
      {
        "zh": "魏县大名五百居香肠",
        "pinyin": "Dàmíng Wǔbǎijū Xiāngcháng",
        "vi": "Xúc xích thịt heo hun khói Ngũ Bách Cư Đại Danh từ thời Đạo Quang",
        "en": "Daming Wubaiju Smoked Pork Sausage (heritage recipe since the Qing Dynasty)"
      },
      {
        "zh": "邯郸拽面",
        "pinyin": "Hándān Zhuàimiàn",
        "vi": "Mì kéo tay Hàm Đan ăn kèm nước sốt cà chua trứng hoặc thịt hầm",
        "en": "Handan Hand-Pulled Noodles with tomato-egg or braised pork topping"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Hàm Đan lưu giữ hiện vật hạt kê hóa thạch 8.000 năm của văn hóa Từ Sơn, tượng ngựa đồng thời Chiến Quốc nước Triệu, bộ gối gốm Từ Châu Diêu vẽ thư pháp và tranh thủy mặc thời Tống - Kim, cùng các đầu tượng Phật tạc đá thời Bắc Tề từ Hưởng Đường Sơn.",
    "museumMustSeeEn": "Handan Museum preserves 8,000-year-old carbonized millet from the Cishan culture, Warring States Zhao bronze horses, Song-Jin Cizhou porcelain pillows painted with brushwork motifs, and Northern Qi Buddhist stone sculptures from Xiangtangshan.",
    "vietnamConnectionVi": "Hệ thống thành ngữ Hán học bắt nguồn từ Hàm Đan như Hoàn bích quy Triệu, Phụ kinh thỉnh tội, Mộng kê vàng (Hoàng Lương nhất mộng) đã đi sâu vào kho tàng điển cố văn học trung đại Việt Nam từ Nguyễn Du đến Cao Bá Quát. Bên cạnh đó, Thái Cực Quyền phái Dương khởi nguồn từ thành cổ Quảng Phủ (Hàm Đan) là bộ môn dưỡng sinh được tập luyện rộng rãi nhất tại các công viên Hà Nội và TP. Hồ Chí Minh."
  },
  {
    "id": "city-16-chengde",
    "nameZh": "承德",
    "pinyin": "Chéngdé",
    "hanViet": "Thừa Đức",
    "nameVi": "Thừa Đức",
    "nameEn": "Chengde",
    "provinceId": "hebei",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "承德南站",
        "stationNameEn": "Chengde South Railway Station",
        "keyLines": [
          "Jingha HSR (京哈高铁)"
        ],
        "travelMinFromHub": 52
      }
    ],
    "historicalRoleVi": "Thừa Đức cổ gọi là Nhiệt Hà, nằm trong thung lũng núi Yên Sơn phía đông bắc Bắc Kinh, đóng vai trò trung tâm chính trị thứ hai của triều Thanh suốt hơn một thế kỷ từ thời Khang Hi đến Hàm Phong. Khởi công năm 1703 và hoàn thiện năm 1792, Tị Thử Sơn Trang (Hành cung mùa hè Nhiệt Hà) rộng 564 hecta là khu lâm viên hoàng gia lớn nhất còn tồn tại ở Trung Quốc, mô phỏng thu nhỏ địa hình non nước Giang Nam, thảo nguyên Mông Cổ và núi rừng phương Bắc. Bao quanh phía đông và bắc sơn trang là quần thể Ngoại Bát Miếu (như Phổ Đà Tông Thừa Chi Miếu mô phỏng cung Potala Tây Tạng và Phổ Ninh Tự), được xây dựng nhằm tiếp đón các vương công Mông Cổ, Tây Tạng và Tân Cương, thực hiện chính sách hợp nhất đa dân tộc của triều Thanh. Quần thể này được UNESCO công nhận Di sản Thế giới năm 1994.",
    "historicalRoleEn": "Historically called Rehe (Jehol) in the Yanshan Mountains northeast of Beijing, Chengde functioned as the Qing Dynasty's second political center from Emperor Kangxi through Emperor Xianfeng. Built between 1703 and 1792, the 564-hectare Mountain Resort is China's largest surviving imperial garden-palace, replicating Jiangnan lakes, Mongolian steppes, and northern mountains in miniature. Surrounding its northern and eastern flanks are the Outlying Temples—including Putuo Zongcheng Temple modeled on Lhasa's Potala Palace and Puning Temple—constructed to host Mongol, Tibetan, and Xinjiang dignitaries in Qing frontier diplomacy. Both ensembles were inscribed as a UNESCO World Heritage Site in 1994.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan khu Cung điện Tị Thử Sơn Trang (Đạm Bạc Kính Thành Điện làm bằng gỗ nam mộc nguyên chất) và dạo khu Hồ Châu mô phỏng Tây Hồ Hàng Châu.",
      "Chiều Ngày 1: Đi xe điện lên khu Sơn Loan ngắm toàn cảnh thung lũng Nhiệt Hà và khu Bình Nguyên nơi hoàng đế nhà Thanh từng tổ chức tiệc tiếp đón sứ giả Mông Cổ.",
      "Sáng Ngày 2: Khám phá Phổ Đà Tông Thừa Chi Miếu (Tiểu Cung Potala xây năm 1771 mừng thọ 60 tuổi Càn Long) và Tu Di Phúc Thọ Chi Miếu (mô phỏng chùa Tashilhunpo).",
      "Chiều Ngày 2: Viếng Phổ Ninh Tự chiêm ngưỡng tượng Thiên Thủ Thiên Nhãn Quan Âm bằng gỗ cao 27,21 m, sau đó ngắm khối đá tự nhiên Chùy Phong Sơn (Bổng Chùy Sơn)."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Palace Zone of the Mountain Resort, including the unpainted nanmu-wood Hall of Simplicity and Sincerity, then walk through the Lake Zone inspired by Hangzhou's West Lake.",
      "Day 1 Afternoon: Ride the park shuttle up the Mountain Zone for valley panoramas and visit the Plain Zone where Qing emperors hosted Mongol envoys.",
      "Day 2 Morning: Explore Putuo Zongcheng Temple (the 1771 Little Potala Palace built for Qianlong's 60th birthday) and Xumi Fushou Temple (modeled on Shigatse's Tashilhunpo Monastery).",
      "Day 2 Afternoon: Visit Puning Temple to see its 27.21-meter wooden Thousand-Armed Guanyin statue, then view Sledgehammer Peak (Qingchuifeng) across the valley."
    ],
    "signatureDishes": [
      {
        "zh": "承德羊汤",
        "pinyin": "Chéngdé Yángtāng",
        "vi": "Canh xương thịt cừu Thừa Đức ăn kèm bánh nướng vừng nóng",
        "en": "Chengde Mutton Soup served with warm sesame flatbread"
      },
      {
        "zh": "杏仁露",
        "pinyin": "Xìngrénlù",
        "vi": "Sữa hạnh nhân rừng Nhiệt Hà thơm béo truyền thống",
        "en": "Chengde Wild Apricot-Kernel Milk"
      },
      {
        "zh": "御土荷叶鸡",
        "pinyin": "Yùtǔ Héyèjī",
        "vi": "Gà bọc lá sen và đất sét nướng theo phong cách cung đình Nhiệt Hà",
        "en": "Imperial Clay-Baked Lotus-Leaf Chicken"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Tị Thử Sơn Trang (ngay trong Chính Cung) và Bảo tàng Thừa Đức lưu giữ Ấn vàng và sách phong của triều Thanh ban cho các thủ lĩnh Mông Cổ - Tây Tạng, đồng hồ cơ khí châu Âu tiến cống thời Càn Long và các bức bình phong gỗ tử đàn khảm ngọc; tại Phổ Ninh Tự có tượng Quan Âm gỗ lớn nhất thế giới cao 27,21 m.",
    "museumMustSeeEn": "The Mountain Resort Museum and Chengde Museum display Qing imperial gold seals and patents granted to Mongol and Tibetan leaders, eighteenth-century European mechanical clocks presented to Emperor Qianlong, and jade-inlaid zitan screens; Puning Temple houses the world's tallest wooden statue of Guanyin at 27.21 meters.",
    "vietnamConnectionVi": "Thừa Đức (Nhiệt Hà) là địa danh ghi dấu một sự kiện ngoại giao lịch sử đặc biệt của Việt Nam: mùa thu năm 1790, đoàn sứ bộ nhà Tây Sơn do Phạm Công Trị (đóng giả vua Quang Trung) dẫn đầu đã được Hoàng đế Càn Long tiếp đón trọng thể ngay tại Tị Thử Sơn Trang nhân dịp lễ Bát Tuần Vạn Thọ, mở ra giai đoạn bang giao hòa hiếu giữa Đại Việt và Đại Thanh sau chiến thắng Ngọc Hồi - Đống Đa năm 1789."
  },
  {
    "id": "city-17-yulin",
    "nameZh": "榆林",
    "pinyin": "Yúlín",
    "hanViet": "Du Lâm",
    "nameVi": "Du Lâm",
    "nameEn": "Yulin",
    "provinceId": "shaanxi",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "榆林站",
        "stationNameEn": "Yulin Railway Station",
        "keyLines": [
          "Baotou-Xi'an Railway",
          "Shenmu-Yan'an Railway",
          "Xi'an-Yulin CR200J EMU"
        ],
        "travelMinFromHub": 315
      }
    ],
    "historicalRoleVi": "Nằm tại vùng chuyển tiếp giữa cao nguyên Hoàng Thổ và sa mạc Mao Ô Tố phía bắc Thiểm Tây, Du Lâm giữ vị trí phòng tuyến biên ải trọng yếu suốt hơn hai thiên niên kỷ. Từ thành Thạch Mão thời Tân Thạch Khí đến Diên Tuy trấn thời Minh, nơi đây là một trong chín quân trấn chủ lực bảo vệ Trường Thành trước các bộ tộc thảo nguyên Mông Cổ. Thành cổ Du Lâm được quy hoạch theo trục sáu lầu cổ nối tiếp nhau, phản ánh cấu trúc quân sự kết hợp thương mại biên mậu sầm uất giữa người Hán và các cộng đồng du mục phương Bắc.",
    "historicalRoleEn": "Positioned along the ecological transition between the Loess Plateau and the Mu Us Desert in northern Shaanxi, Yulin served as a critical frontier stronghold for over two millennia. From the Neolithic Shimao stone city to the Ming Dynasty Yansui Garrison, it ranked among the Nine Garrisons defending the Great Wall against steppe confederations. Its walled historic core, structured along six aligned timber towers on the central axis, reflects the fusion of military defense and bustling border horse-and-tea markets linking Han agrarian communities with northern nomadic societies.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Trấn Bắc Đài, pháo đài quan sát lớn nhất dọc Trường Thành nhà Minh, sau đó ghé Hồng Thạch Hạp xem các bia khắc đá và hang thờ ven sông Du Khê.",
      "Chiều Ngày 1: Dạo bộ trục phố cổ Lục Lâu Thành từ Lăng Tiêu Tháp qua Khải Ca Lâu, Tân Minh Lâu và tham quan các tứ hợp viện gạch xám đặc trưng Bắc Thiểm.",
      "Sáng Ngày 2: Khởi hành đi Di tích Thạch Mão (Thần Mộc) hoặc khu thắng cảnh địa mạo Đan Hà Tĩnh Biên để quan sát tầng đá sa thạch đỏ hình sóng độc đáo.",
      "Chiều Ngày 2: Ghé Bảo tàng Du Lâm tìm hiểu văn hóa biên ải Cửu Biên và thưởng thức ẩm thực thịt cừu thảo nguyên trước khi ra ga tàu."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit Zhenbeitai, the largest Ming Dynasty watchtower along the Great Wall, then explore the cliffside stone carvings and grottoes at Hongshixia along the Yuxi River.",
      "Day 1 Afternoon: Walk the Six-Tower historic spine of Yulin Old Town from Lingxiao Pagoda through Kaige Tower and Xinming Tower, inspecting traditional northern Shaanxi courtyard residences.",
      "Day 2 Morning: Take a half-day excursion to the Neolithic Shimao archaeological site in Shenmu or the Wave Valley red sandstone formations in Jingbian.",
      "Day 2 Afternoon: Tour the Yulin Museum to review Nine Garrisons frontier history and taste local steppe mutton cuisine before departing from the railway station."
    ],
    "signatureDishes": [
      {
        "zh": "炖羊肉",
        "pinyin": "Dùn Yángròu",
        "vi": "Thịt cừu hầm thảo mộc Du Lâm",
        "en": "Yulin Braised Steppe Mutton"
      },
      {
        "zh": "榆林豆腐",
        "pinyin": "Yúlín Dòufu",
        "vi": "Đậu phụ suối Đào Hoa Du Lâm",
        "en": "Yulin Spring-Water Tofu"
      },
      {
        "zh": "拼三鲜",
        "pinyin": "Pīn Sānxiān",
        "vi": "Lẩu thập cẩm Tam Tiên Bắc Thiểm",
        "en": "Northern Shaanxi Three-Delicacy Claypot"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Du Lâm (榆林市博物馆) lưu giữ nhóm hiện vật ngọc khí và điêu khắc đá hình mặt người thời Tân Thạch Khí từ di chỉ Thạch Mão, bộ giáp trụ quân trấn Diên Tuy thời Minh và phù điêu gạch mộ thời Đông Hán mô tả cảnh săn bắn, cày cấy vùng biên.",
    "museumMustSeeEn": "Yulin Museum holds Neolithic jade blades and carved stone human reliefs excavated at Shimao, Ming Dynasty military armor and seals from the Yansui Garrison, and Eastern Han pictorial stone reliefs depicting frontier hunting and agrarian life.",
    "vietnamConnectionVi": "Mô hình tổ chức đồn điền quân sự kết hợp biên phòng ở trấn Diên Tuy nhà Minh có nhiều điểm tương đồng về kỹ thuật trị thủy và bố phòng biên giới với hệ thống trấn thủ vùng núi phía Bắc Đại Việt thời Lê sơ. Ngoài ra, tư liệu mộ gạch Đông Hán tại Du Lâm thường được giới khảo cổ học Việt Nam đối chiếu khi nghiên cứu mỹ thuật gạch mộ Hán phát hiện tại Bắc Ninh và Thanh Hóa."
  },
  {
    "id": "city-18-tianshui",
    "nameZh": "天水",
    "pinyin": "Tiānshuǐ",
    "hanViet": "Thiên Thủy",
    "nameVi": "Thiên Thủy",
    "nameEn": "Tianshui",
    "provinceId": "gansu",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "天水南站",
        "stationNameEn": "Tianshui South Railway Station",
        "keyLines": [
          "Baoji-Lanzhou HSR",
          "Xuzhou-Lanzhou HSR"
        ],
        "travelMinFromHub": 85
      }
    ],
    "historicalRoleVi": "Tọa lạc bên thung lũng sông Vị phía đông nam Cam Túc, Thiên Thủy là cửa ngõ đầu tiên nối vùng Quan Trung với hành lang Hà Tây trên Con đường Tơ lụa. Địa danh này gắn liền với truyền thuyết Phục Hy sáng lập bát quái tại Quái Đài Sơn, đồng thời là nơi phát tích của văn hóa Đại Địa Loan thời Tân Thạch Khí cách nay hơn 7.800 năm và quê hương khởi nghiệp của nước Tần sơ kỳ. Thời Tam Quốc, khu vực Thiên Thủy (xưa gọi là Kỳ Sơn và Ký Thành) trở thành chiến trường trọng yếu trong các đợt Bắc phạt của Gia Cát Lượng.",
    "historicalRoleEn": "Situated along the Wei River valley in southeastern Gansu, Tianshui served as the primary gateway linking the Guanzhong Plain to the Hexi Corridor along the Silk Road. Local tradition identifies it as the legendary birthplace of Fuxi and the Eight Trigrams, while archaeology confirms over 7,800 years of continuous settlement beginning with the Neolithic Dadiwan culture and the early Qin state. During the Three Kingdoms period, the surrounding mountain passes became key strategic battlegrounds in Zhuge Liang's Northern Expeditions.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Khám phá Hang đá Mạch Tích Sơn, một trong bốn đại thạch quật Trung Quốc nổi tiếng với hệ thống tượng đất nung tô màu thời Bắc Ngụy và Tùy Đường.",
      "Chiều Ngày 1: Ghé thăm khu thắng cảnh Tiên Nhân Nhai gần Mạch Tích Sơn và quay về trung tâm thưởng thức món lẩu xiên cay Malatang trứ danh của Thiên Thủy.",
      "Sáng Ngày 2: Viếng Phục Hy Miếu xây dựng từ thời Minh với hàng bách cổ thụ, sau đó đi bộ sang khu di tích nhà cổ Hồ Thị Dân Cư (Nam Bắc Trạch Tử).",
      "Chiều Ngày 2: Tham quan Ngọc Tuyền Quán trên sườn núi phía bắc và Bảo tàng Thiên Thủy trước khi bắt tàu cao tốc từ ga Thiên Thủy Nam."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Explore Maijishan Grottoes, one of China's four major Buddhist cave complexes, celebrated for its cliffside painted clay sculptures from the Northern Wei to Song dynasties.",
      "Day 1 Afternoon: Visit nearby Xianrenya Cliff Temple for its Ming pavilions, then return downtown to try Tianshui's signature Gangu chili malatang.",
      "Day 2 Morning: Visit the Ming-era Fuxi Temple with its ancient cypress grove, followed by a walk to the Hu Family Residence (South and North Mansions).",
      "Day 2 Afternoon: Climb up to Yuquan Daoist Temple overlooking the city and visit the Tianshui Museum before departing from Tianshui South Station."
    ],
    "signatureDishes": [
      {
        "zh": "天水麻辣烫",
        "pinyin": "Tiānshuǐ Málàtàng",
        "vi": "Lẩu xiên cay ớt Cam Cốc Thiên Thủy",
        "en": "Tianshui Gangu-Chili Spicy Skewers"
      },
      {
        "zh": "天水呱呱",
        "pinyin": "Tiānshuǐ Guāguā",
        "vi": "Bánh kiều mạch trộn sốt cay Qua Qua",
        "en": "Tianshui Buckwheat Starch Jelly"
      },
      {
        "zh": "天水浆水面",
        "pinyin": "Tiānshuǐ Jiāngshuǐmiàn",
        "vi": "Mì nước dưa chua lên men Thiên Thủy",
        "en": "Tianshui Fermented Vegetable Broth Noodles"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Thiên Thủy (nằm trong khuôn viên Phục Hy Miếu) và khu trưng bày Mạch Tích Sơn nổi bật với tượng Bồ Tát mỉm cười hang số 44 thời Tây Ngụy, bình gốm màu miệng người văn hóa Đại Địa Loan và nhóm thanh đồng khí nước Tần sớm.",
    "museumMustSeeEn": "The Tianshui Museum (adjacent to Fuxi Temple) and Maijishan Exhibition Hall feature the smiling Western Wei Bodhisattva of Cave 44, Neolithic Dadiwan painted pottery vessels with human-head spouts, and early Qin bronze ritual artifacts.",
    "vietnamConnectionVi": "Tượng đất nung sơn thếp tại Mạch Tích Sơn cho thấy tiến trình bản địa hóa nghệ thuật Phật giáo từ Ấn Độ sang Đông Á, tạo cơ sở so sánh trực tiếp với hệ thống tượng đất và tượng gỗ sơn son thếp vàng tại các cổ tự đồng bằng Bắc Bộ Việt Nam. Tín ngưỡng thờ Phục Hy và Kinh Dịch tại Thiên Thủy cũng kết nối sâu rộng với truyền thống nghiên cứu Dịch học của nho sĩ Việt Nam từ thời Trần đến thời Nguyễn."
  },
  {
    "id": "city-19-dunhuang",
    "nameZh": "敦煌",
    "pinyin": "Dūnhuáng",
    "hanViet": "Đôn Hoàng",
    "nameVi": "Đôn Hoàng",
    "nameEn": "Dunhuang",
    "provinceId": "gansu",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "敦煌站",
        "stationNameEn": "Dunhuang Railway Station",
        "keyLines": [
          "Dunhuang Railway",
          "Lanzhou-Dunhuang D-Series EMU"
        ],
        "travelMinFromHub": 415
      },
      {
        "stationZh": "柳园南站",
        "stationNameEn": "Liuyuan South Railway Station",
        "keyLines": [
          "Lanzhou-Xinjiang HSR"
        ],
        "travelMinFromHub": 350
      }
    ],
    "historicalRoleVi": "Nằm tại cực tây hành lang Hà Tây nơi sa mạc Gobi giao với bồn địa Tarim, Đôn Hoàng được Hán Vũ Đế thiết lập làm một trong Hà Tây Tứ Quận vào năm 111 TCN để kiểm soát cửa ải Ngọc Môn Quan và Dương Quan. Suốt hơn một thiên niên kỷ từ thế kỷ IV đến thế kỷ XIV, ốc đảo này là trạm trung chuyển bắt buộc của các thương đoàn, sứ giả và cao tăng đi lại giữa Trung Nguyên, Trung Á, Ấn Độ và Ba Tư. Di sản hang đá Mạc Cao với hàng trăm động bích họa và Tàng Kinh Động phát hiện năm 1900 đã khai sinh ngành Đôn Hoàng học tầm vóc quốc tế.",
    "historicalRoleEn": "Located at the western terminus of the Hexi Corridor where the Gobi meets the Tarim Basin, Dunhuang was established by Emperor Wu of Han in 111 BCE as one of the Four Commanderies guarding Yumen Pass and Yangguan Pass. For over a millennium from the fourth to fourteenth centuries, this desert oasis functioned as the vital crossroads for merchants, envoys, and Buddhist monks traveling between China, Central Asia, India, and Persia. The Mogao Caves and the Library Cave manuscripts discovered in 1900 laid the foundation for modern Dunhuangology.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Hang đá Mạc Cao (xem phim tư liệu tại Trung tâm Kỹ thuật số trước khi vào 8 hang thực địa gồm Đại Phật hang 96 và Tàng Kinh Động hang 17).",
      "Chiều Ngày 1: Di chuyển đến Minh Sa Sơn và Nguyệt Nha Tuyền ngắm hoàng hôn trên đồi cát, sau đó dạo Chợ đêm Sa Châu thưởng thức đặc sản ốc đảo.",
      "Sáng Ngày 2: Đi tuyến Tây lộ Đôn Hoàng thăm di chỉ Dương Quan hoặc Ngọc Môn Quan cùng đoạn Trường Thành đắp đất thời Hán và Công viên địa chất Nhã Đan.",
      "Chiều Ngày 2: Ghé Bảo tàng Đôn Hoàng xem bản sao hang số 45 thời Thịnh Đường, văn thư cổ và thẻ tre Hán trước khi kết thúc hành trình."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Mogao Caves, beginning with the Digital Exhibition Center films before entering eight physical caves including the Giant Buddha in Cave 96 and the Library Cave in Cave 17.",
      "Day 1 Afternoon: Head to Mingsha Mountain and Crescent Spring for desert sunset views, followed by dinner at Shazhou Night Market.",
      "Day 2 Morning: Travel the western frontier circuit to Yangguan Pass or Yumen Pass, viewing Han Dynasty rammed-earth Great Wall segments and Yardang landforms.",
      "Day 2 Afternoon: Visit the Dunhuang Museum to examine the replica of High Tang Cave 45, Han wooden slips, and Silk Road documents before departure."
    ],
    "signatureDishes": [
      {
        "zh": "驴肉黄面",
        "pinyin": "Lǘròu Huángmiàn",
        "vi": "Mì vàng kéo tay thịt lừa hầm Đôn Hoàng",
        "en": "Dunhuang Hand-Pulled Yellow Noodles with Donkey Meat"
      },
      {
        "zh": "胡羊焖饼",
        "pinyin": "Húyáng Mènbǐng",
        "vi": "Thịt cừu om bánh bột mỏng kiểu Hồ",
        "en": "Braised Mutton with Steamed Flatbread"
      },
      {
        "zh": "杏皮水",
        "pinyin": "Xìngpíshuǐ",
        "vi": "Nước mơ khô hầm lạnh Đôn Hoàng",
        "en": "Chilled Dried Apricot Skin Drink"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Đôn Hoàng (敦煌市博物馆) và Viện Trưng bày Di vật Hang đá Mạc Cao trưng bày các thẻ tre biên phòng thời Hán từ huyền tuyền và Ngọc Môn Quan, bản viết tay kinh Phật thời Đường, tiền xu bạc Ba Tư Sassanid và mô hình phục dựng tỉ lệ 1:1 hang số 45 thời Thịnh Đường.",
    "museumMustSeeEn": "The Dunhuang Museum and Mogao Caves Exhibition Center display Han Dynasty frontier wooden slips from Xuanquan and Yumen Pass, Tang Buddhist sutra manuscripts, Sassanian Persian silver coins, and a full-scale replica of High Tang Cave 45.",
    "vietnamConnectionVi": "Nhiều văn bản Phật giáo cổ bằng chữ Hán và chữ Phạn tìm thấy tại Tàng Kinh Động Đôn Hoàng, trong đó có các bản kinh Kim Cương và Pháp Hoa in khắc gỗ sớm nhất thế giới, nằm trong cùng hệ thống truyền dịch Đại thừa đã du nhập vào Giao Châu và định hình Phật giáo Đại Việt. Ngoài ra, tuyến lữ hành của các cao tăng như Pháp Hiển và Nghĩa Tịnh từng nối liền đất liền Đôn Hoàng với hải trình qua vùng biển Giao Chỉ."
  },
  {
    "id": "city-20-zhangye",
    "nameZh": "张掖",
    "pinyin": "Zhāngyè",
    "hanViet": "Trương Dịch",
    "nameVi": "Trương Dịch",
    "nameEn": "Zhangye",
    "provinceId": "gansu",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "张掖西站",
        "stationNameEn": "Zhangye West Railway Station",
        "keyLines": [
          "Lanzhou-Xinjiang HSR"
        ],
        "travelMinFromHub": 190
      }
    ],
    "historicalRoleVi": "Được đặt tên theo chí hướng Trương quốc tý dịch (mở rộng cánh tay quốc gia tới Tây Vực) từ năm 111 TCN thời Tây Hán, Trương Dịch là ốc đảo nông nghiệp trù phú nhất giữa hành lang Hà Tây nhờ nguồn nước tuyết tan từ dãy Kỳ Liên Sơn đổ xuống sông Hắc Hà. Thời Tùy Dạng Đế năm 609, hội nghị giao thương vạn quốc tổ chức tại núi Yên Chi gần Trương Dịch đã quy tụ sứ thần hơn hai mươi nước Tây Vực. Sang thời Tây Hạ và Nguyên, nơi đây trở thành trung tâm Phật giáo lớn với chùa Đại Phật, đồng thời được Marco Polo ghi chép là thành thị sầm uất nơi ông lưu trú suốt một năm.",
    "historicalRoleEn": "Named by the Western Han court in 111 BCE to signify extending the empire's arm toward the Western Regions, Zhangye became the richest agricultural oasis in the Hexi Corridor, irrigated by snowmelt from the Qilian Mountains via the Heihe River. In 609 CE, Emperor Yang of Sui convened an international trade assembly at nearby Yanzhi Mountain attended by envoys from over twenty Central Asian states. Under the Western Xia and Yuan dynasties, it flourished as a Buddhist center anchored by the Giant Buddha Temple and was recorded by Marco Polo as a major trading town.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Chùa Đại Phật Trương Dịch xây dựng năm 1098 thời Tây Hạ để chiêm ngưỡng tượng Phật Thích Ca nhập Niết bàn bằng gỗ bọc đất dài 34,5 mét lớn nhất trong nhà tại Trung Quốc.",
      "Chiều Ngày 1: Di chuyển đến Công viên Địa chất Quốc gia Đan Hà Thất Sắc Trương Dịch đi qua bốn đài quan sát ngắm các dãy núi sa thạch nhiều màu rực rỡ lúc chiều tà.",
      "Sáng Ngày 2: Khám phá Quần thể hang đá Mã Đề Tự nằm dưới chân núi tuyết Kỳ Liên Sơn với kiến trúc hang Tam Thập Tam Thiên khoét sâu trong vách đá dựng đứng.",
      "Chiều Ngày 2: Trở về thành phố thăm Tháp Gỗ Vạn Thọ và Bảo tàng Trương Dịch trước khi lên tàu cao tốc tại ga Trương Dịch Tây."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit the Giant Buddha Temple founded in 1098 during the Western Xia Dynasty to see China's largest indoor reclining wooden-frame clay Buddha, measuring 34.5 meters long.",
      "Day 1 Afternoon: Travel to Zhangye National Geopark to view the Rainbow Danxia stratified sandstone ridges across its four viewing platforms during late afternoon light.",
      "Day 2 Morning: Take a morning trip to Mati Temple Grottoes at the foot of the Qilian Mountains, exploring the Thirty-Three Heavens cliff-carved cave complex.",
      "Day 2 Afternoon: Return downtown to visit the Wanshou Wooden Pagoda and Zhangye Museum before boarding the high-speed train at Zhangye West Station."
    ],
    "signatureDishes": [
      {
        "zh": "搓鱼子",
        "pinyin": "Cuōyúzi",
        "vi": "Mì vê hình cá nhỏ Trương Dịch",
        "en": "Zhangye Hand-Rolled Fish-Shaped Noodles"
      },
      {
        "zh": "炒拨拉",
        "pinyin": "Chǎo Bōlā",
        "vi": "Nội tạng cừu áp chảo gang nóng",
        "en": "Sizzling Iron-Griddle Lamb Offal"
      },
      {
        "zh": "牛肉小饭",
        "pinyin": "Niúròu Xiǎofàn",
        "vi": "Súp hạt bột mì thịt bò buổi sáng",
        "en": "Zhangye Morning Beef Noodle-Bit Soup"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Chùa Đại Phật Trương Dịch và Bảo tàng Thành phố Trương Dịch lưu giữ bộ Đại Tạng Kinh thời Minh do hoàng đế ban tặng viết bằng mực vàng và bạc, tượng Phật Niết bàn thời Tây Hạ cùng các văn bia song ngữ Hán - Tây Hạ.",
    "museumMustSeeEn": "The Zhangye Giant Buddha Temple Museum and Zhangye Municipal Museum preserve an imperially bestowed Ming Dynasty Tripitaka inscribed in gold and silver ink, the Western Xia reclining Buddha, and bilingual Chinese-Tangut stone inscriptions.",
    "vietnamConnectionVi": "Tượng Phật nhập Niết bàn cỡ lớn và kỹ thuật sơn thếp thời Tây Hạ - Minh tại Trương Dịch phản ánh dòng chảy mỹ thuật Phật giáo Bắc truyền có sự giao thoa với khu vực Tây Tạng và Trung Nguyên. Tư liệu về hội chợ thương mại vạn quốc năm 609 dưới triều Tùy Dạng Đế tại Trương Dịch cũng thường được đặt cạnh mạng lưới thương cảng Giao Châu cùng thời để minh họa hai cực mậu dịch đường bộ và đường biển của Đông Á."
  },
  {
    "id": "city-21-wuwei",
    "nameZh": "武威",
    "pinyin": "Wǔwēi",
    "hanViet": "Vũ Uy",
    "nameVi": "Vũ Uy",
    "nameEn": "Wuwei",
    "provinceId": "gansu",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "武威东站",
        "stationNameEn": "Wuwei East Railway Station",
        "keyLines": [
          "Lanzhou-Zhangye Intercity HSR"
        ],
        "travelMinFromHub": 95
      },
      {
        "stationZh": "武威站",
        "stationNameEn": "Wuwei Railway Station",
        "keyLines": [
          "Lanzhou-Xinjiang Railway",
          "Gantang-Wuwei Railway"
        ],
        "travelMinFromHub": 195
      }
    ],
    "historicalRoleVi": "Xưa mang tên Lương Châu, Vũ Uy là quận đứng đầu hành lang Hà Tây được Hán Vũ Đế đặt tên nhằm kỷ niệm chiến công oanh liệt của danh tướng Hoắc Khứ Bệnh. Trong thời kỳ Ngũ Hồ Thập Lục Quốc, nơi đây từng làm kinh đô của năm triều đại Tiền Lương, Hậu Lương, Nam Lương, Bắc Lương và Đại Lương, đồng thời là nơi đại dịch giả Cưu Ma La Thập lưu trú suốt 17 năm để giảng giải Phật học. Năm 1247, cuộc hội đàm lịch sử tại Bạch Tháp Tự ở Vũ Uy giữa đại diện Mông Cổ Khoát Đoan và pháp vương Tây Tạng Sakya Pandita đã đánh dấu cột mốc chính trị trọng đại giữa Tây Tạng và triều đình Nguyên.",
    "historicalRoleEn": "Historically known as Liangzhou, Wuwei was the easternmost of the Four Commanderies of the Hexi Corridor, named by Emperor Wu of Han to commemorate General Huo Qubing's military victories. During the Sixteen Kingdoms era, it served as the capital of five regional Liang dynasties and hosted the celebrated translator Kumarajiva for seventeen years. In 1247, the historic meeting at Wuwei's White Pagoda Temple between Mongol Prince Godan and Tibetan leader Sakya Pandita established the formal political integration of Tibet with the Mongol Empire.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Mộ Hán Lôi Đài nơi khai quật kiệt tác Đồng Bôn Mã (Mã Đạp Phi Yến) cùng đội nghi trượng đồng thời Đông Hán, sau đó thăm Văn Miếu Vũ Uy thời Minh.",
      "Chiều Ngày 1: Ghé Chùa Cưu Ma La Thập tìm hiểu tháp xá lợi vị dịch giả kinh điển và Bảo tàng Vũ Uy để xem Bia Tây Hạ và thẻ tre y học thời Hán.",
      "Sáng Ngày 2: Di chuyển thăm Di tích Bạch Tháp Tự (Lương Châu Hội Đàm) ở ngoại ô đông nam và quần thể hang đá Thiên Thê Sơn xây từ thời Bắc Lương.",
      "Chiều Ngày 2: Thưởng thức trà Tam Phao Đài và mì thịt lừa nướng đặc sản Lương Châu trước khi lên tàu cao tốc tại ga Vũ Uy Đông."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit the Leitai Han Tomb, discovery site of the Bronze Galloping Horse and Han bronze chariot procession, followed by the Ming-era Wuwei Confucian Temple.",
      "Day 1 Afternoon: Stop at Kumarajiva Temple to view the translator's stupa, then tour the Wuwei Museum to see the Western Xia Stele and Han medical wooden slips.",
      "Day 2 Morning: Visit the White Pagoda Temple archaeological park marking the 1247 Liangzhou Meeting and explore the Tiantishan Grottoes dating to the Northern Liang Dynasty.",
      "Day 2 Afternoon: Taste Liangzhou Three-Flavor Tea and local roasted-meat noodles before departing via high-speed rail from Wuwei East Station."
    ],
    "signatureDishes": [
      {
        "zh": "武威三套车",
        "pinyin": "Wǔwēi Sāntàochē",
        "vi": "Bộ ba Lương Châu (Mì hành, thịt hầm, trà phục linh)",
        "en": "Wuwei Three-Course Combo (Noodles, Braised Pork, Herbal Tea)"
      },
      {
        "zh": "凉州米汤油馓子",
        "pinyin": "Liángzhōu Mǐtāng Yóusǎnzi",
        "vi": "Bánh quẩy giòn ăn kèm cháo gạo loãng",
        "en": "Liangzhou Crispy Twisted Dough with Rice Broth"
      },
      {
        "zh": "武威面皮子",
        "pinyin": "Wǔwēi Miànpízi",
        "vi": "Bánh phở nguội trộn dầu ớt Vũ Uy",
        "en": "Wuwei Cold Wheat Noodles in Chili Oil"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Vũ Uy (武威市博物馆) và Khu di tích Lôi Đài lưu giữ Bia Tây Hạ (chỉ còn duy nhất tấm bia song ngữ Hán - Tây Hạ nguyên vẹn nhất), bộ thẻ tre Y Giản thời Hán ghi chép phương thuốc cổ, bộ thẻ tre Nghi Lễ thời Hán và bản sao chuẩn cùng đội quân đồng Lôi Đài.",
    "museumMustSeeEn": "Wuwei Museum and the Leitai Han Tomb site preserve the intact bilingual Chinese-Tangut Western Xia Stele, Han Dynasty bamboo medical prescriptions, Han Dynasty Book of Etiquette wooden slips, and the Leitai bronze cavalry figurines.",
    "vietnamConnectionVi": "Các bản dịch kinh Phật kinh điển như Kim Cương Kinh, Pháp Hoa Kinh và A Di Đà Kinh do ngài Cưu Ma La Thập trau chuốt từ thời gian tu học tại Lương Châu (Vũ Uy) là nền tảng trực tiếp của hệ thống kinh tụng chữ Hán tại các chùa Việt Nam suốt hơn một nghìn năm qua. Văn Miếu Vũ Uy với hệ thống hoành phi và bia tiến sĩ thời Minh - Thanh cũng mang cùng cấu trúc quy chuẩn với Văn Miếu - Quốc Tử Giám Hà Nội."
  },
  {
    "id": "city-22-lanzhou",
    "nameZh": "兰州",
    "pinyin": "Lánzhōu",
    "hanViet": "Lan Châu",
    "nameVi": "Lan Châu",
    "nameEn": "Lanzhou",
    "provinceId": "gansu",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "兰州西站",
        "stationNameEn": "Lanzhou West Railway Station",
        "keyLines": [
          "Xuzhou-Lanzhou HSR",
          "Lanzhou-Xinjiang HSR",
          "Lanzhou-Zhangye Intercity HSR"
        ],
        "travelMinFromHub": 165
      },
      {
        "stationZh": "兰州站",
        "stationNameEn": "Lanzhou Railway Station",
        "keyLines": [
          "Longhai Railway",
          "Lanzhou-Chongqing Railway",
          "Baotou-Lanzhou Railway"
        ],
        "travelMinFromHub": 175
      }
    ],
    "historicalRoleVi": "Là thủ phủ tỉnh Cam Túc và thành phố lớn duy nhất có dòng Hoàng Hà chảy xuyên qua giữa lòng đô thị, Lan Châu xưa gọi là Kim Thành (Thành Vàng), được thành lập từ năm 81 TCN dưới thời Tây Hán. Vị trí bến phà vượt Hoàng Hà biến nơi đây thành điểm hội tụ huyết mạch của các nhánh Con đường Tơ lụa từ Quan Trung tỏa đi hành lang Hà Tây và cao nguyên Thanh Tạng. Cuối thời Thanh, Tổng đốc Tả Tông Đường cho xây dựng xưởng dệt cơ giới hiện đại đầu tiên vùng Tây Bắc tại đây, tiếp nối bằng cầu sắt Trung Sơn năm 1909 – cây cầu thép vĩnh cửu đầu tiên bắc qua Hoàng Hà.",
    "historicalRoleEn": "As the capital of Gansu Province and the only major metropolis bisected east to west by the Yellow River, Lanzhou was founded in 81 BCE as Jincheng (Golden City) during the Western Han Dynasty. Its strategic river crossing made it the essential staging hub where Silk Road routes from the Guanzhong Plain branched toward the Hexi Corridor and the Qinghai-Tibet Plateau. In the late Qing era, Governor-General Zuo Zongtang initiated northwestern China's first mechanized textile mill here, followed in 1909 by Zhongshan Bridge, the first permanent iron bridge spanning the Yellow River.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Thưởng thức bát mì thịt bò kéo tay buổi sáng chính gốc, sau đó dành trọn buổi tham quan Bảo tàng Tỉnh Cam Túc chiêm ngưỡng kiệt tác Đồng Bôn Mã và gốm màu Mã Gia Diêu.",
      "Chiều Ngày 1: Dạo bộ tuyến đường ven sông Hoàng Hà qua Tượng Mẹ Hoàng Hà, Công viên Thủy Xa cổ và đi bộ qua Cầu sắt Trung Sơn lên núi Bạch Tháp ngắm toàn cảnh thành phố.",
      "Sáng Ngày 2: Khởi hành đi Chùa hang Bính Linh Tự (Vĩnh Tĩnh) bằng thuyền qua hồ chứa Lưu Gia Hiệp để ngắm tượng Đại Phật thời Đường và bích họa thời Tây Tần.",
      "Chiều Ngày 2: Trở về Lan Châu dạo Chợ đêm Chính Ninh Lộ nếm thử rượu sữa trứng chưng và trà Tam Phao Đài bên bờ sông."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Start with a traditional bowl of hand-pulled Lanzhou beef noodles, then spend the morning at the Gansu Provincial Museum viewing the Bronze Galloping Horse and Majiayao painted pottery.",
      "Day 1 Afternoon: Stroll the Yellow River waterfront past the Yellow River Mother Sculpture and Waterwheel Park, then cross historic Zhongshan Iron Bridge and climb White Pagoda Hill.",
      "Day 2 Morning: Take a half-day excursion to Bingling Temple Grottoes via boat across Liujiaxia Reservoir to view Western Qin inscriptions and the towering Tang Buddha.",
      "Day 2 Afternoon: Return to Lanzhou to browse Zhengning Road Night Market for fermented rice-milk egg soup and riverside Three-Flavor Tea."
    ],
    "signatureDishes": [
      {
        "zh": "兰州牛肉面",
        "pinyin": "Lánzhōu Niúròumiàn",
        "vi": "Mì thịt bò kéo tay nước trong Lan Châu",
        "en": "Lanzhou Hand-Pulled Clear-Broth Beef Noodles"
      },
      {
        "zh": "手抓羊肉",
        "pinyin": "Shǒuzhuā Yángròu",
        "vi": "Thịt cừu luộc ăn tay chấm muối tỏi",
        "en": "Hand-Grabbed Boiled Mutton"
      },
      {
        "zh": "牛奶鸡蛋醪糟",
        "pinyin": "Niúnǎi Jīdàn Láozāo",
        "vi": "Sữa nóng trứng gà cơm rượu nếp Lan Châu",
        "en": "Sweet Fermented Rice-Wine Milk with Egg"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Tỉnh Cam Túc (甘肃省博物馆) là nơi lưu giữ bản gốc Đồng Bôn Mã (Mã Đạp Phi Yến) thời Đông Hán – biểu tượng du lịch quốc gia Trung Quốc, bộ sưu tập gốm màu văn hóa Mã Gia Diêu phong phú nhất cả nước, cùng đĩa bạc mạ vàng hình thần rượu Dionysus La Mã cổ đại khai quật tại Tĩnh Viễn.",
    "museumMustSeeEn": "The Gansu Provincial Museum houses the original Eastern Han Bronze Galloping Horse (China's official tourism emblem), the country's largest collection of Neolithic Majiayao painted pottery, and a gilt-silver Roman plate depicting Dionysus excavated in Jingyuan.",
    "vietnamConnectionVi": "Lan Châu hiện là điểm đầu phía tây bắc của Hành lang Thương mại Đất liền - Đường biển Mới (ILSTC) kết nối bằng tàu container liên vận qua Trùng Khánh và Cảng Khâm Châu (Quảng Tây) xuống Hải Phòng và các cảng biển Việt Nam. Ngoài ra, mì kéo tay Lan Châu đã trở thành một trong những thương hiệu ẩm thực Trung Hoa phổ biến nhất tại các đô thị lớn như Hà Nội và Thành phố Hồ Chí Minh."
  },
  {
    "id": "city-23-jiayuguan",
    "nameZh": "嘉峪关",
    "pinyin": "Jiāyùguān",
    "hanViet": "Gia Dục Quan",
    "nameVi": "Gia Dục Quan",
    "nameEn": "Jiayuguan",
    "provinceId": "gansu",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "嘉峪关南站",
        "stationNameEn": "Jiayuguan South Railway Station",
        "keyLines": [
          "Lanzhou-Xinjiang HSR"
        ],
        "travelMinFromHub": 265
      },
      {
        "stationZh": "嘉峪关站",
        "stationNameEn": "Jiayuguan Railway Station",
        "keyLines": [
          "Lanzhou-Xinjiang Railway",
          "Jiayuguan-Ceke Railway"
        ],
        "travelMinFromHub": 460
      }
    ],
    "historicalRoleVi": "Được đại tướng Phùng Thắng khởi công xây dựng năm 1372 dưới triều Minh Thái Tổ tại eo đất hẹp nhất giữa dãy Kỳ Liên Sơn phủ tuyết và núi Hắc Sơn, Gia Dục Quan là cửa ải tận cùng phía tây của Vạn Lý Trường Thành nhà Minh, mang danh hiệu Thiên Hạ Đệ Nhất Hùng Quan. Hệ thống thành lũy ba lớp gồm nội thành, ngoại thành và ung thành bằng đất nện hoàng thổ đạt độ chuẩn xác kỹ thuật cao, từng kiểm soát toàn bộ hoạt động ngoại giao, quân sự và triều cống giữa nhà Minh với các vương quốc Trung Á. Bước sang thế kỷ XX, nơi đây phát triển thành trung tâm luyện thép lớn của vùng Tây Bắc.",
    "historicalRoleEn": "Constructed in 1372 by Ming General Feng Sheng across the narrowest valley floor between the snow-capped Qilian Mountains and Black Mountain, Jiayuguan marks the western terminus of the Ming Great Wall, renowned as the First and Greatest Pass Under Heaven. Its three-tiered defensive layout of inner fort, outer wall, and barbican built from compacted loess controlled military security, diplomatic missions, and tribute caravans between Ming China and Central Asian polities. In the twentieth century, the adjacent modern city grew into a major northwestern steelmaking center.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Quần thể Thành cổ Gia Dục Quan gồm Quang Hóa Lâu, Nhu Viễn Lâu, Hý Đài và Bảo tàng Trường Thành Gia Dục Quan để hiểu cấu trúc phòng ngự thời Minh.",
      "Chiều Ngày 1: Ghé thăm Trường Thành Đệ Nhất Đôn nằm cheo leo bên vực sâu sông Thảo Lại và đoạn Huyền Bích Trường Thành bám dọc sườn núi Hắc Sơn dốc đứng.",
      "Sáng Ngày 2: Di chuyển ra ngoại ô tham quan Quần thể Mộ gạch họa Ngụy - Tấn (Tân Thành) có niên đại thế kỷ III-IV với hàng trăm bức tranh gạch mô tả sinh hoạt đời thường.",
      "Chiều Ngày 2: Dạo khu trung tâm thưởng thức thịt cừu nướng xiên kiểu Tây Bắc và nghỉ ngơi trước khi ra ga Gia Dục Quan Nam tiếp tục đi Đôn Hoàng hoặc Lan Châu."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Jiayuguan Fortress complex, walking Guanghua Gate, Rouyuan Gate, the Ming opera stage, and the Jiayuguan Great Wall Museum.",
      "Day 1 Afternoon: Visit the First Beacon Tower perched above the Taolai River gorge and climb the Overhanging Great Wall hugging the steep ridges of Black Mountain.",
      "Day 2 Morning: Drive out to the Wei-Jin Period Mural Tombs in Xincheng, dating to the third and fourth centuries, to view subterranean painted brick depictions of daily frontier life.",
      "Day 2 Afternoon: Return to the city for northwestern charcoal-grilled mutton skewers before boarding the high-speed train at Jiayuguan South Station."
    ],
    "signatureDishes": [
      {
        "zh": "嘉峪关烤肉",
        "pinyin": "Jiāyùguān Kǎoròu",
        "vi": "Thịt cừu nướng than hoa Gia Dục Quan",
        "en": "Jiayuguan Charcoal-Grilled Mutton Skewers"
      },
      {
        "zh": "糊锅",
        "pinyin": "Húguō",
        "vi": "Súp bột mì đặc tiêu cay Hồ Oa",
        "en": "Spiced Thickened Wheat-Broth Pot"
      },
      {
        "zh": "粉蒸牛羊肉",
        "pinyin": "Fěnzhēng Niúyángròu",
        "vi": "Thịt bò cừu hấp bột gạo thơm",
        "en": "Steamed Beef and Mutton with Rice Flour"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Trường Thành Gia Dục Quan (嘉峪关长城博物馆) và Khu di tích Mộ gạch Ngụy - Tấn trưng bày viên gạch Định Thành nổi tiếng thời Minh, vũ khí hỏa khí sơ khai, cùng bức họa gạch Dịch Sử Đồ (người đưa thư phi ngựa không vẽ miệng biểu thị tính bảo mật) trở thành biểu tượng ngành bưu chính Trung Quốc.",
    "museumMustSeeEn": "The Jiayuguan Great Wall Museum and Wei-Jin Mural Tombs display the legendary Ming Dynasty Final Brick, early gunpowder artillery, and the Wei-Jin Courier Mural (a galloping postman painted without a mouth to symbolize secrecy), which serves as the emblem of China Post.",
    "vietnamConnectionVi": "Kỹ thuật đắp lũy đất nện kết hợp tường bao nhiều lớp tại Gia Dục Quan cung cấp tư liệu so sánh hữu ích với cấu trúc thành lũy quân sự Việt Nam thời cổ trung đại như Thành Nhà Hồ hay Lũy Thầy. Đồng thời, các bức tranh gạch mộ Ngụy - Tấn về nông nghiệp, chăn nuôi và giao thông dịch trạm giúp học giả Việt Nam đối chiếu sinh hoạt thực tế của cư dân vùng biên viễn thời Lục Triều."
  },
  {
    "id": "city-24-hanzhong",
    "nameZh": "汉中",
    "pinyin": "Hànzhōng",
    "hanViet": "Hán Trung",
    "nameVi": "Hán Trung",
    "nameEn": "Hanzhong",
    "provinceId": "shaanxi",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "汉中站",
        "stationNameEn": "Hanzhong Railway Station",
        "keyLines": [
          "Xi'an-Chengdu HSR",
          "Yangpingguan-Ankang Railway"
        ],
        "travelMinFromHub": 75
      }
    ],
    "historicalRoleVi": "Nằm trọn trong bồn địa màu mỡ giữa dãy Tần Lĩnh ở phía bắc và dãy Đại Ba Sơn ở phía nam, Hán Trung là nơi phát tích của vương triều nhà Hán khi Lưu Bang được phong làm Hán Vương năm 206 TCN và bái Hàn Tín làm đại tướng tại Bái Tướng Đàn. Từ đây, quân Hán vượt sạn đạo Tần Lĩnh tiến đánh Quan Trung, định đoạt cục diện Hán - Sở tranh hùng. Sang thời Tam Quốc, Hán Trung là bàn đạp sinh tử mà Lưu Bị chiếm được sau chiến dịch núi Định Quân và là căn cứ hậu cần tối quan trọng cho các chiến dịch Bắc phạt của Gia Cát Lượng, người hiện yên nghỉ tại Vũ Hầu Mộ ở huyện Miễn.",
    "historicalRoleEn": "Cradled in a fertile basin between the Qinling Mountains to the north and the Daba Mountains to the south, Hanzhong is the historical birthplace of the Han Dynasty. In 206 BCE, Liu Bang was enfeoffed here as King of Han and appointed General Han Xin at the Baitiang Altar before marching across the Qinling plank roads to unify China. During the Three Kingdoms era, Hanzhong became the strategic stronghold captured by Liu Bei at Mount Dingjun and served as the forward logistics base for Zhuge Liang's Northern Expeditions, with his tomb preserved in nearby Mian County.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Bảo tàng Hán Trung (đặt tại di chỉ Cổ Hán Đài – hành cung xưa của Lưu Bang) để xem bộ Thạch Môn Thập Tam Phẩm bia khắc đá cổ nổi tiếng nhất lịch sử thư pháp Trung Quốc.",
      "Chiều Ngày 1: Ghé Bái Tướng Đàn nơi Lưu Bang phong tướng cho Hàn Tín, sau đó đi thuyền tham quan khu thắng cảnh Thạch Môn Sạn Đạo dọc sông Bao Cốc.",
      "Sáng Ngày 2: Di chuyển sang huyện Miễn viếng Vũ Hầu Từ và Vũ Hầu Mộ nằm dưới rặng tùng bách cổ thụ bên chân núi Định Quân.",
      "Chiều Ngày 2: Tham quan di tích Mộ Trương Khiên (huyện Thành Cố) – vị sứ giả khai mở Con đường Tơ lụa, rồi về trung tâm ăn bánh cuốn nóng Hán Trung trước khi lên tàu cao tốc."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Hanzhong Museum housed inside the Ancient Han Terrace (Liu Bang's former palace), focusing on the Thirteen Stone Gate Inscriptions prized in Chinese calligraphy.",
      "Day 1 Afternoon: Visit the General-Appointment Altar where Liu Bang commissioned Han Xin, then explore the Shimen Plank Road scenic area along the Baogu River.",
      "Day 2 Morning: Travel to Mian County to visit the Wuhou Memorial Temple and the Tomb of Zhuge Liang shaded by ancient cypresses near Mount Dingjun.",
      "Day 2 Afternoon: Visit the UNESCO-listed Tomb of Zhang Qian in Chenggu County, pioneer of the Silk Road, before returning downtown for hot rice-flour noodles and departing by high-speed rail."
    ],
    "signatureDishes": [
      {
        "zh": "汉中热米皮",
        "pinyin": "Hànzhōng Rèmǐpí",
        "vi": "Bánh phở gạo hấp nóng trộn ớt Hán Trung",
        "en": "Hanzhong Steamed Hot Rice Noodles in Chili Oil"
      },
      {
        "zh": "菜豆腐",
        "pinyin": "Cài Dòufu",
        "vi": "Đậu phụ nấu rau cải chấm nước mắm ớt",
        "en": "Hanzhong Vegetable-Curd Tofu Soup"
      },
      {
        "zh": "核桃馍",
        "pinyin": "Hétáo Mó",
        "vi": "Bánh nướng nhân hạt óc chó giòn rụm",
        "en": "Crispy Walnut-Stuffed Baked Flatbread"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Thành phố Hán Trung (汉中市博物馆 - 古汉台) lưu giữ nguyên bản Thạch Môn Thập Tam Phẩm gồm các tấm bia khắc chữ lệ và chữ khải thời Hán - Ngụy như Thạch Môn Tụng, Cổn Tuyết (chữ khắc duy nhất tương truyền của Tào Tháo) được di dời nguyên vẹn trước khi xây đập Thạch Môn.",
    "museumMustSeeEn": "The Hanzhong Municipal Museum (Ancient Han Terrace) preserves the original Thirteen Stone Gate Inscriptions, including the Han Dynasty Shimen Ode and Gunxue (the sole surviving calligraphy attributed to Cao Cao), relocated from cliff faces prior to reservoir construction.",
    "vietnamConnectionVi": "Hán Trung là không gian bối cảnh trung tâm của tiểu thuyết Tam Quốc Diễn Nghĩa (với các điển tích Hán Trung Vương Lưu Bị, Núi Định Quân và Kỳ Sơn Bắc Phạt) – tác phẩm văn học cổ điển có sức ảnh hưởng sâu rộng bậc nhất trong văn hóa đọc, nghệ thuật tuồng chèo và tư duy quân sự dân gian tại Việt Nam. Bên cạnh đó, kỹ thuật làm bánh phở gạo hấp nóng (nhiệt mễ bì) ở vùng trồng lúa nước Hán Trung có nét gần gũi rõ rệt với bánh cuốn và phở gạo Việt Nam."
  },
  {
    "id": "city-25-kunming",
    "nameZh": "昆明",
    "pinyin": "Kūnmíng",
    "hanViet": "Côn Minh",
    "nameVi": "Côn Minh",
    "nameEn": "Kunming",
    "provinceId": "yunnan",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "昆明南站",
        "stationNameEn": "Kunming South Railway Station",
        "keyLines": [
          "Shanghai-Kunming HSR",
          "Nanning-Kunming HSR",
          "China-Laos Railway"
        ],
        "travelMinFromHub": 135
      },
      {
        "stationZh": "昆明站",
        "stationNameEn": "Kunming Railway Station",
        "keyLines": [
          "Kunming-Chuxiong-Dali Railway",
          "Kunming-Yuxi-Hekou Railway",
          "China-Laos Railway"
        ],
        "travelMinFromHub": 150
      }
    ],
    "historicalRoleVi": "Tọa lạc trên cao nguyên Vân Quý bên bờ hồ Điền Trì với khí hậu ôn hòa quanh năm nên mang danh hiệu Xuân Thành, Côn Minh từng là trung tâm của Vương quốc Cổ Điền thời Chiến Quốc - Tây Hán với nền văn minh thanh đồng rực rỡ. Sang thời Nam Chiếu và Đại Lý, nơi đây là Đông Đô Thác Đông Thành trước khi trở thành tỉnh lỵ Vân Nam dưới triều Nguyên do Tái Điển Xích đặt nền móng trị thủy. Trong Chiến tranh Thế giới thứ Hai, Côn Minh là hậu phương giáo dục và quân sự quan trọng nơi Đại học Liên hợp Tây Nam (Tây Nam Liên Đại) hoạt động và là điểm đầu tuyến Đường sắt Điền Việt nối thẳng ra biển Đông.",
    "historicalRoleEn": "Positioned on the Yunnan-Guizhou Plateau beside Dianchi Lake with a temperate climate known as the Spring City, Kunming was the heartland of the ancient bronze-age Dian Kingdom during the Warring States and Western Han eras. Under the Nanzhao and Dali kingdoms it served as the eastern capital Tuodong before becoming Yunnan's provincial seat under Yuan governor Sayyid Ajall Shams al-Din. During World War II, Kunming hosted the National Southwestern Associated University and acted as a crucial logistics hub connected to the South China Sea via the Yunnan-Vietnam Railway.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Bảo tàng Tỉnh Vân Nam chiêm ngưỡng quốc bảo Ngưu Hổ Đồng Án và trống đồng Cổ Điền, sau đó dạo phố cổ Quan Độ ngay đối diện.",
      "Chiều Ngày 1: Ghé thăm Công viên Thúy Hồ, Trường Võ bị Lục quân Vân Nam và di tích Đại học Liên hợp Tây Nam để tìm hiểu lịch sử cận đại Côn Minh.",
      "Sáng Ngày 2: Khám phá Rừng Đá Thạch Lâm (di sản địa chất karst thế giới) hoặc đi cáp treo lên Tây Sơn Long Môn nhìn toàn cảnh hồ Điền Trì.",
      "Chiều Ngày 2: Tham quan Đại Quan Lầu đọc bài trường liên 180 chữ nổi tiếng thời Thanh, dạo phố cũ Côn Minh và thưởng thức bún qua cầu truyền thống."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit the Yunnan Provincial Museum to see the Ancient Dian Kingdom Cow-and-Tiger Bronze Table and bronze drums, then explore Guandu Old Town directly across the street.",
      "Day 1 Afternoon: Walk around Green Lake Park, tour the historic Yunnan Military Academy, and visit the National Southwestern Associated University site.",
      "Day 2 Morning: Take a half-day trip to the UNESCO-listed Stone Forest karst formations or ride the cableway up Western Hills Dragon Gate overlooking Dianchi Lake.",
      "Day 2 Afternoon: Visit Daguan Pavilion to read its famous 180-character Qing couplet, stroll Kunming Old Street, and dine on Crossing-the-Bridge Rice Noodles."
    ],
    "signatureDishes": [
      {
        "zh": "过桥米线",
        "pinyin": "Guòqiáo Mǐxiàn",
        "vi": "Bún qua cầu Vân Nam",
        "en": "Yunnan Crossing-the-Bridge Rice Noodles"
      },
      {
        "zh": "汽锅鸡",
        "pinyin": "Qìguōjī",
        "vi": "Gà hầm nồi hơi gốm Kiến Thủy",
        "en": "Jianshui Clay Steam-Pot Chicken"
      },
      {
        "zh": "野生菌火锅",
        "pinyin": "Yěshēngjūn Huǒguō",
        "vi": "Lẩu nấm rừng cao nguyên Vân Nam",
        "en": "Yunnan Wild Mushroom Hotpot"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Tỉnh Vân Nam (云南省博物馆) nổi tiếng với chiếc Ngưu Hổ Đồng Án thời Chiến Quốc, ấn vàng Điền Vương Chi Ấn thời Tây Hán, trống đồng đựng vỏ ốc bối (trữ bối khí) khắc cảnh tế lễ Cổ Điền và tượng Quan Âm đồng mạ vàng thời Đại Lý.",
    "museumMustSeeEn": "The Yunnan Provincial Museum houses the Warring States Cow-and-Tiger Bronze Altar, the Western Han Gold Seal of the King of Dian, elaborate bronze cowrie-shell containers depicting Dian rituals, and gilt-bronze Avalokiteshvara statues from the Dali Kingdom.",
    "vietnamConnectionVi": "Côn Minh có mối liên hệ lịch sử và kinh tế đặc biệt sâu sắc với Việt Nam thông qua tuyến Đường sắt Điền Việt (Hải Phòng - Hà Nội - Lào Cai - Côn Minh) khánh thành năm 1910, từng đưa hàng hóa và nhân sĩ hai nước giao lưu tấp nập suốt thế kỷ XX. Bảo tàng Tỉnh Vân Nam cũng lưu giữ hệ thống trống đồng Cổ Điền có quan hệ họ hàng khảo cổ chặt chẽ với trống đồng văn hóa Đông Sơn của Việt Nam; ngoài ra Chủ tịch Hồ Chí Minh từng hoạt động cách mạng tại Côn Minh năm 1940 và căn nhà lưu niệm của Người tại đường Hoa Sơn Nam vẫn được bảo tồn."
  },
  {
    "id": "city-26-dali",
    "nameZh": "大理",
    "pinyin": "Dàlǐ",
    "hanViet": "Đại Lý",
    "nameVi": "Đại Lý",
    "nameEn": "Dali",
    "provinceId": "yunnan",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "大理站",
        "stationNameEn": "Dali Railway Station",
        "keyLines": [
          "Kunming-Chuxiong-Dali Railway",
          "Dali-Lijiang Railway",
          "Dali-Baoshan Railway"
        ],
        "travelMinFromHub": 120
      }
    ],
    "historicalRoleVi": "Nằm kẹp giữa dãy Thương Sơn hùng vĩ và mặt hồ Nhĩ Hải trong xanh, Đại Lý là kinh đô của hai vương quốc hùng mạnh Nam Chiếu (738-902) và Đại Lý (937-1253) do người Bạch xây dựng suốt hơn năm thế kỷ. Dưới triều họ Đoàn, nơi đây trở thành trung tâm Phật giáo Mật tông thịnh đạt của vùng Tây Nam, để lại quần thể Sùng Thánh Tự Tam Tháp nổi tiếng. Vị trí yết hầu trên Trà Mã Cổ Đạo và Con đường Tơ lụa Tây Nam giúp Đại Lý kết nối giao thương tơ lụa, trà Phổ Nhĩ và ngựa chiến giữa Tứ Xuyên, Tây Tạng và Myanmar.",
    "historicalRoleEn": "Positioned between the Cangshan mountain range and Erhai Lake, Dali served for over five centuries as the capital of the Nanzhao Kingdom (738-902) and the Dali Kingdom (937-1253) led by the Bai people. Under the Duan royal lineage, it developed into southwestern China's foremost center of Esoteric Buddhism, epitomized by the Three Pagodas of Chongsheng Temple. Straddling both the Ancient Tea Horse Road and the Southern Silk Road, Dali linked trade in Pu'er tea, silk, and horses across Sichuan, Tibet, and Myanmar.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Sùng Thánh Tự Tam Tháp với ngọn Thiên Tầm Tháp xây từ thế kỷ IX thời Nam Chiếu, sau đó ghé Thành cổ Đại Lý dạo đường Phục Hưng và Phủ Đề Đốc.",
      "Chiều Ngày 1: Đạp xe dọc hành lang sinh thái ven hồ Nhĩ Hải qua bến Long Kham và làng cổ Bạch tộc Tài Thôn ngắm bóng mây Thương Sơn.",
      "Sáng Ngày 2: Di chuyển lên cổ trấn Hỷ Châu tham quan cụm biệt thự Nghiêm Gia Đại Viện tiêu biểu cho kiến trúc Tam Phường Nhất Chiếu Bích của người Bạch và thử nghề nhuộm chàm Chu Thành.",
      "Chiều Ngày 2: Đi cáp treo Thương Sơn hoặc ghé Bảo tàng Châu Tự trị Đại Lý trước khi lên tàu tại ga Đại Lý đi Lệ Giang hoặc về Côn Minh."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Three Pagodas of Chongsheng Temple anchored by the ninth-century Qianxun Pagoda, then walk through Dali Ancient City along Fuxing Road and the former Military Governor's Mansion.",
      "Day 1 Afternoon: Cycle along the Erhai Lake ecological corridor from Longkan Pier to Caicun Bai village for views of the Cangshan peaks.",
      "Day 2 Morning: Visit Xizhou Old Town to inspect the Yan Family Compound illustrating classic Bai courtyard architecture, then experience traditional indigo tie-dyeing in Zhoucheng.",
      "Day 2 Afternoon: Ride the Cangshan cableway or tour the Dali Prefectural Museum before taking the train onward from Dali Railway Station."
    ],
    "signatureDishes": [
      {
        "zh": "大理砂锅鱼",
        "pinyin": "Dàlǐ Shāguōyú",
        "vi": "Cá hồ Nhĩ Hải om nồi đất Đại Lý",
        "en": "Dali Erhai Lake Claypot Fish"
      },
      {
        "zh": "喜洲粑粑",
        "pinyin": "Xǐzhōu Bāba",
        "vi": "Bánh nướng hai mặt Hỷ Châu nhân mặn ngọt",
        "en": "Xizhou Crispy Layered Wheat Flatbread"
      },
      {
        "zh": "乳扇",
        "pinyin": "Rǔshān",
        "vi": "Phô mai sữa bò phơi quạt nướng mật hoa hồng",
        "en": "Grilled Bai Milk Fan Cheese with Rose Jam"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Châu Tự trị Đại Lý (大理白族自治州博物馆) và khu trưng bày Sùng Thánh Tự lưu giữ hàng trăm pháp khí vàng bạc, tượng Quan Âm kim đồng và kinh quyển thời Nam Chiếu - Đại Lý khai quật trong đỉnh Thiên Tầm Tháp cùng bức họa Trường Quyển Trương Thắng Ôn (bản sao nghiên cứu).",
    "museumMustSeeEn": "The Dali Prefectural Museum and Chongsheng Temple Relic Hall exhibit gold and silver Buddhist ritual vessels, gilt-bronze Avalokiteshvara icons, and sutras recovered from the spire of Qianxun Pagoda, alongside reproductions of the 12th-century Zhang Shengwen Buddhist scroll.",
    "vietnamConnectionVi": "Trong lịch sử trung đại, Vương quốc Nam Chiếu và Vương quốc Đại Lý có quan hệ địa chính trị trực tiếp với An Nam Đô Hộ Phủ thời Đường (cuộc chiến Nam Chiếu - Giao Châu thế kỷ IX) và triều Lý - Trần của Đại Việt. Về giao lưu văn hóa đại chúng hiện đại, hình ảnh nước Đại Lý và dòng họ Đoàn qua tiểu thuyết kiếm hiệp Kim Dung cũng khiến địa danh này trở nên cực kỳ quen thuộc với độc giả và du khách Việt Nam."
  },
  {
    "id": "city-27-lijiang",
    "nameZh": "丽江",
    "pinyin": "Lìjiāng",
    "hanViet": "Lệ Giang",
    "nameVi": "Lệ Giang",
    "nameEn": "Lijiang",
    "provinceId": "yunnan",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "丽江站",
        "stationNameEn": "Lijiang Railway Station",
        "keyLines": [
          "Dali-Lijiang Railway",
          "Lijiang-Shangri-La Railway"
        ],
        "travelMinFromHub": 210
      }
    ],
    "historicalRoleVi": "Hình thành từ cuối thời Tống - đầu thời Nguyên dưới sự cai quản của dòng họ Mộc thổ ty người Nạp Tây, Cổ thành Lệ Giang (Đại Nghiên) nổi tiếng với mạng lưới kênh rạch dẫn nước tuyết từ Ngọc Long Tuyết Sơn len lỏi qua từng con phố lát đá ngũ sắc mà không cần tường thành bao quanh. Nhờ nằm ngay ngã ba Trà Mã Cổ Đạo nối Vân Nam với Tây Tạng và Tứ Xuyên, Lệ Giang phát triển thành chợ phiên giao dịch trà, muối và đồng sầm uất. Nơi đây đồng thời bảo tồn chữ tượng hình Đông Ba – hệ thống chữ viết tượng hình sống duy nhất còn được sử dụng trên thế giới – cùng dàn nhạc cổ Nạp Tây lưu giữ giai điệu thời Đường Tống.",
    "historicalRoleEn": "Developed from the late Song and early Yuan periods under the hereditary Mu chieftains of the Naxi people, Lijiang Old Town (Dayan) is renowned for its unfortified urban plan laced with snowmelt canals fed from Jade Dragon Snow Mountain. Positioned at a vital junction of the Ancient Tea Horse Road linking Yunnan with Tibet and Sichuan, it thrived as a trading hub for tea, salt, and copperware. Lijiang preserves the Dongba pictographic script—the world's only living pictographic writing system—as well as Naxi ancient orchestral music preserving Tang and Song melodies.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Mộc Phủ (phủ đệ thổ ty họ Mộc được mệnh danh Tử Cấm Thành thu nhỏ vùng Tây Nam), leo lên Vạn Cổ Lâu trên đồi Sư Tử ngắm toàn cảnh mái ngói âm dương cổ thành.",
      "Chiều Ngày 1: Dạo bộ từ Tứ Phương Nhai qua cầu Đại Thạch tới Công viên Hắc Long Đàm ngắm bóng Ngọc Long Tuyết Sơn soi xuống mặt hồ và thăm Bảo tàng Văn hóa Đông Ba.",
      "Sáng Ngày 2: Di chuyển lên Khu thắng cảnh Ngọc Long Tuyết Sơn đi cáp treo Công viên Băng Xuyên hoặc thung lũng Lam Nguyệt Cốc có làn nước xanh ngọc bích.",
      "Chiều Ngày 2: Ghé cổ trấn Bạch Sa xem bích họa thời Minh kết hợp ba tôn giáo và cổ trấn Thúc Hà yên tĩnh trước khi kết thúc hành trình."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Mu Family Mansion (the hereditary chieftain palace) and climb Wangu Pavilion atop Lion Hill for panoramic views over Dayan's tiled roofs.",
      "Day 1 Afternoon: Walk from Square Street across Big Stone Bridge to Black Dragon Pool Park for reflections of Jade Dragon Snow Mountain, then visit the Dongba Culture Museum.",
      "Day 2 Morning: Take a morning excursion to Jade Dragon Snow Mountain, riding the Glacier Park cableway and walking along the turquoise terraces of Blue Moon Valley.",
      "Day 2 Afternoon: Visit Baisha Old Town to inspect Ming-era syncretic murals and stroll the quiet canals of Shuhe Old Town before departure."
    ],
    "signatureDishes": [
      {
        "zh": "腊排骨火锅",
        "pinyin": "Là Páigǔ Huǒguō",
        "vi": "Lẩu sườn heo ướp muối phơi gió Lệ Giang",
        "en": "Lijiang Cured Pork Ribs Hotpot"
      },
      {
        "zh": "鸡豆凉粉",
        "pinyin": "Jīdòu Liángfěn",
        "vi": "Thạch đậu gà đen chiên hoặc trộn cay",
        "en": "Naxi Black Chickpea Jelly"
      },
      {
        "zh": "丽江粑粑",
        "pinyin": "Lìjiāng Bāba",
        "vi": "Bánh nướng nhiều lớp kiểu Nạp Tây",
        "en": "Lijiang Flaky Griddle Flatbread"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Văn hóa Đông Ba Lệ Giang (丽江东巴文化博物馆) và Di tích Bích họa Bạch Sa trưng bày hơn một nghìn bản kinh viết bằng chữ tượng hình Đông Ba trên giấy thủ công, pháp khí lễ nghi Nạp Tây và 44 bức bích họa thời Minh - Thanh tại Đại Bảo Tích Cung hòa quyện Phật giáo Hán truyền, Tạng truyền và Đạo giáo.",
    "museumMustSeeEn": "The Lijiang Dongba Culture Museum and Baisha Mural Hall preserve over a thousand handmade paper manuscripts written in Dongba pictographs, Naxi ceremonial artifacts, and 44 Ming-Qing murals inside Dabaoji Palace blending Han Buddhist, Tibetan Buddhist, and Daoist iconography.",
    "vietnamConnectionVi": "Chữ viết tượng hình Đông Ba và âm nhạc cung đình Nạp Tây được bảo tồn nguyên vẹn tại Lệ Giang là nguồn tham chiếu quan trọng cho giới nghiên cứu di sản phi vật thể Việt Nam khi đối chiếu với việc bảo tồn chữ Nôm Tày, chữ Thái cổ và Nhã nhạc cung đình Huế. Lệ Giang cùng tuyến đường sắt nối từ Côn Minh cũng là một trong những điểm đến di sản văn hóa Trung Quốc được du khách Việt Nam lựa chọn nhiều nhất."
  },
  {
    "id": "city-28-shangri-la",
    "nameZh": "香格里拉",
    "pinyin": "Xiānggélǐlā",
    "hanViet": "Hương Cách Lý Lạp",
    "nameVi": "Hương Cách Lý Lạp",
    "nameEn": "Shangri-La",
    "provinceId": "yunnan",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "香格里拉站",
        "stationNameEn": "Shangri-La Railway Station",
        "keyLines": [
          "Lijiang-Shangri-La Railway"
        ],
        "travelMinFromHub": 335
      }
    ],
    "historicalRoleVi": "Xưa gọi là Trung Điện (tiếng Tạng là Kiến Đường), Hương Cách Lý Lạp là thủ phủ châu tự trị Tạng Địch Khánh nằm ở độ cao trung bình 3.300 mét nơi giao thoa ba tỉnh Vân Nam, Tứ Xuyên và Tây Tạng. Từ thời Đường, khu vực này là trạm nghỉ chiến lược của các đoàn ngựa thồ trà Phổ Nhĩ từ Vân Nam vượt đèo tuyết tiến vào Lhasa trên Trà Mã Cổ Đạo. Năm 1679, dưới sự chủ trì của Đạt Lai Lạt Ma đời thứ Năm và sự ủng hộ của triều đình Khang Hy, tu viện Ganden Sumtseling (Tùng Tán Lâm Tự) được xây dựng, biến nơi đây thành trung tâm Phật giáo Tạng truyền lớn nhất vùng Khang Ba phía nam.",
    "historicalRoleEn": "Historically known as Zhongdian (Gyalthang in Tibetan), Shangri-La is the capital of Diqing Tibetan Autonomous Prefecture at an elevation of 3,300 meters where Yunnan, Sichuan, and Tibet converge. Since the Tang Dynasty, it served as an essential staging post for mule caravans carrying Yunnan Pu'er tea across alpine passes to Lhasa along the Ancient Tea Horse Road. Founded in 1679 under the Fifth Dalai Lama with Kangxi imperial patronage, Ganden Sumtseling Monastery established the city as the foremost Tibetan Buddhist center in southern Kham.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Viếng Tùng Tán Lâm Tự (Ganden Sumtseling) – tu viện Phật giáo Tạng truyền lớn nhất tỉnh Vân Nam, quan sát điện thờ mái đồng mạ vàng và hồ Lamu Yangcuo.",
      "Chiều Ngày 1: Dạo bộ Thành cổ Độc Khắc Tông (Thành Ánh Trăng) tuổi đời hơn 1.300 năm, quay đại kinh luân cao 21 mét trên công viên Quy Sơn và thăm Bảo tàng Châu Địch Khánh.",
      "Sáng Ngày 2: Khám phá Công viên Quốc gia Phổ Đạt Thố với hồ Chúc Đô, rừng vân sam nguyên sinh và đồng cỏ cao nguyên ở độ cao trên 3.500 mét.",
      "Chiều Ngày 2: Dạo ven thảo nguyên và hồ ngập nước Nạp Phạ Hải ngắm đàn bò yak, sau đó thưởng thức trà bơ và lẩu thịt bò yak trước khi ra ga Hương Cách Lý Lạp."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit Ganden Sumtseling Monastery, Yunnan's largest Tibetan Buddhist monastery, admiring its gilded bronze roofs and the reflective waters of Lamu Yangcuo Lake.",
      "Day 1 Afternoon: Walk through 1,300-year-old Dukezong Ancient Town, turn the 21-meter-tall golden prayer wheel atop Guishan Park, and tour the Diqing Tibetan Museum.",
      "Day 2 Morning: Explore Pudacuo National Park, walking the boardwalks around Shudu Lake through subalpine spruce forests and highland meadows above 3,500 meters.",
      "Day 2 Afternoon: Loop around Napahai Wetland and Grassland to observe grazing yaks, then enjoy butter tea and yak beef hotpot before departing from Shangri-La Station."
    ],
    "signatureDishes": [
      {
        "zh": "牦牛肉火锅",
        "pinyin": "Máoniúròu Huǒguō",
        "vi": "Lẩu thịt bò yak cao nguyên Tạng",
        "en": "Highland Yak Beef Hotpot"
      },
      {
        "zh": "酥油茶",
        "pinyin": "Sūyóuchá",
        "vi": "Trà bơ yak truyền thống người Tạng",
        "en": "Tibetan Yak Butter Tea"
      },
      {
        "zh": "青稞饼",
        "pinyin": "Qīngkēbǐng",
        "vi": "Bánh nướng bột lúa mạch thanh khoa",
        "en": "Roasted Highland Barley Flatbread"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Châu Tự trị Tạng Địch Khánh (迪庆藏族自治州博物馆) và điện chính Tùng Tán Lâm Tự trưng bày bộ tranh cuộn Thangka cổ, tượng đồng mạ vàng Tông Khách Ba cao 8 mét, kinh bản lá bối chữ Tạng và các hiện vật giao thương trên Trà Mã Cổ Đạo.",
    "museumMustSeeEn": "The Diqing Tibetan Autonomous Prefecture Museum and the main assembly hall of Sumtseling Monastery preserve antique Thangka scrolls, an eight-meter gilt-bronze statue of Tsongkhapa, Tibetan scriptural editions, and historical caravan gear from the Ancient Tea Horse Road.",
    "vietnamConnectionVi": "Tuyến đường sắt Lệ Giang - Hương Cách Lý Lạp khai thông cuối năm 2023 đã nối liền mạch mạng lưới tàu động lực từ ga Lào Cai - Hà Khẩu qua Côn Minh lên tận cửa ngõ cao nguyên Thanh Tạng. Giới nghiên cứu dân tộc học Việt Nam cũng thường khảo sát mô hình bảo tồn kiến trúc gỗ đất và kinh tế du lịch cộng đồng người Tạng tại Độc Khắc Tông để tham khảo cho vùng núi cao Tây Bắc Việt Nam."
  },
  {
    "id": "city-29-jianshui",
    "nameZh": "建水",
    "pinyin": "Jiànshuǐ",
    "hanViet": "Kiến Thủy",
    "nameVi": "Kiến Thủy",
    "nameEn": "Jianshui",
    "provinceId": "yunnan",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "建水站",
        "stationNameEn": "Jianshui Railway Station",
        "keyLines": [
          "Kunming-Yuxi-Hekou Railway",
          "Kunming-Jianshui C-Series EMU"
        ],
        "travelMinFromHub": 115
      }
    ],
    "historicalRoleVi": "Xưa gọi là Lâm An, Kiến Thủy thuộc châu Hồng Hà phía nam Vân Nam được xây dựng thành lũy từ năm 810 thời Nam Chiếu và phát triển rực rỡ suốt hai triều Minh - Thanh. Nhờ truyền thống khoa cử hưng thịnh đứng đầu vùng Điền Nam, Kiến Thủy sở hữu Văn Miếu quy mô lớn thứ hai Trung Quốc chỉ sau Khúc Phụ cùng khu trường thi Học Chính Khảo Bằng còn nguyên vẹn. Ngoài ra, nghề gốm Tử Đào Kiến Thủy với kỹ thuật khắc âm bản và đánh bóng không tráng men đã được xếp vào nhóm Tứ Đại Danh Đào của Trung Hoa, đồng thời địa phương giữ nguyên hàng chục giếng cổ và cầu đá cổ trên tuyến giao thương xuống lưu vực sông Hồng.",
    "historicalRoleEn": "Historically known as Lin'an, Jianshui in southern Yunnan's Honghe Prefecture was fortified in 810 CE under the Nanzhao Kingdom and flourished throughout the Ming and Qing dynasties. Celebrated as southern Yunnan's foremost center of imperial scholarship, it preserves China's second-largest Confucian Temple after Qufu alongside an intact provincial examination hall. Jianshui is equally renowned for its unglazed, hand-carved and stone-burnished purple clay pottery—one of China's Four Famous Potteries—as well as historic stone bridges and ancient wells along trade routes descending toward the Red River basin.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Cổng Triều Dương Lâu xây dựng năm 1389 (sớm hơn Thiên An Môn 28 năm), sau đó đi bộ dọc phố Lâm An thăm Văn Miếu Kiến Thủy với hồ Bán Trì rộng lớn.",
      "Chiều Ngày 1: Khám phá Chu Gia Hoa Viên (khu dinh thự thương nhân cuối thời Thanh với hơn 40 sân trong) và Trường thi Học Chính Khảo Bằng, ghé giếng cổ Đại Bản Tỉnh nếm đậu phụ nướng.",
      "Sáng Ngày 2: Trải nghiệm chuyến tàu hỏa khổ hẹp lịch sử từ ga Lâm An đi qua Cầu Song Long 17 nhịp thời Càn Long, ga Hương Hội Kiều kiểu Pháp và làng cổ Đoàn Sơn.",
      "Chiều Ngày 2: Ghé Phố Gốm Tử Đào Kiến Thủy tham quan xưởng nung thủ công và Bảo tàng Tử Đào trước khi lên tàu tại ga Kiến Thủy."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit Chaoyang Gate Tower built in 1389 (predating Tiananmen by 28 years), then walk Lin'an Street to tour the expansive Jianshui Confucian Temple and its Pan Pond.",
      "Day 1 Afternoon: Explore the Zhu Family Garden with its over forty interconnected Qing courtyards and the Imperial Examination Hall, stopping by Daban Well for grilled tofu.",
      "Day 2 Morning: Ride the heritage narrow-gauge steam-style train from Lin'an Station across the 17-arch Double Dragon Bridge, stopping at Xianghuiqiao Station and Tuanshan Historic Village.",
      "Day 2 Afternoon: Visit the Jianshui Purple Pottery Street and Pottery Museum to watch artisans carve and burnish clay vessels before departing from Jianshui Station."
    ],
    "signatureDishes": [
      {
        "zh": "建水烧豆腐",
        "pinyin": "Jiànshuǐ Shāo Dòufu",
        "vi": "Đậu phụ lên men nướng than hoa Kiến Thủy",
        "en": "Jianshui Charcoal-Grilled Fermented Tofu"
      },
      {
        "zh": "建水汽锅鸡",
        "pinyin": "Jiànshuǐ Qìguōjī",
        "vi": "Gà hầm nồi hơi gốm tử đào Kiến Thủy",
        "en": "Jianshui Purple-Clay Steam-Pot Chicken"
      },
      {
        "zh": "草芽米线",
        "pinyin": "Cǎoyá Mǐxiàn",
        "vi": "Bún chồi cỏ nến Thảo Nha Kiến Thủy",
        "en": "Jianshui Cattail-Shoot Rice Noodles"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Gốm Tử Đào Kiến Thủy (建水紫陶博物馆) và Khu di tích Văn Miếu Kiến Thủy lưu giữ các tác phẩm ấm trà, bình hoa tử đào khắc thư pháp thời Thanh - Dân Quốc, bia đá khuyến học thời Minh và kiến trúc cổng đá Thái Hòa Nguyên Khí chạm khắc tinh xảo.",
    "museumMustSeeEn": "The Jianshui Purple Pottery Museum and Jianshui Confucian Temple preserve Qing and Republican calligraphy-inlaid purple clay teapots and vases, Ming Dynasty educational steles, and the finely carved Taihe Yuanqi stone archway.",
    "vietnamConnectionVi": "Kiến Thủy nằm ngay trên hành lang lưu vực sông Hồng và tuyến đường sắt Côn Minh - Ngọc Khê - Hà Khẩu nối thẳng sang cửa khẩu Lào Cai của Việt Nam (chỉ cách Hà Khẩu khoảng hơn 2 giờ tàu). Đặc biệt, tuyến tàu hỏa khổ mét (1.000 mm) cổ tại Kiến Thủy là nhánh nối lịch sử trực tiếp của tuyến Đường sắt Điền Việt nối xuống Hà Nội và Hải Phòng từ đầu thế kỷ XX; các thương nhân Lâm An xưa cũng thường xuôi sông Hồng buôn thiếc Cá Cựu và gốm sang Bắc Kỳ."
  },
  {
    "id": "city-30-tengchong",
    "nameZh": "腾冲",
    "pinyin": "Téngchōng",
    "hanViet": "Đằng Xung",
    "nameVi": "Đằng Xung",
    "nameEn": "Tengchong",
    "provinceId": "yunnan",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "保山站",
        "stationNameEn": "Baoshan Railway Station (Nearest 12306 Hub with Direct Shuttle to Tengchong)",
        "keyLines": [
          "Dali-Baoshan Railway",
          "Kunming-Baoshan C-Series EMU"
        ],
        "travelMinFromHub": 215
      }
    ],
    "historicalRoleVi": "Nằm tại cực tây tỉnh Vân Nam sát biên giới Myanmar trên vành đai núi lửa trẻ Đằng Xung, địa danh này từ thời Hán đã là cửa khẩu trọng yếu trên Con đường Tơ lụa Tây Nam (Thục Thân Độc Đạo) nối Tứ Xuyên qua Vân Nam sang Myanmar và Ấn Độ. Từ thời Minh - Thanh, Đằng Xung phát triển thành trung tâm chế tác và giao dịch ngọc phỉ thúy bậc nhất Trung Hoa, tạo nên cổ trấn Hoa kiều Hòa Thuận với thư viện nông thôn lớn nhất nước xây từ năm 1928. Trong Thế chiến thứ Hai, chiến dịch giải phóng Đằng Xung năm 1944 của quân viễn chinh Trung Quốc và lực lượng Đồng minh trên tuyến đường bộ Miến Điện - Vân Nam đã để lại di tích Quốc Thương Mộ Viên đầy trang nghiêm.",
    "historicalRoleEn": "Positioned in far western Yunnan near the Myanmar border atop a volcanic geothermal belt, Tengchong has served since Han times as a key border gateway on the Southern Silk Road linking Sichuan and Yunnan with Myanmar and India. From the Ming and Qing dynasties onward, it became China's premier jadeite carving and trading hub, nurturing Heshun Ancient Town and its famous 1928 rural public library founded by overseas merchants. During World War II, the 1944 Battle of Tengchong along the Burma-Yunnan front made it a landmark site commemorated at the National Martyrs Cemetery.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Dạo bộ Cổ trấn Hòa Thuận tham quan Thư viện Hòa Thuận, khu nhà cổ Hoa kiều và Bảo tàng Mã Bang tìm hiểu lịch sử thương đoàn ngựa thồ buôn ngọc sang Myanmar.",
      "Chiều Ngày 1: Viếng Quốc Thương Mộ Viên và Nhà tưởng niệm Kháng chiến Điền Tây để tìm hiểu chiến dịch tuyến đường bộ Miến Điện năm 1944.",
      "Sáng Ngày 2: Khám phá Công viên Địa nhiệt Nhiệt Hải với Đại Cổn Oa nước suối nóng sôi 96 độ C và Công viên Địa chất Núi lửa Đằng Xung.",
      "Chiều Ngày 2: Ghé Khu đất ngập nước Bắc Hải hoặc Làng Ngân Hạnh (vào mùa thu) rồi thưởng thức nồi đất Thổ Oa Tử trước khi quay về ga Bảo Sơn."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Stroll Heshun Ancient Town, visiting the 1928 Heshun Library, overseas merchant courtyard compounds, and the Caravan Museum documenting jade trade routes into Myanmar.",
      "Day 1 Afternoon: Pay respects at the National Martyrs Cemetery and tour the Western Yunnan Anti-Japanese War Memorial Hall detailing the 1944 Burma Road campaign.",
      "Day 2 Morning: Explore Rehai Geothermal Park featuring the 96-degree Celsius Big Boiling Pot spring, followed by the Tengchong Volcanic Geopark.",
      "Day 2 Afternoon: Visit Beihai Wetland Reserve or the Ginkgo Village in autumn, then dine on Tengchong Claypot before transferring to Baoshan Railway Station."
    ],
    "signatureDishes": [
      {
        "zh": "腾冲大救驾",
        "pinyin": "Téngchōng Dàjiùjià",
        "vi": "Bánh gạo xào trứng thịt Đại Cứu Giá",
        "en": "Tengchong Stir-Fried Rice Cakes (Royal Rescue)"
      },
      {
        "zh": "腾冲土锅子",
        "pinyin": "Téngchōng Tǔguōzi",
        "vi": "Lẩu nồi đất hầm thập cẩm Đằng Xung",
        "en": "Tengchong Slow-Simmered Volcanic Claypot"
      },
      {
        "zh": "稀豆粉",
        "pinyin": "Xīdòufěn",
        "vi": "Cháo bột đậu Hà Lan nóng ăn kèm bánh quẩy",
        "en": "Warm Spiced Pea-Flour Porridge with Dough Sticks"
      }
    ],
    "museumMustSeeVi": "Nhà tưởng niệm Kháng chiến Điền Tây (滇西抗战纪念馆) và Bảo tàng Phỉ Thúy Đằng Xung trưng bày hơn 12.000 kỷ vật chiến trường tuyến Miến Điện - Vân Nam, bức tường mũ sắt lịch sử cùng các tác phẩm điêu khắc ngọc phỉ thúy cổ truyền và giấy thủ công Đằng Xung.",
    "museumMustSeeEn": "The Western Yunnan Anti-Japanese War Memorial Hall and Tengchong Jadeite Museum display over 12,000 World War II Burma Road battlefield artifacts, a memorial wall of steel helmets, historic Burmese jadeite carvings, and traditional handmade Tengchong paper.",
    "vietnamConnectionVi": "Tuyến Con đường Tơ lụa Tây Nam đi qua Đằng Xung kết nối vào mạng lưới thương mại lục địa Đông Nam Á thời cổ trung đại, song hành với nhánh thương mại sông Hồng đi qua Giao Chỉ và Đại Việt. Món bánh gạo xào Đại Cứu Giá gắn với truyền thuyết Hoàng đế Vĩnh Lịch nhà Nam Minh trên đường rút chạy qua Vân Nam cũng phản ánh bối cảnh biến động lịch sử thế kỷ XVII có tác động trực tiếp đến làn sóng di dân Minh Hương sang Đàng Trong của Việt Nam."
  },
  {
    "id": "city-31-guiyang",
    "nameZh": "贵阳",
    "pinyin": "Guìyáng",
    "hanViet": "Quý Dương",
    "nameVi": "Quý Dương",
    "nameEn": "Guiyang",
    "provinceId": "guizhou",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "贵阳北站",
        "stationNameEn": "Guiyang North Railway Station",
        "keyLines": [
          "Shanghai-Kunming HSR",
          "Guiyang-Guangzhou HSR",
          "Chengdu-Guiyang HSR",
          "Guiyang-Nanning HSR"
        ],
        "travelMinFromHub": 120
      },
      {
        "stationZh": "贵阳东站",
        "stationNameEn": "Guiyang East Railway Station",
        "keyLines": [
          "Guiyang-Guangzhou HSR",
          "Chongqing-Guiyang Railway"
        ],
        "travelMinFromHub": 115
      }
    ],
    "historicalRoleVi": "Là thủ phủ tỉnh Quý Châu nằm giữa địa hình núi đá vôi karst xanh mát, Quý Dương trở thành trung tâm hành chính vùng Tây Nam kể từ khi nhà Minh thiết lập Quý Châu Bố Chính Sứ Ty năm 1413. Năm 1508, triết gia Vương Dương Minh bị biếm chức làm dịch thừa tại Long Trường (nay thuộc Tu Văn, Quý Dương) đã ngộ đạo và khai sinh học phái Dương Minh Tâm Học với thuyết Tri Hành Hợp Nhất, tạo bước ngoặt lớn cho lịch sử tư tưởng Đông Á. Bước sang thế kỷ XXI, nhờ mạng lưới đường sắt cao tốc tỏa bốn hướng và khí hậu mát mẻ, Quý Dương trở thành trung tâm dữ liệu lớn hàng đầu Trung Quốc.",
    "historicalRoleEn": "As the capital of Guizhou Province set amid forested karst hills, Guiyang emerged as southwestern China's administrative anchor after the Ming court established Guizhou Province in 1413. In 1508, philosopher Wang Yangming underwent his pivotal intellectual breakthrough while exiled as a postmaster in Longchang (modern Xiuwen, Guiyang), founding the School of Mind and the doctrine of Unity of Knowledge and Action that reshaped East Asian philosophy. Today, its four-way high-speed rail nexus and cool climate have also positioned Guiyang as China's flagship big-data hub.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Giáp Tú Lâu xây dựng năm 1598 bên dòng sông Nam Minh cùng Thúy Vi Viên, sau đó ghé Bảo tàng Tỉnh Quý Châu xem trang phục thêu bạc của người Miêu và người Đồng.",
      "Chiều Ngày 1: Di chuyển xuống Cổ trấn Thanh Nham – pháo đài quân sự bằng đá xanh xây từ năm 1378 thời Minh với tường thành leo dọc sườn núi và phố ẩm thực giò heo hầm.",
      "Sáng Ngày 2: Khởi hành đi Công viên Văn hóa Vương Dương Minh tại Long Trường (Tu Văn) tham quan Dương Minh Động và Hà Lậu Hiên nơi hình thành Tâm Học.",
      "Chiều Ngày 2: Dạo Công viên Kiềm Linh Sơn hoặc Phố ẩm thực Thanh Vân Thị Tập thưởng thức lẩu cá canh chua trước khi lên tàu cao tốc tại ga Quý Dương Bắc."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit Jiaxiu Pavilion built in 1598 on a rock islet in the Nanming River and adjacent Cuiwei Garden, then tour the Guizhou Provincial Museum for Miao and Dong silverwork and embroidery.",
      "Day 1 Afternoon: Travel south to Qingyan Ancient Town, a Ming Dynasty stone military garrison founded in 1378, walking its hilltop ramparts and tasting braised pork trotters.",
      "Day 2 Morning: Visit the Wang Yangming Cultural Park in Longchang (Xiuwen), inspecting Yangming Cave and the simple pavilion where he formulated the School of Mind.",
      "Day 2 Afternoon: Stroll Qianlingshan Park or Qingyun Market for sour-soup fish hotpot before boarding the high-speed train at Guiyang North Station."
    ],
    "signatureDishes": [
      {
        "zh": "酸汤鱼",
        "pinyin": "Suāntāngyú",
        "vi": "Lẩu cá canh chua cà chua lên men Quý Châu",
        "en": "Guizhou Fermented Red Sour-Soup Fish"
      },
      {
        "zh": "丝娃娃",
        "pinyin": "Sīwáwa",
        "vi": "Bánh tráng cuốn rau củ chấm nước chua cay Tư Oa Oa",
        "en": "Guiyang Vegetable Spring Rolls with Tangy Dip"
      },
      {
        "zh": "肠旺面",
        "pinyin": "Chángwàngmiàn",
        "vi": "Mì lòng heo tiết vịt dầu ớt đỏ Tràng Vượng",
        "en": "Guiyang Pork Intestine and Blood-Curd Noodles"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Tỉnh Quý Châu (贵州省博物馆) lưu giữ chiếc mũ phượng bằng vàng thời Minh từ mộ Dương Xán, bộ sưu tập trang phục thêu hoa văn sử thi và trang sức bạc của 17 dân tộc thiểu số Quý Châu, cùng hóa thạch thằn lằn biển Quý Châu Long thời Tam Điệp.",
    "museumMustSeeEn": "The Guizhou Provincial Museum houses a Ming Dynasty gold phoenix crown from the tomb of Yang Can, an extensive collection of silver regalia and embroidered textiles from Guizhou's ethnic minority communities, and Triassic Keichousaurus marine reptile fossils.",
    "vietnamConnectionVi": "Học thuyết Tri Hành Hợp Nhất của Vương Dương Minh khởi nguồn từ Quý Dương từng được các chí sĩ Duy Tân Việt Nam đầu thế kỷ XX như Phan Bội Châu và Phan Châu Trinh nghiên cứu sâu sắc để cổ vũ tinh thần thực học và cải cách. Đặc biệt, món cuốn Tư Oa Oa của Quý Dương với lớp bánh tráng bột mỏng cuốn hơn mười loại rau củ thái sợi chấm nước mắm ớt chua cay có kỹ thuật thưởng thức rất gần với gỏi cuốn và bánh tráng cuốn của Việt Nam; tuyến cao tốc Quý Dương - Nam Ninh cũng rút ngắn mạnh thời gian kết nối từ Hà Nội qua cửa khẩu Hữu Nghị."
  },
  {
    "id": "city-32-zunyi",
    "nameZh": "遵义",
    "pinyin": "Zūnyì",
    "hanViet": "Tuân Nghĩa",
    "nameVi": "Tuân Nghĩa",
    "nameEn": "Zunyi",
    "provinceId": "guizhou",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "遵义站",
        "stationNameEn": "Zunyi Railway Station",
        "keyLines": [
          "Chongqing-Guiyang Railway"
        ],
        "travelMinFromHub": 45
      }
    ],
    "historicalRoleVi": "Nằm phía bắc tỉnh Quý Châu bên cửa ngõ đi vào bồn địa Tứ Xuyên, Tuân Nghĩa xưa là trị sở của châu Bá Châu do gia tộc thổ ty họ Dương cai quản liên tục suốt hơn 700 năm từ thời Đường đến thời Minh. Di sản thành đá quân sự Hải Long Đồn xây trên đỉnh núi hiểm trở đã được UNESCO công nhận là Di sản Văn hóa Thế giới năm 2015, ghi dấu cuộc bình định Bá Châu năm 1600. Trong lịch sử cận đại, Hội nghị Tuân Nghĩa tháng 1 năm 1935 diễn ra giữa cuộc Trường Chinh đã tạo bước ngoặt quyết định cho cách mạng Trung Quốc; ngoài ra vùng sông Xích Thủy thuộc Tuân Nghĩa là cái nôi của nghề chưng cất rượu tương hương Mao Đài.",
    "historicalRoleEn": "Situated in northern Guizhou at the gateway to the Sichuan Basin, Zunyi was historically the seat of Bozhou, ruled continuously for over 700 years from the Tang to the Ming dynasty by the hereditary Yang chieftains. Their mountain stone fortress at Hailongtun, inscribed as a UNESCO World Heritage Site in 2015, marks the climactic Ming campaign of 1600. In modern history, the January 1935 Zunyi Conference during the Long March proved a decisive turning point, while the Chishui River valley within Zunyi is the birthplace of Maotai sauce-aroma baijiu.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Di tích Hội nghị Tuân Nghĩa (tòa nhà kết hợp kiến trúc Trung - Tây xây dựng đầu thập niên 1930) và nhà trưng bày lịch sử Trường Chinh, sau đó dạo phố Lao Thành.",
      "Chiều Ngày 1: Khởi hành đi Di sản Thế giới Hải Long Đồn leo qua chín cửa ải đá như Thiết Trụ Quan và Phi Phượng Quan để quan sát toàn cảnh pháo đài thổ ty thời Tống - Minh.",
      "Sáng Ngày 2: Di chuyển tới thị trấn Mao Đài (Nhân Hoài) bên dòng sông Xích Thủy thăm Trung Quốc Tửu Văn Hóa Thành tìm hiểu quy trình ủ men rượu tương hương truyền thống.",
      "Chiều Ngày 2: Quay về trung tâm Tuân Nghĩa thưởng thức bát mì thịt cừu cay buổi chiều và mua trà xanh Mi Đàm trước khi lên tàu cao tốc tại ga Tuân Nghĩa."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Zunyi Conference Site (a 1930s Sino-Western courtyard residence) and the Long March Exhibition Hall, then walk through the surrounding Laocheng historic quarter.",
      "Day 1 Afternoon: Travel to the UNESCO-listed Hailongtun Tusi Fortress, ascending its stone passes such as Tiezhu Pass and Feifeng Pass to inspect the Song-Ming mountain citadel.",
      "Day 2 Morning: Take a half-day trip to Maotai Town along the Chishui River to visit the China Liquor Culture City and learn about traditional sauce-aroma distillation.",
      "Day 2 Afternoon: Return to downtown Zunyi for a bowl of spicy mutton rice noodles and Meitan green tea before boarding the high-speed train at Zunyi Station."
    ],
    "signatureDishes": [
      {
        "zh": "遵义羊肉粉",
        "pinyin": "Zūnyì Yángròufěn",
        "vi": "Bún thịt cừu dầu ớt Hoa Tiêu Tuân Nghĩa",
        "en": "Zunyi Spicy Mutton Rice Noodles"
      },
      {
        "zh": "遵义豆花面",
        "pinyin": "Zūnyì Dòuhuāmiàn",
        "vi": "Mì tàu hũ non chấm nước sốt cay Đậu Hoa",
        "en": "Zunyi Silken Tofu-Curd Noodles"
      },
      {
        "zh": "乌江豆腐鱼",
        "pinyin": "Wūjiāng Dòufuyú",
        "vi": "Cá sông Ô Giang nấu đậu phụ sốt cay",
        "en": "Wujiang River Spicy Tofu Fish"
      }
    ],
    "museumMustSeeVi": "Khu di tích và Bảo tàng Hội nghị Tuân Nghĩa (遵义会议纪念馆) cùng Bảo tàng Di chỉ Hải Long Đồn trưng bày phòng họp nguyên trạng năm 1935, bản đồ hành quân Trường Chinh, các hiện vật gốm sứ và phù điêu đá thời Minh từ pháo đài thổ ty họ Dương.",
    "museumMustSeeEn": "The Zunyi Conference Memorial Museum and Hailongtun Archaeological Museum display the preserved 1935 conference room, Long March tactical maps, and Ming Dynasty ceramics, architectural stone carvings, and military relics excavated from the Yang chieftain fortress.",
    "vietnamConnectionVi": "Cơ chế quản trị thổ ty tự trị kéo dài nhiều thế kỷ tại Hải Long Đồn (Tuân Nghĩa) là tư liệu đối sánh trực tiếp với chế độ thổ ty và phụ đạo ở các châu mường vùng núi phía Bắc Đại Việt thời Lý - Trần - Lê. Bên cạnh đó, kỹ thuật lên men rượu ngũ cốc vùng sông Xích Thủy và văn hóa thưởng trà vùng Mi Đàm của Tuân Nghĩa cũng có nhiều nét gần gũi với truyền thống nấu rượu men lá và canh tác chè vùng cao Đông Bắc Việt Nam."
  },
  {
    "id": "city-33-fenghuang",
    "nameZh": "凤凰",
    "pinyin": "Fènghuáng",
    "hanViet": "Phượng Hoàng",
    "nameVi": "Phượng Hoàng",
    "nameEn": "Fenghuang",
    "provinceId": "hunan",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "凤凰古城站",
        "stationNameEn": "Fenghuanggucheng Railway Station",
        "keyLines": [
          "Zhangjiajie-Jishou-Huaihua HSR"
        ],
        "travelMinFromHub": 120
      }
    ],
    "historicalRoleVi": "Thành cổ Phượng Hoàng tọa lạc bên dòng Đà Giang thuộc châu tự trị Tương Tây, giữ vị trí tiền đồn quân sự và hành chính quan trọng ở vùng biên viễn tây nam Hồ Nam từ thời Minh Gia Tĩnh và Thanh Khang Hy. Triều đình nhà Minh cho xây dựng Trường Thành Miêu Cương bằng đá xanh để kiểm soát các tuyến sơn đạo nối liền Hồ Nam với Quý Châu, trong khi nhà Thanh đặt Trấn Can sảnh làm trung tâm đồn trú binh mã và thu thuế sơn lâm. Địa phương này còn là nơi sinh trưởng của nhà văn hiện đại Thẩm Tùng Văn, tác giả tiểu thuyết Biên Thành, cùng chính khách Hùng Hy Linh từng giữ chức Quốc vụ Tổng lý thời Dân Quốc. Kiến trúc nhà sàn Điếu Cước Lâu ven sông và hệ thống tường thành đá đỏ phản ánh rõ nét sự giao thoa lâu đời giữa người Hán, người Miêu và người Thổ Gia.",
    "historicalRoleEn": "Situated along the Tuojiang River in western Hunan, Fenghuang served as a strategic military garrison and administrative outpost on the southwestern frontier from the Ming Jiajing reign through the Qing Kangxi era. Ming authorities constructed the Southern Great Wall of China across the Miao borderlands to regulate mountain passes linking Hunan and Guizhou, while the Qing court established Zhen'gan Subprefecture to station troops and oversee frontier trade. The town produced prominent modern figures including novelist Shen Congwen, author of Border Town, and early Republican Premier Xiong Xiling. Its riverside stilt houses, red sandstone ramparts, and stone slab alleys preserve centuries of coexistence among Han, Miao, and Tujia communities.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Đi bộ dọc bờ bắc Đà Giang qua cổng Đông Môn, tháp Bắc Môn và khu nhà sàn Điếu Cước Lâu cổ để quan sát cấu trúc thành lũy thời Thanh.",
      "Chiều Ngày 1: Tham quan Cố cư Thẩm Tùng Văn, Cố cư Hùng Hy Linh và Từ đường họ Dương nhằm tìm hiểu đời sống văn nhân Tương Tây thời cận đại.",
      "Sáng Ngày 2: Di chuyển ra ngoại ô khảo sát đoạn Trường Thành phương Nam (Nam Phương Trường Thành) và trại người Miêu cổ tại khu vực Đằng Kiều.",
      "Chiều Ngày 2: Đi thuyền gỗ xuôi dòng Đà Giang qua cầu Hồng Kiều, ghé tháp Vạn Danh và thưởng thức trà địa phương trước khi ra ga cao tốc."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Walk along the north bank of the Tuojiang River past East Gate Tower, North Gate Tower, and historic Diaojiaolou stilt houses to study Qing defensive masonry.",
      "Day 1 Afternoon: Visit the Former Residence of Shen Congwen, the Former Residence of Xiong Xiling, and the Yang Family Ancestral Hall to examine modern Xiangxi literary and civic life.",
      "Day 2 Morning: Travel outside the old town to inspect the Southern Great Wall fortifications and a traditional Miao highland village in the surrounding hills.",
      "Day 2 Afternoon: Take a wooden boat along the Tuojiang River beneath Hongqiao Bridge, stop at Wanming Pagoda, and taste local tea before departing for the rail station."
    ],
    "signatureDishes": [
      {
        "zh": "血粑鸭",
        "pinyin": "Xuèbā yā",
        "vi": "Vịt hầm tiết nếp Tương Tây",
        "en": "Xiangxi Duck Braised with Glutinous Rice Blood Cake"
      },
      {
        "zh": "湘西酸汤鱼",
        "pinyin": "Xiāngxī suāntāng yú",
        "vi": "Cá nấu canh chua Tương Tây",
        "en": "Xiangxi Sour Soup River Fish"
      },
      {
        "zh": "姜糖",
        "pinyin": "Jiāngtáng",
        "vi": "Kẹo gừng kéo tay Phượng Hoàng",
        "en": "Fenghuang Hand-Pulled Ginger Candy"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Cổ thành Phượng Hoàng (tọa lạc tại Phủ Bảo Khánh cũ), nổi bật với bộ sưu tập cổ sinh vật hóa thạch Tương Tây, trang phục bạc chạm khắc của người Miêu và tư liệu biên phòng Trấn Can thời Minh - Thanh.",
    "museumMustSeeEn": "Fenghuang Ancient City Museum, housed in the historic Chen Baozhen residence, featuring Xiangxi paleontological fossils, finely chased Miao silver regalia, and Ming-Qing frontier garrison archives.",
    "vietnamConnectionVi": "Cộng đồng người Miêu tại Tương Tây có mối liên hệ cội nguồn ngôn ngữ H'Mông - Miễn và tập quán trang phục, lễ hội gần gũi với đồng bào H'Mông tại các tỉnh miền núi phía Bắc Việt Nam như Hà Giang và Lào Cai. Ngoài ra, mô hình nhà sàn gỗ tựa lưng vào núi hướng mặt ra sông tại Đà Giang có nhiều điểm tương đồng về kỹ thuật thích ứng địa hình với kiến trúc nhà sàn vùng Tây Bắc Việt Nam."
  },
  {
    "id": "city-34-zhangjiajie",
    "nameZh": "张家界",
    "pinyin": "Zhāngjiājiè",
    "hanViet": "Trương Gia Giới",
    "nameVi": "Trương Gia Giới",
    "nameEn": "Zhangjiajie",
    "provinceId": "hunan",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "张家界西站",
        "stationNameEn": "Zhangjiajiexi Railway Station",
        "keyLines": [
          "Zhangjiajie-Jishou-Huaihua HSR",
          "Qianjiang-Zhangjiajie-Changde Railway"
        ],
        "travelMinFromHub": 130
      }
    ],
    "historicalRoleVi": "Trương Gia Giới vốn mang tên cổ là Đại Dung, gắn liền với hệ thống thổ ty tự trị của người Thổ Gia và người Bạch tại vùng núi Vũ Lăng suốt các triều đại Tống, Nguyên, Minh và Thanh. Địa danh Trương Gia Giới bắt nguồn từ họ Trương giữ chức quan phòng thủ địa phương thời nhà Minh, quản lý vùng rừng núi hiểm trở bao quanh lưu vực sông Lễ Thủy. Năm 1982, Quốc vụ viện Trung Quốc thành lập Công viên Rừng Quốc gia Trương Gia Giới, công viên rừng quốc gia đầu tiên của nước này, mở đầu lịch sử bảo tồn địa chất sa thạch thạch anh hiện đại. Bên cạnh giá trị di sản thiên nhiên thế giới Vũ Lăng Nguyên được UNESCO công nhận năm 1992, khu vực còn lưu giữ nhà cổ Thổ Ty Thành và di tích lịch sử cách mạng Tang Thực.",
    "historicalRoleEn": "Historically known as Dayong, Zhangjiajie lay at the heart of the Tujia and Bai chieftaincy system across the Wuling Mountains from the Song through the Ming and Qing dynasties. The name Zhangjiajie traces back to a Ming-era hereditary officer surnamed Zhang who oversaw mountain defenses along the upper Lishui River basin. In 1982, the State Council designated Zhangjiajie National Forest Park as the first national forest park in China, initiating modern conservation of its quartz-sandstone pillar formations. Alongside the UNESCO World Heritage site of Wulingyuan inscribed in 1992, the prefecture preserves the Tujia Chieftain Mansion and traditional highland folk opera traditions.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tiến vào khu thắng cảnh Vũ Lăng Nguyên, đi thang máy Bách Long lên khu Viên Gia Giới khảo sát địa mạo trụ đá sa thạch thạch anh và cầu đá tự nhiên Thiên Hạ Đệ Nhất Kiều.",
      "Chiều Ngày 1: Di chuyển sang núi Thiên Tử Sơn ngắm đỉnh Ngự Bút Phong, sau đó tản bộ theo thung lũng Kim Tiên Khê để quan sát hệ sinh thái rừng nguyên sinh.",
      "Sáng Ngày 2: Lên núi Thiên Môn Sơn bằng cáp treo từ trung tâm thành phố, chinh phục động Thiên Môn, cầu kính vách đá và chùa Thiên Môn Sơn.",
      "Chiều Ngày 2: Tham quan Phủ Thổ Ty Trương Gia Giới (Thổ Gia Phong Tình Viên) với tòa tháp gỗ Cửu Trùng Thiên trước khi trở về ga Trương Gia Giới Tây."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Enter Wulingyuan Scenic Area, ride the Bailong Elevator to Yuanjiajie, and examine the quartz-sandstone pillars and the natural rock span known as First Bridge Under Heaven.",
      "Day 1 Afternoon: Continue to Tianzi Mountain for panoramic views of Imperial Brush Peaks, then walk along Golden Whip Stream to observe intact subtropical canyon flora.",
      "Day 2 Morning: Ascend Tianmen Mountain by cable car from downtown, walking the cliffside glass skywalk, Tianmen Cave arch, and Tianmen Mountain Temple.",
      "Day 2 Afternoon: Tour the Tujia Folk Customs Park and its nine-story wooden Nine-Tiered Heaven Pavilion before transferring to Zhangjiajiexi Railway Station."
    ],
    "signatureDishes": [
      {
        "zh": "土家三下锅",
        "pinyin": "Tǔjiā sānxiàguō",
        "vi": "Lẩu khô Tam Hạ Oa người Thổ Gia",
        "en": "Tujia Three-Ingredient Dry Hotpot"
      },
      {
        "zh": "岩耳炖土鸡",
        "pinyin": "Yán'ěr dùn tǔjī",
        "vi": "Gà đồi hầm mộc nhĩ vách đá",
        "en": "Free-Range Chicken Stewed with Rock Tripe Lichen"
      },
      {
        "zh": "合渣",
        "pinyin": "Hézhā",
        "vi": "Canh đậu tương nghiền Hợp Tra",
        "en": "Tujia Stone-Ground Soybean Mash Soup"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Địa chất Trương Gia Giới tại Vũ Lăng Nguyên và Bảo tàng thành phố Trương Gia Giới, trưng bày mẫu vật địa tầng sa thạch Đê-vôn, trống đồng cổ vùng Vũ Lăng và y phục dệt thổ cẩm Tây Lan Kháp Phổ của người Thổ Gia.",
    "museumMustSeeEn": "Zhangjiajie Geological Museum in Wulingyuan and Zhangjiajie Municipal Museum, showcasing Devonian sandstone stratigraphy specimens, ancient Wuling bronze drums, and Tujia Xilankapu brocade textiles.",
    "vietnamConnectionVi": "Địa mạo sa thạch trụ đứng Vũ Lăng Nguyên thường được giới địa chất Việt Nam và Trung Quốc đặt trong các nghiên cứu đối sánh di sản thiên nhiên với địa mạo karst ngập nước Vịnh Hạ Long và Tràng An về quản trị du lịch bền vững. Truyền thống dệt thổ cẩm Tây Lan Kháp Phổ của người Thổ Gia cũng có kỹ thuật đan sợi màu tương đồng với nghệ thuật dệt thổ cẩm của cộng đồng Thái và Tày tại Việt Nam."
  },
  {
    "id": "city-35-changsha",
    "nameZh": "长沙",
    "pinyin": "Chángshā",
    "hanViet": "Trường Sa",
    "nameVi": "Trường Sa",
    "nameEn": "Changsha",
    "provinceId": "hunan",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "长沙南站",
        "stationNameEn": "Changshanan Railway Station",
        "keyLines": [
          "Beijing-Guangzhou HSR",
          "Shanghai-Kunming HSR"
        ],
        "travelMinFromHub": 80
      },
      {
        "stationZh": "长沙站",
        "stationNameEn": "Changsha Railway Station",
        "keyLines": [
          "Changsha-Yiyang-Changde HSR",
          "Beijing-Guangzhou Railway"
        ],
        "travelMinFromHub": 85
      }
    ],
    "historicalRoleVi": "Trường Sa là thủ phủ tỉnh Hồ Nam và là một trong số ít đô thị cổ Trung Quốc giữ nguyên vị trí trung tâm và tên gọi suốt hơn 2.200 năm kể từ khi nhà Tần lập quận Trường Sa. Thời Tây Hán, nơi đây là kinh đô của nước Trường Sa do Ngô Nhuế và các chư hầu họ Lưu cai quản, để lại di chỉ lăng mộ Mã Vương Đôi chấn động giới khảo cổ học thế giới. Đến thời Đường, lò gốm Đồng Quan tại Trường Sa tiên phong chế tác gốm vẽ men màu xuất khẩu sang Đông Nam Á và Trung Đông qua Con đường Tơ lụa trên biển. Thời Bắc Tống, Nhạc Lộc Thư Viện ra đời dưới chân núi Nhạc Lộc, trở thành trung tâm lớn của học phái Lý học Hồ Tương và cái nôi đào tạo nhiều nhà cải cách cận đại.",
    "historicalRoleEn": "Changsha is the capital of Hunan Province and one of the few Chinese cities to retain both its core site and name for over 2,200 years since the Qin dynasty established Changsha Commandery. During the Western Han, it served as the capital of the Kingdom of Changsha, leaving behind the extraordinary Mawangdui Han Tombs. In the Tang dynasty, the nearby Tongguan Kilns pioneered underglaze painted stoneware exported widely across Maritime Silk Road networks to Southeast Asia and the Middle East. Founded in 976 during the Northern Song, Yuelu Academy became a premier center of Neo-Confucian scholarship and later nurtured generations of modern Chinese reformers.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Bảo tàng tỉnh Hồ Nam để xem trọn bộ hiện vật lăng mộ Mã Vương Đôi thời Tây Hán, bao gồm áo lụa Tố Sa Thiền Y nặng 49 gram và bức họa lụa hình chữ T.",
      "Chiều Ngày 1: Lên núi Nhạc Lộc thăm Nhạc Lộc Thư Viện, đình Ái Vãn và di dạo trên đảo Quất Tử Châu giữa dòng Tương Giang.",
      "Sáng Ngày 2: Khảo sát Bảo tàng Giản Độc Trường Sa lưu giữ hơn 100.000 thẻ tre thời Tam Quốc nước Đông Ngô, sau đó ghé lầu Thiên Tâm Các trên đoạn tường thành cổ.",
      "Chiều Ngày 2: Dạo phố cổ Thái Bình Nhai thăm cố cư Giả Nghị và thưởng thức ẩm thực phố đêm pha trà bản địa tại khu Pozi Street."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour Hunan Museum to inspect the Western Han Mawangdui Tomb collection, including the 49-gram plain gauze gown and the painted T-shaped silk funerary banner.",
      "Day 1 Afternoon: Visit Yuelu Academy and Aiwan Pavilion on Yuelu Mountain, then stroll across Orange Isle in the middle of the Xiang River.",
      "Day 2 Morning: Explore Changsha Bamboo Slips Museum holding over 100,000 Eastern Wu administrative slips, followed by Tianxin Pavilion atop the surviving old city wall.",
      "Day 2 Afternoon: Walk Taiping Old Street to see the Former Residence of Han statesman Jia Yi and taste local snacks around Pozi Street."
    ],
    "signatureDishes": [
      {
        "zh": "剁椒鱼头",
        "pinyin": "Duòjiāo yútóu",
        "vi": "Đầu cá hấp ớt bằm Trường Sa",
        "en": "Steamed Fish Head with Diced Salted Chili"
      },
      {
        "zh": "长沙臭豆腐",
        "pinyin": "Chángshā chòudòufu",
        "vi": "Đậu phụ thối vỏ đen Trường Sa",
        "en": "Changsha Black Fermented Stinky Tofu"
      },
      {
        "zh": "糖油粑粑",
        "pinyin": "Tángyóu bāba",
        "vi": "Bánh nếp rán đường nâu Đường Du Ba Ba",
        "en": "Pan-Fried Glutinous Rice Cakes in Brown Sugar Syrup"
      }
    ],
    "museumMustSeeVi": "Bảo tàng tỉnh Hồ Nam với bộ sưu tập Mộ Hán Mã Vương Đôi (di hài Tân Truy phu nhân, sách lụa Đạo Đức Kinh và Tố Sa Thiền Y) cùng Bảo tàng Giản Độc Trường Sa chuyên lưu giữ thẻ tre hành chính nước Ngô thời Tam Quốc.",
    "museumMustSeeEn": "Hunan Museum housing the Western Han Mawangdui Tomb assemblage (the Silk Texts, Lady Dai artifacts, and the 49-gram gauze robe) alongside Changsha Bamboo Slips Museum displaying Eastern Wu state records.",
    "vietnamConnectionVi": "Gốm lò Trường Sa (Đồng Quan) thời Đường đã được phát hiện nhiều tại các di chỉ khảo cổ biển miền Trung và miền Bắc Việt Nam như Cù Lao Chàm và khu vực sông Hồng, xác nhận tuyến hải thương trực tiếp giữa Hồ Nam - Quảng Châu với Giao Châu thế kỷ IX. Ngoài ra, danh sĩ Giả Nghị thời Tây Hán từng bị giáng chức làm Thái phó nước Trường Sa, trước tác của ông có ảnh hưởng lớn đến văn chương khoa cử Nho học Việt Nam thời Lê - Nguyễn."
  },
  {
    "id": "city-36-yueyang",
    "nameZh": "岳阳",
    "pinyin": "Yuèyáng",
    "hanViet": "Nhạc Dương",
    "nameVi": "Nhạc Dương",
    "nameEn": "Yueyang",
    "provinceId": "hunan",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "岳阳东站",
        "stationNameEn": "Yueyangdong Railway Station",
        "keyLines": [
          "Beijing-Guangzhou HSR"
        ],
        "travelMinFromHub": 33
      }
    ],
    "historicalRoleVi": "Nhạc Dương có cổ danh là Ba Lăng, án ngữ ngay cửa ngõ nối hồ Động Đình với sông Trường Giang tại điểm cực bắc tỉnh Hồ Nam. Ngay từ thời Tam Quốc, đại đô đốc nước Đông Ngô là Lỗ Túc đã cho dựng đài duyệt thủy quân tại đây để khống chế tuyến thủy vận trung du Trường Giang, đặt tiền thân cho công trình Nhạc Dương Lâu. Năm 1046 thời Bắc Tống, sau khi Đằng Tử Kinh trùng tu lầu, danh thần Phạm Trọng Yêm viết bài Nhạc Dương Lâu Ký với câu danh ngôn Tiên thiên hạ chi ưu nhi ưu, hậu thiên hạ chi lạc nhi lạc, đưa Nhạc Dương trở thành biểu tượng tinh thần của giới sĩ phu Nho gia. Thời cận đại, cảng Thành Lăng Ki tại Nhạc Dương là cửa khẩu đường thủy đầu tiên của Hồ Nam mở cửa thông thương quốc tế năm 1899.",
    "historicalRoleEn": "Historically named Baling, Yueyang commands the strategic junction where Dongting Lake meets the Yangtze River at the northern tip of Hunan. During the Three Kingdoms period, Eastern Wu commander Lu Su built a naval review tower here to guard middle-Yangtze waterways, laying the architectural origin of Yueyang Tower. In 1046, following Governor Teng Zijing's reconstruction, Northern Song statesman Fan Zhongyan composed the Memorial to Yueyang Tower, whose dictum on putting public duty before personal joy shaped Confucian civic ethics for centuries. In 1899, nearby Chenglingji opened as Hunan's first river port for international trade.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan danh thắng Nhạc Dương Lâu với kết cấu mái gỗ Khôi Đỉnh không dùng đinh sắt, chiêm ngưỡng bức khắc gỗ bài Nhạc Dương Lâu Ký và mộ Tiểu Kiều.",
      "Chiều Ngày 1: Dạo phố cổ Biện Hà Nhai ven hồ Động Đình và ghé thăm Khổng Miếu Nhạc Dương có lịch sử từ thời Bắc Tống.",
      "Sáng Ngày 2: Đi tàu hoặc xe qua cầu sang đảo Quân Sơn giữa hồ Động Đình, thăm miếu Tương Phi, giếng Liễu Nghị và đồi trà Quân Sơn Ngân Châm.",
      "Chiều Ngày 2: Khảo sát khu bảo tồn đất ngập nước Đông Động Đình Hồ và khu cảng cổ Thành Lăng Ki trước khi lên tàu cao tốc tại ga Nhạc Dương Đông."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit Yueyang Tower to inspect its helmet-shaped timber roof built without iron nails, the carved wooden panels of Fan Zhongyan's essay, and the Tomb of Xiao Qiao.",
      "Day 1 Afternoon: Walk along Bianhe Ancient Street beside Dongting Lake and tour the Song-era Yueyang Confucian Temple.",
      "Day 2 Morning: Cross to Junshan Island in Dongting Lake to visit the Xiangfei Shrine, Liu Yi Well, and the tea gardens producing Junshan Silver Needle yellow tea.",
      "Day 2 Afternoon: Explore the East Dongting Lake Wetland Reserve and the historic Chenglingji river port area before heading to Yueyangdong Station."
    ],
    "signatureDishes": [
      {
        "zh": "巴陵全鱼席",
        "pinyin": "Bālíng quányúxí",
        "vi": "Tiệc cá hồ Động Đình Ba Lăng",
        "en": "Baling Dongting Lake Full-Fish Banquet"
      },
      {
        "zh": "岳阳烧烤",
        "pinyin": "Yuèyáng shāokǎo",
        "vi": "Thịt xiên nướng than kiểu Nhạc Dương",
        "en": "Yueyang Charcoal-Grilled Skewers"
      },
      {
        "zh": "平江酱干",
        "pinyin": "Píngjiāng jiànggān",
        "vi": "Đậu phụ khô kho tương Bình Giang",
        "en": "Pingjiang Soy-Braised Dried Tofu"
      }
    ],
    "museumMustSeeVi": "Bảo tàng thành phố Nhạc Dương và khu trưng bày kiến trúc cổ tại Nhạc Dương Lâu, lưu giữ các mô hình lầu các qua các triều Đường - Tống - Nguyên - Minh - Thanh, cùng đồ đồng và gốm men ngọc lò Nhạc Châu thời Đường.",
    "museumMustSeeEn": "Yueyang Municipal Museum and the Yueyang Tower Architectural Hall, displaying scale reconstructions of the tower from the Tang through Qing dynasties alongside Tang-era Yuezhou celadon wares and bronze artifacts.",
    "vietnamConnectionVi": "Bài văn Nhạc Dương Lâu Ký của Phạm Trọng Yêm từng là áng văn mẫu kinh điển trong chương trình học cổ văn chữ Hán của sĩ tử Đại Việt suốt thời Lê - Nguyễn, định hình lý tưởng lo trước thiên hạ của nhiều đại thần như Nguyễn Trãi và Nguyễn Công Trứ. Các bài thơ vịnh hồ Động Đình và Nhạc Dương Lâu cũng xuất hiện thường xuyên trong thi tập của các sứ bộ Việt Nam trên hành trình đi sứ sang Bắc Kinh qua đường sông Hồ Nam."
  },
  {
    "id": "city-37-jingdezhen",
    "nameZh": "景德镇",
    "pinyin": "Jǐngdézhèn",
    "hanViet": "Cảnh Đức Trấn",
    "nameVi": "Cảnh Đức Trấn",
    "nameEn": "Jingdezhen",
    "provinceId": "jiangxi",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "景德镇北站",
        "stationNameEn": "Jingdezhenbei Railway Station",
        "keyLines": [
          "Hangzhou-Nanchang HSR",
          "Jiujiang-Quzhou Railway"
        ],
        "travelMinFromHub": 55
      }
    ],
    "historicalRoleVi": "Cảnh Đức Trấn nằm ở đông bắc tỉnh Giang Tây, giữ vị thế kinh đô gốm sứ của Trung Quốc và thế giới suốt hơn một thiên niên kỷ. Năm 1004 thời Bắc Tống, vua Tống Chân Tông ban niên hiệu Cảnh Đức đặt tên cho trấn Xương Nam cũ, chính thức hóa hệ thống cung tiến sứ ngự dụng cho hoàng thất. Nhờ nguồn đất cao lanh dồi dào tại núi Cao Lĩnh và nguồn củi thông ven sông Xương Giang, thợ gốm nơi đây hoàn thiện kỹ thuật sứ Thanh Hoa thời Nguyên và sứ Ngũ Thái, Phấn Thái, Pháp Lang Thái thời Minh - Thanh. Từ thế kỷ XVI đến XVIII, sứ Cảnh Đức Trấn trở thành mặt hàng xuất khẩu chủ lực định hình thị hiếu thẩm mỹ châu Âu và mạng lưới thương mại toàn cầu.",
    "historicalRoleEn": "Located in northeastern Jiangxi, Jingdezhen has stood as the porcelain capital of China and global ceramic trade for over a millennium. In 1004, Emperor Zhenzong of the Northern Song renamed the town after his Jingde reign era, formalizing imperial porcelain production for the court. Supported by abundant kaolin clay from nearby Gaoling Mountain and pine timber transported along the Chang River, local artisans perfected Yuan blue-and-white porcelain as well as Ming and Qing polychrome enamels. From the sixteenth through eighteenth centuries, Jingdezhen porcelain became a primary commodity of transoceanic commerce linking Asia, the Middle East, and Europe.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Bảo tàng Lò Ngự Dụng Cảnh Đức Trấn (Ngự Diêu Bảo Tàng Quán) với kiến trúc vòm gạch lấy cảm hứng từ lò nung cổ và khảo sát di chỉ lò hoàng gia thời Minh - Thanh.",
      "Chiều Ngày 1: Ghé Bảo tàng Gốm Sứ Trung Quốc tại Cảnh Đức Trấn để theo dõi tiến trình kỹ thuật từ sứ Thanh Bạch thời Tống đến sứ Phấn Thái thời Càn Long.",
      "Sáng Ngày 2: Tham quan khu triển lãm phong tục gốm sứ Cổ Diêu (Guyao) xem nghệ nhân tái hiện đầy đủ 72 công đoạn làm gốm thủ công và nung lò củi.",
      "Chiều Ngày 2: Dạo khu nghệ thuật Đào Khê Xuyên (Taoxichuan) cải tạo từ nhà máy sứ cũ và làng nghệ sĩ Tam Bảo trước khi ra ga Cảnh Đức Trấn Bắc."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit the Jingdezhen Imperial Kiln Museum, housed in brick-vaulted galleries inspired by historic kilns, and walk the excavated Ming-Qing imperial kiln ruins.",
      "Day 1 Afternoon: Tour the Jingdezhen China Ceramics Museum to trace ceramic evolution from Song bluish-white qingbai ware to Qianlong-era famille rose porcelain.",
      "Day 2 Morning: Explore the Ancient Kiln Folk Customs Museum to watch master potters demonstrate traditional hand-throwing, glazing, and wood-fired kiln operations.",
      "Day 2 Afternoon: Browse the Taoxichuan Ceramic Art Avenue converted from a twentieth-century porcelain factory and visit Sanbao Ceramic Village before departing."
    ],
    "signatureDishes": [
      {
        "zh": "碱水粑",
        "pinyin": "Jiǎnshuǐbā",
        "vi": "Bánh gạo nước tro xào thịt hun khói",
        "en": "Stir-Fried Alkaline Rice Cake with Smoked Pork"
      },
      {
        "zh": "景德镇冷粉",
        "pinyin": "Jǐngdézhèn lěngfěn",
        "vi": "Mì gạo sợi to trộn ớt vỏ quýt Cảnh Đức Trấn",
        "en": "Jingdezhen Thick Cold Rice Noodles with Tangerine Peel Chili"
      },
      {
        "zh": "瓷泥煨鸡",
        "pinyin": "Cíní wēijī",
        "vi": "Gà bọc đất sét sứ nướng than lò",
        "en": "Whole Chicken Slow-Baked in Porcelain Clay"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Lò Ngự Dụng Cảnh Đức Trấn (trưng bày các mảnh sứ hoàng gia bị đập hủy và phục dựng từ thời Hồng Vũ, Vĩnh Lạc, Thành Hóa) cùng Bảo tàng Gốm Sứ Trung Quốc với bình gốm Thanh Hoa thời Nguyên.",
    "museumMustSeeEn": "Jingdezhen Imperial Kiln Museum showcasing reconstructed Ming imperial porcelains excavated from royal discard pits, paired with the Jingdezhen China Ceramics Museum featuring Yuan blue-and-white vases.",
    "vietnamConnectionVi": "Gốm hoa lam Cảnh Đức Trấn thế kỷ XIV - XV và gốm hoa lam Chu Đậu của Đại Việt từng cạnh tranh trực tiếp và bổ sung cho nhau trên các tuyến hải thương Đông Nam Á và Trung Đông. Đến thời Lê Trung Hưng và nhà Nguyễn, triều đình Việt Nam nhiều lần đặt chế tác dòng sứ Ký Kiểu (Bleu de Hué) trực tiếp tại các lò Cảnh Đức Trấn theo mẫu hoa văn, thơ Nôm và niên hiệu riêng của vua chúa Việt Nam."
  },
  {
    "id": "city-38-jiujiang",
    "nameZh": "九江",
    "pinyin": "Jiǔjiāng",
    "hanViet": "Cửu Giang",
    "nameVi": "Cửu Giang",
    "nameEn": "Jiujiang",
    "provinceId": "jiangxi",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "九江站",
        "stationNameEn": "Jiujiang Railway Station",
        "keyLines": [
          "Nanchang-Jiujiang Intercity Railway",
          "Wuhan-Jiujiang Passenger Railway"
        ],
        "travelMinFromHub": 50
      },
      {
        "stationZh": "庐山站",
        "stationNameEn": "Lushan Railway Station",
        "keyLines": [
          "Anqing-Jiujiang HSR",
          "Nanchang-Jiujiang Intercity Railway"
        ],
        "travelMinFromHub": 45
      }
    ],
    "historicalRoleVi": "Cửu Giang mang tên cổ là Tầm Dương và Giang Châu, án ngữ tại giao điểm giữa sông Trường Giang và cửa hồ Bà Dương, nơi giáp ranh bốn tỉnh Giang Tây, Hồ Bắc, An Huy và Hồ Nam. Từ thời Đông Tấn, vùng núi Lư Sơn thuộc Cửu Giang trở thành thánh địa Phật giáo Tịnh Độ tông với chùa Đông Lâm do đại sư Huệ Viễn sáng lập, đồng thời là nơi ẩn cư của thi nhân điền viên Đào Uyên Minh. Đến thời Đường, nhà thơ Bạch Cư Dị khi làm Tư mã Giang Châu đã sáng tác trường ca Tỳ Bà Hành bên bến Tầm Dương. Thời Nam Tống, Chu Hy phục hưng Bạch Lộc Động Thư Viện dưới chân Ngũ Lão Phong, xây dựng quy chế học thuật chuẩn mực cho giáo dục Nho học suốt nhiều thế kỷ.",
    "historicalRoleEn": "Historically known as Xunyang and Jiangzhou, Jiujiang occupies the strategic confluence of the Yangtze River and Poyang Lake where Jiangxi meets Hubei, Anhui, and Hunan. During the Eastern Jin, nearby Mount Lushan emerged as a major center of Pure Land Buddhism under Master Huiyuan at Donglin Temple and inspired pastoral poet Tao Yuanming. In the Tang dynasty, exiled official Bai Juyi composed his celebrated Song of the Pipa along the Xunyang riverfront. During the Southern Song, philosopher Zhu Xi revitalized White Deer Grotto Academy at the foot of Mount Lushan, codifying academic rules adopted across East Asian Confucian schools.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Lên núi Lư Sơn tham quan thị trấn Cổ Lĩnh, hồ Như Cầm, Hoa Kính (nơi gắn với thơ Bạch Cư Dị) và cụm biệt thự cận đại tại khu Mỹ Lư.",
      "Chiều Ngày 1: Khảo sát Ngũ Lão Phong, thác Tam Điệp Tuyền và dừng chân tại Bạch Lộc Động Thư Viện dưới chân núi phía nam Lư Sơn.",
      "Sáng Ngày 2: Trở xuống vùng ven hồ tham quan chùa Đông Lâm thời Đông Tấn và khu di tích Tầm Dương Lâu ven sông Trường Giang.",
      "Chiều Ngày 2: Ghé tháp Tỏa Giang Lâu thời Minh, đình Tỳ Bà và thưởng thức trà Lư Sơn Vân Vụ trước khi ra ga Cửu Giang."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Ascend Mount Lushan to explore Guling Town, Ruqin Lake, Flower Path associated with Bai Juyi, and the historic Meilu Villa complex.",
      "Day 1 Afternoon: Hike to Five Old Men Peaks and Three-Tiered Waterfall, then visit White Deer Grotto Academy at the southern foothills.",
      "Day 2 Morning: Descend to visit Eastern Jin Donglin Temple and the riverside Xunyang Tower overlooking the Yangtze.",
      "Day 2 Afternoon: Inspect the Ming-era Suojiang Pagoda and Pipa Pavilion, then taste Lushan Yunwu green tea before boarding at Jiujiang Station."
    ],
    "signatureDishes": [
      {
        "zh": "庐山石鸡",
        "pinyin": "Lúshān shíjī",
        "vi": "Ếch đá núi Lư Sơn om gừng hành",
        "en": "Braised Mount Lushan Spiny-Bellied Frog"
      },
      {
        "zh": "鄱阳湖银鱼蒸蛋",
        "pinyin": "Póyánghú yínyú zhēngdàn",
        "vi": "Trứng hấp cá ngân ngư hồ Bà Dương",
        "en": "Steamed Egg Custard with Poyang Lake Whitebait"
      },
      {
        "zh": "九江茶饼",
        "pinyin": "Jiǔjiāng chábǐng",
        "vi": "Bánh trà mè truyền thống Cửu Giang",
        "en": "Jiujiang Traditional Sesame Tea Pastry"
      }
    ],
    "museumMustSeeVi": "Bảo tàng thành phố Cửu Giang và Bảo tàng Lư Sơn, lưu giữ các bia đá ghi giáo quy Bạch Lộc Động Thư Viện của Chu Hy, tượng La Hán cổ chùa Đông Lâm và bộ sưu tập gốm thời Tống trục vớt từ lưu vực hồ Bà Dương.",
    "museumMustSeeEn": "Jiujiang Municipal Museum and Lushan Museum, preserving stone steles inscribed with Zhu Xi's White Deer Grotto Academy precepts, historic Buddhist sculptures, and Song ceramics from the Poyang basin.",
    "vietnamConnectionVi": "Tác phẩm Tỳ Bà Hành sáng tác tại bến Tầm Dương (Cửu Giang) đã được Phan Huy Vịnh dịch sang chữ Nôm bằng thể song thất lục bát vào thế kỷ XIX, trở thành một trong những bản dịch văn học kinh điển nhất tại Việt Nam. Bên cạnh đó, giáo điều của Bạch Lộc Động Thư Viện do Chu Hy soạn thảo từng được giới Nho sĩ triều Lê Sơ và triều Nguyễn trích dẫn làm chuẩn mực tu thân tại Quốc Tử Giám."
  },
  {
    "id": "city-39-nanchang",
    "nameZh": "南昌",
    "pinyin": "Nánchāng",
    "hanViet": "Nam Xương",
    "nameVi": "Nam Xương",
    "nameEn": "Nanchang",
    "provinceId": "jiangxi",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "南昌西站",
        "stationNameEn": "Nanchangxi Railway Station",
        "keyLines": [
          "Shanghai-Kunming HSR",
          "Beijing-Hong Kong HSR"
        ],
        "travelMinFromHub": 110
      },
      {
        "stationZh": "南昌东站",
        "stationNameEn": "Nanchangdong Railway Station",
        "keyLines": [
          "Hangzhou-Nanchang HSR"
        ],
        "travelMinFromHub": 135
      }
    ],
    "historicalRoleVi": "Nam Xương là thủ phủ tỉnh Giang Tây, được danh tướng Quán Anh xây thành từ năm 202 trước Công nguyên thời Tây Hán với tên gọi quận Dự Chương. Năm 653 thời Đường, Đằng Vương Lý Nguyên Anh dựng Đằng Vương Các bên bờ sông Cám Giang, nơi thần đồng Vương Bột viết bài Đằng Vương Các Tự lừng danh với câu thơ Lạc hà dữ cô vụ tề phi. Thời cận đại, Nam Xương lưu giữ dấu ấn của bậc thầy hội họa thủy mặc Bát Đại Sơn Nhân (Chu Đáp) thuộc hoàng tộc nhà Minh tại Thanh Vân Phổ. Năm 1927, cuộc khởi nghĩa vũ trang ngày 1 tháng 8 bùng nổ tại trung tâm thành phố, đánh dấu sự ra đời của Quân Giải phóng Nhân dân Trung Quốc.",
    "historicalRoleEn": "Nanchang, the capital of Jiangxi Province, traces its urban foundation to 202 BCE when Western Han general Guan Ying walled Yuzhang Commandery along the Gan River. In 653 during the Tang dynasty, Prince Li Yuanying built the Pavilion of Prince Teng, immortalized by poet Wang Bo's celebrated preface. In the seventeenth century, Ming royal descendant and ink-painting innovator Bada Shanren lived and painted at Qingyunpu on the city's outskirts. On August 1, 1927, the Nanchang Uprising broke out in the city center, marking the founding event of the People's Liberation Army.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Bảo tàng Di chỉ Quốc gia Hán Hải Hôn Hầu ở ngoại ô phía bắc để chiêm ngưỡng số lượng lớn tiền Ngũ Thù, mã đề kim và bình phong Khổng Tử thời Tây Hán.",
      "Chiều Ngày 1: Quay về nội đô thăm Đằng Vương Các ven sông Cám Giang và tản bộ khu phố lịch sử Vạn Thọ Cung.",
      "Sáng Ngày 2: Khảo sát Bảo tàng tỉnh Giang Tây xem thanh đồng thời Thương từ di chỉ Tân Can và gốm ngự dụng thời Nguyên - Minh.",
      "Chiều Ngày 2: Tham quan Nhà tưởng niệm Bát Đại Sơn Nhân tại Thanh Vân Phổ và Nhà tưởng niệm Khởi nghĩa Bát Nhất trước khi ra ga Nam Xương Tây."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit the Archaeological Site Park and Museum of the Marquis of Haihun to view Western Han horse-hoof gold ingots, bronze coins, and the lacquer Confucius screen.",
      "Day 1 Afternoon: Return to the riverfront to climb the Pavilion of Prince Teng overlooking the Gan River and walk through the Wanshou Palace historic quarter.",
      "Day 2 Morning: Tour Jiangxi Provincial Museum to inspect Shang-dynasty bronzes from Xin'gan alongside Yuan and Ming ceramic masterpieces.",
      "Day 2 Afternoon: Visit the Bada Shanren Memorial Hall in Qingyunpu and the August 1 Uprising Memorial Hall before transferring to Nanchangxi Station."
    ],
    "signatureDishes": [
      {
        "zh": "南昌瓦罐汤",
        "pinyin": "Nánchāng wǎguàntāng",
        "vi": "Canh hầm thố đất nung Nam Xương",
        "en": "Nanchang Earthenware-Jar Slow-Simmered Soup"
      },
      {
        "zh": "南昌拌粉",
        "pinyin": "Nánchāng bànfěn",
        "vi": "Bún trộn dầu ớt củ cải muối Nam Xương",
        "en": "Nanchang Tossed Rice Noodles with Pickled Radish and Chili Oil"
      },
      {
        "zh": "藜蒿炒腊肉",
        "pinyin": "Líhāo chǎo làròu",
        "vi": "Ngải cứu hồ Bà Dương xào thịt muối",
        "en": "Stir-Fried Poyang Lake Artemisia Stems with Cured Pork"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Di chỉ Quốc gia Hán Hải Hôn Hầu (lưu giữ hơn 10.000 hiện vật mộ Lưu Hạ với số lượng vàng ròng lớn nhất khảo cổ nhà Hán) và Bảo tàng tỉnh Giang Tây với vạc đồng hai mặt người thời Thương.",
    "museumMustSeeEn": "Museum of the Marquis of Haihun displaying over 10,000 artifacts from Liu He's tomb including the largest gold hoard from a Han burial, plus Jiangxi Provincial Museum's Shang double-faced bronze mask.",
    "vietnamConnectionVi": "Bài phú Đằng Vương Các Tự của Vương Bột là mẫu mực của thể văn biền ngẫu Tứ Lục, ảnh hưởng trực tiếp đến kỹ pháp viết cáo, biểu và phú chữ Hán trong nền văn học trung đại Việt Nam từ thời Trần đến thời Nguyễn. Đồng thời, tuyến đường thủy sông Cám Giang qua Nam Xương xuống đèo Mai Lĩnh sang Quảng Đông từng là hành lang giao thương truyền thống kết nối vùng Hoa Trung với thương cảng Nam Hải và Giao Chỉ."
  },
  {
    "id": "city-40-jinggangshan",
    "nameZh": "井冈山",
    "pinyin": "Jǐnggāngshān",
    "hanViet": "Tĩnh Cương Sơn",
    "nameVi": "Tĩnh Cương Sơn",
    "nameEn": "Jinggangshan",
    "provinceId": "jiangxi",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "井冈山站",
        "stationNameEn": "Jinggangshan Railway Station",
        "keyLines": [
          "Ji'an-Hengyang Railway"
        ],
        "travelMinFromHub": 140
      },
      {
        "stationZh": "吉安西站",
        "stationNameEn": "Ji'anxi Railway Station",
        "keyLines": [
          "Beijing-Hong Kong HSR"
        ],
        "travelMinFromHub": 55
      }
    ],
    "historicalRoleVi": "Tĩnh Cương Sơn nằm ở đoạn giữa dãy núi La Tiêu giáp ranh hai tỉnh Giang Tây và Hồ Nam, sở hữu địa hình bồn địa khép kín và năm cửa ải hiểm yếu gồm Hoàng Dương Giới, Bát Diện Sơn, Song Mã Thạch, Chu Sa Xung và Đồng Mộc Lĩnh. Tháng 10 năm 1927, Mao Trạch Đông đưa lực lượng khởi nghĩa Thu Thu tiến lên khu vực Tỳ Bình, thiết lập căn cứ địa cách mạng nông thôn đầu tiên trong lịch sử cận đại Trung Quốc. Tháng 4 năm 1928, cuộc hội quân giữa lực lượng Chu Đức và Mao Trạch Đông tại Long Thị đã hình thành Quân đoàn 4 Hồng quân Công Nông và học thuyết lấy nông thôn bao vây thành thị. Ngoài giá trị lịch sử hiện đại, địa phương còn bảo tồn hệ sinh thái rừng cận nhiệt đới nguyên sinh thuộc Khu dự trữ sinh quyển thế giới.",
    "historicalRoleEn": "Situated along the central Luoxiao Mountains on the border between Jiangxi and Hunan, Jinggangshan forms a natural basin guarded by five steep mountain passes including Huangyangjie. In October 1927, Mao Zedong led forces from the Autumn Harvest Uprising into Ciping to establish the first rural revolutionary base area in modern Chinese history. In April 1928, Zhu De's troops joined Mao's units at Longshi, creating the Fourth Army of the Chinese Workers' and Peasants' Red Army and shaping the rural encirclement strategy. Beyond its twentieth-century historical sites, the massif protects intact subtropical evergreen forests within a UNESCO Biosphere Reserve.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Bảo tàng Cách mạng Tĩnh Cương Sơn tại thị trấn Tỳ Bình và cụm di tích nhà cũ của các lãnh đạo Hồng quân thời kỳ 1927-1929.",
      "Chiều Ngày 1: Lên ải Hoàng Dương Giới ở độ cao 1.343 mét khảo sát chiến hào phòng thủ năm 1928 và ngắm biển mây trên dãy La Tiêu.",
      "Sáng Ngày 2: Di chuyển sang khu vực Bát Giác Lâu tại Mao Bình thăm nơi biên soạn các luận văn chiến lược năm 1928 và quảng trường hội quân Long Thị.",
      "Chiều Ngày 2: Khám phá quần thể thác nước Long Đàm (Ngũ Long Đàm) và rừng đỗ quyên nguyên sinh trước khi về ga Tĩnh Cương Sơn."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Jinggangshan Revolutionary Museum in Ciping Town and inspect the preserved 1927-1929 Red Army headquarters residences.",
      "Day 1 Afternoon: Ascend Huangyangjie Pass at 1,343 meters to view the 1928 defensive trenches and mountain ridges across the Luoxiao range.",
      "Day 2 Morning: Travel to the Octagonal Pavilion in Maoping where key 1928 strategic essays were written, followed by the Longshi Red Army Joining Square.",
      "Day 2 Afternoon: Walk the Longtan Five-Waterfall trail through subtropical forest before transferring to Jinggangshan Railway Station."
    ],
    "signatureDishes": [
      {
        "zh": "井冈烟笋",
        "pinyin": "Jǐnggāng yānsǔn",
        "vi": "Măng tre hun khói xào thịt Tĩnh Cương Sơn",
        "en": "Jinggangshan Smoked Bamboo Shoots with Pork"
      },
      {
        "zh": "红米饭南瓜汤",
        "pinyin": "Hóngmǐfàn nánguātāng",
        "vi": "Cơm gạo lứt đỏ và canh bí đỏ Hồng quân",
        "en": "Red Rice with Simmered Pumpkin Soup"
      },
      {
        "zh": "全副銮驾",
        "pinyin": "Quánfù luánjià",
        "vi": "Thịt gà đồng xào ớt gừng kiểu Tĩnh Cương",
        "en": "Jinggangshan Stir-Fried Local Chicken with Chili and Ginger"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Cách mạng Tĩnh Cương Sơn tại Tỳ Bình, trưng bày khẩu súng cối trận Hoàng Dương Giới năm 1928, bản gốc quy định kỷ luật Hồng quân và hiện vật sinh hoạt căn cứ địa giai đoạn 1927-1930.",
    "museumMustSeeEn": "Jinggangshan Revolutionary Museum in Ciping, exhibiting the 1928 Huangyangjie Pass mortar, early Red Army discipline documents, and preserved rural base artifacts from 1927 to 1930.",
    "vietnamConnectionVi": "Kinh nghiệm xây dựng căn cứ địa miền núi kết hợp giữa địa hình hiểm trở và vận động quần chúng nông thôn tại Tĩnh Cương Sơn thường được các nhà sử học quân sự nghiên cứu đối sánh với quá trình hình thành Khu giải phóng Việt Bắc và chiến khu Tân Trào tại Việt Nam trong thập niên 1940."
  },
  {
    "id": "city-41-yangzhou",
    "nameZh": "扬州",
    "pinyin": "Yángzhōu",
    "hanViet": "Dương Châu",
    "nameVi": "Dương Châu",
    "nameEn": "Yangzhou",
    "provinceId": "jiangsu",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "扬州东站",
        "stationNameEn": "Yangzhoudong Railway Station",
        "keyLines": [
          "Lianyungang-Zhenjiang HSR"
        ],
        "travelMinFromHub": 48
      },
      {
        "stationZh": "扬州站",
        "stationNameEn": "Yangzhou Railway Station",
        "keyLines": [
          "Nanjing-Qidong Railway"
        ],
        "travelMinFromHub": 55
      }
    ],
    "historicalRoleVi": "Dương Châu tọa lạc ngay ngã ba sông Trường Giang và Đại Vận Hà, được Ngô vương Phù Sai đào kênh Hàm Câu mở đầu hệ thống vận hà từ năm 486 trước Công nguyên. Suốt thời Đường, Dương Châu trở thành thương cảng quốc tế phồn hoa bậc nhất vùng Đông Á, nơi quy tụ hàng vạn thương nhân Ba Tư, Ả Rập và là điểm khởi hành chuyến đông độ truyền giới sang Nhật Bản của đại sư Giám Chân năm 753. Sang thời Minh - Thanh, giới thương nhân buôn muối Lưỡng Hoài tích lũy tài sản khổng lồ tại đây, tài trợ xây dựng hàng loạt lâm viên tư gia tinh xảo và nuôi dưỡng trường phái hội họa Dương Châu Bát Quái. Thành phố cũng là cái nôi của hệ ẩm thực Hoài Dương tinh tế đứng đầu Tứ đại thái hệ Trung Hoa.",
    "historicalRoleEn": "Positioned at the crossroads of the Yangtze River and the Grand Canal, Yangzhou began its waterway legacy in 486 BCE when King Fuchai of Wu excavated the Han Conduit. During the Tang dynasty, the city flourished as a premier international entrepot hosting Persian and Arab merchants and served as the departure point for Monk Jianzhen's 753 mission to Japan. In the Ming and Qing eras, wealthy Lianghuai salt merchants financed elaborate private gardens and patronized the Eight Eccentrics of Yangzhou painting movement. Yangzhou also shaped Huaiyang cuisine, celebrated for its refined knife skills and clear broths.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Thưởng thức trà sáng (Tảo trà) kiểu Dương Châu, sau đó tham quan hồ Sấu Tây Hồ với cầu Ngũ Đình, Bạch Tháp và khu câu cá Ngư Đài.",
      "Chiều Ngày 1: Ghé chùa Đại Minh Tự trên đồi Thục Cương thăm điện kỷ niệm đại sư Giám Chân, rồi dạo hai lâm viên cổ Cá Viên và Hà Viên.",
      "Sáng Ngày 2: Khảo sát Bảo tàng Đại Vận Hà Trung Quốc tại công viên Tam Loan để xem cấu trúc thuyền cổ, hệ thống âu tàu và bản đồ thủy lợi lịch sử.",
      "Chiều Ngày 2: Dạo phố cổ Đông Quan Nhai, thăm di tích bến vận hà cổ và mua sản phẩm chạm khắc ngọc hoặc sơn mài khảm xà cừ trước khi ra ga Dương Châu Đông."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Experience traditional Yangzhou morning tea, then explore Slender West Lake including Five-Pavilion Bridge, White Pagoda, and the Fishing Platform.",
      "Day 1 Afternoon: Visit Daming Temple on Shugang Hill with its Jianzhen Memorial Hall, followed by the classical merchant estates of Ge Garden and He Garden.",
      "Day 2 Morning: Tour the China Grand Canal Museum in Sanwan Park to study historic canal locks, grain barges, and hydrological engineering.",
      "Day 2 Afternoon: Walk Dongguan Historic Street along the old canal wharf and inspect local jade-carving and mother-of-pearl lacquer workshops before departing."
    ],
    "signatureDishes": [
      {
        "zh": "扬州炒饭",
        "pinyin": "Yángzhōu chǎofàn",
        "vi": "Cơm chiên Dương Châu truyền thống",
        "en": "Traditional Yangzhou Fried Rice"
      },
      {
        "zh": "大煮干丝",
        "pinyin": "Dàzhǔ gānsī",
        "vi": "Đậu phụ thái sợi hầm nước dùng gà tôm",
        "en": "Braised Shredded Dried Tofu in Chicken-Shrimp Broth"
      },
      {
        "zh": "蟹粉狮子头",
        "pinyin": "Xièfěn shīzitóu",
        "vi": "Thịt viên Sư Tử Đầu gạch cua Hoài Dương",
        "en": "Huaiyang Braised Pork Meatballs with Crab Roe"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Đại Vận Hà Trung Quốc (trưng bày mô hình thuyền vận lương, mặt cắt địa tầng sông đào cổ và triển lãm số hóa toàn tuyến vận hà) cùng Bảo tàng Dương Châu với bình mai sứ Thanh Hoa rồng trắng thời Nguyên.",
    "museumMustSeeEn": "China Grand Canal Museum featuring excavated canal-bed stratigraphy and full-scale grain barge reconstructions, paired with Yangzhou Museum's rare Yuan-dynasty cobalt-ground white-dragon meiping vase.",
    "vietnamConnectionVi": "Cơm chiên Dương Châu là một trong những món ăn Trung Hoa quen thuộc và phổ biến nhất trong đời sống ẩm thực đô thị Việt Nam từ thế kỷ XX đến nay. Trong sử liệu cổ, bài thơ Hoàng Hạc Lâu tống Mạnh Hạo Nhiên chi Quảng Lăng của Lý Bạch nhắc đến địa danh Dương Châu tháng ba hoa khói đã đi vào thi ca và sách giáo khoa văn học Việt Nam nhiều thế hệ."
  },
  {
    "id": "city-42-wuxi",
    "nameZh": "无锡",
    "pinyin": "Wúxī",
    "hanViet": "Vô Tích",
    "nameVi": "Vô Tích",
    "nameEn": "Wuxi",
    "provinceId": "jiangsu",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "无锡站",
        "stationNameEn": "Wuxi Railway Station",
        "keyLines": [
          "Shanghai-Nanjing Intercity HSR",
          "Beijing-Shanghai Railway"
        ],
        "travelMinFromHub": 30
      },
      {
        "stationZh": "无锡东站",
        "stationNameEn": "Wuxidong Railway Station",
        "keyLines": [
          "Beijing-Shanghai HSR"
        ],
        "travelMinFromHub": 28
      }
    ],
    "historicalRoleVi": "Vô Tích nằm bên bờ bắc Thái Hồ thuộc miền nam Giang Tô, gắn liền với cội nguồn văn hóa Ngô Việt từ truyền thuyết Thái Bá di cư lập nước Câu Ngô tại Mai Lý cuối thời nhà Thương. Thời nhà Minh, Đông Lâm Thư Viện tại Vô Tích trở thành trung tâm nghị luận chính sự của phái Đông Lâm do Cố Hiến Thành lãnh đạo, nổi tiếng với câu đối Gia sự quốc sự thiên hạ sự, sự sự quan tâm. Từ cuối thế kỷ XIX đến đầu thế kỷ XX, nhờ tuyến Đại Vận Hà và đường sắt Hỗ Ninh, Vô Tích vươn lên thành thủ phủ công nghiệp dân tộc hiện đại của Trung Quốc về dệt lụa, xay xát gạo và cơ khí, gắn liền với gia tộc doanh nhân họ Vinh và họ Dương. Thành phố còn nổi danh với tượng đất nặn Huệ Sơn và nghệ thuật đàn nhị của nhạc sư A Bính.",
    "historicalRoleEn": "Bordering the northern shore of Lake Tai in southern Jiangsu, Wuxi traces its heritage to the late Shang migration of Taibo, who founded the state of Wu at nearby Meili. During the late Ming dynasty, Wuxi's Donglin Academy became the intellectual headquarters of the Donglin reform movement led by Gu Xiancheng, remembered for its call to balance scholarship with public affairs. From the late nineteenth century onward, Grand Canal shipping and the Shanghai-Nanjing rail corridor propelled Wuxi into a cradle of modern Chinese textile, flour-milling, and silk industries led by prominent local industrialist families. The city is equally celebrated for Huishan clay figurines and folk erhu master Abing.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan bán đảo Nguyên Đầu Chử bên bờ Thái Hồ, đi thuyền sang đảo Tam Sơn và ngắm cảnh sắc hồ núi Giang Nam.",
      "Chiều Ngày 1: Khảo sát Cổ trấn Huệ Sơn với khu lâm viên Ký Sướng Viên thời Minh, suối Thiên Hạ Đệ Nhị Tuyền và cụm từ đường cổ.",
      "Sáng Ngày 2: Tham quan Đông Lâm Thư Viện tìm hiểu lịch sử học phái Đông Lâm thời Minh, sau đó ghé Bảo tàng Công thương nghiệp Dân tộc Trung Quốc đặt tại nhà máy bột mì cũ của gia tộc họ Vinh.",
      "Chiều Ngày 2: Dạo khu phố cổ Nam Trường Nhai dọc đoạn kênh cổ Thanh Minh Kiều thuộc Đại Vận Hà trước khi ra ga Vô Tích."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit Yuantouzhu Peninsula on Lake Tai, taking a ferry across to Three-Hill Island for classic Jiangnan lake panoramas.",
      "Day 1 Afternoon: Explore Huishan Ancient Town, touring Ming-dynasty Jichang Garden, the Second Spring Under Heaven, and its cluster of ancestral halls.",
      "Day 2 Morning: Visit Donglin Academy to examine Ming scholarly politics, followed by the China National Industry and Commerce Museum inside a historic flour mill.",
      "Day 2 Afternoon: Stroll Nanchang Street along the Qingming Bridge section of the Grand Canal before boarding at Wuxi Station."
    ],
    "signatureDishes": [
      {
        "zh": "无锡酱排骨",
        "pinyin": "Wúxī jiàngpáigǔ",
        "vi": "Sườn heo kho tương ngọt Vô Tích",
        "en": "Wuxi Sweet Soy-Braised Pork Spare Ribs"
      },
      {
        "zh": "无锡小笼包",
        "pinyin": "Wúxī xiǎolóngbāo",
        "vi": "Bánh bao súp vỏ mỏng nhân ngọt Vô Tích",
        "en": "Wuxi Thin-Skinned Sweet-Savory Soup Dumplings"
      },
      {
        "zh": "太湖三白",
        "pinyin": "Tàihú sānbái",
        "vi": "Bộ ba thủy sản trắng Thái Hồ (cá trắng, tôm trắng, ngân ngư)",
        "en": "Lake Tai Three Whites (Whitefish, White Shrimp, and Whitebait)"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Vô Tích (lưu giữ tranh thủy mặc họa sư Nghê Toản thời Nguyên, đồ ngọc văn hóa Lương Chử và khu trưng bày công nghiệp dệt lụa cận đại) cùng Bảo tàng Công thương nghiệp Dân tộc Trung Quốc.",
    "museumMustSeeEn": "Wuxi Museum exhibiting Yuan landscape master Ni Zan's paintings, Liangzhu jades, and modern silk-industry archives, alongside the China National Industry and Commerce Museum.",
    "vietnamConnectionVi": "Trong những năm gần đây, các tập đoàn sản xuất thiết bị điện tử, dệt may công nghệ cao và năng lượng mặt trời có trụ sở tại Vô Tích mở rộng đáng kể chuỗi cung ứng và nhà máy sang các khu công nghiệp Bắc Ninh, Hải Phòng và Quảng Ninh tại Việt Nam. Về mặt âm nhạc, bản độc tấu đàn nhị Nhị Tuyền Ánh Nguyệt của nhạc sư A Bính quê Vô Tích thường xuyên được giảng dạy và biểu diễn tại Học viện Âm nhạc Quốc gia Việt Nam."
  },
  {
    "id": "city-43-shaoxing",
    "nameZh": "绍兴",
    "pinyin": "Shàoxīng",
    "hanViet": "Thiệu Hưng",
    "nameVi": "Thiệu Hưng",
    "nameEn": "Shaoxing",
    "provinceId": "zhejiang",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "绍兴北站",
        "stationNameEn": "Shaoxingbei Railway Station",
        "keyLines": [
          "Hangzhou-Ningbo HSR",
          "Hangzhou-Taizhou HSR"
        ],
        "travelMinFromHub": 19
      }
    ],
    "historicalRoleVi": "Thiệu Hưng mang tên cổ là Cối Kê và Việt Châu, giữ vai trò kinh đô nước Việt thời Xuân Thu do Câu Tiễn xây dựng từ năm 490 trước Công nguyên sau khi nếm mật nằm gai phục quốc. Năm 353 thời Đông Tấn, thư thánh Vương Hy Chi hội ngộ 41 danh sĩ tại Lan Đình ngoại ô Thiệu Hưng, sáng tác Lan Đình Tập Tự được tôn là Thiên hạ đệ nhất hành thư. Từ thời Nam Tống, vua Tống Cao Tông đổi niên hiệu Thiệu Hưng làm tên phủ, đưa nơi đây thành hậu phương học thuật, sản xuất rượu gạo Hoàng tửu và cái nôi của đội ngũ sư gia hành chính thời Minh - Thanh. Sang thế kỷ XX, Thiệu Hưng là quê hương của đại văn hào Lỗ Tấn, nhà giáo dục Thái Nguyên Bồi và nhà cách mạng nữ quyền Thu Cẩn.",
    "historicalRoleEn": "Formerly called Kuaiji and Yuezhou, Shaoxing became the capital of the State of Yue in 490 BCE under King Goujian during the Spring and Autumn period. In 353 CE, master calligrapher Wang Xizhi hosted forty-one scholars at the nearby Orchid Pavilion, producing the Lantingji Xu revered as the finest work of running script. Renamed after Emperor Gaozong's Shaoxing reign during the Southern Song, the canal city thrived on yellow rice wine brewing and trained administrative advisors who served courts across Ming and Qing China. In modern times, it produced writer Lu Xun, educator Cai Yuanpei, and revolutionary Qiu Jin.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Cố hương Lỗ Tấn gồm Tam Vị Thư Ốc, Bách Thảo Viên và nhà cổ họ Chu, sau đó ghé vườn Thẩm Viên gắn với câu chuyện tình nhà thơ Lục Du thời Nam Tống.",
      "Chiều Ngày 1: Đi thuyền Ô Bồng trên mạng lưới kênh rạch cổ tại phố Thư Thánh Cố Lý và phố Thương Kiều Trực Nhai, thưởng thức rượu Hoàng tửu hâm nóng.",
      "Sáng Ngày 2: Di chuyển ra khu di tích Lan Đình khảo sát ao Ngỗng, dòng Khúc Thủy Lưu Thương và Bảo tàng Thư pháp Lan Đình.",
      "Chiều Ngày 2: Tham quan lăng Đại Vũ dưới chân núi Cối Kê và khu hồ đá cổ Đông Hồ trước khi quay lại ga Thiệu Hưng Bắc."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit Lu Xun Native Place including Sanwei Study and Baicao Garden, followed by Song-era Shen Garden tied to poet Lu You.",
      "Day 1 Afternoon: Ride a black-awning wupeng boat through the canals of the Calligraphy Sage Historic District and Cangqiao Straight Street while tasting warm Shaoxing yellow wine.",
      "Day 2 Morning: Travel to the Orchid Pavilion scenic site to see Goose Pond, the Winding Stream, and the Lanting Calligraphy Museum.",
      "Day 2 Afternoon: Tour the Mausoleum of Yu the Great at Mount Kuaiji and the quarried cliffs of East Lake before heading to Shaoxingbei Station."
    ],
    "signatureDishes": [
      {
        "zh": "梅干菜焖肉",
        "pinyin": "Méigāncài mènròu",
        "vi": "Thịt ba chỉ om cải khô muối Thiệu Hưng",
        "en": "Shaoxing Braised Pork Belly with Preserved Mustard Greens"
      },
      {
        "zh": "绍兴醉鸡",
        "pinyin": "Shàoxīng zuìjī",
        "vi": "Gà ngâm rượu Hoàng tửu Thiệu Hưng",
        "en": "Shaoxing Yellow-Wine Drunken Chicken"
      },
      {
        "zh": "茴香豆",
        "pinyin": "Huíxiāngdòu",
        "vi": "Đậu tằm hầm đại hồi kiểu Khổng Ất Kỷ",
        "en": "Anise-Braised Broad Beans"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Thiệu Hưng (trưng bày thanh kiếm đồng nước Việt thời Xuân Thu, gương đồng khắc nổi thời Hán - Lục Triều và hiện vật sứ men xanh lò Việt Diêu) cùng Bảo tàng Thư pháp Lan Đình.",
    "museumMustSeeEn": "Shaoxing Museum displaying Spring and Autumn Yue bronze swords, Han-Six Dynasties pictorial bronze mirrors, and Yue Kiln celadons, paired with the Lanting Calligraphy Museum.",
    "vietnamConnectionVi": "Tác phẩm của đại văn hào Lỗ Tấn quê Thiệu Hưng như Cố hương, AQ chính truyện và Thuốc được dịch sớm và giảng dạy rộng rãi trong nền giáo dục Việt Nam hiện đại. Bên cạnh đó, gốm men xanh lò Việt Diêu vùng Thiệu Hưng - Thượng Ngu thời Đường và Ngũ Đại được tìm thấy tại nhiều di chỉ Hoàng thành Thăng Long và vùng châu thổ sông Hồng, chứng minh giao lưu đồ gốm cao cấp lâu đời."
  },
  {
    "id": "city-44-ningbo",
    "nameZh": "宁波",
    "pinyin": "Níngbō",
    "hanViet": "Ninh Ba",
    "nameVi": "Ninh Ba",
    "nameEn": "Ningbo",
    "provinceId": "zhejiang",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "宁波站",
        "stationNameEn": "Ningbo Railway Station",
        "keyLines": [
          "Hangzhou-Ningbo HSR",
          "Ningbo-Taizhou-Wenzhou Railway"
        ],
        "travelMinFromHub": 52
      }
    ],
    "historicalRoleVi": "Ninh Ba mang tên cổ là Minh Châu và Khánh Nguyên, là cửa ngõ hàng hải trọng yếu của vùng Triết Đông ngay nơi hợp lưu ba con sông Dư Diêu, Phụng Hóa và Dung Giang. Di chỉ Hà Mỗ Độ cách trung tâm thành phố khoảng 25 km xác lập nền văn minh lúa nước sớm có niên đại 7.000 năm tại hạ lưu Trường Giang. Từ thời Đường - Tống, cảng Minh Châu đặt Thị Bạc Ty chuyên tiếp nhận sứ đoàn và thương thuyền từ Nhật Bản, Cao Ly và Đông Nam Á, là điểm xuất phát trực tiếp của sứ men xanh lò Việt Diêu ra biển. Năm 1561 thời nhà Minh, học giả Phạm Khâm xây dựng Thiên Nhất Các, tàng thư lâu tư nhân lâu đời nhất còn tồn tại ở Trung Quốc; ngày nay cụm cảng Ninh Ba - Chu Sơn đứng đầu thế giới về sản lượng hàng hóa thông qua.",
    "historicalRoleEn": "Historically known as Mingzhou and Qingyuan, Ningbo sits at the maritime gateway of eastern Zhejiang where the Yuyao, Fenghua, and Yong rivers converge. The nearby Hemudu site documents a 7,000-year-old rice-farming culture in the lower Yangtze basin. From the Tang and Song dynasties onward, Mingzhou hosted an imperial Maritime Trade Office receiving envoys and merchant ships from Japan, Korea, and Southeast Asia while exporting Yue celadon. In 1561, Ming scholar Fan Qin built Tianyi Pavilion, the oldest surviving private library in China, while modern Ningbo-Zhoushan Port ranks first globally in cargo tonnage.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan tàng thư lâu Thiên Nhất Các thời Minh cùng khu vườn Nam Viên và khu trưng bày văn hóa mạt chược cổ, sau đó dạo hồ Nguyệt Hồ.",
      "Chiều Ngày 1: Khảo sát Bảo tàng Ninh Ba do kiến trúc sư Vương Thụ thiết kế bằng gạch ngói tái chế, tìm hiểu lịch sử văn hóa Hà Mỗ Độ và thương cảng Minh Châu.",
      "Sáng Ngày 2: Di chuyển thăm chùa Thiên Đồng (tổ đình Tào Động tông) hoặc chùa A Dục Vương nơi lưu giữ xá lợi Phật nổi tiếng vùng Triết Đông.",
      "Chiều Ngày 2: Dạo khu Lão Ngoại Than (Old Bund) có lịch sử mở cảng năm 1844 bên ngã ba sông Tam Giang Khẩu và phố cổ Nam Đường Lão Nhai trước khi ra ga Ninh Ba."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour Ming-era Tianyi Pavilion Library, its classical garden, and historic book-preservation vaults, followed by a walk around Moon Lake.",
      "Day 1 Afternoon: Visit Ningbo Museum, designed by Pritzker laureate Wang Shu using salvaged bricks and tiles, to study Hemudu artifacts and Mingzhou maritime history.",
      "Day 2 Morning: Travel to Tiantong Temple or Ashoka Temple in the eastern hills to inspect Song-Qing Chan monastic architecture.",
      "Day 2 Afternoon: Walk Ningbo Old Bund at the Sanjiangkou river confluence and taste local snacks on Nantang Old Street before boarding at Ningbo Station."
    ],
    "signatureDishes": [
      {
        "zh": "宁波汤圆",
        "pinyin": "Níngbō tāngyuán",
        "vi": "Bánh trôi nhân mè đen mỡ lợn Ninh Ba",
        "en": "Ningbo Black Sesame Glutinous Rice Dumplings"
      },
      {
        "zh": "红膏炝蟹",
        "pinyin": "Hónggāo qiàngxiè",
        "vi": "Cua biển gạch đỏ muối rượu Ninh Ba",
        "en": "Ningbo Salt-and-Wine Cured Roe Swimming Crab"
      },
      {
        "zh": "雪菜大黄鱼",
        "pinyin": "Xuěcài dàhuángyú",
        "vi": "Cá đù vàng om cải muối Tuyết Lý Hồng",
        "en": "Braised Large Yellow Croaker with Pickled Mustard Greens"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Ninh Ba (với bộ sưu tập gốm men xanh bí sắc lò Thượng Lâm Hồ, thuyền buồm cổ và tư liệu thương bang Ninh Ba) cùng Bảo tàng Di chỉ Hà Mỗ Độ trưng bày lưỡi cày xương thú 7.000 năm tuổi.",
    "museumMustSeeEn": "Ningbo Museum housing Shanglin Lake mise celadon, ancient merchant ship relics, and Ningbo guild archives, complemented by the Hemudu Site Museum exhibiting 7,000-year-old bone spades and lacquered wooden bowls.",
    "vietnamConnectionVi": "Cảng Ninh Ba - Chu Sơn hiện là một trong những đầu mối vận tải container trực tiếp lớn nhất kết nối với cảng Hải Phòng và Cái Mép - Thị Vải của Việt Nam, phục vụ chuỗi cung ứng linh kiện điện tử và dệt may hai chiều. Trong lịch sử, chùa Thiên Đồng và chùa A Dục Vương ở Ninh Ba cũng nằm trong mạng lưới giao lưu Thiền tông Đông Á có ảnh hưởng đến dòng Thiền Tào Động truyền vào Việt Nam thế kỷ XVII."
  },
  {
    "id": "city-45-wenzhou",
    "nameZh": "温州",
    "pinyin": "Wēnzhōu",
    "hanViet": "Ôn Châu",
    "nameVi": "Ôn Châu",
    "nameEn": "Wenzhou",
    "provinceId": "zhejiang",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "温州南站",
        "stationNameEn": "Wenzhounan Railway Station",
        "keyLines": [
          "Ningbo-Taizhou-Wenzhou Railway",
          "Jinhua-Wenzhou HSR"
        ],
        "travelMinFromHub": 90
      },
      {
        "stationZh": "温州北站",
        "stationNameEn": "Wenzhoubei Railway Station",
        "keyLines": [
          "Hangzhou-Wenzhou HSR"
        ],
        "travelMinFromHub": 85
      }
    ],
    "historicalRoleVi": "Ôn Châu mang tên cổ là Vĩnh Gia, do nhà phong thủy Quách Phác quy hoạch thành quách từ năm 323 thời Đông Tấn dựa theo thế núi chín đỉnh bên bờ sông Âu Giang. Thời Nam Triều, thái thú Vĩnh Gia là Tạ Linh Vận mở đầu dòng thơ sơn thủy Trung Quốc khi du ngoạn núi Nhạn Đãng và sông Nam Khê. Đến thời Nam Tống, học phái Vĩnh Gia do Diệp Thích đề xướng nhấn mạnh tư tưởng công lợi và trọng thương, tạo nền móng tư duy kinh doanh thực dụng cho người Ôn Châu suốt nhiều thế kỷ; đồng thời nơi đây là cái nôi của kịch Nam Hí (hý kịch cổ sớm nhất còn kịch bản). Từ thập niên 1980, mô hình kinh tế tư nhân hộ gia đình Ôn Châu trở thành hình mẫu cải cách thương mại nổi tiếng trên toàn Trung Quốc.",
    "historicalRoleEn": "Historically named Yongjia, Wenzhou was laid out in 323 CE during the Eastern Jin by scholar Guo Pu according to the terrain of nine hills along the Ou River. In the Southern Dynasties, Governor Xie Lingyun pioneered Chinese landscape poetry while touring nearby Yandang Mountain and the Nanxi River. During the Southern Song, philosopher Ye Shi led the Yongjia School advocating pragmatic commerce alongside Confucian ethics, while the city also birthed Nanxi, China's earliest surviving southern opera form. Since the 1980s, the Wenzhou model of private family enterprise and global merchant networks has become a hallmark of modern Chinese entrepreneurship.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Đi phà sang đảo Giang Tâm Tự giữa sông Âu Giang thăm hai ngọn tháp Đông - Tây thời Đường và Tống cùng chùa Giang Tâm Tự.",
      "Chiều Ngày 1: Dạo phố đi bộ Ngũ Mã Nhai thời cận đại, ghé Công viên Tích Sơn và Bảo tàng Kịch Nam Hí Ôn Châu tìm hiểu lịch sử hí kịch thời Nam Tống.",
      "Sáng Ngày 2: Di chuyển lên lưu vực sông Nam Khê (Vĩnh Gia) thăm các thôn cổ xây bằng đá cuội như Thôn Phù Dung và Thôn Thương Pha có từ thời Tống - Minh.",
      "Chiều Ngày 2: Tham quan Bảo tàng Ôn Châu xem di chỉ cảng cổ Sóc Môn thời Tống - Nguyên vừa khai quật và gốm men xanh lò Âu Diêu trước khi ra ga Ôn Châu Nam."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Take a ferry to Jiangxin Islet in the Ou River to inspect the Tang and Song East-West Pagodas and Jiangxin Temple.",
      "Day 1 Afternoon: Walk historic Wuma Street, visit the Nanxi Opera Museum to trace Song-era southern theater, and explore nearby historic guild lanes.",
      "Day 2 Morning: Travel to the Nanxi River valley in Yongjia to tour pebble-walled Song-Ming villages such as Furong and Cangpo.",
      "Day 2 Afternoon: Visit Wenzhou Museum to examine artifacts from the newly excavated Song-Yuan Shuomen Ancient Port and Ou Kiln celadons before departing."
    ],
    "signatureDishes": [
      {
        "zh": "温州鱼丸",
        "pinyin": "Wēnzhōu yúwán",
        "vi": "Canh chả cá thu sợi không tròn Ôn Châu",
        "en": "Wenzhou Irregular Mackerel Fish Paste Soup"
      },
      {
        "zh": "糯米饭",
        "pinyin": "Nuòmǐfàn",
        "vi": "Xôi thịt bằm rắc quẩy giòn kiểu Ôn Châu",
        "en": "Wenzhou Savory Glutinous Rice with Minced Pork and Fried Dough Bits"
      },
      {
        "zh": "江蟹生",
        "pinyin": "Jiāngxièshēng",
        "vi": "Gỏi cua sông Âu Giang ướp giấm tương",
        "en": "Wenzhou Vinegar-and-Soy Marinated Raw River Crab"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Ôn Châu (nổi bật với tượng Phật sơn mài bọc vải thời Bắc Tống, hiện vật cảng cổ Sóc Môn thế kỷ X - XIV và bộ sưu tập gốm lò Âu Diêu) cùng Bảo tàng Kịch Nam Hí Trung Quốc.",
    "museumMustSeeEn": "Wenzhou Museum featuring Northern Song dry-lacquer Buddhist sculptures, Song-Yuan Shuomen Ancient Port shipwreck ceramics, and Ou Kiln celadons, alongside the China Nanxi Opera Museum.",
    "vietnamConnectionVi": "Cộng đồng doanh nhân và nhà sản xuất thiết bị điện công nghiệp, giày da, phụ liệu may mặc từ Ôn Châu hiện đầu tư và giao thương mạnh mẽ tại Việt Nam, đặc biệt tại khu vực Thành phố Hồ Chí Minh, Bình Dương và các cửa khẩu phía Bắc. Ngoài ra, di chỉ cảng cổ Sóc Môn tại Ôn Châu phát hiện nhiều kiện sứ Long Tuyền thời Tống - Nguyên cùng loại với số gốm xuất khẩu tìm thấy trên các tàu đắm cổ dọc vùng biển Việt Nam."
  },
  {
    "id": "city-46-quanzhou",
    "nameZh": "泉州",
    "pinyin": "Quánzhōu",
    "hanViet": "Tuyền Châu",
    "nameVi": "Tuyền Châu",
    "nameEn": "Quanzhou",
    "provinceId": "fujian",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "泉州站",
        "stationNameEn": "Quanzhou Railway Station",
        "keyLines": [
          "Fuzhou-Xiamen Railway"
        ],
        "travelMinFromHub": 45
      },
      {
        "stationZh": "泉州南站",
        "stationNameEn": "Quanzhounan Railway Station",
        "keyLines": [
          "Fuzhou-Xiamen-Zhangzhou HSR"
        ],
        "travelMinFromHub": 40
      }
    ],
    "historicalRoleVi": "Tuyền Châu mang danh xưng cổ là Thứ Đồng Thành (Zaytun trong ghi chép của Marco Polo và Ibn Battuta), từng là thương cảng hàng hải sầm uất bậc nhất thế giới thời Tống - Nguyên từ thế kỷ X đến XIV. Năm 1087, triều Bắc Tống lập Thị Bạc Ty tại Tuyền Châu để quản lý thuế quan và tàu buôn nối liền Đông Á với Đông Nam Á, Ấn Độ Dương và bán đảo Ả Rập. Sự hội tụ của thương nhân đa quốc tịch biến nơi đây thành bảo tàng tôn giáo sống động với chùa Khai Nguyên Phật giáo, thánh đường Hồi giáo Thanh Tịnh Tự xây năm 1009, đền Ấn Độ giáo, miếu Thiên Hậu và chùa Thảo Am Minh giáo duy nhất còn nguyên vẹn trên thế giới. Năm 2021, quần thể 22 di sản Tuyền Châu: Trung tâm Thương mại Thế giới thời Tống - Nguyên được UNESCO ghi danh Di sản Thế giới.",
    "historicalRoleEn": "Known in medieval Arabic and European chronicles as Zaytun, Quanzhou ranked among the world's busiest maritime emporia during the Song and Yuan dynasties from the tenth through fourteenth centuries. In 1087, the Northern Song court established a Maritime Trade Office here to administer shipping routes connecting China with Southeast Asia, India, and the Arabian Peninsula. Cosmopolitan merchant quarters left behind Kaiyuan Temple, Qingjing Mosque founded in 1009, Hindu stone carvings, Mazu shrines, and Cao'an, the world's only surviving Manichaean temple. In 2021, UNESCO inscribed twenty-two historic sites as Quanzhou: Emporium of the World in Song-Yuan China.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan chùa Khai Nguyên với cặp tháp đá Đông - Tây (Trấn Quốc Tháp và Nhân Thọ Tháp) thời Nam Tống, sau đó dạo phố Tây Nhai cổ kính.",
      "Chiều Ngày 1: Khảo sát thánh đường Thanh Tịnh Tự xây bằng đá hoa cương theo kiến trúc Damascus năm 1009, miếu Quan Nhạc và miếu Thiên Hậu.",
      "Sáng Ngày 2: Tham quan Bảo tàng Lịch sử Giao thông Hải ngoại Tuyền Châu xem xác tàu buôn biển thời Nam Tống dài 24 mét trục vớt tại vịnh Hậu Chử cùng bia mộ đa tôn giáo.",
      "Chiều Ngày 2: Di chuyển khảo sát cầu đá Lạc Dương Kiều thời Bắc Tống (cầu đá vượt biển sớm nhất Trung Quốc) và làng chài Tầm Phố nổi tiếng với tục cài trâm hoa trước khi ra ga."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit Kaiyuan Temple to examine its twin Southern Song stone pagodas and Hindu-influenced pillar reliefs, then walk along historic West Street.",
      "Day 1 Afternoon: Tour the 1009 Qingjing Mosque built in granite after Damascus models, followed by Guanyue Temple and the Tianhou Mazu Temple.",
      "Day 2 Morning: Explore the Quanzhou Museum of Overseas Communications History to see the excavated 13th-century Song ocean freighter and multilingual stone tombstones.",
      "Day 2 Afternoon: Inspect the Northern Song Luoyang Stone Bridge across the estuary and visit Xunpu fishing village famous for floral headdress traditions before departing."
    ],
    "signatureDishes": [
      {
        "zh": "面线糊",
        "pinyin": "Miànxiànhú",
        "vi": "Súp mì sợi mảnh hầm xương hải sản Tuyền Châu",
        "en": "Quanzhou Silky Vermicelli Broth with Seafood and Offal"
      },
      {
        "zh": "姜母鸭",
        "pinyin": "Jiāngmǔyā",
        "vi": "Vịt om gừng già dầu mè Tuyền Châu",
        "en": "Quanzhou Claypot Duck Braised with Aged Ginger and Sesame Oil"
      },
      {
        "zh": "土笋冻",
        "pinyin": "Tǔsǔndòng",
        "vi": "Thạch sá sùng biển Thổ Duẩn Đống",
        "en": "Chilled Sea-Worm Aspic Jelly with Garlic Vinegar"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Lịch sử Giao thông Hải ngoại Tuyền Châu (trưng bày thân tàu buôn biển Nam Tống vịnh Hậu Chử chứa đầy hương liệu và dược liệu Đông Nam Á, cùng hàng trăm bia đá chữ Ả Rập, Syriac và Tamil) và Bảo tàng Mân Đài Duyên.",
    "museumMustSeeEn": "Quanzhou Museum of Overseas Communications History housing the 13th-century Houzhu Song shipwreck cargo of Southeast Asian spices alongside Arabic, Syriac, and Tamil tombstones, plus the China Museum for Fujian-Taiwan Kinship.",
    "vietnamConnectionVi": "Cảng Tuyền Châu thời Tống - Nguyên là đối tác hàng hải trực tiếp của thương cảng Vân Đồn (Đại Việt) và các cảng Thị Nại, Đại Chiêm của vương quốc Champa; trên xác tàu đắm vịnh Hậu Chử năm 1277 còn lưu giữ trầm hương và hồ tiêu nguồn gốc từ vùng biển Việt Nam - Đông Nam Á. Nhiều cộng đồng người Hoa gốc Tuyền Châu (Mân Nam) cũng di cư sang Hội An và Chợ Lớn từ thế kỷ XVII - XIX, để lại các hội quán Phúc Kiến và tín ngưỡng thờ Thiên Hậu Thánh Mẫu."
  },
  {
    "id": "city-47-zhangzhou",
    "nameZh": "漳州",
    "pinyin": "Zhāngzhōu",
    "hanViet": "Chương Châu",
    "nameVi": "Chương Châu",
    "nameEn": "Zhangzhou",
    "provinceId": "fujian",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "漳州站",
        "stationNameEn": "Zhangzhou Railway Station",
        "keyLines": [
          "Fuzhou-Xiamen-Zhangzhou HSR",
          "Xiamen-Shenzhen Railway",
          "Longyan-Xiamen Railway"
        ],
        "travelMinFromHub": 18
      }
    ],
    "historicalRoleVi": "Chương Châu nằm tại vùng châu thổ sông Cửu Long Giang phía nam tỉnh Phúc Kiến, được tướng Trần Nguyên Quang lập châu từ năm 686 thời Đường để khai khẩn vùng Mân Nam. Bước sang thời Minh Long Khánh năm 1567, triều đình mở lệnh hải cấm tại Nguyệt Cảng (Hải Trừng thuộc Chương Châu), biến địa phương này thành cảng xuất khẩu hợp pháp duy nhất của Trung Quốc kết nối trực tiếp với Manila và mạng lưới thuyền buồm bạc Tây Ban Nha xuyên Thái Bình Dương. Gốm xuất khẩu Chương Châu (Swatow ware) theo đó lan tỏa khắp Nhật Bản, Đông Nam Á và châu Âu. Vùng núi Nam Tĩnh và Hoa An của Chương Châu còn bảo tồn cụm kiến trúc Thổ Lâu Phúc Kiến tường đất nện hình tròn và vuông được UNESCO công nhận Di sản Thế giới năm 2008.",
    "historicalRoleEn": "Set in the fertile Jiulong River delta of southern Fujian, Zhangzhou was established in 686 CE by Tang general Chen Yuanguang to administer the southern coastal frontier. When the Ming court partially lifted its maritime ban in 1567, Yuegang Port in Haicheng became China's sole licensed overseas trading port, linking Fujian junks directly to Manila and the trans-Pacific silver galleon trade. Zhangzhou kilns supplied export porcelain widely across Japan, Southeast Asia, and Europe. Inland counties such as Nanjing and Hua'an preserve multi-story rammed-earth Fujian Tulou communal fortresses inscribed as a UNESCO World Heritage site in 2008.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Di chuyển vào huyện Nam Tĩnh tham quan cụm Thổ Lâu Điền Loa Khanh (cụm kiến trúc Tứ Thái Nhất Thang gồm 4 tòa tròn vây quanh 1 tòa vuông) và tòa Dụ Xương Lâu có lịch sử hơn 700 năm.",
      "Chiều Ngày 1: Khảo sát cổ trấn Vân Thủy Dao với hai tòa Thổ Lâu Hòa Quý Lâu xây trên nền đầm lầy và Hoài Viễn Lâu có kết cấu vòng tròn đôi tinh xảo.",
      "Sáng Ngày 2: Trở về nội đô dạo Phố cổ Chương Châu với cổng đá Thượng Thư Tham Tán thời Minh, Khổng Miếu Chương Châu và phố nhà ống mái vòm Nam Dương.",
      "Chiều Ngày 2: Tham quan Bảo tàng Chương Châu xem gốm xuất khẩu lò Bình Hòa và tư liệu hải thương Nguyệt Cảng trước khi ra ga Chương Châu."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Travel to Nanjing County to tour the Tianluokeng Tulou Cluster (four round earth buildings surrounding one square core) and 700-year-old Yuchanglou.",
      "Day 1 Afternoon: Walk Yunshuiyao Ancient Town to inspect Heguilou built atop marshland pilings and the double-ring rammed-earth structure of Huaiyuanlou.",
      "Day 2 Morning: Return downtown to explore Zhangzhou Old Town, featuring Ming stone memorial archways, Zhangzhou Confucian Temple, and Nanyang-style arcade shophouses.",
      "Day 2 Afternoon: Tour Zhangzhou Museum to study Pinghe export kilns and Yuegang maritime trade records before heading to Zhangzhou Station."
    ],
    "signatureDishes": [
      {
        "zh": "漳州卤面",
        "pinyin": "Zhāngzhōu lǔmiàn",
        "vi": "Mì sốt sệt hầm thịt trứng hải sản Chương Châu",
        "en": "Zhangzhou Braised Thick-Gravy Noodles"
      },
      {
        "zh": "四果汤",
        "pinyin": "Sìguǒtāng",
        "vi": "Chè đá bào Tứ Quả Thang Chương Châu",
        "en": "Zhangzhou Four-Topping Shaved-Ice Sweet Soup"
      },
      {
        "zh": "手抓面",
        "pinyin": "Shǒuzhuāmiàn",
        "vi": "Mì cuộn đậu phụ rán sốt tương đậu phộng",
        "en": "Hand-Held Rolled Noodles with Fried Tofu and Peanut Sauce"
      }
    ],
    "museumMustSeeVi": "Bảo tàng thành phố Chương Châu (trưng bày bộ sưu tập gốm xuất khẩu Chương Châu thời Minh từ lò Bình Hòa, tiền bạc Tây Ban Nha nhập qua Nguyệt Cảng và nghệ thuật rối tay Chương Châu) cùng Di tích Khổng Miếu Chương Châu.",
    "museumMustSeeEn": "Zhangzhou Municipal Museum displaying Ming-era Pinghe export porcelains, Spanish silver pesos imported through Yuegang Port, and traditional glove puppetry, alongside Zhangzhou Confucian Temple.",
    "vietnamConnectionVi": "Giai đoạn thế kỷ XVI - XVII, thương thuyền xuất phát từ cảng Nguyệt Cảng (Chương Châu) thường xuyên cập bến phố cổ Hội An (Đàng Trong) và Phố Hiến (Đàng Ngoài) để trao đổi tơ lụa, gốm Chương Châu lấy đường mía, kỳ nam và hồ tiêu Việt Nam. Bộ sưu tập gốm Chương Châu vớt từ các con tàu đắm ngoài khơi Bình Thuận và Cà Mau hiện là tư liệu khảo cổ quan trọng tại Bảo tàng Lịch sử Quốc gia Việt Nam."
  },
  {
    "id": "city-48-xiamen",
    "nameZh": "厦门",
    "pinyin": "Xiàmén",
    "hanViet": "Hạ Môn",
    "nameVi": "Hạ Môn",
    "nameEn": "Xiamen",
    "provinceId": "fujian",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "厦门北站",
        "stationNameEn": "Xiamenbei Railway Station",
        "keyLines": [
          "Fuzhou-Xiamen-Zhangzhou HSR",
          "Xiamen-Shenzhen Railway"
        ],
        "travelMinFromHub": 55
      },
      {
        "stationZh": "厦门站",
        "stationNameEn": "Xiamen Railway Station",
        "keyLines": [
          "Fuzhou-Xiamen Railway",
          "Yingtan-Xiamen Railway"
        ],
        "travelMinFromHub": 65
      }
    ],
    "historicalRoleVi": "Hạ Môn nằm trên đảo Lộ Đảo tại bờ biển đông nam Phúc Kiến, ban đầu mang tên Trung Tả Sở do nhà Minh xây thành phòng thủ hải tặc năm 1387. Giữa thế kỷ XVII, Trịnh Thành Công lấy Hạ Môn làm căn cứ hải quân chủ lực trước khi vượt eo biển thu phục Đài Loan năm 1661. Sau Điều ước Nam Kinh năm 1842, Hạ Môn trở thành một trong năm thương cảng mở cửa sớm nhất thời cận đại; đảo Cổ Lãng Tự đối diện bến cảng hình thành khu định cư quốc tế pha trộn kiến trúc Mân Nam với phong cách tân cổ điển châu Âu và được UNESCO ghi danh Di sản Thế giới năm 2017. Năm 1921, doanh nhân Hoa kiều Trần Gia Canh sáng lập Đại học Hạ Môn; đến năm 1980, thành phố trở thành một trong bốn Đặc khu Kinh tế đầu tiên của Trung Quốc.",
    "historicalRoleEn": "Situated on Ludao Island along southeastern Fujian's coast, Xiamen began as a Ming coastal garrison walled in 1387 against piracy. In the mid-seventeenth century, Zheng Chenggong (Koxinga) used Xiamen as his primary naval headquarters before crossing the strait to take Taiwan in 1661. Opened as one of five treaty ports in 1842, Xiamen saw nearby Gulangyu Island evolve into an international settlement blending southern Fujian brickwork with European villas, earning UNESCO World Heritage status in 2017. Overseas philanthropist Tan Kah Kee founded Xiamen University in 1921, and in 1980 Xiamen became one of China's original four Special Economic Zones.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Đi phà từ bến Hạ Cổ sang đảo Cổ Lãng Tự (di sản UNESCO không xe cơ giới), tham quan vườn Thục Trang, Bảo tàng Đàn Piano và khu biệt thự Bát Quái Lâu.",
      "Chiều Ngày 1: Leo đỉnh Nhật Quang Nham ngắm toàn cảnh eo biển Hạ Môn, sau đó về bờ dạo phố cổ Trung Sơn Lộ với dãy nhà mái vòm Kỵ Lâu.",
      "Sáng Ngày 2: Tham quan chùa Nam Phổ Đà thời Đường, dạo khuôn viên Đại học Hạ Môn (kiến trúc Gia Canh mái cong Mân Nam) và pháo đài Hồ Lý Sơn thời Thanh.",
      "Chiều Ngày 2: Ghé Bảo tàng Hoa Kiều Hạ Môn tìm hiểu lịch sử di cư Nam Dương và khu làng học xá Tập Mỹ trước khi ra ga Hạ Môn Bắc."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Board the ferry from Xiagu Pier to pedestrian-only Gulangyu Island, visiting Shuzhuang Garden, the Piano Museum, and the historic Bagua Mansion.",
      "Day 1 Afternoon: Climb Sunlight Rock for views over the Xiamen Strait, then return to the main island to walk Zhongshan Road's arcade shophouses.",
      "Day 2 Morning: Tour Tang-founded Nanputuo Temple, the Jiageng-style campus of Xiamen University, and the Qing-era Hulishan Coastal Fortress.",
      "Day 2 Afternoon: Visit the Overseas Chinese Museum to trace Nanyang diaspora history and stop by Jimei School Village before departing from Xiamenbei Station."
    ],
    "signatureDishes": [
      {
        "zh": "沙茶面",
        "pinyin": "Shāchámiàn",
        "vi": "Mì nước sốt sa tế đậu phộng Hạ Môn",
        "en": "Xiamen Satay-Peanut Broth Noodles"
      },
      {
        "zh": "海蛎煎",
        "pinyin": "Hǎilìjiān",
        "vi": "Bánh hàu chiên trứng bột khoai Hạ Môn",
        "en": "Xiamen Crispy Oyster Omelette"
      },
      {
        "zh": "花生汤",
        "pinyin": "Huāshēngtāng",
        "vi": "Chè đậu phộng hầm nhừ Hạ Môn",
        "en": "Xiamen Slow-Simmered Sweet Peanut Soup"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Hoa Kiều Hạ Môn (bảo tàng đầu tiên tại Trung Quốc chuyên khảo cứu lịch sử cộng đồng Hoa kiều toàn cầu do Trần Gia Canh khởi xướng năm 1959) và Bảo tàng Đàn Piano Cổ Lãng Tự lưu giữ hàng trăm cây đàn cổ thế kỷ XVIII - XIX.",
    "museumMustSeeEn": "Overseas Chinese Museum (China's first museum dedicated to diaspora history, founded by Tan Kah Kee in 1959) and the Gulangyu Piano Museum housing antique eighteenth- and nineteenth-century instruments.",
    "vietnamConnectionVi": "Cảng Hạ Môn từ thế kỷ XIX đến đầu thế kỷ XX là một trong những bến tàu xuất dương chính đưa cộng đồng người Mân Nam sang lập nghiệp tại Sài Gòn - Chợ Lớn, Đà Nẵng và Hải Phòng, mang theo văn hóa trà Công Phu và món mì sa tế biến tấu từ gia vị Đông Nam Á. Trong giáo dục đại học, Đại học Hạ Môn hiện có Trung tâm Nghiên cứu Đông Nam Á lâu đời, duy trì nhiều chương trình trao đổi học thuật và đào tạo lưu học sinh Việt Nam."
  },
  {
    "id": "city-49-chaozhou",
    "nameZh": "潮州",
    "pinyin": "Cháozhōu",
    "hanViet": "Triều Châu",
    "nameVi": "Triều Châu",
    "nameEn": "Chaozhou",
    "provinceId": "guangdong",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "潮汕站",
        "stationNameEn": "Chaoshan Station",
        "keyLines": [
          "Xiamen-Shenzhen Railway",
          "Meizhou-Shantou HSR"
        ],
        "travelMinFromHub": 145
      },
      {
        "stationZh": "饶平站",
        "stationNameEn": "Raoping Station",
        "keyLines": [
          "Xiamen-Shenzhen Railway"
        ],
        "travelMinFromHub": 165
      }
    ],
    "historicalRoleVi": "Triều Châu giữ vị thế trung tâm hành chính, học thuật và thương mại biển của vùng đông Quảng Đông từ khi nhà Tùy lập quận Nghĩa An và đổi tên thành Triều Châu năm 591. Năm 819, đại văn hào nhà Đường Hàn Dũ bị giáng chức làm Thứ sử Triều Châu; tuy chỉ tại nhiệm tám tháng, ông đã mở trường hương học, giải phóng nô tỳ và chấn hưng văn phong, khiến vùng đất này mang danh Hải Tân Trâu Lỗ. Từ thời Tống đến Minh Thanh, cầu Quảng Tế bắc qua sông Hàn Giang cùng hệ thống 23 cổng bài phường bằng đá trên đường Thái Bình biến phủ thành Triều Châu thành nút giao hàng hải kết nối Mân Nam, Quảng Đông với Đông Nam Á. Nơi đây định hình bản sắc văn hóa Triều Sán qua trà công phu, mộc điêu thếp vàng, sứ Phong Khê và ẩm thực Triều Châu tinh tế.",
    "historicalRoleEn": "Chaozhou served as the administrative, scholarly, and maritime commercial center of eastern Guangdong after the Sui dynasty established the prefecture in 591. In 819, the Tang dynasty essayist Han Yu was demoted to serve as prefect here; during an eight-month tenure, he founded local academies, freed debt slaves, and revitalized classical education, earning the city its reputation as a coastal stronghold of Confucian learning. From the Song through the Ming and Qing dynasties, the Guangji Bridge across the Han River and twenty-three stone memorial archways along Taiping Road anchored a port network linking southern Fujian, Guangdong, and Southeast Asia. Chaozhou also nurtured the Teochew cultural sphere through Gongfu tea brewing, gilded woodcarving, Fengxi porcelain, and refined coastal cuisine.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Dạo bộ phố cổ Bài Phường (Paifang Street) dài 1,9 km ngắm 23 cổng đá Minh Thanh, thăm Khai Nguyên Tự xây từ năm 738 thời Đường và thưởng thức trà công phu Đơn Tùng Phượng Hoàng tại quán trà cổ.",
      "Chiều Ngày 1: Tham quan cổng thành Quảng Tế Lâu và cầu Quảng Tế (tức cầu Tương Tử) với kết cấu 18 thuyền phao tháo lắp giữa sông Hàn Giang, chờ xem nghi thức tách cầu lúc 17 giờ 30 và chiếu sáng buổi tối.",
      "Sáng Ngày 2: Sang bờ đông sông Hàn thăm Hàn Văn Công Từ thờ Hàn Dũ trên sườn núi Bút Giá, tiếp tục ghé Kỷ Lược Hoàng Công Từ để xem đỉnh cao nghệ thuật chạm gỗ thếp vàng Triều Châu.",
      "Chiều Ngày 2: Khám phá Bảo tàng Thành phố Triều Châu và xưởng gốm sứ Phong Khê, sau đó thưởng thức bữa lẩu thịt bò tươi cắt tay đặc sản trước khi ra ga Triều Sán."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Walk the 1.9 km Paifang Street lined with twenty-three Ming and Qing stone archways, visit Kaiyuan Temple founded in 738 during the Tang dynasty, and taste Phoenix Dancong oolong in a traditional Gongfu teahouse.",
      "Day 1 Afternoon: Tour Guangji Gate Tower and Guangji Bridge, famed for its central pontoon section of eighteen linked wooden boats over the Han River, staying to watch the late-afternoon boat decoupling and evening illumination.",
      "Day 2 Morning: Cross to the east bank of the Han River for the Han Wengong Shrine honoring Han Yu on Bijia Hill, then visit Jilue Huang Gong Ancestral Hall to inspect intricate gilded Chaozhou woodcarving.",
      "Day 2 Afternoon: Visit the Chaozhou Municipal Museum and a Fengxi ceramic workshop, finishing with a freshly sliced Chaozhou beef hotpot dinner before transferring to Chaoshan Station."
    ],
    "signatureDishes": [
      {
        "zh": "潮汕牛肉火锅",
        "pinyin": "Cháoshàn Niúròu Huǒguō",
        "vi": "Lẩu thịt bò tươi Triều Sán cắt tay nhúng nước dùng xương bò thanh",
        "en": "Teochew hand-sliced fresh beef hotpot in clear bone broth"
      },
      {
        "zh": "潮州卤鹅",
        "pinyin": "Cháoshàn Lǔ'é",
        "vi": "Ngỗng Đầu Sư Tử hầm nước tương thảo mộc Triều Châu",
        "en": "Chaozhou braised Lion-Head goose in aromatic soy master stock"
      },
      {
        "zh": "蚝烙",
        "pinyin": "Háolào",
        "vi": "Bánh hàu chiên giòn bột khoai lang ăn kèm nước mắm tiêu",
        "en": "Crispy sweet-potato starch oyster omelet with fish sauce"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Thành phố Triều Châu (Chaozhou Museum) trưng bày các tác phẩm mộc điêu thếp vàng đa tầng thời Thanh như bức Lục Quốc Đại Phong Tướng, tượng Phật gốm sứ lò Bút Giá Sơn thời Tống và bộ dụng cụ trà công phu cổ.",
    "museumMustSeeEn": "Chaozhou Municipal Museum displays multi-layered Qing gilded woodcarvings including the Investiture of the Six States, Song dynasty Bijia Hill kiln porcelain figures, and antique Gongfu tea sets.",
    "vietnamConnectionVi": "Cộng đồng người Hoa Triều Châu (người Tiều) di cư từ thế kỷ 17 đến thế kỷ 20 đã xây dựng Hội quán Nghĩa An (Chùa Ông) tại Chợ Lớn, TP. Hồ Chí Minh và phủ sóng rộng khắp đồng bằng sông Cửu Long như Sóc Trăng, Bạc Liêu, Cần Thơ, góp phần định hình món hủ tiếu, bánh pía và nghệ thuật tuồng Triều kịch tại Nam Bộ."
  },
  {
    "id": "city-50-foshan",
    "nameZh": "佛山",
    "pinyin": "Fóshān",
    "hanViet": "Phật Sơn",
    "nameVi": "Phật Sơn",
    "nameEn": "Foshan",
    "provinceId": "guangdong",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "佛山西站",
        "stationNameEn": "Foshan West Station",
        "keyLines": [
          "Guiyang-Guangzhou HSR",
          "Nanning-Guangzhou Railway",
          "Guangzhou-Foshan-Zhaoqing Intercity"
        ],
        "travelMinFromHub": 20
      },
      {
        "stationZh": "顺德站",
        "stationNameEn": "Shunde Station",
        "keyLines": [
          "Guangzhou-Zhuhai Intercity Railway"
        ],
        "travelMinFromHub": 10
      }
    ],
    "historicalRoleVi": "Phật Sơn là một trong Tứ đại danh trấn thủ công nghiệp của Trung Quốc thời Minh Thanh bên cạnh Cảnh Đức Trấn, Hán Khẩu và Chu Tiên Trấn. Nhờ mạng lưới sông ngòi dày đặc của châu thổ sông Châu Giang, Phật Sơn phát triển thành công xưởng luyện đúc gang thép, làm gốm sứ kiến trúc Thạch Loan, dệt lụa hương vân sa và bào chế đông dược bậc nhất Lĩnh Nam. Bước sang cuối thế kỷ 19 và đầu thế kỷ 20, thành phố trở thành cái nôi võ học Nam phái gắn liền với tên tuổi Hoàng Phi Hồng, Diệp Vấn và Lý Tiểu Long, đồng thời lưu giữ hệ thống ca kịch Quảng Đông (Việt kịch) và múa lân Nam sư chuẩn mực. Khu Thuận Đức thuộc Phật Sơn còn được UNESCO công nhận là Thành phố Ẩm thực Sáng tạo vào năm 2014.",
    "historicalRoleEn": "Foshan ranked among China's Four Great Towns of handicraft industry during the Ming and Qing dynasties alongside Jingdezhen, Hankou, and Zhuxian. Connected by the waterways of the Pearl River Delta, the city grew into southern China's premier hub for iron casting, Shiwan architectural ceramics, Xiangyunsha mud-dyed silk, and traditional Chinese pharmaceuticals. In the late nineteenth and early twentieth centuries, Foshan became the hearth of southern martial arts lineages associated with Wong Fei-hung, Ip Man, and Bruce Lee, while sustaining Cantonese opera and Southern Lion Dance traditions. Its Shunde district was designated a UNESCO Creative City of Gastronomy in 2014 for refining Cantonese culinary techniques.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Tổ Miếu Phật Sơn (Foshan Ancestral Temple) xây dựng từ thời Bắc Tống, chiêm ngưỡng phù điêu gốm Thạch Loan trên mái ngói, nhà tưởng niệm Hoàng Phi Hồng và Diệp Vấn, xem biểu diễn múa lân trên mai hoa thung lúc 10 giờ.",
      "Chiều Ngày 1: Dạo khu bảo tồn kiến trúc Lĩnh Nam Thiên Địa (Lingnan Tiandi) với nhà cổ kiểu Tây Quan và đường đá xanh, sau đó ghé Lò Rồng Nam Phong (Nanfeng Ancient Kiln) tại Thạch Loan vẫn đỏ lửa suốt 500 năm từ thời Minh Chính Đức.",
      "Sáng Ngày 2: Di chuyển xuống quận Thuận Đức tham quan Thanh Huy Viên (Qinghui Garden), một trong Tứ đại danh viên Quảng Đông với hành lang chạm kính màu Mãn Châu, hồ cá koi và kiến trúc thông gió bản địa.",
      "Chiều Ngày 2: Ghé Bảo tàng Ẩm thực Thuận Đức và phố cổ Đại Lương thưởng thức sữa hấp hai lớp, cá sống Thuận Đức và cháo nồi đất trước khi quay về ga Phật Sơn Tây hoặc tàu điện ngầm Quảng-Phật."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Foshan Ancestral Temple dating to the Northern Song dynasty, examine the Shiwan ceramic roof ridge sculptures, visit the Wong Fei-hung and Ip Man Memorial Halls, and watch the 10:00 AM lion dance on plum-blossom poles.",
      "Day 1 Afternoon: Stroll through Lingnan Tiandi's restored late-Qing alleys and gray-brick courtyard houses, then head to the Nanfeng Ancient Kiln in Shiwan, a dragon kiln operating continuously for five centuries since the Ming dynasty.",
      "Day 2 Morning: Travel to Shunde district to explore Qinghui Garden, one of Guangdong's Four Great Classical Gardens, noted for its Manchurian stained-glass latticework, rockeries, and shaded pavilions.",
      "Day 2 Afternoon: Visit the Shunde Food Museum and Daliang Old Town to taste double-skin steamed milk pudding and Shunde specialties before returning via Foshan West Station or the Guangfo Metro."
    ],
    "signatureDishes": [
      {
        "zh": "顺德双皮奶",
        "pinyin": "Shùndé Shuāngpínǎi",
        "vi": "Sữa trâu hấp hai lớp váng béo mịn kiểu Thuận Đức",
        "en": "Shunde double-skin steamed buffalo milk pudding"
      },
      {
        "zh": "顺德鱼生",
        "pinyin": "Shùndé Yúshēng",
        "vi": "Gỏi cá nước ngọt Thuận Đức thái mỏng ăn kèm hơn 10 loại gia vị",
        "en": "Shunde thinly sliced freshwater sashimi with shredded condiments"
      },
      {
        "zh": "佛山扎蹄",
        "pinyin": "Fóshān Zhātí",
        "vi": "Chân giò bó lạnh hầm nước tương ngũ vị Phật Sơn",
        "en": "Foshan spiced braised and chilled bound pork trotter"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Tổ Miếu Phật Sơn và Bảo tàng Gốm sứ Quảng Đông Thạch Loan (Guangdong Shiwan Ceramic Museum) lưu giữ tượng đồng Chân Vũ Đế nặng 2,5 tấn đúc thời Minh Cảnh Thái, bộ phù điêu gốm mái đình thời Thanh và cổ vật lò rồng Nam Phong.",
    "museumMustSeeEn": "Foshan Ancestral Temple Museum and Guangdong Shiwan Ceramic Museum house a 2.5-ton Ming dynasty bronze statue of Zhenwu, Qing ceramic roof-ridge friezes, and historic dragon-kiln stoneware.",
    "vietnamConnectionVi": "Gốm kiến trúc Thạch Loan (Phật Sơn) với các bộ tượng bát tiên, cá hóa rồng và lưỡng long tranh châu men xanh ngọc từng được xuất khẩu trực tiếp sang Sài Gòn - Chợ Lớn, Hội An và Hà Nội từ thế kỷ 18-19, hiện diện dày đặc trên nóc mái Hội quán Tuệ Thành (Chùa Bà Thiên Hậu), Hội quán Ôn Lăng và các đình chùa cổ Việt Nam."
  },
  {
    "id": "city-51-zhanjiang",
    "nameZh": "湛江",
    "pinyin": "Zhànjiāng",
    "hanViet": "Trạm Giang",
    "nameVi": "Trạm Giang",
    "nameEn": "Zhanjiang",
    "provinceId": "guangdong",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "湛江北站",
        "stationNameEn": "Zhanjiang North Station",
        "keyLines": [
          "Guangzhou-Zhanjiang HSR"
        ],
        "travelMinFromHub": 92
      },
      {
        "stationZh": "湛江西站",
        "stationNameEn": "Zhanjiang West Station",
        "keyLines": [
          "Shenzhen-Zhanjiang Railway",
          "Liyang-Zhanjiang Railway"
        ],
        "travelMinFromHub": 155
      }
    ],
    "historicalRoleVi": "Nằm trên bán đảo Lôi Châu ở cực tây nam Quảng Đông, Trạm Giang từng là cảng khẩu chiến lược trên Con đường Tơ lụa trên biển từ thời Tây Hán, khi sứ đoàn Hán Vũ Đế xuất phát từ Từ Văn để giao thương với Đông Nam Á và Nam Á. Năm 1899, triều đình nhà Thanh buộc phải ký hiệp ước cho Pháp thuê vùng vịnh này trong 99 năm với tên gọi Quảng Châu Loan (Kouang-Tchéou-Wan), đặt dưới quyền quản lý trực tiếp của Toàn quyền Đông Dương. Trong gần nửa thế kỷ, Pháp quy hoạch khu Xích Khảm (Chikan) và Hà Sơn (Xiashan) theo phong cách đô thị thuộc địa, xây hải cảng nước sâu và công sở kiểu Pháp. Sau khi thu hồi năm 1945 và đổi tên thành Trạm Giang, thành phố phát triển thành cảng biển nước sâu trọng điểm của miền nam Trung Quốc và cửa ngõ vượt eo biển Quỳnh Châu sang đảo Hải Nam.",
    "historicalRoleEn": "Located on the Leizhou Peninsula in southwestern Guangdong, Zhanjiang was a strategic Maritime Silk Road departure zone as early as the Western Han dynasty, when imperial envoys sailed from Xuwen toward Southeast and South Asia. In 1899, the Qing court leased the bay to France for ninety-nine years as Kouang-Tcheou-Wan, administering the territory under the Governor-General of French Indochina. Over nearly five decades, French planners laid out the Chikan and Xiashan districts with colonial administrative buildings, boulevards, and deepwater port facilities. Returned to China in 1945 and renamed Zhanjiang, the city developed into a major southern deepwater port and the mainland ferry gateway across the Qiongzhou Strait to Hainan Island.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Khám phá Phố cổ Xích Khảm (Chikan Old Street) với dãy nhà mái vòm kỵ lâu (Qilou) đầu thế kỷ 20, bến tàu cổ Thủy Tỉnh Đầu và công trình Công sứ quán Pháp cũ thời Quảng Châu Loan.",
      "Chiều Ngày 1: Tham quan Khu thắng cảnh hồ miệng núi lửa Hồ Quang Nham (Huguangyan Maar Lake), một trong hai hồ núi lửa maar lớn hiếm hoi trên thế giới có nước trong suốt và hệ thực vật cận nhiệt đới nguyên sinh.",
      "Sáng Ngày 2: Sang quận Hà Sơn xem Nhà thờ Công giáo Victor xây năm 1903 bằng đá san hô, Tòa nhà Công sở Pháp cổ Quảng Châu Loan và đi dạo đại lộ ven vịnh Quan Hải Trường Lang.",
      "Chiều Ngày 2: Ghé Bảo tàng Thành phố Trạm Giang tìm hiểu văn hóa Lôi Châu và lịch sử Quảng Châu Loan, kết thúc bằng bữa hải sản nướng hàu tươi và gà luộc Trạm Giang."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Walk through Chikan Old Street to see early twentieth-century arcaded Qilou shophouses, the historic Shuijingtou Wharf, and former Kouang-Tcheou-Wan merchant residences.",
      "Day 1 Afternoon: Visit Huguangyan National Geopark to circle its volcanic maar lake, one of the largest preserved volcanic maar lakes globally, surrounded by subtropical forest and basalt cliffs.",
      "Day 2 Morning: Explore Xiashan district's 1903 Gothic-style Victor Catholic Church, the former French Administrative Headquarters of Kouang-Tcheou-Wan, and the Guanhai Seaside Promenade.",
      "Day 2 Afternoon: Tour the Zhanjiang Municipal Museum for Leizhou Peninsula archaeology and maritime history, followed by a grilled oyster and poached Zhanjiang chicken dinner."
    ],
    "signatureDishes": [
      {
        "zh": "湛江白切鸡",
        "pinyin": "Zhànjiāng Báiqiējī",
        "vi": "Gà luộc Trạm Giang da vàng giòn chấm nước tương dầu lạc hành gừng",
        "en": "Zhanjiang poached free-range chicken with ginger-scallion peanut oil"
      },
      {
        "zh": "炭烤生蚝",
        "pinyin": "Tànkǎo Shēngháo",
        "vi": "Hàu biển Trạm Giang nướng than hoa mỡ tỏi",
        "en": "Zhanjiang charcoal-grilled fresh oysters with roasted garlic"
      },
      {
        "zh": "沙虫粥",
        "pinyin": "Shāchóng Zhōu",
        "vi": "Cháo sá sùng biển Lôi Châu nấu gạo dẻo ngọt thanh",
        "en": "Leizhou sandworm congee simmered in sweet seafood broth"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Thành phố Trạm Giang (Zhanjiang Museum) trưng bày bộ sưu tập trống đồng Lôi Châu thời Hán-Đường, tượng chó đá Lôi Tổ bảo vệ làng và hồ sơ bản đồ, ấn triện gốc thời kỳ tô giới Quảng Châu Loan (1899-1945).",
    "museumMustSeeEn": "Zhanjiang Municipal Museum exhibits Han and Tang bronze drums from the Leizhou Peninsula, traditional Leizhou guardian stone dogs, and archival maps and seals from the Kouang-Tcheou-Wan leased territory era (1899-1945).",
    "vietnamConnectionVi": "Từ năm 1899 đến 1945, Trạm Giang (Quảng Châu Loan) trực thuộc Phủ Toàn quyền Đông Dương đóng tại Hà Nội, sử dụng chung đồng bạc Đông Dương (Piastre) và có tuyến tàu thủy định kỳ nối Hải Phòng - Hải Khẩu - Quảng Châu Loan. Ngoài ra, cảng Từ Văn thời Hán ở bán đảo Lôi Châu cũng là trạm xuất phát của sứ bộ Hán qua vùng biển Giao Chỉ cổ đại."
  },
  {
    "id": "city-52-baise",
    "nameZh": "百色",
    "pinyin": "Bǎisè",
    "hanViet": "Bách Sắc",
    "nameVi": "Bách Sắc",
    "nameEn": "Baise",
    "provinceId": "guangxi",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "百色站",
        "stationNameEn": "Baise Station",
        "keyLines": [
          "Nanning-Kunming HSR",
          "Nanning-Kunming Railway"
        ],
        "travelMinFromHub": 85
      }
    ],
    "historicalRoleVi": "Tọa lạc tại thung lũng sông Hữu Giang phía tây Quảng Tây, Bách Sắc là trung tâm cư trú lâu đời của người Tráng và sở hữu di chỉ đồ đá cũ Bách Sắc niên đại khoảng 800.000 năm với hàng loạt rìu tay bằng đá cuội gây tiếng vang trong giới khảo cổ học quốc tế. Từ thời Thanh Ung Chính năm 1730, triều đình đặt sảnh Bách Sắc làm đầu mối thương vận đường thủy kết nối Vân Nam, Quý Châu với Nam Ninh và Quảng Châu qua sông Hữu Giang. Trong lịch sử hiện đại, ngày 11 tháng 12 năm 1929, Đặng Tiểu Bình và Trương Vân Dật phát động Khởi nghĩa Bách Sắc tại đây, thành lập Quân đoàn 7 Hồng quân và khu căn cứ cách mạng Hữu Giang. Ngày nay, Bách Sắc là nút giao địa chất karst nổi tiếng với quần thể hố sụt thiên khanh Lạc Nghiệp và hành lang biên giới tiếp giáp Cao Bằng của Việt Nam.",
    "historicalRoleEn": "Situated in the Youjiang River valley of western Guangxi, Baise is an ancestral homeland of the Zhuang people and hosts the Bose Basin Paleolithic sites dated to roughly 800,000 years ago, whose cobble handaxes reshaped research on early East Asian hominins. In 1730 under the Yongzheng reign, the Qing court established Baise Subprefecture as a riverine transshipment center connecting Yunnan and Guizhou with Nanning and Guangzhou. In modern history, Deng Xiaoping and Zhang Yunyi launched the Baise Uprising on December 11, 1929, creating the Seventh Red Army and the Youjiang revolutionary base. Today, Baise combines major karst landscapes such as the Leye Dashiwei Tiankeng sinkholes with cross-border trade corridors adjoining northern Vietnam.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Khu tưởng niệm Khởi nghĩa Bách Sắc (Baise Uprising Memorial Park) trên đồi Nghênh Long và di tích Bộ chỉ huy Quân đoàn 7 Hồng quân đặt trong Hội quán Việt Đông cổ xây năm 1720.",
      "Chiều Ngày 1: Dạo Phố cổ Giải Phóng (Jiefang Street) ngắm nhà kỵ lâu ven sông Hữu Giang, thăm Bảo tàng Dân tộc Hữu Giang để xem rìu tay đá cũ Bách Sắc 800.000 năm tuổi và trống đồng người Tráng.",
      "Sáng Ngày 2: Di chuyển tới huyện Tĩnh Tây (Jingxi) thuộc Bách Sắc tham quan Hẻm núi lớn Thông Linh (Tongling Grand Canyon) với thác nước đơn tầng cao 188,6 mét đổ xuống rừng dương xỉ cổ đại.",
      "Chiều Ngày 2: Ghé cổ trấn Cựu Châu (Jiuzhou Ancient Town), thủ phủ nghề khâu tú cầu truyền thống của người Tráng nằm giữa đồng lúa núi đá vôi, trước khi quay lại ga Bách Sắc."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit the Baise Uprising Memorial Hall on Yinglong Hill and the former Seventh Red Army Headquarters housed inside the 1720 Guangdong Guild Hall.",
      "Day 1 Afternoon: Walk along Jiefang Old Street's arcaded shophouses beside the Youjiang River, then tour the Youjiang Ethnic Museum to see 800,000-year-old Bose Paleolithic handaxes and Zhuang bronze drums.",
      "Day 2 Morning: Travel to Jingxi within Baise prefecture to hike Tongling Grand Canyon, featuring a 188.6-meter single-drop waterfall plunging into a karst gorge filled with prehistoric fern species.",
      "Day 2 Afternoon: Visit Jiuzhou Ancient Town, the traditional center of Zhuang embroidered silk-ball craftsmanship framed by limestone peaks, before returning to Baise Station."
    ],
    "signatureDishes": [
      {
        "zh": "百色猪血肠",
        "pinyin": "Bǎisè Zhūxuècháng",
        "vi": "Dồi tiết gạo nếp nướng than thơm đặc sản Bách Sắc",
        "en": "Baise charcoal-grilled glutinous rice and pork blood sausage"
      },
      {
        "zh": "百色卷筒粉",
        "pinyin": "Bǎisè Juǎntǒngfěn",
        "vi": "Bánh cuốn tráng nóng nhân thịt băm mộc nhĩ chan nước sốt cà chua",
        "en": "Baise steamed rice rolls with minced pork, wood ear mushroom, and tomato sauce"
      },
      {
        "zh": "靖西大香糯五色糯米饭",
        "pinyin": "Jìngxī Wǔsè Nuòmǐfàn",
        "vi": "Xôi ngũ sắc nấu từ nếp hương Tĩnh Tây nhuộm lá rừng tự nhiên",
        "en": "Jingxi five-color fragrant glutinous rice dyed with wild plant leaves"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Dân tộc Hữu Giang (Youjiang Ethnic Museum) lưu giữ bộ rìu tay thời đại đồ đá cũ Bách Sắc niên đại 803.000 năm, trống đồng Lãnh Thủy Xung cỡ lớn thời Hán và trang phục thổ cẩm người Tráng.",
    "museumMustSeeEn": "Youjiang Ethnic Museum preserves 803,000-year-old Bose Basin Paleolithic handaxes, monumental Han dynasty Lengshuichong-type bronze drums, and handwoven Zhuang brocade garments.",
    "vietnamConnectionVi": "Huyện Tĩnh Tây và Na Pha thuộc Bách Sắc giáp trực tiếp tỉnh Cao Bằng của Việt Nam qua cửa khẩu Long Bang - Trà Lĩnh và Bình Mạnh - Sóc Giang. Từ tháng 9 năm 1942 đến đầu năm 1943, Chủ tịch Hồ Chí Minh từng bị chính quyền Quốc dân Đảng giải qua các nhà lao tại Tĩnh Tây, Thiên Bảo (Đức Bảo) và Điền Đông thuộc Bách Sắc; nhiều bài thơ trong tập Nhật ký trong tù đã ra đời trên cung đường này."
  },
  {
    "id": "city-53-chongzuo",
    "nameZh": "崇左",
    "pinyin": "Chóngzuǒ",
    "hanViet": "Sùng Tả",
    "nameVi": "Sùng Tả",
    "nameEn": "Chongzuo",
    "provinceId": "guangxi",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "崇左南站",
        "stationNameEn": "Chongzuo South Station",
        "keyLines": [
          "Nanning-Pingxiang HSR"
        ],
        "travelMinFromHub": 52
      }
    ],
    "historicalRoleVi": "Sùng Tả nằm dọc lưu vực sông Tả Giang ở tây nam Quảng Tây, là vùng lõi của nền văn minh Lạc Việt - Tráng cổ đại với quần thể Tranh đá Hoa Sơn Tả Giang (Zuojiang Huashan Rock Art) niên đại từ thế kỷ 5 TCN đến thế kỷ 2 SCN, được UNESCO công nhận Di sản Thế giới năm 2016. Hơn 1.900 hình vẽ người dáng ếch và trống đồng bằng bột thổ chu đỏ trên vách đá vôi dựng đứng ven sông Minh Giang phản ánh tín ngưỡng cầu mùa và nghi lễ cộng đồng của cư dân bản địa thời Chiến Quốc - Tần Hán. Từ thời Minh đến Thanh, chế độ thổ ty Thái Bình phủ tại Sùng Tả trấn giữ tuyến biên phòng tây nam và tháp nghiêng Quy Long (tức Tả Giang Tà Tháp) xây năm 1621 trên đảo đá giữa sông trở thành biểu tượng kỹ thuật xây dựng cổ. Ngày nay, Sùng Tả là thủ phủ mía đường của Trung Quốc và điểm trung chuyển đường sắt cao tốc Nam Ninh - Bằng Tường.",
    "historicalRoleEn": "Stretching along the Zuojiang River basin in southwestern Guangxi, Chongzuo forms the heartland of ancient Luoyue and Zhuang civilization, anchored by the Zuojiang Huashan Rock Art Cultural Landscape dated between the fifth century BCE and the second century CE and inscribed by UNESCO in 2016. Over 1,900 red hematite ochre motifs depicting frog-posture human figures and bronze drums on sheer limestone cliffs record seasonal fertility rites and communal ceremonies. During the Ming and Qing periods, Taiping Prefecture and hereditary native chieftains guarded the southwestern frontier, leaving behind the 1621 Leaning Tower of Zuojiang built on a mid-river rock islet. Today, Chongzuo is China's leading sugarcane base and a key high-speed rail node on the Nanning-Pingxiang corridor.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Từ ga Sùng Tả Nam đi huyện Ninh Minh lên thuyền xuôi sông Minh Giang tham quan Di sản Thế giới Tranh đá Hoa Sơn Tả Giang (Zuojiang Huashan Rock Art), quan sát các cụm hình vẽ thổ chu đỏ cao hàng chục mét trên vách đá.",
      "Chiều Ngày 1: Trở về trung tâm thành phố Sùng Tả tham quan Tháp nghiêng Tả Giang (Quy Long Tháp) xây năm 1621 có độ nghiêng chủ đích 4 độ 24 phút chống dòng xiết và Bảo tàng Văn hóa Người Tráng Sùng Tả.",
      "Sáng Ngày 2: Di chuyển lên huyện Đại Tân tham quan Khu du lịch thác Đức Thiên (Detian Transnational Waterfall) nằm ngay đường biên giới Trung-Việt, đi bè tre trên sông Quy Xuân ngắm toàn cảnh thác hai nước.",
      "Chiều Ngày 2: Dạo vùng đồng quê karst Minh Sĩ Điền Viên (Mingshi Pastoral) bằng xe đạp hoặc bè tre, thưởng thức ẩm thực người Tráng trước khi về ga Sùng Tả Nam."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Transfer from Chongzuo South Station to Ningming county for a Mingjiang River boat cruise to the UNESCO-listed Zuojiang Huashan Rock Art cliffs, observing the massive red ochre figures painted high above the water.",
      "Day 1 Afternoon: Return to Chongzuo city to see the 1621 Zuojiang Leaning Tower built at an intentional tilt on a river rock islet, followed by the Chongzuo Zhuang Museum.",
      "Day 2 Morning: Head to Daxin county to visit Detian Transnational Waterfall along the China-Vietnam border, taking a bamboo raft on the Guichun River for close views of the cascades.",
      "Day 2 Afternoon: Cycle or raft through the karst limestone valley of Mingshi Pastoral Countryside and dine on Zhuang specialties before returning to Chongzuo South Station."
    ],
    "signatureDishes": [
      {
        "zh": "崇左烤乳猪",
        "pinyin": "Chóngzuǒ Kǎo Rǔzhū",
        "vi": "Lợn sữa quay da giòn ướp mật mía và lá mắc mật Sùng Tả",
        "en": "Chongzuo crispy roast suckling pig glazed with cane honey and local herbs"
      },
      {
        "zh": "天等指天椒炒牛肉",
        "pinyin": "Tiānděng Zhǐtiānjiāo Chǎo Niúròu",
        "vi": "Thịt bò xào ớt chỉ thiên Thiên Đẳng cay nồng đặc trưng",
        "en": "Stir-fried beef with pungent Tiandeng sky-pointing chili peppers"
      },
      {
        "zh": "龙州鸡肉粉",
        "pinyin": "Lóngzhōu Jīròufěn",
        "vi": "Phở gà Long Châu nước dùng hầm xương ngọt thanh kèm măng chua",
        "en": "Longzhou chicken rice noodle soup with pickled bamboo shoots"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Người Tráng Sùng Tả (Chongzuo Zhuang Museum) trưng bày mô hình phục dựng vách tranh đá Hoa Sơn tỷ lệ lớn, trống đồng văn hóa Lạc Việt cùng bộ nhạc cụ đàn thiên cầm (Thiên Cầm) truyền thống của người Tráng.",
    "museumMustSeeEn": "Chongzuo Zhuang Museum showcases full-scale replicas of the Huashan rock art panels, ancient Luoyue bronze drums, and traditional Zhuang Tianqin three-stringed lutes.",
    "vietnamConnectionVi": "Sùng Tả có hơn 533 km đường biên giới chung với Cao Bằng và Lạng Sơn của Việt Nam, chia sẻ trực tiếp thác Bản Giốc - Đức Thiên trên dòng sông Quây Sơn (Quy Xuân). Đặc biệt, huyện Long Châu thuộc Sùng Tả từng đặt Lãnh sự quán Pháp từ năm 1889 và là địa bàn hoạt động cách mạng quan trọng của Chủ tịch Hồ Chí Minh cùng các chiến sĩ Việt Minh trong giai đoạn 1940-1944."
  },
  {
    "id": "city-54-pingxiang",
    "nameZh": "凭祥",
    "pinyin": "Píngxiáng",
    "hanViet": "Bằng Tường",
    "nameVi": "Bằng Tường",
    "nameEn": "Pingxiang",
    "provinceId": "guangxi",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "凭祥东站",
        "stationNameEn": "Pingxiang East Station",
        "keyLines": [
          "Nanning-Pingxiang HSR"
        ],
        "travelMinFromHub": 75
      },
      {
        "stationZh": "凭祥站",
        "stationNameEn": "Pingxiang Station",
        "keyLines": [
          "Hunan-Guangxi Railway",
          "Hanoi-Nanning International Railway"
        ],
        "travelMinFromHub": 240
      }
    ],
    "historicalRoleVi": "Bằng Tường là thành phố cửa khẩu cấp huyện trực thuộc Sùng Tả, giữ vị trí yết hầu quân sự và thông thương đường bộ quan trọng bậc nhất phía nam Trung Quốc từ thời Hán khi cửa ải Ung Kê Quan được lập nên. Trải qua các tên gọi Đại Nam Quan thời Minh và Trấn Nam Quan thời Thanh, đến năm 1965 công trình cửa ải lịch sử này chính thức mang tên Hữu Nghị Quan (Youyiguan), đứng đầu trong Cửu đại danh quan của Trung Quốc. Tháng 3 năm 1885, trận Trấn Nam Quan giữa quân Thanh do Phùng Tử Tài chỉ huy và quân đội Pháp diễn ra ngay tại thung lũng cửa ải này; đến năm 1907, Tôn Trung Sơn trực tiếp phát động Khởi nghĩa Trấn Nam Quan tại pháo đài trên đỉnh núi. Với việc tuyến cao tốc đường sắt Nam Ninh - Bằng Tường thông xe toàn tuyến đến ga Bằng Tường Đông vào tháng 12 năm 2025, nơi đây trở thành trung tâm xuất nhập khẩu trái cây và gỗ hồng mộc lớn hàng đầu Trung Quốc - ASEAN.",
    "historicalRoleEn": "Pingxiang is a county-level border city administered by Chongzuo that has guarded China's primary overland southern pass since the Han dynasty established Yongji Pass. Known successively as Danan Pass in the Ming dynasty and Zhennan Pass in the Qing dynasty, the monumental fortress gate was renamed Youyiguan (Friendship Pass) in 1965 and ranks among China's Nine Famous Passes. In March 1885, Qing forces under Feng Zicai fought French troops at the Battle of Zhennan Pass, and in 1907 Sun Yat-sen personally led the Zhennan Pass Uprising from its hilltop batteries. Following the full opening of the Nanning-Pingxiang High-Speed Railway to Pingxiang East Station in December 2025, the city serves as a premier China-ASEAN gateway for fresh tropical fruit and rosewood trade.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Khu danh thắng Hữu Nghị Quan (Youyiguan), đi qua vòm thành cổ có bức hoành phi do Phó Thủ tướng Trần Nghị đề tự, leo lên pháo đài Tả Bật Sơn và Hữu Phụ Sơn xây thời Thanh năm 1887 để nhìn sang cửa khẩu Hữu Nghị của Việt Nam.",
      "Chiều Ngày 1: Thăm tòa nhà Công sở Pháp cổ (Lầu Pháp) xây năm 1894 ngay cạnh Hữu Nghị Quan và cột mốc quốc giới số 1116, sau đó ghé chợ cửa khẩu Pò Chài (Puzhai) quan sát hoạt động giao thương trái cây biên mậu.",
      "Sáng Ngày 2: Khám phá Pháo đài Đại Liên Thành (Daliancheng) do Đề đốc Tô Nguyên Xuân xây dựng năm 1886 với hệ thống tường đá dài hơn 2 km trên đỉnh núi và hang đá Bạch Ngọc Động.",
      "Chiều Ngày 2: Dạo Thành phố Văn hóa Gỗ Hồng Mộc Bằng Tường (Pingxiang Rosewood Cultural City) tìm hiểu nghệ thuật điêu khắc gỗ quý Đông Nam Á trước khi đón tàu cao tốc tại ga Bằng Tường Đông về Nam Ninh."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour Youyiguan (Friendship Pass), walk through the historic arched fortress gate inscribed by Chen Yi, and climb the 1887 Qing artillery forts on Zuobi and Youfu Hills overlooking the border into Vietnam.",
      "Day 1 Afternoon: Visit the 1894 French-style customs building beside the pass and Border Marker 1116, then head to the Puzhai border trade zone to see bustling cross-border fruit logistics.",
      "Day 2 Morning: Explore Daliancheng Fortress built by General Su Yuanchun in 1886, walking its two-kilometer stone ramparts and the White Jade Cave command chamber.",
      "Day 2 Afternoon: Browse Pingxiang Rosewood Cultural City to observe fine Southeast Asian hardwood carving workshops before boarding a high-speed train at Pingxiang East Station."
    ],
    "signatureDishes": [
      {
        "zh": "凭祥越南春卷",
        "pinyin": "Píngxiáng Yuènán Chūnjuǎn",
        "vi": "Nem rán biên giới Bằng Tường ăn kèm rau thơm và nước chấm chua ngọt",
        "en": "Pingxiang borderland crispy spring rolls with fresh herbs and sweet-sour dip"
      },
      {
        "zh": "凭祥屈头蛋",
        "pinyin": "Píngxiáng Qūtóudàn",
        "vi": "Trứng vịt lộn Bằng Tường ăn cùng gừng sợi, rau răm và tiêu muối",
        "en": "Pingxiang fertilized duck egg served with shredded ginger and aromatic herbs"
      },
      {
        "zh": "广西柠檬鸭",
        "pinyin": "Guǎngxī Níngméngyā",
        "vi": "Vịt om chanh muối và măng chua kiểu biên giới Quảng Tây",
        "en": "Guangxi braised duck with pickled lemon, sour bamboo shoots, and ginger"
      }
    ],
    "museumMustSeeVi": "Nhà trưng bày Lịch sử Hữu Nghị Quan đặt ngay tầng trên lầu thành Hữu Nghị Quan trưng bày khẩu đại bác Krupp của Đức từ trận Trấn Nam Quan năm 1885, bản đồ biên giới cổ và tư liệu đường sắt liên vận Việt-Trung.",
    "museumMustSeeEn": "The Friendship Pass History Exhibition Hall inside the upper gatehouse displays nineteenth-century German Krupp cannons from the 1885 battle, historic frontier maps, and archives of the China-Vietnam railway.",
    "vietnamConnectionVi": "Bằng Tường nối liền trực tiếp với huyện Cao Lộc và thị trấn Đồng Đăng (tỉnh Lạng Sơn, Việt Nam) qua cặp cửa khẩu quốc tế Hữu Nghị - Hữu Nghị Quan và tuyến đường sắt liên vận Hà Nội (Gia Lâm) - Đồng Đăng - Bằng Tường - Nam Ninh. Suốt nhiều thế kỷ, đây là trạm ải bắt buộc trên con đường sứ bộ Đại Việt sang Bắc Kinh và hiện là hành lang đường bộ bận rộn nhất cho sầu riêng, thanh long, mít và linh kiện điện tử giữa Việt Nam và Trung Quốc."
  },
  {
    "id": "city-55-dongxing",
    "nameZh": "东兴",
    "pinyin": "Dōngxīng",
    "hanViet": "Đông Hưng",
    "nameVi": "Đông Hưng",
    "nameEn": "Dongxing",
    "provinceId": "guangxi",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "东兴市站",
        "stationNameEn": "Dongxing City Station",
        "keyLines": [
          "Fangchenggang-Dongxing Railway"
        ],
        "travelMinFromHub": 73
      }
    ],
    "historicalRoleVi": "Đông Hưng là thành phố cửa khẩu cấp huyện trực thuộc Phòng Thành Cảng, nằm ở điểm cực tây nam đường bờ biển đất liền Trung Quốc, nơi dòng sông Bắc Luân (Ka Long) đổ ra vịnh Bắc Bộ. Từ cuối thế kỷ 19, đặc biệt sau Hiệp ước Thiên Tân 1885, Đông Hưng trở thành thị trấn biên mậu trọng yếu và là điểm đặt Cột mốc số 1 của tuyến biên giới đất liền Trung-Việt (trước khi phân giới cắm mốc mới đánh số 1369). Vùng biển Vạn Vĩ, Vu Đầu và Sơn Tâm thuộc trấn Giang Bình của Đông Hưng còn là nơi sinh sống tập trung của dân tộc Kinh (Jingzu) — cộng đồng di cư từ vùng Đồ Sơn (Hải Phòng) từ đầu thế kỷ 16, vẫn bảo tồn nguyên vẹn tiếng Việt cổ, đàn bầu (Độc Huyền Cầm) và Lễ hội Hát Hà (Ha Festival). Tháng 12 năm 2023, tuyến đường sắt Phòng Thành Cảng - Đông Hưng thông xe đến ga Đông Hưng Thị, rút ngắn hành trình từ Nam Ninh xuống còn 73 phút.",
    "historicalRoleEn": "Dongxing is a county-level border city under Fangchenggang positioned at the southwestern terminus of China's mainland coastline, where the Beilun River enters the Gulf of Tonkin. Since the late nineteenth century, Dongxing has functioned as a major coastal border port and the starting point of the China-Vietnam land boundary. Its Jiangping town encompasses the Three Jing Islands of Wanwei, Wutou, and Shanxin, home to China's Jing ethnic minority, descendants of sixteenth-century migrants from Do Son in northern Vietnam who preserve archaic Vietnamese dialect, the single-stringed monochord, and the annual Ha Festival. In December 2023, the Fangchenggang-Dongxing Railway opened Dongxing City Station, cutting travel from Nanning to seventy-three minutes.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Cửa khẩu Quốc tế Đông Hưng, Cột mốc biên giới 1369(2) bên cầu Bắc Luân I, đình Hồ Chí Minh cũ và bia kỷ niệm cầu hữu nghị Trung-Việt.",
      "Chiều Ngày 1: Dạo Phố cổ Kiều Phê Quán (Qiaopi Museum) tìm hiểu lịch sử thư tín kiều hối hải ngoại của Hoa kiều qua Đông Hưng, sau đó đi Phố phong tình Vạn Chúng mua sắm đặc sản biên mậu.",
      "Sáng Ngày 2: Di chuyển ra đảo Vạn Vĩ (Wanwei Golden Beach) thuộc trấn Giang Bình thăm Bảo tàng Dân tộc Kinh, đình Hát Hà (Ha Ting) và nghe nghệ nhân biểu diễn Độc Huyền Cầm (đàn bầu).",
      "Chiều Ngày 2: Ghé công viên Làng chài Trúc Sơn (Zhushan) thăm Cột mốc số 1 thời Đại Thanh (1890), điểm khởi đầu đường biên giới biển-đất liền Trung-Việt và thưởng thức hải sản vịnh Bắc Bộ trước khi ra ga Đông Hưng Thị."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Visit the Dongxing International Border Port, Border Marker 1369(2) beside Beilun River Bridge I, and the historic friendship monument overlooking Mong Cai.",
      "Day 1 Afternoon: Tour the Dongxing Qiaopi Museum documenting overseas Chinese remittance letters routed through the port, followed by a walk through Wanzhong International Trade Market.",
      "Day 2 Morning: Head to Wanwei Golden Beach in Jiangping to visit the Jing Ethnic Museum and the Ha Ting communal pavilion, attending a traditional single-stringed monochord performance.",
      "Day 2 Afternoon: Explore Zhushan Village to view the 1890 Qing Dynasty Boundary Marker No. 1 and the coastline terminus park before dining on Gulf of Tonkin seafood and departing from Dongxing City Station."
    ],
    "signatureDishes": [
      {
        "zh": "京族风吹饼",
        "pinyin": "Jīngzú Fēngchuībǐng",
        "vi": "Bánh đa mè nướng mỏng giòn dân tộc Kinh (Phong Xuy Bính)",
        "en": "Jing ethnic paper-thin crispy toasted sesame rice cracker"
      },
      {
        "zh": "东兴屈头蛋",
        "pinyin": "Dōngxīng Qūtóudàn",
        "vi": "Trứng vịt lộn Đông Hưng ăn kèm rau thơm và nước chấm tỏi ớt",
        "en": "Dongxing fertilized duck egg with pickled ginger and chili lime dip"
      },
      {
        "zh": "万尾白灼沙虫",
        "pinyin": "Wànwěi Báizhuó Shāchóng",
        "vi": "Sá sùng biển Vạn Vĩ chần giòn chấm mù tạt xì dầu",
        "en": "Wanwei blanched fresh sea sandworms with soy and mustard dip"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Dân tộc Kinh Trung Quốc (China Jing Ethnic Museum) tại đảo Vạn Vĩ trưng bày đàn Độc Huyền Cầm cổ, kinh sách chữ Nôm cổ của người Kinh Tam Đảo, ngư cụ cà kheo đi biển và phục dựng nghi lễ Hát Hà.",
    "museumMustSeeEn": "The China Jing Ethnic Museum on Wanwei Island displays historic monochord instruments, ancient Nom-script ritual manuscripts of the Jing community, coastal stilt-fishing gear, and Ha Festival artifacts.",
    "vietnamConnectionVi": "Đông Hưng chỉ cách thành phố Móng Cái (tỉnh Quảng Ninh, Việt Nam) đúng một cây cầu Bắc Luân bắc qua sông Ka Long, tạo thành cặp cửa khẩu có lượng khách xuất nhập cảnh bằng giấy thông hành đông nhất tuyến biên giới Việt-Trung. Cộng đồng người Kinh tại Tam Đảo (Vạn Vĩ, Vu Đầu, Sơn Tâm) duy trì mối liên hệ huyết thống, văn hóa đình làng, chữ Nôm và nghệ thuật đàn bầu trực tiếp với vùng duyên hải Bắc Bộ Việt Nam."
  },
  {
    "id": "city-56-hekou",
    "nameZh": "河口",
    "pinyin": "Hékǒu",
    "hanViet": "Hà Khẩu",
    "nameVi": "Hà Khẩu",
    "nameEn": "Hekou",
    "provinceId": "yunnan",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "河口北站",
        "stationNameEn": "Hekou North Station",
        "keyLines": [
          "Kunming-Yuxi-Hekou Railway"
        ],
        "travelMinFromHub": 190
      }
    ],
    "historicalRoleVi": "Nằm tại ngã ba nơi sông Nậm Thi (Nam Khê) đổ vào sông Hồng thuộc châu tự trị Hồng Hà, tỉnh Vân Nam, Hà Khẩu được nhà Thanh mở làm thương cảng đối ngoại năm 1897 theo Hiệp ước Pháp-Thanh. Bước ngoặt lịch sử diễn ra năm 1910 khi tuyến đường sắt khổ mét Điền-Việt (Hải Phòng - Hà Nội - Lào Cai - Hà Khẩu - Côn Minh) hoàn thành, biến thị trấn nhiệt đới này thành cửa ngõ xuất khẩu thiếc Cá Cựu và nhập khẩu hàng công nghiệp phương Tây vào toàn bộ vùng tây nam Trung Quốc. Năm 1908, đồng minh hội của Tôn Trung Sơn đã phát động Khởi nghĩa Hà Khẩu tại đây chống lại triều đình Mãn Thanh. Ngày nay, tuyến tàu động lực Phục Hưng chạy trên đường sắt khổ tiêu chuẩn Côn-Ngọc-Hà kết nối Côn Minh với ga Hà Khẩu Bắc chỉ trong hơn 3 giờ, song hành cùng di sản đường sắt khổ mét trăm năm tuổi.",
    "historicalRoleEn": "Positioned at the confluence of the Nanxi and Red Rivers in Yunnan's Honghe Prefecture, Hekou was opened as a treaty port in 1897 under Sino-French commercial agreements. A decisive transformation arrived in 1910 with the completion of the meter-gauge Yunnan-Vietnam Railway linking Haiphong, Hanoi, Lao Cai, Hekou, and Kunming, turning this tropical border town into southwestern China's primary outlet for Gejiu tin and imported industrial goods. In 1908, revolutionaries aligned with Sun Yat-sen launched the Hekou Uprising here against Qing rule. Today, standard-gauge Fuxing EMU trains on the Kunming-Yuxi-Hekou line reach Hekou North Station in just over three hours alongside the century-old meter-gauge rail heritage.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Cầu đường sắt Trung-Việt khổ mét bắc qua sông Nậm Thi xây năm 1901, nhà ga Hà Khẩu cũ và di tích Hải quan Hà Khẩu cùng tòa Bưu điện Pháp cổ màu vàng nằm sát bờ sông.",
      "Chiều Ngày 1: Thăm Nhà tưởng niệm Khởi nghĩa Hà Khẩu 1908 và Bảo tàng huyện tự trị Dao Hà Khẩu (trụ sở Đốc biện Đối Tấn cũ), sau đó dạo phố đi bộ ven sông ngắm ánh đèn thành phố Lào Cai bên kia bờ.",
      "Sáng Ngày 2: Leo Công viên Rừng Cửa khẩu Hà Khẩu (Tam Tháp Quan Cảnh Đài) nhìn toàn cảnh hai dòng sông Hồng đục đỏ và sông Nam Khê xanh trong hợp lưu, thăm di tích Pháo đài cổ thời Quang Tự trên đồi Pháo Đài.",
      "Chiều Ngày 2: Dạo Chợ biên mậu Ánh Dương (Yangguang Border Trade Market), thưởng thức cà phê phin và bánh cuốn nóng Hà Khẩu trước khi đón tàu tại ga Hà Khẩu Bắc về Côn Minh hoặc Kiến Thủy."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Walk to the 1901 meter-gauge China-Vietnam Railway Bridge over the Nanxi River, inspect the century-old Hekou Railway Station, and tour the yellow French-era Customs House and Post Office.",
      "Day 1 Afternoon: Visit the 1908 Hekou Uprising Memorial Hall and the Hekou Yao Autonomous County Museum, then stroll the Binhe riverside promenade facing Lao Cai across the water.",
      "Day 2 Morning: Climb to the Three-Pagoda Viewing Deck in Hekou Port Forest Park to see the red waters of the Red River meet the clear Nanxi River, followed by the Qing-era Guangxu hilltop artillery fort.",
      "Day 2 Afternoon: Browse the Yangguang Border Trade Market and enjoy drip coffee and steamed rice rolls before boarding a train at Hekou North Station toward Kunming or Jianshui."
    ],
    "signatureDishes": [
      {
        "zh": "河口越南小卷粉",
        "pinyin": "Hékǒu Yuènán Xiǎojuǎnfěn",
        "vi": "Bánh cuốn nhỏ Hà Khẩu nhân thịt mộc nhĩ chấm nước mắm tỏi ớt",
        "en": "Hekou thin steamed rice rolls stuffed with pork and wood ear mushroom"
      },
      {
        "zh": "河口烤罗非鱼",
        "pinyin": "Hékǒu Kǎo Luófēiyú",
        "vi": "Cá rô phi sông Hồng nướng sả ớt kiểu dân tộc Dao - biên giới",
        "en": "Hekou lemongrass and chili charcoal-grilled Red River tilapia"
      },
      {
        "zh": "滴漏咖啡配法棍",
        "pinyin": "Dīlòu Kāfēi Pèi Fǎgùn",
        "vi": "Cà phê phin sữa đặc ăn kèm bánh mì giòn nhân thịt nguội Hà Khẩu",
        "en": "Borderland condensed-milk drip coffee paired with crispy pork baguette"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Huyện tự trị Dao Hà Khẩu (đặt tại Trụ sở Đối Tấn Đốc Biện Công Thự thời Thanh) lưu giữ các cột mốc biên giới Pháp-Thanh khắc chữ Hán-Pháp, bản thiết kế cầu sắt Điền-Việt năm 1901 và trang phục thêu truyền thống người Dao Đỏ.",
    "museumMustSeeEn": "The Hekou Yao Autonomous County Museum, housed in the Qing-era Border Affairs Office, preserves bilingual Chinese-French boundary stones, 1901 Yunnan-Vietnam railway blueprints, and Red Yao embroidered costumes.",
    "vietnamConnectionVi": "Hà Khẩu đối diện trực tiếp với thành phố Lào Cai (Việt Nam) qua cầu Hồ Kiều và cầu đường sắt khổ mét lịch sử, tạo thành cấu trúc một dòng sông hai quốc gia. Tuyến đường sắt Hải Phòng - Côn Minh năm 1910 đã gắn kết chặt chẽ kinh tế Bắc Bộ Việt Nam với Vân Nam suốt hơn một thế kỷ; hiện nay khách du lịch Việt Nam có thể làm sổ thông hành sang Hà Khẩu trong ngày hoặc nối tuyến tàu hỏa lên Mông Tự, Kiến Thủy và Côn Minh."
  },
  {
    "id": "city-57-harbin",
    "nameZh": "哈尔滨",
    "pinyin": "Hā'ěrbīn",
    "hanViet": "Cáp Nhĩ Tân",
    "nameVi": "Cáp Nhĩ Tân",
    "nameEn": "Harbin",
    "provinceId": "heilongjiang",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "哈尔滨西站",
        "stationNameEn": "Harbin West Station",
        "keyLines": [
          "Harbin-Dalian HSR",
          "Harbin-Qiqihar HSR",
          "Harbin-Mudanjiang HSR"
        ],
        "travelMinFromHub": 275
      },
      {
        "stationZh": "哈尔滨站",
        "stationNameEn": "Harbin Station",
        "keyLines": [
          "Harbin-Dalian HSR",
          "Beijing-Harbin Railway"
        ],
        "travelMinFromHub": 290
      }
    ],
    "historicalRoleVi": "Cáp Nhĩ Tân, tỉnh lỵ Hắc Long Giang bên bờ sông Tùng Hoa, có nguồn gốc từ Thượng Kinh Hội Ninh Phủ — kinh đô đầu tiên của triều đại nhà Kim do người Nữ Chân lập năm 1115 tại khu A Thành ngày nay. Diện mạo đô thị hiện đại của thành phố khởi sinh năm 1898 khi Đế quốc Nga chọn làng chài nhỏ này làm trung tâm kỹ thuật và trụ sở của tuyến Đường sắt Đông Thanh (Chinese Eastern Railway) xuyên Mãn Châu. Trong ba thập kỷ đầu thế kỷ 20, hàng chục nghìn kỹ sư, thương nhân Nga, Ba Lan, Do Thái cùng hơn 20 lãnh sự quán nước ngoài quy tụ về đây, kiến tạo nên bộ sưu tập kiến trúc Tân Nghệ thuật (Art Nouveau), Baroque và Phục Hưng Byzantine đồ sộ bậc nhất châu Á. Sau năm 1949, Cáp Nhĩ Tân trở thành cứ điểm công nghiệp nặng, chế tạo tuabin điện và hàng không vũ trụ trọng yếu của Trung Quốc, đồng thời nổi danh toàn cầu với Lễ hội Băng đăng Quốc tế.",
    "historicalRoleEn": "Harbin, the capital of Heilongjiang along the Songhua River, traces its imperial roots to Shangjing Huiningfu, founded in 1115 by the Jurchen Jin dynasty in today's Acheng district. The modern city took shape in 1898 when Imperial Russia chose the riverside settlement as the engineering hub and headquarters of the Chinese Eastern Railway across Manchuria. During the early twentieth century, tens of thousands of Russian, Polish, and Jewish residents alongside over twenty foreign consulates built Asia's largest ensemble of Art Nouveau, Baroque, and Neo-Byzantine architecture. After 1949, Harbin developed into a pillar of heavy machinery, power-turbine manufacturing, and aerospace engineering, while gaining global recognition for its International Ice and Snow Festival.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Dạo Phố đi bộ Trung Ương (Central Street) lát đá hoa cương từ năm 1924 ngắm khách sạn Modern và các tòa nhà Art Nouveau, sau đó thăm Nhà thờ Thánh Sophia (Saint Sophia Cathedral) xây năm 1907 bằng gạch đỏ mái củ hành xanh.",
      "Chiều Ngày 1: Ra Tháp kỷ niệm Chống Lũ bên bờ sông Tùng Hoa, đi bộ trên Cầu sắt Đường sắt Trung Đông xây năm 1901 và sang khu phố cổ Trung Hoa Baroque ở quận Đạo Ngoại (Laodaowai) khám phá kiến trúc giao thoa Hoa-Âu.",
      "Sáng Ngày 2: Tham quan Bảo tàng Chứng tích Tội ác Đơn vị 731 tại quận Bình Phòng để tìm hiểu lịch sử Thế chiến II, hoặc thăm Đảo Mặt Trời (Sun Island) với quần thể điêu khắc tuyết vào mùa đông.",
      "Chiều Ngày 2: Ghé Bảo tàng Tỉnh Hắc Long Giang (trụ sở khách sạn Moscow năm 1906) xem hóa thạch voi ma mút và cổ vật nhà Kim, tối trải nghiệm Thế giới Băng Tuyết Cáp Nhĩ Tân (mùa đông) hoặc thưởng thức ẩm thực Nga cổ điển tại phố Trung Ương."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Walk along cobblestone Central Street laid in 1924 to admire Art Nouveau facades including the Modern Hotel, then visit the red-brick, onion-domed Saint Sophia Cathedral built in 1907.",
      "Day 1 Afternoon: Visit the Flood Control Monument along the Songhua River, cross the 1901 Chinese Eastern Railway Iron Bridge, and explore the Laodaowai district's Chinese Baroque courtyard alleys.",
      "Day 2 Morning: Tour the Exhibition Hall of Evidences of Crime Committed by Unit 731 in Pingfang district for World War II history, or explore Sun Island Park and its snow sculptures in winter.",
      "Day 2 Afternoon: Visit the Heilongjiang Provincial Museum inside the 1906 Moscow Hotel building for Jin dynasty relics and mammoth fossils, concluding with Harbin Ice and Snow World in winter or classic Russian cuisine on Central Street."
    ],
    "signatureDishes": [
      {
        "zh": "锅包肉",
        "pinyin": "Guōbāoròu",
        "vi": "Thịt lợn thăn chiên giòn sốt chua ngọt sáng chế tại Cáp Nhĩ Tân năm 1907",
        "en": "Guobaorou crispy double-fried pork slices in sweet-and-sour amber glaze"
      },
      {
        "zh": "哈尔滨红肠",
        "pinyin": "Hā'ěrbīn Hóngcháng",
        "vi": "Xúc xích đỏ hun khói gỗ quả thụ tỏi thơm kiểu Nga - Cáp Nhĩ Tân",
        "en": "Harbin fruitwood-smoked garlicky Russian-style red sausage"
      },
      {
        "zh": "马迭尔冰棍",
        "pinyin": "Mǎdié'ěr Bīnggùn",
        "vi": "Kem que sữa trứng Modern ra đời năm 1906 trên phố Trung Ương",
        "en": "Modern Hotel original 1906 creamy vanilla-milk popsicle"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Tỉnh Hắc Long Giang (Heilongjiang Provincial Museum) và Bảo tàng Lịch sử Thượng Kinh Nhà Kim trưng bày tượng rồng đồng ngồi thời Kim (Đồng Tọa Long) cao 19,6 cm, bộ xương voi ma mút Tùng Hoa Giang và bản đồ đường sắt Đông Thanh gốc.",
    "museumMustSeeEn": "Heilongjiang Provincial Museum and the Jin Shangjing History Museum house the 19.6 cm Jin dynasty seated bronze dragon, a complete Songhua River woolly mammoth skeleton, and original Chinese Eastern Railway maps.",
    "vietnamConnectionVi": "Đại học Công nghiệp Cáp Nhĩ Tân (HIT) và Đại học Công trình Cáp Nhĩ Tân từ thập niên 1950-1960 đến nay đã đào tạo nhiều thế hệ kỹ sư cơ khí, năng lượng và tự động hóa Việt Nam theo diện học bổng chính phủ Trung Quốc. Ngoài ra, Cáp Nhĩ Tân hiện là điểm đến du lịch mùa đông hàng đầu của du khách Việt Nam săn tuyết và tham dự Lễ hội Băng đăng."
  },
  {
    "id": "city-58-changchun",
    "nameZh": "长春",
    "pinyin": "Chángchūn",
    "hanViet": "Trường Xuân",
    "nameVi": "Trường Xuân",
    "nameEn": "Changchun",
    "provinceId": "jilin",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "长春站",
        "stationNameEn": "Changchun Station",
        "keyLines": [
          "Harbin-Dalian HSR",
          "Changchun-Hunchun Intercity",
          "Beijing-Harbin Railway"
        ],
        "travelMinFromHub": 215
      },
      {
        "stationZh": "长春西站",
        "stationNameEn": "Changchun West Station",
        "keyLines": [
          "Harbin-Dalian HSR",
          "Changchun-Baicheng Railway"
        ],
        "travelMinFromHub": 210
      }
    ],
    "historicalRoleVi": "Trường Xuân, tỉnh lỵ tỉnh Cát Lâm, khởi đầu từ một trạm dịch và đồn điền thương mại được nhà Thanh lập năm 1800 trên thảo nguyên phía đông Mông Cổ. Giai đoạn 1932-1945, Nhật Bản chọn Trường Xuân làm kinh đô của chế độ bù nhìn Mãn Châu Quốc với tên Tân Kinh (Hsinking), quy hoạch đại lộ hướng tâm rộng lớn và xây dựng cụm kiến trúc Bát Đại Bộ theo phong cách Hưng Á pha trộn tân cổ điển. Sau khi Cộng hòa Nhân dân Trung Hoa ra đời, Trường Xuân trở thành hai biểu tượng lớn của công nghiệp và văn hóa hiện đại: nơi xây dựng Nhà máy Ô tô Số 1 (FAW) sản xuất chiếc xe tải Giải Phóng đầu tiên năm 1956 và dòng xe Hồng Kỳ (Hongqi), đồng thời là trụ sở Xưởng phim Trường Xuân (Changchun Film Studio) — cái nôi điện ảnh Trung Quốc mới. Thành phố cũng là trung tâm hàng đầu về chế tạo tàu cao tốc Phục Hưng (CRRC Trường Xuân) và khoa học quang học.",
    "historicalRoleEn": "Changchun, the capital of Jilin province, began in 1800 as a Qing agricultural and trading settlement on the eastern Mongolian steppe. Between 1932 and 1945, Imperial Japan designated the city as Hsinking, capital of the puppet state of Manchukuo, imposing a radial boulevard grid and constructing the Eight Ministries complex in eclectic neo-classical and pseudo-imperial styles. Following the founding of the People's Republic of China, Changchun became a dual symbol of heavy industry and cinema: First Automobile Works (FAW) rolled out China's first Jiefang truck in 1956 and launched the Hongqi sedan, while Changchun Film Studio pioneered modern Chinese filmmaking. The city also leads national production of Fuxing high-speed trainsets at CRRC Changchun and precision optics research.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Bảo tàng Hoàng cung Mãn Châu Quốc (Museum of the Imperial Palace of Manchukuo), đi qua Điện Tập Hiền Lâu, Cần Dân Lâu và Đồng Đức Điện nơi cựu hoàng Phổ Nghi sống suốt 13 năm.",
      "Chiều Ngày 1: Dạo Đại lộ Tân Dân (Xinmin Street) rợp bóng cây ngắm cụm kiến trúc lịch sử Bát Đại Bộ năm 1930, sau đó trải nghiệm tuyến xe điện mặt đất số 54 cổ điển chạy xuyên qua hàng cây xanh.",
      "Sáng Ngày 2: Tham quan Bảo tàng Di tích Xưởng phim Trường Xuân (Changchun Film Studio Museum) tìm hiểu lịch sử điện ảnh Trung Quốc và Bảo tàng Văn hóa Hồng Kỳ (FAW Hongqi) xem các mẫu xe lễ tân lịch sử.",
      "Chiều Ngày 2: Thăm Bảo tàng Tỉnh Cát Lâm và công viên rừng hồ Tịnh Nguyệt Đàm (Jingyuetan), thưởng thức món thịt hầm nồi sắt Đông Bắc trước khi ra ga Trường Xuân."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Museum of the Imperial Palace of Manchukuo, walking through Jixi Building, Qinmin Hall, and Tongde Hall where China's last emperor Puyi resided for thirteen years.",
      "Day 1 Afternoon: Stroll down tree-lined Xinmin Avenue to inspect the 1930s Eight Ministries architectural ensemble, then ride the vintage Route 54 streetcar along its leafy track corridor.",
      "Day 2 Morning: Visit the Changchun Film Studio Museum covering modern Chinese cinema history and the FAW Hongqi Culture Exhibition Hall displaying historic state limousines.",
      "Day 2 Afternoon: Explore the Jilin Provincial Museum and Jingyuetan National Forest Park before enjoying a Northeastern iron-pot stew dinner ahead of departure from Changchun Station."
    ],
    "signatureDishes": [
      {
        "zh": "雪衣豆沙",
        "pinyin": "Xuěyī Dòushā",
        "vi": "Bánh nhân đậu đỏ bọc lòng trắng trứng đánh bông chiên phồng Cát Lâm",
        "en": "Snow-coat fried whipped egg-white puffs filled with sweet red bean paste"
      },
      {
        "zh": "长春酱骨头",
        "pinyin": "Chángchūn Jiànggǔtou",
        "vi": "Xương ống lợn hầm tương đậu thảo mộc đậm đà kiểu Trường Xuân",
        "en": "Changchun slow-braised soy-marinated pork marrow bones"
      },
      {
        "zh": "东北铁锅炖大鹅",
        "pinyin": "Dōngběi Tiěguō Dùn Dà'é",
        "vi": "Ngỗng hầm nồi gang lớn cùng miến khoai tây và bánh ngô viền nồi",
        "en": "Northeastern iron-pot stewed goose with glass noodles and cornbread"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Hoàng cung Mãn Châu Quốc (Museum of the Imperial Palace of Manchukuo) và Bảo tàng Tỉnh Cát Lâm lưu giữ ngai vàng, xe hơi Packard của Phổ Nghi, bức họa Bách Hoa Đồ quyển thời Nam Tống và ấn đồng vương quốc Cao Câu Ly.",
    "museumMustSeeEn": "The Museum of the Imperial Palace of Manchukuo and Jilin Provincial Museum hold Puyi's throne room furnishings and Packard limousine, the Southern Song Hundred Flowers scroll, and Goguryeo bronze seals.",
    "vietnamConnectionVi": "Những chiếc xe tải Giải Phóng (Jiefang CA10) sản xuất tại Nhà máy Ô tô Số 1 Trường Xuân từng là lực lượng vận tải quân sự và dân sự chủ lực trên đường Trường Sơn và miền Bắc Việt Nam trong thập niên 1960-1970. Hiện nay, nhiều dòng xe tải hạng nặng FAW và toa tàu điện đô thị của CRRC Trường Xuân tiếp tục hiện diện trong hạ tầng giao thông và logistics tại Việt Nam."
  },
  {
    "id": "city-59-jilin",
    "nameZh": "吉林",
    "pinyin": "Jílín",
    "hanViet": "Cát Lâm",
    "nameVi": "Cát Lâm",
    "nameEn": "Jilin",
    "provinceId": "jilin",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "吉林站",
        "stationNameEn": "Jilin Station",
        "keyLines": [
          "Changchun-Hunchun Intercity Railway",
          "Shenyang-Jilin Railway"
        ],
        "travelMinFromHub": 40
      }
    ],
    "historicalRoleVi": "Thành phố Cát Lâm là đô thị duy nhất tại Trung Quốc trùng tên với tên tỉnh, khởi nguồn từ xưởng đóng thuyền chiến bên sông Tùng Hoa thời Minh Vĩnh Lạc và được nhà Thanh đặt tên Mãn Châu là Cát Lâm Ô Lạp (Jilin Wula — Dọc theo dòng sông). Năm 1673, tướng quân Ninh Cổ Tháp xây dựng thành Cát Lâm bằng gỗ, biến nơi đây thành thủ phủ hành chính và căn cứ đóng tàu thủy quân của toàn vùng đông bắc suốt gần 280 năm cho đến khi tỉnh lỵ chuyển về Trường Xuân năm 1954. Vua Khang Hi từng hai lần tuần du và lưu thơ tại núi Bắc Sơn; năm 1976, trận mưa thiên thạch đá lớn nhất lịch sử hiện đại rơi xuống ngoại ô Cát Lâm, để lại khối thiên thạch Cát Lâm số 1 nặng 1.770 kg. Nhờ nước sông Tùng Hoa chảy ra từ thủy điện Phong Mãn không đóng băng giữa mùa đông âm 25 độ C, Cát Lâm nổi tiếng toàn quốc với kỳ quan băng tuyết bám cành (Vụ Tùng — Rime Ice).",
    "historicalRoleEn": "Jilin City is the only prefecture-level city in China sharing its name with its province, originating as a Ming dynasty river shipyard and named Jilin Wula in Manchu, meaning along the river. In 1673, Qing authorities built a wooden palisade city here, making it the military shipyard and administrative seat of Jilin province for nearly 280 years until the capital moved to Changchun in 1954. Emperor Kangxi twice visited Beishan Hill during eastern tours, and in 1976 the largest stony meteorite shower in modern history fell nearby, yielding the 1,770-kilogram Jilin No. 1 meteorite. Because warm outflow from Fengman Hydropower Station keeps the Songhua River unfrozen at minus twenty-five degrees Celsius, Jilin is famed nationwide for its winter rime frost coating riverside willows.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Dậy sớm ra Đảo Vụ Tùng (Rime Island, vào mùa đông tháng 12-2) hoặc dạo đại lộ ven sông Tùng Giang Trung Lộ ngắm băng tuyết bám cành liễu, sau đó thăm Nhà thờ Công giáo Cát Lâm xây năm 1917 theo phong cách Gothic.",
      "Chiều Ngày 1: Tham quan Bảo tàng Thành phố Cát Lâm (Bảo tàng Thiên thạch) tận mắt xem khối thiên thạch đá Cát Lâm số 1 nặng 1,77 tấn, tiếp tục ghé Văn Miếu Cát Lâm — một trong Tứ đại Văn Miếu Trung Quốc xây năm 1736.",
      "Sáng Ngày 2: Leo Công viên Cổ Bắc Sơn (Beishan Park) thăm cụm chùa miếu Ngọc Hoàng Các, Dược Vương Miếu và cây cầu cổ Cửu Long từ thời Khang Hi - Càn Long.",
      "Chiều Ngày 2: Ghé Bảo tàng Văn hóa Mãn tộc Cát Lâm tại biệt thự cổ Vương Bách Xuyên và trượt tuyết hoặc ngắm hồ Tùng Hoa (Songhua Lake) trước khi trở lại ga Cát Lâm."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Rise early for Rime Island (December to February) or stroll Songjiang Middle Road along the unfrozen Songhua River to see rime-frosted willows, then visit the 1917 Gothic-style Jilin Catholic Church.",
      "Day 1 Afternoon: Tour the Jilin City Museum (Meteorite Museum) to inspect the 1.77-ton Jilin No. 1 stony meteorite, followed by the 1736 Jilin Confucius Temple, one of China's four largest Confucian temples.",
      "Day 2 Morning: Climb Beishan Park to explore the Qing-era Jade Emperor Pavilion, Medicine King Temple, and Nine-Dragon Bridge overlooking the river bend.",
      "Day 2 Afternoon: Visit the Jilin Manchu Culture Museum in the historic Wang Baichuan courtyard and take in Songhua Lake or its ski slopes before departing from Jilin Station."
    ],
    "signatureDishes": [
      {
        "zh": "乌拉满族火锅",
        "pinyin": "Wūlā Mǎnzú Huǒguō",
        "vi": "Lẩu nồi đồng ống khói kiểu Mãn tộc Ô Lạp với dưa cải chua và thịt ba chỉ",
        "en": "Wula Manchu copper chimney hotpot with pickled cabbage and pork belly"
      },
      {
        "zh": "清蒸松花江白鱼",
        "pinyin": "Qīngzhēng Sōnghuājiāng Báiyú",
        "vi": "Cá trắng sông Tùng Hoa hấp xì dầu gừng hành",
        "en": "Steamed Songhua River whitefish with ginger, scallion, and light soy"
      },
      {
        "zh": "煎粉",
        "pinyin": "Jiānfěn",
        "vi": "Bánh bột khoai lang áp chảo giòn chan sốt vừng tỏi Cát Lâm",
        "en": "Jilin pan-seared sweet-potato starch cakes in garlicky sesame sauce"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Thành phố Cát Lâm (Jilin City Museum) trưng bày khối thiên thạch đá lớn nhất thế giới từng thu hồi nguyên vẹn (Cát Lâm số 1, nặng 1.770 kg rơi ngày 8/3/1976) cùng bộ sưu tập đồ gốm văn hóa Tây Đoàn Sơn thời Chu-Hán.",
    "museumMustSeeEn": "Jilin City Museum exhibits the world's largest intact recovered stony meteorite (Jilin No. 1, weighing 1,770 kilograms from the March 8, 1976 fall) alongside Bronze Age Xituanshan culture pottery.",
    "vietnamConnectionVi": "Tỉnh Cát Lâm và thành phố Cát Lâm từng là nơi đặt Trường Thiếu sinh quân Việt Nam (khu vực Cát Lâm - Quế Lâm giai đoạn kháng chiến) và tiếp nhận nhiều đoàn sinh viên, thực tập sinh ngành hóa chất, nông lâm nghiệp Việt Nam từ thập niên 1950 đến nay. Ngoài ra, nông sản nhân sâm Trường Bạch Sơn và sản phẩm hóa dầu từ Cát Lâm có mặt thường xuyên trong chuỗi cung ứng Đông Á - Việt Nam."
  },
  {
    "id": "city-60-dandong",
    "nameZh": "丹东",
    "pinyin": "Dāndōng",
    "hanViet": "Đan Đông",
    "nameVi": "Đan Đông",
    "nameEn": "Dandong",
    "provinceId": "liaoning",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "丹东站",
        "stationNameEn": "Dandong Station",
        "keyLines": [
          "Shenyang-Dandong HSR",
          "Dandong-Dalian Fast Railway"
        ],
        "travelMinFromHub": 80
      }
    ],
    "historicalRoleVi": "Đan Đông tọa lạc tại cửa sông Áp Lục (Yalu River) thuộc tỉnh Liêu Ninh, nơi sông đổ ra biển Hoàng Hải, đối diện trực tiếp với thành phố Tân Nghĩa Châu (Sinuiju) của Triều Tiên. Từ thời Minh Thành Hóa năm 1469, nhà Minh xây dựng Hổ Sơn Trường Thành tại Đan Đông — điểm khởi đầu cực đông chính thức của Vạn Lý Trường Thành thời Minh. Năm 1876, nhà Thanh lập huyện An Đông (Andong), và sau khi cầu sắt sông Áp Lục hoàn thành năm 1911, nơi đây trở thành cảng sông - biển và đầu mối đường sắt quốc tế trọng yếu của vùng đông bắc. Trong Chiến tranh Triều Tiên (1950-1953), cầu sắt sông Áp Lục bị máy bay Mỹ ném bom đứt gãy phần phía Triều Tiên, để lại Cầu Gãy sông Áp Lục (Yalu River Broken Bridge) làm di tích lịch sử đặc biệt; đến năm 1965 thành phố đổi tên từ An Đông thành Đan Đông.",
    "historicalRoleEn": "Dandong sits at the mouth of the Yalu River in Liaoning province where the river meets the Yellow Sea, directly facing Sinuiju in North Korea. In 1469, the Ming dynasty constructed the Hushan Great Wall in Dandong, marking the official easternmost terminus of the Ming Great Wall. The Qing court established Andong County in 1876, and once the first Yalu River railway bridge opened in 1911, the city developed into a strategic river-sea port and international rail hub. During the Korean War (1950-1953), American airstrikes destroyed the Korean half of the 1911 bridge, leaving the Yalu River Broken Bridge as a stark historical landmark; in 1965 the city was renamed Dandong.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Cầu Gãy sông Áp Lục (Yalu River Broken Bridge) đi bộ ra giữa dòng sông quan sát vết đạn bom năm 1950 và Cầu Hữu nghị Trung-Triều ngay bên cạnh, sau đó đi du thuyền ngắn trên sông Áp Lục.",
      "Chiều Ngày 1: Ghé Nhà tưởng niệm Kháng Mỹ Viện Triều (Memorial Hall of the War to Resist US Aggression and Aid Korea) trên đồi Anh Hoa và dạo Phố cổ An Đông (Andong Old Street) thưởng thức món ăn đường phố Liêu Đông.",
      "Sáng Ngày 2: Di chuyển 15 km lên phía bắc leo Hổ Sơn Trường Thành (Hushan Great Wall) — điểm cực đông Vạn Lý Trường Thành thời Minh, dừng chân tại điểm Nhứt Bộ Khóa (One-Step Stride) sát ranh giới biên giới.",
      "Chiều Ngày 2: Dạo đại lộ ngân hạnh Cửu Vĩ Lộ (đẹp rực rỡ nhất vào cuối tháng 10) và chợ hải sản Đan Đông thưởng thức ngao vàng, dâu tây Đan Đông 99 trước khi ra ga Đan Đông."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Walk out onto the Yalu River Broken Bridge to examine 1950 bomb damage beside the active Sino-Korean Friendship Bridge, followed by a short Yalu River sightseeing cruise.",
      "Day 1 Afternoon: Visit the Memorial Hall of the War to Resist US Aggression and Aid Korea on Yinghua Hill, then explore Andong Old Street for Liaodong snacks and vintage neon decor.",
      "Day 2 Morning: Travel fifteen kilometers north to climb the Hushan Great Wall, the eastern terminus of the Ming Great Wall, and view the narrow One-Step Stride border channel.",
      "Day 2 Afternoon: Walk Jiwei Road's century-old ginkgo boulevard (peak gold in late October) and taste yellow clams and Dandong 99 strawberries before departing from Dandong Station."
    ],
    "signatureDishes": [
      {
        "zh": "丹东黄蚬子",
        "pinyin": "Dāndōng Huángxiǎnzi",
        "vi": "Ngao vàng biển Hoàng Hải nướng than hoặc xào ớt gừng Đan Đông",
        "en": "Dandong Yellow Sea golden clams charcoal-grilled or stir-fried with chili"
      },
      {
        "zh": "炒馇子",
        "pinyin": "Chǎo Chāzi",
        "vi": "Bún ngô lên men xào tôm khô và hẹ kiểu Mãn tộc Đan Đông",
        "en": "Dandong Manchu-style stir-fried fermented cornmeal noodles with dried shrimp"
      },
      {
        "zh": "丹东草莓",
        "pinyin": "Dāndōng Cǎoméi",
        "vi": "Dâu tây Đan Đông giống 99 (Hồng Nhan) ngọt đậm nổi tiếng toàn quốc",
        "en": "Dandong No. 99 Hongyan fresh sweet winter strawberries"
      }
    ],
    "museumMustSeeVi": "Nhà tưởng niệm Kháng Mỹ Viện Triều (Memorial Hall of the War to Resist US Aggression and Aid Korea) và Bảo tàng Trường Thành Hổ Sơn trưng bày máy bay chiến đấu MiG-15, hiện vật gạch khắc niên hiệu thời Minh Vạn Lịch và bản đồ phòng thủ Liêu Đông.",
    "museumMustSeeEn": "The Memorial Hall of the War to Resist US Aggression and Aid Korea and the Hushan Great Wall Museum display MiG-15 aircraft, Ming Wanli-era inscribed wall bricks, and Liaodong frontier defense maps.",
    "vietnamConnectionVi": "Đan Đông và Hải Phòng chia sẻ mô hình thành phố cảng cửa sông biên viễn gắn với lịch sử đường sắt chiến lược thế kỷ 20; trong giai đoạn 1950-1975, kinh nghiệm bảo vệ cầu giao thông và phòng không tại tuyến sông Áp Lục (Đan Đông) được nhiều đoàn cán bộ kỹ thuật Việt Nam nghiên cứu. Hiện nay, trái cây nhiệt đới Việt Nam xuất khẩu đường biển qua cảng Đại Liên - Đan Đông cung ứng cho thị trường Liêu Đông, ngược lại dâu tây và hạt dẻ Đan Đông cũng được người tiêu dùng Việt Nam ưa chuộng."
  },
  {
    "id": "city-61-xining",
    "nameZh": "西宁",
    "pinyin": "Xīníng",
    "hanViet": "Tây Ninh",
    "nameVi": "Tây Ninh",
    "nameEn": "Xining",
    "provinceId": "qinghai",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "西宁站",
        "stationNameEn": "Xining Station",
        "keyLines": [
          "Lanzhou-Xinjiang HSR",
          "Qinghai-Tibet Railway"
        ],
        "travelMinFromHub": 68
      }
    ],
    "historicalRoleVi": "Nằm ở độ cao 2.261 mét trên lưu vực sông Hoàng Thủy thuộc cao nguyên Thanh Tạng, Tây Ninh là tỉnh lỵ tỉnh Thanh Hải và là cửa ngõ cổ xưa mang tên Tây Bình Đình từ thời Hán Vũ Đế năm 121 TCN. Nơi đây nằm trên nhánh nam Con đường Tơ lụa (tuyến Thanh Hải cổ đạo) và tuyến Trà Mã Cổ Đạo, nơi thương nhân Trung Nguyên trao đổi trà, lụa lấy ngựa chiến của các bộ tộc Khương, Thổ Dục Hồn và Thổ Phồn. Năm 1560, chùa Tháp Nhĩ (Kumbum Monastery) được dựng tại huyện Hoàng Trung ngoại ô Tây Ninh đúng nơi sinh của đại sư Tông Khách Ba (Tsongkhapa) — người sáng lập phái Cách Lỗ (Hoàng Giáo) của Phật giáo Tây Tạng. Từ năm 2006, ga Tây Ninh là điểm khởi hành chính thức của tuyến đường sắt Thanh Tạng (Qinghai-Tibet Railway) nối liền nội địa Trung Quốc với Lhasa.",
    "historicalRoleEn": "Situated at 2,261 meters in the Huangshui River valley on the northeastern rim of the Tibetan Plateau, Xining is the capital of Qinghai province and dates back to Xipingting, a Western Han garrison founded in 121 BCE. The city stood along the Qinghai branch of the Silk Road and the Tea-Horse Road, where Han merchants traded tea and silk for horses from Qiang, Tuyuhun, and Tibetan polities. In 1560, Kumbum Monastery (Taer Temple) was established in nearby Huangzhong at the birthplace of Je Tsongkhapa, founder of the Gelug school of Tibetan Buddhism. Since 2006, Xining Station has served as the operational starting point of the Qinghai-Tibet Railway ascending to Lhasa.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Di chuyển 26 km tới huyện Hoàng Trung tham quan Chùa Tháp Nhĩ (Kumbum Monastery), chiêm ngưỡng Tam tuyệt nghệ thuật Tạng giáo gồm hoa bơ tô màu (Tô Du Hoa), bích họa và tranh thêu nổi (Đôi Tú) cùng Đại Kim Ngõa Điện.",
      "Chiều Ngày 1: Trở về trung tâm Tây Ninh thăm Thánh đường Hồi giáo Đông Quan (Dongguan Mosque) xây từ năm 1380 thời Minh Hồng Vũ mang kiến trúc đình điện Trung Hoa kết hợp vòm Hồi giáo, dạo chợ đêm Mạc Gia Nhai (Mojia Street).",
      "Sáng Ngày 2: Tham quan Bảo tàng Tỉnh Thanh Hải tìm hiểu văn hóa đồ gốm sơn Mã Gia Diêu 5.000 năm tuổi và Bảo tàng Văn hóa Y học Tây Tạng (Qinghai Tibetan Culture Museum) với bức Thangka dài 618 mét.",
      "Chiều Ngày 2: Lên Đạo quán Bắc Sơn (Thổ Lâu Quan) xây áp vách núi đất hoàng thổ từ thời Bắc Ngụy để ngắm toàn cảnh thung lũng Tây Ninh trước khi lên tàu tại ga Tây Ninh."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Travel twenty-six kilometers to Huangzhong to visit Kumbum Monastery, admiring its three signature Tibetan arts of butter sculptures, barbola fabric applique, and murals alongside the Great Golden Tile Hall.",
      "Day 1 Afternoon: Return to central Xining for the 1380 Ming-era Dongguan Mosque blending Chinese palace timber roofs with Islamic arches, then taste local snacks along Mojia Street.",
      "Day 2 Morning: Visit the Qinghai Provincial Museum for 5,000-year-old Majiayao painted pottery, followed by the Qinghai Tibetan Culture Museum housing a 618-meter-long Thangka scroll.",
      "Day 2 Afternoon: Climb Beishan Taoist Temple (Tulouguan), built into red loess cliffs since the Northern Wei dynasty, for panoramic valley views before departing from Xining Station."
    ],
    "signatureDishes": [
      {
        "zh": "青海手抓羊肉",
        "pinyin": "Qīnghǎi Shǒuzhuā Yángròu",
        "vi": "Thịt cừu luộc nguyên tảng Thanh Hải ăn kèm muối tiêu tỏi tươi",
        "en": "Qinghai hand-pulled boiled highland lamb with coarse salt and raw garlic"
      },
      {
        "zh": "青海老酸奶",
        "pinyin": "Qīnghǎi Lǎosuānnǎi",
        "vi": "Sữa chua bò yak ủ bát đất phủ lớp váng vàng béo ngậy",
        "en": "Qinghai clay-bowl yak milk yogurt topped with golden cream crust"
      },
      {
        "zh": "酿皮",
        "pinyin": "Niàngpí",
        "vi": "Mì lạnh bột mì cắt dày trộn dầu ớt, giấm đen và mù tạt Tây Ninh",
        "en": "Xining thick steamed wheat noodles tossed in chili oil, vinegar, and mustard"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Tỉnh Thanh Hải (Qinghai Provincial Museum) và Bảo tàng Văn hóa Y học Tây Tạng Trung Quốc trưng bày chiếc chậu gốm nhảy múa văn hóa Mã Gia Diêu (5.000 năm tuổi), ấn đồng Hán Khương Di Trường và bức Thangka Bách khoa Văn hóa Tạng dài 618 mét.",
    "museumMustSeeEn": "Qinghai Provincial Museum and the China Tibetan Medicine Culture Museum display the 5,000-year-old Majiayao dancing-figure painted pottery basin, Han-era Qiang bronze seals, and a 618-meter encyclopedic Thangka scroll.",
    "vietnamConnectionVi": "Tây Ninh là trạm trung chuyển bắt buộc của du khách Việt Nam đi tàu hỏa Thanh Tạng chinh phục Lhasa (Tây Tạng) hoặc vòng cung hồ Thanh Hải - Đôn Hoàng. Trong nghiên cứu Phật giáo và dân tộc học tại Việt Nam, chùa Tháp Nhĩ ở Tây Ninh thường được giới học thuật đối chiếu với dòng truyền thừa Mật tông Tây Tạng đang được quan tâm tại các trung tâm nghiên cứu tôn giáo trong nước."
  },
  {
    "id": "city-62-yinchuan",
    "nameZh": "银川",
    "pinyin": "Yínchuān",
    "hanViet": "Ngân Xuyên",
    "nameVi": "Ngân Xuyên",
    "nameEn": "Yinchuan",
    "provinceId": "ningxia",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "银川站",
        "stationNameEn": "Yinchuan Station",
        "keyLines": [
          "Yinchuan-Xi'an HSR",
          "Yinchuan-Lanzhou HSR",
          "Baotou-Lanzhou Railway"
        ],
        "travelMinFromHub": 185
      }
    ],
    "historicalRoleVi": "Ngân Xuyên, thủ phủ Khu tự trị dân tộc Hồi Ninh Hạ, nằm trên đồng bằng phù sa màu mỡ kẹp giữa dãy núi Hạ Lan (Helan Mountains) chắn bão cát phía tây và dòng sông Hoàng Hà uốn lượn phía đông, mang danh Tái Thượng Giang Nam. Từ thời Tần Hán, hệ thống kênh đào dẫn nước Hoàng Hà như Tần Cừ, Hán Cừ đã biến vùng đất khô hạn này thành vựa lúa gạo và nho bậc nhất tây bắc. Giai đoạn 1038-1227, Lý Nguyên Hạo lập vương triều Tây Hạ của người Đảng Hạng (Tangut), định đô tại Hưng Khánh Phủ (tức Ngân Xuyên ngày nay), sáng tạo chữ viết Tây Hạ độc lập và đối trọng với Bắc Tống, Liêu, Kim suốt gần hai thế kỷ trước khi bị quân Mông Cổ tiêu diệt. Quần thể Lăng mộ Hoàng gia Tây Hạ dưới chân núi Hạ Lan cùng hàng nghìn bức tranh khắc đá Hạ Lan Sơn niên đại 3.000-10.000 năm lưu giữ ký ức sâu đậm về vương quốc bí ẩn này.",
    "historicalRoleEn": "Yinchuan, the capital of Ningxia Hui Autonomous Region, occupies a fertile alluvial plain shielded by the Helan Mountains to the west and irrigated by the Yellow River to the east, earning the title Jiangnan of the Frontier. Beginning in the Qin and Han dynasties, gravity-fed Yellow River canals turned the arid basin into a northern oasis for rice and viticulture. From 1038 to 1227, Li Yuanhao established the Tangut Western Xia dynasty with its capital at Xingqingfu (modern Yinchuan), devising an independent Tangut script and maintaining a distinct state alongside the Song, Liao, and Jin empires until the Mongol conquest. The Western Xia Imperial Tombs and Helan Mountain rock carvings preserve the material legacy of this vanished kingdom.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Khu di tích Lăng mộ Hoàng gia Tây Hạ (Western Xia Imperial Tombs) dưới chân núi Hạ Lan với 9 lăng vua hình tháp đất nện và Bảo tàng Tây Hạ xem bia chữ Tây Hạ, tượng chim Ca Lăng Tần Già.",
      "Chiều Ngày 1: Di chuyển lên Khu tranh khắc đá núi Hạ Lan (Helan Mountain Rock Art) chiêm ngưỡng bức tượng Thần Mặt Trời khắc trên vách đá hàng nghìn năm tuổi và ghé một hầm rượu vang dưới chân núi Hạ Lan Đông Lộc.",
      "Sáng Ngày 2: Tham quan Bảo tàng Khu tự trị Ninh Hạ (Ningxia Museum) xem bộ cổ vật Tây Hạ, tiền cổ Ba Tư trên Con đường Tơ lụa và tháp Hải Bảo (Haibao Pagoda) 11 tầng xây từ thế kỷ 5.",
      "Chiều Ngày 2: Dạo Phố cổ Cổ Lâu - Ngọc Hoàng Các, thăm Tháp Thừa Thiên Tự thời Tây Hạ năm 1050 và thưởng thức thịt cừu nướng Tân Cương - Ninh Hạ tại chợ đêm Hoài Viễn (Huaiyuan Night Market)."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour the Western Xia Imperial Tombs beneath the Helan Mountains, viewing the rammed-earth pagoda-shaped mausoleums of nine emperors and the Western Xia Museum's Tangut stelae and Kalavinka glazed roof sculptures.",
      "Day 1 Afternoon: Visit Helan Mountain Rock Art to inspect the ancient Sun God petroglyph carved into dark canyon rock, followed by a tasting at a Helan Mountain East Foothill winery.",
      "Day 2 Morning: Explore the Ningxia Museum for Western Xia goldwork and Silk Road Sasanian silver coins, then visit the eleven-story Haibao Pagoda originally founded in the fifth century.",
      "Day 2 Afternoon: Walk between the Drum Tower and Jade Emperor Pavilion, see the 1050 Western Xia Chengtian Temple Pagoda, and dine at Huaiyuan Night Market."
    ],
    "signatureDishes": [
      {
        "zh": "宁夏滩羊手抓肉",
        "pinyin": "Níngxià Tānyáng Shǒuzhuāròu",
        "vi": "Thịt cừu Diêm Trì Ninh Hạ hấp mềm ngọt không hôi chấm giấm tỏi",
        "en": "Ningxia Yanchi Tan-lamb steamed tender cuts with garlic vinegar dip"
      },
      {
        "zh": "辣糊糊",
        "pinyin": "Làhúhu",
        "vi": "Lẩu sốt ớt sệt đặc trưng Ngân Xuyên nhúng thịt cừu và rau củ",
        "en": "Yinchuan thick spiced chili-paste hotpot with lamb and vegetables"
      },
      {
        "zh": "八宝茶",
        "pinyin": "Bābǎochá",
        "vi": "Trà Bát Bảo Ninh Hạ pha kỷ tử Trung Ninh, táo đỏ, nhãn khô và đường phèn",
        "en": "Ningxia Eight-Treasure Tea brewed with Zhongning goji berries, jujubes, and rock sugar"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Khu tự trị Ninh Hạ (Ningxia Museum) và Bảo tàng Tây Hạ trưng bày tượng Bò Đồng mạ vàng nặng 188 kg khai quật từ Lăng Tây Hạ số 101, tượng thần điểu Ca Lăng Tần Già men lưu ly và cánh cửa đá khắc văn hoa thời Đường.",
    "museumMustSeeEn": "The Ningxia Museum and Western Xia Museum house the 188-kilogram gilded bronze ox excavated from Western Xia Tomb 101, glazed Kalavinka architectural ornaments, and Tang dynasty carved stone tomb doors.",
    "vietnamConnectionVi": "Chữ viết Tây Hạ sáng tạo tại Ngân Xuyên năm 1036 và chữ Nôm của Việt Nam đều là hai hệ thống văn tự phỏng theo cấu trúc chữ Hán nhưng phát triển quy tắc hội ý - hình thanh độc lập để ghi âm ngôn ngữ bản địa, thường được các nhà ngôn ngữ học Việt Nam và quốc tế đặt lên bàn so sánh. Bên cạnh đó, kỷ tử Ninh Hạ và rượu vang chân núi Hạ Lan Đông Lộc ngày càng xuất hiện phổ biến trong thương mại nông sản song phương với Việt Nam."
  },
  {
    "id": "city-63-hohhot",
    "nameZh": "呼和浩特",
    "pinyin": "Hūhéhàotè",
    "hanViet": "Hô Hòa Hạo Đặc",
    "nameVi": "Hô Hòa Hạo Đặc",
    "nameEn": "Hohhot",
    "provinceId": "inner-mongolia",
    "tier": 2,
    "hsrStations12306": [
      {
        "stationZh": "呼和浩特东站",
        "stationNameEn": "Hohhot East Station",
        "keyLines": [
          "Beijing-Zhangjiakou-Hohhot HSR",
          "Hohhot-Jining HSR"
        ],
        "travelMinFromHub": 135
      },
      {
        "stationZh": "呼和浩特站",
        "stationNameEn": "Hohhot Station",
        "keyLines": [
          "Beijing-Baotou Railway",
          "Zhangjiakou-Hohhot HSR"
        ],
        "travelMinFromHub": 145
      }
    ],
    "historicalRoleVi": "Hô Hòa Hạo Đặc (tiếng Mông Cổ nghĩa là Thành Xanh — Thanh Thành), thủ phủ Khu tự trị Nội Mông Cổ, được xây dựng năm 1581 bởi thủ lĩnh A Lặc Thản Hãn (Altan Khan) của bộ tộc Thổ Mặc Đặc Mông Cổ và được nhà Minh ban tên Quy Hóa Thành. Năm 1739, triều đình nhà Thanh cho xây thêm Tuy Viễn Thành dành cho quân Bát Kỳ cách thành cũ 2,5 km, tạo nên cấu trúc song thành Quy-Tuy đặc sắc (sau đổi tên chính thức thành Hô Hòa Hạo Đặc năm 1954). Từ thế kỷ 17 đến thế kỷ 19, nơi đây là tổng hành dinh của các đại thương hiệu Tấn thương (thương nhân Sơn Tây) như Đại Thịnh Khôi trên Con đường Trà Vạn Lý nối Vũ Di Sơn qua Hô Hòa Hạo Đặc sang Khắc Đồ (Kyakhta) và nước Nga. Với sự kết nối của đường sắt cao tốc Bắc Kinh - Trương Gia Khẩu - Hô Hòa Hạo Đặc chỉ hơn 2 giờ, thành phố là cửa ngõ văn hóa thảo nguyên và ngành công nghiệp sữa lớn nhất Trung Quốc.",
    "historicalRoleEn": "Hohhot, meaning Blue City in Mongolian and capital of the Inner Mongolia Autonomous Region, was founded in 1581 by Altan Khan of the Tumed Mongols and granted the Ming name Guihua. In 1739, the Qing court erected the adjacent Eight Banners garrison town of Suiyuan 2.5 kilometers away, forming the twin-city complex of Guisui until the Mongolian name Hohhot was formally restored in 1954. From the seventeenth through nineteenth centuries, Hohhot served as the caravan headquarters for Shanxi merchant houses such as Dashengkui along the Ten-Thousand-Li Tea Road linking Fujian to Kyakhta and Russia. Connected to Beijing in just over two hours by high-speed rail, Hohhot anchors steppe heritage studies and China's largest dairy industry.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Tham quan Chùa Đại Chiêu (Dazhao Temple) xây năm 1579 nổi tiếng với pho tượng Phật Thích Ca bằng bạc nguyên chất cao 2,55 mét, sau đó dạo Phố cổ Tái Thượng Lão Nhai (Saishang Old Street) ngay bên cạnh.",
      "Chiều Ngày 1: Ghé Chùa Ngũ Tháp (Five Pagoda Temple) xây năm 1732 để xem bản đồ thiên văn khắc đá chữ Mông Cổ duy nhất trên thế giới, tiếp tục thăm Phủ Tướng quân Tuy Viễn Thành thời Thanh Càn Long.",
      "Sáng Ngày 2: Khám phá Bảo tàng Khu tự trị Nội Mông Cổ (Inner Mongolia Museum) với bộ sưu tập hóa thạch khủng long khổng lồ, vương miện vàng Hung Nô và di vật đế quốc Mông Cổ - nhà Nguyên.",
      "Chiều Ngày 2: Tham quan Bảo tàng Chiêu Quân (Zhaojun Museum) gắn với điển tích Vương Chiêu Quân xuất tái hòa thân thời Hán, thưởng thức trà sữa mặn Mông Cổ và thịt cừu nướng tảng trước khi ra ga Hô Hòa Hạo Đặc Đông."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Tour Dazhao Temple founded in 1579 to see its 2.55-meter solid silver Shakyamuni Buddha statue, then walk along adjacent Saishang Old Street.",
      "Day 1 Afternoon: Visit the 1732 Five Pagoda Temple to inspect the world's only stone-carved astronomical star chart labeled in Mongolian script, followed by the Qing-era Suiyuan General's Mansion.",
      "Day 2 Morning: Spend the morning at the Inner Mongolia Museum studying towering dinosaur fossils, Xiongnu gold crowns, and Yuan dynasty imperial relics.",
      "Day 2 Afternoon: Visit the Zhaojun Tomb and Museum commemorating Han envoy Wang Zhaojun, finishing with salted Mongolian milk tea and roast lamb before departing from Hohhot East Station."
    ],
    "signatureDishes": [
      {
        "zh": "呼和浩特羊肉烧麦",
        "pinyin": "Hūhéhàotè Yángròu Shāomài",
        "vi": "Xíu mại nhân thịt cừu hành gừng vỏ mỏng xếp nếp ăn sáng kèm trà gạch",
        "en": "Hohhot pleated mutton and scallion shaomai dumplings served with brick tea"
      },
      {
        "zh": "烤羊排",
        "pinyin": "Kǎo Yángpái",
        "vi": "Sườn cừu thảo nguyên nướng nguyên tảng thơm thì là Ai Cập",
        "en": "Steppe roast rack of lamb seasoned with cumin and coarse salt"
      },
      {
        "zh": "蒙古咸奶茶配炒米",
        "pinyin": "Měnggǔ Xián Nǎichá Pèi Chǎomǐ",
        "vi": "Trà sữa mặn Mông Cổ nấu trà gạch ăn kèm gạo kê rang và váng sữa khô",
        "en": "Salted Mongolian brick-milk tea with toasted millet and dried milk skin"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Khu tự trị Nội Mông Cổ (Inner Mongolia Museum) lưu giữ chiếc Vương miện vàng hình chim ưng của Hung Nô thời Chiến Quốc, bộ xương khủng long Cầm Long dài 26 mét và chiếc bát bạc khắc hoa văn thảo nguyên thời Liêu.",
    "museumMustSeeEn": "The Inner Mongolia Museum displays the Warring States Xiongnu gold eagle crown, a 26-meter Chaganosaurus dinosaur skeleton, and Liao dynasty chased silver vessels.",
    "vietnamConnectionVi": "Trong lịch sử Đông Á thế kỷ 13, thế lực Mông Cổ - nhà Nguyên gắn với vùng thảo nguyên Nội Mông (Hô Hòa Hạo Đặc - Thượng Đô) từng ba lần phát động chiến tranh xâm lược Đại Việt (1258, 1285, 1288) và để lại dấu ấn sâu sắc trong sử học quân sự Việt Nam. Hiện nay, các tập đoàn sữa lớn đặt trụ sở tại Hô Hòa Hạo Đặc như Yili và Mengniu là đối tác xuất nhập khẩu sản phẩm sữa và nguyên liệu nông nghiệp tại thị trường Đông Nam Á, bao gồm Việt Nam."
  },
  {
    "id": "city-64-kashgar",
    "nameZh": "喀什",
    "pinyin": "Kāshí",
    "hanViet": "Khách Thập",
    "nameVi": "Khách Thập",
    "nameEn": "Kashgar",
    "provinceId": "xinjiang",
    "tier": 3,
    "hsrStations12306": [
      {
        "stationZh": "喀什站",
        "stationNameEn": "Kashgar Station",
        "keyLines": [
          "Southern Xinjiang Railway",
          "Kashgar-Hotan Railway"
        ],
        "travelMinFromHub": 680
      }
    ],
    "historicalRoleVi": "Khách Thập (Kashgar, cổ danh Sơ Lặc — Shule), nằm tại rìa tây bắc sa mạc Taklamakan dưới chân cao nguyên Pamir, là ốc đảo giao thương có lịch sử đô thị hơn 2.100 năm và là ngã ba chiến lược nơi hai nhánh bắc-nam Con đường Tơ lụa hội tụ trước khi vượt dãy Thiên Sơn và Pamir sang Trung Á, Ba Tư và Ấn Độ. Từ năm 60 TCN khi nhà Hán đặt Tây Vực Đô Hộ Phủ đến thời Đường thiết lập An Tây Tứ Trấn (trong đó có Sơ Lặc), Khách Thập là trung tâm Phật giáo Tây Vực rực rỡ mà cao tăng Huyền Trang từng ghi chép chi tiết trên đường thỉnh kinh. Từ thế kỷ 10 dưới vương triều Karakhanid, thành phố chuyển mình thành trung tâm văn hóa Hồi giáo và học thuật Turkic gắn liền với học giả Mahmud al-Kashgari. Khu phố cổ Khách Thập (Kashgar Old City) là quần thể kiến trúc đất nện - gạch sống Hồi giáo lớn nhất Trung Quốc còn người dân sinh sống và duy trì nghề rèn đồng, làm nhạc cụ, gốm đất nung.",
    "historicalRoleEn": "Kashgar, known historically as Shule on the western rim of the Taklamakan Desert below the Pamir Plateau, has sustained over 2,100 years of oasis urban life at the junction where the northern and southern Silk Road routes converged before crossing into Central Asia, Persia, and India. From the Han Protectorate of the Western Regions to the Tang dynasty Four Garrisons of Anxi, Kashgar flourished as a Buddhist center recorded by the pilgrim Xuanzang. From the tenth century under the Karakhanid Khanate, it became a center of Islamic learning and Turkic scholarship associated with lexicographer Mahmud al-Kashgari. Kashgar Old City remains China's largest inhabited earthen-architecture labyrinth, sustaining coppersmithing, lute making, and pottery workshops.",
    "twoDayTrailVi": [
      "Sáng Ngày 1: Dự lễ mở cổng Thành cổ Khách Thập lúc 10 giờ 30 tại cổng Đông, len lỏi qua mê cung phố cổ khu Đông xem nhà đất nện, phố nghề rèn đồng, xưởng gốm và uống trà hoa hồng tại Quán trà Trăm Năm (Century-Old Teahouse).",
      "Chiều Ngày 1: Tham quan Thánh đường Hồi giáo Ngải Đề Ca Nhĩ (Id Kah Mosque) xây năm 1442 — thánh đường lớn nhất Trung Quốc với quảng trường rợp bóng dương và khu phố cổ phía Tây (phố cầu vồng, xưởng làm đàn Dutar).",
      "Sáng Ngày 2: Thăm Lăng Hương Phi (Apak Khoja Mausoleum) xây năm 1640 nổi bật với mái vòm lát gạch men xanh ngọc kiểu Trung Á và Bảo tàng Địa khu Khách Thập tìm hiểu lịch sử Sơ Lặc - Con đường Tơ lụa.",
      "Chiều Ngày 2: Ghé Chợ gia súc Chủ Nhật (nếu trùng Chủ Nhật) hoặc Chợ Đại Ba Trát Trung Á - Tây Á (Grand Bazaar) mua hạt khô, thảm len và thưởng thức bánh nướng nang nhân thịt cừu trước khi ra ga Khách Thập."
    ],
    "twoDayTrailEn": [
      "Day 1 Morning: Watch the 10:30 AM opening ceremony at the East Gate of Kashgar Old City, wander the earthen-brick alleys through coppersmith and pottery lanes, and sip rose tea at the Century-Old Teahouse.",
      "Day 1 Afternoon: Visit the 1442 Id Kah Mosque, China's largest mosque, then explore the western quarter of the Old City including traditional Dutar lute workshops and local bakeries.",
      "Day 2 Morning: Tour the 1640 Apak Khoja Mausoleum famed for its turquoise-tiled Central Asian dome, followed by the Kashgar Prefecture Museum covering Shule and Silk Road archaeology.",
      "Day 2 Afternoon: Experience the Sunday Livestock Market (if on a Sunday) or the Central and West Asian Grand Bazaar for dried fruits and carpets, finishing with tandoor baked buns before heading to Kashgar Station."
    ],
    "signatureDishes": [
      {
        "zh": "喀什缸子肉",
        "pinyin": "Kāshí Gāngziròu",
        "vi": "Thịt cừu hầm cà rốt vàng trong ca men nhỏ nước dùng thanh ngọt",
        "en": "Kashgar individual enamel-mug slow-simmered lamb and yellow carrot soup"
      },
      {
        "zh": "烤包子",
        "pinyin": "Kǎobāozi",
        "vi": "Bánh nướng lò đất nhân thịt cừu băm hành tây và hạt thì là giòn rụm",
        "en": "Samsa tandoor-baked crispy pastry filled with diced lamb, onion, and cumin"
      },
      {
        "zh": "新疆抓饭",
        "pinyin": "Xīnjiāng Zhuāfàn",
        "vi": "Cơm thập cẩm nấu mỡ cừu, cà rốt vàng, nho khô và sườn cừu mềm",
        "en": "Uyghur polo rice pilaf cooked with tender lamb, yellow carrots, and raisins"
      }
    ],
    "museumMustSeeVi": "Bảo tàng Địa khu Khách Thập (Kashgar Prefecture Museum) trưng bày tượng đầu Phật đất nung tháp Mô Nhĩ (Moer Pagoda) thế kỷ 3, bản viết tay cổ ngữ Khả La Hãn (Karakhanid) và tiền đồng song ngữ Hán-Khư Lư trên Con đường Tơ lụa.",
    "museumMustSeeEn": "The Kashgar Prefecture Museum preserves third-century stucco Buddha heads from the Moer Stupa, Karakhanid manuscripts, and bilingual Chinese-Kharoshthi bronze coins from the Silk Road.",
    "vietnamConnectionVi": "Tuyến đường sắt và hành lang kinh tế Trung Quốc - Pakistan (CPEC) cùng cửa khẩu Khunjerab xuất phát từ Khách Thập mở ra kết nối lục địa giữa Tây Trung Quốc với Nam Á và Trung Á; nhiều phượt thủ, nhiếp ảnh gia Việt Nam chọn cung đường Khách Thập - hồ Karakul - cao nguyên Pamir làm đích đến biểu tượng trên Con đường Tơ lụa. Trong lịch sử giao lưu Phật giáo, các bản dịch kinh điển do cao tăng xuất thân từ vùng Sơ Lặc (Khách Thập) biên dịch tại Trường An đã truyền sang và lưu hành lâu dài trong hệ thống Phật giáo Đại thừa tại Việt Nam."
  }
];

  window.CCE_V13_CITIES_64 = CITIES_DATA;
})();
