(function () {
  "use strict";

  var data = {
  "packId": "v13-cartography-pack",
  "version": "13.2",
  "shift": "D7-C1",
  "packages": "145-152",
  "totalMaps": 64,
  "totalWaypoints": 432,
  "categoryDistribution": {
    "dynasty-atlas": 32,
    "envoy-route": 16,
    "maritime-corridor": 8,
    "canal-grid": 8
  },
  "maps": [
    {
      "id": "map-01-western-zhou-fengjian",
      "packageId": "Goi-145",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Tây Chu (1046–771 TCN)",
      "titleVi": "Phân phong Chư hầu Tây Chu",
      "titleEn": "Western Zhou Enfeoffment Geography",
      "titleZh": "西周分封图",
      "yearRange": "1046–771 BCE",
      "boundingBoxLatLng": [
        30.0,
        106.0,
        41.0,
        121.0
      ],
      "waypoints": [
        {
          "nameVi": "Cảo Kinh (Tây An)",
          "nameZh": "镐京",
          "lat": 34.22,
          "lng": 108.76,
          "historicalNoteVi": "Tây đô của Chu Vũ Vương tại lưu vực sông Vị, trung tâm quyền lực Vương kỳ trực thuộc Thiên tử Tây Chu."
        },
        {
          "nameVi": "Lạc Ấp · Thành Chu (Lạc Dương)",
          "nameZh": "洛邑",
          "lat": 34.67,
          "lng": 112.45,
          "historicalNoteVi": "Đông đô do Chu Công Đán xây dựng nhằm khống chế vùng đồng bằng Trung Nguyên và giám sát di dân nhà Thương."
        },
        {
          "nameVi": "Triều Ca · Vệ Quốc",
          "nameZh": "朝歌",
          "lat": 35.6,
          "lng": 114.2,
          "historicalNoteVi": "Đất phong của Khang Thúc ngay trên cố đô nhà Thương cũ, lập chốt quân sự trực tiếp trấn giữ bình nguyên Hoàng Hà."
        },
        {
          "nameVi": "Đường · Tấn Quốc",
          "nameZh": "唐",
          "lat": 35.73,
          "lng": 111.55,
          "historicalNoteVi": "Nước chư hầu của Thúc Ngu tại lưu vực sông Phần (Sơn Tây), che chắn sườn tây bắc Vương kỳ trước các bộ tộc Nhung Địch."
        },
        {
          "nameVi": "Khúc Phụ · Lỗ Quốc",
          "nameZh": "曲阜",
          "lat": 35.6,
          "lng": 116.99,
          "historicalNoteVi": "Đất phong của Bá Cầm con trai Chu Công ở tây nam Sơn Đông, trung tâm truyền bá lễ nhạc và tông pháp nhà Chu về phía đông."
        },
        {
          "nameVi": "Lâm Truy · Tề Quốc",
          "nameZh": "临淄",
          "lat": 36.82,
          "lng": 118.3,
          "historicalNoteVi": "Đất phong của Khương Tử Nha tại bán đảo Sơn Đông, khai thác tài nguyên muối biển và kiểm soát cộng đồng Đông Di."
        },
        {
          "nameVi": "Kế Thành · Yên Quốc (Bắc Kinh)",
          "nameZh": "蓟城",
          "lat": 39.89,
          "lng": 116.36,
          "historicalNoteVi": "Tiền đồn cực bắc do Thiệu Công Thích cai quản, trấn giữ hành lang Yên Sơn và phòng thủ biên cương Hoa Bắc."
        }
      ],
      "cartographicSources": [
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 1 (Đàm Kỳ Tương)",
        "Sử Ký - Chu Bản Kỷ và Thế Gia (Tư Mã Thiên)",
        "Tả Truyện và Văn khắc Kim văn Tây Chu"
      ],
      "historicalShiftVi": "Sau trận Mục Dã năm 1046 TCN, vương triều Tây Chu thiết lập chế độ phân phong chư hầu kết hợp tông pháp để kiểm soát lãnh thổ rộng lớn vượt xa phạm vi trực trị của nhà Thương. Từ trục lưỡng đô Cảo Kinh ở Quan Trung và Lạc Ấp ở Trung Nguyên, Chu Công Đán bố trí mạng lưới chư hầu đồng họ Cơ như Lỗ, Tấn, Vệ, Yên xen kẽ cùng công thần dị họ như Tề tại các cửa ngõ chiến lược dọc Hoàng Hà và bán đảo Sơn Đông. Cấu trúc thành bang vũ trang này mở rộng không gian văn minh Hoa Hạ từ lưu vực sông Vị sang tận duyên hải Bột Hải và lưu vực Hoài Hà.",
      "historicalShiftEn": "Following the Battle of Muye in 1046 BCE, the Western Zhou court instituted the fengjian enfeoffment system anchored in lineage law to govern territory far beyond the earlier Shang domain. Operating from the dual capitals of Haojing in the Wei River valley and Luoyi on the Central Plain, the Duke of Zhou positioned royal Ji-clan fiefs such as Lu, Jin, Wei, and Yan alongside allied states like Qi at strategic river crossings and coastal corridors. This network of fortified regional garrisons expanded Huaxia political authority across the Yellow River basin toward the Bohai littoral.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-01-western-zhou-fengjian",
          "category": "dynasty-atlas",
          "titleEn": "Western Zhou Enfeoffment Geography"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              108.76,
              34.22
            ],
            [
              112.45,
              34.67
            ],
            [
              114.2,
              35.6
            ],
            [
              111.55,
              35.73
            ],
            [
              116.99,
              35.6
            ],
            [
              118.3,
              36.82
            ],
            [
              116.36,
              39.89
            ]
          ]
        }
      }
    },
    {
      "id": "map-02-warring-states-seven",
      "packageId": "Goi-145",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Chiến Quốc (475–221 TCN)",
      "titleVi": "Thất Hùng Chiến Quốc",
      "titleEn": "Seven Warring States Territorial Map",
      "titleZh": "战国七雄疆域图",
      "yearRange": "475–221 BCE",
      "boundingBoxLatLng": [
        28.0,
        103.0,
        42.0,
        123.0
      ],
      "waypoints": [
        {
          "nameVi": "Hàm Dương (Tần)",
          "nameZh": "咸阳",
          "lat": 34.34,
          "lng": 108.71,
          "historicalNoteVi": "Kinh đô nước Tần từ thời Tần Hiếu Công sau biến pháp Thương Ưởng, tọa lạc tại vị trí hiểm yếu phía bắc sông Vị."
        },
        {
          "nameVi": "Dĩnh Đô · Giang Lăng (Sở)",
          "nameZh": "郢都",
          "lat": 30.35,
          "lng": 112.19,
          "historicalNoteVi": "Cố đô trọng yếu của nước Sở ở trung lưu Trường Giang, trung tâm kiểm soát lưu vực Hán Thủy và mở rộng xuống Giang Nam."
        },
        {
          "nameVi": "Tân Trịnh (Hàn)",
          "nameZh": "新郑",
          "lat": 34.39,
          "lng": 113.74,
          "historicalNoteVi": "Kinh đô nước Hàn sau khi diệt Trịnh, nằm tại vùng đệm Trung Nguyên chịu áp lực trực diện từ quân Tần qua cửa ải Hàm Cốc."
        },
        {
          "nameVi": "Đại Lương · Khai Phong (Ngụy)",
          "nameZh": "大梁",
          "lat": 34.8,
          "lng": 114.31,
          "historicalNoteVi": "Kinh đô nước Ngụy sau khi dời từ An Ấp về phía đông, kết nối hệ thống kênh đào Hồng Câu phục vụ vận lương và thương mại."
        },
        {
          "nameVi": "Hàm Đan (Triệu)",
          "nameZh": "邯郸",
          "lat": 36.61,
          "lng": 114.49,
          "historicalNoteVi": "Kinh đô nước Triệu dưới chân Thái Hành Sơn, nơi Triệu Vũ Linh Vương cải cách Hồ phục kỵ xạ và xây trường thành phía bắc."
        },
        {
          "nameVi": "Lâm Truy (Tề)",
          "nameZh": "临淄",
          "lat": 36.82,
          "lng": 118.3,
          "historicalNoteVi": "Đô thị phồn thịnh bậc nhất phương đông của Điền Tề, sở hữu học cung Tắc Hạ và nền kinh tế thương nghiệp phát triển cao."
        },
        {
          "nameVi": "Kế Thành (Yên)",
          "nameZh": "蓟城",
          "lat": 39.89,
          "lng": 116.36,
          "historicalNoteVi": "Kinh đô nước Yên tại bình nguyên Bắc Kinh, bàn đạp mở rộng lãnh thổ sang Liêu Tây và bán đảo Liêu Đông."
        }
      ],
      "cartographicSources": [
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 1 (Đàm Kỳ Tương)",
        "Chiến Quốc Sách (Lưu Hướng biên định)",
        "Sử Ký - Lục Quốc Niên Biểu (Tư Mã Thiên)"
      ],
      "historicalShiftVi": "Bước sang thời Chiến Quốc, hàng trăm chư hầu nhỏ thời Xuân Thu bị thôn tính và hợp nhất thành bảy cường quốc lãnh thổ gồm Tần, Sở, Tề, Yên, Triệu, Ngụy và Hàn. Cơ chế phân phong quý tộc nhường chỗ cho mô hình quận huyện tập quyền, biên giới rõ rệt được đánh dấu bằng các đoạn trường thành phòng thủ ở Tề, Sở, Ngụy, Triệu, Yên và Tần. Cán cân địa chính trị chuyển dịch mạnh từ Trung Nguyên sang phương tây sau khi Tần chiếm vùng Ba Thục năm 316 TCN, nắm giữ hậu phương nông nghiệp dồi dào để lần lượt phá vỡ liên minh Hợp Tung của sáu nước phương đông.",
      "historicalShiftEn": "During the Warring States era, hundreds of fragmented Spring and Autumn polities consolidated into seven centralized territorial kingdoms: Qin, Chu, Qi, Yan, Zhao, Wei, and Han. Hereditary aristocratic fiefs gave way to bureaucratic commanderies and counties, while linear frontier walls demarcated militarized borders across northern plains and mountain passes. Geopolitical leverage shifted decisively westward after Qin annexed the Sichuan basin in 316 BCE, securing an agricultural rear base that enabled systematic encirclement of the six eastern states.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-02-warring-states-seven",
          "category": "dynasty-atlas",
          "titleEn": "Seven Warring States Territorial Map"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              108.71,
              34.34
            ],
            [
              112.19,
              30.35
            ],
            [
              113.74,
              34.39
            ],
            [
              114.31,
              34.8
            ],
            [
              114.49,
              36.61
            ],
            [
              118.3,
              36.82
            ],
            [
              116.36,
              39.89
            ]
          ]
        }
      }
    },
    {
      "id": "map-03-qin-36-commanderies",
      "packageId": "Goi-145",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nhà Tần (221–207 TCN)",
      "titleVi": "Tần Thủy Hoàng 36 Quận",
      "titleEn": "Qin Dynasty Thirty-Six Commanderies",
      "titleZh": "秦三十六郡图",
      "yearRange": "221–207 BCE",
      "boundingBoxLatLng": [
        21.0,
        102.0,
        42.5,
        125.0
      ],
      "waypoints": [
        {
          "nameVi": "Hàm Dương · Nội Sử",
          "nameZh": "咸阳",
          "lat": 34.34,
          "lng": 108.71,
          "historicalNoteVi": "Đế đô trung ương trực thuộc quan Nội Sử, đầu mối của toàn bộ mạng lưới Trì đạo tỏa đi các quận trên khắp đế chế."
        },
        {
          "nameVi": "Cửu Nguyên Quận (Bao Đầu)",
          "nameZh": "九原郡",
          "lat": 40.66,
          "lng": 109.84,
          "historicalNoteVi": "Trọng trấn biên giới phía bắc tại khu vực Hà Sáo do Mông Điềm thiết lập, điểm cuối tuyến Tần Trực Đạo nối thẳng từ Hàm Dương."
        },
        {
          "nameVi": "Liêu Đông Quận (Liêu Dương)",
          "nameZh": "辽东郡",
          "lat": 41.27,
          "lng": 123.17,
          "historicalNoteVi": "Quận cực đông bắc của đế chế Tần, kết nối đoạn Trường Thành phía đông nhằm kiểm soát lưu vực Liêu Hà."
        },
        {
          "nameVi": "Lang Nha Quận",
          "nameZh": "琅邪郡",
          "lat": 35.64,
          "lng": 119.89,
          "historicalNoteVi": "Quận ven biển Hoàng Hải nơi Tần Thủy Hoàng cho khắc bia Lang Nha Đài ca ngợi công cuộc thống nhất đo lường và văn tự."
        },
        {
          "nameVi": "Hội Kê Quận (Tô Châu)",
          "nameZh": "会稽郡",
          "lat": 31.3,
          "lng": 120.62,
          "historicalNoteVi": "Quận quản lý toàn bộ vùng hạ lưu Trường Giang và Chiết Giang, đặt trị sở tại huyện Ngô."
        },
        {
          "nameVi": "Thục Quận (Thành Đô)",
          "nameZh": "蜀郡",
          "lat": 30.66,
          "lng": 104.06,
          "historicalNoteVi": "Quận trọng điểm vùng tây nam hưởng lợi từ công trình thủy lợi Đô Giang Yển, bảo đảm lương thảo cho chiến dịch nam tiến."
        },
        {
          "nameVi": "Nam Hải Quận (Phiên Ngung)",
          "nameZh": "南海郡",
          "lat": 23.13,
          "lng": 113.26,
          "historicalNoteVi": "Một trong ba quận Lĩnh Nam (Nam Hải, Quế Lâm, Tượng Quận) được lập sau năm 214 TCN khi đào xong kênh Linh Cừ."
        }
      ],
      "cartographicSources": [
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 2 (Đàm Kỳ Tương)",
        "Sử Ký - Tần Thủy Hoàng Bản Kỷ (Tư Mã Thiên)",
        "Lý Gia Giản (Thẻ tre nhà Tần phát hiện tại Hồ Nam)"
      ],
      "historicalShiftVi": "Năm 221 TCN, Tần Thủy Hoàng bãi bỏ hoàn toàn chế độ phân phong, áp dụng thống nhất thể chế quận huyện gồm 36 quận ban đầu và mở rộng lên hơn 40 quận sau chiến dịch bình định Lĩnh Nam và Hà Sáo. Mỗi quận đều có Quận thủ lo hành chính, Quận úy nắm quân sự và Giám ngự sử thanh tra trực tiếp từ Hàm Dương. Hệ thống Trì đạo, Trực đạo, kênh Linh Cừ và Vạn Lý Trường Thành nối liền các bức tường cũ đã định hình khung không gian hành chính tập quyền đầu tiên trên quy mô toàn Đông Á lục địa.",
      "historicalShiftEn": "In 221 BCE, Qin Shi Huang abolished hereditary enfeoffment and imposed a uniform commandery-county hierarchy, starting with thirty-six commanderies and expanding past forty after campaigns into the Ordos loop and Lingnan. Each commandery divided civil administration, military command, and imperial inspection among three court-appointed officials reporting directly to Xianyang. Imperial highways, the Direct Road, the Lingqu Canal, and the linked northern Great Wall integrated diverse regional basins into a single centralized administrative geography.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-03-qin-36-commanderies",
          "category": "dynasty-atlas",
          "titleEn": "Qin Dynasty Thirty-Six Commanderies"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              108.71,
              34.34
            ],
            [
              109.84,
              40.66
            ],
            [
              123.17,
              41.27
            ],
            [
              119.89,
              35.64
            ],
            [
              120.62,
              31.3
            ],
            [
              104.06,
              30.66
            ],
            [
              113.26,
              23.13
            ]
          ]
        }
      }
    },
    {
      "id": "map-04-western-han-hexi",
      "packageId": "Goi-145",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Tây Hán (202 TCN – 8 CN)",
      "titleVi": "Tây Hán & Hành lang Hà Tây Tứ Quận",
      "titleEn": "Western Han and the Four Hexi Commanderies",
      "titleZh": "西汉河西四郡图",
      "yearRange": "202 BCE–8 CE",
      "boundingBoxLatLng": [
        33.0,
        82.0,
        43.0,
        111.0
      ],
      "waypoints": [
        {
          "nameVi": "Trường An",
          "nameZh": "长安",
          "lat": 34.3,
          "lng": 108.87,
          "historicalNoteVi": "Kinh đô đế chế Tây Hán ở đồng bằng Quan Trung, điểm khởi phát phía đông của Con đường Tơ lụa lục địa."
        },
        {
          "nameVi": "Vũ Uy Quận (Lương Châu)",
          "nameZh": "武威郡",
          "lat": 37.93,
          "lng": 102.64,
          "historicalNoteVi": "Quận cửa ngõ phía đông Hành lang Hà Tây, lập sau chiến thắng của Hoắc Khứ Bệnh trước Hung Nô năm 121 TCN."
        },
        {
          "nameVi": "Trương Dịch Quận",
          "nameZh": "张掖郡",
          "lat": 38.93,
          "lng": 100.45,
          "historicalNoteVi": "Trung tâm đồn điền nông nghiệp giữa dãy Kỳ Liên Sơn và sa mạc Ba Đan Cát Lâm, bảo đảm hậu cần quân sự Tây Bắc."
        },
        {
          "nameVi": "Tửu Tuyền Quận",
          "nameZh": "酒泉郡",
          "lat": 39.74,
          "lng": 98.5,
          "historicalNoteVi": "Đồn trấn chiến lược nối liền hệ thống phong hỏa đài dọc Trường Thành nhà Hán kéo dài về phía tây."
        },
        {
          "nameVi": "Đôn Hoàng Quận",
          "nameZh": "敦煌郡",
          "lat": 40.14,
          "lng": 94.66,
          "historicalNoteVi": "Quận cực tây của Hành lang Hà Tây, điểm hội tụ của hai nhánh nam bắc đi vòng quanh lòng chảo Tarim."
        },
        {
          "nameVi": "Ngọc Môn Quan",
          "nameZh": "玉门关",
          "lat": 40.35,
          "lng": 93.86,
          "historicalNoteVi": "Cửa ải kiểm soát thương đoàn ngọc bích, tơ lụa và sứ giả từ Tây Vực tiến vào lãnh thổ nội địa nhà Hán."
        },
        {
          "nameVi": "Tây Vực Đô Hộ Phủ · Ô Lũy",
          "nameZh": "西域都护府",
          "lat": 41.78,
          "lng": 84.25,
          "historicalNoteVi": "Cơ quan quân chính cao nhất do Hán Tuyên Đế lập năm 60 TCN tại Tân Cương, xác lập quyền quản hạt chính thức lên 36 nước Tây Vực."
        }
      ],
      "cartographicSources": [
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 2 (Đàm Kỳ Tương)",
        "Hán Thư - Địa Lý Chí và Tây Vực Truyện (Ban Cố)",
        "Cư Diên Hán Giản và Đôn Hoàng Hán Giản"
      ],
      "historicalShiftVi": "Dưới thời Hán Vũ Đế, chuỗi chiến dịch đánh bật Hung Nô khỏi lưu vực Hoàng Hà thượng du và Hành lang Hà Tây từ năm 121 đến 111 TCN đã mở ra cục diện địa chính trị hoàn toàn mới cho Tây Hán. Triều đình lần lượt thiết lập Hà Tây Tứ Quận gồm Vũ Uy, Trương Dịch, Tửu Tuyền và Đôn Hoàng, di dân khai khẩn đồn điền và kéo dài tuyến Trường Thành tới Ngọc Môn Quan cùng Dương Quan. Việc thành lập Tây Vực Đô Hộ Phủ năm 60 TCN đã cắt đứt liên kết giữa Hung Nô với tộc Khương, đồng thời thông suốt trục giao thương Á-Âu.",
      "historicalShiftEn": "Under Emperor Wu of Han, military campaigns between 121 and 111 BCE expelled Xiongnu forces from the Hexi Corridor and reshaped the northwestern frontier of the Western Han Empire. The imperial court established four strategic commanderies—Wuwei, Zhangye, Jiuquan, and Dunhuang—settling agricultural colonies and extending watchtower walls to Yumenguan and Yangguan. Creating the Protectorate of the Western Regions in 60 BCE severed Xiongnu-Qiang alliances and secured direct overland corridors linking Chang'an with Central Asia.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-04-western-han-hexi",
          "category": "dynasty-atlas",
          "titleEn": "Western Han and the Four Hexi Commanderies"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              108.87,
              34.3
            ],
            [
              102.64,
              37.93
            ],
            [
              100.45,
              38.93
            ],
            [
              98.5,
              39.74
            ],
            [
              94.66,
              40.14
            ],
            [
              93.86,
              40.35
            ],
            [
              84.25,
              41.78
            ]
          ]
        }
      }
    },
    {
      "id": "map-05-nanyue-kingdom",
      "packageId": "Goi-145",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nam Việt (204–111 TCN)",
      "titleVi": "Nam Việt Quốc Triệu Đà – Phiên Ngung đến Giao Chỉ",
      "titleEn": "Nanyue Kingdom from Panyu to Jiaozhi",
      "titleZh": "南越国疆域图",
      "yearRange": "204–111 BCE",
      "boundingBoxLatLng": [
        18.5,
        104.0,
        26.0,
        116.5
      ],
      "waypoints": [
        {
          "nameVi": "Phiên Ngung (Quảng Châu)",
          "nameZh": "番禺",
          "lat": 23.13,
          "lng": 113.26,
          "historicalNoteVi": "Kinh đô vương quốc Nam Việt do Triệu Đà xây dựng trên châu thổ Châu Giang, nơi khảo cổ phát hiện cung điện và lăng Nam Việt Vương."
        },
        {
          "nameVi": "Mai Quan · Nam Lĩnh",
          "nameZh": "梅关",
          "lat": 25.33,
          "lng": 114.37,
          "historicalNoteVi": "Cửa ải hiểm yếu trên dãy Ngũ Lĩnh ngăn cách lãnh thổ Nam Việt với Trường Sa Quốc và nội địa Tây Hán."
        },
        {
          "nameVi": "Bố Sơn · Quế Lâm Quận (Quý Cảng)",
          "nameZh": "布山",
          "lat": 23.1,
          "lng": 109.6,
          "historicalNoteVi": "Trọng trấn lưu vực Tây Giang kiểm soát tuyến thủy đạo nối Quảng Đông với vùng Quảng Tây và Vân Quý."
        },
        {
          "nameVi": "Hợp Phố",
          "nameZh": "合浦",
          "lat": 21.66,
          "lng": 109.2,
          "historicalNoteVi": "Thương cảng ven vịnh Bắc Bộ kết nối hoạt động giao thương ngọc trai, hương liệu và thủy sản vùng duyên hải Nam Việt."
        },
        {
          "nameVi": "Cổ Loa · Giao Chỉ",
          "nameZh": "古螺",
          "lat": 21.11,
          "lng": 105.87,
          "historicalNoteVi": "Trung tâm đồng bằng sông Hồng sau khi Triệu Đà sáp nhập Âu Lạc, cai trị gián tiếp qua hệ thống Lạc tướng bản địa và hai sứ giả."
        },
        {
          "nameVi": "Cửu Chân (Thanh Hóa)",
          "nameZh": "九真",
          "lat": 19.81,
          "lng": 105.78,
          "historicalNoteVi": "Vùng đất cực nam của Nam Việt trải dọc lưu vực sông Mã và sông Chu, giàu nông nghiệp lúa nước và lâm sản quý."
        }
      ],
      "cartographicSources": [
        "Sử Ký - Nam Việt Liệt Truyện (Tư Mã Thiên)",
        "Đại Việt Sử Ký Toàn Thư - Ngoại Kỷ (Ngô Sĩ Liên)",
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 2 (Đàm Kỳ Tương)"
      ],
      "historicalShiftVi": "Lợi dụng lúc nhà Tần sụp đổ năm 204 TCN, Triệu Đà phong tỏa các cửa ải Ngũ Lĩnh, hợp nhất ba quận Nam Hải, Quế Lâm, Tượng Quận và sáp nhập lãnh thổ Âu Lạc để lập nước Nam Việt đóng đô tại Phiên Ngung. Cương vực Nam Việt kéo dài từ phía nam dãy Ngũ Lĩnh xuyên qua Quảng Đông, Quảng Tây tới tận đồng bằng sông Hồng và vùng Thanh Nghệ thuộc hai quận Giao Chỉ, Cửu Chân. Triệu Đà duy trì cơ chế hòa tập Bách Việt kết hợp hành chính quận huyện với quyền tự trị của Lạc tướng địa phương, cho đến khi Hán Vũ Đế cử năm đạo quân thủy bộ diệt Nam Việt năm 111 TCN.",
      "historicalShiftEn": "Capitalizing on the collapse of the Qin dynasty in 204 BCE, Zhao Tuo sealed the Nanling mountain passes, unified the southern commanderies, and absorbed Au Lac to establish the Kingdom of Nanyue from his capital at Panyu. Nanyue territory stretched from the Nanling watershed across Guangdong and Guangxi into the Red River and Ma River deltas of Jiaozhi and Jiuzhen. Zhao Tuo blended Qin administrative commanderies with indirect rule through local Lac lords until Emperor Wu of Han dispatched five armies to annex the kingdom in 111 BCE.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-05-nanyue-kingdom",
          "category": "dynasty-atlas",
          "titleEn": "Nanyue Kingdom from Panyu to Jiaozhi"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              113.26,
              23.13
            ],
            [
              114.37,
              25.33
            ],
            [
              109.6,
              23.1
            ],
            [
              109.2,
              21.66
            ],
            [
              105.87,
              21.11
            ],
            [
              105.78,
              19.81
            ]
          ]
        }
      }
    },
    {
      "id": "map-06-eastern-han-jiaozhi",
      "packageId": "Goi-145",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Đông Hán (25–220 CN)",
      "titleVi": "Đông Hán Giao Chỉ Bộ & Lĩnh Nam",
      "titleEn": "Eastern Han Jiaozhi Circuit and Lingnan",
      "titleZh": "东汉交趾刺史部图",
      "yearRange": "25–220 CE",
      "boundingBoxLatLng": [
        15.5,
        104.0,
        35.5,
        117.0
      ],
      "waypoints": [
        {
          "nameVi": "Lạc Dương",
          "nameZh": "洛阳",
          "lat": 34.73,
          "lng": 112.6,
          "historicalNoteVi": "Kinh đô đế chế Đông Hán, nơi triều đình ban hành lệnh cử Mã Viện nam chinh sau khởi nghĩa Hai Bà Trưng năm 40–43 CN."
        },
        {
          "nameVi": "Quảng Tín · Thương Ngô Quận (Ngô Châu)",
          "nameZh": "广信",
          "lat": 23.48,
          "lng": 111.28,
          "historicalNoteVi": "Trị sở chính thức của Thứ sử bộ Giao Chỉ thời Đông Hán, nằm tại giao điểm sông Quế Giang và sông Tầm Giang."
        },
        {
          "nameVi": "Nam Hải Quận (Phiên Ngung)",
          "nameZh": "南海郡",
          "lat": 23.13,
          "lng": 113.26,
          "historicalNoteVi": "Trung tâm kinh tế và hàng hải phía đông của Giao Chỉ Bộ, đầu mối tiếp nhận thuyền buôn từ Nam Hải."
        },
        {
          "nameVi": "Hợp Phố Quận",
          "nameZh": "合浦郡",
          "lat": 21.66,
          "lng": 109.2,
          "historicalNoteVi": "Cửa biển trọng yếu trên tuyến hàng hải cổ nối Lĩnh Nam với bán đảo Mã Lai và Ấn Độ Dương."
        },
        {
          "nameVi": "Long Biên · Giao Chỉ Quận",
          "nameZh": "龙编",
          "lat": 21.18,
          "lng": 106.07,
          "historicalNoteVi": "Trị sở quận Giao Chỉ tại lưu vực sông Đuống và sông Cầu, nơi Sĩ Nhiếp cai quản cuối thời Đông Hán."
        },
        {
          "nameVi": "Nhật Nam Quận",
          "nameZh": "日南郡",
          "lat": 16.75,
          "lng": 107.18,
          "historicalNoteVi": "Quận cực nam của đế chế Đông Hán tại miền Trung Việt Nam, nơi nhân dân huyện Tượng Lâm nổi dậy lập nước Lâm Ấp năm 192 CN."
        }
      ],
      "cartographicSources": [
        "Hậu Hán Thư - Quận Quốc Chí (Phạm Diệp)",
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 2 (Đàm Kỳ Tương)",
        "Thủy Kinh Chú - Diệp Du Hà (Lịch Đạo Nguyên)"
      ],
      "historicalShiftVi": "Trong hệ thống 13 châu bộ giám sát của nhà Đông Hán, Giao Chỉ Thứ sử bộ quản hạt toàn bộ vùng Lĩnh Nam và Bắc – Trung Bộ Việt Nam gồm bảy quận: Nam Hải, Thương Ngô, Uất Lâm, Hợp Phố, Giao Chỉ, Cửu Chân và Nhật Nam. Sau cuộc khởi nghĩa Hai Bà Trưng năm 40–43 CN, triều đình Đông Hán xóa bỏ cơ chế Lạc tướng cha truyền con nối, siết chặt quản trị trực tiếp xuống cấp huyện và chuyển trị sở Thứ sử về Quảng Tín rồi sau đó về Long Biên. Năm 192 CN, cuộc nổi dậy tại Tượng Lâm lập nên nước Lâm Ấp làm thu hẹp biên giới cực nam của Giao Châu.",
      "historicalShiftEn": "Within the thirteen regional inspectorates of the Eastern Han dynasty, the Jiaozhi Circuit encompassed seven southern commanderies spanning Lingnan and northern to central Vietnam: Nanhai, Cangwu, Yulin, Hepu, Jiaozhi, Jiuzhen, and Rinan. Following the Trung Sisters uprising in 40 to 43 CE, the Eastern Han court dismantled hereditary Lac lordships, imposed direct county magistrates, and operated regional oversight from Guangxin before shifting southward toward Longbian. In 192 CE, the Xianglin rebellion founded Linyi, permanently contracting the empire's southernmost coastal frontier.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-06-eastern-han-jiaozhi",
          "category": "dynasty-atlas",
          "titleEn": "Eastern Han Jiaozhi Circuit and Lingnan"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              112.6,
              34.73
            ],
            [
              111.28,
              23.48
            ],
            [
              113.26,
              23.13
            ],
            [
              109.2,
              21.66
            ],
            [
              106.07,
              21.18
            ],
            [
              107.18,
              16.75
            ]
          ]
        }
      }
    },
    {
      "id": "map-07-three-kingdoms",
      "packageId": "Goi-145",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Tam Quốc (220–280 CN)",
      "titleVi": "Tam Quốc Phân Tranh Ngụy – Thục – Ngô",
      "titleEn": "Three Kingdoms Territorial Division: Wei, Shu, and Wu",
      "titleZh": "三国鼎立疆域图",
      "yearRange": "220–280 CE",
      "boundingBoxLatLng": [
        21.0,
        101.0,
        41.5,
        123.0
      ],
      "waypoints": [
        {
          "nameVi": "Lạc Dương (Tào Ngụy)",
          "nameZh": "洛阳",
          "lat": 34.73,
          "lng": 112.6,
          "historicalNoteVi": "Kinh đô chính thức của nhà Tào Ngụy, kiểm soát toàn bộ lưu vực Hoàng Hà và hơn hai phần ba dân số đương thời."
        },
        {
          "nameVi": "Hứa Xương (Tào Ngụy)",
          "nameZh": "许昌",
          "lat": 34.04,
          "lng": 113.85,
          "historicalNoteVi": "Căn cứ đồn điền quân sự và hành chính trọng yếu do Tào Tháo gây dựng ở Hà Nam trước khi Tào Phi lên ngôi."
        },
        {
          "nameVi": "Hợp Phì (Tuyến Ngụy – Ngô)",
          "nameZh": "合肥",
          "lat": 31.82,
          "lng": 117.23,
          "historicalNoteVi": "Pháo đài tiền tiêu của Tào Ngụy bên bờ bắc Hoài Hà, nơi diễn ra nhiều chiến dịch giằng co ác liệt với thủy quân Đông Ngô."
        },
        {
          "nameVi": "Kiến Nghiệp · Nam Kinh (Đông Ngô)",
          "nameZh": "建业",
          "lat": 32.06,
          "lng": 118.79,
          "historicalNoteVi": "Kinh đô nhà Đông Ngô bên bờ nam Trường Giang, mở đầu kỷ nguyên phát triển kinh tế và đô thị hóa mạnh mẽ tại Giang Nam."
        },
        {
          "nameVi": "Kinh Châu · Giang Lăng",
          "nameZh": "荆州",
          "lat": 30.35,
          "lng": 112.19,
          "historicalNoteVi": "Bản lề chiến lược ở trung lưu Trường Giang, tranh chấp quyết liệt giữa ba nước từ trận Xích Bích đến chiến dịch Phàn Thành."
        },
        {
          "nameVi": "Hán Trung",
          "nameZh": "汉中",
          "lat": 33.07,
          "lng": 107.03,
          "historicalNoteVi": "Cửa ngõ bắc phạt của Gia Cát Lượng giữa dãy Tần Lĩnh và Đại Ba Sơn, chốt phòng thủ sinh tử của nhà Thục Hán."
        },
        {
          "nameVi": "Thành Đô (Thục Hán)",
          "nameZh": "成都",
          "lat": 30.66,
          "lng": 104.06,
          "historicalNoteVi": "Kinh đô Thục Hán trong lòng chảo Tứ Xuyên, trung tâm sản xuất gấm Thục và điều phối khai thác vùng Nam Trung."
        }
      ],
      "cartographicSources": [
        "Tam Quốc Chí (Trần Thọ, Bùi Tùng Chi chú)",
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 3 (Đàm Kỳ Tương)",
        "Tư Trị Thông Giám - Ngụy Kỷ (Tư Mã Quang)"
      ],
      "historicalShiftVi": "Sau trận Xích Bích năm 208 CN, cục diện chia ba thiên hạ hình thành ổn định suốt sáu thập kỷ giữa Tào Ngụy ở Hoa Bắc, Thục Hán ở Ba Thục – Hán Trung và Đông Ngô tại Giang Đông – Lĩnh Nam. Địa hình tự nhiên định đoạt ranh giới quân sự: dãy Tần Lĩnh phân cách Ngụy với Thục, còn tuyến Hoài Hà và Trường Giang làm chiến tuyến giữa Ngụy và Ngô. Chính quyền Thục và Ngô đẩy mạnh khai phá vùng Nam Trung, Sơn Việt và Giao Châu, tạo ra sự dịch chuyển dân cư cùng trọng tâm kinh tế dài hạn về phía nam Trường Giang.",
      "historicalShiftEn": "After the Battle of Red Cliffs in 208 CE, China divided for six decades into three competing regimes: Cao Wei across the North China Plain, Shu Han in Sichuan and Hanzhong, and Eastern Wu across the lower Yangtze and Lingnan. Physical geography dictated military front lines along the Qinling Mountains in the west and the Huai and Yangtze rivers in the east. Both Shu and Wu intensified agricultural settlement and administrative integration across southwestern highlands and southeastern river valleys, accelerating the long-term demographic shift toward southern China.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-07-three-kingdoms",
          "category": "dynasty-atlas",
          "titleEn": "Three Kingdoms Territorial Division: Wei, Shu, and Wu"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              112.6,
              34.73
            ],
            [
              113.85,
              34.04
            ],
            [
              117.23,
              31.82
            ],
            [
              118.79,
              32.06
            ],
            [
              112.19,
              30.35
            ],
            [
              107.03,
              33.07
            ],
            [
              104.06,
              30.66
            ]
          ]
        }
      }
    },
    {
      "id": "map-08-western-jin-eight-princes",
      "packageId": "Goi-145",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Tây Tấn (266–316 CN)",
      "titleVi": "Tây Tấn Thống Nhất & Loạn Bát Vương",
      "titleEn": "Western Jin Unification and War of the Eight Princes",
      "titleZh": "西晋疆域与八王之乱图",
      "yearRange": "266–316 CE",
      "boundingBoxLatLng": [
        21.0,
        96.0,
        42.0,
        124.0
      ],
      "waypoints": [
        {
          "nameVi": "Lạc Dương",
          "nameZh": "洛阳",
          "lat": 34.73,
          "lng": 112.6,
          "historicalNoteVi": "Kinh đô nhà Tây Tấn sau khi Tư Mã Viêm thống nhất ba nước năm 280 CN, đồng thời là tâm điểm giao tranh đẫm máu của Loạn Bát Vương."
        },
        {
          "nameVi": "Trường An",
          "nameZh": "长安",
          "lat": 34.3,
          "lng": 108.87,
          "historicalNoteVi": "Căn cứ quân sự vùng Quan Trung của Hà Gian Vương Tư Mã Ngung, nơi Tây Tấn Mẫn Đế cầm cự lần cuối trước khi đầu hàng Hán Triệu năm 316."
        },
        {
          "nameVi": "Nghiệp Thành",
          "nameZh": "邺城",
          "lat": 36.26,
          "lng": 114.62,
          "historicalNoteVi": "Trọng trấn phía bắc Hoàng Hà do Thành Đô Vương Tư Mã Dĩnh nắm giữ, điểm tập kết lực lượng trong nội chiến hoàng tộc."
        },
        {
          "nameVi": "Tấn Dương (Thái Nguyên)",
          "nameZh": "晋阳",
          "lat": 37.72,
          "lng": 112.45,
          "historicalNoteVi": "Trị sở Tinh Châu nơi các bộ tộc Hung Nô nội phụ định cư dày đặc, trở thành bàn đạp để Lưu Uyên khởi binh lập nước Hán năm 304."
        },
        {
          "nameVi": "Thành Đô (Ích Châu)",
          "nameZh": "成都",
          "lat": 30.66,
          "lng": 104.06,
          "historicalNoteVi": "Nơi lưu dân tộc Đê do Lý Hùng lãnh đạo tách khỏi Tây Tấn lập nước Thành Hán năm 304, mở đầu thời kỳ Ngũ Hồ Thập Lục Quốc."
        },
        {
          "nameVi": "Kiến Nghiệp (Giang Đông)",
          "nameZh": "建业",
          "lat": 32.06,
          "lng": 118.79,
          "historicalNoteVi": "Điểm tập kết của đại gia tộc sĩ tộc phương bắc di cư xuống phía nam trong biến cố Y Quan Nam Độ, chuẩn bị cho sự ra đời của Đông Tấn."
        }
      ],
      "cartographicSources": [
        "Tấn Thư - Địa Lý Chí và Bát Vương Liệt Truyện (Phòng Huyền Linh chủ biên)",
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 3 (Đàm Kỳ Tương)",
        "Tư Trị Thông Giám - Tấn Kỷ (Tư Mã Quang)"
      ],
      "historicalShiftVi": "Tây Tấn tái thống nhất toàn bộ lãnh thổ Trung Nguyên và Giang Nam năm 280 CN sau khi diệt Đông Ngô, thiết lập lại 19 châu trên quy mô rộng lớn. Tuy nhiên, chính sách phân phong thân vương họ Tư Mã nắm binh quyền tại các trọng trấn như Trường An, Nghiệp Thành, Hứa Xương đã châm ngòi cho Loạn Bát Vương kéo dài từ năm 291 đến 306 CN. Nội chiến làm kiệt quệ quân đội chính quy, tạo điều kiện cho năm tộc Ngũ Hồ (Hung Nô, Tiên Ti, Yết, Đê, Khương) đang cư trú tại Quan Trung và Sơn Tây trỗi dậy, dẫn tới biến cố Vĩnh Gia năm 311 và làn sóng di cư lớn xuống Giang Nam.",
      "historicalShiftEn": "The Western Jin dynasty briefly reunified China in 280 CE after conquering Eastern Wu, reorganizing the realm into nineteen provinces. Yet granting autonomous military commands to imperial Sima princes at Chang'an, Ye, and Xuchang triggered the devastating War of the Eight Princes from 291 to 306 CE. This fratricidal conflict exhausted Jin armies and enabled resettled northern pastoral groups across Shanxi and Guanzhong to seize the Yellow River heartland, culminating in the Disaster of Yongjia in 311 CE and mass migration southward.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-08-western-jin-eight-princes",
          "category": "dynasty-atlas",
          "titleEn": "Western Jin Unification and War of the Eight Princes"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              112.6,
              34.73
            ],
            [
              108.87,
              34.3
            ],
            [
              114.62,
              36.26
            ],
            [
              112.45,
              37.72
            ],
            [
              104.06,
              30.66
            ],
            [
              118.79,
              32.06
            ]
          ]
        }
      }
    },
    {
      "id": "map-09-tang-ten-circuits",
      "packageId": "Goi-146",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nhà Đường (618–907 CN)",
      "titleVi": "Thập Đạo Thời Đường & Tiết Độ Sứ",
      "titleEn": "Tang Dynasty Ten Circuits and Frontier Military Commissioners",
      "titleZh": "唐贞观十道图",
      "yearRange": "627–755 CE",
      "boundingBoxLatLng": [
        18.0,
        80.0,
        44.0,
        125.0
      ],
      "waypoints": [
        {
          "nameVi": "Trường An · Quan Nội Đạo",
          "nameZh": "长安",
          "lat": 34.26,
          "lng": 108.94,
          "historicalNoteVi": "Đô thành quốc tế triệu dân của Đại Đường, trung tâm điều phối hành chính của Thập Đạo thời Trinh Quán."
        },
        {
          "nameVi": "Lạc Dương · Hà Nam Đạo",
          "nameZh": "洛阳",
          "lat": 34.62,
          "lng": 112.45,
          "historicalNoteVi": "Đông đô nhà Đường và trạm trung chuyển lương thực tối quan trọng từ Đại Vận Hà sang Quan Trung."
        },
        {
          "nameVi": "Dương Châu · Hoài Nam Đạo",
          "nameZh": "扬州",
          "lat": 32.39,
          "lng": 119.41,
          "historicalNoteVi": "Thương cảng phồn vinh nhất dọc Đại Vận Hà, đầu mối thu thuế muối sắt và trung chuyển hàng hóa Giang Nam."
        },
        {
          "nameVi": "Phạm Dương Tiết Độ Sứ (U Châu)",
          "nameZh": "范阳节度使",
          "lat": 39.89,
          "lng": 116.36,
          "historicalNoteVi": "Một trong mười phiên trấn biên thùy trọng yếu nhất thời Khai Nguyên – Thiên Bảo, căn cứ khởi phát loạn An Sử năm 755."
        },
        {
          "nameVi": "Lũng Hữu Tiết Độ Sứ (Thiện Châu)",
          "nameZh": "陇右节度使",
          "lat": 36.48,
          "lng": 102.4,
          "historicalNoteVi": "Phiên trấn biên phòng phía tây ngăn chặn thế lực Thổ Phồn tại hành lang Thanh Hải – Cam Túc."
        },
        {
          "nameVi": "An Tây Đô Hộ Phủ (Quy Tư)",
          "nameZh": "安西都护府",
          "lat": 41.72,
          "lng": 82.96,
          "historicalNoteVi": "Trụ sở An Tây Tứ Trấn tại lòng chảo Tarim, duy trì ảnh hưởng quân sự và thương mại nhà Đường tới Trung Á."
        },
        {
          "nameVi": "Thành Đô · Kiếm Nam Đạo",
          "nameZh": "成都",
          "lat": 30.66,
          "lng": 104.06,
          "historicalNoteVi": "Trung tâm Kiếm Nam Tiết Độ Sứ đối ứng với Nam Chiếu và Thổ Phồn, nơi Đường Huyền Tông lánh nạn năm 756."
        }
      ],
      "cartographicSources": [
        "Nguyên Hòa Quận Huyện Đồ Chí (Lý Cát Phủ)",
        "Cựu Đường Thư và Tân Đường Thư - Địa Lý Chí",
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 5 (Đàm Kỳ Tương)"
      ],
      "historicalShiftVi": "Năm 627, Đường Thái Tông dựa theo sơn xuyên tự nhiên chia toàn quốc thành Thập Đạo giám sát gồm Quan Nội, Hà Nam, Hà Đông, Hà Bắc, Sơn Nam, Lũng Hữu, Hoài Nam, Giang Nam, Kiếm Nam và Lĩnh Nam, đến năm 733 Đường Huyền Tông mở rộng thành 15 đạo. Song song đó, việc thiết lập mười Tiết độ sứ dọc biên cương từ Bình Lư, Phạm Dương đến An Tây đã tập trung binh quyền, tài chính và nhân sự vào tay tướng lĩnh địa phương. Sau loạn An Sử năm 755, cơ chế phiên trấn lan rộng vào nội địa, biến bản đồ hành chính Đại Đường từ tập quyền cao độ sang trạng thái cát cứ nửa độc lập.",
      "historicalShiftEn": "In 627 CE, Emperor Taizong divided the Tang Empire along natural river and mountain boundaries into ten inspection circuits, later expanded to fifteen circuits under Emperor Xuanzong in 733. Concurrently, the court established ten frontier military commissioners (jiedushi) from Pinglu and Fanyang to Anxi, concentrating troops, tax revenue, and civil appointments in regional hands. After the An Lushan Rebellion erupted in 755, autonomous military provinces proliferated across the interior, transforming Tang geography from centralized oversight into fragmented regional warlordism.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-09-tang-ten-circuits",
          "category": "dynasty-atlas",
          "titleEn": "Tang Dynasty Ten Circuits and Frontier Military Commissioners"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              108.94,
              34.26
            ],
            [
              112.45,
              34.62
            ],
            [
              119.41,
              32.39
            ],
            [
              116.36,
              39.89
            ],
            [
              102.4,
              36.48
            ],
            [
              82.96,
              41.72
            ],
            [
              104.06,
              30.66
            ]
          ]
        }
      }
    },
    {
      "id": "map-10-five-dynasties-ten-kingdoms",
      "packageId": "Goi-146",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Ngũ Đại Thập Quốc (907–960 CN)",
      "titleVi": "Ngũ Đại Thập Quốc",
      "titleEn": "Five Dynasties and Ten Kingdoms Political Map",
      "titleZh": "五代十国形势图",
      "yearRange": "907–960 CE",
      "boundingBoxLatLng": [
        21.0,
        101.0,
        41.0,
        123.0
      ],
      "waypoints": [
        {
          "nameVi": "Biện Kinh · Khai Phong",
          "nameZh": "汴京",
          "lat": 34.8,
          "lng": 114.31,
          "historicalNoteVi": "Kinh đô của bốn triều Hậu Lương, Hậu Tấn, Hậu Hán và Hậu Chu nhờ vị trí giao cắt chiến lược giữa Hoàng Hà và Biện Hà."
        },
        {
          "nameVi": "Lạc Dương",
          "nameZh": "洛阳",
          "lat": 34.62,
          "lng": 112.45,
          "historicalNoteVi": "Kinh đô nhà Hậu Đường của Lý Tồn Úc, đánh dấu bước chuyển dịch cuối cùng của trung tâm chính trị Hoa Bắc về phía đông."
        },
        {
          "nameVi": "Tấn Dương · Bắc Hán",
          "nameZh": "晋阳",
          "lat": 37.72,
          "lng": 112.45,
          "historicalNoteVi": "Thành trì kiên cố duy nhất của Thập Quốc ở phương bắc (Bắc Hán), dựa vào liên minh với nhà Liêu Khiết Đan để chống Trung Nguyên."
        },
        {
          "nameVi": "Kim Lăng · Nam Đường (Nam Kinh)",
          "nameZh": "金陵",
          "lat": 32.06,
          "lng": 118.79,
          "historicalNoteVi": "Đô thành của vương quốc Nam Đường hùng mạnh nhất miền nam, bảo lưu tinh hoa học thuật, hội họa và từ khúc thời vãn Đường."
        },
        {
          "nameVi": "Hàng Châu · Ngô Việt",
          "nameZh": "杭州",
          "lat": 30.27,
          "lng": 120.15,
          "historicalNoteVi": "Kinh đô nước Ngô Việt họ Tiền, nổi tiếng với công trình đê biển Tiền Đường và chính sách bảo cảnh an dân suốt bảy thập kỷ."
        },
        {
          "nameVi": "Thành Đô · Tiền Thục và Hậu Thục",
          "nameZh": "成都",
          "lat": 30.66,
          "lng": 104.06,
          "historicalNoteVi": "Trung tâm bình ổn tại bồn địa Tứ Xuyên, nơi kỹ thuật in khắc bản gỗ và kinh tế tơ lụa đạt bước tiến lớn."
        },
        {
          "nameVi": "Quảng Châu · Nam Hán",
          "nameZh": "广州",
          "lat": 23.13,
          "lng": 113.26,
          "historicalNoteVi": "Kinh đô nước Nam Hán kiểm soát vùng Lĩnh Nam và hải cảng Nam Hải, thất bại trong chiến dịch đánh Giao Châu năm 938 trên sông Bạch Đằng."
        }
      ],
      "cartographicSources": [
        "Cựu Ngũ Đại Sử (Tiết Cư Chính) và Tân Ngũ Đại Sử (Âu Dương Tu)",
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 5 (Đàm Kỳ Tương)",
        "Thập Quốc Xuân Thu (Ngô Nhậm Thần)"
      ],
      "historicalShiftVi": "Khi nhà Đường diệt vong năm 907, phiên trấn cát cứ chuyển hóa thành năm triều đại kế tiếp nhau tại lưu vực Hoàng Hà (Hậu Lương, Hậu Đường, Hậu Tấn, Hậu Hán, Hậu Chu) cùng mười chính quyền địa phương tập trung chủ yếu ở miền nam và Sơn Tây. Trục kinh đô Hoa Bắc rời hẳn Trường An về Biện Kinh để bám sát tuyến vận lương Đại Vận Hà. Năm 936, Thạch Kính Đường cắt Yên Vân Thập Lục Châu cho Khiết Đan, làm mất tuyến phòng thủ tự nhiên vùng Yên Sơn suốt bốn thế kỷ, trong khi các nước phương nam như Ngô Việt, Nam Đường và Thục lại duy trì hòa bình tương đối và thúc đẩy kinh tế Giang Nam vượt trội.",
      "historicalShiftEn": "Following the Tang collapse in 907 CE, regional military provinces crystallized into five successive northern dynasties on the Yellow River plain alongside ten regional kingdoms mainly south of the Huai River and in Shanxi. Northern political power permanently abandoned Chang'an for Bianjing (Kaifeng) to remain directly linked to Grand Canal grain shipments. In 936, the cession of the Sixteen Prefectures to the Khitan Liao stripped North China of its natural mountain barrier for four centuries, while southern states like Wuyue, Southern Tang, and Shu fostered commercial and cultural prosperity.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-10-five-dynasties-ten-kingdoms",
          "category": "dynasty-atlas",
          "titleEn": "Five Dynasties and Ten Kingdoms Political Map"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              114.31,
              34.8
            ],
            [
              112.45,
              34.62
            ],
            [
              112.45,
              37.72
            ],
            [
              118.79,
              32.06
            ],
            [
              120.15,
              30.27
            ],
            [
              104.06,
              30.66
            ],
            [
              113.26,
              23.13
            ]
          ]
        }
      }
    },
    {
      "id": "map-11-northern-song-liao-xixia",
      "packageId": "Goi-146",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Bắc Tống – Liêu – Tây Hạ (960–1127 CN)",
      "titleVi": "Bắc Tống – Liêu – Tây Hạ Đỉnh Túc",
      "titleEn": "Northern Song, Liao, and Western Xia Tripartite Balance",
      "titleZh": "北宋辽西夏对峙图",
      "yearRange": "960–1127 CE",
      "boundingBoxLatLng": [
        22.0,
        97.0,
        46.5,
        126.0
      ],
      "waypoints": [
        {
          "nameVi": "Đông Kinh · Biện Lương (Bắc Tống)",
          "nameZh": "东京汴梁",
          "lat": 34.8,
          "lng": 114.31,
          "historicalNoteVi": "Đô thị thương mại không giới nghiêm của Bắc Tống, dựa vào hệ thống Biện Hà để tiếp nhận hàng triệu thạch lương thảo mỗi năm từ Giang Nam."
        },
        {
          "nameVi": "Thiền Châu (Bộc Dương)",
          "nameZh": "澶州",
          "lat": 35.76,
          "lng": 115.03,
          "historicalNoteVi": "Địa điểm ký Minh ước Thiền Uyên năm 1005 giữa Bắc Tống và Liêu, thiết lập hơn một thế kỷ hòa bình cùng hệ thống chợ biên mậu Quyền trường."
        },
        {
          "nameVi": "Nam Kinh Tích Tân Phủ · Yên Kinh (Liêu)",
          "nameZh": "南京析津府",
          "lat": 39.89,
          "lng": 116.36,
          "historicalNoteVi": "Một trong năm kinh đô của nhà Liêu, trung tâm quản trị nông nghiệp và dân cư người Hán tại vùng Yên Vân Thập Lục Châu."
        },
        {
          "nameVi": "Thượng Kinh Lâm Hoàng Phủ (Liêu)",
          "nameZh": "上京临潢府",
          "lat": 43.98,
          "lng": 119.38,
          "historicalNoteVi": "Kinh đô chính trên thảo nguyên Nội Mông của đế chế Liêu Khiết Đan, vận hành cơ chế lưỡng viện Nam diện quan và Bắc diện quan."
        },
        {
          "nameVi": "Hưng Khánh Phủ · Ngân Xuyên (Tây Hạ)",
          "nameZh": "兴庆府",
          "lat": 38.48,
          "lng": 106.23,
          "historicalNoteVi": "Kinh đô vương triều Tây Hạ của người Đảng Hạng do Lý Nguyên Hạo lập năm 1038, kiểm soát đoạn trung lưu Hoàng Hà và Hành lang Hà Tây."
        },
        {
          "nameVi": "Diên Châu · Tuyến phòng thủ Thiểm Tây",
          "nameZh": "延州",
          "lat": 36.59,
          "lng": 109.49,
          "historicalNoteVi": "Pháo đài chiến lược nơi Phạm Trọng Yêm và Thẩm Quát tổ chức phòng tuyến chống kỵ binh Tây Hạ dọc cao nguyên Hoàng Thổ."
        }
      ],
      "cartographicSources": [
        "Tống Sử - Địa Lý Chí (Thoát Thoát chủ biên)",
        "Liêu Sử - Địa Lý Chí và Tây Hạ Thư Sự",
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 6 (Đàm Kỳ Tương)"
      ],
      "historicalShiftVi": "Bắc Tống chấm dứt thời kỳ Ngũ Đại Thập Quốc nhưng đối mặt với trật tự đa cực Đông Á giữa ba đế chế ngang hàng: Bắc Tống ở bình nguyên nông nghiệp, Đại Liêu của người Khiết Đan ở thảo nguyên Đông Bắc và Tây Hạ của người Đảng Hạng tại Hà Tây – Ninh Hạ. Không thu hồi được Yên Vân Thập Lục Châu, Bắc Tống xây dựng vành đai hồ đầm nhân tạo ở Hà Bắc kết hợp Minh ước Thiền Uyên năm 1005 để duy trì ổn định biên giới phía bắc bằng tuế tệ và thương mại biên mậu. Trật tự đỉnh túc này sụp đổ đột ngột sau khi người Nữ Chân lập nhà Kim, liên minh với Tống diệt Liêu rồi tiến xuống phá Biện Kinh năm 1127.",
      "historicalShiftEn": "Northern Song ended the Five Dynasties fragmentation yet operated within a multipolar East Asian diplomatic order alongside the Khitan Liao Empire in Manchuria and Mongolia and the Tangut Western Xia across the Hexi Corridor. Unable to recover the Sixteen Prefectures, Song engineers built defensive waterlogged barriers across Hebei and secured a century of peace through the 1005 Chanyuan Treaty and regulated border markets. This tripartite equilibrium collapsed after the Jurchen Jin dynasty destroyed Liao and swept south to capture Bianjing in 1127.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-11-northern-song-liao-xixia",
          "category": "dynasty-atlas",
          "titleEn": "Northern Song, Liao, and Western Xia Tripartite Balance"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              114.31,
              34.8
            ],
            [
              115.03,
              35.76
            ],
            [
              116.36,
              39.89
            ],
            [
              119.38,
              43.98
            ],
            [
              106.23,
              38.48
            ],
            [
              109.49,
              36.59
            ]
          ]
        }
      }
    },
    {
      "id": "map-12-southern-song-jin",
      "packageId": "Goi-146",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nam Tống – Kim (1127–1279 CN)",
      "titleVi": "Nam Tống – Kim & Chiến tuyến Hoài Hà – Tần Lĩnh",
      "titleEn": "Southern Song and Jin Frontier along the Huai River and Qinling",
      "titleZh": "南宋金绍兴和议界图",
      "yearRange": "1127–1279 CE",
      "boundingBoxLatLng": [
        21.5,
        102.0,
        43.0,
        124.0
      ],
      "waypoints": [
        {
          "nameVi": "Lâm An · Hàng Châu (Nam Tống)",
          "nameZh": "临安",
          "lat": 30.25,
          "lng": 120.16,
          "historicalNoteVi": "Hành tại của nhà Nam Tống nằm cuối Đại Vận Hà và gần vịnh Hàng Châu, phát triển thành trung tâm tài chính tiền giấy và thương nghiệp hàng đầu thế giới thế kỷ XII."
        },
        {
          "nameVi": "Trung Đô · Bắc Kinh (Đại Kim)",
          "nameZh": "中都",
          "lat": 39.88,
          "lng": 116.35,
          "historicalNoteVi": "Kinh đô đế chế Đại Kim từ năm 1153 dưới thời Hoàn Nhan Lượng, đặt nền móng trực tiếp cho địa vị thủ đô phương bắc của Bắc Kinh các triều đại sau."
        },
        {
          "nameVi": "Hoài Hà · Thọ Xuân",
          "nameZh": "淮河寿春",
          "lat": 32.58,
          "lng": 116.78,
          "historicalNoteVi": "Đoạn biên giới phía đông được ấn định theo Hòa ước Thiệu Hưng năm 1141, vùng đệm chiến lược bảo vệ hạ lưu Trường Giang."
        },
        {
          "nameVi": "Đại Tán Quan · Tần Lĩnh",
          "nameZh": "大散关",
          "lat": 34.28,
          "lng": 107.09,
          "historicalNoteVi": "Điểm mốc biên giới phía tây theo Hòa ước Thiệu Hưng tại Bảo Kê (Thiểm Tây), chốt cửa ngõ ngăn quân Kim vượt Tần Lĩnh vào Hán Trung và Tứ Xuyên."
        },
        {
          "nameVi": "Tương Dương",
          "nameZh": "襄阳",
          "lat": 32.01,
          "lng": 112.14,
          "historicalNoteVi": "Trọng trấn phòng thủ sông Hán Thủy chia cắt mặt trận đông – tây, sau này trở thành chiến trường quyết định kéo dài sáu năm trước quân Mông Cổ."
        },
        {
          "nameVi": "Tuyền Châu (Phúc Kiến)",
          "nameZh": "泉州",
          "lat": 24.91,
          "lng": 118.59,
          "historicalNoteVi": "Thương cảng Thị Bạc Ty sầm uất nhất của Nam Tống trên Con đường Tơ lụa trên biển, bù đắp cho việc mất tuyến thương mại lục địa phía bắc."
        }
      ],
      "cartographicSources": [
        "Tống Sử - Cao Tông Bản Kỷ và Địa Lý Chí",
        "Kim Sử - Địa Lý Chí (Thoát Thoát chủ biên)",
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 6 (Đàm Kỳ Tương)"
      ],
      "historicalShiftVi": "Sau biến cố Tĩnh Khang năm 1127, nhà Nam Tống rút về lập hành tại ở Lâm An và thiết lập thế đối đầu Nam – Bắc với triều Kim dọc ranh giới địa lý kinh điển nối từ dòng Hoài Hà ở phía đông tới cửa ải Đại Tán Quan trên dãy Tần Lĩnh ở phía tây theo Hòa ước Thiệu Hưng năm 1141. Nam Tống xây dựng hệ thống phòng ngự ba khu vực Hoài Đông – Hoài Tây, Kinh Hồ (trọng tâm là Tương Dương) và Xuyên Thiểm để chặn kỵ binh phương bắc. Bị cắt khỏi Con đường Tơ lụa lục địa, Nam Tống chuyển mạnh sang kinh tế hướng biển, biến Tuyền Châu, Minh Châu và Quảng Châu thành trục thương mại hàng hải lớn nhất Đông Á.",
      "historicalShiftEn": "After the Jingkang Incident in 1127, the Southern Song relocated its provisional capital to Lin'an (Hangzhou) and stabilized a north-south partition with the Jurchen Jin dynasty under the 1141 Treaty of Shaoxing. The formal border followed the classic ecological divide from the Huai River in the east to Dasan Pass in the Qinling Mountains in the west, defended by three Song military zones anchored at Xiangyang and the Yangtze riverbanks. Cut off from overland Silk Road routes, Southern Song pivoted decisively toward maritime commerce through Quanzhou, Mingzhou, and Guangzhou.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-12-southern-song-jin",
          "category": "dynasty-atlas",
          "titleEn": "Southern Song and Jin Frontier along the Huai River and Qinling"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              120.16,
              30.25
            ],
            [
              116.35,
              39.88
            ],
            [
              116.78,
              32.58
            ],
            [
              107.09,
              34.28
            ],
            [
              112.14,
              32.01
            ],
            [
              118.59,
              24.91
            ]
          ]
        }
      }
    },
    {
      "id": "map-13-yuan-four-khanates",
      "packageId": "Goi-146",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nhà Nguyên (1271–1368 CN)",
      "titleVi": "Nhà Nguyên & Tứ Đại Hãn Quốc Á-Âu",
      "titleEn": "Yuan Dynasty and the Four Eurasian Mongol Khanates",
      "titleZh": "元朝与四大汗国图",
      "yearRange": "1271–1368 CE",
      "boundingBoxLatLng": [
        20.0,
        44.0,
        50.0,
        126.0
      ],
      "waypoints": [
        {
          "nameVi": "Đại Đô (Bắc Kinh)",
          "nameZh": "大都",
          "lat": 39.95,
          "lng": 116.39,
          "historicalNoteVi": "Kinh đô chính thức của Đại Nguyên do Hốt Tất Liệt xây dựng theo quy hoạch Chu Lễ, trung tâm hành chính trực thuộc Trung Thư Tỉnh."
        },
        {
          "nameVi": "Thượng Đô (Nội Mông)",
          "nameZh": "上都",
          "lat": 42.36,
          "lng": 116.18,
          "historicalNoteVi": "Hạ đô trên thảo nguyên của Đại Hãn Nguyên triều, cầu nối chính trị giữa truyền thống du mục Mông Cổ và bộ máy quan liêu Trung Nguyên."
        },
        {
          "nameVi": "Cáp Lạp Hòa Lâm (Lĩnh Bắc Hành Tỉnh)",
          "nameZh": "哈拉和林",
          "lat": 47.2,
          "lng": 102.84,
          "historicalNoteVi": "Cố đô đế quốc Mông Cổ trên sông Orkhon, trở thành trị sở Lĩnh Bắc Hành Tỉnh quản lý toàn bộ cao nguyên Mông Cổ thời Nguyên."
        },
        {
          "nameVi": "A Lực Ma Lý (Sát Hợp Đài Hãn Quốc)",
          "nameZh": "阿力麻里",
          "lat": 44.22,
          "lng": 80.53,
          "historicalNoteVi": "Trọng trấn thung lũng Y Lê của Hãn quốc Sát Hợp Đài tại Trung Á, nút giao thương trọng yếu trên tuyến dịch trạm Trạm Xích."
        },
        {
          "nameVi": "Điệt Lý Tư · Tabriz (Y Nhi Hãn Quốc)",
          "nameZh": "帖必力思",
          "lat": 38.08,
          "lng": 46.29,
          "historicalNoteVi": "Kinh đô Hãn quốc Y Nhi tại Ba Tư do chi phái Húc Liệt Ngột lập nên, duy trì quan hệ đồng minh mật thiết với triều đình Đại Đô."
        },
        {
          "nameVi": "Tát Lai · Sarai (Kim Trướng Hãn Quốc)",
          "nameZh": "萨莱",
          "lat": 47.17,
          "lng": 47.45,
          "historicalNoteVi": "Đô thành của Kim Trướng Hãn Quốc trên hạ lưu sông Volga, kiểm soát thảo nguyên Kipchak và các công quốc Nga."
        },
        {
          "nameVi": "Hàng Châu (Giang Chiết Hành Tỉnh)",
          "nameZh": "杭州",
          "lat": 30.27,
          "lng": 120.15,
          "historicalNoteVi": "Trị sở Hành Trung Thư Tỉnh giàu có nhất miền nam nhà Nguyên, đầu mối kết nối mạng lưới vận tải biển và Đại Vận Hà cải tuyến lên Đại Đô."
        }
      ],
      "cartographicSources": [
        "Nguyên Sử - Địa Lý Chí (Tống Liêm chủ biên)",
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 7 (Đàm Kỳ Tương)",
        "Tập Sử - Jami al-Tawarikh (Rashid al-Din)"
      ],
      "historicalShiftVi": "Nhà Nguyên do Hốt Tất Liệt kiến lập năm 1271 lần đầu tiên hợp nhất thảo nguyên Mông Cổ, Tây Tạng (qua Tuyên Chính Viện), Vân Nam và toàn bộ Trung Nguyên – Giang Nam trong một cấu trúc hành chính thống nhất gọi là chế độ Hành Trung Thư Tỉnh (Hành Tỉnh). Cố ý vạch ranh giới các Hành Tỉnh theo nguyên tắc khuyển nha giao thác (cài răng lược cắt qua ranh giới địa hình tự nhiên), triều Nguyên triệt tiêu nguy cơ cát cứ địa phương và đặt nền móng trực tiếp cho bản đồ tỉnh của Trung Quốc hiện đại. Ở tầm liên lục địa, mạng lưới dịch trạm Trạm Xích nối liền Đại Đô với Sát Hợp Đài, Y Nhi và Kim Trướng Hãn Quốc, mở ra kỷ nguyên giao lưu thương mại và tri thức trực tiếp xuyên Á-Âu.",
      "historicalShiftEn": "Founded by Kublai Khan in 1271, the Yuan dynasty integrated the Mongolian steppe, Tibet under the Bureau of Buddhist and Tibetan Affairs, Yunnan, and all of northern and southern China under the Branch Secretariat (xingsheng) provincial system. Deliberately drawing provincial borders across natural mountain and river divides reduced regional separatism and established the administrative template of modern Chinese provinces. Across Eurasia, the Yam postal relay network linked Dadu with the Chagatai, Ilkhanate, and Golden Horde khanates, enabling unprecedented transcontinental diplomatic, commercial, and scientific exchange.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-13-yuan-four-khanates",
          "category": "dynasty-atlas",
          "titleEn": "Yuan Dynasty and the Four Eurasian Mongol Khanates"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              116.39,
              39.95
            ],
            [
              116.18,
              42.36
            ],
            [
              102.84,
              47.2
            ],
            [
              80.53,
              44.22
            ],
            [
              46.29,
              38.08
            ],
            [
              47.45,
              47.17
            ],
            [
              120.15,
              30.27
            ]
          ]
        }
      }
    },
    {
      "id": "map-14-ming-13-provinces",
      "packageId": "Goi-146",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nhà Minh (1368–1644 CN)",
      "titleVi": "13 Bố Chính Ty & Lưỡng Kinh Thời Minh",
      "titleEn": "Ming Dynasty Two Capitals and Thirteen Provincial Administrations",
      "titleZh": "明代两京十三布政司图",
      "yearRange": "1368–1644 CE",
      "boundingBoxLatLng": [
        19.0,
        98.0,
        42.0,
        124.0
      ],
      "waypoints": [
        {
          "nameVi": "Nam Kinh · Ứng Thiên Phủ (Nam Trực Lệ)",
          "nameZh": "南京应天府",
          "lat": 32.06,
          "lng": 118.79,
          "historicalNoteVi": "Kinh đô khai quốc của Minh Thái Tổ Chu Nguyên Chương từ năm 1368, sau năm 1421 giữ vai trò Bồi đô quản hạt vùng Nam Trực Lệ trù phú."
        },
        {
          "nameVi": "Bắc Kinh · Thuận Thiên Phủ (Bắc Trực Lệ)",
          "nameZh": "北京顺天府",
          "lat": 39.92,
          "lng": 116.4,
          "historicalNoteVi": "Kinh đô chính thức từ năm 1421 sau cuộc thiên đô của Minh Thành Tổ Vĩnh Lạc theo chiến lược Thiên tử thủ quốc môn."
        },
        {
          "nameVi": "Tế Nam (Sơn Đông Bố Chính Ty)",
          "nameZh": "济南",
          "lat": 36.66,
          "lng": 117.02,
          "historicalNoteVi": "Trị sở Thừa Tuyên Bố Chính Sứ Ty Sơn Đông, bảo vệ đoạn trung tâm của tuyến vận lương Hội Thông Hà lên Bắc Kinh."
        },
        {
          "nameVi": "Vũ Xương (Hồ Quảng Bố Chính Ty)",
          "nameZh": "武昌",
          "lat": 30.55,
          "lng": 114.31,
          "historicalNoteVi": "Trị sở tỉnh Hồ Quảng bao trùm cả Hồ Bắc và Hồ Nam ngày nay, vùng vựa lúa trọng điểm ở trung lưu Trường Giang."
        },
        {
          "nameVi": "Tây An (Thiểm Tây Bố Chính Ty)",
          "nameZh": "西安",
          "lat": 34.26,
          "lng": 108.94,
          "historicalNoteVi": "Trị sở Thiểm Tây Bố Chính Ty thời Minh, kiêm quản cả vùng Cam Túc và cung cấp hậu cần cho các trấn biên ải Tây Bắc."
        },
        {
          "nameVi": "Côn Minh (Vân Nam Bố Chính Ty)",
          "nameZh": "昆明",
          "lat": 25.04,
          "lng": 102.71,
          "historicalNoteVi": "Trung tâm kiểm soát vùng tây nam sau năm 1382, thúc đẩy quá trình di dân quân hộ và chuyển đổi dần từ thổ ty sang lưu quan."
        },
        {
          "nameVi": "Quảng Châu (Quảng Đông Bố Chính Ty)",
          "nameZh": "广州",
          "lat": 23.13,
          "lng": 113.26,
          "historicalNoteVi": "Cửa ngõ mậu dịch hải ngoại chủ lực vùng duyên hải phía nam, đặc biệt sau khi triều Minh nới lỏng hải cấm cuối thế kỷ XVI."
        }
      ],
      "cartographicSources": [
        "Minh Sử - Địa Lý Chí (Trương Đình Ngọc chủ biên)",
        "Đại Minh Nhất Thống Chí (Lý Hiền chủ biên)",
        "Trung Quốc Lịch Sử Địa Đồ Tập - Tập 7 (Đàm Kỳ Tương)"
      ],
      "historicalShiftVi": "Năm 1376, Minh Thái Tổ bãi bỏ Hành Trung Thư Tỉnh thời Nguyên để phân tán quyền lực địa phương thành mô hình Tam Ty gồm Thừa Tuyên Bố Chính Sứ Ty (dân chính – tài chính), Đề Hình Án Sát Sứ Ty (tư pháp – giám sát) và Đô Chỉ Huy Sứ Ty (quân sự). Sau khi Minh Thành Tổ dời đô ra Bắc Kinh năm 1421 và lập thêm Quý Châu năm 1413, bản đồ hành chính ổn định theo khung Lưỡng Kinh Thập Tam Bố Chính Ty (Bắc Trực Lệ, Nam Trực Lệ và 13 tỉnh). Cấu trúc lưỡng kinh kết hợp việc khơi thông toàn tuyến Đại Vận Hà cho phép triều Minh giữ trọng tâm quân sự tại biên ải phía bắc trong khi dựa vào nguồn thuế lúa gạo và thủ công nghiệp từ Giang Nam.",
      "historicalShiftEn": "In 1376, Emperor Hongwu abolished the Yuan Branch Secretariats and split provincial authority among three coequal offices governing civil administration, judicial oversight, and military affairs. Following the creation of Guizhou in 1413 and Emperor Yongle's relocation of the primary capital to Beijing in 1421, Ming territorial governance stabilized as Two Metropolitan Regions (Beizhili and Nanzhili) plus Thirteen Provincial Administrations. This dual-capital architecture, linked by a fully renovated Grand Canal, positioned imperial military command near the northern steppe frontier while drawing fiscal and grain surpluses from the lower Yangtze.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-14-ming-13-provinces",
          "category": "dynasty-atlas",
          "titleEn": "Ming Dynasty Two Capitals and Thirteen Provincial Administrations"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              118.79,
              32.06
            ],
            [
              116.4,
              39.92
            ],
            [
              117.02,
              36.66
            ],
            [
              114.31,
              30.55
            ],
            [
              108.94,
              34.26
            ],
            [
              102.71,
              25.04
            ],
            [
              113.26,
              23.13
            ]
          ]
        }
      }
    },
    {
      "id": "map-15-ming-qing-garrisons",
      "packageId": "Goi-146",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Minh – Thanh (1368–1912 CN)",
      "titleVi": "Hệ thống Vệ Sở & Đồn điền Tương quân Minh–Thanh",
      "titleEn": "Ming-Qing Weisuo Garrisons and Frontier Military Colonies",
      "titleZh": "明清卫所与屯田分布图",
      "yearRange": "1368–1912 CE",
      "boundingBoxLatLng": [
        22.0,
        78.0,
        54.0,
        141.0
      ],
      "waypoints": [
        {
          "nameVi": "Sơn Hải Quan · Kế Châu Trấn",
          "nameZh": "山海关",
          "lat": 40.01,
          "lng": 119.75,
          "historicalNoteVi": "Cửa ải cực đông của hệ thống Cửu Biên Trọng Trấn thời Minh, chốt chặn tuyến hành lang Liêu Tây nối Quan Ngoại với Hoa Bắc."
        },
        {
          "nameVi": "Đại Đồng Trấn",
          "nameZh": "大同镇",
          "lat": 40.09,
          "lng": 113.3,
          "historicalNoteVi": "Trọng trấn phòng thủ chủ lực của nhà Minh ở bắc Sơn Tây, nơi duy trì mạng lưới quân đồn tự cấp lương thảo quy mô lớn."
        },
        {
          "nameVi": "Gia Dục Quan · Cam Túc Trấn",
          "nameZh": "嘉峪关",
          "lat": 39.8,
          "lng": 98.22,
          "historicalNoteVi": "Điểm cực tây của Vạn Lý Trường Thành thời Minh, cửa ngõ kiểm soát giao thương với các tiểu quốc Hồi giáo và Mông Cổ phía tây."
        },
        {
          "nameVi": "Nô Nhi Can Đô Ty (Hạ lưu Hắc Long Giang)",
          "nameZh": "奴儿干都司",
          "lat": 52.94,
          "lng": 139.75,
          "historicalNoteVi": "Cơ quan quân chính cực đông bắc do Minh Thành Tổ đặt năm 1409 gần cửa sông Amur nhằm ki mi các bộ lạc Nữ Chân."
        },
        {
          "nameVi": "Quý Dương · Mạng lưới Vệ Sở Quý Châu",
          "nameZh": "贵阳卫",
          "lat": 26.58,
          "lng": 106.71,
          "historicalNoteVi": "Hệ thống vệ sở quân đồn dày đặc trên tuyến dịch đạo Hồ Quảng – Vân Nam, tạo nên cộng đồng đồn bảo (Tunpu) đặc trưng đến nay."
        },
        {
          "nameVi": "Thẩm Dương · Thịnh Kinh Tướng Quân",
          "nameZh": "盛京将军",
          "lat": 41.8,
          "lng": 123.43,
          "historicalNoteVi": "Khu vực trú phòng Bát Kỳ trọng yếu nhất của nhà Thanh ở Đông Bắc, kết hợp phòng thủ Liễu Điều Biên và quản lý đất phát tích."
        },
        {
          "nameVi": "Y Lê Tướng Quân Phủ · Huệ Viễn Thành",
          "nameZh": "伊犁将军府",
          "lat": 43.95,
          "lng": 80.78,
          "historicalNoteVi": "Cơ quan quân chính tối cao của nhà Thanh lập năm 1762 sau khi bình định Chuẩn Cát Nhĩ, tổ chức binh đồn, dân đồn và hồi đồn quy mô toàn Tân Cương."
        }
      ],
      "cartographicSources": [
        "Minh Sử - Binh Chí (Vệ Sở và Đồn Điền)",
        "Thanh Sử Cảo - Binh Chí và Địa Lý Chí",
        "Độc Sử Phương Dư Kỷ Yếu (Cố Tổ Vũ)"
      ],
      "historicalShiftVi": "Nhà Minh xây dựng hệ thống Vệ Sở (mỗi vệ 5.600 quân) gắn liền chế độ quân hộ thế tập và quân đồn tự túc lương thực, phân bố dày đặc dọc Cửu Biên Trường Thành, duyên hải chống Oa khấu và hành lang Tây Nam tới Vân Quý. Bước sang thời Thanh, thay vì duy trì phòng tuyến Trường Thành, triều đình chuyển sang mô hình trú phòng Bát Kỳ tại các đô thị chiến lược cùng năm phủ Tướng quân biên cương gồm Thịnh Kinh, Cát Lâm, Hắc Long Giang, Ô Lý Nhã Tô Đài và Y Lê. Chính sách đồn điền kết hợp binh đồn, dân đồn và kỳ đồn ở Tân Cương, Thanh Hải cùng Đông Bắc đã đưa các vùng biên viễn vào quỹ đạo quản trị hành chính trực tiếp cuối thế kỷ XIX.",
      "historicalShiftEn": "The Ming court organized frontier defense around hereditary weisuo military garrisons supported by self-sustaining military farms along the Nine Garrisons of the Great Wall, anti-piracy coastal forts, and southwestern corridors into Guizhou and Yunnan. The Qing dynasty replaced static wall defense with Eight Banner garrisons stationed in strategic cities and five frontier military governorates at Shengjing, Jilin, Heilongjiang, Uliastai, and Ili. Large-scale military, civilian, and banner agricultural colonies across Xinjiang and Manchuria gradually transformed outer military zones into regular provinces by the late nineteenth century.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-15-ming-qing-garrisons",
          "category": "dynasty-atlas",
          "titleEn": "Ming-Qing Weisuo Garrisons and Frontier Military Colonies"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              119.75,
              40.01
            ],
            [
              113.3,
              40.09
            ],
            [
              98.22,
              39.8
            ],
            [
              139.75,
              52.94
            ],
            [
              106.71,
              26.58
            ],
            [
              123.43,
              41.8
            ],
            [
              80.78,
              43.95
            ]
          ]
        }
      }
    },
    {
      "id": "map-16-huangyu-quanlantu-1718",
      "packageId": "Goi-146",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nhà Thanh · Khang Hy (1708–1718 CN)",
      "titleVi": "Bản đồ Hoàng Dư Toàn Lãm Đồ Khang Hy 1718",
      "titleEn": "Kangxi Imperial Overview Atlas of 1718 (Huangyu Quanlantu)",
      "titleZh": "康熙皇舆全览图",
      "yearRange": "1708–1718 CE",
      "boundingBoxLatLng": [
        18.0,
        75.0,
        54.0,
        136.0
      ],
      "waypoints": [
        {
          "nameVi": "Bắc Kinh · Quan Tượng Đài",
          "nameZh": "北京观象台",
          "lat": 39.91,
          "lng": 116.43,
          "historicalNoteVi": "Kinh tuyến gốc 0 độ của toàn bộ bộ Hoàng Dư Toàn Lãm Đồ, trung tâm xử lý số liệu thiên văn và khắc bản đồng – gỗ của Nội Vụ Phủ."
        },
        {
          "nameVi": "Sơn Hải Quan · Tuyến đo Liêu Đông",
          "nameZh": "山海关",
          "lat": 40.01,
          "lng": 119.75,
          "historicalNoteVi": "Điểm khởi đầu của chiến dịch trắc đạc thực địa quy mô quốc gia năm 1708 dọc Vạn Lý Trường Thành và vùng Đông Bắc."
        },
        {
          "nameVi": "Mộc Lan Vi Trường (Mông Cổ Thảo Nguyên)",
          "nameZh": "木兰围场",
          "lat": 42.1,
          "lng": 117.3,
          "historicalNoteVi": "Điểm kiểm chuẩn tam giác đạc và vĩ độ thiên văn tại vùng chuyển tiếp giữa Bắc Trực Lệ và thảo nguyên Mông Cổ."
        },
        {
          "nameVi": "Cáp Mật (Biên độ Tây Bắc 1718)",
          "nameZh": "哈密",
          "lat": 42.83,
          "lng": 93.51,
          "historicalNoteVi": "Cực điểm đo đạc phía tây của phiên bản năm 1718 trước khi triều Càn Long bổ sung toàn bộ Tân Cương trong Càn Long Nội Phủ Dư Đồ."
        },
        {
          "nameVi": "Lạp Tát · Tây Tạng Trắc Hội",
          "nameZh": "拉萨",
          "lat": 29.65,
          "lng": 91.12,
          "historicalNoteVi": "Khu vực do các Lạt-ma được đào tạo toán học và trắc đạc tại Bắc Kinh trực tiếp khảo sát, lần đầu xác định chính xác thượng nguồn Trường Giang và Nhã Lỗ Tạng Bố."
        },
        {
          "nameVi": "Đài Loan Phủ Thành (Đài Nam)",
          "nameZh": "台湾府城",
          "lat": 22.99,
          "lng": 120.2,
          "historicalNoteVi": "Điểm đo đạc hải đảo năm 1714 do giáo sĩ Mailla, Regis và Hinderer cùng quan viên nhà Thanh thực hiện, khắc họa chi tiết bờ tây đảo Đài Loan."
        },
        {
          "nameVi": "Quảng Châu · Châu Giang Khẩu",
          "nameZh": "广州",
          "lat": 23.13,
          "lng": 113.26,
          "historicalNoteVi": "Trạm kiểm định kinh vĩ độ cực nam của đội trắc đạc Hoa Nam, hoàn thiện đường bờ biển Đông Nam trên lưới chiếu hình thang."
        }
      ],
      "cartographicSources": [
        "Hoàng Dư Toàn Lãm Đồ (Bản khắc đồng 1718, Cố Cung Bác Vật Viện lưu trữ)",
        "Thanh Thực Lục - Thánh Tổ Nhân Hoàng Đế Thực Lục",
        "Description geographique de la Chine (Jean-Baptiste Du Halde & Jean-Baptiste Bourguignon d'Anville, 1735)"
      ],
      "historicalShiftVi": "Triển khai suốt mười năm từ 1708 đến 1718 theo sắc chỉ của Hoàng đế Khang Hy, Hoàng Dư Toàn Lãm Đồ là công trình bản đồ quốc gia đầu tiên tại Đông Á kết hợp kỹ thuật tam giác đạc, đo kinh vĩ độ thiên văn của các giáo sĩ Dòng Tên (như Regis, Jartoux, Bouvet) với nguồn tư liệu địa chí và nhân lực khảo sát bản địa của học giả Mãn – Hán – Tạng. Lấy kinh tuyến đi qua Bắc Kinh làm gốc 0 độ và sử dụng lưới chiếu hình thang (Sanson-Flamsteed), bộ bản đồ bao quát trọn vẹn nội địa 18 tỉnh, Mãn Châu, Mông Cổ, Đài Loan và Tây Tạng với độ chính xác vượt trội mọi bản đồ châu Âu cùng thời. Công trình này định nghĩa trực quan hình hài lãnh thổ đế chế Thanh và trở thành nguồn chuẩn mực cho bản đồ học quốc tế về Trung Quốc suốt hơn một thế kỷ.",
      "historicalShiftEn": "Executed between 1708 and 1718 under Emperor Kangxi's direct patronage, the Huangyu Quanlantu (Imperial Overview Atlas) was the first nationwide East Asian survey combining trigonometric triangulation and astronomical longitude-latitude measurements by Jesuit cartographers with Manchu, Han, and Tibetan field teams. Anchored on a Beijing prime meridian using a sinusoidal-trapezoidal projection, the atlas mapped the eighteen interior provinces alongside Manchuria, Mongolia, Taiwan, and Tibet with precision unmatched by contemporary European national surveys. It visually codified the territorial scope of the Qing Empire and served as the authoritative international cartographic baseline for China for over a century.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-16-huangyu-quanlantu-1718",
          "category": "dynasty-atlas",
          "titleEn": "Kangxi Imperial Overview Atlas of 1718 (Huangyu Quanlantu)"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              116.43,
              39.91
            ],
            [
              119.75,
              40.01
            ],
            [
              117.3,
              42.1
            ],
            [
              93.51,
              42.83
            ],
            [
              91.12,
              29.65
            ],
            [
              120.2,
              22.99
            ],
            [
              113.26,
              23.13
            ]
          ]
        }
      }
    },
    {
      "id": "map-17-changan-hexi-yumen",
      "packageId": "Goi-147",
      "category": "envoy-route",
      "dynastyOrEra": "Tây Hán – Đường",
      "titleVi": "Tuyến Tràng An – Hành lang Hà Tây – Ngọc Môn Quan",
      "titleEn": "Changan - Hexi Corridor - Yumen Pass Silk Road",
      "titleZh": "长安—河西—玉门关丝路",
      "yearRange": "138 BCE – 907 CE",
      "boundingBoxLatLng": [
        33.76,
        93.36,
        40.85,
        109.44
      ],
      "waypoints": [
        {
          "nameVi": "Tràng An (Tây An)",
          "nameZh": "长安",
          "lat": 34.26,
          "lng": 108.94,
          "historicalNoteVi": "Kinh đô Tây Hán và nhà Đường, điểm khởi hành của sứ đoàn Trương Khiên năm 138 TCN và Tây Thị nơi thương nhân Trung Á tụ hội."
        },
        {
          "nameVi": "Kim Thành (Lan Châu)",
          "nameZh": "金城",
          "lat": 36.06,
          "lng": 103.83,
          "historicalNoteVi": "Bến vượt Hoàng Hà trọng yếu mở vào Hành lang Hà Tây, nơi quân Hán thiết lập kho lương và đồn điền quân sự."
        },
        {
          "nameVi": "Vũ Uy (Lương Châu)",
          "nameZh": "武威",
          "lat": 37.93,
          "lng": 102.64,
          "historicalNoteVi": "Một trong bốn quận Hà Tây lập năm 121 TCN, trung tâm dịch trạm, Phật giáo và giao thương giữa Trung Nguyên với Tây Vực."
        },
        {
          "nameVi": "Trương Dịch (Cam Châu)",
          "nameZh": "张掖",
          "lat": 38.93,
          "lng": 100.45,
          "historicalNoteVi": "Ốc đảo nông nghiệp lớn dưới chân núi Kỳ Liên, từng tổ chức hội nghị vạn quốc thời Tùy Dạng Đế năm 609."
        },
        {
          "nameVi": "Tửu Tuyền (Túc Châu)",
          "nameZh": "酒泉",
          "lat": 39.73,
          "lng": 98.49,
          "historicalNoteVi": "Quận biên phòng giữ tuyến đồn trú và phong hỏa đài dọc đoạn Trường Thành thời Hán kéo dài về phía tây."
        },
        {
          "nameVi": "Đôn Hoàng",
          "nameZh": "敦煌",
          "lat": 40.14,
          "lng": 94.66,
          "historicalNoteVi": "Cửa ngõ hội tụ trước khi chia nhánh Thiên Sơn Bắc Lộ và Nam Lộ, nổi tiếng với hang Mạc Cao và dịch trạm Huyền Tuyền Trí."
        },
        {
          "nameVi": "Ngọc Môn Quan",
          "nameZh": "玉门关",
          "lat": 40.35,
          "lng": 93.86,
          "historicalNoteVi": "Cửa ải kiểm soát hộ chiếu (quá sở) và thuế thương mại xuất nhập Tây Vực, gắn với đường vận chuyển ngọc bích Vu Điền."
        }
      ],
      "cartographicSources": [
        "Hán thư – Tây Vực truyện (Ban Cố, thế kỷ 1)",
        "Nguyên Hòa quận huyện đồ chí (Lý Cát Phủ, năm 813)",
        "Trung Quốc lịch sử địa đồ tập, Tập 2 & Tập 5 (Đàm Kỳ Tương chủ biên, 1982)"
      ],
      "historicalShiftVi": "Sau hai chuyến đi sứ của Trương Khiên (138–115 TCN) và các chiến dịch của Hoắc Khứ Bệnh, nhà Tây Hán đẩy lùi Hung Nô và lập bốn quận Hà Tây (Vũ Uy, Trương Dịch, Tửu Tuyền, Đôn Hoàng) dọc sườn bắc núi Kỳ Liên. Triều đình dựng Trường Thành, phong hỏa đài và mạng lưới dịch trạm như Huyền Tuyền Trí để bảo vệ sứ đoàn, cấp lương thảo và kiểm soát giấy thông hành tại Ngọc Môn Quan. Đến thời Đường, tuyến đường đạt đỉnh cao phồn thịnh khi tơ lụa, giấy, trà từ Tràng An đi về phía tây, còn chiến mã, ngọc bích, hương liệu, thủy tinh và kinh điển Phật giáo truyền vào nội địa.",
      "historicalShiftEn": "Following Zhang Qian's diplomatic missions (138-115 BCE) and Huo Qubing's campaigns, the Western Han established four Hexi commanderies at Wuwei, Zhangye, Jiuquan, and Dunhuang along the northern Qilian foothills. Imperial authorities constructed beacon towers, garrison farms, and postal relay stations such as Xuanquanzhi to provision envoys and inspect travel permits at Yumen Pass. During the Tang dynasty, state protection enabled heavy two-way exchange: silk, paper, and lacquer moved west from Changan while horses, jade, aromatics, glassware, and Buddhist manuscripts entered central China.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-17-changan-hexi-yumen",
          "category": "envoy-route",
          "titleEn": "Changan - Hexi Corridor - Yumen Pass Silk Road"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              108.94,
              34.26
            ],
            [
              103.83,
              36.06
            ],
            [
              102.64,
              37.93
            ],
            [
              100.45,
              38.93
            ],
            [
              98.49,
              39.73
            ],
            [
              94.66,
              40.14
            ],
            [
              93.86,
              40.35
            ]
          ]
        }
      }
    },
    {
      "id": "map-18-tianshan-north-route",
      "packageId": "Goi-147",
      "category": "envoy-route",
      "dynastyOrEra": "Hán – Đường – Thanh",
      "titleVi": "Thiên Sơn Bắc Lộ",
      "titleEn": "Northern Tianshan Silk Road",
      "titleZh": "天山北路",
      "yearRange": "60 BCE – 1884 CE",
      "boundingBoxLatLng": [
        39.64,
        74.79,
        44.5,
        95.16
      ],
      "waypoints": [
        {
          "nameVi": "Đôn Hoàng",
          "nameZh": "敦煌",
          "lat": 40.14,
          "lng": 94.66,
          "historicalNoteVi": "Trạm tập kết phía đông để thương đoàn chuẩn bị nước uống và lạc đà trước khi vượt bãi đá Gobi tiến lên Y Ngô."
        },
        {
          "nameVi": "Y Ngô (Cáp Mật)",
          "nameZh": "伊吾",
          "lat": 42.83,
          "lng": 93.51,
          "historicalNoteVi": "Ốc đảo chiến lược kiểm soát lối rẽ vào phía bắc dãy Thiên Sơn, từng đặt đồn điền Y Ngô Lư thời Đông Hán."
        },
        {
          "nameVi": "Cao Xương (Thổ Lỗ Phiên)",
          "nameZh": "高昌",
          "lat": 42.85,
          "lng": 89.53,
          "historicalNoteVi": "Cố đô vương quốc Cao Xương và Tây Châu thời Đường, nơi giao nhau giữa nhánh vượt đèo lên Bắc Đình và tuyến vòng bắc bồn địa Tarim."
        },
        {
          "nameVi": "Bắc Đình Đô Hộ Phủ (Cát Mộc Tát Nhĩ)",
          "nameZh": "北庭都护府",
          "lat": 44.0,
          "lng": 89.18,
          "historicalNoteVi": "Trụ sở quân chính nhà Đường lập năm 702 nhằm quản lý toàn bộ vùng bắc Thiên Sơn và thảo nguyên Chuẩn Cát Nhĩ."
        },
        {
          "nameVi": "Ô Lỗ Mộc Tề (Địch Hóa)",
          "nameZh": "乌鲁木齐",
          "lat": 43.82,
          "lng": 87.62,
          "historicalNoteVi": "Trạm giao thương thảo nguyên cổ Luân Đài và thành Địch Hóa thời Thanh, nối thông lưu vực sông Mã Nạp Tư với thung lũng Y Lê."
        },
        {
          "nameVi": "Y Lê (Huệ Viễn Thành)",
          "nameZh": "伊犁",
          "lat": 43.92,
          "lng": 81.32,
          "historicalNoteVi": "Thung lũng cỏ nước trù phú, nơi nhà Thanh đặt Y Lê Tướng Quân phủ năm 1762 điều hành quân chính Tân Cương."
        },
        {
          "nameVi": "Toái Diệp (Tokmok)",
          "nameZh": "碎叶",
          "lat": 42.84,
          "lng": 75.29,
          "historicalNoteVi": "Thành cổ trên lưu vực sông Chu do thương nhân Túc Đặc xây dựng và là một trong An Tây Tứ Trấn thời Đường."
        }
      ],
      "cartographicSources": [
        "Tân Đường thư – Địa lý chí (Âu Dương Tu và Tống Kỳ, năm 1060)",
        "Tây Vực đồ chí (Phó Hằng và nhóm sử thần nhà Thanh, năm 1782)",
        "Trung Quốc lịch sử địa đồ tập, Tập 5 & Tập 8 (Đàm Kỳ Tương chủ biên, 1982)"
      ],
      "historicalShiftVi": "Thiên Sơn Bắc Lộ chạy dọc chân phía bắc dãy Thiên Sơn qua vùng thảo nguyên Chuẩn Cát Nhĩ tới lưu vực sông Y Lê và sông Chu. Thời Hán, đây là khu vực tranh chấp quyết liệt giữa nhà Hán và Hung Nô quanh Y Ngô và Xa Sư Hậu Quốc. Sang thời Đường, việc thiết lập Bắc Đình Đô Hộ Phủ năm 702 biến hành lang này thành tuyến dịch trạm quân sự và thương mại an toàn cho thương đoàn Túc Đặc đi qua Toái Diệp tới vùng biển Aral. Thời Thanh, triều đình mở lại hệ thống quân đài từ Cáp Mật tới Huệ Viễn Thành, đưa trà, vải vóc và thuế mậu dịch gắn chặt vùng biên viễn với nội địa.",
      "historicalShiftEn": "The Northern Tianshan Route followed the northern piedmont of the Tianshan range across the Junggar steppe into the Ili and Chu river valleys. During the Han dynasty, imperial garrisons contested Yiwu and Nearer Jushi with the Xiongnu. Under the Tang, establishing the Beiting Protectorate in 702 secured military relays and Sogdian caravan traffic through Suyab toward the Aral basin. In the Qing period, court authorities rebuilt a formal chain of military post stations linking Hami and Urumqi to the Ili General headquarters at Huiyuan, integrating steppe horse markets with interior commerce.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-18-tianshan-north-route",
          "category": "envoy-route",
          "titleEn": "Northern Tianshan Silk Road"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              94.66,
              40.14
            ],
            [
              93.51,
              42.83
            ],
            [
              89.53,
              42.85
            ],
            [
              89.18,
              44.0
            ],
            [
              87.62,
              43.82
            ],
            [
              81.32,
              43.92
            ],
            [
              75.29,
              42.84
            ]
          ]
        }
      }
    },
    {
      "id": "map-19-tianshan-south-route",
      "packageId": "Goi-147",
      "category": "envoy-route",
      "dynastyOrEra": "Tây Hán – Tống",
      "titleVi": "Thiên Sơn Nam Lộ — Đôn Hoàng – Khotan – Kashgar",
      "titleEn": "Southern Tianshan Route: Dunhuang - Khotan - Kashgar",
      "titleZh": "天山南路",
      "yearRange": "138 BCE – 1006 CE",
      "boundingBoxLatLng": [
        36.57,
        75.49,
        41.03,
        95.16
      ],
      "waypoints": [
        {
          "nameVi": "Đôn Hoàng",
          "nameZh": "敦煌",
          "lat": 40.14,
          "lng": 94.66,
          "historicalNoteVi": "Trạm xuất phát của các đoàn hành hương và thương nhân trước khi rẽ xuống phía nam qua cửa ải Dương Quan."
        },
        {
          "nameVi": "Dương Quan",
          "nameZh": "阳关",
          "lat": 39.92,
          "lng": 94.06,
          "historicalNoteVi": "Cửa ải phía nam Đôn Hoàng lập thời Hán Vũ Đế, điểm kiểm tra cuối cùng trước khi tiến vào tuyến nam bồn địa Tarim."
        },
        {
          "nameVi": "Lâu Lan – Thiện Thiện",
          "nameZh": "楼兰—鄯善",
          "lat": 40.53,
          "lng": 89.91,
          "historicalNoteVi": "Cổ quốc nằm cạnh hồ La Bố Bạc, giữ chốt giao thông đường bộ nối Đôn Hoàng với các ốc đảo nam sa mạc Taklamakan."
        },
        {
          "nameVi": "Mễ Lan (Nhược Khương)",
          "nameZh": "米兰",
          "lat": 39.02,
          "lng": 88.17,
          "historicalNoteVi": "Di chỉ đồn điền Y Tuần thời Hán và pháo đài Thổ Phồn thời Đường, nổi tiếng với bích họa Phật giáo phong cách Gandhara."
        },
        {
          "nameVi": "Ni Nhã (Dân Phong)",
          "nameZh": "尼雅",
          "lat": 37.07,
          "lng": 82.69,
          "historicalNoteVi": "Kinh đô cổ Tinh Tuyệt Quốc, nơi khai quật nhiều thẻ gỗ chữ Kharoshthi và gấm Hán ghi dòng chữ Ngũ tinh xuất đông phương."
        },
        {
          "nameVi": "Vu Điền (Hòa Điền / Khotan)",
          "nameZh": "于阗",
          "lat": 37.11,
          "lng": 79.92,
          "historicalNoteVi": "Vương quốc ốc đảo giàu ngọc bích sông Bạch Ngọc, trung tâm Phật giáo Đại thừa và nghệ thuật dệt tơ lụa Tây Vực."
        },
        {
          "nameVi": "Sa Xa (Yarkand)",
          "nameZh": "莎车",
          "lat": 38.42,
          "lng": 77.25,
          "historicalNoteVi": "Ốc đảo lớn nằm ở giao điểm giữa nhánh vượt đèo Karakoram xuống Kashmir và tuyến dẫn lên Sơ Lặc."
        },
        {
          "nameVi": "Sơ Lặc (Khách Thập / Kashgar)",
          "nameZh": "疏勒",
          "lat": 39.47,
          "lng": 75.99,
          "historicalNoteVi": "Điểm hội tụ cực tây của các tuyến nam và bắc bồn địa Tarim trước khi leo lên cao nguyên Pamir."
        }
      ],
      "cartographicSources": [
        "Phật quốc ký (Pháp Hiển, năm 416)",
        "Đại Đường Tây Vực ký (Huyền Trang và Biện Cơ, năm 646)",
        "Hán thư – Tây Vực truyện (Ban Cố, thế kỷ 1)"
      ],
      "historicalShiftVi": "Thiên Sơn Nam Lộ, hay Nam Đạo trong Hán thư, khởi đầu từ Dương Quan chạy men rìa nam sa mạc Taklamakan theo nguồn nước băng tan từ dãy Côn Lôn. Tuyến đường nối chuỗi vương quốc ốc đảo Thiện Thiện, Tinh Tuyệt, Vu Điền, Sa Xa tới Sơ Lặc. Từ thế kỷ 1 đến thế kỷ 10, ngọc bích Hòa Điền liên tục được cống nạp và buôn bán vào Trung Nguyên, trong khi kinh điển Phật giáo Đại thừa truyền ngược từ Ấn Độ và Gandhara qua Vu Điền vào Đôn Hoàng. Cao tăng Pháp Hiển (399) và Huyền Trang (644) đều ghi chép kỹ các tu viện, kho lương và luật lệ quá cảnh dọc tuyến này cho đến khi biến đổi thủy văn làm suy tàn Lâu Lan và Ni Nhã.",
      "historicalShiftEn": "The Southern Route recorded in the Book of Han exited Yangguan and traced the southern rim of the Taklamakan Desert along meltwater oases fed by the Kunlun Mountains. It linked Shanshan, Jingjue (Niya), Khotan, Yarkand, and Kashgar. Between the first and tenth centuries, nephrite jade from Khotan moved steadily east as tribute and merchandise, while Mahayana Buddhist scriptures and Gandharan art traveled from India into Dunhuang. Pilgrims Faxian (399) and Xuanzang (644) documented thriving monasteries and relay towns along this corridor before river shifts and aridification abandoned Loulan and Niya.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-19-tianshan-south-route",
          "category": "envoy-route",
          "titleEn": "Southern Tianshan Route: Dunhuang - Khotan - Kashgar"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              94.66,
              40.14
            ],
            [
              94.06,
              39.92
            ],
            [
              89.91,
              40.53
            ],
            [
              88.17,
              39.02
            ],
            [
              82.69,
              37.07
            ],
            [
              79.92,
              37.11
            ],
            [
              77.25,
              38.42
            ],
            [
              75.99,
              39.47
            ]
          ]
        }
      }
    },
    {
      "id": "map-20-pamir-samarkand",
      "packageId": "Goi-147",
      "category": "envoy-route",
      "dynastyOrEra": "Hán – Đường – Nguyên",
      "titleVi": "Hành lang Pamir – Fergana – Samarkand",
      "titleEn": "Pamir - Fergana - Samarkand Corridor",
      "titleZh": "帕米尔—撒马尔罕道",
      "yearRange": "128 BCE – 1405 CE",
      "boundingBoxLatLng": [
        37.27,
        63.92,
        41.03,
        76.49
      ],
      "waypoints": [
        {
          "nameVi": "Sơ Lặc (Khách Thập)",
          "nameZh": "疏勒",
          "lat": 39.47,
          "lng": 75.99,
          "historicalNoteVi": "Trạm đổi lạc đà sang ngựa và bò yak của thương đoàn trước khi leo các đèo núi cao trên cao nguyên Pamir."
        },
        {
          "nameVi": "Tháp Thập Khố Nhĩ Can (Thông Lĩnh)",
          "nameZh": "塔什库尔干",
          "lat": 37.77,
          "lng": 75.23,
          "historicalNoteVi": "Cố đô Kiệt Bàn Đà Quốc với Thạch Đầu Thành canh giữ nút giao giữa hành lang Wakhan và nhánh phía bắc Pamir."
        },
        {
          "nameVi": "Đèo Irkeshtam (Xích Cốc)",
          "nameZh": "伊尔克什坦山口",
          "lat": 39.7,
          "lng": 73.92,
          "historicalNoteVi": "Cửa đèo cao hơn 3.000 mét nối trực tiếp lưu vực Tarim với thung lũng Alay và vùng Đại Uyển."
        },
        {
          "nameVi": "Đại Uyển (Thung lũng Fergana)",
          "nameZh": "大宛",
          "lat": 40.53,
          "lng": 72.79,
          "historicalNoteVi": "Vùng nông nghiệp và chăn nuôi nổi tiếng với giống ngựa Thiên Mã (hãn huyết mã) từng thúc đẩy hai cuộc viễn chinh của Hán Vũ Đế."
        },
        {
          "nameVi": "Khojand (Sông Syr Darya)",
          "nameZh": "苦盏",
          "lat": 40.28,
          "lng": 69.62,
          "historicalNoteVi": "Đô thị cổ bên cửa ngõ phía tây thung lũng Fergana, điểm chuyển tiếp hướng xuống vùng Hà Trung (Transoxiana)."
        },
        {
          "nameVi": "Khang Quốc (Samarkand)",
          "nameZh": "康国",
          "lat": 39.65,
          "lng": 66.96,
          "historicalNoteVi": "Thủ phủ thương nhân Túc Đặc và kinh đô đế quốc Timur, trung tâm phân phối tơ lụa, hương liệu và xưởng giấy đầu tiên tại Trung Á."
        },
        {
          "nameVi": "An Quốc (Bukhara)",
          "nameZh": "安国",
          "lat": 39.77,
          "lng": 64.42,
          "historicalNoteVi": "Đô thị ốc đảo trù phú phía tây Samarkand, đầu mối giao thương sang Ba Tư và vùng Khurasan."
        }
      ],
      "cartographicSources": [
        "Sử ký – Đại Uyển liệt truyện (Tư Mã Thiên, khoảng năm 94 TCN)",
        "Tân Đường thư – Tây Vực truyện (Âu Dương Tu và Tống Kỳ, năm 1060)",
        "Trường Xuân chân nhân Tây du ký (Lý Chí Thường, năm 1228)"
      ],
      "historicalShiftVi": "Hành lang vượt Thông Lĩnh (Pamir) nối bồn địa Tarim với thung lũng Fergana và vùng Hà Trung (Transoxiana) là nhịp cầu khó khăn nhất nhưng sinh lợi cao nhất của Con đường Tơ lụa lục địa. Từ năm 128 TCN khi Trương Khiên tới Đại Uyển và Khang Cư, tuyến này mở đường cho chiến mã Fergana, cỏ linh lăng và nho truyền sang Trung Hoa. Thế kỷ 5 đến thế kỷ 8, mạng lưới thương nhân Túc Đặc đặt đại bản doanh tại Samarkand và Bukhara kiểm soát toàn bộ hoạt động trung chuyển tơ lụa, bạc, thủy tinh và xạ hương. Sau trận Đát La Tư (751), kỹ thuật làm giấy từ thợ thủ công nhà Đường bén rễ tại Samarkand, lan sang thế giới Hồi giáo và châu Âu.",
      "historicalShiftEn": "Crossing the Pamir passes from Kashgar into the Fergana Valley and Transoxiana formed the highest and most lucrative bridge of the overland Silk Road. Opened to Chinese records by Zhang Qian in 128 BCE, the corridor brought Fergana horses, alfalfa, and grapes eastward. From the fifth through eighth centuries, Sogdian merchant networks centered in Samarkand and Bukhara managed long-distance trade in silk, silverwork, glass, and musk across Central Asia. After the 751 Battle of Talas, Chinese papermaking took root in Samarkand workshops and spread across the Islamic world, while later Yuan and Ming envoys like Chen Cheng maintained diplomatic traffic along the same passes.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-20-pamir-samarkand",
          "category": "envoy-route",
          "titleEn": "Pamir - Fergana - Samarkand Corridor"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              75.99,
              39.47
            ],
            [
              75.23,
              37.77
            ],
            [
              73.92,
              39.7
            ],
            [
              72.79,
              40.53
            ],
            [
              69.62,
              40.28
            ],
            [
              66.96,
              39.65
            ],
            [
              64.42,
              39.77
            ]
          ]
        }
      }
    },
    {
      "id": "map-21-tea-horse-sichuan-lhasa",
      "packageId": "Goi-147",
      "category": "envoy-route",
      "dynastyOrEra": "Đường – Tống – Minh – Thanh",
      "titleVi": "Trà Mã Cổ Đạo Tứ Xuyên – Nhã An – Lhasa",
      "titleEn": "Sichuan - Ya'an - Lhasa Ancient Tea Horse Road",
      "titleZh": "川藏茶马古道",
      "yearRange": "641 – 1954 CE",
      "boundingBoxLatLng": [
        29.15,
        90.67,
        31.64,
        103.54
      ],
      "waypoints": [
        {
          "nameVi": "Nhã An (Nhã Châu)",
          "nameZh": "雅安",
          "lat": 30.01,
          "lng": 103.04,
          "historicalNoteVi": "Trung tâm sản xuất biên trà (trà bánh ép) lớn nhất Tứ Xuyên và trụ sở Trà Mã Ty quản lý giấy phép vận chuyển trà vào Tây Tạng."
        },
        {
          "nameVi": "Lô Định",
          "nameZh": "泸定",
          "lat": 29.91,
          "lng": 102.23,
          "historicalNoteVi": "Vị trí cầu xích sắt Lô Định xây năm 1705 thời Khang Hy bắc qua sông Đại Độ, giúp phu trà và đoàn ngựa vượt vực sâu an toàn."
        },
        {
          "nameVi": "Khang Định (Đả Tiễn Lô)",
          "nameZh": "康定",
          "lat": 30.05,
          "lng": 101.96,
          "historicalNoteVi": "Thương cảng vùng giáp ranh Hán – Tạng, nơi trà gùi bằng sức người (bối phu) được đóng kiện da bò chuyển sang đoàn ngựa thồ."
        },
        {
          "nameVi": "Lý Đường",
          "nameZh": "理塘",
          "lat": 29.99,
          "lng": 100.27,
          "historicalNoteVi": "Trạm nghỉ cao nguyên trên 4.000 mét thuộc vùng Khang Ba, nơi các đoàn mã bang trao đổi trà với muối, bơ và dược liệu."
        },
        {
          "nameVi": "Ba Đường",
          "nameZh": "巴塘",
          "lat": 30.0,
          "lng": 99.11,
          "historicalNoteVi": "Thung lũng ấm áp gần sông Kim Sa, điểm bổ sung lương thực cho người và ngựa trước khi vượt ranh giới vào Xương Đô."
        },
        {
          "nameVi": "Xương Đô (Chamdo)",
          "nameZh": "昌都",
          "lat": 31.14,
          "lng": 97.17,
          "historicalNoteVi": "Ngã ba hội tụ của hai nhánh Xuyên – Tạng và Điền – Tạng trên lưu vực sông Lan Thương, trung tâm phân phối trà sang vùng Vệ Tạng."
        },
        {
          "nameVi": "Lhasa",
          "nameZh": "拉萨",
          "lat": 29.65,
          "lng": 91.17,
          "historicalNoteVi": "Điểm cuối của tuyến Trà Mã Xuyên – Tạng, nơi trà ép trở thành nhu yếu phẩm hằng ngày trong đời sống và tu viện Tây Tạng."
        }
      ],
      "cartographicSources": [
        "Tống sử – Thực hóa chí: Trà pháp (Thoát Thoát, năm 1345)",
        "Vệ Tạng thông chí (Hòa Lâm biên soạn thời Càn Long, cuối thế kỷ 18)",
        "Xuyên biên du ký (Nhậm Nãi Cường, năm 1933)"
      ],
      "historicalShiftVi": "Trà Mã Cổ Đạo tuyến Xuyên – Tạng hình thành từ thời Đường – Thổ Phồn sau cuộc hôn phối của công chúa Văn Thành (641), khi cư dân cao nguyên quen uống trà bơ để tiêu hóa thịt và sữa. Sang thời Tống và Minh, triều đình lập Trà Mã Ty tại Nhã Châu và Đả Tiễn Lô nhằm thực thi chính sách lấy trà đổi chiến mã phục vụ quốc phòng. Mỗi năm hàng vạn phu gùi (bối phu) khuân các kiện biên trà nặng 70 đến 100 kg vượt đèo Nhị Lang và cầu Lô Định lên Khang Định, giao cho mã bang Tạng thồ qua Lý Đường, Ba Đường và Xương Đô tới Lhasa. Hệ thống dịch trạm và bến đò dọc tuyến duy trì huyết mạch kinh tế vùng biên suốt hơn một thiên niên kỷ cho tới khi quốc lộ Xuyên – Tạng thông xe năm 1954.",
      "historicalShiftEn": "The Sichuan-Tibet Tea Horse Road took shape during the Tang-Tibetan period following Princess Wencheng's 641 marriage, as highland populations adopted brick tea to balance meat-and-dairy diets. Under the Song and Ming dynasties, Tea-Horse Bureaus at Ya'an and Dajianlu (Kangding) regulated state exchanges of compressed Sichuan tea for Tibetan warhorses. Porters hauled loads up to 100 kilograms over Erlang Pass and the 1705 Luding iron-chain bridge to Kangding, where Tibetan muleteer caravans repacked tea in yak hides for the high-altitude trek through Litang, Batang, and Chamdo to Lhasa. This logistical artery sustained highland trade until the Sichuan-Tibet highway opened in 1954.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-21-tea-horse-sichuan-lhasa",
          "category": "envoy-route",
          "titleEn": "Sichuan - Ya'an - Lhasa Ancient Tea Horse Road"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              103.04,
              30.01
            ],
            [
              102.23,
              29.91
            ],
            [
              101.96,
              30.05
            ],
            [
              100.27,
              29.99
            ],
            [
              99.11,
              30.0
            ],
            [
              97.17,
              31.14
            ],
            [
              91.17,
              29.65
            ]
          ]
        }
      }
    },
    {
      "id": "map-22-tea-horse-yunnan-myanmar",
      "packageId": "Goi-147",
      "category": "envoy-route",
      "dynastyOrEra": "Đường – Minh – Thanh – Cận đại",
      "titleVi": "Trà Mã Cổ Đạo Vân Nam – Phổ Nhĩ – Đại Lý – Miến Điện",
      "titleEn": "Yunnan - Pu'er - Dali - Myanmar Tea Horse Road",
      "titleZh": "滇缅茶马古道",
      "yearRange": "738 – 1945 CE",
      "boundingBoxLatLng": [
        21.46,
        95.58,
        26.1,
        101.47
      ],
      "waypoints": [
        {
          "nameVi": "Phổ Nhĩ (Tư Mao)",
          "nameZh": "普洱",
          "lat": 22.78,
          "lng": 100.97,
          "historicalNoteVi": "Trung tâm thu mua, ép bánh và đóng thuế trà Phổ Nhĩ từ Lục Đại Trà Sơn (Tây Song Bản Nạp), điểm khởi đầu các đoàn mã bang."
        },
        {
          "nameVi": "Đại Lý (Dương Tư Mỵ Thành)",
          "nameZh": "大理",
          "lat": 25.6,
          "lng": 100.27,
          "historicalNoteVi": "Kinh đô cổ Nam Chiếu và Đại Lý Quốc, nơi phân nhánh trà ngược lên Lệ Giang vào Tây Tạng hoặc rẽ tây sang Miến Điện."
        },
        {
          "nameVi": "Bảo Sơn (Vĩnh Xương)",
          "nameZh": "保山",
          "lat": 25.11,
          "lng": 99.16,
          "historicalNoteVi": "Quận cổ Vĩnh Xương thời Đông Hán nằm bên cầu xích sắt Tế Hồng vượt sông Lan Thương, đầu mối thương mại tây nam."
        },
        {
          "nameVi": "Đằng Xung (Đằng Việt)",
          "nameZh": "腾冲",
          "lat": 25.02,
          "lng": 98.49,
          "historicalNoteVi": "Thương trấn biên giới và quê hương nhiều thương bang Vân Nam chuyên buôn trà, tơ lụa sang Miến Điện đổi lấy ngọc phỉ thúy và bông sợi."
        },
        {
          "nameVi": "Bát Mạc (Bhamo)",
          "nameZh": "八莫",
          "lat": 24.25,
          "lng": 97.23,
          "historicalNoteVi": "Cảng sông đầu nguồn sông Irrawaddy tại miền bắc Miến Điện, nơi hàng hóa mã bang chuyển từ lưng la ngựa xuống thuyền buôn."
        },
        {
          "nameVi": "Mandalay",
          "nameZh": "曼德勒",
          "lat": 21.96,
          "lng": 96.08,
          "historicalNoteVi": "Cố đô hoàng gia Miến Điện và thị trường tiêu thụ lớn của trà Vân Nam, tơ Tứ Xuyên, đồng thời kết nối tiếp xuống Yangon và Ấn Độ."
        }
      ],
      "cartographicSources": [
        "Man thư (Phàn Xước, năm 863)",
        "Từ Hà Khách du ký – Điền du nhật ký (Từ Hoằng Tổ, năm 1638–1639)",
        "Vĩnh Xương phủ chí (Lưu Dục Kha biên soạn năm 1885)"
      ],
      "historicalShiftVi": "Tuyến Điền – Miến kế thừa hành lang Vĩnh Xương cổ đạo từ thời Hán và phát triển thành trục thương mại sôi động từ thời Nam Chiếu – Đại Lý đến nhà Thanh. Các đoàn mã bang xuất phát từ Phổ Nhĩ và Tư Mao chở trà bánh lên Đại Lý, vượt cầu Tế Hồng trên sông Lan Thương qua Vĩnh Xương (Bảo Sơn) và cửa khẩu Đằng Xung xuống Bát Mạc bên bờ sông Irrawaddy. Từ đây, tơ Tứ Xuyên, trà Phổ Nhĩ và đồ sắt đi thuyền về Mandalay, còn bông sợi, ngọc phỉ thúy, hổ phách và hàng hóa Ấn Độ Dương ngược về Vân Nam. Nhờ mạng lưới thương bang Hạc Khánh, Đằng Xung và Hỷ Châu, tuyến đường vận hành bền bỉ cho tới khi Đường bộ Điền – Miến mở năm 1938.",
      "historicalShiftEn": "The Yunnan-Myanmar Tea Horse Road inherited the Han-era Yongchang route and grew into a busy commercial trunk from the Nanzhao and Dali kingdoms through the Qing era. Muleteer caravans carried compressed Pu'er tea from Simao north to Dali, crossed the Lancang River over the Jihong iron-chain bridge into Baoshan (Yongchang), and descended through Tengchong to Bhamo on the Irrawaddy River. From Bhamo, Sichuan silk, Pu'er tea, and ironware shipped south to Mandalay, while Burmese jadeite, amber, raw cotton, and Indian Ocean goods moved north into Yunnan. Regional merchant guilds sustained this overland-riverine circuit until the Burma Road opened in 1938.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-22-tea-horse-yunnan-myanmar",
          "category": "envoy-route",
          "titleEn": "Yunnan - Pu'er - Dali - Myanmar Tea Horse Road"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              100.97,
              22.78
            ],
            [
              100.27,
              25.6
            ],
            [
              99.16,
              25.11
            ],
            [
              98.49,
              25.02
            ],
            [
              97.23,
              24.25
            ],
            [
              96.08,
              21.96
            ]
          ]
        }
      }
    },
    {
      "id": "map-23-kiakhta-tea-caravan",
      "packageId": "Goi-147",
      "category": "envoy-route",
      "dynastyOrEra": "Thanh",
      "titleVi": "Tuyến Lạc Đà Vạn Lý Trà Đạo Phúc Kiến – Sơn Tây – Khắc Đồ",
      "titleEn": "Ten Thousand Li Tea Road: Fujian - Shanxi - Kyakhta",
      "titleZh": "万里茶道恰克图线",
      "yearRange": "1689 – 1903 CE",
      "boundingBoxLatLng": [
        27.14,
        105.95,
        50.85,
        118.52
      ],
      "waypoints": [
        {
          "nameVi": "Hạ Mai – Vũ Di Sơn (Phúc Kiến)",
          "nameZh": "下梅—武夷山",
          "lat": 27.64,
          "lng": 118.02,
          "historicalNoteVi": "Bến sông khởi nguồn Vạn Lý Trà Đạo, nơi thương nhân Sơn Tây thu mua hồng trà và ô long Vũ Di từ các nhà vườn địa phương."
        },
        {
          "nameVi": "Hán Khẩu (Hồ Bắc)",
          "nameZh": "汉口",
          "lat": 30.58,
          "lng": 114.27,
          "historicalNoteVi": "Cảng tập kết và chế biến trà gạch lớn nhất lưu vực Trường Giang, nhận trà từ Phúc Kiến, Hồ Nam và Hồ Bắc để chuyển ngược sông Hán Thủy."
        },
        {
          "nameVi": "Kỳ Huyện – Bình Dao (Sơn Tây)",
          "nameZh": "祁县—平遥",
          "lat": 37.21,
          "lng": 112.18,
          "historicalNoteVi": "Tổng hành dinh của giới Tấn thương và hệ thống phiếu hiệu (ngân hàng chuyển hối) tài trợ vốn cho toàn bộ tuyến trà sang Nga."
        },
        {
          "nameVi": "Trương Gia Khẩu (Hà Bắc)",
          "nameZh": "张家口",
          "lat": 40.81,
          "lng": 114.88,
          "historicalNoteVi": "Cửa khẩu Trường Thành trọng yếu, nơi xe bò và đoàn ngựa nội địa bàn giao kiện trà cho các thương đội lạc đà vượt thảo nguyên."
        },
        {
          "nameVi": "Quy Hóa Thành (Hô Hòa Hạo Đặc)",
          "nameZh": "归化城",
          "lat": 40.84,
          "lng": 111.75,
          "historicalNoteVi": "Trung tâm hậu cần của các đại thương hiệu như Đại Thịnh Khôi, chuyên tuyển thuê hàng vạn lạc đà Mông Cổ cho hành trình qua sa mạc Gobi."
        },
        {
          "nameVi": "Khố Luân (Ulaanbaatar)",
          "nameZh": "库伦",
          "lat": 47.92,
          "lng": 106.92,
          "historicalNoteVi": "Trạm trung chuyển lớn tại Ngoại Mông nằm giữa thảo nguyên, nơi thương nhân giao dịch trà gạch như đơn vị tiền tệ phổ biến."
        },
        {
          "nameVi": "Khắc Đồ – Mãi Mãi Thành (Kyakhta)",
          "nameZh": "恰克图—买卖城",
          "lat": 50.35,
          "lng": 106.45,
          "historicalNoteVi": "Cặp thị trấn biên mậu Thanh – Nga lập theo Điều ước Khắc Đồ năm 1727, cửa ngõ đưa trà Trung Hoa tới Irkutsk, Moskva và Saint Petersburg."
        }
      ],
      "cartographicSources": [
        "Khâm định Đại Thanh hội điển sự lệ – Lý Phiên Viện (thế kỷ 19)",
        "Sóc phương bị thừa (Hà Thu Đào, năm 1860)",
        "Khắc Đồ thương mại sử liệu tuyển biên (Kho lưu trữ Lịch sử Đệ Nhất Trung Quốc)"
      ],
      "historicalShiftVi": "Sau Điều ước Ni Bố Sở (1689) và Điều ước Khắc Đồ (1727), tuyến Vạn Lý Trà Đạo trở thành mạch giao thương lục địa dài nhất đại lục Á – Âu suốt thế kỷ 18 và 19. Thương nhân Sơn Tây (Tấn thương) xây dựng chuỗi cung ứng khép kín: thu mua lá trà tại Hạ Mai (Vũ Di Sơn), đóng bánh tại Hán Khẩu, vận chuyển ngược Hán Thủy qua Hà Nam lên Sơn Tây rồi tập kết tại Trương Gia Khẩu và Quy Hóa Thành. Từ đây, những đoàn lạc đà hàng trăm con đi bộ hơn 40 ngày vượt sa mạc Gobi qua Khố Luân tới Mãi Mãi Thành – Khắc Đồ để đổi lấy da thú, len dạ và bạc Nga. Tuyến lạc đà này chỉ suy giảm sau khi đường sắt xuyên Siberia hoàn thành đầu thế kỷ 20.",
      "historicalShiftEn": "Following the 1689 Treaty of Nerchinsk and the 1727 Treaty of Kyakhta, the Ten Thousand Li Tea Road became the longest overland commercial artery in eighteenth- and nineteenth-century Eurasia. Shanxi merchants organized an integrated supply chain: buying leaf tea at Xiamei in the Wuyi Mountains, pressing tea bricks at Hankou, shipping north up the Han River through Henan and Shanxi to Zhangjiakou and Guihua. From Inner Mongolia, camel caravans trekked more than forty days across the Gobi Desert via Urga to Maimaicheng-Kyakhta, exchanging tea for Russian furs, woolens, and silver until the Trans-Siberian Railway shifted freight to rail after 1903.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-23-kiakhta-tea-caravan",
          "category": "envoy-route",
          "titleEn": "Ten Thousand Li Tea Road: Fujian - Shanxi - Kyakhta"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              118.02,
              27.64
            ],
            [
              114.27,
              30.58
            ],
            [
              112.18,
              37.21
            ],
            [
              114.88,
              40.81
            ],
            [
              111.75,
              40.84
            ],
            [
              106.92,
              47.92
            ],
            [
              106.45,
              50.35
            ]
          ]
        }
      }
    },
    {
      "id": "map-24-bashu-salt-road",
      "packageId": "Goi-147",
      "category": "envoy-route",
      "dynastyOrEra": "Tần Hán – Minh – Thanh",
      "titleVi": "Con Đường Muối Ba Thục Tự Cống – Nghi Tân – Quý Châu",
      "titleEn": "Bashu Ancient Salt Road: Zigong - Yibin - Guizhou",
      "titleZh": "巴蜀古盐道",
      "yearRange": "250 BCE – 1911 CE",
      "boundingBoxLatLng": [
        27.23,
        104.14,
        29.84,
        107.43
      ],
      "waypoints": [
        {
          "nameVi": "Tự Cống (Tự Lưu Tỉnh – Cống Tỉnh)",
          "nameZh": "自贡",
          "lat": 29.34,
          "lng": 104.78,
          "historicalNoteVi": "Kinh đô muối giếng sâu Trung Hoa với công nghệ khoan giếng Thân Hải sâu hơn 1.000 mét và đốt khí tự nhiên nấu muối."
        },
        {
          "nameVi": "Nghi Tân (Tự Châu)",
          "nameZh": "宜宾",
          "lat": 28.75,
          "lng": 104.64,
          "historicalNoteVi": "Bến hợp lưu sông Mân Giang và Kim Sa Giang, nơi thuyền muối từ bồn địa Tứ Xuyên phân tỏa sang Vân Nam và Quý Châu."
        },
        {
          "nameVi": "Lô Châu",
          "nameZh": "泸州",
          "lat": 28.87,
          "lng": 105.44,
          "historicalNoteVi": "Cảng chuyển tải lớn trên sông Đà Giang và Trường Giang, nơi các thương hội muối Sơn Tây, Thiểm Tây đặt hội quán và kho muối."
        },
        {
          "nameVi": "Hợp Giang",
          "nameZh": "合江",
          "lat": 28.81,
          "lng": 105.83,
          "historicalNoteVi": "Cửa sông Xích Thủy đổ vào Trường Giang, điểm chuyển muối từ thuyền lớn sang thuyền đáy bằng (oai thí cổ thuyền) để ngược ghềnh."
        },
        {
          "nameVi": "Xích Thủy (Cổ trấn Bính An)",
          "nameZh": "赤水",
          "lat": 28.59,
          "lng": 105.7,
          "historicalNoteVi": "Cửa ngõ đường thủy vào Quý Châu, tập trung các bến kéo thuyền qua ghềnh đá và trạm thu thuế muối Nhân Ngạn."
        },
        {
          "nameVi": "Nhân Hoài (Mao Đài Trấn)",
          "nameZh": "仁怀—茅台镇",
          "lat": 27.8,
          "lng": 106.41,
          "historicalNoteVi": "Bến Nhân Ngạn trọng yếu nơi muối Tứ Xuyên lên bờ đi đường núi, đồng thời thúc đẩy nghề nấu rượu Mao Đài phát đạt nhờ dòng thương nhân."
        },
        {
          "nameVi": "Tuân Nghĩa",
          "nameZh": "遵义",
          "lat": 27.73,
          "lng": 106.93,
          "historicalNoteVi": "Trung tâm phân phối muối vùng bắc Quý Châu, nơi các đoàn phu khuân vác và ngựa thồ đưa muối vào sâu các châu huyện miền núi."
        }
      ],
      "cartographicSources": [
        "Tứ Xuyên diêm pháp chí (Đinh Bảo Trinh chủ biên, năm 1882)",
        "Hoa Dương quốc chí – Thục chí (Thường Cừ, khoảng năm 348)",
        "Tuân Nghĩa phủ chí (Trịnh Trân và Mạc Hữu Chi, năm 1841)"
      ],
      "historicalShiftVi": "Do cao nguyên Quý Châu hoàn toàn không có mỏ muối, hệ thống Xuyên diêm nhập Kiềm (đưa muối Tứ Xuyên vào Quý Châu) trở thành tuyến hậu cần dân sinh và tài khóa sống còn suốt từ thời Minh – Thanh. Muối nấu bằng khí tự nhiên tại Tự Lưu Tỉnh và Cống Tỉnh (Tự Cống) được đóng bao xuôi sông Đà Giang tới Lô Châu, Hợp Giang rồi đổi sang loại thuyền gỗ đuôi lệch chuyên vượt ghềnh ngược dòng Xích Thủy vào Quý Châu qua bốn ngạn tiêu thụ (Vĩnh, Nhân, Kỳ, Phù). Tại các bến như Bính An và Mao Đài, hàng vạn phu muối và thương nhân tụ họp, làm hưng thịnh các hội quán Sơn Tây – Thiểm Tây, nghề nấu rượu và các cổ trấn dọc sông Xích Thủy.",
      "historicalShiftEn": "Because the Guizhou plateau lacked natural salt deposits, the Chuan-yan ru-Qian system (shipping Sichuan salt into Guizhou) functioned as an indispensable fiscal and subsistence artery during the Ming and Qing dynasties. Deep-well brine evaporated with natural gas at Zigong traveled down the Tuo River through Luzhou and Hejiang, where crews transferred salt sacks onto crooked-stern wooden boats engineered to ascend the Chishui River rapids. At designated distribution ports such as Bing'an and Maotai along the four licensed salt banks, salt merchants from Shanxi and Shaanxi built guildhalls, collected gabelle taxes, and stimulated local liquor distilling and mountain porter networks reaching Zunyi.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-24-bashu-salt-road",
          "category": "envoy-route",
          "titleEn": "Bashu Ancient Salt Road: Zigong - Yibin - Guizhou"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              104.78,
              29.34
            ],
            [
              104.64,
              28.75
            ],
            [
              105.44,
              28.87
            ],
            [
              105.83,
              28.81
            ],
            [
              105.7,
              28.59
            ],
            [
              106.41,
              27.8
            ],
            [
              106.93,
              27.73
            ]
          ]
        }
      }
    },
    {
      "id": "map-25-nguyen-du-envoy-1813",
      "packageId": "Goi-148",
      "category": "envoy-route",
      "dynastyOrEra": "Triều Nguyễn (Gia Long) – Thanh (Gia Khánh)",
      "titleVi": "Sứ Trình Nguyễn Du 1813: Nam Quan – Quế Lâm – Hồ Nam – Hán Khẩu – Yên Kinh",
      "titleEn": "Nguyen Du's 1813 Diplomatic Mission: Nam Quan - Guilin - Hunan - Hankou - Beijing",
      "titleZh": "阮攸癸酉北行路线",
      "yearRange": "1813 – 1814 CE",
      "boundingBoxLatLng": [
        20.53,
        105.35,
        40.4,
        116.9
      ],
      "waypoints": [
        {
          "nameVi": "Thăng Long (Hà Nội)",
          "nameZh": "升龙",
          "lat": 21.03,
          "lng": 105.85,
          "historicalNoteVi": "Nơi Chánh sứ Nguyễn Du cùng hai Phó sứ Đàm Ân Hầu và Trần Văn Dụng tập kết đoàn sứ bộ xuất hành tháng 2 năm Quý Dậu (1813)."
        },
        {
          "nameVi": "Ải Nam Quan (Trấn Nam Quan)",
          "nameZh": "镇南关",
          "lat": 21.97,
          "lng": 106.71,
          "historicalNoteVi": "Cửa ải làm lễ khai quan bàn giao sứ đoàn cho quan lại Quảng Tây hộ tống tiến vào địa phận nhà Thanh."
        },
        {
          "nameVi": "Nam Ninh",
          "nameZh": "南宁",
          "lat": 22.82,
          "lng": 108.37,
          "historicalNoteVi": "Trạm thủy lộ lớn trên sông Ung Giang, nơi sứ đoàn lên thuyền dịch đi ngược sông Tây Giang và Ly Giang."
        },
        {
          "nameVi": "Quế Lâm",
          "nameZh": "桂林",
          "lat": 25.27,
          "lng": 110.29,
          "historicalNoteVi": "Tỉnh thành Quảng Tây đón tiếp sứ đoàn, từ đây thuyền vượt kênh cổ Linh Cừ sang lưu vực sông Tương Giang."
        },
        {
          "nameVi": "Trường Sa (Hồ Nam)",
          "nameZh": "长沙",
          "lat": 28.23,
          "lng": 112.94,
          "historicalNoteVi": "Đô thị bên sông Tương Giang, nơi Nguyễn Du ghé thăm cổ tích Giả Nghị và sáng tác nhiều bài thơ hoài cổ."
        },
        {
          "nameVi": "Nhạc Dương – Hồ Động Đình",
          "nameZh": "岳阳—洞庭湖",
          "lat": 29.36,
          "lng": 113.13,
          "historicalNoteVi": "Bến vượt hồ Động Đình gần Nhạc Dương Lâu và mộ Đỗ Phủ tại Lỗi Dương, lưu dấu đậm nét trong tập Bắc hành tạp lục."
        },
        {
          "nameVi": "Hán Khẩu – Vũ Xương",
          "nameZh": "汉口—武昌",
          "lat": 30.58,
          "lng": 114.27,
          "historicalNoteVi": "Điểm kết thúc chặng thủy lộ dài dọc Trường Giang, nơi sứ đoàn bỏ thuyền lên kiệu ngựa đi đường bộ qua Hà Nam."
        },
        {
          "nameVi": "Khai Phong (Hà Nam)",
          "nameZh": "开封",
          "lat": 34.8,
          "lng": 114.31,
          "historicalNoteVi": "Chặng dịch lộ trung nguyên qua đồng bằng Hoàng Hà, nơi Nguyễn Du chứng kiến cảnh đói kém và viết bài Thái Bình mại ca giả."
        },
        {
          "nameVi": "Yên Kinh (Bắc Kinh)",
          "nameZh": "燕京",
          "lat": 39.9,
          "lng": 116.4,
          "historicalNoteVi": "Kinh đô nhà Thanh, nơi sứ đoàn yết kiến vua Gia Khánh, hoàn tất lễ tuế cống rồi khởi hành về nước mùa xuân 1814."
        }
      ],
      "cartographicSources": [
        "Bắc hành tạp lục (Nguyễn Du, năm 1813–1814)",
        "Đại Nam thực lục – Chính biên Đệ Nhất kỷ, Quyển 46 (Quốc sử quán triều Nguyễn)",
        "Thanh thực lục – Nhân Tông Duệ Hoàng Đế thực lục (Gia Khánh năm thứ 18)"
      ],
      "historicalShiftVi": "Tháng 2 năm Quý Dậu (1813), vua Gia Long cử Cần Chánh Điện Học Sĩ Nguyễn Du làm Chánh sứ dẫn đoàn tuế cống sang nhà Thanh. Hành trình kéo dài hơn một năm, đi qua Ải Nam Quan, xuôi thủy lộ Quảng Tây tới Quế Lâm, vượt kênh Linh Cừ sang Tương Giang qua Trường Sa, Động Đình Hồ và Hán Khẩu, sau đó chuyển sang đường bộ qua Hà Nam và Trực Lệ tới Yên Kinh. Dọc theo hàng trăm dịch trạm, Nguyễn Du trực tiếp quan sát đời sống dân chúng, di tích lịch sử và các nhân vật văn học Trung Hoa, kết tinh thành 131 bài thơ chữ Hán trong Bắc hành tạp lục. Tuyến đường chuẩn hóa này phản ánh quy chế ngoại giao chặt chẽ giữa triều Nguyễn và triều Thanh đầu thế kỷ 19.",
      "historicalShiftEn": "In the second lunar month of 1813, Emperor Gia Long appointed Grand Academician Nguyen Du as chief envoy leading the Nguyen dynasty's tribute mission to the Qing court. Over more than a year, the embassy crossed Nam Quan Gate, traveled by river through Nanning and Guilin, crossed the Lingqu Canal into the Xiang River via Changsha and Dongting Lake to Hankou, and switched to overland post roads across Henan and Zhili to Beijing. Along these relay stations, Nguyen Du observed commoners' hardships and historical monuments, composing 131 classical Chinese poems collected in Bac Hanh Tap Luc. The standardized itinerary reflected formal diplomatic logistics between Gia Long and Emperor Jiaqing.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-25-nguyen-du-envoy-1813",
          "category": "envoy-route",
          "titleEn": "Nguyen Du's 1813 Diplomatic Mission: Nam Quan - Guilin - Hunan - Hankou - Beijing"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              105.85,
              21.03
            ],
            [
              106.71,
              21.97
            ],
            [
              108.37,
              22.82
            ],
            [
              110.29,
              25.27
            ],
            [
              112.94,
              28.23
            ],
            [
              113.13,
              29.36
            ],
            [
              114.27,
              30.58
            ],
            [
              114.31,
              34.8
            ],
            [
              116.4,
              39.9
            ]
          ]
        }
      }
    },
    {
      "id": "map-26-le-quy-don-envoy-1760",
      "packageId": "Goi-148",
      "category": "envoy-route",
      "dynastyOrEra": "Lê Trung Hưng (Cảnh Hưng) – Thanh (Càn Long)",
      "titleVi": "Thủy lộ Sứ Đoàn Lê Quý Đôn 1760: Trường Giang – Đại Vận Hà – Yên Kinh",
      "titleEn": "Le Quy Don's 1760 Riverine Embassy: Yangtze - Grand Canal - Beijing",
      "titleZh": "黎贵惇北使通录水路",
      "yearRange": "1760 – 1762 CE",
      "boundingBoxLatLng": [
        21.47,
        106.21,
        40.41,
        119.91
      ],
      "waypoints": [
        {
          "nameVi": "Trấn Nam Quan",
          "nameZh": "镇南关",
          "lat": 21.97,
          "lng": 106.71,
          "historicalNoteVi": "Điểm khởi đầu chặng đất Thanh của sứ bộ Canh Thìn do Trần Huy Mật làm Chánh sứ, Lê Quý Đôn và Trịnh Xuân Thụ làm Phó sứ."
        },
        {
          "nameVi": "Quế Lâm",
          "nameZh": "桂林",
          "lat": 25.27,
          "lng": 110.29,
          "historicalNoteVi": "Nơi đoàn hoàn tất thủ tục hộ tống của Tuần phủ Quảng Tây trước khi vượt kênh Linh Cừ vào đất Hồ Quảng."
        },
        {
          "nameVi": "Vũ Xương (Trường Giang)",
          "nameZh": "武昌",
          "lat": 30.55,
          "lng": 114.31,
          "historicalNoteVi": "Bến cảng lớn trên Trường Giang, nơi sứ đoàn đổi sang tuyến thủy lộ đi về phía đông xuôi dòng Trường Giang thay vì đi bộ lên Hà Nam."
        },
        {
          "nameVi": "Cửu Giang (Giang Tây)",
          "nameZh": "九江",
          "lat": 29.71,
          "lng": 115.99,
          "historicalNoteVi": "Trạm thủy dịch gần núi Lư Sơn và hồ Bà Dương, nơi Lê Quý Đôn ghi chép kỹ phong vật và thủy văn Trường Giang."
        },
        {
          "nameVi": "Nam Kinh (Giang Ninh)",
          "nameZh": "南京",
          "lat": 32.06,
          "lng": 118.8,
          "historicalNoteVi": "Cố đô vùng Giang Nam, điểm dừng chân giao lưu học thuật và khảo sát sách vở trước khi nhập vào Đại Vận Hà."
        },
        {
          "nameVi": "Dương Châu (Đại Vận Hà)",
          "nameZh": "扬州",
          "lat": 32.39,
          "lng": 119.41,
          "historicalNoteVi": "Cửa ngõ thương mại sầm uất bậc nhất thời Càn Long trên kênh Đại Vận Hà, nối thông tuyến thuyền cống lên miền Bắc."
        },
        {
          "nameVi": "Tế Ninh (Sơn Đông)",
          "nameZh": "济宁",
          "lat": 35.41,
          "lng": 116.59,
          "historicalNoteVi": "Trụ sở Tổng đốc Hà Đạo quản lý hệ thống âu thuyền (tháp) điều tiết mực nước cho đoàn thuyền sứ vượt đê Sơn Đông."
        },
        {
          "nameVi": "Thông Châu – Yên Kinh",
          "nameZh": "通州—燕京",
          "lat": 39.91,
          "lng": 116.66,
          "historicalNoteVi": "Đầu bến phía bắc Đại Vận Hà dẫn vào Yên Kinh, nơi Lê Quý Đôn đối đáp văn chương với sứ thần Triều Tiên (Hồng Khải Hy, Lý Huy Trung) và học giả Chu Bội Liên."
        }
      ],
      "cartographicSources": [
        "Bắc sứ thông lục (Lê Quý Đôn, năm 1760–1762)",
        "Đại Việt sử ký tục biên (Sử quán triều Lê Trung Hưng)",
        "Quần thư khảo biện – lời tựa của Chu Bội Liên (năm 1761)"
      ],
      "historicalShiftVi": "Năm Canh Thìn (1760), triều Lê – Trịnh cử đoàn sứ bộ sang nhà Thanh báo tang vua Lê Ý Tông và tuế cống, trong đó Phó sứ Lê Quý Đôn đảm trách việc văn thư và đối đáp học thuật. Thay vì đi đường bộ từ Hán Khẩu qua Hà Nam, nhiều chặng của sứ đoàn tận dụng trọn vẹn thủy lộ Trường Giang qua Cửu Giang, Nam Kinh rồi ngược Đại Vận Hà qua Dương Châu, Hoài An, Tế Ninh tới Thông Châu và Yên Kinh. Nhờ đi qua vùng Giang Nam trù phú, Lê Quý Đôn có dịp mua sắm điển tịch, đàm đạo kinh sử với học giả Thanh như Chu Bội Liên và xướng họa cùng sứ đoàn Triều Tiên tại Yên Kinh. Toàn bộ nhật ký công vụ, công văn và lộ trình từng dịch trạm được ông biên tập thành bộ Bắc sứ thông lục.",
      "historicalShiftEn": "In 1760, the Le-Trinh court dispatched a major embassy to the Qianlong court, with Vice Envoy Le Quy Don handling diplomatic correspondence and scholarly exchanges. Rather than taking only overland post roads north of Wuhan, the mission utilized the Yangtze River through Jiujiang and Nanjing before entering the Grand Canal at Yangzhou and ascending lock gates through Jining to Tongzhou and Beijing. Passing through Jiangnan allowed Le Quy Don to acquire rare books, debate classical scholarship with Qing literati such as Zhu Peilian, and exchange poems with Korean envoys in Beijing. His detailed route log, memorials, and station records survive in Bac Su Thong Luc.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-26-le-quy-don-envoy-1760",
          "category": "envoy-route",
          "titleEn": "Le Quy Don's 1760 Riverine Embassy: Yangtze - Grand Canal - Beijing"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              106.71,
              21.97
            ],
            [
              110.29,
              25.27
            ],
            [
              114.31,
              30.55
            ],
            [
              115.99,
              29.71
            ],
            [
              118.8,
              32.06
            ],
            [
              119.41,
              32.39
            ],
            [
              116.59,
              35.41
            ],
            [
              116.66,
              39.91
            ]
          ]
        }
      }
    },
    {
      "id": "map-27-canton-fujian-tianjin-sea",
      "packageId": "Goi-148",
      "category": "envoy-route",
      "dynastyOrEra": "Minh – Thanh",
      "titleVi": "Hải trình Sứ Thần Quảng Châu – Phúc Kiến – Thiên Tân",
      "titleEn": "Maritime Envoy Route: Guangzhou - Fujian - Tianjin",
      "titleZh": "广闽津海道使程",
      "yearRange": "1403 – 1840 CE",
      "boundingBoxLatLng": [
        20.22,
        106.3,
        39.5,
        122.05
      ],
      "waypoints": [
        {
          "nameVi": "Cửa biển Đồ Sơn – Hải Phòng",
          "nameZh": "涂山海口",
          "lat": 20.72,
          "lng": 106.8,
          "historicalNoteVi": "Cửa biển phía đông đồng bằng Bắc Bộ, điểm xuất phát của thuyền công vụ và thương thuyền Đại Việt tiến vào vịnh Bắc Bộ."
        },
        {
          "nameVi": "Khâm Châu – Liêm Châu",
          "nameZh": "钦州—廉州",
          "lat": 21.98,
          "lng": 108.65,
          "historicalNoteVi": "Cụm cảng ven vịnh Bắc Bộ tiếp giáp biên giới, nơi thuyền sứ và thương thuyền neo đậu lấy nước ngọt trước khi vòng qua bán đảo Lôi Châu."
        },
        {
          "nameVi": "Quảng Châu",
          "nameZh": "广州",
          "lat": 23.13,
          "lng": 113.26,
          "historicalNoteVi": "Trụ sở Thị Bạc Ty Quảng Đông thời Minh và Quảng Đông Thập Tam Hành thời Thanh, cảng tiếp nhận chính các đoàn hải trình từ Nam Hải."
        },
        {
          "nameVi": "Tuyền Châu (Phúc Kiến)",
          "nameZh": "泉州",
          "lat": 24.87,
          "lng": 118.67,
          "historicalNoteVi": "Thương cảng lớn trên eo biển Đài Loan, nơi đặt Thị Bạc Ty Phúc Kiến giai đoạn đầu thời Minh và trạm hoa tiêu ven bờ."
        },
        {
          "nameVi": "Phúc Châu",
          "nameZh": "福州",
          "lat": 26.07,
          "lng": 119.3,
          "historicalNoteVi": "Cảng tiếp nhận sứ thần Lưu Cầu (Nhu Viễn Dịch) và trạm đóng tàu, sửa chữa thuyền công vụ trên tuyến hải đạo đông nam."
        },
        {
          "nameVi": "Ninh Ba (Chiết Giang)",
          "nameZh": "宁波",
          "lat": 29.87,
          "lng": 121.55,
          "historicalNoteVi": "Cảng Minh Châu đặt Thị Bạc Ty Chiết Giang, điểm trung chuyển quan trọng trước khi thuyền vượt vùng biển Hoàng Hải."
        },
        {
          "nameVi": "Đăng Châu – Bồng Lai (Sơn Đông)",
          "nameZh": "登州—蓬莱",
          "lat": 37.81,
          "lng": 120.76,
          "historicalNoteVi": "Hải cảng cổ trên mũi bán đảo Sơn Đông, trạm thủy quân canh giữ lối vào vịnh Bột Hải hướng về kinh đô."
        },
        {
          "nameVi": "Đại Cô Khẩu – Thiên Tân",
          "nameZh": "大沽口—天津",
          "lat": 39.0,
          "lng": 117.71,
          "historicalNoteVi": "Cửa sông Hải Hà dẫn trực tiếp lên Thiên Tân và Thông Châu, nơi tàu thuyền triều cống và vận lương cập bến tiếp cận Bắc Kinh."
        }
      ],
      "cartographicSources": [
        "Minh sử – Thực hóa chí & Ngoại quốc truyện (Trương Đình Ngọc, năm 1739)",
        "Thuận phong tương tống (Hải đồ hàng hải cổ thời Minh, thư viện Bodleian)",
        "Đại Nam thực lục – Chính biên (ghi chép phái bộ công vụ sang Quảng Đông và Phúc Kiến)"
      ],
      "historicalShiftVi": "Song song với tuyến sứ bộ đường bộ qua Trấn Nam Quan, hành lang hải đạo ven bờ từ vịnh Bắc Bộ qua Quảng Châu, Tuyền Châu, Phúc Châu, Ninh Ba vòng bán đảo Sơn Đông vào Đại Cô Khẩu (Thiên Tân) phục vụ các nhiệm vụ công vụ, hộ tống thuyền nạn, mua sắm vật tư và vận tải triều cống. Tận dụng gió mùa Tây Nam từ tháng 4 đến tháng 8 để đi lên phía bắc và gió mùa Đông Bắc vào mùa đông để hồi hương, thuyền buồm bám sát hệ thống hải đảo và các Thị Bạc Ty dọc duyên hải Hoa Nam – Hoa Đông. Đến thời Nguyễn (Gia Long và Minh Mạng), nhà nước thường xuyên cử thuyền công vụ (như tàu đồng, thuyền bọc đồng) theo tuyến hải trình này sang Quảng Đông, Hạ Môn và Phúc Kiến kết hợp giao thương và thu thập tình báo khu vực.",
      "historicalShiftEn": "Alongside the overland diplomatic road through Nam Quan, a coastal maritime corridor connected the Gulf of Tonkin to Guangzhou, Quanzhou, Fuzhou, Ningbo, Dengzhou, and Tianjin's Dagu Mouth. Sailing north on the southwest monsoon between April and August and returning on the northeast winter winds, official vessels, tribute ships, and distressed-mariner escorts navigated between Maritime Trade Superintendencies (Shibosi) and coastal beacon stations. Under the Nguyen emperors Gia Long and Minh Mang, state ships regularly sailed the southern leg of this sea lane to Guangdong and Fujian to purchase supplies, escort officials, and gather regional intelligence.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-27-canton-fujian-tianjin-sea",
          "category": "envoy-route",
          "titleEn": "Maritime Envoy Route: Guangzhou - Fujian - Tianjin"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              106.8,
              20.72
            ],
            [
              108.65,
              21.98
            ],
            [
              113.26,
              23.13
            ],
            [
              118.67,
              24.87
            ],
            [
              119.3,
              26.07
            ],
            [
              121.55,
              29.87
            ],
            [
              120.76,
              37.81
            ],
            [
              117.71,
              39.0
            ]
          ]
        }
      }
    },
    {
      "id": "map-28-namquan-langson-gate",
      "packageId": "Goi-148",
      "category": "envoy-route",
      "dynastyOrEra": "Lê Sơ – Minh – Mạc – Lê Trung Hưng – Nguyễn",
      "titleVi": "Hành lang Cửa ải Trấn Nam Quan – Lạng Sơn – Thăng Long",
      "titleEn": "Zhennan Pass (Nam Quan) - Lang Son - Thang Long Corridor",
      "titleZh": "镇南关—升龙驿道",
      "yearRange": "1428 – 1885 CE",
      "boundingBoxLatLng": [
        20.53,
        105.35,
        22.61,
        107.26
      ],
      "waypoints": [
        {
          "nameVi": "Thăng Long (Hà Nội)",
          "nameZh": "升龙",
          "lat": 21.03,
          "lng": 105.85,
          "historicalNoteVi": "Kinh đô Đại Việt, nơi tổ chức lễ ban sắc, tiễn sứ đoàn Bắc hành và đón tiếp sứ thần Trung Hoa tại công quán bên sông Nhị."
        },
        {
          "nameVi": "Kinh Bắc (Bắc Ninh)",
          "nameZh": "京北",
          "lat": 21.18,
          "lng": 106.07,
          "historicalNoteVi": "Trấn thành cửa ngõ phía bắc Thăng Long, trạm nghỉ đầu tiên của sứ bộ sau khi qua đò sông Hồng và sông Đuống."
        },
        {
          "nameVi": "Xương Giang (Bắc Giang)",
          "nameZh": "昌江",
          "lat": 21.27,
          "lng": 106.2,
          "historicalNoteVi": "Bến vượt sông Thương và thành cổ Xương Giang, chốt quân sự – hậu cần then chốt nối đồng bằng với vùng đồi núi trung du."
        },
        {
          "nameVi": "Ải Chi Lăng",
          "nameZh": "支棱关",
          "lat": 21.65,
          "lng": 106.58,
          "historicalNoteVi": "Thung lũng núi đá vôi hiểm yếu dài gần 20 km trên trục thiên lý, địa danh lịch sử gắn với chiến thắng quân Minh năm 1427."
        },
        {
          "nameVi": "Đoàn Thành (Lạng Sơn)",
          "nameZh": "谅山团城",
          "lat": 21.85,
          "lng": 106.76,
          "historicalNoteVi": "Trị sở trấn Lạng Sơn, nơi đặt công quán lớn kiểm kê cống phẩm, chỉnh đốn nghi trượng trước khi tiến lên biên giới."
        },
        {
          "nameVi": "Trấn Nam Quan (Ải Nam Quan)",
          "nameZh": "镇南关",
          "lat": 21.97,
          "lng": 106.71,
          "historicalNoteVi": "Cửa ải biên giới xây dựng quy mô từ thời Minh (Chiêu Đức Đài), địa điểm chính thức thực hiện nghi lễ khai quan bang giao Việt – Trung."
        },
        {
          "nameVi": "Bằng Tường (Quảng Tây)",
          "nameZh": "凭祥",
          "lat": 22.11,
          "lng": 106.76,
          "historicalNoteVi": "Châu thổ quan đầu tiên bên đất Quảng Tây tiếp nhận sứ đoàn Đại Việt và cấp thuyền xe đi tiếp về Ninh Minh, Nam Ninh."
        }
      ],
      "cartographicSources": [
        "Hồng Đức bản đồ – Thừa tuyên Lạng Sơn (thế kỷ 15)",
        "Đại Nam nhất thống chí – Tỉnh Lạng Sơn (Quốc sử quán triều Nguyễn)",
        "Lịch triều hiến chương loại chí – Bang giao chí (Phan Huy Chú, năm 1821)"
      ],
      "historicalShiftVi": "Từ sau năm 1428 đến năm 1885, trục đường thiên lý từ Thăng Long qua Kinh Bắc, Xương Giang, ải Chi Lăng, Đoàn Thành (Lạng Sơn) tới Trấn Nam Quan và Bằng Tường là cửa ngõ bang giao chính thức duy nhất giữa hai nước. Triều đình Đại Việt quy định nghiêm ngặt chế độ dịch trạm, phu kiệu và xây dựng hệ thống công quán kiên cố tại Bắc Ninh, Cần Dinh, Lạng Sơn và Chiêu Đức Đài để cử hành nghi lễ khai quan, kiểm tra biểu văn, ấn tín và cống phẩm. Về mặt địa chiến lược, chính hành lang núi non hẹp này cũng là tuyến phòng thủ biên cương trọng yếu bậc nhất bảo vệ vùng châu thổ sông Hồng suốt các thời Lê, Mạc, Tây Sơn và Nguyễn.",
      "historicalShiftEn": "From 1428 to 1885, the imperial highway linking Thang Long through Kinh Bac, Xuong Giang, Chi Lang Pass, and Lang Son to Zhennan Pass (Nam Quan) and Pingxiang served as the sole official diplomatic gateway between Vietnam and China. Vietnamese courts maintained relay stations, porter levies, and state guesthouses along this 160-kilometer route to conduct border-opening rituals, inspect tribute manifests, and escort imperial investiture missions. Strategically, the same limestone defiles and river crossings functioned as the primary northern defense line guarding the Red River Delta across the Le, Mac, Tay Son, and Nguyen dynasties.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-28-namquan-langson-gate",
          "category": "envoy-route",
          "titleEn": "Zhennan Pass (Nam Quan) - Lang Son - Thang Long Corridor"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              105.85,
              21.03
            ],
            [
              106.07,
              21.18
            ],
            [
              106.2,
              21.27
            ],
            [
              106.58,
              21.65
            ],
            [
              106.76,
              21.85
            ],
            [
              106.71,
              21.97
            ],
            [
              106.76,
              22.11
            ]
          ]
        }
      }
    },
    {
      "id": "map-29-ming-30li-relay-network",
      "packageId": "Goi-148",
      "category": "envoy-route",
      "dynastyOrEra": "Minh",
      "titleVi": "Mạng lưới Trạm Dịch 30 Lý Một Trạm Thời Minh",
      "titleEn": "Ming Dynasty 30-Li Postal Relay Network",
      "titleZh": "明代三十里一驿网",
      "yearRange": "1368 – 1644 CE",
      "boundingBoxLatLng": [
        31.56,
        115.8,
        40.4,
        119.64
      ],
      "waypoints": [
        {
          "nameVi": "Nam Kinh (Ứng Thiên Phủ)",
          "nameZh": "南京",
          "lat": 32.06,
          "lng": 118.8,
          "historicalNoteVi": "Kinh đô khai quốc nhà Minh và trung tâm xuất phát của Hội Đồng Quán cùng tuyến thủy mã dịch trạm Giang Nam."
        },
        {
          "nameVi": "Hoài An (Giang Tô)",
          "nameZh": "淮安",
          "lat": 33.5,
          "lng": 119.14,
          "historicalNoteVi": "Đầu mối giao cắt giữa Hoàng Hà cũ và Đại Vận Hà, đặt trạm thủy dịch lớn điều phối thuyền công vụ và thuyền lương."
        },
        {
          "nameVi": "Từ Châu",
          "nameZh": "徐州",
          "lat": 34.21,
          "lng": 117.28,
          "historicalNoteVi": "Nút giao dịch lộ bộ và thủy giữa Nam Kinh, Sơn Đông và Hà Nam, nổi tiếng với chuỗi trạm dịch cấp ngựa mật độ cao."
        },
        {
          "nameVi": "Tế Ninh (Sơn Đông)",
          "nameZh": "济宁",
          "lat": 35.41,
          "lng": 116.59,
          "historicalNoteVi": "Trạm trung chuyển trọng yếu trên đoạn cao nhất của Đại Vận Hà, cung cấp phu kéo thuyền và lương thảo cho sứ đoàn ngoại quốc."
        },
        {
          "nameVi": "Đức Châu",
          "nameZh": "德州",
          "lat": 37.45,
          "lng": 116.3,
          "historicalNoteVi": "Cửa ngõ nối Sơn Đông với Trực Lệ, nơi các sứ đoàn Đại Việt, Xiêm La và Lưu Cầu thường dừng kiểm tra phù kiểm (khám hợp)."
        },
        {
          "nameVi": "Thương Châu",
          "nameZh": "沧州",
          "lat": 38.3,
          "lng": 116.84,
          "historicalNoteVi": "Trạm thủy mã dịch ven kênh Nam Vận Hà, đảm bảo tốc độ truyền tin hỏa tốc về triều đình Bắc Kinh."
        },
        {
          "nameVi": "Bắc Kinh (Thuận Thiên Phủ)",
          "nameZh": "北京",
          "lat": 39.9,
          "lng": 116.4,
          "historicalNoteVi": "Kinh đô nhà Minh từ năm 1421, nơi đặt Hội Đồng Quán tiếp đón sứ thần các nước và Binh Bộ quản lý toàn bộ dịch hệ."
        }
      ],
      "cartographicSources": [
        "Đại Minh hội điển – Binh bộ: Dịch truyền (Lý Đông Dương và Thân Thời Hành, năm 1587)",
        "Hoàn Vũ thông chí (Trần Tuần biên soạn năm 1456)",
        "Đại Minh nhất thống chí (Lý Hiền chủ biên, năm 1461)"
      ],
      "historicalShiftVi": "Nhà Minh xây dựng mạng lưới thông tin và hậu cần quốc gia đồ sộ đặt dưới quyền quản lý trực tiếp của Binh Bộ, kết hợp ba tầng: dịch trạm (thủy dịch và mã dịch cách nhau 60 đến 80 lý), đệ vận sở (vận chuyển hàng nặng) và cấp sự phố (trạm chạy bộ truyền công văn cách nhau 10 đến 30 lý). Trục xương sống nối Nam Kinh với Bắc Kinh dọc Đại Vận Hà dài hơn 1.100 km là tuyến đông đúc nhất, đồng thời kết nối với nhánh Tây Nam dẫn xuống Quế Lâm và Trấn Nam Quan. Mọi sứ đoàn Đại Việt vào đất Minh đều mang khám hợp (phù kiểm) ghi rõ số người, số thuyền, số ngựa và khẩu phần ăn uống được cấp phát miễn phí tại từng trạm. Hệ thống này bảo đảm kỷ luật hành chính chặt chẽ nhưng cũng tạo gánh nặng tài chính lớn vào cuối thời Minh.",
      "historicalShiftEn": "The Ming dynasty operated a centralized communications and logistics network under the Ministry of War, combining three tiers: post stations (water and horse relays spaced 60 to 80 li apart), transport offices for heavy freight, and express courier posts spaced every 10 to 30 li. The Grand Canal trunk linking Nanjing to Beijing formed its busiest spine, feeding directly into the southwestern branch toward Guilin and Zhennan Pass. Foreign embassies from Dai Viet carried official tallies (kanhe) specifying authorized boats, horses, porters, and daily rations issued at each relay station. While maintaining strict administrative control across the empire, the immense upkeep costs strained late Ming finances.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-29-ming-30li-relay-network",
          "category": "envoy-route",
          "titleEn": "Ming Dynasty 30-Li Postal Relay Network"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              118.8,
              32.06
            ],
            [
              119.14,
              33.5
            ],
            [
              117.28,
              34.21
            ],
            [
              116.59,
              35.41
            ],
            [
              116.3,
              37.45
            ],
            [
              116.84,
              38.3
            ],
            [
              116.4,
              39.9
            ]
          ]
        }
      }
    },
    {
      "id": "map-30-ly-tran-yongzhou-qinzhou",
      "packageId": "Goi-148",
      "category": "envoy-route",
      "dynastyOrEra": "Lý – Trần – Tống – Nguyên",
      "titleVi": "Giao thông Lý – Trần: Lạng Sơn – Ung Châu – Khâm Châu",
      "titleEn": "Ly - Tran Cross-Border Corridors: Lang Son - Yongzhou - Qinzhou",
      "titleZh": "李陈邕州钦州通道",
      "yearRange": "1009 – 1400 CE",
      "boundingBoxLatLng": [
        20.53,
        105.35,
        23.32,
        109.7
      ],
      "waypoints": [
        {
          "nameVi": "Thăng Long",
          "nameZh": "升龙",
          "lat": 21.03,
          "lng": 105.85,
          "historicalNoteVi": "Kinh đô triều Lý và triều Trần, nơi điều phối sứ bộ ngoại giao sang Tống – Nguyên và các đoàn thương nhân biên mậu."
        },
        {
          "nameVi": "Lạng Châu (Lạng Sơn)",
          "nameZh": "谅州",
          "lat": 21.85,
          "lng": 106.76,
          "historicalNoteVi": "Trạm chuyển tiếp miền núi biên viễn thời Lý – Trần trước khi phân tỏa sang các trại biên phòng phía tây Quảng Tây."
        },
        {
          "nameVi": "Vĩnh Bình Trại (Ninh Minh)",
          "nameZh": "永平寨",
          "lat": 22.15,
          "lng": 106.85,
          "historicalNoteVi": "Cửa ngõ biên mậu và đồn trú thời Tống nằm trên sông Minh Giang, điểm tiếp nhận chính các sứ bộ Đại Việt thời Lý."
        },
        {
          "nameVi": "Thái Bình Trại (Sùng Tả)",
          "nameZh": "太平寨",
          "lat": 22.4,
          "lng": 107.36,
          "historicalNoteVi": "Trại phòng thủ và trạm trung chuyển trên sông Tả Giang dẫn thẳng về Ung Châu."
        },
        {
          "nameVi": "Ung Châu (Nam Ninh)",
          "nameZh": "邕州",
          "lat": 22.82,
          "lng": 108.37,
          "historicalNoteVi": "Thành lũy quân sự và trung tâm hành chính Quảng Nam Tây Lộ thời Tống, nơi diễn ra trận đánh lớn năm 1075–1076."
        },
        {
          "nameVi": "Khâm Châu",
          "nameZh": "钦州",
          "lat": 21.98,
          "lng": 108.65,
          "historicalNoteVi": "Cảng đặt Bác Dịch Trường (chợ biên mậu quốc doanh) thời Tống, nơi thương nhân Đại Việt đổi trầm hương, ngà voi lấy tơ lụa và sách vở."
        },
        {
          "nameVi": "Liêm Châu (Hợp Phố)",
          "nameZh": "廉州",
          "lat": 21.66,
          "lng": 109.2,
          "historicalNoteVi": "Cảng ven vịnh Bắc Bộ kết nối hải thương từ Vân Đồn và vùng duyên hải Đông Bắc Đại Việt."
        }
      ],
      "cartographicSources": [
        "Lĩnh Ngoại đại đáp (Chu Khứ Phi, năm 1178)",
        "Đại Việt sử ký toàn thư – Bản kỷ thời Lý và thời Trần (Ngô Sĩ Liên, năm 1479)",
        "Tống sử – Giao Chỉ truyện (Thoát Thoát, năm 1345)"
      ],
      "historicalShiftVi": "Trước khi Trấn Nam Quan được định chế hóa làm cửa ải độc đạo thời Minh, giao thông ngoại giao, thương mại và quân sự giữa Đại Việt thời Lý – Trần với nhà Tống và nhà Nguyên vận hành đồng thời trên hai tuyến: lục đạo từ Lạng Châu qua Vĩnh Bình Trại, Thái Bình Trại tới Ung Châu, và hải đạo ven bờ từ vùng Đông Bắc qua cảng Vân Đồn sang Khâm Châu, Liêm Châu. Sách Lĩnh Ngoại đại đáp của Chu Khứ Phi (1178) mô tả sinh động các Bác Dịch Trường tại Vĩnh Bình và Khâm Châu, nơi thương nhân hai nước trao đổi trầm hương, sừng tê, vàng bạc, muối và vải vóc lấy gấm lụa, giấy bút và điển tịch. Tuyến giao thông này cũng chính là trục hành quân trong chiến dịch phạt Tống của Lý Thường Kiệt (1075) và các cuộc kháng chiến chống Nguyên – Mông thế kỷ 13.",
      "historicalShiftEn": "Before Ming regulations concentrated diplomacy at Zhennan Pass, Ly and Tran era traffic between Dai Viet and the Song-Yuan empires operated across twin corridors: an overland trail from Lang Chau through Yongping and Taiping garrisons to Yongzhou (Nanning), and a coastal sea lane linking Van Don to Qinzhou and Lianzhou. Zhou Qufei's 1178 Lingwai Daida recorded bustling state-supervised border markets (boyichang) at Yongping and Qinzhou, where incense, ivory, gold, and salt were traded for silk brocades, paper, and books. The same corridors served as military axes during Ly Thuong Kiet's 1075 preemptive campaign and the thirteenth-century Yuan-Mongol invasions.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-30-ly-tran-yongzhou-qinzhou",
          "category": "envoy-route",
          "titleEn": "Ly - Tran Cross-Border Corridors: Lang Son - Yongzhou - Qinzhou"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              105.85,
              21.03
            ],
            [
              106.76,
              21.85
            ],
            [
              106.85,
              22.15
            ],
            [
              107.36,
              22.4
            ],
            [
              108.37,
              22.82
            ],
            [
              108.65,
              21.98
            ],
            [
              109.2,
              21.66
            ]
          ]
        }
      }
    },
    {
      "id": "map-31-phung-khac-khoan-1597",
      "packageId": "Goi-148",
      "category": "envoy-route",
      "dynastyOrEra": "Lê Trung Hưng (Quang Hưng) – Minh (Vạn Lịch)",
      "titleVi": "Sứ Trình Phùng Khắc Khoan 1597–1598 & Giao lưu Sứ Triều Tiên tại Yên Kinh",
      "titleEn": "Phung Khac Khoan's 1597-1598 Mission and Korean Envoy Exchange in Beijing",
      "titleZh": "冯克宽燕京使程",
      "yearRange": "1597 – 1598 CE",
      "boundingBoxLatLng": [
        20.53,
        105.35,
        40.4,
        119.3
      ],
      "waypoints": [
        {
          "nameVi": "Thăng Long",
          "nameZh": "升龙",
          "lat": 21.03,
          "lng": 105.85,
          "historicalNoteVi": "Kinh đô vừa được triều Lê Trung Hưng thu phục từ nhà Mạc, nơi Phùng Khắc Khoan (70 tuổi) nhận mệnh Chánh sứ cầu phong nhà Minh."
        },
        {
          "nameVi": "Trấn Nam Quan",
          "nameZh": "镇南关",
          "lat": 21.97,
          "lng": 106.71,
          "historicalNoteVi": "Nơi diễn ra cuộc hội khám biên giới tháng 4 năm 1597 giữa phái bộ nhà Lê và quan lại Minh trước khi sứ đoàn được phép Bắc tiến."
        },
        {
          "nameVi": "Nam Ninh",
          "nameZh": "南宁",
          "lat": 22.82,
          "lng": 108.37,
          "historicalNoteVi": "Trạm thủy lộ tiếp nhận sứ đoàn vào hệ thống dịch thuyền nhà Minh dọc sông Tây Giang."
        },
        {
          "nameVi": "Quế Lâm",
          "nameZh": "桂林",
          "lat": 25.27,
          "lng": 110.29,
          "historicalNoteVi": "Tỉnh thành Quảng Tây nơi sứ đoàn dừng nghỉ chuẩn bị vượt kênh Linh Cừ sang đất Hồ Quảng."
        },
        {
          "nameVi": "Trường Sa",
          "nameZh": "长沙",
          "lat": 28.23,
          "lng": 112.94,
          "historicalNoteVi": "Chặng hành trình qua đất Sở dọc sông Tương Giang, nguồn cảm hứng cho nhiều bài thơ trong Mai Lĩnh sứ hoa thi tập."
        },
        {
          "nameVi": "Nam Xương (Giang Tây)",
          "nameZh": "南昌",
          "lat": 28.68,
          "lng": 115.86,
          "historicalNoteVi": "Trạm dịch lớn vùng Giang Tây gần Đằng Vương Các, điểm nối tiếp ra Trường Giang hướng về Nam Kinh."
        },
        {
          "nameVi": "Nam Kinh",
          "nameZh": "南京",
          "lat": 32.06,
          "lng": 118.8,
          "historicalNoteVi": "Bồi đô nhà Minh, nơi sứ đoàn đổi sang tuyến Đại Vận Hà ngược lên kinh sư miền Bắc."
        },
        {
          "nameVi": "Yên Kinh (Bắc Kinh)",
          "nameZh": "燕京",
          "lat": 39.9,
          "lng": 116.4,
          "historicalNoteVi": "Nơi Phùng Khắc Khoan dâng 30 bài thơ mừng Vạn Thọ vua Vạn Lịch, nhận sắc phong và xướng họa nổi tiếng với Chánh sứ Triều Tiên Lý Túy Quang."
        }
      ],
      "cartographicSources": [
        "Mai Lĩnh sứ hoa thi tập (Phùng Khắc Khoan, năm 1597–1598)",
        "Chi Phong loại thuyết (Lý Túy Quang – Triều Tiên, năm 1614)",
        "Đại Việt sử ký toàn thư – Bản kỷ tục biên (Quang Hưng năm thứ 20–21)"
      ],
      "historicalShiftVi": "Sau khi nhà Lê Trung Hưng giành lại Thăng Long năm 1592, việc tranh thủ sự công nhận chính thống của nhà Minh trở thành nhiệm vụ ngoại giao cấp bách. Năm 1597, Công bộ Tả thị lang Phùng Khắc Khoan ở tuổi 70 lĩnh ấn Chánh sứ vượt Trấn Nam Quan, đi qua Nam Ninh, Quế Lâm, Trường Sa, Nam Xương và Nam Kinh tới Yên Kinh. Tại đây, ông dâng 30 bài thơ chúc thọ vua Minh Vạn Lịch, thuyết phục triều Minh ban sắc phong An Nam Đô Thống Sứ cho vua Lê Thế Tông. Đặc biệt, cuộc gặp gỡ và bút đàm xướng họa thơ văn giữa Phùng Khắc Khoan với Chánh sứ Triều Tiên Lý Túy Quang tại Công quán Yên Kinh đã mở ra truyền thống giao lưu học thuật Việt – Triều lâu dài trong không gian chữ Hán Đông Á.",
      "historicalShiftEn": "After the Restored Le dynasty recaptured Thang Long in 1592, securing formal diplomatic recognition from Ming China became urgent. In 1597, seventy-year-old Chief Envoy Phung Khac Khoan crossed Zhennan Pass and traveled via Nanning, Guilin, Changsha, Nanchang, and Nanjing to Beijing. At the Wanli court, he presented thirty birthday poems and secured Ming investiture for King Le The Tong as Military Commissioner of Annam. Equally lasting was his literary exchange and brush-talk at the Beijing guesthouse with Korean Chief Envoy Yi Sugwang, recorded in Mai Linh Su Hoa Thi Tap and Jibong Yuseol, inaugurating centuries of Vietnamese-Korean literati dialogue.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-31-phung-khac-khoan-1597",
          "category": "envoy-route",
          "titleEn": "Phung Khac Khoan's 1597-1598 Mission and Korean Envoy Exchange in Beijing"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              105.85,
              21.03
            ],
            [
              106.71,
              21.97
            ],
            [
              108.37,
              22.82
            ],
            [
              110.29,
              25.27
            ],
            [
              112.94,
              28.23
            ],
            [
              115.86,
              28.68
            ],
            [
              118.8,
              32.06
            ],
            [
              116.4,
              39.9
            ]
          ]
        }
      }
    },
    {
      "id": "map-32-ngo-thi-nham-rehe-1793",
      "packageId": "Goi-148",
      "category": "envoy-route",
      "dynastyOrEra": "Tây Sơn (Cảnh Thịnh) – Thanh (Càn Long)",
      "titleVi": "Sứ Đoàn Ngô Thì Nhậm – Phan Huy Ích Triều Kiến Nhiệt Hà 1793",
      "titleEn": "Ngo Thi Nham and Phan Huy Ich's 1793 Rehe Imperial Audience Mission",
      "titleZh": "吴时任热河行宫使程",
      "yearRange": "1793 CE",
      "boundingBoxLatLng": [
        20.53,
        105.35,
        41.49,
        118.44
      ],
      "waypoints": [
        {
          "nameVi": "Thăng Long (Bắc Thành)",
          "nameZh": "升龙",
          "lat": 21.03,
          "lng": 105.85,
          "historicalNoteVi": "Nơi tập kết hai sứ bộ Tây Sơn báo tang vua Quang Trung và cầu phong cho vua Cảnh Thịnh đầu năm Quý Sửu (1793)."
        },
        {
          "nameVi": "Trấn Nam Quan",
          "nameZh": "镇南关",
          "lat": 21.97,
          "lng": 106.71,
          "historicalNoteVi": "Cửa ải đón tiếp trọng thể sứ đoàn Tây Sơn theo nghi lễ ưu đãi đặc biệt của triều Càn Long sau bang giao năm 1790."
        },
        {
          "nameVi": "Quế Lâm",
          "nameZh": "桂林",
          "lat": 25.27,
          "lng": 110.29,
          "historicalNoteVi": "Điểm dừng công vụ tại Quảng Tây, nơi Ngô Thì Nhậm và Phan Huy Ích xử lý văn thư bang giao cùng Tuần phủ Quảng Tây."
        },
        {
          "nameVi": "Hán Khẩu",
          "nameZh": "汉口",
          "lat": 30.58,
          "lng": 114.27,
          "historicalNoteVi": "Đầu mối chuyển từ thủy lộ Hồ Quảng sang ngựa trạm đi gấp lên phía bắc cho kịp lễ Vạn Thọ mùa thu tại Nhiệt Hà."
        },
        {
          "nameVi": "Bắc Kinh",
          "nameZh": "北京",
          "lat": 39.9,
          "lng": 116.4,
          "historicalNoteVi": "Trạm dừng ngắn tại kinh sư trước khi sứ đoàn nhận lệnh tiến thẳng lên phía đông bắc theo ngự đạo tới Hành cung Nhiệt Hà."
        },
        {
          "nameVi": "Cổ Bắc Khẩu",
          "nameZh": "古北口",
          "lat": 40.68,
          "lng": 117.16,
          "historicalNoteVi": "Cửa ải Trường Thành hiểm yếu nối kinh đô Bắc Kinh với vùng Tắc Ngoại (Thừa Đức), nơi sứ đoàn ghi lại nhiều bài thơ biên ải."
        },
        {
          "nameVi": "Nhiệt Hà – Thừa Đức (Tị Thử Sơn Trang)",
          "nameZh": "热河—承德避暑山庄",
          "lat": 40.99,
          "lng": 117.94,
          "historicalNoteVi": "Hành cung mùa hè nhà Thanh, nơi Ngô Thì Nhậm và Phan Huy Ích dự yến tiệc Vạn Thọ và nhận sắc phong của vua Càn Long cho triều Cảnh Thịnh."
        }
      ],
      "cartographicSources": [
        "Tinh sà kỷ hành (Phan Huy Ích, năm 1793)",
        "Bang giao hảo thoại & Hàn các anh hoa (Ngô Thì Nhậm, cuối thế kỷ 18)",
        "Thanh thực lục – Cao Tông Thuần Hoàng Đế thực lục (Càn Long năm thứ 58)"
      ],
      "historicalShiftVi": "Sau khi hoàng đế Quang Trung băng hà năm 1792, triều Tây Sơn đối diện thử thách lớn trong việc giữ vững thế cân bằng ngoại giao với nhà Thanh. Năm Quý Sửu (1793), vua Cảnh Thịnh cử Chánh sứ Ngô Thì Nhậm (đi sứ báo tang và tạ ơn) cùng Phó sứ Phan Huy Ích dẫn đoàn lên phương Bắc. Khác với lộ trình thông thường chỉ dừng tại Bắc Kinh, sứ đoàn Tây Sơn được triệu tiến qua cửa ải Cổ Bắc Khẩu trên Vạn Lý Trường Thành thẳng tới Hành cung Nhiệt Hà (Tị Thử Sơn Trang, Thừa Đức) để dự lễ Vạn Thọ và diện kiến vua Càn Long. Bằng tài ứng đối sắc sảo, hai ông bảo toàn được vị thế ngoại giao ngang hàng mà Quang Trung gây dựng từ chuyến đi Nhiệt Hà năm 1790, lưu lại tư liệu quý trong Tinh sà kỷ hành và Bang giao hảo thoại.",
      "historicalShiftEn": "After Emperor Quang Trung died in 1792, the Tay Son court faced a delicate diplomatic transition with Qing China. In 1793, Emperor Canh Thinh dispatched Chief Envoy Ngo Thi Nham and Vice Envoy Phan Huy Ich north to report the mourning and request investiture. Going beyond the standard Beijing terminus, the embassy traveled north through Gubeikou Pass in the Great Wall along the imperial road to the Rehe Mountain Resort (Chengde) for Emperor Qianlong's autumn birthday ceremonies. Through poised diplomacy documented in Phan Huy Ich's Tinh Sa Ky Hanh and Ngo Thi Nham's Bang Giao Hao Thoai, the mission preserved the favorable diplomatic standing established during the 1790 Rehe visit.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-32-ngo-thi-nham-rehe-1793",
          "category": "envoy-route",
          "titleEn": "Ngo Thi Nham and Phan Huy Ich's 1793 Rehe Imperial Audience Mission"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              105.85,
              21.03
            ],
            [
              106.71,
              21.97
            ],
            [
              110.29,
              25.27
            ],
            [
              114.27,
              30.58
            ],
            [
              116.4,
              39.9
            ],
            [
              117.16,
              40.68
            ],
            [
              117.94,
              40.99
            ]
          ]
        }
      }
    },
    {
      "id": "map-33-quanzhou-champa-malacca",
      "packageId": "Goi-149",
      "category": "maritime-corridor",
      "dynastyOrEra": "Tống - Nguyên - Minh sơ (thế kỷ XI-XV)",
      "titleVi": "Hải trình Tuyền Châu – Chiêm Thành (Champa) – Malacca",
      "titleEn": "Quanzhou - Champa - Malacca Maritime Corridor",
      "titleZh": "泉州—占城—满剌加海道",
      "yearRange": "1087-1450",
      "boundingBoxLatLng": [
        2.19,
        102.25,
        24.91,
        118.67
      ],
      "waypoints": [
        {
          "nameVi": "Cảng Tuyền Châu (Thích Đồng Cảng)",
          "nameZh": "泉州刺桐港",
          "lat": 24.91,
          "lng": 118.67,
          "historicalNoteVi": "Đặt Thị Bạc Ti năm 1087 dưới thời Bắc Tống, làm cảng xuất phát chính của thuyền Phúc Kiến đi Nam Hải."
        },
        {
          "nameVi": "Đảo Nam Áo - Triều Châu",
          "nameZh": "南澳岛",
          "lat": 23.42,
          "lng": 117.02,
          "historicalNoteVi": "Điểm định vị la bàn nước và tránh gió chướng ven bờ giữa Phúc Kiến và Quảng Đông."
        },
        {
          "nameVi": "Cù Lao Chàm (Chiêm Bất Lao)",
          "nameZh": "占毕罗山",
          "lat": 15.96,
          "lng": 108.51,
          "historicalNoteVi": "Trạm lấy nước ngọt và chờ gió mùa của thương thuyền Trung Hoa trước khi xuôi xuống duyên hải miền Trung."
        },
        {
          "nameVi": "Cảng Thị Nại - Vijaya (Tân Châu Cảng)",
          "nameZh": "占城新州港",
          "lat": 13.78,
          "lng": 109.23,
          "historicalNoteVi": "Thương cảng trung tâm của vương quốc Champa, nơi trao đổi trầm hương, hồ tiêu và gốm men ngọc Long Tuyền."
        },
        {
          "nameVi": "Đảo Côn Lôn (Côn Đảo)",
          "nameZh": "昆仑山",
          "lat": 8.69,
          "lng": 106.61,
          "historicalNoteVi": "Cột mốc hàng hải bắt buộc trong kim chỉ nam hàng hải cổ để chuyển hướng sang bán đảo Mã Lai."
        },
        {
          "nameVi": "Cảng Malacca (Mãn Lạt Gia)",
          "nameZh": "满剌加港",
          "lat": 2.19,
          "lng": 102.25,
          "historicalNoteVi": "Cửa ngõ nối Biển Đông với Ấn Độ Dương, tập kết hương liệu quần đảo Maluku và tơ lụa Giang Nam."
        }
      ],
      "cartographicSources": [
        "《顺风相送》 (Thuận Phong Tương Tống, thủ bản hàng hải thế kỷ XV)",
        "《岛夷志略》 (Đảo Di Chí Lược, Uông Đại Uyên, 1349)",
        "《诸蕃志》 (Chư Phiên Chí, Triệu Nhữ Quát, 1225)"
      ],
      "historicalShiftVi": "Hải trình Tuyền Châu đi Chiêm Thành và Malacca vận hành theo chu kỳ gió mùa Đông Bắc từ tháng 11 đến tháng 2 để xuôi nam và gió mùa Tây Nam từ tháng 5 đến tháng 8 để hồi hương. Thuyền Phúc Kiến đáy chữ V có vách ngăn kín nước kết hợp la bàn nước chia 24 phương vị và kỹ thuật đo độ sâu bằng dây chì giúp tàu trọng tải 300 đến 500 tấn vượt Biển Đông trong 25 đến 35 ngày. Tuyến biển này mở rộng lưu lượng xuất khẩu gốm Đức Hóa, gốm Long Tuyền và tơ lụa Giang Nam, đổi lấy trầm hương Champa, hồ tiêu Sumatra và nhũ hương Ả Rập, hình thành mạng lưới thuế quan Thị Bạc Ti mang lại nguồn thu lớn cho ngân khố Tống Nguyên.",
      "historicalShiftEn": "The Quanzhou to Champa and Malacca sea lane operated strictly on the monsoon cycle, sailing south on the northeast monsoon between November and February and returning on the southwest monsoon from May to August. Fujian V-hulled junks with watertight bulkheads, 24-point wet compasses, and lead-line soundings carried 300 to 500 tons across the South China Sea in roughly one month. This corridor scaled exports of Dehua porcelain, Longquan celadon, and Jiangnan silk in exchange for Champa aloeswood, Sumatran pepper, and Arabian frankincense, generating substantial maritime customs revenues for Song and Yuan treasuries.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-33-quanzhou-champa-malacca",
          "category": "maritime-corridor",
          "titleEn": "Quanzhou - Champa - Malacca Maritime Corridor"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              118.67,
              24.91
            ],
            [
              117.02,
              23.42
            ],
            [
              108.51,
              15.96
            ],
            [
              109.23,
              13.78
            ],
            [
              106.61,
              8.69
            ],
            [
              102.25,
              2.19
            ]
          ]
        }
      }
    },
    {
      "id": "map-34-liujiagang-vandon-thapvan",
      "packageId": "Goi-149",
      "category": "maritime-corridor",
      "dynastyOrEra": "Lý - Trần - Minh sơ (thế kỷ XII-XV)",
      "titleVi": "Tuyến Lưu Gia Cảng Thái Thương – Vân Đồn – Bến Thập Vạn",
      "titleEn": "Liujiagang Taicang - Van Don - Thap Van Coastal Route",
      "titleZh": "刘家港—云屯港海路",
      "yearRange": "1149-1433",
      "boundingBoxLatLng": [
        20.99,
        107.56,
        31.51,
        121.55
      ],
      "waypoints": [
        {
          "nameVi": "Lưu Gia Cảng - Thái Thương",
          "nameZh": "太仓刘家港",
          "lat": 31.51,
          "lng": 121.26,
          "historicalNoteVi": "Hải cảng cửa sông Trường Giang được gọi là Lục Quốc Mã Đầu, điểm tập kết lương thực và tơ lụa Giang Nam."
        },
        {
          "nameVi": "Cảng Minh Châu - Ninh Ba",
          "nameZh": "宁波明州港",
          "lat": 29.87,
          "lng": 121.55,
          "historicalNoteVi": "Cảng trung chuyển tàu biển ven bờ Chiết Giang, cấp giấy phép thông hành và bổ sung thủy thủ."
        },
        {
          "nameVi": "Cảng Tuyền Châu - Phúc Kiến",
          "nameZh": "泉州港",
          "lat": 24.91,
          "lng": 118.67,
          "historicalNoteVi": "Điểm gom hàng gốm sứ Phúc Kiến và tiền đồng trước khi vượt eo biển Quỳnh Châu vào vịnh Bắc Bộ."
        },
        {
          "nameVi": "Cảng Hợp Phố - Bắc Hải",
          "nameZh": "合浦北海港",
          "lat": 21.48,
          "lng": 109.12,
          "historicalNoteVi": "Cảng ven vịnh Bắc Bộ gắn với nghề khai thác ngọc trai và trung chuyển hàng hóa Lĩnh Nam."
        },
        {
          "nameVi": "Thương cảng Vân Đồn (Cống Đông)",
          "nameZh": "云屯港",
          "lat": 20.99,
          "lng": 107.56,
          "historicalNoteVi": "Lập trang Vân Đồn năm 1149 thời Lý Anh Tông, cảng ngoại thương kiểm soát tàu buôn nước ngoài vào Đại Việt."
        },
        {
          "nameVi": "Bến Thập Vạn - Vạn Ninh",
          "nameZh": "十万津",
          "lat": 21.45,
          "lng": 107.98,
          "historicalNoteVi": "Điểm giao thương giáp ranh biển Quảng Yên - Khâm Châu, tiếp nhận ghe bầu chở muối, vải và gốm."
        }
      ],
      "cartographicSources": [
        "《大越史记全书》 (Đại Việt Sử Ký Toàn Thư, Ngô Sĩ Liên, 1479)",
        "《明实录》 (Minh Thực Lục, hồ sơ hải vận thời Vĩnh Lạc)",
        "《郑和航海图》 (Trịnh Hòa Hàng Hải Đồ, Mao Nguyên Nghi)"
      ],
      "historicalShiftVi": "Tuyến duyên hải nối Lưu Gia Cảng ở hạ lưu Trường Giang với Vân Đồn và Bến Thập Vạn tận dụng hành lang đảo chắn sóng dọc Chiết Giang, Phúc Kiến và vịnh Bắc Bộ. Tàu buôn cỡ trung trọng tải 100 đến 250 tấn sử dụng bản đồ ngắm núi ven bờ kết hợp định hướng la bàn nước, giúp giảm rủi ro bão khơi khi vận chuyển tơ lụa Thái Hồ, tiền đồng và dược liệu sang Đại Việt. Ở chiều ngược lại, thương cảng Vân Đồn do triều Lý lập năm 1149 và duy trì suốt thời Trần xuất khẩu gốm hoa nâu, trầm hương, ngọc trai và quế, đồng thời giữ ranh giới kiểm soát an ninh biển chặt chẽ không cho thương nhân ngoại quốc tiến sâu vào Thăng Long.",
      "historicalShiftEn": "The coastal corridor linking Liujiagang on the lower Yangtze with Van Don and Thap Van relied on sheltered island chains along Zhejiang, Fujian, and the Gulf of Tonkin. Medium junks of 100 to 250 tons combined landmark coastal piloting with compass bearings to move Taihu silk, copper cash, and medicinal herbs safely into Dai Viet while avoiding open-ocean typhoons. Established in 1149 under the Ly dynasty and expanded under the Tran, Van Don regulated foreign ships strictly at the outer archipelago, exporting brown-glazed ceramics, agarwood, pearls, and cinnamon while keeping foreign merchants away from the inland capital Thang Long.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-34-liujiagang-vandon-thapvan",
          "category": "maritime-corridor",
          "titleEn": "Liujiagang Taicang - Van Don - Thap Van Coastal Route"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              121.26,
              31.51
            ],
            [
              121.55,
              29.87
            ],
            [
              118.67,
              24.91
            ],
            [
              109.12,
              21.48
            ],
            [
              107.56,
              20.99
            ],
            [
              107.98,
              21.45
            ]
          ]
        }
      }
    },
    {
      "id": "map-35-zheng-he-seven-voyages",
      "packageId": "Goi-149",
      "category": "maritime-corridor",
      "dynastyOrEra": "Minh Vĩnh Lạc - Tuyên Đức (1405-1433)",
      "titleVi": "Hải trình 7 Chuyến Hạm đội Trịnh Hòa: Thái Bình Dương – Ấn Độ Dương – Đông Phi",
      "titleEn": "Seven Voyages of Zheng He: Pacific, Indian Ocean, and East Africa",
      "titleZh": "郑和七下西洋航线",
      "yearRange": "1405-1433",
      "boundingBoxLatLng": [
        -3.22,
        40.12,
        32.06,
        121.26
      ],
      "waypoints": [
        {
          "nameVi": "Xưởng Bảo Thuyền Long Giang Nam Kinh",
          "nameZh": "南京龙江宝船厂",
          "lat": 32.06,
          "lng": 118.74,
          "historicalNoteVi": "Cơ sở đóng các lớp thuyền lớn Bảo Thuyền, Mã Thuyền và Lương Thuyền với ụ tàu đào dọc sông Tần Hoài."
        },
        {
          "nameVi": "Lưu Gia Cảng Thái Thương",
          "nameZh": "太仓刘家港",
          "lat": 31.51,
          "lng": 121.26,
          "historicalNoteVi": "Nơi tập kết hơn 200 chiến thuyền cùng 27.000 thủy thủ và lập bia Thiên Phi Cung ký sự hải trình."
        },
        {
          "nameVi": "Cảng Thái Bình Trường Lạc",
          "nameZh": "长乐太平港",
          "lat": 25.96,
          "lng": 119.52,
          "historicalNoteVi": "Điểm trú đậu chờ gió mùa Đông Bắc và dựng bia Thiên Phi Linh Ứng năm 1431 trước chuyến đi thứ bảy."
        },
        {
          "nameVi": "Cảng Thị Nại - Chiêm Thành",
          "nameZh": "占城新州港",
          "lat": 13.78,
          "lng": 109.23,
          "historicalNoteVi": "Trạm dừng chân đầu tiên ngoài lãnh hải Trung Hoa để tiếp tế lương thực, nước ngọt và gỗ sửa thuyền."
        },
        {
          "nameVi": "Quan Xưởng Malacca",
          "nameZh": "满剌加官厂",
          "lat": 2.19,
          "lng": 102.25,
          "historicalNoteVi": "Căn cứ hậu cần có tường rào và kho hàng cố định của hạm đội nhà Minh trước khi vượt vịnh Bengal."
        },
        {
          "nameVi": "Cổ Lý - Calicut Ấn Độ",
          "nameZh": "古里港",
          "lat": 11.25,
          "lng": 75.78,
          "historicalNoteVi": "Điểm đến trọng yếu ở bờ Malabar, nơi hạm đội dựng bia kỷ niệm và chia phân đội đi vịnh Ba Tư."
        },
        {
          "nameVi": "Hốt Lỗ Mô Tư - Hormuz",
          "nameZh": "忽鲁谟斯",
          "lat": 27.06,
          "lng": 56.45,
          "historicalNoteVi": "Thương cảng cửa vịnh Ba Tư cung cấp đá quý, ngựa Ả Rập và phẩm màu xanh cô-ban Tô Ma Ly Thanh."
        },
        {
          "nameVi": "Mộc Cốt Đô Thúc và Ma Lâm Đông Phi",
          "nameZh": "木骨都束与麻林",
          "lat": -3.22,
          "lng": 40.12,
          "historicalNoteVi": "Cực tây nam của hạm đội tại duyên hải Swahili, tiếp nhận hươu cao cổ, ngà voi và hương liệu Đông Phi."
        }
      ],
      "cartographicSources": [
        "《武备志·郑和航海图》 (Trịnh Hòa Hàng Hải Đồ, Mao Nguyên Nghi, 1621)",
        "《瀛涯胜览》 (Doanh Nhai Thắng Lãm, Mã Hoan, 1451)",
        "《星槎胜览》 (Tinh Tra Thắng Lãm, Phí Tín, 1436)"
      ],
      "historicalShiftVi": "Bảy chuyến viễn dương của Trịnh Hòa từ 1405 đến 1433 đạt đỉnh cao tổ chức hàng hải nhà nước với quy mô mỗi đợt lên tới hơn 200 tàu và 27.000 người. Hạm đội phối hợp châm lộ la bàn nước cho tuyến ven bờ Đông Á với kỹ thuật Quá Dương Khiên Tinh đo độ cao sao Bắc Đẩu và sao Nam Cực bằng 12 bản gỗ tiêu chuẩn để vượt đại dương mở sang Ấn Độ và Đông Phi. Hệ thống quan xưởng hậu cần tại Malacca và Samudra cho phép duy trì chu kỳ hành trình hai năm, thúc đẩy triều cống mậu dịch quy mô lớn, du nhập phẩm màu cô-ban Ba Tư cho gốm xanh trắng Cảnh Đức Trấn trước khi nhà Minh thu hẹp hải quân vì áp lực tài khóa phương Bắc.",
      "historicalShiftEn": "Zheng He's seven expeditions between 1405 and 1433 scaled state-sponsored oceanic navigation to fleets exceeding 200 vessels and 27,000 personnel. Navigators paired wet-compass needle courses across East Asian seas with the Guoyang Qianxing celestial sighting board system, measuring Polaris and Southern Cross altitudes across 12 calibrated wooden plates to cross the open Indian Ocean to Calicut, Hormuz, and East Africa. Fortified supply depots at Malacca sustained two-year round trips, expanding tributary trade and importing Persian cobalt pigment for Jingdezhen blue-and-white porcelain until Ming fiscal priorities shifted toward northern frontier defense.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-35-zheng-he-seven-voyages",
          "category": "maritime-corridor",
          "titleEn": "Seven Voyages of Zheng He: Pacific, Indian Ocean, and East Africa"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              118.74,
              32.06
            ],
            [
              121.26,
              31.51
            ],
            [
              119.52,
              25.96
            ],
            [
              109.23,
              13.78
            ],
            [
              102.25,
              2.19
            ],
            [
              75.78,
              11.25
            ],
            [
              56.45,
              27.06
            ],
            [
              40.12,
              -3.22
            ]
          ]
        }
      }
    },
    {
      "id": "map-36-manila-zhangzhou-silver",
      "packageId": "Goi-149",
      "category": "maritime-corridor",
      "dynastyOrEra": "Minh Long Khánh - Vạn Lịch đến Thanh trung kỳ (1567-1815)",
      "titleVi": "Đường Bạc Thái Bình Dương: Acapulco – Manila – Nguyệt Cảng Chương Châu",
      "titleEn": "Trans-Pacific Silver Route: Acapulco - Manila - Yuegang Zhangzhou",
      "titleZh": "马尼拉—漳州月港白银航线",
      "yearRange": "1567-1815",
      "boundingBoxLatLng": [
        12.6,
        -99.91,
        24.44,
        144.79
      ],
      "waypoints": [
        {
          "nameVi": "Cảng Acapulco - Tân Tây Ban Nha",
          "nameZh": "阿卡普尔科港",
          "lat": 16.85,
          "lng": -99.91,
          "historicalNoteVi": "Cảng xuất phát hằng năm của thương thuyền Galleon chở bạc thỏi từ mỏ Potosi và Zacatecas sang châu Á."
        },
        {
          "nameVi": "Quần đảo Mariana - Đảo Guam",
          "nameZh": "关岛补给站",
          "lat": 13.44,
          "lng": 144.79,
          "historicalNoteVi": "Điểm tiếp nước ngọt và thực phẩm bắt buộc sau 70 ngày vượt Thái Bình Dương theo tín phong Đông Bắc."
        },
        {
          "nameVi": "Eo biển San Bernardino - Luzon",
          "nameZh": "圣贝纳迪诺海峡",
          "lat": 12.6,
          "lng": 124.16,
          "historicalNoteVi": "Lối hẹp hiểm trở có dòng hải lưu mạnh dẫn thuyền Galleon tiến vào vùng biển nội địa Philippines."
        },
        {
          "nameVi": "Vịnh Manila và Cảng Cavite",
          "nameZh": "马尼拉湾",
          "lat": 14.59,
          "lng": 120.98,
          "historicalNoteVi": "Khu chợ Parian nơi thương nhân Mân Nam đổi tơ lụa Hồ Châu và gốm Chương Châu lấy đồng bạc tám reales."
        },
        {
          "nameVi": "Quần đảo Bành Hồ",
          "nameZh": "澎湖列岛",
          "lat": 23.57,
          "lng": 119.58,
          "historicalNoteVi": "Trạm trung chuyển và điểm canh gió của đội thuyền buôn Phúc Kiến trên tuyến Đông Dương Châm Lộ."
        },
        {
          "nameVi": "Nguyệt Cảng - Hải Trừng Chương Châu",
          "nameZh": "漳州月港",
          "lat": 24.44,
          "lng": 117.81,
          "historicalNoteVi": "Cảng duy nhất được triều Minh mở lệnh hải cấm năm 1567, cấp văn dẫn cho hàng trăm thuyền đi Lữ Tống mỗi năm."
        }
      ],
      "cartographicSources": [
        "《东西洋考》 (Đông Tây Dương Khảo, Trương Tiếp, 1617)",
        "《明史·吕宋传》 (Minh Sử - Lữ Tống Truyện)",
        "Archivo General de Indias (Hồ sơ Thương thuyền Manila - Acapulco, Seville)"
      ],
      "historicalShiftVi": "Sau khi nhà Minh mở lệnh hải cấm có kiểm soát tại Nguyệt Cảng năm 1567 và Tây Ban Nha thiết lập tuyến Galleon năm 1565, đường bạc xuyên Thái Bình Dương nối thẳng mỏ bạc châu Mỹ với kinh tế Giang Nam. Thuyền Galleon xuôi tín phong ở vĩ độ 12 đến 14 độ Bắc từ Acapulco đến Manila, rồi vòng lên 38 đến 42 độ Bắc đón dòng hải lưu Kuroshio quay về châu Mỹ. Tại Manila, mỗi năm 30 đến 50 thuyền Mân Nam xuất khẩu tơ sống, vải lụa và gốm sứ để thu về hàng triệu peso bạc Tây Ban Nha, cung cấp nguồn kim loại trực tiếp cho cải cách thuế Nhất Điều Tiên Pháp và quá trình bạc hóa nền kinh tế Minh Thanh.",
      "historicalShiftEn": "Following the 1567 partial lifting of the Ming sea ban at Yuegang and the 1565 launch of the Manila Galleon, the trans-Pacific silver corridor directly connected American mines to China's coastal economy. Spanish galleons rode the trade winds near 12 to 14 degrees north from Acapulco to Manila and returned via the Kuroshio Current around 38 to 42 degrees north. Every year, 30 to 50 Hokkien junks exchanged raw silk, textiles, and Zhangzhou ceramics at Manila for millions of silver pesos, supplying the bullion that financed the Single Whip tax reform and monetized late Ming and Qing commerce.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-36-manila-zhangzhou-silver",
          "category": "maritime-corridor",
          "titleEn": "Trans-Pacific Silver Route: Acapulco - Manila - Yuegang Zhangzhou"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              -99.91,
              16.85
            ],
            [
              144.79,
              13.44
            ],
            [
              124.16,
              12.6
            ],
            [
              120.98,
              14.59
            ],
            [
              119.58,
              23.57
            ],
            [
              117.81,
              24.44
            ]
          ]
        }
      }
    },
    {
      "id": "map-37-chudau-hoian-nagasaki",
      "packageId": "Goi-149",
      "category": "maritime-corridor",
      "dynastyOrEra": "Lê sơ - Mạc - Chúa Nguyễn & Tokugawa (thế kỷ XV-XVII)",
      "titleVi": "Thương thuyền Gốm Chu Đậu & Hội An – Nagasaki",
      "titleEn": "Chu Dau Ceramics and Hoi An - Nagasaki Trade Route",
      "titleZh": "朱豆会安—长崎陶瓷航路",
      "yearRange": "1450-1700",
      "boundingBoxLatLng": [
        15.88,
        106.35,
        32.74,
        129.87
      ],
      "waypoints": [
        {
          "nameVi": "Trung tâm Gốm Chu Đậu - Hải Dương",
          "nameZh": "朱豆窑",
          "lat": 20.99,
          "lng": 106.35,
          "historicalNoteVi": "Vùng lò gốm hoa lam xuất khẩu bên sông Thái Bình, nơi sản xuất bình Tỳ Bà năm 1450 hiện lưu tại Topkapi."
        },
        {
          "nameVi": "Thương cảng Hội An - Cửa Đại Chiêm",
          "nameZh": "会安大占港",
          "lat": 15.88,
          "lng": 108.33,
          "historicalNoteVi": "Trung tâm mậu dịch Đàng Trong với khu phố Nhật và phố Hoa, gom tơ sống, đường cát, trầm hương và gốm."
        },
        {
          "nameVi": "Cảng Hải Khẩu - Đảo Hải Nam",
          "nameZh": "海南海口",
          "lat": 20.04,
          "lng": 110.33,
          "historicalNoteVi": "Điểm trú tránh gió mùa và bổ sung nước ngọt của thuyền Châu Ấn Nhật Bản và thuyền Đường trên đường ra bắc."
        },
        {
          "nameVi": "Cảng Hạ Môn - Phúc Kiến",
          "nameZh": "厦门港",
          "lat": 24.48,
          "lng": 118.08,
          "historicalNoteVi": "Căn cứ đóng tàu và môi giới hàng hóa của thương nhân Mân Nam kết nối Đàng Trong với Nagasaki."
        },
        {
          "nameVi": "Cảng Naha - Vương quốc Lưu Cầu",
          "nameZh": "琉球那霸港",
          "lat": 26.21,
          "lng": 127.68,
          "historicalNoteVi": "Trạm trung chuyển dọc chuỗi đảo Ryukyu đón dòng hải lưu Kuroshio đưa tàu tiến thẳng về Kyushu."
        },
        {
          "nameVi": "Dejima và Đường Nhân Quán Nagasaki",
          "nameZh": "长崎出岛与唐人屋敷",
          "lat": 32.74,
          "lng": 129.87,
          "historicalNoteVi": "Cửa ngõ duy nhất được Mạc phủ Tokugawa mở cho thuyền Hoa và tàu Hà Lan nhập tơ lụa và gốm Đông Nam Á."
        }
      ],
      "cartographicSources": [
        "《华夷变态》 (Hoa Di Biến Thái, Hayashi Shunsai, 1644-1728)",
        "《海外纪事》 (Hải Ngoại Kỷ Sự, Thích Đại Sán, 1696)",
        "Hồ sơ Khai quật Tàu đắm Cù Lao Chàm (Bảo tàng Lịch sử Quốc gia, 1997-2000)"
      ],
      "historicalShiftVi": "Tuyến mậu dịch gốm Chu Đậu và Hội An đi Nagasaki liên kết mạng lưới sông Thái Bình, cửa Đại Chiêm với dòng hải lưu Kuroshio lên Kyushu. Trong thế kỷ XV-XVI, gốm hoa lam Chu Đậu theo thuyền buôn vượt Biển Đông qua Cù Lao Chàm (xác tàu đắm chở hơn 240.000 hiện vật) tới Nhật Bản và Tây Á. Đến thế kỷ XVII, hơn 70 chuyến thuyền Châu Ấn Nhật Bản cùng hàng trăm lượt thuyền Hoa từ Hội An chở tơ tằm Đàng Trong, đường mía và gốm men ngọc sang Nagasaki, đổi lấy đồng đỏ và bạc nén Nhật Bản dùng để đúc tiền và vũ khí tại phủ Chúa Nguyễn.",
      "historicalShiftEn": "The ceramic and silk corridor linking Chu Dau and Hoi An with Nagasaki connected the Thai Binh river basin and Dai Chiem estuary to the northbound Kuroshio Current toward Kyushu. During the 15th and 16th centuries, Chu Dau blue-and-white wares traveled aboard merchant junks such as the Cu Lao Cham wreck carrying over 240,000 ceramic pieces. In the 17th century, more than 70 Japanese Red Seal ships and hundreds of Chinese junks sailed between Hoi An and Nagasaki, trading Dang Trong raw silk, cane sugar, and ceramics for Japanese bar copper and silver used to mint coinage in central Vietnam.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-37-chudau-hoian-nagasaki",
          "category": "maritime-corridor",
          "titleEn": "Chu Dau Ceramics and Hoi An - Nagasaki Trade Route"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              106.35,
              20.99
            ],
            [
              108.33,
              15.88
            ],
            [
              110.33,
              20.04
            ],
            [
              118.08,
              24.48
            ],
            [
              127.68,
              26.21
            ],
            [
              129.87,
              32.74
            ]
          ]
        }
      }
    },
    {
      "id": "map-38-jingdezhen-whampoa-batavia",
      "packageId": "Goi-149",
      "category": "maritime-corridor",
      "dynastyOrEra": "Thanh Khang Hy - Càn Long - Gia Khánh (1684-1842)",
      "titleVi": "Tuyến Gốm Cảnh Đức Trấn – Cảng Hoàng Phố Quảng Châu – Batavia",
      "titleEn": "Jingdezhen - Whampoa Canton - Batavia Porcelain Route",
      "titleZh": "景德镇—黄埔—巴达维亚瓷路",
      "yearRange": "1684-1842",
      "boundingBoxLatLng": [
        -6.12,
        105.78,
        29.29,
        117.21
      ],
      "waypoints": [
        {
          "nameVi": "Lò gốm Cảnh Đức Trấn - Giang Tây",
          "nameZh": "景德镇窑场",
          "lat": 29.29,
          "lng": 117.21,
          "historicalNoteVi": "Trung tâm sản xuất sứ xương trắng và sứ men lam quy mô công xưởng bên sông Xương Giang."
        },
        {
          "nameVi": "Hồ Bà Dương - Nam Xương",
          "nameZh": "鄱阳湖水运",
          "lat": 28.68,
          "lng": 115.89,
          "historicalNoteVi": "Tuyến thuyền đáy bằng chở sọt sứ xuôi sông Cám tiến về phía nam đến Cám Châu."
        },
        {
          "nameVi": "Đèo Mai Lĩnh - Nam Hùng",
          "nameZh": "大庾岭梅关古道",
          "lat": 25.31,
          "lng": 114.37,
          "historicalNoteVi": "Con đường lát đá dài hơn 30 km vượt núi Ngũ Lĩnh, nơi phu gánh chuyển sứ từ lưu vực Trường Giang sang Bắc Giang."
        },
        {
          "nameVi": "Thập Tam Hàng và Cảng Hoàng Phố Quảng Châu",
          "nameZh": "广州十三行与黄埔港",
          "lat": 23.09,
          "lng": 113.42,
          "historicalNoteVi": "Cảng ngoại thương độc quyền từ năm 1757, nơi vẽ men Quảng Thải và bốc xếp trà cùng sứ lên tàu viễn dương."
        },
        {
          "nameVi": "Eo biển Bangka",
          "nameZh": "邦加海峡",
          "lat": -2.35,
          "lng": 105.78,
          "historicalNoteVi": "Kênh biển tránh đá ngầm giữa Sumatra và đảo Bangka dẫn tàu Đông Ấn tiến vào biển Java."
        },
        {
          "nameVi": "Cảng Batavia - Jakarta",
          "nameZh": "巴达维亚港",
          "lat": -6.12,
          "lng": 106.81,
          "historicalNoteVi": "Tổng hành dinh châu Á của Công ty Đông Ấn Hà Lan (VOC), tái xuất sứ Thanh sang châu Âu và Đông Nam Á."
        }
      ],
      "cartographicSources": [
        "《粤海关志》 (Việt Hải Quan Chí, Lương Đình Nam, 1839)",
        "《景德镇陶录》 (Cảnh Đức Trấn Đào Lục, Lam Phổ, 1815)",
        "VOC Dagregisters van het Kasteel Batavia (Nhật ký Thương vụ Công ty Đông Ấn Hà Lan)"
      ],
      "historicalShiftVi": "Hành lang vận tải liên hợp thủy - bộ từ Cảnh Đức Trấn qua sông Cám, đèo Mai Lĩnh, sông Bắc Giang ra cảng Hoàng Phố và xuôi biển đến Batavia là trục xuất khẩu sứ lớn nhất thế kỷ XVIII. Sứ phôi trắng đóng thùng gỗ có trấu chống vỡ được hàng vạn phu gánh vượt đèo Mai Lĩnh rồi tráng men vẽ hoa văn theo đơn đặt hàng phương Tây tại Quảng Châu. Dưới chế độ Nhất Khẩu Thông Thương từ 1757, tàu buôn VOC và Anh xếp thùng sứ làm hàng dằn đáy khoang giữ cân bằng tàu và chống ẩm cho kiện trà Vũ Di bên trên, xuất khẩu hàng chục triệu sản phẩm sứ mỗi thập kỷ qua trạm trung chuyển Batavia.",
      "historicalShiftEn": "The multimodal river, mountain-pass, and oceanic chain from Jingdezhen down the Gan River, across the Meiling Pass to Whampoa, and south to Batavia formed the largest porcelain export system of the 18th century. Unpainted blanks packed in chaff-filled crates were portaged over the Nanling ridge and enamelled to European specifications in Canton workshops. Under the Canton System after 1757, Dutch VOC and British Indiamen stowed porcelain chests as waterproof bottom ballast beneath Wuyi tea cargoes, shipping tens of millions of ceramic vessels per decade through Batavia to European and Southeast Asian markets.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-38-jingdezhen-whampoa-batavia",
          "category": "maritime-corridor",
          "titleEn": "Jingdezhen - Whampoa Canton - Batavia Porcelain Route"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              117.21,
              29.29
            ],
            [
              115.89,
              28.68
            ],
            [
              114.37,
              25.31
            ],
            [
              113.42,
              23.09
            ],
            [
              105.78,
              -2.35
            ],
            [
              106.81,
              -6.12
            ]
          ]
        }
      }
    },
    {
      "id": "map-39-hk-macau-lingnan-19c",
      "packageId": "Goi-149",
      "category": "maritime-corridor",
      "dynastyOrEra": "Thanh Đạo Quang - Quang Tự (1842-1899)",
      "titleVi": "Mạng Cảng Hồng Kông – Ma Cao – Lĩnh Nam Thế kỷ XIX",
      "titleEn": "Hong Kong - Macau - Lingnan 19th-Century Port Network",
      "titleZh": "十九世纪港澳岭南海港网",
      "yearRange": "1842-1899",
      "boundingBoxLatLng": [
        21.48,
        109.1,
        23.35,
        116.68
      ],
      "waypoints": [
        {
          "nameVi": "Cảng Victoria - Đảo Hồng Kông",
          "nameZh": "香港维多利亚港",
          "lat": 22.29,
          "lng": 114.17,
          "historicalNoteVi": "Cảng nước sâu tự do thuế quan hình thành sau năm 1842, đầu mối tàu hơi nước và ngân hàng ngoại thương Nam Trung Hoa."
        },
        {
          "nameVi": "Cảng Nội - Bán đảo Ma Cao",
          "nameZh": "澳门内港",
          "lat": 22.19,
          "lng": 113.53,
          "historicalNoteVi": "Thương cảng lịch sử cửa Tây Châu Giang, chuyển hướng sang buôn bán ven bờ và dịch vụ hoa tiêu."
        },
        {
          "nameVi": "Pháo đài Hổ Môn - Đông Hoản",
          "nameZh": "东莞虎门",
          "lat": 22.8,
          "lng": 113.61,
          "historicalNoteVi": "Yết hầu đường thủy vào cửa sông Châu Giang với hệ thống trạm kiểm soát hải quan và pháo đài phòng thủ."
        },
        {
          "nameVi": "Sa Diện và Hoàng Phố Quảng Châu",
          "nameZh": "广州沙面与黄埔",
          "lat": 23.11,
          "lng": 113.24,
          "historicalNoteVi": "Trung tâm gom tơ sống Thuận Đức, trà và thủ công mỹ nghệ Lĩnh Nam kết nối tàu chạy tuyến ngày về Hồng Kông."
        },
        {
          "nameVi": "Thương cảng Sán Đầu - Triều Sán",
          "nameZh": "汕头港",
          "lat": 23.35,
          "lng": 116.68,
          "historicalNoteVi": "Cảng thông thương mở năm 1860, xuất khẩu đường mía Triều Châu và là cửa ngõ di dân sang Đông Nam Á."
        },
        {
          "nameVi": "Cảng Bắc Hải - Quảng Tây",
          "nameZh": "北海通商口岸",
          "lat": 21.48,
          "lng": 109.1,
          "historicalNoteVi": "Mở cửa theo Hiệp ước Yên Đài năm 1876, nối thương mại vịnh Bắc Bộ và hàng hóa Quảng Tây với Hồng Kông."
        }
      ],
      "cartographicSources": [
        "Imperial Maritime Customs Returns of Trade and Trade Reports (Báo cáo Tổng cục Hải quan Nhà Thanh, 1859-1899)",
        "《广州府志》 (Quảng Châu Phủ Chí, 1879)",
        "《海国图志》 (Hải Quốc Đồ Chí, Ngụy Nguyên, 1843)"
      ],
      "historicalShiftVi": "Trong nửa sau thế kỷ XIX, sự xuất hiện của tàu hơi nước thân sắt, cáp điện báo ngầm và các hiệp ước thông thương đã tái cấu trúc hoàn toàn mạng lưới cảng Lĩnh Nam. Cảng nước sâu Victoria của Hồng Kông với mớn nước trên 10 mét thay thế vai trò bến đậu tàu lớn của Ma Cao và Hoàng Phố, vận hành như kho trung chuyển miễn thuế gom tơ lụa Quảng Đông, đường Sán Đầu và lâm sản Bắc Hải qua đội tàu hơi nước ven bờ chạy lịch cố định. Mạng cảng này đồng thời gắn liền với hệ thống Kiều Phê chuyển tiền và di chuyển lao động Hoa kiều từ Triều Sán và Châu Giang sang Đông Nam Á.",
      "historicalShiftEn": "During the second half of the 19th century, iron-hulled steamships, submarine telegraph cables, and treaty port openings restructured the Lingnan maritime network. Hong Kong's deep-water Victoria Harbour, accommodating drafts exceeding 10 meters, superseded shallow anchorages at Macau and Whampoa as a duty-free entrepot. Scheduled coastal steamers fed Guangdong raw silk, Shantou cane sugar, and Beihai forest goods into Hong Kong's transshipment docks, while also anchoring overseas remittance channels and large-scale labor migration from Chaoshan and the Pearl River Delta to Southeast Asia.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-39-hk-macau-lingnan-19c",
          "category": "maritime-corridor",
          "titleEn": "Hong Kong - Macau - Lingnan 19th-Century Port Network"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              114.17,
              22.29
            ],
            [
              113.53,
              22.19
            ],
            [
              113.61,
              22.8
            ],
            [
              113.24,
              23.11
            ],
            [
              116.68,
              23.35
            ],
            [
              109.1,
              21.48
            ]
          ]
        }
      }
    },
    {
      "id": "map-40-ningbo-putuo-eastasia",
      "packageId": "Goi-149",
      "category": "maritime-corridor",
      "dynastyOrEra": "Đường - Tống - Nguyên - Minh (thế kỷ VIII-XVI)",
      "titleVi": "Cảng Minh Châu Ninh Ba – Phố Đà Sơn – Cao Ly & Nhật Bản",
      "titleEn": "Mingzhou Ningbo - Putuoshan - Goryeo and Japan Sea Route",
      "titleZh": "宁波明州港东亚航线",
      "yearRange": "750-1550",
      "boundingBoxLatLng": [
        29.87,
        121.56,
        37.84,
        130.4
      ],
      "waypoints": [
        {
          "nameVi": "Tam Giang Khẩu - Cảng Minh Châu Ninh Ba",
          "nameZh": "宁波明州三江口",
          "lat": 29.87,
          "lng": 121.56,
          "historicalNoteVi": "Cảng xuất phát chính của sứ đoàn Khiển Đường Sứ, Thị Bạc Ti thời Tống và thuyền Khám Hợp thời Minh."
        },
        {
          "nameVi": "Trấn Hải - Cửa sông Dũng Giang",
          "nameZh": "镇海招宝山",
          "lat": 29.96,
          "lng": 121.72,
          "historicalNoteVi": "Cửa biển kiểm soát thuế quan, chờ thủy triều lên để tàu biển rời sông Dũng tiến ra biển Đông Hoa."
        },
        {
          "nameVi": "Đảo Phố Đà Sơn - Quần đảo Chu San",
          "nameZh": "舟山普陀山",
          "lat": 30.01,
          "lng": 122.39,
          "historicalNoteVi": "Trạm neo đậu cuối cùng trước khi vượt biển khơi, nơi thủy thủ lễ Quan Âm cầu thuận gió sang Cao Ly và Nhật Bản."
        },
        {
          "nameVi": "Đảo Hắc Sơn - Tây Nam Cao Ly",
          "nameZh": "高丽黑山岛",
          "lat": 34.68,
          "lng": 125.43,
          "historicalNoteVi": "Cửa ngõ kiểm dịch và dẫn đường trên hải trình Bắc Tống sang Cao Ly được Từ Căng ghi chép năm 1123."
        },
        {
          "nameVi": "Cảng Lễ Thành - Khai Kinh Cao Ly",
          "nameZh": "高丽礼成港",
          "lat": 37.84,
          "lng": 126.44,
          "historicalNoteVi": "Thương cảng quốc gia của vương triều Cao Ly tiếp nhận gốm Việt Diêu, kinh sách và tơ lụa Giang Nam."
        },
        {
          "nameVi": "Cảng Hakata - Dazaifu Kyushu",
          "nameZh": "日本博多港",
          "lat": 33.6,
          "lng": 130.4,
          "historicalNoteVi": "Bến tiếp nhận chính của thương thuyền Tống Nguyên và thuyền Khám Hợp nhà Minh tại miền bắc Kyushu."
        }
      ],
      "cartographicSources": [
        "《宣和奉使高丽图经》 (Tuyên Hòa Phụng Sứ Cao Ly Đồ Kinh, Từ Căng, 1124)",
        "《宝庆四明志》 (Bảo Khánh Tứ Minh Chí, La Tuấn, 1227)",
        "《入唐求法巡礼行记》 (Nhập Đường Cầu Pháp Tuần Lễ Hành Ký, Viên Nhân, 847)"
      ],
      "historicalShiftVi": "Từ cuối thời Đường sang Tống và Minh, hành trình trực tiếp vượt biển Đông Hoa từ Minh Châu qua quần đảo Chu San tới Hắc Sơn (Cao Ly) và Hakata (Nhật Bản) rút ngắn thời gian đi biển xuống chỉ còn 5 đến 7 ngày khi có gió Tây Nam mùa hè. Nhờ kết nối trực tiếp với mạng kênh Chiết Đông dẫn vào Đại Vận Hà, Ninh Ba trở thành cảng độc quyền tiếp nhận sứ đoàn Cao Ly thời Tống và thuyền Khám Hợp Nhật Bản thời Minh. Tuyến biển này vận chuyển khối lượng lớn tiền đồng Bắc Tống, gốm men xanh Việt Diêu, kinh Phật và sách in khắc gỗ sang Đông Bắc Á, đổi lấy nhân sâm, giấy Cao Ly, lưu huỳnh và gươm Nhật.",
      "historicalShiftEn": "From the late Tang through the Song and Ming dynasties, direct East China Sea crossings from Mingzhou via the Zhoushan archipelago to Heuksando in Goryeo and Hakata in Japan cut transit times to five to seven days under summer southwest winds. Linked directly to the Zhedong Canal and the Grand Canal interior, Ningbo served as the designated official port for Song diplomatic missions to Goryeo and Ming Tally Trade ships from Japan. The corridor exported Song copper coins, Yue ware celadon, Buddhist texts, and woodblock editions in exchange for ginseng, Goryeo paper, sulfur, and Japanese blades.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-40-ningbo-putuo-eastasia",
          "category": "maritime-corridor",
          "titleEn": "Mingzhou Ningbo - Putuoshan - Goryeo and Japan Sea Route"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              121.56,
              29.87
            ],
            [
              121.72,
              29.96
            ],
            [
              122.39,
              30.01
            ],
            [
              125.43,
              34.68
            ],
            [
              126.44,
              37.84
            ],
            [
              130.4,
              33.6
            ]
          ]
        }
      }
    },
    {
      "id": "map-41-hangou-wu-canal",
      "packageId": "Goi-150",
      "category": "canal-grid",
      "dynastyOrEra": "Xuân Thu - Ngô Vương Phù Sai (486 TCN)",
      "titleVi": "Cù Đường Hạp Câu Thời Ngô Phù Sai 486 TCN",
      "titleEn": "Hangou Canal Built by King Fuchai of Wu (486 BCE)",
      "titleZh": "春秋吴王夫差邗沟",
      "yearRange": "486 TCN-482 TCN",
      "boundingBoxLatLng": [
        32.41,
        119.03,
        33.62,
        119.44
      ],
      "waypoints": [
        {
          "nameVi": "Thành Hàm Thành - Dương Châu",
          "nameZh": "扬州邗城",
          "lat": 32.41,
          "lng": 119.41,
          "historicalNoteVi": "Điểm khởi đào kênh năm 486 TCN dưới chân thành Hàm Thành, lấy nước trực tiếp từ hạ lưu sông Trường Giang."
        },
        {
          "nameVi": "Hồ Xạ Dương - Cao Bưu",
          "nameZh": "高邮射阳湖",
          "lat": 32.78,
          "lng": 119.44,
          "historicalNoteVi": "Đoạn kênh cổ lợi dụng dãy đầm hồ tự nhiên vùng Lý Hạ Hà để giảm khối lượng đào đất thủ công."
        },
        {
          "nameVi": "Vùng hồ Bảo Ứng",
          "nameZh": "宝应湖区",
          "lat": 33.23,
          "lng": 119.32,
          "historicalNoteVi": "Hành lang nối tiếp chuỗi hồ trũng hướng bắc, tạo mặt nước rộng cho thuyền chở quân lương nước Ngô."
        },
        {
          "nameVi": "Mạt Khẩu - Hoài An",
          "nameZh": "淮安末口",
          "lat": 33.55,
          "lng": 119.14,
          "historicalNoteVi": "Cửa đổ của tuyến kênh cổ vào sông Hoài tại phía bắc Hoài An, hoàn tất tuyến thông thủy Giang - Hoài."
        },
        {
          "nameVi": "Cửa hợp lưu sông Hoài",
          "nameZh": "淮河入水口",
          "lat": 33.62,
          "lng": 119.03,
          "historicalNoteVi": "Điểm đội thuyền chiến nước Ngô nhập dòng sông Hoài để tiến lên phía bắc tranh bá tại hội Hoàng Trì."
        }
      ],
      "cartographicSources": [
        "《左传·哀公九年》 (Tả Truyện - Ai Công Năm Thứ 9)",
        "《水经注·淮水》 (Thủy Kinh Chú, Lịch Đạo Nguyên, thế kỷ VI)",
        "《国语·吴语》 (Quốc Ngữ - Ngô Ngữ)"
      ],
      "historicalShiftVi": "Năm 486 TCN, Ngô Vương Phù Sai cho đắp thành Hàm Thành tại Dương Châu và đào tuyến kênh Hàm Câu (Hạp Câu) dài khoảng 150 km nối sông Trường Giang với sông Hoài. Kỹ sư thời Xuân Thu không đào đường thẳng mà khéo léo nối liền chuỗi hồ đầm tự nhiên như Phàn Lương, Bác Chi và Xạ Dương, giúp giảm đáng kể sức người và tránh chênh lệch cao độ địa hình. Công trình ban đầu phục vụ vận chuyển quân lương và chiến thuyền nước Ngô lên bắc đánh nước Tề và hội minh Hoàng Trì năm 482 TCN, nhưng về lâu dài trở thành đoạn thủy đạo nhân tạo cổ nhất đặt nền móng cho toàn bộ Đại Vận Hà.",
      "historicalShiftEn": "In 486 BCE, King Fuchai of Wu fortified Hancheng at Yangzhou and excavated the 150-kilometer Hangou Canal connecting the Yangtze and Huai rivers. Rather than cutting a rigid straight trench, Spring and Autumn engineers linked natural marshes and lakes including Sheyang Lake, minimizing earthwork volume and equalizing water gradients across the plain. Built initially to move Wu warships and military rations north against Qi and toward the Huangchi covenant of 482 BCE, this waterway remained in continuous hydraulic evolution as the oldest artificial segment of China's Grand Canal.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-41-hangou-wu-canal",
          "category": "canal-grid",
          "titleEn": "Hangou Canal Built by King Fuchai of Wu (486 BCE)"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              119.41,
              32.41
            ],
            [
              119.44,
              32.78
            ],
            [
              119.32,
              33.23
            ],
            [
              119.14,
              33.55
            ],
            [
              119.03,
              33.62
            ]
          ]
        }
      }
    },
    {
      "id": "map-42-yongjiqu-sui-canal",
      "packageId": "Goi-150",
      "category": "canal-grid",
      "dynastyOrEra": "Tùy Dương Đế - Đại Nghiệp (608-611)",
      "titleVi": "Vĩnh Tế Cừ Tùy Dương Đế: Lạc Dương – Trác Quận Bắc Kinh",
      "titleEn": "Sui Dynasty Yongji Canal: Luoyang to Zhuojun Beijing",
      "titleZh": "隋代永济渠",
      "yearRange": "608-611",
      "boundingBoxLatLng": [
        34.81,
        113.06,
        39.89,
        116.84
      ],
      "waypoints": [
        {
          "nameVi": "Bến Lạc Khẩu - Củng Nghĩa",
          "nameZh": "洛阳洛口",
          "lat": 34.81,
          "lng": 113.06,
          "historicalNoteVi": "Cửa sông Lạc đổ ra Hoàng Hà, nơi đặt kho lương Lạc Khẩu Thương kết nối trực tiếp với Vĩnh Tế Cừ."
        },
        {
          "nameVi": "Cửa sông Thấm Thủy",
          "nameZh": "沁水入河口",
          "lat": 35.02,
          "lng": 113.52,
          "historicalNoteVi": "Điểm dẫn nước sông Thấm chảy về phía nam vào Hoàng Hà và mở nhánh đông bắc nối sang sông Vệ."
        },
        {
          "nameVi": "Tuấn Huyện - Đoạn sông Vệ Hà Nam",
          "nameZh": "浚县卫河段",
          "lat": 35.67,
          "lng": 114.55,
          "historicalNoteVi": "Tuyến cải tạo dòng Bạch Câu thời Tào Tháo, lợi dụng lưu lượng nước ổn định từ dãy Thái Hàng."
        },
        {
          "nameVi": "Lâm Thanh - Tây Sơn Đông",
          "nameZh": "临清运河口",
          "lat": 36.84,
          "lng": 115.7,
          "historicalNoteVi": "Nút giao thủy lợi trên bình nguyên Hoa Bắc nơi dòng nước chuyển hướng đi qua Thương Châu."
        },
        {
          "nameVi": "Thương Châu - Hà Bắc",
          "nameZh": "沧州运河段",
          "lat": 38.3,
          "lng": 116.84,
          "historicalNoteVi": "Đoạn sông Nam Vận Hà đào nối các nhánh lưu vực Hải Hà, cung cấp nước tưới và vận tải lương thảo."
        },
        {
          "nameVi": "Trác Quận - Kế Thành Bắc Kinh",
          "nameZh": "涿郡蓟城",
          "lat": 39.89,
          "lng": 116.36,
          "historicalNoteVi": "Điểm cuối phía bắc của Đại Vận Hà thời Tùy, tổng hành dinh tập kết quân nhu cho các chiến dịch Liêu Đông."
        }
      ],
      "cartographicSources": [
        "《隋书·炀帝纪》 (Tùy Thư - Dương Đế Kỷ, Ngụy Trưng, 636)",
        "《资治通鉴·隋纪》 (Tư Trị Thông Giám, Tư Mã Quang, 1084)",
        "《元和郡县图志》 (Nguyên Hòa Quận Huyện Đồ Chí, Lý Cát Phủ, 813)"
      ],
      "historicalShiftVi": "Vĩnh Tế Cừ được Tùy Dương Đế huy động hơn một triệu dân phu Hà Bắc đào năm Đại Nghiệp thứ tư (608), dài gần 1.000 km từ cửa sông Thấm gần Lạc Dương tới Trác Quận (Bắc Kinh). Công trình áp dụng nguyên lý nối dòng tự nhiên, dẫn nước sông Thấm vào hệ thống Vệ Hà và mạng lưới Hải Hà để đảm bảo mớn nước cho thuyền trọng tải lớn vượt qua vùng đồng bằng Hoa Bắc khô hạn. Nhờ trục thủy vận này, triều Tùy chuyển thẳng hàng triệu thạch lương thực Giang Hoài tới tiền tuyến đông bắc, đồng thời biến vùng Bắc Kinh thành đầu mối thương mại nội địa lâu dài của các triều Đường, Tống và Liêu Kim.",
      "historicalShiftEn": "Excavated in 608 CE by over one million conscripted laborers under Emperor Yang of Sui, the Yongji Canal stretched nearly 1,000 kilometers from the Qin River near Luoyang to Zhuojun in modern Beijing. Hydraulic engineers linked the Qin, Wei, and Hai river basins to sustain navigable depth across the arid North China Plain without excessive pumping. The canal enabled the Sui court to ship millions of dan of southern grain directly to its northeastern military frontier, permanently integrating the Beijing basin into China's north-south inland transport economy.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-42-yongjiqu-sui-canal",
          "category": "canal-grid",
          "titleEn": "Sui Dynasty Yongji Canal: Luoyang to Zhuojun Beijing"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              113.06,
              34.81
            ],
            [
              113.52,
              35.02
            ],
            [
              114.55,
              35.67
            ],
            [
              115.7,
              36.84
            ],
            [
              116.84,
              38.3
            ],
            [
              116.36,
              39.89
            ]
          ]
        }
      }
    },
    {
      "id": "map-43-tongjiqu-sui-canal",
      "packageId": "Goi-150",
      "category": "canal-grid",
      "dynastyOrEra": "Tùy Dương Đế - Đại Nghiệp (605-618)",
      "titleVi": "Thông Tế Cừ Tùy Dương Đế: Lạc Dương – Hoài Âm",
      "titleEn": "Sui Dynasty Tongji Canal: Luoyang to Huaiyin",
      "titleZh": "隋代通济渠",
      "yearRange": "605-618",
      "boundingBoxLatLng": [
        33.01,
        112.45,
        34.88,
        119.14
      ],
      "waypoints": [
        {
          "nameVi": "Tây Uyển Lạc Dương",
          "nameZh": "洛阳西苑",
          "lat": 34.62,
          "lng": 112.45,
          "historicalNoteVi": "Đoạn dẫn nước Cốc Thủy và Lạc Thủy xuyên qua Đông Đô Lạc Dương đổ ra Hoàng Hà tại Bản Chử."
        },
        {
          "nameVi": "Bản Chử - Huỳnh Dương",
          "nameZh": "荥阳板渚",
          "lat": 34.88,
          "lng": 113.38,
          "historicalNoteVi": "Cửa lấy nước lớn từ Hoàng Hà vào lòng kênh Biện Hà, quyết định lưu lượng toàn tuyến Thông Tế Cừ."
        },
        {
          "nameVi": "Biện Châu - Khai Phong",
          "nameZh": "汴州开封",
          "lat": 34.79,
          "lng": 114.31,
          "historicalNoteVi": "Trung tâm thương mại bên bờ Biện Hà, sau phát triển thành kinh đô Biện Kinh phồn thịnh thời Bắc Tống."
        },
        {
          "nameVi": "Thương Khâu - Tống Thành",
          "nameZh": "商丘宋城",
          "lat": 34.41,
          "lng": 115.65,
          "historicalNoteVi": "Bến trung chuyển trọng yếu trên đoạn giữa kênh Thông Tế với hệ thống đê trồng liễu giữ đất."
        },
        {
          "nameVi": "Tứ Châu - Vu Thai",
          "nameZh": "泗州盱眙",
          "lat": 33.01,
          "lng": 118.54,
          "historicalNoteVi": "Cửa Biện Khẩu nơi Thông Tế Cừ nhập vào dòng sông Hoài, điểm kiểm soát thuế thuyền lương lớn nhất thời Đường Tống."
        },
        {
          "nameVi": "Sơn Dương - Hoài Âm",
          "nameZh": "淮阴山阳",
          "lat": 33.55,
          "lng": 119.14,
          "historicalNoteVi": "Điểm nối tiếp vào kênh Sơn Dương Độc (Hàm Câu cải tạo) để xuôi thẳng xuống Dương Châu và Giang Nam."
        }
      ],
      "cartographicSources": [
        "《隋书·食货志》 (Tùy Thư - Thực Hóa Chí, Ngụy Trưng, 636)",
        "《大业杂记》 (Đại Nghiệp Tạp Ký, Đỗ Bảo, thế kỷ VII)",
        "《括地志》 (Quát Địa Chí, Lý Thái, 642)"
      ],
      "historicalShiftVi": "Đào năm 605 chỉ trong năm tháng với hơn một triệu dân phu Hà Nam và Hoài Bắc, Thông Tế Cừ (còn gọi là Biện Hà) rộng khoảng 40 bộ với hai bên đắp đường ngự đạo trồng liễu giữ taluy đê. Tuyến kênh lấy nước từ Hoàng Hà tại Bản Chử xuôi đông nam về Tứ Châu nối vào sông Hoài, giải quyết triệt để tình trạng cách trở giữa trung tâm chính trị Quan Trung - Lạc Dương và vùng vựa lúa Giang Nam. Dưới thời Đường và Bắc Tống, Biện Hà vận chuyển từ 4 đến 7 triệu thạch gạo tào vận mỗi năm, trực tiếp nuôi sống kinh đô Trường An rồi Khai Phong trước khi bị phù sa Hoàng Hà bồi lấp vào thế kỷ XII.",
      "historicalShiftEn": "Excavated in five months during 605 CE by over one million conscripted workers, the Tongji Canal (later known as the Bian River) measured roughly 40 paces wide with willow-lined embankments stabilizing its clay banks. Drawing water from the Yellow River at Banzhu and flowing southeast to meet the Huai River at Sizhou, it bridged the political core of Luoyang and Chang'an with the agricultural surplus of the Yangtze Delta. Throughout the Tang and Northern Song dynasties, the canal carried four to seven million dan of tax grain annually until Yellow River siltation choked the channel in the 12th century.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-43-tongjiqu-sui-canal",
          "category": "canal-grid",
          "titleEn": "Sui Dynasty Tongji Canal: Luoyang to Huaiyin"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              112.45,
              34.62
            ],
            [
              113.38,
              34.88
            ],
            [
              114.31,
              34.79
            ],
            [
              115.65,
              34.41
            ],
            [
              118.54,
              33.01
            ],
            [
              119.14,
              33.55
            ]
          ]
        }
      }
    },
    {
      "id": "map-44-huitonghe-yuan-canal",
      "packageId": "Goi-150",
      "category": "canal-grid",
      "dynastyOrEra": "Nguyên Thế Tổ Hốt Tất Liệt (1289-1293)",
      "titleVi": "Hội Thông Hà Thời Nguyên Vượt Đồi Sơn Đông",
      "titleEn": "Yuan Dynasty Huitong Canal Crossing the Shandong Hills",
      "titleZh": "元代会通河",
      "yearRange": "1289-1293",
      "boundingBoxLatLng": [
        35.98,
        115.7,
        39.94,
        116.38
      ],
      "waypoints": [
        {
          "nameVi": "An Sơn - Đông Bình Sơn Đông",
          "nameZh": "东平安山镇",
          "lat": 35.98,
          "lng": 116.12,
          "historicalNoteVi": "Điểm khởi đào phía nam Hội Thông Hà năm 1289, tiếp nhận dòng nước từ Tế Châu Hà dẫn từ sông Vấn."
        },
        {
          "nameVi": "Thọ Trương - Dương Cốc",
          "nameZh": "寿张与阳谷",
          "lat": 36.08,
          "lng": 115.86,
          "historicalNoteVi": "Đoạn kênh vượt vùng đất cao tây Sơn Đông với loạt cống bậc thang giữ mực nước."
        },
        {
          "nameVi": "Đông Xương - Liêu Thành",
          "nameZh": "聊城东昌府",
          "lat": 36.45,
          "lng": 115.98,
          "historicalNoteVi": "Đô thị thương mại phát triển mạnh nhờ nằm ngay trung điểm tuyến Hội Thông Hà."
        },
        {
          "nameVi": "Đường Ấp - Cụm âu thuyền",
          "nameZh": "堂邑运河闸",
          "lat": 36.53,
          "lng": 115.79,
          "historicalNoteVi": "Khu vực bố trí các cửa cống đá ngăn dòng nhằm điều chỉnh độ dốc xuống bình nguyên Vệ Hà."
        },
        {
          "nameVi": "Lâm Thanh - Hợp lưu Vệ Hà",
          "nameZh": "临清卫河口",
          "lat": 36.84,
          "lng": 115.7,
          "historicalNoteVi": "Điểm cuối phía bắc của Hội Thông Hà dài 125 km, nối trực tiếp vào dòng Vệ Hà đi Thiên Tân."
        },
        {
          "nameVi": "Thông Huệ Hà - Tích Thủy Đàm Đại Đô",
          "nameZh": "大都积水潭",
          "lat": 39.94,
          "lng": 116.38,
          "historicalNoteVi": "Đoạn hoàn thiện năm 1293 do Quách Thủ Kính thiết kế, đưa thuyền lương thẳng vào nội thành Đại Đô."
        }
      ],
      "cartographicSources": [
        "《元史·河渠志》 (Nguyên Sử - Hà Cừ Chí, Tống Liêm, 1370)",
        "《元史·郭守敬传》 (Nguyên Sử - Quách Thủ Kính Truyện)",
        "《漕运通志》 (Tào Vận Thông Chí, Dương Hoành, 1528)"
      ],
      "historicalShiftVi": "Khi nhà Nguyên định đô tại Đại Đô (Bắc Kinh), tuyến vận hà chữ V cũ vòng qua Lạc Dương trở nên quá xa và đã bồi lấp. Năm 1289, triều đình cho đào Hội Thông Hà dài khoảng 125 km xuyên thẳng qua vùng đồi tây Sơn Đông từ An Sơn đến Lâm Thanh, kết hợp 31 cửa cống đá tiết lưu nước và nối tiếp Thông Huệ Hà của Quách Thủ Kính năm 1293. Công trình cắt ngắn hành trình thủy vận bắc - nam hơn 900 km so với thời Tùy Đường, định hình vĩnh viễn tuyến Đại Vận Hà Kinh - Hàng chạy thẳng một mạch qua Sơn Đông, dù vào thời Nguyên lưu lượng nước mùa khô vẫn hạn chế khiến triều đình phải kết hợp thêm hải vận.",
      "historicalShiftEn": "When the Yuan court established its capital at Dadu (Beijing), the old Sui-era canal detouring west through Luoyang proved too long and heavily silted. In 1289, Yuan engineers cut the 125-kilometer Huitong Canal directly across the western Shandong uplands from Anshan to Linqing using 31 stone pound locks, followed by Guo Shoujing's Tonghui Canal in 1293. This realignment shortened the north-south waterway by over 900 kilometers and fixed the modern Beijing-Hangzhou route, although seasonal water shortages initially forced the Yuan state to supplement canal barges with coastal sea transport.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-44-huitonghe-yuan-canal",
          "category": "canal-grid",
          "titleEn": "Yuan Dynasty Huitong Canal Crossing the Shandong Hills"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              116.12,
              35.98
            ],
            [
              115.86,
              36.08
            ],
            [
              115.98,
              36.45
            ],
            [
              115.79,
              36.53
            ],
            [
              115.7,
              36.84
            ],
            [
              116.38,
              39.94
            ]
          ]
        }
      }
    },
    {
      "id": "map-45-qingjiangpu-hub",
      "packageId": "Goi-150",
      "category": "canal-grid",
      "dynastyOrEra": "Minh Vĩnh Lạc - Thanh Càn Long (1415-1855)",
      "titleVi": "Trung tâm Tào Vận Thanh Giang Phố Hoài An",
      "titleEn": "Qingjiangpu Huai'an Grain Transport Hub",
      "titleZh": "淮安清江浦漕运枢纽",
      "yearRange": "1415-1855",
      "boundingBoxLatLng": [
        33.32,
        118.85,
        33.6,
        119.14
      ],
      "waypoints": [
        {
          "nameVi": "Cửa Thanh Giang Phố - Hoài An",
          "nameZh": "淮安清江浦",
          "lat": 33.59,
          "lng": 119.02,
          "historicalNoteVi": "Đoạn kênh dài 10 km do Bình Giang Bá Trần Tuyên cho đào năm 1415, thay thế bến kéo thuyền đất liền cũ."
        },
        {
          "nameVi": "Cụm Áp Thanh Giang và Di Phong",
          "nameZh": "清江闸与移风闸",
          "lat": 33.58,
          "lng": 119.04,
          "historicalNoteVi": "Hệ thống bốn cửa cống đá liên hoàn khống chế chênh lệch mực nước giữa Hoàng Hà - Hoài Hà và Lý Vận Hà."
        },
        {
          "nameVi": "Tổng Đốc Tào Vận Nha Môn",
          "nameZh": "淮安总督漕运部院",
          "lat": 33.5,
          "lng": 119.14,
          "historicalNoteVi": "Cơ quan điều hành tối cao toàn bộ hệ thống vận tải lương thực tám tỉnh dọc Đại Vận Hà thời Minh Thanh."
        },
        {
          "nameVi": "Bản Áp và Kho Thường Doanh",
          "nameZh": "板闸常盈仓",
          "lat": 33.54,
          "lng": 119.08,
          "historicalNoteVi": "Trạm thu thuế quan Hoài An và cụm kho trung chuyển lưu trữ hàng triệu thạch gạo tào vận."
        },
        {
          "nameVi": "Xưởng Đóng Thuyền Thanh Giang",
          "nameZh": "清江督造船厂",
          "lat": 33.6,
          "lng": 119.0,
          "historicalNoteVi": "Xưởng công lớn nhất Đại Vận Hà thời Minh, đóng mới và sửa chữa hàng nghìn thuyền lương đáy bằng."
        },
        {
          "nameVi": "Đập Cao Gia Yển - Hồ Hồng Trạch",
          "nameZh": "洪泽湖高家堰",
          "lat": 33.32,
          "lng": 118.85,
          "historicalNoteVi": "Hồ điều tiết nguồn nước ngọt bảo vệ an toàn cho tuyến Thanh Giang Phố khỏi lũ bùn cát."
        }
      ],
      "cartographicSources": [
        "《明史·陈瑄传》 (Minh Sử - Trần Tuyên Truyện, Trương Đình Ngọc, 1739)",
        "《淮安府志》 (Hoài An Phủ Chí, ấn bản thời Thanh)",
        "《清江浦记事》 (Thanh Giang Phố Ký Sự)"
      ],
      "historicalShiftVi": "Năm 1415, Bình Giang Bá Trần Tuyên cho đào tuyến Thanh Giang Phố dài khoảng 10 km nối Hồ Quản Gia ra sông Hoài, xây dựng bốn cửa cống đá Di Phong, Thanh Giang, Phúc Hưng và Tân Trang để điều tiết mực nước. Công trình xóa bỏ hoàn toàn khâu bốc dỡ kéo thuyền qua năm con đập đất tốn kém trước đó, cho phép hơn 10.000 thuyền lương vận chuyển ổn định 4 triệu thạch gạo mỗi năm từ Giang Nam ra Bắc Kinh. Hoài An và Thanh Giang Phố nhờ vậy trở thành đầu não hành chính - hậu cần tập trung Tổng đốc Tào vận, Tổng đốc Hà đạo, kho Thường Doanh và xưởng đóng thuyền quy mô lớn suốt hơn bốn thế kỷ.",
      "historicalShiftEn": "In 1415, Count Chen Xuan excavated the 10-kilometer Qingjiangpu channel linking Guanjia Lake to the Huai River and installed four stone locks to regulate water levels. This bypass eliminated the slow, costly haulage of grain barges over five earthen dams, enabling more than 10,000 flat-bottomed boats to ship four million dan of tax grain annually from the Yangtze Delta to Beijing. For over four centuries, Huai'an and Qingjiangpu concentrated the offices of the Director-General of Grain Transport, the River Conservancy administration, major granaries, and imperial shipyards.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-45-qingjiangpu-hub",
          "category": "canal-grid",
          "titleEn": "Qingjiangpu Huai'an Grain Transport Hub"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              119.02,
              33.59
            ],
            [
              119.04,
              33.58
            ],
            [
              119.14,
              33.5
            ],
            [
              119.08,
              33.54
            ],
            [
              119.0,
              33.6
            ],
            [
              118.85,
              33.32
            ]
          ]
        }
      }
    },
    {
      "id": "map-46-jining-nanwang-diversion",
      "packageId": "Goi-150",
      "category": "canal-grid",
      "dynastyOrEra": "Minh Vĩnh Lạc - Thanh (1411-1855)",
      "titleVi": "Công trình Phân Thủy Nam Vượng & Bến Tế Ninh",
      "titleEn": "Nanwang Water Diversion Complex and Jining Canal Port",
      "titleZh": "南旺分水枢纽与济宁河道",
      "yearRange": "1411-1855",
      "boundingBoxLatLng": [
        35.14,
        116.18,
        35.89,
        116.71
      ],
      "waypoints": [
        {
          "nameVi": "Đập Đái Thôn - Vấn Thượng",
          "nameZh": "戴村坝",
          "lat": 35.89,
          "lng": 116.58,
          "historicalNoteVi": "Đập đá dài hơn 1,5 km xây năm 1411 chặn sông Đại Vấn, ép toàn bộ dòng chảy rẽ sang Tiểu Vấn Hà về Nam Vượng."
        },
        {
          "nameVi": "Kênh dẫn Tiểu Vấn Hà",
          "nameZh": "小汶河引水渠",
          "lat": 35.8,
          "lng": 116.4,
          "historicalNoteVi": "Tuyến kênh dẫn nước dài gần 50 km uốn lượn để giảm tốc độ dòng chảy và lắng cát trước khi vào đỉnh vận hà."
        },
        {
          "nameVi": "Phân Thủy Khẩu Nam Vượng (Đền Long Vương)",
          "nameZh": "南旺分水龙王庙",
          "lat": 35.72,
          "lng": 116.21,
          "historicalNoteVi": "Điểm cao nhất trên toàn tuyến Đại Vận Hà (thủy tích), chia dòng theo tỷ lệ bảy phần chảy bắc, ba phần chảy nam."
        },
        {
          "nameVi": "Tủ nước Hồ Nam Vượng",
          "nameZh": "南旺水柜",
          "lat": 35.74,
          "lng": 116.18,
          "historicalNoteVi": "Hệ thống hồ chứa nhân tạo tích nước mùa mưa và xả bổ sung vào mùa khô để giữ độ sâu âu thuyền."
        },
        {
          "nameVi": "Bến Tế Ninh và Thiên Tỉnh Áp",
          "nameZh": "济宁天井闸",
          "lat": 35.41,
          "lng": 116.59,
          "historicalNoteVi": "Thương cảng lớn nhất vùng Sơn Đông trên Đại Vận Hà, trụ sở Tổng đốc Hà Đạo và trung tâm thương mại trúc gỗ, vải vóc."
        },
        {
          "nameVi": "Âu thuyền Nam Dương - Hồ Vi Sơn",
          "nameZh": "南阳闸与微山湖",
          "lat": 35.14,
          "lng": 116.71,
          "historicalNoteVi": "Đoạn kênh đi qua cụm hồ Tứ Hồ ở nam Sơn Đông, tiếp nước cho tuyến vận tải xuôi về Từ Châu."
        }
      ],
      "cartographicSources": [
        "《明史·宋礼传》 (Minh Sử - Tống Lễ Truyện)",
        "《南旺分水志》 (Nam Vượng Phân Thủy Chí)",
        "《居济一得》 (Cư Tế Nhất Đắc, Trương Bá Hành, 1706)"
      ],
      "historicalShiftVi": "Năm 1411, Thượng thư Công bộ Tống Lễ cùng lão nông Bạch Anh đã giải quyết bài toán kỹ thuật khó nhất của Đại Vận Hà tại Nam Vượng, điểm địa hình cao nhất nằm giữa Hoàng Hà và sông Hoài. Bằng cách xây đập đá Đái Thôn chặn sông Đại Vấn, dẫn nước qua Tiểu Vấn Hà vào thẳng đỉnh Nam Vượng, công trình chia lưu lượng theo tỷ lệ 70 phần trăm chảy bắc tới Lâm Thanh và 30 phần trăm chảy nam qua Tế Ninh, kết hợp 38 cửa cống đá và cụm hồ chứa Thủy Quỹ điều tiết theo mùa. Giải pháp phân thủy tự chảy không cần động cơ này giúp nhà Minh chấm dứt hẳn hải vận tốn kém từ năm 1415 và đưa Tế Ninh thành trung tâm thương nghiệp sầm uất bậc nhất Sơn Đông.",
      "historicalShiftEn": "In 1411, Minister of Works Song Li and local hydraulic expert Bai Ying solved the Grand Canal's highest-elevation bottleneck at Nanwang in western Shandong. By building the Daicun stone dam to divert the Dawen River into the Xiaowen feeder channel directly at the canal summit, they split the flow so roughly 70 percent ran north toward Linqing and 30 percent ran south through Jining, backed by 38 stone locks and seasonal reservoir lakes. This gravity-fed diversion allowed the Ming state to halt costly coastal grain shipping in 1415 and turned Jining into Shandong's foremost commercial river port.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-46-jining-nanwang-diversion",
          "category": "canal-grid",
          "titleEn": "Nanwang Water Diversion Complex and Jining Canal Port"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              116.58,
              35.89
            ],
            [
              116.4,
              35.8
            ],
            [
              116.21,
              35.72
            ],
            [
              116.18,
              35.74
            ],
            [
              116.59,
              35.41
            ],
            [
              116.71,
              35.14
            ]
          ]
        }
      }
    },
    {
      "id": "map-47-huanghe-huaihe-confluence",
      "packageId": "Goi-150",
      "category": "canal-grid",
      "dynastyOrEra": "Minh Vạn Lịch - Thanh Khang Hy & Càn Long (1578-1855)",
      "titleVi": "Đập Khúc Khẩu & Thanh Khẩu Điều Tiết Hoàng Hà – Hoài Hà",
      "titleEn": "Qingkou Hydraulic Complex: Yellow River, Huai River, and Canal Confluence",
      "titleZh": "清口黄淮运交汇枢纽",
      "yearRange": "1578-1855",
      "boundingBoxLatLng": [
        33.24,
        118.85,
        34.03,
        119.86
      ],
      "waypoints": [
        {
          "nameVi": "Đại Đê Cao Gia Yển - Hồ Hồng Trạch",
          "nameZh": "高家堰大堤",
          "lat": 33.32,
          "lng": 118.85,
          "historicalNoteVi": "Đê đá dài hơn 60 km do Phan Quý Tuần và Cận Phụ gia cố, dồn nước sông Hoài tạo áp lực trong hồ Hồng Trạch."
        },
        {
          "nameVi": "Cụm Ngũ Bá xả lũ hồ Hồng Trạch",
          "nameZh": "洪泽湖五坝",
          "lat": 33.24,
          "lng": 118.88,
          "historicalNoteVi": "Năm đập tràn bằng đá cho phép xả bớt nước lũ sang vùng hồ Cao Bưu khi mực nước vượt ngưỡng an toàn."
        },
        {
          "nameVi": "Giao điểm Thanh Khẩu",
          "nameZh": "清口枢纽",
          "lat": 33.63,
          "lng": 118.99,
          "historicalNoteVi": "Nút thủy lợi trọng yếu nơi dòng nước trong sông Hoài xung kích thẳng vào dòng nước đục phù sa Hoàng Hà."
        },
        {
          "nameVi": "Áp Thiên Phi và Huệ Tế (Khúc Khẩu)",
          "nameZh": "天妃闸与惠济闸",
          "lat": 33.61,
          "lng": 119.01,
          "historicalNoteVi": "Hệ thống cống khóa uốn khúc ngăn bùn cát Hoàng Hà tràn ngược vào kênh Lý Vận Hà khi thuyền lương vượt sông."
        },
        {
          "nameVi": "Đê phòng Hoàng Hà cổ đạo",
          "nameZh": "黄河古道堤防",
          "lat": 33.68,
          "lng": 119.05,
          "historicalNoteVi": "Đê kép thúc hẹp dòng chảy theo nguyên lý Thúc Thủy Công Sa nhằm tăng vận tốc cuốn trôi bùn cát."
        },
        {
          "nameVi": "Cửa biển Vân Thê Quan",
          "nameZh": "云梯关古入海口",
          "lat": 34.03,
          "lng": 119.86,
          "historicalNoteVi": "Cửa đổ ra biển Hoàng Hải của dòng hợp lưu Hoàng Hà - Hoài Hà suốt giai đoạn 1194 đến 1855."
        }
      ],
      "cartographicSources": [
        "《河防一览》 (Hà Phòng Nhất Lãm, Phan Quý Tuần, 1590)",
        "《治河方略》 (Trị Hà Phương Lược, Cận Phụ, 1689)",
        "《行水金鉴》 (Hành Thủy Kim Giám, Phó Trạch Hồng, 1725)"
      ],
      "historicalShiftVi": "Từ khi Hoàng Hà đổi dòng xuống nam cướp lòng sông Hoài, nút giao Thanh Khẩu trở thành điểm hiểm yếu nhất của cả Đại Vận Hà. Cuối thế kỷ XVI, Tổng đốc Hà Đạo Phan Quý Tuần đề ra học thuyết Thúc Thủy Công Sa và Súc Thanh Xoát Hoàng: đắp cao đê Cao Gia Yển tích nước sạch sông Hoài trong hồ Hồng Trạch, rồi xả qua Thanh Khẩu với áp lực lớn để cuốn trôi phù sa Hoàng Hà ra cửa Vân Thê Quan, đồng thời xây các cống khóa uốn khúc ngăn cát chảy ngược vào Vận Hà. Dù giúp duy trì tào vận thêm hơn hai thế kỷ dưới thời Khang Hy và Càn Long, lượng phù sa khổng lồ vẫn làm đáy Hoàng Hà dâng cao cho tới trận vỡ đê Đồng Ngõa Sương năm 1855.",
      "historicalShiftEn": "After the Yellow River shifted south into the Huai River bed, the Qingkou confluence became the most hazardous engineering junction along the Grand Canal. In the late 16th century, River Director Pan Jixun implemented the strategy of confining the current to scour silt and storing clear Huai water behind the Gaojiayan dike in Hongze Lake, releasing high-pressure jets at Qingkou to flush Yellow River sediment toward the sea at Yuntiguan while curved stone locks shielded the canal entrance. Although this complex sustained imperial grain shipments through the Kangxi and Qianlong eras, relentless siltation elevated the riverbed until the 1855 Tongwaxiang avulsion.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-47-huanghe-huaihe-confluence",
          "category": "canal-grid",
          "titleEn": "Qingkou Hydraulic Complex: Yellow River, Huai River, and Canal Confluence"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              118.85,
              33.32
            ],
            [
              118.88,
              33.24
            ],
            [
              118.99,
              33.63
            ],
            [
              119.01,
              33.61
            ],
            [
              119.05,
              33.68
            ],
            [
              119.86,
              34.03
            ]
          ]
        }
      }
    },
    {
      "id": "map-48-lingqu-qin-canal",
      "packageId": "Goi-150",
      "category": "canal-grid",
      "dynastyOrEra": "Tần Thủy Hoàng - Hán - Đường - Tống (214 TCN-1900)",
      "titleVi": "Kênh Linh Cừ Thời Tần 214 TCN Nối Ly Giang – Tương Giang",
      "titleEn": "Qin Dynasty Lingqu Canal (214 BCE): Xiang and Li River Link",
      "titleZh": "秦代灵渠湘漓连通",
      "yearRange": "214 TCN-1900",
      "boundingBoxLatLng": [
        25.54,
        110.5,
        25.63,
        110.69
      ],
      "waypoints": [
        {
          "nameVi": "Đập Hoa Chủy và Đại Tiểu Thiên Bình",
          "nameZh": "兴安铧嘴与大小天平坝",
          "lat": 25.6,
          "lng": 110.69,
          "historicalNoteVi": "Đập chữ V bằng đá kè gỗ xây năm 214 TCN chặn sông Hải Dương, chia bảy phần nước sang Bắc Cừ và ba phần sang Nam Cừ."
        },
        {
          "nameVi": "Bắc Cừ nhập Tương Giang",
          "nameZh": "北渠入湘江",
          "lat": 25.63,
          "lng": 110.67,
          "historicalNoteVi": "Đoạn kênh dài 3,8 km uốn lượn hình chữ S nhằm giảm độ dốc và làm dịu dòng nước đổ về hệ thống Tương Giang."
        },
        {
          "nameVi": "Nam Cừ xuyên huyện Hưng An",
          "nameZh": "南渠穿城段",
          "lat": 25.61,
          "lng": 110.67,
          "historicalNoteVi": "Đoạn kênh dài 33 km dẫn nước vượt đường phân thủy Nam Lĩnh tiến về lưu vực sông Ly Giang."
        },
        {
          "nameVi": "Tần Đê - Đê chắn lũ Nam Cừ",
          "nameZh": "秦堤",
          "lat": 25.59,
          "lng": 110.65,
          "historicalNoteVi": "Tuyến đê đá dài 3,7 km ngăn cách lòng sông cổ với Nam Cừ, kèm hai cửa tràn Tiết Thủy Thiên Bình thoát lũ."
        },
        {
          "nameVi": "Hệ thống Đẩu Môn 36 cửa tràn",
          "nameZh": "陡门水闸群",
          "lat": 25.57,
          "lng": 110.62,
          "historicalNoteVi": "Cơ chế cửa gỗ tháo lắp dâng mực nước từng bậc, được xem là tiền thân sớm nhất của âu thuyền hiện đại."
        },
        {
          "nameVi": "Cửa Đại Dung Giang nhập Ly Giang",
          "nameZh": "大溶江入漓江口",
          "lat": 25.54,
          "lng": 110.5,
          "historicalNoteVi": "Điểm thuyền vận tải nhập dòng Ly Giang xuôi qua Quế Lâm vào hệ thống Châu Giang ra biển Nam Hải."
        }
      ],
      "cartographicSources": [
        "《史记·平准书》 (Sử Ký - Bình Chuẩn Thư, Tư Mã Thiên, khoảng 94 TCN)",
        "《淮南子·人间训》 (Hoài Nam Tử - Nhân Gian Huấn, Lưu An, 139 TCN)",
        "《岭外代答》 (Lĩnh Ngoại Đại Đáp, Chu Khứ Phi, 1178)"
      ],
      "historicalShiftVi": "Được Tần Thủy Hoàng lệnh cho Giám Ngự Sử Lộc hoàn thành năm 214 TCN tại Hưng An (Quảng Tây), kênh Linh Cừ dài 36,4 km là công trình thủy lợi đầu tiên nối liền lưu vực Trường Giang với lưu vực Châu Giang qua dãy Nam Lĩnh. Mũi đá Hoa Chủy cùng đập tràn hình chữ V Đại Tiểu Thiên Bình chia dòng Hải Dương theo tỷ lệ 30 phần trăm vào Nam Cừ sang Ly Giang và 70 phần trăm vào Bắc Cừ về Tương Giang, đồng thời hệ thống 36 cửa Đẩu Môn giúp dâng nước theo từng bậc cho thuyền vượt dốc. Kênh mở đường chuyển quân lương nhà Tần tiến xuống Lĩnh Nam và duy trì tuyến vận tải muối, gạo, đồng giữa Hồ Nam và Quảng Đông suốt hơn hai thiên niên kỷ.",
      "historicalShiftEn": "Completed in 214 BCE at Xing'an in Guangxi under Qin Shi Huang's inspector Shi Lu, the 36.4-kilometer Lingqu Canal established the first navigable link between the Yangtze and Pearl river basins across the Nanling watershed. The stone Huazui plowshare and V-shaped Tianping overflow weirs split the Haiyang River so 30 percent flowed through the South Canal into the Li River and 70 percent through the North Canal into the Xiang River, while 36 flash locks stepped barges over the gradient. Originally built for Qin military logistics into Lingnan, it carried salt, rice, and copper between Hunan and Guangdong for over two millennia.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-48-lingqu-qin-canal",
          "category": "canal-grid",
          "titleEn": "Qin Dynasty Lingqu Canal (214 BCE): Xiang and Li River Link"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              110.69,
              25.6
            ],
            [
              110.67,
              25.63
            ],
            [
              110.67,
              25.61
            ],
            [
              110.65,
              25.59
            ],
            [
              110.62,
              25.57
            ],
            [
              110.5,
              25.54
            ]
          ]
        }
      }
    },
    {
      "id": "map-49-zhao-yan-qin-wall",
      "packageId": "Goi-151",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Chiến Quốc – Tần (Warring States to Qin)",
      "titleVi": "Trường Thành Triệu – Yên – Tần Vạn Lý",
      "titleEn": "Warring States Zhao-Yan and Qin Ten-Thousand-Li Great Wall",
      "titleZh": "战国赵燕与秦万里长城",
      "yearRange": "300 TCN – 210 TCN",
      "boundingBoxLatLng": [
        35.08,
        103.56,
        42.56,
        123.47
      ],
      "waypoints": [
        {
          "nameVi": "Lâm Thao (Điểm khởi đầu phía Tây tường Tần)",
          "nameZh": "临洮起点",
          "lat": 35.38,
          "lng": 103.86,
          "historicalNoteVi": "Cực tây tuyến tường Tần Thủy Hoàng do Mông Điềm đốc công từ năm 214 TCN, dựa vào thung lũng sông Thao để khóa cửa ngõ từ cao nguyên Thanh Hải."
        },
        {
          "nameVi": "Cố Nguyên (Đoạn tường đất nện nước Tần)",
          "nameZh": "固原秦长城",
          "lat": 36.01,
          "lng": 106.28,
          "historicalNoteVi": "Tường đắp đất hoàng thổ nện từng lớp dày 10 đến 15 cm từ thời Tần Chiêu Tương Vương, bám sát đường phân thủy núi Lục Bàn chống kỵ binh Nghĩa Cừ."
        },
        {
          "nameVi": "Du Lâm – Thượng Quận (Vùng đệm Hà Sáo)",
          "nameZh": "榆林上郡",
          "lat": 38.28,
          "lng": 109.73,
          "historicalNoteVi": "Vùng chuyển tiếp giữa cao nguyên Hoàng Thổ và sa mạc Mao Ô Tố, nơi quân Tần lập quận huyện đồn điền nuôi quân dọc chiến tuyến."
        },
        {
          "nameVi": "Cửu Nguyên – Âm Sơn (Tường Bắc Triệu Vũ Linh Vương)",
          "nameZh": "九原阴山赵长城",
          "lat": 40.65,
          "lng": 109.84,
          "historicalNoteVi": "Đoạn tường đá xếp khô và đất nện dài hơn 500 km men theo sườn nam dãy Âm Sơn do nước Triệu xây khoảng năm 300 TCN sau cải cách Hồ phục kỵ xạ."
        },
        {
          "nameVi": "Đại Quận – Trương Gia Khẩu (Cửa ngõ cao nguyên Nội Mông)",
          "nameZh": "代郡张家口",
          "lat": 40.82,
          "lng": 114.88,
          "historicalNoteVi": "Điểm khớp nối chiến lược giữa đoạn tường nước Triệu ở phía tây và tuyến phòng thủ nước Yên ở phía đông, kiểm soát đường kỵ binh tràn xuống bình nguyên Hoa Bắc."
        },
        {
          "nameVi": "Xích Phong – Thượng Cốc (Bắc Trường Thành nước Yên)",
          "nameZh": "赤峰燕北长城",
          "lat": 42.26,
          "lng": 118.89,
          "historicalNoteVi": "Tuyến phòng tuyến bắc nước Yên do tướng Tần Khai mở rộng sau khi đẩy lùi Đông Hồ, kết hợp lũy đất với hàng loạt thành chướng hình vuông cách nhau 5 km."
        },
        {
          "nameVi": "Liêu Đông – Tương Bình (Điểm cuối phía Đông tường Tần)",
          "nameZh": "辽东襄平终点",
          "lat": 41.27,
          "lng": 123.17,
          "historicalNoteVi": "Cực đông của Vạn Lý Trường Thành thời Tần, vươn tới lưu vực sông Liêu và sông Áp Lục để bao bọc bán đảo Liêu Đông."
        }
      ],
      "cartographicSources": [
        "Tư Mã Thiên, Sử Ký – Mông Điềm Liệt Truyện & Hung Nô Liệt Truyện (Trung Hoa Thư Cục)",
        "Cục Văn vật Quốc gia Trung Quốc, Báo cáo Điều tra Tài nguyên Trường Thành Thời Tần – Hán (2012)"
      ],
      "historicalShiftVi": "Sau khi thống nhất sáu nước năm 221 TCN, Tần Thủy Hoàng lệnh cho Mông Điềm phá bỏ các đoạn tường nội địa ngăn cách chư hầu và nối liền ba đoạn tường bắc của Tần, Triệu, Yên thành phòng tuyến liên hoàn dài hơn 5.000 km từ Lâm Thao tới Liêu Đông. Tuyến tường chạy sát đường đẳng vũ lượng 400 mm, tách biệt ranh giới canh tác nông nghiệp với thảo nguyên du mục. Kỹ thuật đắp đất nện bản trúc kết hợp đá xếp khô theo địa hình núi cao tương đồng với kỹ thuật đắp lũy đất phòng thủ tại vùng châu thổ Bắc Bộ cùng giai đoạn cuối thiên niên kỷ I TCN.",
      "historicalShiftEn": "Following imperial unification in 221 BCE, Qin Shi Huang ordered General Meng Tian to demolish interior interstate barriers and link the northern frontier walls of Qin, Zhao, and Yan into a continuous defense line spanning over 5,000 kilometers from Lintao to Liaodong. Positioned along the 400-millimeter isohyet separating agriculture from steppe pastoralism, this rammed-earth and dry-stone fortification used mountain ridges to block nomadic cavalry, paralleling early earthen rampart engineering seen in contemporary northern Vietnamese delta citadels.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-49-zhao-yan-qin-wall",
          "category": "dynasty-atlas",
          "titleEn": "Warring States Zhao-Yan and Qin Ten-Thousand-Li Great Wall"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              103.86,
              35.38
            ],
            [
              106.28,
              36.01
            ],
            [
              109.73,
              38.28
            ],
            [
              109.84,
              40.65
            ],
            [
              114.88,
              40.82
            ],
            [
              118.89,
              42.26
            ],
            [
              123.17,
              41.27
            ]
          ]
        }
      }
    },
    {
      "id": "map-50-western-han-yumen-wall",
      "packageId": "Goi-151",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Tây Hán (Western Han Dynasty)",
      "titleVi": "Trường Thành Tây Hán: Ngọc Môn Quan – Dương Quan – Lâu Lan",
      "titleEn": "Western Han Hexi Corridor Great Wall: Yumen Pass, Yangguan, and Loulan",
      "titleZh": "西汉河西长城",
      "yearRange": "121 TCN – 100 TCN",
      "boundingBoxLatLng": [
        36.43,
        89.61,
        40.82,
        103.56
      ],
      "waypoints": [
        {
          "nameVi": "Lệnh Cư – Vĩnh Đăng (Khởi điểm tuyến Hà Tây)",
          "nameZh": "令居塞",
          "lat": 36.73,
          "lng": 103.26,
          "historicalNoteVi": "Cửa ngõ vượt sông Hoàng Hà tiến vào Hành lang Hà Tây, nơi Hán Vũ Đế bắt đầu dựng tuyến tường và trạm đồn điền từ năm 115 TCN."
        },
        {
          "nameVi": "Vũ Uy – Lương Châu (Quận đồn điền đầu hành lang)",
          "nameZh": "武威郡",
          "lat": 37.93,
          "lng": 102.64,
          "historicalNoteVi": "Một trong Hà Tây Tứ Quận lập sau chiến dịch Hoắc Khứ Bệnh năm 121 TCN, làm căn cứ lương thảo và kỵ binh cơ động."
        },
        {
          "nameVi": "Trương Dịch – Cư Diên (Đầu mối thẻ tre biên phòng)",
          "nameZh": "张掖居延塞",
          "lat": 38.93,
          "lng": 100.45,
          "historicalNoteVi": "Nơi bảo tồn hàng vạn thẻ tre Cư Diên Hán Giản ghi chép chi tiết quân số, khẩu phần lương thực và quy trình báo động phong hỏa."
        },
        {
          "nameVi": "Tửu Tuyền (Trạm trung chuyển quân nhu)",
          "nameZh": "酒泉郡",
          "lat": 39.73,
          "lng": 98.49,
          "historicalNoteVi": "Đô thị ốc đảo then chốt cấp nước ngọt từ băng tan dãy Kỳ Liên cho toàn bộ hệ thống đồn bốt dọc bắc Hành lang Hà Tây."
        },
        {
          "nameVi": "Đôn Hoàng (Thủ phủ quân sự cực Tây)",
          "nameZh": "敦煌郡",
          "lat": 40.14,
          "lng": 94.66,
          "historicalNoteVi": "Điểm hội tụ của hai nhánh Nam – Bắc Con Đường Tơ Lụa trước khi vượt sa mạc Taklamakan sang Tây Vực."
        },
        {
          "nameVi": "Dương Quan (Cửa ải nhánh Nam Tây Vực)",
          "nameZh": "阳关",
          "lat": 39.92,
          "lng": 94.06,
          "historicalNoteVi": "Cửa ải nằm phía nam Ngọc Môn Quan, kiểm soát thương đoàn và sứ bộ đi qua miền nam bồn địa Tarim tới Khotan và Trung Á."
        },
        {
          "nameVi": "Ngọc Môn Quan – Tiểu Phương Bàn Thành (Cửa ải nhánh Bắc)",
          "nameZh": "玉门关小方盘城",
          "lat": 40.35,
          "lng": 93.86,
          "historicalNoteVi": "Thành vuông đắp bằng lớp sậy hồ, cành liễu đỏ xen kẽ sỏi cát sa mạc, giữ chức năng kho quân nhu và trạm kiểm soát thông hành sang Tây Vực."
        },
        {
          "nameVi": "Lâu Lan – La Bố Bạc (Trạm tiền tiêu lòng chảo Tarim)",
          "nameZh": "楼兰罗布泊",
          "lat": 40.52,
          "lng": 89.91,
          "historicalNoteVi": "Chuỗi phong hỏa đài vươn sâu tới hồ La Bố Bạc nhằm bảo vệ tuyến vận tải và quân đồn điền Tây Vực Đô Hộ Phủ."
        }
      ],
      "cartographicSources": [
        "Ban Cố, Hán Thư – Tây Vực Truyện & Địa Lý Chí",
        "Viện Nghiên cứu Khảo cổ Văn vật Cam Túc, Đôn Hoàng Hán Giản & Cư Diên Tân Giản (1991)"
      ],
      "historicalShiftVi": "Khác với tuyến tường phòng ngự thụ động thời Tần, Trường Thành Tây Hán dưới triều Hán Vũ Đế vươn dài hơn 1.000 km xuyên qua sa mạc Gobi dọc Hành lang Hà Tây để bảo vệ hành lang giao thương Con Đường Tơ Lụa. Do thiếu đất sét và đá, công binh Hán sáng tạo kỹ thuật kẹp lớp cành liễu đỏ, cỏ lau và cát sỏi dày 15 đến 20 cm, chịu được gió bão sa mạc suốt hai thiên niên kỷ. Hệ thống kiểm soát xuất nhập cảnh bằng phù tiết tại Ngọc Môn Quan và Dương Quan cũng ảnh hưởng trực tiếp đến quy chế tuần kiểm cửa ải biên thùy tại Giao Chỉ và Đại Việt sau này.",
      "historicalShiftEn": "Unlike the defensive northern barrier of the Qin, the Western Han wall under Emperor Wu extended over 1,000 kilometers across the Hexi Corridor to secure the Silk Road trade artery. Lacking clay and quarry stone in the Gobi Desert, Han engineers layered tamarisk branches, reeds, and gravel into durable composite ramparts. Passport inspections and beacon dispatches documented on Juyan wooden slips established administrative frontier protocols that later influenced border pass governance across East Asia and Vietnam.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-50-western-han-yumen-wall",
          "category": "dynasty-atlas",
          "titleEn": "Western Han Hexi Corridor Great Wall: Yumen Pass, Yangguan, and Loulan"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              103.26,
              36.73
            ],
            [
              102.64,
              37.93
            ],
            [
              100.45,
              38.93
            ],
            [
              98.49,
              39.73
            ],
            [
              94.66,
              40.14
            ],
            [
              94.06,
              39.92
            ],
            [
              93.86,
              40.35
            ],
            [
              89.91,
              40.52
            ]
          ]
        }
      }
    },
    {
      "id": "map-51-northern-wei-qi-wall",
      "packageId": "Goi-151",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nam Bắc Triều – Bắc Ngụy & Bắc Tề (Northern Wei & Northern Qi)",
      "titleVi": "Trường Thành Bắc Ngụy – Bắc Tề Phòng Tuyến Sơn Tây – Hà Bắc",
      "titleEn": "Northern Wei and Northern Qi Great Wall Line across Shanxi and Hebei",
      "titleZh": "北魏北齐长城",
      "yearRange": "423 – 577",
      "boundingBoxLatLng": [
        37.67,
        112.13,
        41.62,
        120.05
      ],
      "waypoints": [
        {
          "nameVi": "Xích Thành – Độc Thạch Khẩu (Tuyến Bắc Ngụy 423)",
          "nameZh": "赤城独石口",
          "lat": 41.32,
          "lng": 115.83,
          "historicalNoteVi": "Đoạn tường đất nện dài 2.000 lý thời Bắc Ngụy Minh Nguyên Đế xây từ Xích Thành đến Ngũ Nguyên nhằm chặn kỵ binh Nhu Nhiên."
        },
        {
          "nameVi": "Bình Thành – Đại Đồng (Kinh đô sơ kỳ Bắc Ngụy)",
          "nameZh": "平城大同",
          "lat": 40.08,
          "lng": 113.3,
          "historicalNoteVi": "Trung tâm chỉ huy hệ thống Lục Trấn biên phòng phía bắc trước khi Bắc Ngụy dời đô về Lạc Dương năm 494."
        },
        {
          "nameVi": "Sóc Châu – Mã Ấp (Tuyến Bắc Tề nội biên)",
          "nameZh": "朔州马邑",
          "lat": 39.33,
          "lng": 112.43,
          "historicalNoteVi": "Điểm tựa tây bắc trong chiến dịch đắp tường quy mô lớn của Bắc Tề Văn Tuyên Đế năm 555 huy động 1,8 triệu dân phu."
        },
        {
          "nameVi": "Nhạn Môn Quan – Đại Huyện (Cửa ải hiểm yếu Sơn Tây)",
          "nameZh": "雁门关",
          "lat": 39.19,
          "lng": 112.87,
          "historicalNoteVi": "Hẻm núi hẹp trên dãy Câu Chú, được Bắc Tề gia cố bằng tường đá kép để bảo vệ Tấn Dương (Thái Nguyên)."
        },
        {
          "nameVi": "Nương Tử Quan – Bình Định (Phòng tuyến Thái Hành Sơn)",
          "nameZh": "娘子关",
          "lat": 37.97,
          "lng": 113.88,
          "historicalNoteVi": "Vị trí khóa chặt hành lang đông – tây xuyên dãy Thái Hành Sơn, ngăn quân Bắc Chu và Đột Quyết tiến sang bình nguyên Hà Bắc."
        },
        {
          "nameVi": "Cư Dung Quan (Nút giao tuyến nội thành Bắc Tề)",
          "nameZh": "居庸关",
          "lat": 40.29,
          "lng": 116.07,
          "historicalNoteVi": "Đoạn tường đá dài 900 lý từ Hạ Khẩu (Cư Dung Quan) chạy sang Hằng Châu được Bắc Tề tu bổ năm 555 làm tiền thân trực tiếp của tường Minh."
        },
        {
          "nameVi": "Cổ Bắc Khẩu (Cửa ải Yên Sơn)",
          "nameZh": "古北口",
          "lat": 40.68,
          "lng": 117.16,
          "historicalNoteVi": "Đoạn tường Bắc Tề xây men theo sống núi Yên Sơn, về sau được quân đội nhà Minh đắp chồng gạch đá ngay trên móng cũ."
        },
        {
          "nameVi": "Du Quan – Sơn Hải Quan (Cực đông tuyến Bắc Tề ra biển)",
          "nameZh": "榆关山海关",
          "lat": 40.01,
          "lng": 119.75,
          "historicalNoteVi": "Điểm kết thúc phía đông của tuyến tường Bắc Tề năm 556, khóa chặt hành lang ven biển vịnh Bột Hải chống Khiết Đan và Khố Mạc Hề."
        }
      ],
      "cartographicSources": [
        "Ngụy Thâu, Ngụy Thư – Thái Tông Kỷ & Thế Tổ Kỷ",
        "Lý Bách Dược, Bắc Tề Thư – Văn Tuyên Kỷ; Diêm Vạn Chương, Nghiên cứu Khảo cổ Trường Thành Bắc Triều (2008)"
      ],
      "historicalShiftVi": "Trong thời Nam Bắc Triều, hai vương triều du mục Hán hóa là Bắc Ngụy và Bắc Tề liên tiếp mở rộng hệ thống trường thành kép tại Sơn Tây và Hà Bắc để đối phó với Nhu Nhiên, Đột Quyết và Khiết Đan. Bắc Tề Văn Tuyên Đế tạo bước ngoặt khi vạch tuyến phòng thủ dọc sống núi Yên Sơn và Thái Hành Sơn, đặt nền móng địa lý trực tiếp cho toàn bộ tuyến Nội Trường Thành và Ngoại Trường Thành đời Minh sau này gần 800 năm. Cách tổ chức phòng tuyến hai lớp lợi dụng đèo núi hiểm trở này tương đồng với tư duy phòng thủ liên hoàn từ biên giới Lạng Sơn tới phòng tuyến sông Như Nguyệt trong lịch sử quân sự Việt Nam.",
      "historicalShiftEn": "During the Northern Dynasties, the sinicized regimes of Northern Wei and Northern Qi constructed layered mountain barriers across Shanxi and Hebei against Rouran, Gokturk, and Khitan incursions. Emperor Wenxuan of Northern Qi mobilized massive labor forces in 555 to fortify the Yan and Taihang ridges, establishing the exact topographic alignment later rebuilt in brick by the Ming Dynasty. This dual-layer mountain defense logic parallels layered northern pass fortifications later employed in medieval Vietnamese military strategy.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-51-northern-wei-qi-wall",
          "category": "dynasty-atlas",
          "titleEn": "Northern Wei and Northern Qi Great Wall Line across Shanxi and Hebei"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              115.83,
              41.32
            ],
            [
              113.3,
              40.08
            ],
            [
              112.43,
              39.33
            ],
            [
              112.87,
              39.19
            ],
            [
              113.88,
              37.97
            ],
            [
              116.07,
              40.29
            ],
            [
              117.16,
              40.68
            ],
            [
              119.75,
              40.01
            ]
          ]
        }
      }
    },
    {
      "id": "map-52-ming-nine-garrisons",
      "packageId": "Goi-151",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nhà Minh (Ming Dynasty)",
      "titleVi": "Hệ thống Cửu Biên Trấn Thời Minh: Liêu Đông đến Gia Dục Quan",
      "titleEn": "Ming Dynasty Nine Garrisons Defense Line from Liaodong to Jiayuguan",
      "titleZh": "明代九边重镇防线",
      "yearRange": "1368 – 1644",
      "boundingBoxLatLng": [
        35.71,
        97.91,
        41.57,
        123.47
      ],
      "waypoints": [
        {
          "nameVi": "Liêu Đông Trấn – Liêu Dương (Trấn cực Đông)",
          "nameZh": "辽东镇",
          "lat": 41.27,
          "lng": 123.17,
          "historicalNoteVi": "Quản lý hơn 970 km biên tường quanh lưu vực sông Liêu, trấn giữ mặt trận đông bắc chống Nữ Chân và Mông Cổ Thát Đát."
        },
        {
          "nameVi": "Kế Châu Trấn – Tam Đồn Doanh (Phòng thủ kinh kỳ phía Đông)",
          "nameZh": "蓟州镇",
          "lat": 40.17,
          "lng": 118.18,
          "historicalNoteVi": "Do Thích Kế Quang cải tổ năm 1568, nổi tiếng với hơn 1.200 không tâm địch đài gạch đá dọc dãy Yên Sơn bảo vệ Bắc Kinh."
        },
        {
          "nameVi": "Tuyên Phủ Trấn – Tuyên Hóa (Cửa ngõ Tây Bắc kinh đô)",
          "nameZh": "宣府镇",
          "lat": 40.61,
          "lng": 115.06,
          "historicalNoteVi": "Trấn trọng yếu với hơn 10 vạn quân thường trực, phòng giữ tuyến đường thảo nguyên tiến thẳng tới Cư Dung Quan."
        },
        {
          "nameVi": "Đại Đồng Trấn (Pháo đài tiên phong Sơn Tây)",
          "nameZh": "大同镇",
          "lat": 40.09,
          "lng": 113.3,
          "historicalNoteVi": "Phòng tuyến tiền tiêu đối diện trực tiếp thảo nguyên Nội Mông, chịu áp lực lớn nhất trong sự biến Thổ Mộc Bảo năm 1449."
        },
        {
          "nameVi": "Sơn Tây Trấn – Thiên Quan (Khóa họng Hoàng Hà)",
          "nameZh": "山西镇偏关",
          "lat": 39.44,
          "lng": 111.5,
          "historicalNoteVi": "Kiểm soát tam quan Ngoại Trường Thành (Thiên Quan, Ninh Vũ, Nhạn Môn) bảo vệ toàn bộ lưu vực sông Phần."
        },
        {
          "nameVi": "Diên Tuy Trấn – Du Lâm (Phòng tuyến Hà Sáo)",
          "nameZh": "延绥镇榆林",
          "lat": 38.28,
          "lng": 109.73,
          "historicalNoteVi": "Tường biên do Dư Tử Tuấn xây dựng năm 1473 với 36 doanh bảo liên hoàn để ngăn kỵ binh Mông Cổ tràn xuống Thiểm Tây."
        },
        {
          "nameVi": "Ninh Hạ Trấn – Ngân Xuyên (Phòng thủ bình nguyên Hoàng Hà)",
          "nameZh": "宁夏镇",
          "lat": 38.49,
          "lng": 106.23,
          "historicalNoteVi": "Dựa vào dãy Hạ Lan Sơn và hệ thống kênh dẫn nước Hoàng Hà để duy trì đồn điền tự túc lương thực."
        },
        {
          "nameVi": "Cố Nguyên Trấn (Bộ chỉ huy tổng hợp Tây Bắc)",
          "nameZh": "固原镇",
          "lat": 36.01,
          "lng": 106.28,
          "historicalNoteVi": "Nơi đặt phủ Tổng đốc Thiểm Tây Tam Biên, điều phối binh lực chi viện cho Diên Tuy, Ninh Hạ và Cam Túc."
        },
        {
          "nameVi": "Cam Túc Trấn – Trương Dịch & Gia Dục Quan (Cực Tây Trường Thành Minh)",
          "nameZh": "甘肃镇与嘉峪关",
          "lat": 39.8,
          "lng": 98.21,
          "historicalNoteVi": "Gia Dục Quan khởi công năm 1372 làm khóa chốt phía tây cùng tường đất hoàng thổ kéo dài tới thảo nguyên Hà Tây."
        }
      ],
      "cartographicSources": [
        "Trương Đình Ngọc, Minh Sử – Binh Chí & Cửu Biên Đồ Thuyết",
        "Ngụy Hoán, Hoàng Minh Cửu Biên Khảo (1541); Cục Văn vật Quốc gia Trung Quốc, Khảo sát Trường Thành thời Minh (2009)"
      ],
      "historicalShiftVi": "Hệ thống Cửu Biên Trấn thời Minh đạt đỉnh cao về tổ chức không gian phòng thủ biên giới dài 8.851 km, chia làm chín quân khu độc lập từ Liêu Đông tới Gia Dục Quan với biên chế khoảng 80 vạn quân đồn trú. Lần đầu tiên trong lịch sử, tường gạch nung kết hợp vữa vôi gạo nếp thay thế tường đất nện ở các đoạn xung yếu quanh Bắc Kinh, đi kèm hệ thống thành bảo, đồn điền và mã thị giao thương biên giới. Mô hình phân khu trấn thủ kết hợp đồn điền tự túc này có nhiều nét tương đồng với hệ thống các trấn biên viễn và doanh điền thời Lê Sơ – Nguyễn ở Việt Nam.",
      "historicalShiftEn": "The Ming Nine Garrisons system organized 8,851 kilometers of frontier defenses into nine military commands from Liaodong to Jiayuguan, garrisoned by roughly 800,000 troops. For the first time, kiln-fired bricks bound with sticky-rice lime mortar replaced rammed earth along critical northern approaches to Beijing, integrating forts, military farms, and regulated horse markets. This decentralized garrison-and-farm structure parallels the frontier military colony systems maintained by the Le and Nguyen dynasties in Vietnam.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-52-ming-nine-garrisons",
          "category": "dynasty-atlas",
          "titleEn": "Ming Dynasty Nine Garrisons Defense Line from Liaodong to Jiayuguan"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              123.17,
              41.27
            ],
            [
              118.18,
              40.17
            ],
            [
              115.06,
              40.61
            ],
            [
              113.3,
              40.09
            ],
            [
              111.5,
              39.44
            ],
            [
              109.73,
              38.28
            ],
            [
              106.23,
              38.49
            ],
            [
              106.28,
              36.01
            ],
            [
              98.21,
              39.8
            ]
          ]
        }
      }
    },
    {
      "id": "map-53-shanhaiguan-pass",
      "packageId": "Goi-151",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nhà Minh – Đầu Thanh (Ming to Early Qing)",
      "titleVi": "Sơn Hải Quan \"Thiên Hạ Đệ Nhất Quan\" & Lão Long Đầu",
      "titleEn": "Shanhaiguan Pass First Pass Under Heaven and Laolongtou Coastal Defense",
      "titleZh": "山海关防御体系",
      "yearRange": "1381 – 1644",
      "boundingBoxLatLng": [
        39.917,
        119.673,
        40.201,
        119.841
      ],
      "waypoints": [
        {
          "nameVi": "Lão Long Đầu – Trừng Hải Lâu (Tường vươn ra biển Bột Hải)",
          "nameZh": "老龙头澄海楼",
          "lat": 39.967,
          "lng": 119.791,
          "historicalNoteVi": "Đầu rồng đá hoa cương vươn sâu 23 mét xuống vịnh Bột Hải, xây dựng dưới sự chỉ đạo của Thích Kế Quang nhằm khóa đường kỵ binh đi dọc bãi triều."
        },
        {
          "nameVi": "Ninh Hải Thành (Pháo đài thủy lục ven biển)",
          "nameZh": "宁海城",
          "lat": 39.97,
          "lng": 119.789,
          "historicalNoteVi": "Doanh trại thủy binh và pháo binh kề sát Lão Long Đầu, bảo vệ sườn nam cửa ải trước các cuộc đổ bộ ven bờ."
        },
        {
          "nameVi": "Nam Thủy Quan (Cửa thoát nước phía Nam)",
          "nameZh": "南水关",
          "lat": 39.998,
          "lng": 119.756,
          "historicalNoteVi": "Hệ thống cống vòm đá lắp song sắt ngăn xâm nhập qua dòng nước chảy từ nội địa ra biển."
        },
        {
          "nameVi": "Trấn Đông Lâu – Thiên Hạ Đệ Nhất Quan",
          "nameZh": "镇东楼天下第一关",
          "lat": 40.009,
          "lng": 119.757,
          "historicalNoteVi": "Cửa đông chính của Vệ thành Sơn Hải Quan do Từ Đạt dựng năm 1381, cao 13,7 mét, treo hoành phi Thiên Hạ Đệ Nhất Quan do Tiêu Hiển viết."
        },
        {
          "nameVi": "Đông La Thành & Úng Thành (Lớp thành bọc ngoài)",
          "nameZh": "东罗城与瓮城",
          "lat": 40.009,
          "lng": 119.761,
          "historicalNoteVi": "Cấu trúc thành kép hình chữ nhật tạo bẫy hỏa lực hai tầng, nơi diễn ra trận Sơn Hải Quan quyết định vận mệnh Minh – Thanh năm 1644."
        },
        {
          "nameVi": "Giác Sơn Trường Thành (Đoạn leo núi đầu tiên)",
          "nameZh": "角山长城",
          "lat": 40.044,
          "lng": 119.749,
          "historicalNoteVi": "Đoạn tường dốc đứng leo lên đỉnh Giác Sơn cao 519 mét ngay phía bắc cửa ải, khống chế toàn cảnh hành lang Liêu Tây."
        },
        {
          "nameVi": "Cửu Môn Khẩu Thủy Thượng Trường Thành",
          "nameZh": "九门口水上长城",
          "lat": 40.151,
          "lng": 119.723,
          "historicalNoteVi": "Cầu thành chín vòm đá bắc ngang sông Cửu Giang, lát hơn 7.000 phiến đá đáy sông tạo thành đập chắn kỵ binh độc nhất vô nhị."
        }
      ],
      "cartographicSources": [
        "Từ Đạt, Minh Thái Tổ Thực Lục – Hồng Vũ Thập Tứ Niên (1381)",
        "Ủy ban Quản lý Di sản Tần Hoàng Đảo, Hồ sơ Kỹ thuật Kiến trúc Phòng thủ Sơn Hải Quan & Lão Long Đầu (2015)"
      ],
      "historicalShiftVi": "Nằm tại cổ chai hẹp rộng khoảng 10 km giữa núi Yên Sơn và vịnh Bột Hải, Sơn Hải Quan tổ chức thế trận liên hoàn gồm bảy lớp thành vệ tinh: Vệ thành chính, Đông – Tây La Thành, hai Dực Thành nam – bắc cùng pháo đài biển Lão Long Đầu và cầu thành Cửu Môn Khẩu. Cấu trúc khép kín từ đỉnh núi xuống tận mực nước triều giúp kiểm soát tuyệt đối hành lang giao thông giữa Hoa Bắc và Mãn Châu. Nghệ thuật khóa chặt cổ chai địa lý giữa núi và biển này gợi liên hệ chặt chẽ với thiết kế Hải Vân Quan thời Nguyễn kiểm soát hành lang đèo núi ven biển miền Trung Việt Nam.",
      "historicalShiftEn": "Positioned across the narrow ten-kilometer coastal corridor between the Yan Mountains and the Bohai Sea, Shanhaiguan forms an integrated seven-fortress network combining the main citadel, double outer barbicans, coastal granite piers at Laolongtou, and the nine-arch river bridge wall at Jiumenkou. By sealing both mountain passes and tidal flats, Ming engineers created a choke point controlling access between Manchuria and North China, recalling the coastal-mountain pass logic of Hai Van Gate in central Vietnam.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-53-shanhaiguan-pass",
          "category": "dynasty-atlas",
          "titleEn": "Shanhaiguan Pass First Pass Under Heaven and Laolongtou Coastal Defense"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              119.791,
              39.967
            ],
            [
              119.789,
              39.97
            ],
            [
              119.756,
              39.998
            ],
            [
              119.757,
              40.009
            ],
            [
              119.761,
              40.009
            ],
            [
              119.749,
              40.044
            ],
            [
              119.723,
              40.151
            ]
          ]
        }
      }
    },
    {
      "id": "map-54-juyongguan-badaling",
      "packageId": "Goi-151",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nguyên – Minh (Yuan to Ming Dynasty)",
      "titleVi": "Hệ thống Nội Trường Thành: Cư Dung Quan – Bát Đạt Lĩnh",
      "titleEn": "Inner Great Wall Defense System: Juyongguan Pass and Badaling",
      "titleZh": "居庸关—八达岭防线",
      "yearRange": "1342 – 1582",
      "boundingBoxLatLng": [
        40.192,
        115.936,
        40.416,
        116.175
      ],
      "waypoints": [
        {
          "nameVi": "Nam Khẩu Thành (Cửa ngõ phía Nam hẻm Quan Câu)",
          "nameZh": "南口城",
          "lat": 40.242,
          "lng": 116.125,
          "historicalNoteVi": "Thành tiền tiêu chặn cửa nam thung lũng Quan Câu dài 20 km, bảo vệ lối ra đồng bằng Bắc Kinh và khu Thập Tam Lăng."
        },
        {
          "nameVi": "Cư Dung Quan – Vân Đài (Bệ tháp khắc kinh sáu thứ chữ)",
          "nameZh": "居庸关云台",
          "lat": 40.289,
          "lng": 116.069,
          "historicalNoteVi": "Cổng vòm đá cẩm thạch trắng dựng năm 1342 thời Nguyên, khắc kinh Đà La Ni bằng sáu văn tự: Phạn, Tạng, Bát Tư Ba, Duy Ngô Nhĩ, Tây Hạ và Hán."
        },
        {
          "nameVi": "Bắc Quan Thành Lâu Cư Dung Quan",
          "nameZh": "居庸关北关",
          "lat": 40.295,
          "lng": 116.065,
          "historicalNoteVi": "Vòng thành khép kín vượt sông chảy giữa hẻm núi, có hai lớp úng thành và tường leo lên cả hai sườn núi Đông – Tây."
        },
        {
          "nameVi": "Thủy Quan Trường Thành (Cầu cống hình chữ V)",
          "nameZh": "水关长城",
          "lat": 40.334,
          "lng": 116.034,
          "historicalNoteVi": "Đoạn tường đá cắt ngang suối núi theo hình mũi tên hướng về phía bắc để vừa chống lũ quét vừa bố trí hỏa lực chéo."
        },
        {
          "nameVi": "Bát Đạt Lĩnh Quan Thành – Bắc Môn Tỏa Thược",
          "nameZh": "八达岭关城",
          "lat": 40.354,
          "lng": 116.002,
          "historicalNoteVi": "Điểm cao nhất trên đường vượt đèo ở cao độ hơn 1.000 mét, xây mới năm 1505 với mặt tường rộng 5,8 mét đủ cho năm ngựa đi hàng ngang."
        },
        {
          "nameVi": "Bắc Bát Lâu Bát Đạt Lĩnh (Đài quan sát cao nhất)",
          "nameZh": "八达岭北八楼",
          "lat": 40.36,
          "lng": 116.017,
          "historicalNoteVi": "Đài địch lầu hai tầng cao 888,9 mét so với mực nước biển, đóng vai trò điểm hiệu lệnh cho toàn bộ đoạn Bát Đạt Lĩnh."
        },
        {
          "nameVi": "Xà Đạo Thành – Diên Khánh (Tiền đồn phía Bắc)",
          "nameZh": "岔道城",
          "lat": 40.366,
          "lng": 115.986,
          "historicalNoteVi": "Thành quân sự xây năm 1551 nằm ngoài Bát Đạt Lĩnh 1,5 km, làm trạm dịch và chốt chặn đầu tiên bảo vệ cửa ải chính."
        }
      ],
      "cartographicSources": [
        "Cố Tổ Vũ, Độc Sử Phương Dư Kỷ Yếu – Trực Lệ Nhất (Bắc Kinh)",
        "Viện Bảo tồn Kiến trúc Cổ Bắc Kinh, Báo cáo Trùng tu & Trắc địa Hệ thống Cư Dung Quan – Bát Đạt Lĩnh (2011)"
      ],
      "historicalShiftVi": "Hẻm núi Quan Câu dài 20 km tạo nên tuyến phòng thủ chiều sâu bốn tầng liên tiếp từ Xà Đạo Thành, Bát Đạt Lĩnh, Thượng Quan – Thủy Quan, Cư Dung Quan cho tới Nam Khẩu Thành. Người xưa đúc kết rằng hiểm yếu của Cư Dung Quan không nằm ở bản thân cửa ải mà ở thế khống chế từ đỉnh Bát Đạt Lĩnh phía bắc. Toàn bộ móng tường xây bằng đá hoa cương đẽo vuông nặng hàng tấn, phần thân bọc gạch lớn có lỗ châu mai hai tầng và máng thoát nước mưa chống xói lở. Tư duy tổ chức phòng tuyến nhiều lớp dọc hẻm núi sâu này tương tự địa thế ải Chi Lăng – Quỷ Môn Quan trên tuyến đường tiến về Thăng Long.",
      "historicalShiftEn": "The twenty-kilometer Guangou Gorge structures a four-tier defense in depth linking Chadao Fort, Badaling, Shuiguan, Juyongguan, and Nankou. Built with massive granite foundations and brick parapets nearly six meters wide, Badaling commands the northern crest while Juyongguan seals the valley floor around the 1342 multilingual Yuan Cloud Platform. This sequential gorge-blocking architecture mirrors the strategic layout of Chi Lang Pass along the northern invasion corridor toward Thang Long in Vietnam.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-54-juyongguan-badaling",
          "category": "dynasty-atlas",
          "titleEn": "Inner Great Wall Defense System: Juyongguan Pass and Badaling"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              116.125,
              40.242
            ],
            [
              116.069,
              40.289
            ],
            [
              116.065,
              40.295
            ],
            [
              116.034,
              40.334
            ],
            [
              116.002,
              40.354
            ],
            [
              116.017,
              40.36
            ],
            [
              115.986,
              40.366
            ]
          ]
        }
      }
    },
    {
      "id": "map-55-jinshanling-simatai",
      "packageId": "Goi-151",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Trung – Hậu Minh (Mid to Late Ming Dynasty)",
      "titleVi": "Đoạn Trường Thành Thích Kế Quang: Kim Sơn Lĩnh – Tư Mã Đài",
      "titleEn": "Qi Jiguang Great Wall Sector: Jinshanling and Simatai",
      "titleZh": "金山岭—司马台长城",
      "yearRange": "1567 – 1586",
      "boundingBoxLatLng": [
        40.601,
        117.093,
        40.742,
        117.329
      ],
      "waypoints": [
        {
          "nameVi": "Ngọa Hổ Sơn – Cổ Bắc Khẩu (Sườn Tây sông Triều Hà)",
          "nameZh": "卧虎山古北口",
          "lat": 40.692,
          "lng": 117.143,
          "historicalNoteVi": "Đỉnh núi hiểm trở phía tây hẻm Cổ Bắc Khẩu với đoạn tường đôi bám sát vách đá dựng đứng."
        },
        {
          "nameVi": "Bàn Long Sơn (Cửa ngõ Cổ Bắc Khẩu)",
          "nameZh": "蟠龙山长城",
          "lat": 40.688,
          "lng": 117.167,
          "historicalNoteVi": "Nơi lưu giữ nguyên vẹn hai đài địch nổi tiếng Tướng Quân Lâu và Nhị Thập Tứ Nhãn Lâu của quân Kế Châu Trấn."
        },
        {
          "nameVi": "Chuyên Đóa Khẩu – Kim Sơn Lĩnh",
          "nameZh": "金山岭砖垛口",
          "lat": 40.674,
          "lng": 117.235,
          "historicalNoteVi": "Cửa khẩu quan trọng trên đoạn Kim Sơn Lĩnh dài 10,5 km, nổi tiếng với mật độ 67 địch lâu được xây dựng theo tiêu chuẩn mới của Thích Kế Quang."
        },
        {
          "nameVi": "Đại Kim Sơn Lâu & Tiểu Kim Sơn Lâu",
          "nameZh": "大小金山楼",
          "lat": 40.678,
          "lng": 117.248,
          "historicalNoteVi": "Các không tâm địch đài hai tầng có kho chứa lương thảo, nước uống và vũ khí hỏa khí đủ cho 30 đến 50 binh sĩ chiến đấu độc lập nhiều ngày."
        },
        {
          "nameVi": "Đông Ngũ Nhãn Lâu & Bức Tường Gạch Khắc Chữ",
          "nameZh": "东五眼楼与文字砖",
          "lat": 40.675,
          "lng": 117.26,
          "historicalNoteVi": "Nhiều viên gạch còn in rõ niên hiệu Vạn Lịch và phiên hiệu doanh quân chế tạo nhằm quy trách nhiệm chất lượng thi công."
        },
        {
          "nameVi": "Tư Mã Đài – Thiên Kiều & Vọng Kinh Lâu",
          "nameZh": "司马台望京楼",
          "lat": 40.651,
          "lng": 117.279,
          "historicalNoteVi": "Đoạn tường đơn biên rộng chỉ 40 cm vắt qua sống núi sắc như lưỡi dao dẫn lên Vọng Kinh Lâu ở cao độ 986 mét nhìn thấy ánh đèn Bắc Kinh."
        }
      ],
      "cartographicSources": [
        "Thích Kế Quang, Luyện Binh Thực Kỷ & Kế Trấn Đồ Thuyết (1571)",
        "Cục Văn vật Bắc Kinh & Hà Bắc, Báo cáo Khảo cổ Không tâm Địch đài Kim Sơn Lĩnh – Tư Mã Đài (2014)"
      ],
      "historicalShiftVi": "Khi nhận chức Tổng binh Kế Châu Trấn năm 1568, danh tướng Thích Kế Quang đã cách mạng hóa kiến trúc Trường Thành bằng phát minh Không tâm Địch đài (tháp canh rỗng ruột hai tầng) thay cho bệ đất đặc truyền thống. Dọc 10,5 km Kim Sơn Lĩnh nối sang Tư Mã Đài, các địch đài phân bố dày đặc cách nhau chỉ 100 đến 150 mét, kết hợp chướng tường ngăn chia từng đoạn mặt thành, tường chắn hỏa khí và tường đơn biên trên vách núi dựng đứng. Cơ chế khắc phiên hiệu đơn vị lên từng viên gạch xây tường cho thấy kỷ luật quản trị chất lượng công trình quân sự cực cao thời Vạn Lịch.",
      "historicalShiftEn": "Appointed commander of Jizhou Garrison in 1568, General Qi Jiguang revolutionized frontier fortification by introducing hollow two-story watchtowers capable of sheltering fifty soldiers with firearms and rations. Across the ten-and-a-half-kilometer Jinshanling and Simatai ridge, sixty-seven densely spaced watchtowers combine cross-wall baffles, single-side cliff parapets, and unit-stamped bricks enforcing strict quality accountability. This transition from passive earthen walls to active gunnery platforms represents the technical peak of Ming military engineering.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-55-jinshanling-simatai",
          "category": "dynasty-atlas",
          "titleEn": "Qi Jiguang Great Wall Sector: Jinshanling and Simatai"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              117.143,
              40.692
            ],
            [
              117.167,
              40.688
            ],
            [
              117.235,
              40.674
            ],
            [
              117.248,
              40.678
            ],
            [
              117.26,
              40.675
            ],
            [
              117.279,
              40.651
            ]
          ]
        }
      }
    },
    {
      "id": "map-56-beacon-tower-network",
      "packageId": "Goi-151",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nhà Minh (Ming Dynasty)",
      "titleVi": "Mạng lưới Phong Hỏa Đài Tín Hiệu 500m Truyền Tin Khói – Lửa",
      "titleEn": "Ming Dynasty Beacon Tower Smoke and Fire Signal Relay Network",
      "titleZh": "明代烽火台信号链",
      "yearRange": "1466 – 1644",
      "boundingBoxLatLng": [
        38.032,
        97.887,
        40.976,
        120.09
      ],
      "waypoints": [
        {
          "nameVi": "Gia Dục Quan – Thảo Lai Hà Đệ Nhất Đôn",
          "nameZh": "嘉峪关第一墩",
          "lat": 39.736,
          "lng": 98.203,
          "historicalNoteVi": "Phong hỏa đài khởi điểm cực tây của Trường Thành Minh, dựng năm 1539 trên vách đá cao 56 mét bên hẻm sông Thảo Lai."
        },
        {
          "nameVi": "Hắc Sơn Huyền Bích Đôn Đài",
          "nameZh": "黑山悬壁墩台",
          "lat": 39.847,
          "lng": 98.187,
          "historicalNoteVi": "Trạm chuyển tiếp trên sườn dốc 45 độ nối tín hiệu từ hẻm Thạch Quan sang tổng đài Gia Dục Quan."
        },
        {
          "nameVi": "Trấn Bắc Đài – Du Lâm (Đài quan sát lớn nhất Trường Thành)",
          "nameZh": "榆林镇北台",
          "lat": 38.332,
          "lng": 109.742,
          "historicalNoteVi": "Đài hình thang bốn tầng cao hơn 30 mét xây năm 1607, làm trung tâm thu phát tín hiệu cho toàn quân khu Diên Tuy."
        },
        {
          "nameVi": "Bát Đạt Lĩnh Vọng Kinh Phong Hỏa Đài",
          "nameZh": "八达岭烽火台",
          "lat": 40.358,
          "lng": 116.013,
          "historicalNoteVi": "Chuỗi đài chuyển tiếp tầm nhìn thẳng nối thẳng tin báo từ biên giới Tuyên Phủ về kinh thành Bắc Kinh trong chưa đầy một ngày."
        },
        {
          "nameVi": "Kim Sơn Lĩnh Hắc Cô Lâu – Trạm Pháo Hiệu",
          "nameZh": "金山岭黑姑楼",
          "lat": 40.676,
          "lng": 117.248,
          "historicalNoteVi": "Đài hỏa tín kết hợp pháo hiệu súng lệnh theo quy chuẩn năm 1466 của Minh Hiến Tông, giữ khoảng cách tầm nhìn 500 mét đến 2,5 km tùy địa hình."
        },
        {
          "nameVi": "Tĩnh Lỗ Đài – Lão Long Đầu (Đài cực Đông ra biển)",
          "nameZh": "老龙头靖卤台",
          "lat": 39.968,
          "lng": 119.79,
          "historicalNoteVi": "Điểm cuối phía đông của chuỗi truyền tin ven biển, vừa báo động quân bộ vừa cảnh báo tàu chiến trên vịnh Bột Hải."
        }
      ],
      "cartographicSources": [
        "Minh Hiến Tông Thực Lục – Thành Hóa Nhị Niên Quy chế Phong Hỏa Pháo Hiệu (1466)",
        "Lý Đạo Tăng & La Triết Văn, Trường Thành Trung Quốc: Hệ thống Đôn Đài và Thông tin Quân sự (2006)"
      ],
      "historicalShiftVi": "Mạng lưới hơn 25.000 phong hỏa đài dọc biên giới nhà Minh vận hành như hệ thống viễn thông quang học và âm thanh sớm nhất quy mô lục địa. Theo quy chế Thành Hóa năm 1466, ban ngày đốt khói bằng phân sói trộn rơm khô và diêm sinh, ban đêm đốt lửa kèm bắn pháo hiệu theo mã số chính xác: 1 khói 1 pháo báo khoảng 100 kỵ binh, 2 khói 2 pháo báo 500 quân, 3 khói 3 pháo báo 1.000 quân và 5 khói 5 pháo báo trên 10.000 quân. Tại các đoạn núi mù sương hoặc hẻm sâu quanh Kế Châu, khoảng cách đài được rút ngắn còn 500 mét để duy trì tín hiệu thông suốt, cho phép tin báo truyền 500 km về Bắc Kinh chỉ trong vài giờ.",
      "historicalShiftEn": "More than 25,000 Ming beacon towers formed a continental optical and acoustic telegraph network. Under the 1466 Chenghua code, daytime smoke plumes and nighttime fires paired with cannon salvos encoded exact enemy strength: one signal indicated 100 raiders, two signaled 500, three signaled 1,000, and five warned of over 10,000 troops. In foggy mountain passes, towers stood as close as 500 meters apart, relaying border alerts 500 kilometers to Beijing within hours.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-56-beacon-tower-network",
          "category": "dynasty-atlas",
          "titleEn": "Ming Dynasty Beacon Tower Smoke and Fire Signal Relay Network"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              98.203,
              39.736
            ],
            [
              98.187,
              39.847
            ],
            [
              109.742,
              38.332
            ],
            [
              116.013,
              40.358
            ],
            [
              117.248,
              40.676
            ],
            [
              119.79,
              39.968
            ]
          ]
        }
      }
    },
    {
      "id": "map-57-coloa-citadel",
      "packageId": "Goi-152",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Âu Lạc – Đối sánh Chiến Quốc & Tần (Au Lac vs. Warring States–Qin)",
      "titleVi": "Thành Cổ Loa Ba Vòng Xoáy Ốc (Đông Anh, Hà Nội) — Đối sánh Thành Cổ Chiến Quốc–Tần",
      "titleEn": "Co Loa Three-Ring Spiral Citadel Compared with Warring States and Qin Walled Cities",
      "titleZh": "古螺城三环水道图",
      "yearRange": "257 TCN – 179 TCN",
      "boundingBoxLatLng": [
        21.055,
        105.821,
        21.163,
        105.928
      ],
      "waypoints": [
        {
          "nameVi": "Thành Ngoại Cổ Loa – Cửa Nam (Chu vi ~8 km)",
          "nameZh": "古螺外城南门",
          "lat": 21.106,
          "lng": 105.873,
          "historicalNoteVi": "Vòng lũy đất nện ngoài cùng nối các gò đồi tự nhiên cao 4 đến 8 mét, bao bọc diện tích hơn 500 ha cùng hệ thống hào nước ngoài thông với sông Hoàng Giang."
        },
        {
          "nameVi": "Đầm Cả & Cửa Sông Hoàng Giang (Cảng thủy quân nội thành)",
          "nameZh": "大潭与黄江水门",
          "lat": 21.111,
          "lng": 105.875,
          "historicalNoteVi": "Bến thuyền quân sự nằm giữa Thành Ngoại và Thành Trung, nơi thủy quân Âu Lạc cơ động trực tiếp ra sông Hồng và sông Cầu qua dòng Hoàng Giang."
        },
        {
          "nameVi": "Thành Trung – Ụ Hỏa Hồi Đông Nam (Chu vi ~6,5 km)",
          "nameZh": "中城马面防台",
          "lat": 21.11,
          "lng": 105.878,
          "historicalNoteVi": "Vòng thành đa giác không đều với 12 ụ đất nhô ra (hỏa hồi) đóng vai trò pháo đài bên sườn tương đương mã diện thời Chiến Quốc để bắn chéo xạ cung nỏ."
        },
        {
          "nameVi": "Thành Nội – Điện Ngự Triều Di Quy (Chu vi ~1,65 km)",
          "nameZh": "内城御朝殿址",
          "lat": 21.113,
          "lng": 105.873,
          "historicalNoteVi": "Lõi thành hình chữ nhật gần đều, lưu giữ dấu tích ngói ống trang trí hoa văn cánh sen và kiến trúc trung tâm quyền lực Âu Lạc."
        },
        {
          "nameVi": "Giếng Ngọc & Khu Đền Thượng Cổ Loa",
          "nameZh": "玉井与安阳王庙",
          "lat": 21.112,
          "lng": 105.872,
          "historicalNoteVi": "Hồ nước ngọt trung tâm phía trước Thành Nội, nằm trên trục liên kết thủy lợi nội bộ giữa ba vòng hào thành."
        },
        {
          "nameVi": "Di chỉ Cầu Vực – Kho Mũi Tên Đồng Cổ Loa",
          "nameZh": "桥域铜镞遗址",
          "lat": 21.105,
          "lng": 105.871,
          "historicalNoteVi": "Khai quật năm 1959 phát hiện hàng vạn mũi tên đồng ba cạnh đúc khuôn mang tính chuẩn hóa cao cùng lò đúc đồng ngay sát cửa Nam."
        }
      ],
      "cartographicSources": [
        "Viện Khảo cổ học Việt Nam & Nam C. Kim, Khai quật Khảo cổ Lũy Đất Thành Trung Cổ Loa (2007–2015)",
        "Đại Việt Sử Ký Toàn Thư – Ngoại Kỷ Quyển I (Kỷ Nhà Thục); Lý Đạo Nguyên, Thủy Kinh Chú"
      ],
      "historicalShiftVi": "Thành Cổ Loa được quy hoạch theo cấu trúc ba vòng thành đất nện lồng nhau gắn chặt với mạng lưới hào nước liên thông sông Hoàng Giang, tạo nên pháo đài thủy lục quy mô lớn nhất Đông Nam Á thiên niên kỷ I TCN. Đối sánh với các đô thành Chiến Quốc – Tần như Hàm Dương hay Lâm Truy vốn chuộng mặt bằng vuông vức theo quy chuẩn Chu Lễ Khảo Công Ký, Cổ Loa ưu tiên uốn lượn theo địa hình gò đất và dòng chảy tự nhiên ở Thành Ngoại – Thành Trung, song vẫn giữ lõi Thành Nội chữ nhật và kỹ thuật đầm đất bản trúc nhiều lớp cùng các ụ hỏa hồi giống mã diện Trung Nguyên.",
      "historicalShiftEn": "Co Loa Citadel integrates three concentric rammed-earth ramparts with interconnected moats fed by the Hoang Giang River, forming the largest fortified settlement of first-millennium BCE Southeast Asia. Compared with Warring States and Qin square-grid capitals such as Xianyang or Linzi prescribed by the Kaogongji, Co Loa adapts its outer and middle rings organically to delta mounds and waterways while retaining a rectangular inner core, multi-layered rammed-earth construction, and projecting bastion mounds comparable to Central Plains mamian towers.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-57-coloa-citadel",
          "category": "dynasty-atlas",
          "titleEn": "Co Loa Three-Ring Spiral Citadel Compared with Warring States and Qin Walled Cities"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              105.873,
              21.106
            ],
            [
              105.875,
              21.111
            ],
            [
              105.878,
              21.11
            ],
            [
              105.873,
              21.113
            ],
            [
              105.872,
              21.112
            ],
            [
              105.871,
              21.105
            ]
          ]
        }
      }
    },
    {
      "id": "map-58-hoalu-capital",
      "packageId": "Goi-152",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Đinh – Tiền Lê (Dinh & Early Le Dynasties)",
      "titleVi": "Cố Đô Hoa Lư Dựa Núi Đá Vôi (Ninh Bình) — Đối sánh Thành Sơn Thủy",
      "titleEn": "Hoa Lu Karst Mountain Capital Compared with Chinese Mountain-Water Citadels",
      "titleZh": "华闾古都山城图",
      "yearRange": "968 – 1010",
      "boundingBoxLatLng": [
        20.227,
        105.855,
        20.338,
        105.962
      ],
      "waypoints": [
        {
          "nameVi": "Tường Thành Đông & Sông Sào Khê (Lũy chắn hẻm núi)",
          "nameZh": "东城墙与巢溪河",
          "lat": 20.285,
          "lng": 105.912,
          "historicalNoteVi": "Đoạn tường gạch cổ kết hợp cọc gỗ chống lún dài hơn 140 mét đắp nối giữa hai dãy núi đá vôi, lấy sông Sào Khê làm hào phòng thủ tự nhiên."
        },
        {
          "nameVi": "Cầu Đông & Cổng Vào Thành Ngoại",
          "nameZh": "东桥与外城门",
          "lat": 20.285,
          "lng": 105.909,
          "historicalNoteVi": "Cửa ngõ duy nhất dẫn từ bến sông vào thung lũng Thành Ngoại rộng 140 ha, dễ thủ khó công trước quân xâm lược phương Bắc."
        },
        {
          "nameVi": "Đền Vua Đinh Tiên Hoàng – Nền Chính Điện Cổ",
          "nameZh": "丁先皇庙与正殿遗址",
          "lat": 20.285,
          "lng": 105.907,
          "historicalNoteVi": "Khai quật khảo cổ phát hiện nền gạch hoa sen thời Đinh – Tiền Lê và nhiều cột kinh Phật khắc chữ Hán dưới lớp kiến trúc thế kỷ XVII."
        },
        {
          "nameVi": "Đền Vua Lê Đại Hành (Khu cung điện Tiền Lê)",
          "nameZh": "黎大行庙",
          "lat": 20.288,
          "lng": 105.907,
          "historicalNoteVi": "Nằm cách nền điện nhà Đinh 300 mét về phía bắc, lưu giữ dấu tích gạch khắc Đại Việt Quốc Quân Thành Chuyên minh chứng quy mô xây dựng đô thành."
        },
        {
          "nameVi": "Núi Mã Yên & Lăng Vua Đinh",
          "nameZh": "马鞍山与丁王陵",
          "lat": 20.282,
          "lng": 105.909,
          "historicalNoteVi": "Ngọn núi đá vôi hình yên ngựa đóng vai trò bình phong tiền án che chắn trực diện cho khu cung điện chính."
        },
        {
          "nameVi": "Thành Nội – Thung Lũng Động Am Tiên",
          "nameZh": "内城与庵仙谷",
          "lat": 20.277,
          "lng": 105.905,
          "historicalNoteVi": "Khu vực hậu cứ và pháp trường bao quanh bốn bề bằng vách đá vôi dựng đứng, nối với Thành Ngoại qua đường hầm tự nhiên và tường Quèn Vông."
        }
      ],
      "cartographicSources": [
        "Ngô Sĩ Liên, Đại Việt Sử Ký Toàn Thư – Bản Kỷ Quyển I (Kỷ Nhà Đinh – Nhà Lê)",
        "Viện Khảo cổ học Việt Nam, Báo cáo Khai quật Khảo cổ Cố đô Hoa Lư (1997–2020)"
      ],
      "historicalShiftVi": "Kinh đô Hoa Lư do Đinh Bộ Lĩnh xây dựng năm 968 là mẫu hình tiêu biểu của đô thị phòng thủ sơn thủy: thay vì đắp bốn mặt tường dài giữa đồng bằng, người Việt nối 10 đoạn tường thành nhân tạo cao 8 đến 10 mét vào các khe hở giữa những dãy núi đá vôi dựng đứng để khép kín tổng diện tích 300 ha chia làm Thành Ngoại, Thành Nội và Thành Nam. Đối sánh với các sơn thành Trung Hoa như Điếu Ngư Thành (Trùng Khánh) thời Nam Tống hay Nam Kinh thời Minh tận dụng địa hình núi – sông, Hoa Lư tối ưu hóa sức phòng thủ bằng địa mạo karst hiểm trở nhưng hạn chế không gian mở rộng đô thị, dẫn tới quyết định dời đô về Thăng Long năm 1010.",
      "historicalShiftEn": "Established in 968 by Emperor Dinh Bo Linh, Hoa Lu exemplifies karst mountain-water fortification: rather than raising four freestanding walls across open plains, builders linked limestone massifs with ten short brick-and-earth ramparts enclosing 300 hectares split into Outer, Inner, and Southern citadels. Compared with Chinese mountain-river fortresses such as Song-era Diaoyucheng in Chongqing or Ming Nanjing, Hoa Lu maximized defensive security against northern invasions but lacked room for commercial expansion, prompting the 1010 capital transfer to Thang Long.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-58-hoalu-capital",
          "category": "dynasty-atlas",
          "titleEn": "Hoa Lu Karst Mountain Capital Compared with Chinese Mountain-Water Citadels"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              105.912,
              20.285
            ],
            [
              105.909,
              20.285
            ],
            [
              105.907,
              20.285
            ],
            [
              105.907,
              20.288
            ],
            [
              105.909,
              20.282
            ],
            [
              105.905,
              20.277
            ]
          ]
        }
      }
    },
    {
      "id": "map-59-thanglong-imperial",
      "packageId": "Goi-152",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Lý – Trần – Lê Sơ (Ly, Tran & Early Le Dynasties)",
      "titleVi": "Hoàng Thành Thăng Long & 36 Phố Phường — Đối sánh Biện Kinh Khai Phong",
      "titleEn": "Thang Long Imperial Citadel and 36 Guild Streets Compared with Song Bianjing",
      "titleZh": "升龙皇城与河内古街图",
      "yearRange": "1010 – 1789",
      "boundingBoxLatLng": [
        20.982,
        105.788,
        21.091,
        105.902
      ],
      "waypoints": [
        {
          "nameVi": "Kỳ Đài Hà Nội (Điểm khởi đầu trục chính tâm phía Nam)",
          "nameZh": "河内旗台",
          "lat": 21.032,
          "lng": 105.84,
          "historicalNoteVi": "Cột cờ bát giác xây năm 1812 thời Gia Long trên nền Tam Môn cũ, đánh dấu trục Bắc – Nam của Hoàng thành."
        },
        {
          "nameVi": "Đoan Môn Hoàng Thành Thăng Long",
          "nameZh": "端门",
          "lat": 21.035,
          "lng": 105.84,
          "historicalNoteVi": "Cửa dẫn vào Cấm thành gồm năm vòm cuốn đá – gạch dựng thời Lê Sơ và tu bổ thời Nguyễn, khai quật lộ rõ sân lát gạch hoa chanh thời Trần."
        },
        {
          "nameVi": "Nền Điện Kính Thiên (Trung tâm thiết triều)",
          "nameZh": "敬天殿基址",
          "lat": 21.036,
          "lng": 105.84,
          "historicalNoteVi": "Trọng tâm lễ nghi của kinh đô Thăng Long với đôi rồng đá chạm khắc năm 1467 thời Lê Thánh Tông nằm đúng trên nền điện Càn Nguyên thời Lý."
        },
        {
          "nameVi": "Khu Khảo Cổ 18 Hoàng Diệu (Địa tầng 1.300 năm)",
          "nameZh": "黄耀街十八号考古遗址",
          "lat": 21.037,
          "lng": 105.838,
          "historicalNoteVi": "Phát lộ chồng xếp liên tục các tầng kiến trúc Đại La, Lý, Trần, Lê với hệ thống chân tảng đá hoa sen và cống thoát nước quy mô lớn."
        },
        {
          "nameVi": "Chính Bắc Môn – Cửa Bắc",
          "nameZh": "正北门",
          "lat": 21.041,
          "lng": 105.841,
          "historicalNoteVi": "Cửa duy nhất còn giữ nguyên cấu trúc vọng lâu phía trên, mở hướng ra khu vực hồ Tây và sông Hồng."
        },
        {
          "nameVi": "Ô Quan Chưởng – Cửa Đông Hà (Cửa ô giao thương)",
          "nameZh": "东河门",
          "lat": 21.036,
          "lng": 105.852,
          "historicalNoteVi": "Một trong các cửa ô của tòa La Thành phía đông, kiểm soát hàng hóa từ bến sông Hồng vào khu phố phường buôn bán."
        },
        {
          "nameVi": "Khu 36 Phố Phường (Hàng Đào – Hàng Ngang – Hàng Bạc)",
          "nameZh": "河内三十六行古街",
          "lat": 21.034,
          "lng": 105.849,
          "historicalNoteVi": "Mạng lưới phường thủ công – thương mại mở cửa trực tiếp ra mặt phố dọc sông Tô Lịch, gắn chặt với đời sống kinh tế đô thị Kẻ Chợ."
        }
      ],
      "cartographicSources": [
        "Lý Thái Tổ, Chiếu Dời Đô (Thiên Đô Chiếu, 1010); Hồng Đức Bản Đồ (1490)",
        "Viện Nghiên cứu Kinh thành & UNESCO, Hồ sơ Di sản Thế giới Khu Trung tâm Hoàng thành Thăng Long (2010)"
      ],
      "historicalShiftVi": "Ra đời năm 1010 theo Chiếu Dời Đô của Lý Thái Tổ, kinh đô Thăng Long áp dụng cấu trúc tam trùng thành quách (La Thành – Hoàng Thành – Cấm Thành) gắn liền hệ thống đê điều sông Hồng và sông Tô Lịch. Đặt trong đối sánh đồng đại với Biện Kinh Khai Phong thời Bắc Tống (thế kỷ X–XII), cả hai kinh đô đều chuyển từ mô hình phường thị khép kín kiểu Tràng An sang đô thị thương mại mở: các phường nghề Kẻ Chợ (36 phố phường) mở cửa hàng trực tiếp ra mặt phố và bến sông giống cảnh quan sầm uất bên sông Biện trong Thanh Minh Thượng Hà Đồ.",
      "historicalShiftEn": "Founded in 1010 by Emperor Ly Thai To, Thang Long employed a triple-ring enclosure (La Thanh outer dike-wall, Imperial City, and Forbidden City) integrated with Red River and To Lich waterways. Compared with contemporary Northern Song Bianjing (Kaifeng), both capitals broke away from closed Tang ward blocks toward open commercial streetscapes: Thang Long guild quarters lined active river ports and thoroughfares in a pattern comparable to the riverside markets depicted in Along the River During the Qingming Festival.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-59-thanglong-imperial",
          "category": "dynasty-atlas",
          "titleEn": "Thang Long Imperial Citadel and 36 Guild Streets Compared with Song Bianjing"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              105.84,
              21.032
            ],
            [
              105.84,
              21.035
            ],
            [
              105.84,
              21.036
            ],
            [
              105.838,
              21.037
            ],
            [
              105.841,
              21.041
            ],
            [
              105.852,
              21.036
            ],
            [
              105.849,
              21.034
            ]
          ]
        }
      }
    },
    {
      "id": "map-60-ho-dynasty-citadel",
      "packageId": "Goi-152",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nhà Hồ (Ho Dynasty, 1397–1407)",
      "titleVi": "Thành Nhà Hồ Tây Đô Đá Khối (Thanh Hóa, 1397) — Đối sánh Thành Đá Nam Kinh Minh Sơ",
      "titleEn": "Ho Dynasty Stone Citadel Tay Do Compared with Early Ming Nanjing City Wall",
      "titleZh": "胡朝石城西都图",
      "yearRange": "1397 – 1407",
      "boundingBoxLatLng": [
        20.006,
        105.551,
        20.132,
        105.664
      ],
      "waypoints": [
        {
          "nameVi": "Cổng Nam Thành Nhà Hồ (Ba vòm cuốn đá nguyên khối)",
          "nameZh": "西都城南门",
          "lat": 20.074,
          "lng": 105.605,
          "historicalNoteVi": "Cổng chính cao gần 10 mét, rộng hơn 34 mét gồm ba lối đi vòm cuốn xếp bằng các khối đá vôi hình múi bưởi khớp mộng không dùng vữa."
        },
        {
          "nameVi": "Cổng Đông & Tường Đá Khối (Chiều dài cạnh ~883 m)",
          "nameZh": "东门与巨石城墙",
          "lat": 20.078,
          "lng": 105.609,
          "historicalNoteVi": "Bức tường ngoài ốp các phiến đá xanh nặng trung bình 10 đến 20 tấn, riêng một số phiến đạt 26,7 tấn, phía trong đắp lõi đất nện dày hơn 20 mét."
        },
        {
          "nameVi": "Cổng Bắc Thành Tây Đô",
          "nameZh": "北门",
          "lat": 20.082,
          "lng": 105.605,
          "historicalNoteVi": "Hướng thẳng về dãy núi Thổ Tượng phía bắc, tạo thế tựa sơn vững chãi cho toàn bộ Hoàng thành hình chữ nhật."
        },
        {
          "nameVi": "Cổng Tây & Hệ thống Hào Thành Ngoại",
          "nameZh": "西门与护城壕",
          "lat": 20.078,
          "lng": 105.601,
          "historicalNoteVi": "Bao bọc bởi hào nước rộng gần 50 mét và vòng La Thành đắp đất trồng tre gai bao quanh toàn vùng chậu địa Vĩnh Lộc."
        },
        {
          "nameVi": "Nền Điện Hoàng Nguyên (Trung tâm Hoàng thành)",
          "nameZh": "皇元殿中心基址",
          "lat": 20.078,
          "lng": 105.605,
          "historicalNoteVi": "Khai quật năm 2020–2023 làm lộ rõ móng kiến trúc chính điện rộng lớn với nhiều tảng đá kê chân cột và gạch lát nền in chữ Hán."
        },
        {
          "nameVi": "Đàn Tế Nam Giao Núi Đốn Sơn (Cách Cổng Nam 2,5 km)",
          "nameZh": "顿山南郊坛",
          "lat": 20.056,
          "lng": 105.614,
          "historicalNoteVi": "Đàn tế trời hình vuông nhiều cấp xây bằng đá xanh tựa lưng vào núi Đốn Sơn, bảo lưu hoàn chỉnh quy chế tế Giao của vương triều Đại Ngu."
        }
      ],
      "cartographicSources": [
        "Ngô Sĩ Liên, Đại Việt Sử Ký Toàn Thư – Bản Kỷ Quyển VIII (Kỷ Nhà Trần – Hồ Quý Ly, 1397)",
        "UNESCO World Heritage Centre, Nomination Dossier: Citadel of the Ho Dynasty (2011)"
      ],
      "historicalShiftVi": "Do Hồ Quý Ly đốc thúc xây dựng thần tốc trong ba tháng đầu năm 1397 tại lưu vực sông Mã và sông Bưởi, Thành Nhà Hồ (Tây Đô) là công trình thành đá khối hiếm có tại Đông Á. Các phiến đá vôi nặng 10 đến 26 tấn được đẽo gọt chính xác và ghép khít bằng trọng lực không cần chất kết dính, tạo mặt bằng gần vuông 883 x 870 mét. Đối sánh với tường thành Nam Kinh thời Minh Thái Tổ Chu Nguyên Chương (xây 1366–1386) dùng đá hoa cương làm móng và 350 triệu viên gạch in tên thợ đắp phần thân uốn theo núi sông, Thành Nhà Hồ vượt trội về kích thước phiến đá xếp khô vòm cuốn nhưng quy mô chu vi nhỏ gọn hơn nhiều.",
      "historicalShiftEn": "Built rapidly in three months in 1397 by Ho Quy Ly between the Ma and Buoi rivers, Tay Do Citadel stands out in East Asian military architecture for its dry-fitted limestone megaliths weighing ten to twenty-six tons. Laid out as a near-square 883-by-870-meter enclosure with three-arch southern stone gates and a stone Nam Giao altar, it contrasts with Ming Nanjing (1366 to 1386), which paired granite bases with brick superstructures curving irregularly around hills and rivers.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-60-ho-dynasty-citadel",
          "category": "dynasty-atlas",
          "titleEn": "Ho Dynasty Stone Citadel Tay Do Compared with Early Ming Nanjing City Wall"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              105.605,
              20.074
            ],
            [
              105.609,
              20.078
            ],
            [
              105.605,
              20.082
            ],
            [
              105.601,
              20.078
            ],
            [
              105.605,
              20.078
            ],
            [
              105.614,
              20.056
            ]
          ]
        }
      }
    },
    {
      "id": "map-61-hue-imperial-city",
      "packageId": "Goi-152",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nhà Nguyễn (Nguyen Dynasty)",
      "titleVi": "Kinh Thành Huế Ba Vòng Thành & Sông Hương — Đối sánh Tử Cấm Thành Bắc Kinh",
      "titleEn": "Hue Imperial City Three Enclosures and Perfume River Compared with Beijing Forbidden City",
      "titleZh": "顺化京城三环轴线图",
      "yearRange": "1805 – 1945",
      "boundingBoxLatLng": [
        16.385,
        107.523,
        16.525,
        107.634
      ],
      "waypoints": [
        {
          "nameVi": "Núi Ngự Bình (Tiền án phong thủy tự nhiên)",
          "nameZh": "御屏山前案",
          "lat": 16.435,
          "lng": 107.584,
          "historicalNoteVi": "Ngọn núi đỉnh bằng cao 105 mét nằm thẳng trục Đông Nam trước Kinh thành, đóng vai trò bức bình phong che chắn theo địa lý phong thủy."
        },
        {
          "nameVi": "Sông Hương – Cồn Giã Viên & Cồn Hến (Minh đường thủy tụ)",
          "nameZh": "香江明堂与左右砂山",
          "lat": 16.467,
          "lng": 107.581,
          "historicalNoteVi": "Dòng sông Hương uốn lượn làm minh đường phía trước, có hai cồn nổi tự nhiên đóng vai trò Tả Thanh Long (Cồn Hến) và Hữu Bạch Hổ (Cồn Giã Viên)."
        },
        {
          "nameVi": "Kỳ Đài & Ngọ Môn Hoàng Thành",
          "nameZh": "旗台与午门",
          "lat": 16.467,
          "lng": 107.579,
          "historicalNoteVi": "Ngọ Môn xây năm 1833 thời Minh Mạng gồm năm cửa hình chữ U và lầu Ngũ Phụng phía trên, đối chiếu trực tiếp với quy chế Ngọ Môn Bắc Kinh."
        },
        {
          "nameVi": "Điện Thái Hòa (Trục Dũng Đạo thiết triều)",
          "nameZh": "太和殿",
          "lat": 16.469,
          "lng": 107.578,
          "historicalNoteVi": "Nơi cử hành lễ đăng quang và đại triều, xây dựng theo kết cấu gỗ trùng thiềm điệp ốc đặc trưng kiến trúc cung đình Huế."
        },
        {
          "nameVi": "Tử Cấm Thành – Nền Điện Cần Chánh & Càn Thành",
          "nameZh": "紫禁城勤政殿址",
          "lat": 16.47,
          "lng": 107.577,
          "historicalNoteVi": "Vòng thành trong cùng dành riêng cho hoàng gia sinh hoạt và làm việc hàng ngày, bố cục cân đối hai bên trục thần đạo."
        },
        {
          "nameVi": "Cửa Hòa Bình & Vòng Kinh Thành kiểu Vauban",
          "nameZh": "和平门与沃邦式京城墙",
          "lat": 16.475,
          "lng": 107.573,
          "historicalNoteVi": "Vòng Kinh thành ngoài cùng chu vi gần 10 km có 24 pháo đài nhô ra theo kỹ thuật thành lũy Vauban của Pháp kết hợp với hào Hộ Thành Hà."
        }
      ],
      "cartographicSources": [
        "Quốc Sử Quán Triều Nguyễn, Đại Nam Nhất Thống Chí – Kinh Sư (1882)",
        "Trung tâm Bảo tồn Di tích Cố đô Huế & UNESCO, Hồ sơ Quần thể Di tích Cố đô Huế (1993)"
      ],
      "historicalShiftVi": "Khởi công năm 1805 thời Gia Long và hoàn thiện dưới thời Minh Mạng, Kinh thành Huế kết hợp cấu trúc ba vòng thành phương Đông (Kinh Thành – Hoàng Thành – Tử Cấm Thành) với kỹ thuật pháo đài sao Vauban phương Tây ở vòng thành ngoài. Đối sánh với Tử Cấm Thành Bắc Kinh đặt theo trục chính Bắc – Nam tuyệt đối giữa đồng bằng, Kinh thành Huế xoay trục sang hướng Đông Nam để lấy sông Hương làm minh đường và núi Ngự Bình làm tiền án, đồng thời áp dụng quy mô kiến trúc gỗ thanh thoát hòa nhập với vườn cây, hồ sen và khí hậu nhiệt đới gió mùa.",
      "historicalShiftEn": "Begun in 1805 under Emperor Gia Long and completed under Minh Mang, Hue Imperial City fuses the classical East Asian three-enclosure palace hierarchy (Capital, Imperial, and Forbidden Cities) with European Vauban star-bastion engineering along its ten-kilometer outer perimeter. Unlike Beijing's strict north-south axial grid on a flat plain, Hue rotates its axis southeast to align with Mount Ngu Binh as a natural screen and the Perfume River as a geomantic water court, adopting airy timber double-roof halls suited to a tropical climate.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-61-hue-imperial-city",
          "category": "dynasty-atlas",
          "titleEn": "Hue Imperial City Three Enclosures and Perfume River Compared with Beijing Forbidden City"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              107.584,
              16.435
            ],
            [
              107.581,
              16.467
            ],
            [
              107.579,
              16.467
            ],
            [
              107.578,
              16.469
            ],
            [
              107.577,
              16.47
            ],
            [
              107.573,
              16.475
            ]
          ]
        }
      }
    },
    {
      "id": "map-62-tang-changan-grid",
      "packageId": "Goi-152",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Tùy – Đường (Sui & Tang Dynasties)",
      "titleVi": "Kinh Đô Tràng An Thời Đường 84 km² — 108 Lý Phường Ô Cờ",
      "titleEn": "Tang Dynasty Changan 84 Square Kilometer Capital and 108 Walled Grid Wards",
      "titleZh": "唐长安城百零八坊图",
      "yearRange": "582 – 904",
      "boundingBoxLatLng": [
        34.162,
        108.861,
        34.333,
        109.025
      ],
      "waypoints": [
        {
          "nameVi": "Minh Đức Môn (Cửa Nam chính trên đại lộ Chu Tước)",
          "nameZh": "明德门",
          "lat": 34.212,
          "lng": 108.938,
          "historicalNoteVi": "Cổng thành năm lối đi rộng nhất kinh đô Tràng An, điểm khởi đầu đại lộ Chu Tước rộng 150 mét chạy thẳng lên Hoàng thành."
        },
        {
          "nameVi": "Đại Nhạn Tháp – Từ Ân Tự (Phường Tấn Xương)",
          "nameZh": "大雁塔慈恩寺",
          "lat": 34.219,
          "lng": 108.964,
          "historicalNoteVi": "Tháp gạch dựng năm 652 theo đề xuất của Huyền Trang để lưu giữ kinh sách Phật giáo thỉnh từ Ấn Độ về."
        },
        {
          "nameVi": "Tây Thị (Trung tâm ngoại thương Con Đường Tơ Lụa)",
          "nameZh": "西市",
          "lat": 34.247,
          "lng": 108.911,
          "historicalNoteVi": "Khu thương mại quốc tế rộng hơn 1 km² với 220 ngành hàng, nơi thương nhân Ba Tư, Túc Đặc và Trung Á tập trung giao dịch."
        },
        {
          "nameVi": "Đông Thị (Khu thương mại phục vụ quý tộc)",
          "nameZh": "东市",
          "lat": 34.247,
          "lng": 108.975,
          "historicalNoteVi": "Đối xứng hoàn hảo với Tây Thị qua trục Chu Tước, quản lý chặt theo chế độ đóng mở cổng chợ bằng tiếng trống và lệnh giới nghiêm ban đêm."
        },
        {
          "nameVi": "Chu Tước Môn & Hoàng Thành (Khu cơ quan hành chính)",
          "nameZh": "朱雀门与皇城",
          "lat": 34.252,
          "lng": 108.938,
          "historicalNoteVi": "Tách biệt hoàn toàn khu làm việc của Lục Bộ – Tam Tỉnh khỏi khu dân cư và cung cấm, trở thành chuẩn mực quy hoạch đô thị Đông Á."
        },
        {
          "nameVi": "Thái Cực Cung – Thừa Thiên Môn (Cung thành sơ Đường)",
          "nameZh": "太极宫承天门",
          "lat": 34.273,
          "lng": 108.938,
          "historicalNoteVi": "Nằm chính giữa phía bắc trục đối xứng, do kiến trúc sư Vũ Văn Khải thiết kế từ thời Tùy Văn Đế (Đại Hưng Thành)."
        },
        {
          "nameVi": "Đại Minh Cung – Hàm Nguyên Điện (Quần thể cung điện Thịnh Đường)",
          "nameZh": "大明宫含元殿",
          "lat": 34.283,
          "lng": 108.962,
          "historicalNoteVi": "Xây dựng trên gò Long Thủ cao ráo phía đông bắc từ năm 634, rộng 3,2 km² (gấp 4,5 lần Tử Cấm Thành Bắc Kinh sau này)."
        }
      ],
      "cartographicSources": [
        "Từ Tùng, Đường Lưỡng Kinh Thành Phường Khảo (1810)",
        "Viện Khảo cổ học Viện Hàn lâm Khoa học Xã hội Trung Quốc, Bản đồ Khảo cổ Tùy Đại Hưng – Đường Tràng An Thành (2008)"
      ],
      "historicalShiftVi": "Do kiến trúc sư Vũ Văn Khải quy hoạch năm 582 và mở rộng rực rỡ thời Đường, Tràng An rộng 84 km² (9,7 km đông – tây x 8,6 km nam – bắc) với dân số chạm mốc một triệu người, là đô thị quy hoạch ô cờ lớn nhất thế giới trung đại. Toàn thành chia thành 108 lý phường khép kín có tường bao và hai khu chợ Đông Thị – Tây Thị vận hành theo giờ trống nghiêm ngặt, tách bạch rõ Cung thành, Hoàng thành và Ngoại Quách thành. Mô hình bàn cờ lý phường này định hình trực tiếp quy hoạch Heijo-kyo (Nara), Heian-kyo (Kyoto) ở Nhật Bản và ảnh hưởng tới tư duy phân khu hành chính tại các đô thị cổ Đông Á.",
      "historicalShiftEn": "Planned by architect Yuwen Kai in 582 and expanded under the Tang, Changan covered 84 square kilometers and housed nearly one million residents within a strict checkerboard grid. Divided into 108 walled residential wards and two state-regulated markets (East and West Markets) governed by drum curfews, the layout cleanly separated the Palace City, Administrative City, and Outer City. This geometric ward system became the urban blueprint for Nara and Kyoto in Japan and influenced administrative zoning across East Asia.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-62-tang-changan-grid",
          "category": "dynasty-atlas",
          "titleEn": "Tang Dynasty Changan 84 Square Kilometer Capital and 108 Walled Grid Wards"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              108.938,
              34.212
            ],
            [
              108.964,
              34.219
            ],
            [
              108.911,
              34.247
            ],
            [
              108.975,
              34.247
            ],
            [
              108.938,
              34.252
            ],
            [
              108.938,
              34.273
            ],
            [
              108.962,
              34.283
            ]
          ]
        }
      }
    },
    {
      "id": "map-63-luoyang-kaifeng-axis",
      "packageId": "Goi-152",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Tùy – Đường & Bắc Tống (Sui–Tang & Northern Song)",
      "titleVi": "Đông Đô Lạc Dương (Tùy–Đường) & Biện Kinh Khai Phong (Bắc Tống)",
      "titleEn": "Sui-Tang Eastern Capital Luoyang and Northern Song Capital Bianjing Kaifeng",
      "titleZh": "隋唐洛阳与北宋汴京图",
      "yearRange": "605 – 1127",
      "boundingBoxLatLng": [
        34.564,
        112.154,
        34.858,
        114.651
      ],
      "waypoints": [
        {
          "nameVi": "Định Đỉnh Môn – Lạc Dương Tùy Đường (Cực Nam trục Thiên Nhai)",
          "nameZh": "隋唐洛阳定鼎门",
          "lat": 34.614,
          "lng": 112.454,
          "historicalNoteVi": "Cổng nam chính của Đông Đô Lạc Dương năm 605, mở ra trục Thiên Nhai rộng 121 mét đi qua hàng trăm lý phường."
        },
        {
          "nameVi": "Thiên Tân Kiều bắc qua sông Lạc",
          "nameZh": "天津桥",
          "lat": 34.652,
          "lng": 112.454,
          "historicalNoteVi": "Cầu đá – cầu phao nổi tiếng nối hai bờ nam – bắc thành Lạc Dương, kết nối trực tiếp với mạng lưới Đại Vận Hà."
        },
        {
          "nameVi": "Ứng Thiên Môn & Minh Đường – Thiên Đường (Cung thành Lạc Dương)",
          "nameZh": "应天门与明堂",
          "lat": 34.677,
          "lng": 112.454,
          "historicalNoteVi": "Cửa cung uy nghiêm có hai khuyết lâu hình chữ U và quần thể Minh Đường thời Võ Tắc Thiên, đặt lệch về góc tây bắc để tránh lũ sông Lạc."
        },
        {
          "nameVi": "Nam Huân Môn – Ngoại Thành Biện Kinh (Khai Phong Bắc Tống)",
          "nameZh": "北宋汴京南薰门",
          "lat": 34.773,
          "lng": 114.348,
          "historicalNoteVi": "Cổng nam của vòng Ngoại Thành chu vi 29 km thời Bắc Tống, mở đầu cho đại lộ Ngự Nhai rộng 200 bộ."
        },
        {
          "nameVi": "Châu Kiều & Kênh Biện Hà (Huyết mạch giao thông thủy)",
          "nameZh": "州桥与汴河",
          "lat": 34.793,
          "lng": 114.348,
          "historicalNoteVi": "Nơi đại lộ Ngự Nhai cắt ngang dòng Biện Hà, khai quật khảo cổ năm 2022 phát lộ phù điêu đá khắc Hải Mã – Thụy Thú lớn nhất thời Bắc Tống."
        },
        {
          "nameVi": "Đại Tương Quốc Tự (Trung tâm thương mại – văn hóa mở)",
          "nameZh": "大相国寺",
          "lat": 34.795,
          "lng": 114.351,
          "historicalNoteVi": "Khu hội chợ định kỳ mở cửa năm lần mỗi tháng ngay giữa nội đô, biểu trưng cho sự tan rã hoàn toàn của chế độ phường thị khép kín."
        },
        {
          "nameVi": "Tuyên Đức Môn & Hoàng Cung Bắc Tống (Khu Long Đình)",
          "nameZh": "宣德门与宋宫遗址",
          "lat": 34.808,
          "lng": 114.348,
          "historicalNoteVi": "Lõi Cung thành nằm trong ba vòng thành lồng nhau ở Khai Phong, hiện chìm sâu 8 đến 10 mét dưới lớp phù sa sông Hoàng Hà."
        }
      ],
      "cartographicSources": [
        "Mạnh Nguyên Lão, Đông Kinh Mộng Hoa Lục (1147)",
        "Viện Khảo cổ Văn vật Hà Nam, Báo cáo Khai quật Định Đỉnh Môn Lạc Dương & Di chỉ Châu Kiều – Biện Hà Khai Phong (2022)"
      ],
      "historicalShiftVi": "Hành trình dịch chuyển trục kinh đô từ Lạc Dương thời Tùy – Đường sang Biện Kinh (Khai Phong) thời Bắc Tống phản ánh bước ngoặt lịch sử của đô thị học Đông Á. Nếu Lạc Dương còn duy trì chế độ lý phường khép kín nhưng đã đưa sông Lạc và mạng kênh vận hà xuyên qua lòng thành, thì Biện Kinh phá bỏ hoàn toàn tường ngăn phường và lệnh giới nghiêm ban đêm để hình thành chế độ nhai hạng (phố buôn bán mở suốt 24 giờ, quán xá và ngõa xá giải trí dọc bốn con sông lớn). Mô hình đô thị thương mại mở gắn liền bến thủy này có mối liên hệ gần gũi với cấu trúc Kẻ Chợ – Thăng Long thời Lý – Trần ở Việt Nam.",
      "historicalShiftEn": "The shift from Sui-Tang Luoyang to Northern Song Bianjing (Kaifeng) marks a decisive transformation in East Asian urbanism. While Luoyang retained walled residential wards yet threaded the Luo River and canal logistics directly through the city, Bianjing abolished ward walls and nighttime curfews altogether, creating open commercial avenues, night markets, and canal docks across three nested enclosures. This open riverine market-city model closely parallels the guild-street urban fabric of medieval Thang Long in Vietnam.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-63-luoyang-kaifeng-axis",
          "category": "dynasty-atlas",
          "titleEn": "Sui-Tang Eastern Capital Luoyang and Northern Song Capital Bianjing Kaifeng"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              112.454,
              34.614
            ],
            [
              112.454,
              34.652
            ],
            [
              112.454,
              34.677
            ],
            [
              114.348,
              34.773
            ],
            [
              114.348,
              34.793
            ],
            [
              114.351,
              34.795
            ],
            [
              114.348,
              34.808
            ]
          ]
        }
      }
    },
    {
      "id": "map-64-beijing-central-axis",
      "packageId": "Goi-152",
      "category": "dynasty-atlas",
      "dynastyOrEra": "Nguyên – Minh – Thanh (Yuan, Ming & Qing Dynasties)",
      "titleVi": "Trục Trung Tâm Bắc Kinh 7,8 km (Vĩnh Định Môn – Chung Cổ Lâu)",
      "titleEn": "Beijing Central Axis 7.8 Kilometer Ceremonial Spine from Yongdingmen to Bell and Drum Towers",
      "titleZh": "北京中轴线七点八公里图",
      "yearRange": "1267 – 1911",
      "boundingBoxLatLng": [
        39.822,
        116.346,
        39.991,
        116.457
      ],
      "waypoints": [
        {
          "nameVi": "Vĩnh Định Môn (Điểm khởi đầu phía Nam trục 7,8 km)",
          "nameZh": "永定门",
          "lat": 39.872,
          "lng": 116.399,
          "historicalNoteVi": "Cổng nam chính của Ngoại Thành Bắc Kinh dựng năm 1553 thời Minh Gia Tĩnh, mở đầu tuyến nghi lễ dài 7,8 km hướng thẳng lên phía Bắc."
        },
        {
          "nameVi": "Thiên Đàn & Tiên Nông Đàn (Cặp đàn tế đối xứng Đông – Tây)",
          "nameZh": "天坛与先农坛",
          "lat": 39.882,
          "lng": 116.407,
          "historicalNoteVi": "Cấu trúc tế lễ đối xứng hai bên đường trục phía nam, thể hiện triết lý Thiên Viên Địa Phương và nông bản của vương triều Minh – Thanh."
        },
        {
          "nameVi": "Chính Dương Môn – Tiền Môn (Cửa Nam Nội Thành)",
          "nameZh": "正阳门",
          "lat": 39.899,
          "lng": 116.398,
          "historicalNoteVi": "Gồm Thành lâu và Tiễn lâu cao hơn 40 mét, là ranh giới giữa khu thương mại sầm uất Ngoại Thành và khu hành chính Nội Thành."
        },
        {
          "nameVi": "Thiên An Môn & Thái Miếu – Xã Tắc Đàn (Tả Tổ Hữu Xã)",
          "nameZh": "天安门与太庙社稷坛",
          "lat": 39.908,
          "lng": 116.397,
          "historicalNoteVi": "Cửa chính của Hoàng thành, hai bên bố trí nghiêm ngặt Thái Miếu ở phía đông và Xã Tắc Đàn ở phía tây đúng quy chuẩn Chu Lễ Khảo Công Ký."
        },
        {
          "nameVi": "Tử Cấm Thành – Thái Hòa Điện (Tâm điểm trục nghi lễ)",
          "nameZh": "紫禁城太和殿",
          "lat": 39.917,
          "lng": 116.397,
          "historicalNoteVi": "Quần thể cung điện gỗ lớn nhất thế giới hoàn thành năm 1420 thời Minh Thành Tổ với 72 ha diện tích, chia tiền triều và hậu tẩm đối xứng tuyệt đối."
        },
        {
          "nameVi": "Cảnh Sơn – Vạn Xuân Đình (Trấn sơn nhân tạo phía Bắc)",
          "nameZh": "景山万春亭",
          "lat": 39.925,
          "lng": 116.397,
          "historicalNoteVi": "Ngọn núi đất cao 45,7 mét đắp từ đất đào hào Tử Cấm Thành, đóng vai trò điểm tựa huyền vũ và đài quan sát toàn bộ trục trung tâm."
        },
        {
          "nameVi": "Vạn Ninh Kiều & Hồ Thập Sát Hải (Cầu đá Đại Vận Hà 1285)",
          "nameZh": "万宁桥",
          "lat": 39.935,
          "lng": 116.396,
          "historicalNoteVi": "Cây cầu đá cổ nhất còn sử dụng trên trục trung tâm từ thời Nguyên Đại Đô, đánh dấu giao điểm giữa tuyến nghi lễ hoàng gia và tuyến vận lương."
        },
        {
          "nameVi": "Cổ Lâu & Chung Lâu (Điểm kết thúc phía Bắc trục 7,8 km)",
          "nameZh": "钟鼓楼",
          "lat": 39.941,
          "lng": 116.396,
          "historicalNoteVi": "Trung tâm báo giờ cho toàn kinh thành suốt thời Nguyên, Minh, Thanh, kết thúc nhịp điệu kiến trúc đối xứng kéo dài từ Vĩnh Định Môn."
        }
      ],
      "cartographicSources": [
        "Lương Tư Thành, Trung Quốc Kiến Trúc Sử & Tác phẩm Quy hoạch Trục Trung Tâm Bắc Kinh (1951)",
        "UNESCO World Heritage Centre, Beijing Central Axis: A Building Ensemble Exhibiting the Ideal Order of the Chinese Capital (2024)"
      ],
      "historicalShiftVi": "Được định hình từ quy hoạch Nguyên Đại Đô năm 1267 bởi Lưu Bỉnh Trung và hoàn thiện suốt thời Minh – Thanh, Trục Trung Tâm Bắc Kinh dài 7,8 km (được UNESCO ghi danh năm 2024) là đỉnh cao thực hành nguyên lý Tả Tổ Hữu Xã, Tiền Triều Hậu Thị trong Chu Lễ Khảo Công Ký. Các công trình trọng yếu từ Vĩnh Định Môn, Thiên Đàn, Chính Dương Môn, Thiên An Môn, Tử Cấm Thành, Cảnh Sơn tới Chung Cổ Lâu sắp xếp theo nhịp điệu đóng – mở và cao – thấp có chủ đích. Khi đối sánh với Kinh thành Huế hay Hoàng thành Thăng Long, trục Bắc Kinh cho thấy mức độ đối xứng hình học tuyệt đối trên quy mô siêu đô thị.",
      "historicalShiftEn": "Initiated during the 1267 planning of Yuan Dadu by Liu Bingzhong and perfected under the Ming and Qing, the 7.8-kilometer Beijing Central Axis—inscribed by UNESCO in 2024—realizes the Kaogongji ideal of Ancestral Temple on the left, Altar of Land and Grain on the right, outer court in front, and markets behind. Linking Yongdingmen, Temple of Heaven, Forbidden City, Jingshan Hill, and the Bell and Drum Towers, it achieves strict geometric symmetry on a metropolitan scale that contrasts with the river-adapted axes of Thang Long and Hue.",
      "geoJsonLineFeature": {
        "type": "Feature",
        "properties": {
          "id": "map-64-beijing-central-axis",
          "category": "dynasty-atlas",
          "titleEn": "Beijing Central Axis 7.8 Kilometer Ceremonial Spine from Yongdingmen to Bell and Drum Towers"
        },
        "geometry": {
          "type": "LineString",
          "coordinates": [
            [
              116.399,
              39.872
            ],
            [
              116.407,
              39.882
            ],
            [
              116.398,
              39.899
            ],
            [
              116.397,
              39.908
            ],
            [
              116.397,
              39.917
            ],
            [
              116.397,
              39.925
            ],
            [
              116.396,
              39.935
            ],
            [
              116.396,
              39.941
            ]
          ]
        }
      }
    }
  ]
};

  if (typeof window !== "undefined") {
    window.CCE_V13_CARTOGRAPHY_64 = data;
    window.CCE_V13_PACKS = window.CCE_V13_PACKS || {};
    window.CCE_V13_PACKS["v13-cartography-pack"] = data;
  }
})();
