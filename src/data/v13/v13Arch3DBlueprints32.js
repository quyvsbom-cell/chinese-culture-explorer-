(function () {
  "use strict";

  var data = {
  "packId": "v13-arch3d-pack",
  "version": "13.2",
  "shift": "D6-C1",
  "packages": "121-128",
  "engineCompatibility": "CCE_3D_ARCH + CCE_3D_PBR (Three.js r128 Non-Toy Parametric Engine)",
  "totalBlueprints": 32,
  "totalStructuralLayers": 248,
  "roofStyleDistribution": {
    "wudian": 5,
    "cuanjian": 7,
    "xieshan": 16,
    "gable": 4
  },
  "tileKindDistribution": {
    "tile": 16,
    "cobaltTile": 2,
    "slateTile": 14
  },
  "blueprints": [
    {
      "id": "arch3d-01-taihedian",
      "packageId": "Goi-121",
      "groupVi": "Trung tâm Tử Cấm Thành",
      "groupEn": "Forbidden City Central Axis",
      "nameZh": "太和殿",
      "traditionalZh": "太和殿",
      "pinyin": "Tàihédiàn",
      "hanViet": "Thái Hòa Điện",
      "nameVi": "Thái Hòa Điện",
      "nameEn": "Hall of Supreme Harmony",
      "dynasty": "Minh – Thanh",
      "provinceId": "beijing",
      "dimensionsRealMeters": {
        "l": 63.96,
        "w": 37.2,
        "h": 26.92
      },
      "stageRadius": 38,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "marble",
        "roughness": 0.84,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": true
      },
      "palaceHallSpec": {
        "w": 22.0,
        "d": 12.8,
        "baseH": 3.6,
        "bodyH": 5.4,
        "roofH": 4.2,
        "baysX": 11,
        "baysZ": 5,
        "doubleEave": true,
        "roofStyle": "wudian",
        "tileKind": "tile",
        "juzheCurve": 1.48,
        "feiyanLift": 0.24,
        "plaqueText": "太和殿"
      },
      "dougongSpec": {
        "tiers": 7,
        "spacingMeters": 0.95,
        "bracketStyle": "qicai-chonggong",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.82,
        "clearcoat": 0,
        "postCount": 64,
        "motifVi": "Vọng trụ chạm đầu rồng mây kết hợp 1.142 đầu rồng thoát nước Ly Thủ bao quanh ba tầng Tu Di Tọa",
        "motifEn": "Cloud-dragon carved newel posts paired with 1,142 Chi-shou dragon drainage spouts ringing the three-tier Sumeru terrace"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-foundation-soil",
          "nameVi": "Nền móng đất nện Tam Hợp Thổ 15 lớp",
          "nameEn": "15-Layer Rammed Composite Earth Foundation",
          "explodeOffset": [
            0,
            -4.2,
            0
          ],
          "mechanicsNoteVi": "Lớp móng dày hơn 3 mét đầm xen kẽ vôi tôi, cát sông và đất sét dẻo giúp phân tán tải trọng gần 4.000 tấn của khung gỗ và mái ngói xuống nền địa chất Bắc Kinh, triệt tiêu lún lệch cục bộ.",
          "mechanicsNoteEn": "Over 3 meters of compacted lime, river sand, and clay layers distribute roughly 4,000 tons of timber and tile dead load across the Beijing subsoil while preventing differential settlement."
        },
        {
          "partId": "layer-02-sumeru-terrace",
          "nameVi": "Đài đá Hán Bạch Ngọc ba tầng hình chữ Công",
          "nameEn": "Three-Tier Hanbaiyu Marble Sumeru Terrace",
          "explodeOffset": [
            0,
            -2.5,
            0
          ],
          "mechanicsNoteVi": "Đài cao 8,13 mét chia ba cấp giật lùi theo mặt bằng chữ Công, khóa khối bằng chốt sắt hình đuôi én và vữa nếp, tạo bệ chống ẩm tuyệt đối cho chân cột gỗ nam mộc phía trên.",
          "mechanicsNoteEn": "Rising 8.13 meters in three stepped I-shaped tiers, the marble blocks lock via iron dovetail clamps and sticky-rice mortar to isolate the upper nanmu timber columns from ground moisture."
        },
        {
          "partId": "layer-03-balustrade-spouts",
          "nameVi": "Lan can vọng trụ và hệ thống thoát nước Ly Thủ",
          "nameEn": "Marble Balustrades and Chi-shou Dragon Drainage Spouts",
          "explodeOffset": [
            0,
            -1.2,
            1.6
          ],
          "mechanicsNoteVi": "Mặt sân đài đánh dốc 2 phần trăm ra rìa, dẫn nước mưa qua rãnh đá ngầm phun ra 1.142 miệng rồng Ly Thủ, giảm áp lực thủy tĩnh lên tường chắn đá trong mùa mưa bão.",
          "mechanicsNoteEn": "A 2 percent terrace slope channels rainwater into stone runnels exiting through 1,142 dragon spouts, relieving hydrostatic pressure on the retaining masonry during heavy storms."
        },
        {
          "partId": "layer-04-column-grid",
          "nameVi": "Hệ lưới 72 cột gỗ Nam Mộc và đá tảng chân cột",
          "nameEn": "72-Column Nanmu Timber Grid and Drum Stone Bases",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "72 cột bố trí theo 11 gian mặt tiền và 5 gian chiều sâu đặt tự do trên đá tảng Cổ Kính mà không chôn sâu, áp dụng nguyên lý khớp trượt Mu-jiegou để tiêu tán năng lượng địa chấn.",
          "mechanicsNoteEn": "Seventy-two columns across 11 frontal bays and 5 depth bays rest freely on carved stone drum plinths without buried anchors, using Mu-jiegou sliding friction to dissipate seismic energy."
        },
        {
          "partId": "layer-05-dougong-brackets",
          "nameVi": "Hệ Đấu Củng bảy cấp Trùng Củng dưới hai tầng mái",
          "nameEn": "Seven-Step Chonggong Dougong Bracket Complex",
          "explodeOffset": [
            0,
            2.2,
            0
          ],
          "mechanicsNoteVi": "Cụm Đấu Củng tầng trên dùng kiểu 9 cấp và tầng dưới 7 cấp ghép hoàn toàn bằng mộng gỗ không đinh sắt, hoạt động như lò xo giảm chấn truyền tải ngang từ vươn mái 4 mét về đầu cột.",
          "mechanicsNoteEn": "Interlocking wooden bracket clusters without iron nails act as flexural dampers, transferring the bending moment of the 4-meter eaves overhang smoothly into the column capitals."
        },
        {
          "partId": "layer-06-beam-truss",
          "nameVi": "Khung xà Đài Lương và hệ giằng Hoàng Khang",
          "nameEn": "Tailiang Post-and-Beam Truss and Tie-Beam Frame",
          "explodeOffset": [
            0,
            4.1,
            0
          ],
          "mechanicsNoteVi": "Hệ vì kèo Đài Lương xếp tầng từ xà cái xuống xà nóc thu hẹp dần chiều dài, kết hợp kỹ thuật mộng Mu-jiegou ngàm kín giữ ổn định khung gian rộng 63,96 mét trước tải gió lớn.",
          "mechanicsNoteEn": "Stepped Tailiang transverse beams decrease in span toward the ridge, locked with precision Mu-jiegou mortise-and-tenon joinery to stabilize the 63.96-meter hall under high wind loads."
        },
        {
          "partId": "layer-07-wudian-roof-frame",
          "nameVi": "Hệ mái Trùng Thiềm Vu Điện và đường cong Cử Chiết",
          "nameEn": "Double-Eave Wudian Roof Framing and Juzhe Curvature",
          "explodeOffset": [
            0,
            6.2,
            0
          ],
          "mechanicsNoteVi": "Độ võng mái theo quy phạm Cử Chiết hệ số 1,48 kết hợp góc mái Phi Diêm vểnh 0,24 giúp tăng tốc độ thoát nước mưa ở đỉnh mái và hắt dòng chảy ra xa chân tường gỗ.",
          "mechanicsNoteEn": "A Juzhe roof curvature factor of 1.48 paired with a 0.24 Feiyan corner lift accelerates rainwater runoff near the ridge and projects drip lines clear of the timber wall plane."
        },
        {
          "partId": "layer-08-glazed-tiles-beasts",
          "nameVi": "Ngói lưu ly hoàng gia, Chính Vẫn và 10 thần thú nóc",
          "nameEn": "Imperial Yellow Glazed Tiles, Chiwen, and 10 Ridge Beasts",
          "explodeOffset": [
            0,
            8.4,
            0
          ],
          "mechanicsNoteVi": "Lớp ngói ống và ngói máng lưu ly vàng đặt trên vữa đất nung tạo lớp nặng ghì chặt hệ khung mộng gỗ; 10 tượng thần thú kèm Hành Thập và Chính Vẫn khóa chặt các đầu đinh nóc chống thấm.",
          "mechanicsNoteEn": "Heavy yellow glazed barrel and pan tiles bedded in lime-earth mortar pre-compress the timber joints, while the 10 ridge beasts including Hangshi and Chiwen finials seal ridge iron pins."
        }
      ]
    },
    {
      "id": "arch3d-02-zhonghedian",
      "packageId": "Goi-121",
      "groupVi": "Trung tâm Tử Cấm Thành",
      "groupEn": "Forbidden City Central Axis",
      "nameZh": "中和殿",
      "traditionalZh": "中和殿",
      "pinyin": "Zhōnghédiàn",
      "hanViet": "Trung Hòa Điện",
      "nameVi": "Trung Hòa Điện",
      "nameEn": "Hall of Central Harmony",
      "dynasty": "Minh – Thanh",
      "provinceId": "beijing",
      "dimensionsRealMeters": {
        "l": 24.0,
        "w": 24.0,
        "h": 19.0
      },
      "stageRadius": 24,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "marble",
        "roughness": 0.85,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": true
      },
      "palaceHallSpec": {
        "w": 11.4,
        "d": 11.4,
        "baseH": 2.8,
        "bodyH": 4.5,
        "roofH": 4.6,
        "baysX": 3,
        "baysZ": 3,
        "doubleEave": false,
        "roofStyle": "cuanjian",
        "tileKind": "tile",
        "juzheCurve": 1.5,
        "feiyanLift": 0.28,
        "plaqueText": "中和殿"
      },
      "dougongSpec": {
        "tiers": 5,
        "spacingMeters": 0.88,
        "bracketStyle": "wucai-danqiao",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.83,
        "clearcoat": 0,
        "postCount": 36,
        "motifVi": "Lan can đá Hán Bạch Ngọc đồng trục chữ Công nối liền từ Thái Hòa Điện sang Bảo Hòa Điện",
        "motifEn": "Hanbaiyu marble balustrades continuous along the central I-shaped terrace linking the Outer Court halls"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-terrace-core",
          "nameVi": "Lõi nền đài đá phần eo chữ Công",
          "nameEn": "Central Waist Masonry Terrace Core",
          "explodeOffset": [
            0,
            -3.4,
            0
          ],
          "mechanicsNoteVi": "Đặt tại đoạn thắt eo hẹp nhất của bệ chữ Công cao 8,13 mét, lõi gạch vồ kẹp tường đá Hán Bạch Ngọc đảm bảo độ cứng ngang cho điện hình vuông 24x24 mét.",
          "mechanicsNoteEn": "Positioned on the narrow waist of the 8.13-meter I-shaped terrace, the brick core encased in Hanbaiyu marble delivers lateral stiffness beneath the 24-by-24-meter square pavilion."
        },
        {
          "partId": "layer-02-marble-balustrade",
          "nameVi": "Hệ lan can đá và bậc thềm bốn mặt",
          "nameEn": "Four-Sided Stone Balustrades and Axial Stairways",
          "explodeOffset": [
            0,
            -1.8,
            1.4
          ],
          "mechanicsNoteVi": "Các phiến vách hoa bản và vọng trụ liên kết bằng mộng đá âm dương dọc theo chu vi vuông, ngăn trượt ngang và hướng nước mưa thoát qua miệng rồng Ly Thủ.",
          "mechanicsNoteEn": "Carved marble spandrel panels and newel posts join via stone tongue-and-groove mortises around the square perimeter, resisting outward thrust while directing runoff to dragon spouts."
        },
        {
          "partId": "layer-03-square-column-ring",
          "nameVi": "Hai vòng cột đồng tâm 3x3 gian và hành lang bao quanh",
          "nameEn": "Concentric 3x3 Bay Column Rings and Perimeter Veranda",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "4 cột kim trụ nội bộ kết hợp 16 cột hiên ngoại vi tạo lưới đối xứng tứ hướng, truyền đều tải trọng chóp mái nhọn xuống 20 đá tảng kê phẳng không neo cứng.",
          "mechanicsNoteEn": "Four inner gold columns and sixteen outer eave columns form a four-way symmetrical grid, channeling the pyramidal roof load evenly onto 20 unanchored stone plinths."
        },
        {
          "partId": "layer-04-partition-doors",
          "nameVi": "Hệ cửa bức bàn cách phiến và vách gỗ bốn mặt",
          "nameEn": "Four-Sided Lattice Partition Doors and Timber Screens",
          "explodeOffset": [
            0,
            1.1,
            1.5
          ],
          "mechanicsNoteVi": "Cửa bức bàn lắp rời trong khung ngưỡng cho phép thông gió tự nhiên và mở rộng không gian nghi lễ mà không tham gia chịu lực thẳng đứng của mái.",
          "mechanicsNoteEn": "Demountable lattice timber doors fitted within sill frames enable natural ventilation and ceremonial sightlines while remaining structurally non-load-bearing."
        },
        {
          "partId": "layer-05-dougong-five-step",
          "nameVi": "Đấu Củng năm cấp Đơn Kiều Đơn Ngang",
          "nameEn": "Five-Step Single-Cantilever Dougong Ring",
          "explodeOffset": [
            0,
            2.5,
            0
          ],
          "mechanicsNoteVi": "Cụm Đấu Củng năm cấp bố trí đều bốn cạnh và tăng mật độ tại bốn góc 45 độ nhằm cân bằng mô-men uốn tập trung của bốn đường sống mái chéo.",
          "mechanicsNoteEn": "Five-step bracket sets spaced along all four eaves and reinforced at the 45-degree corners balance the concentrated bending moments from the four diagonal hip rafters."
        },
        {
          "partId": "layer-06-cuanjian-truss",
          "nameVi": "Hệ xà chéo Bát Giác và cột Lôi Công Trụ treo đỉnh",
          "nameEn": "Diagonal Hip Beams and Suspended Leigong King Post",
          "explodeOffset": [
            0,
            4.4,
            0
          ],
          "mechanicsNoteVi": "Bốn thanh đại lương giao chéo đỡ hệ giằng hình bát giác và cột ngắn Lôi Công Trụ ở chính tâm, hội tụ toàn bộ rui mái theo kết cấu mộng Mu-jiegou mà không cần cột chống giữa sàn.",
          "mechanicsNoteEn": "Four intersecting tie beams carry an octagonal ring and a central suspended Leigong king post, converging all rafters via Mu-jiegou joinery while leaving the central floor column-free."
        },
        {
          "partId": "layer-07-pyramidal-roof-curve",
          "nameVi": "Mái Tản Tiêm một tầng độ võng Cử Chiết 1,50",
          "nameEn": "Single-Eave Cuanjian Pyramidal Roof with 1.50 Juzhe Curve",
          "explodeOffset": [
            0,
            6.3,
            0
          ],
          "mechanicsNoteVi": "Bốn mặt mái hội tụ với đường cong Cử Chiết 1,50 và góc Phi Diêm vểnh 0,28, giảm diện tích đón gió ngang và tạo quỹ đạo trượt tuyết mượt mà mùa đông Bắc Kinh.",
          "mechanicsNoteEn": "Four concave slopes with a 1.50 Juzhe curve and 0.28 Feiyan corner lift reduce lateral wind drag and ensure smooth winter snow shedding across all four faces."
        },
        {
          "partId": "layer-08-gilded-finial",
          "nameVi": "Ngói lưu ly vàng, 7 thần thú góc và Bảo Đỉnh mạ vàng",
          "nameEn": "Yellow Glazed Tiles, 7 Corner Beasts, and Gilded Finial",
          "explodeOffset": [
            0,
            8.2,
            0
          ],
          "mechanicsNoteVi": "Quả Bảo Đỉnh đồng mạ vàng đặt tại đỉnh cột Lôi Công Trụ đóng vai trò mũ chống thấm trung tâm và khối đối trọng khóa chặt bốn sống mái chéo tại giao điểm cao nhất.",
          "mechanicsNoteEn": "The gilded bronze Bao-ding finial capping the Leigong post acts as both a central waterproofing cap and a deadweight keystone locking the four hip ridges at the apex."
        }
      ]
    },
    {
      "id": "arch3d-03-baohedian",
      "packageId": "Goi-121",
      "groupVi": "Trung tâm Tử Cấm Thành",
      "groupEn": "Forbidden City Central Axis",
      "nameZh": "保和殿",
      "traditionalZh": "保和殿",
      "pinyin": "Bǎohédiàn",
      "hanViet": "Bảo Hòa Điện",
      "nameVi": "Bảo Hòa Điện",
      "nameEn": "Hall of Preserving Harmony",
      "dynasty": "Minh – Thanh",
      "provinceId": "beijing",
      "dimensionsRealMeters": {
        "l": 49.0,
        "w": 25.0,
        "h": 21.5
      },
      "stageRadius": 34,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "marble",
        "roughness": 0.84,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": true
      },
      "palaceHallSpec": {
        "w": 18.6,
        "d": 10.6,
        "baseH": 3.2,
        "bodyH": 4.9,
        "roofH": 4.1,
        "baysX": 9,
        "baysZ": 5,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "tile",
        "juzheCurve": 1.47,
        "feiyanLift": 0.25,
        "plaqueText": "保和殿"
      },
      "dougongSpec": {
        "tiers": 7,
        "spacingMeters": 0.92,
        "bracketStyle": "qicai-chonggong",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.83,
        "clearcoat": 0,
        "postCount": 56,
        "motifVi": "Lan can Hán Bạch Ngọc ba tầng bao quanh đại điện và dẫn xuống tấm đá nguyên khối Vân Long Thạch Điêu phía bắc",
        "motifEn": "Three-tier Hanbaiyu marble balustrades framing the hall and flanking the northern Cloud-Dragon Monolithic Stone Ramp"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-north-terrace",
          "nameVi": "Đài đá ba tầng phía bắc cụm Tam Đại Điện",
          "nameEn": "Northern Three-Tier Marble Terrace of the Outer Court",
          "explodeOffset": [
            0,
            -3.8,
            0
          ],
          "mechanicsNoteVi": "Bệ đá Hán Bạch Ngọc cao 8,13 mét kết thúc trục Ngoại Triều, sử dụng tường chắn giật cấp ba tầng để chia nhỏ áp lực đất đẩy ngang từ nền đắp trung tâm.",
          "mechanicsNoteEn": "The 8.13-meter stepped Hanbaiyu terrace terminates the Outer Court axis, dividing lateral earth pressure from the compacted central fill across three terraced retaining walls."
        },
        {
          "partId": "layer-02-yunlong-stone-slab",
          "nameVi": "Tấm đá nguyên khối Vân Long Thạch Điêu phía sau",
          "nameEn": "Northern Cloud-Dragon Monolithic Carved Stone Slab",
          "explodeOffset": [
            0,
            -2.1,
            -2.8
          ],
          "mechanicsNoteVi": "Phiến đá cẩm thạch Phòng Sơn dài 16,57 mét, rộng 3,07 mét, dày 1,70 mét nặng khoảng 200 tấn đặt nghiêng trên gối gạch đá dày, chịu nén hoàn toàn theo phương dốc mà không gãy uốn.",
          "mechanicsNoteEn": "Quarried from Fangshan, this 16.57-by-3.07-by-1.70-meter marble monolith weighing roughly 200 tons rests continuously on a stepped masonry bed to remain in pure compression along the ramp."
        },
        {
          "partId": "layer-03-balustrade-drainage",
          "nameVi": "Hệ lan can chạm mây rồng và đầu rồng thoát nước",
          "nameEn": "Carved Balustrade Panels and Dragon Spout Drainage",
          "explodeOffset": [
            0,
            -1.0,
            1.5
          ],
          "mechanicsNoteVi": "Các bản đá lan can liên kết chốt đồng và mộng âm dương giữ ổn định mép đài, dẫn toàn bộ nước mưa từ mái Trùng Thiềm Hiết Sơn thoát nhanh qua hệ rãnh đá.",
          "mechanicsNoteEn": "Bronze-pinned marble balustrade panels secure the terrace perimeter and route heavy runoff from the double-eave roof rapidly through recessed perimeter stone channels."
        },
        {
          "partId": "layer-04-reduced-column-grid",
          "nameVi": "Hệ cột Giảm Trụ Tạo 9 gian bỏ 6 cột nội bộ",
          "nameEn": "9-Bay Column-Reduction (Jianzhu-zao) Timber Grid",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Bảo Hòa Điện áp dụng kỹ thuật Giảm Trụ Tạo lược bỏ 6 cột trước ngai vàng để mở rộng không gian tổ chức Điện Thí và quốc yến, truyền tải sang hai hàng cột biên bằng xà cái tiết diện lớn.",
          "mechanicsNoteEn": "Using the Jianzhu-zao column-reduction method, six interior columns in front of the throne are omitted for imperial examinations and banquets, shifting loads to outer columns via oversized tie beams."
        },
        {
          "partId": "layer-05-dougong-brackets",
          "nameVi": "Đấu Củng bảy cấp tầng trên và năm cấp tầng dưới",
          "nameEn": "Seven-Step Upper and Five-Step Lower Dougong Sets",
          "explodeOffset": [
            0,
            2.3,
            0
          ],
          "mechanicsNoteVi": "Hai tầng Đấu Củng mộng gỗ Mu-jiegou tạo hệ công-xôn nhiều bậc, gánh trọng lượng đầu hồi mở rộng của mái Hiết Sơn và hấp thụ dao động ngang khi có gió mạnh.",
          "mechanicsNoteEn": "Dual tiers of Mu-jiegou timber bracket sets create a stepped cantilever carrying the deep Xieshan eaves and absorbing lateral oscillation during strong winds."
        },
        {
          "partId": "layer-06-tailiang-truss",
          "nameVi": "Hệ vì kèo Đài Lương vượt nhịp lớn và dầm Đinh Phụ",
          "nameEn": "Long-Span Tailiang Beam Truss and Dingfu Transverse Beams",
          "explodeOffset": [
            0,
            4.2,
            0
          ],
          "mechanicsNoteVi": "Dầm Đinh Phụ khóa chặt khung cột biên với khung gian chính, bù trừ độ cứng bị giảm do lược bỏ 6 cột giữa và giữ ổn định hình học cho 9 gian mặt tiền.",
          "mechanicsNoteEn": "Dingfu tie beams anchor the perimeter veranda columns to the main nave frames, compensating for the omitted central columns and preserving geometric rigidity across all 9 bays."
        },
        {
          "partId": "layer-07-xieshan-roof",
          "nameVi": "Mái Trùng Thiềm Hiết Sơn hai hồi tam giác Sơn Hoa",
          "nameEn": "Double-Eave Xieshan Hip-and-Gable Roof Framing",
          "explodeOffset": [
            0,
            6.2,
            0
          ],
          "mechanicsNoteVi": "Kết cấu mái Hiết Sơn cắt hai đầu mái trên thành mặt hồi đứng ốp ván Sơn Hoa, giúp thông gió tầng áp mái gỗ và giảm trọng lượng tại hai đầu hồi so với mái Vu Điện.",
          "mechanicsNoteEn": "The Xieshan roof cuts the upper slopes into vertical gable ends clad with carved Shan-hua boards, ventilating the attic timber truss and trimming gable deadweight compared with a Wudian roof."
        },
        {
          "partId": "layer-08-tiles-nine-beasts",
          "nameVi": "Ngói lưu ly vàng và bộ 9 thần thú nóc",
          "nameEn": "Yellow Glazed Tile Covering and 9 Ridge Beasts",
          "explodeOffset": [
            0,
            8.1,
            0
          ],
          "mechanicsNoteVi": "Đường cong Cử Chiết 1,47 và góc vểnh Phi Diêm 0,25 kết hợp 9 tượng thần thú và Chính Vẫn lưu ly vàng bảo vệ toàn bộ giao điểm sống mái khỏi nước mưa thấm vào mộng gỗ.",
          "mechanicsNoteEn": "A 1.47 Juzhe roof profile with 0.25 Feiyan eaves and nine glazed ridge beasts seals all hip and ridge timber junctions against rainwater infiltration."
        }
      ]
    },
    {
      "id": "arch3d-04-qianqinggong",
      "packageId": "Goi-121",
      "groupVi": "Trung tâm Tử Cấm Thành",
      "groupEn": "Forbidden City Central Axis",
      "nameZh": "乾清宫",
      "traditionalZh": "乾清宮",
      "pinyin": "Qiánqīnggōng",
      "hanViet": "Cung Càn Thanh",
      "nameVi": "Cung Càn Thanh",
      "nameEn": "Palace of Heavenly Purity",
      "dynasty": "Minh – Thanh",
      "provinceId": "beijing",
      "dimensionsRealMeters": {
        "l": 48.0,
        "w": 26.0,
        "h": 20.0
      },
      "stageRadius": 32,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "marble",
        "roughness": 0.85,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 18.2,
        "d": 10.4,
        "baseH": 2.1,
        "bodyH": 4.8,
        "roofH": 4.0,
        "baysX": 9,
        "baysZ": 5,
        "doubleEave": true,
        "roofStyle": "wudian",
        "tileKind": "tile",
        "juzheCurve": 1.48,
        "feiyanLift": 0.23,
        "plaqueText": "正大光明"
      },
      "dougongSpec": {
        "tiers": 7,
        "spacingMeters": 0.9,
        "bracketStyle": "qicai-danqiao-shuangang",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.82,
        "clearcoat": 0,
        "postCount": 48,
        "motifVi": "Lan can Hán Bạch Ngọc một tầng bao quanh Nguyệt Đài phía trước nơi đặt vạc đồng, rùa đồng, hạc đồng và nhật quỹ",
        "motifEn": "Single-tier Hanbaiyu marble balustrade enclosing the front Moon Terrace with bronze vats, cranes, and sundial"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-single-terrace",
          "nameVi": "Đài đá Hán Bạch Ngọc một tầng và Nguyệt Đài Nội Đình",
          "nameEn": "Single-Tier Hanbaiyu Marble Base and Inner Court Moon Terrace",
          "explodeOffset": [
            0,
            -3.2,
            0
          ],
          "mechanicsNoteVi": "Đài cao khoảng 2 mét mở rộng thành Nguyệt Đài lát gạch Kim Chuyên phía nam, tạo mặt bằng ổn định cho nghi lễ Nội Đình và hạ thấp tỷ lệ để phù hợp không gian cư trú.",
          "mechanicsNoteEn": "A 2-meter-high single marble terrace extends southward into a Jinzhuan-paved Moon Terrace, stabilizing the Inner Court residence at a lower ceremonial scale than the Outer Court."
        },
        {
          "partId": "layer-02-balustrade-danbi",
          "nameVi": "Lan can vọng trụ và cầu Đan Bệ dẫn lên chính điện",
          "nameEn": "Marble Balustrades and Axial Danbi Ramp",
          "explodeOffset": [
            0,
            -1.6,
            1.8
          ],
          "mechanicsNoteVi": "Ba lối bậc thang song song cùng tấm Đan Bệ chạm rồng ở chính giữa truyền tải trực tiếp xuống móng gạch đầm, đảm bảo độ phẳng lâu dài cho tuyến trục Nội Đình.",
          "mechanicsNoteEn": "Three parallel stairways flanking the central dragon-carved Danbi ramp transfer loads directly into the compacted brick footing along the Inner Court axis."
        },
        {
          "partId": "layer-03-column-warm-chambers",
          "nameVi": "Hệ cột 9 gian 5 bước và kết cấu Noãn Các hai đầu đông tây",
          "nameEn": "9-by-5 Bay Column Frame and East-West Heated Warm Chambers",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Hai đầu đông tây bố trí vách gỗ kép Noãn Các kết hợp ống dẫn khói Địa Kháng dưới sàn gạch, giữ nhiệt mùa đông mà không làm khô nứt cột chịu lực chính.",
          "mechanicsNoteEn": "Double-walled timber Warm Chambers at the east and west ends pair with underfloor Dikang hypocaust flues, retaining winter warmth without desiccating the primary load-bearing columns."
        },
        {
          "partId": "layer-04-plaque-throne-screen",
          "nameVi": "Khung ngai vàng và biển ngạch Chính Đại Quang Minh",
          "nameEn": "Throne Canopy Frame and Zhengda Guangming Plaque Assembly",
          "explodeOffset": [
            0,
            1.3,
            1.2
          ],
          "mechanicsNoteVi": "Biển ngạch Chính Đại Quang Minh treo nghiêng bằng móc sắt rèn neo trực tiếp vào xà ngang gian giữa, tạo khoang kín phía sau lưu giữ hộp mật chỉ lập thái tử thời Thanh.",
          "mechanicsNoteEn": "The Zhengda Guangming plaque hangs tilted from wrought-iron brackets anchored to the central bay tie beam, forming a concealed cavity behind it for the Qing secret succession box."
        },
        {
          "partId": "layer-05-dougong-upper-lower",
          "nameVi": "Hệ Đấu Củng bảy cấp Đơn Kiều Song Ngang",
          "nameEn": "Seven-Step Single-Cantilever Double-Ang Dougong Sets",
          "explodeOffset": [
            0,
            2.7,
            0
          ],
          "mechanicsNoteVi": "Tầng mái trên dùng Đấu Củng bảy cấp Đơn Kiều Song Ngang, tầng dưới dùng năm cấp, liên kết mộng gỗ Mu-jiegou giúp giảm lực cắt tại đỉnh cột và vươn mái hiên bảo vệ hành lang.",
          "mechanicsNoteEn": "Upper eaves employ seven-step brackets with one cantilever arm and two ang levers above five-step lower brackets, using Mu-jiegou joinery to cut column-top shear and shelter the veranda."
        },
        {
          "partId": "layer-06-beam-caihua",
          "nameVi": "Hệ xà Đài Lương sơn vẽ Hòa Tỷ Thái Họa",
          "nameEn": "Tailiang Timber Beam Truss with Hexi Polychrome Finish",
          "explodeOffset": [
            0,
            4.5,
            0
          ],
          "mechanicsNoteVi": "Các dầm ngang gỗ nam mộc ghép mộng đuôi én truyền tải mái đều về hai hàng kim trụ; lớp sơn lót địa trượng và vẽ Hòa Tỷ Thái Họa bịt kín thớ gỗ chống ẩm mốc và côn trùng.",
          "mechanicsNoteEn": "Nanmu tie beams joined with dovetail tenons transfer roof loads evenly to the inner column rows, while multi-layer mineral pigment and Hexi polychrome coatings seal the timber against moisture."
        },
        {
          "partId": "layer-07-wudian-double-eave",
          "nameVi": "Khung mái Trùng Thiềm Vu Điện đường cong Cử Chiết 1,48",
          "nameEn": "Double-Eave Wudian Roof Frame with 1.48 Juzhe Curve",
          "explodeOffset": [
            0,
            6.4,
            0
          ],
          "mechanicsNoteVi": "Mái Trùng Thiềm Vu Điện cấp bậc cao nhất Nội Đình có độ võng Cử Chiết 1,48 và góc vểnh Phi Diêm 0,23, đảm bảo thoát nước nhanh và lấy sáng gián tiếp vào sâu trong gian giữa.",
          "mechanicsNoteEn": "As the highest-ranking double-eave Wudian roof in the Inner Court, the 1.48 Juzhe curve and 0.23 Feiyan lift optimize rainwater shedding while admitting reflected daylight deep into the central hall."
        },
        {
          "partId": "layer-08-yellow-glazed-roof",
          "nameVi": "Ngói lưu ly vàng, Chính Vẫn và 9 thần thú nóc",
          "nameEn": "Imperial Yellow Glazed Tiles, Chiwen, and 9 Ridge Beasts",
          "explodeOffset": [
            0,
            8.2,
            0
          ],
          "mechanicsNoteVi": "Hệ ngói lưu ly vàng nung men chì bền nhiệt bảo vệ lớp ván mái gỗ; 9 tượng thần thú trên mỗi góc sống mái khóa chặt các viên ngói biên trước gió mùa tây bắc.",
          "mechanicsNoteEn": "High-fired yellow glazed tiles shield the timber roof sheathing, while nine ridge beasts on each corner hip anchor the perimeter tiles against winter northwest gusts."
        }
      ]
    },
    {
      "id": "arch3d-05-qiniandian",
      "packageId": "Goi-122",
      "groupVi": "Đàn Tế & Viên Lâm Đế Vương",
      "groupEn": "Imperial Altars & Royal Gardens",
      "nameZh": "祈年殿",
      "traditionalZh": "祈年殿",
      "pinyin": "Qíniándiàn",
      "hanViet": "Kỳ Niên Điện Thiên Đàn",
      "nameVi": "Kỳ Niên Điện Thiên Đàn",
      "nameEn": "Hall of Prayer for Good Harvests",
      "dynasty": "Minh – Thanh",
      "provinceId": "beijing",
      "dimensionsRealMeters": {
        "l": 32.72,
        "w": 32.72,
        "h": 38.0
      },
      "stageRadius": 36,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "marble",
        "roughness": 0.83,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": true
      },
      "palaceHallSpec": {
        "w": 15.6,
        "d": 15.6,
        "baseH": 3.4,
        "bodyH": 6.8,
        "roofH": 6.4,
        "baysX": 12,
        "baysZ": 12,
        "doubleEave": true,
        "roofStyle": "cuanjian",
        "tileKind": "cobaltTile",
        "juzheCurve": 1.51,
        "feiyanLift": 0.3,
        "plaqueText": "祈年殿"
      },
      "dougongSpec": {
        "tiers": 7,
        "spacingMeters": 0.86,
        "bracketStyle": "yuanxing-qicai-chonggong",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.81,
        "clearcoat": 0,
        "postCount": 72,
        "motifVi": "Ba vòng lan can tròn Hán Bạch Ngọc chạm long phụng vân trên Kỳ Cốc Đàn cao 6 mét",
        "motifEn": "Three concentric circular Hanbaiyu marble balustrades carved with dragon-phoenix clouds atop the 6-meter Qigu Altar"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-qigu-altar",
          "nameVi": "Kỳ Cốc Đàn ba tầng tròn bằng đá Hán Bạch Ngọc",
          "nameEn": "Three-Tier Circular Hanbaiyu Marble Qigu Altar",
          "explodeOffset": [
            0,
            -4.4,
            0
          ],
          "mechanicsNoteVi": "Đàn tròn ba cấp cao 6 mét, đường kính đáy 91 mét xây bằng đá Hán Bạch Ngọc cắt cung tròn đồng tâm, chịu nén vòng đều 360 độ và nâng toàn bộ điện gỗ lên cao khỏi mặt đất.",
          "mechanicsNoteEn": "Rising 6 meters with a 91-meter base diameter, three concentric tiers of arc-cut Hanbaiyu marble distribute hoop compression evenly across 360 degrees beneath the timber superstructure."
        },
        {
          "partId": "layer-02-circular-balustrade",
          "nameVi": "Ba vòng lan can tròn và hệ thoát nước Ly Thủ đồng tâm",
          "nameEn": "Concentric Circular Balustrades and Dragon Spout Ring",
          "explodeOffset": [
            0,
            -2.5,
            1.4
          ],
          "mechanicsNoteVi": "Mặt đàn đánh dốc ly tâm từ tâm điện ra ba vòng lan can tròn, đẩy nước mưa thoát qua các đầu rồng Ly Thủ bố trí theo quy luật bội số 9 của lễ chế tế Trời.",
          "mechanicsNoteEn": "Radial terrace grading channels rainwater outward across all three circular rings through dragon spouts arranged in ceremonial multiples of nine."
        },
        {
          "partId": "layer-03-outer-12-eave-columns",
          "nameVi": "Vòng ngoài 12 cột Thiềm Trụ tượng trưng 12 canh giờ",
          "nameEn": "Outer Ring of 12 Eave Columns",
          "explodeOffset": [
            0,
            -0.4,
            0
          ],
          "mechanicsNoteVi": "12 cột Thiềm Trụ vòng ngoài chịu trực tiếp tải trọng mái tầng một và tạo vách trụ chu vi tròn đường kính 32,72 mét, liên kết bằng dầm vòng cung mộng gỗ Mu-jiegou.",
          "mechanicsNoteEn": "Twelve outer eave columns support the lowest roof tier around the 32.72-meter circular perimeter, linked by curved ring beams with Mu-jiegou mortise joinery."
        },
        {
          "partId": "layer-04-middle-12-gold-columns",
          "nameVi": "Vòng giữa 12 cột Kim Trụ tượng trưng 12 tháng",
          "nameEn": "Middle Ring of 12 Gold Columns",
          "explodeOffset": [
            0,
            0.8,
            0
          ],
          "mechanicsNoteVi": "12 cột Kim Trụ cao hơn vòng ngoài gánh toàn bộ tầng mái thứ hai, liên kết hướng tâm với vòng cột ngoài bằng hệ dầm giằng Xuyên Sáp Phưởng tạo thành khung không gian hình trụ cứng.",
          "mechanicsNoteEn": "Twelve taller middle gold columns carry the second roof tier and tie radially to the outer columns via penetrating Chuancha beams to form a rigid cylindrical space frame."
        },
        {
          "partId": "layer-05-four-dragon-well-columns",
          "nameVi": "4 đại trụ Long Tỉnh Trụ cao 19,2 mét ở tâm điện",
          "nameEn": "4 Central Dragon-Well Columns (19.2m Tall)",
          "explodeOffset": [
            0,
            2.2,
            0
          ],
          "mechanicsNoteVi": "Bốn đại trụ gỗ thông nam đường kính 1,2 mét cao 19,2 mét tượng trưng bốn mùa, đứng độc lập không dùng tường gạch chịu lực để gánh toàn bộ đỉnh mái tầng ba và trần Tảo Tỉnh.",
          "mechanicsNoteEn": "Four 19.2-meter-tall timber columns with 1.2-meter diameters stand at the core without load-bearing masonry walls, carrying the entire third roof tier and caisson ceiling."
        },
        {
          "partId": "layer-06-radial-dougong-beams",
          "nameVi": "Hệ Đấu Củng vòng tròn và xà ngang hướng tâm ba cấp",
          "nameEn": "Three-Tier Circular Dougong Rings and Radial Tie Beams",
          "explodeOffset": [
            0,
            4.4,
            0
          ],
          "mechanicsNoteVi": "Các cụm Đấu Củng xếp khít thành ba vòng tròn liên tục, truyền lực đẩy ngang của rui mái tròn vào hệ dầm vòng chịu kéo, loại bỏ hoàn toàn nguy cơ bung mái ra ngoài.",
          "mechanicsNoteEn": "Three continuous circular rings of interlocking Dougong brackets convert outward rafter thrust into tension within the wooden ring beams, preventing radial roof spread."
        },
        {
          "partId": "layer-07-triple-eave-cuanjian",
          "nameVi": "Khung mái Tản Tiêm tròn ba tầng và trần Cửu Long Tảo Tỉnh",
          "nameEn": "Triple-Tier Circular Cuanjian Roof Frame and Nine-Dragon Caisson",
          "explodeOffset": [
            0,
            6.8,
            0
          ],
          "mechanicsNoteVi": "Hệ khung mái tròn ba tầng thu hẹp đường kính theo cấp số hài hòa với độ cong Cử Chiết 1,51 và độ vểnh 0,30; bên trong treo trần Cửu Long Tảo Tỉnh giật cấp tăng độ cứng xoắn.",
          "mechanicsNoteEn": "Three stepped conical roof frames narrow harmoniously with a 1.51 Juzhe curve and 0.30 eave lift, stiffened internally against torsion by the stepped Nine-Dragon caisson ceiling."
        },
        {
          "partId": "layer-08-cobalt-glazed-tiles",
          "nameVi": "Ngói lưu ly xanh lam cô-ban và Bảo Đỉnh mạ vàng",
          "nameEn": "Cobalt Blue Glazed Tiles and Gilded Bronze Finial",
          "explodeOffset": [
            0,
            9.2,
            0
          ],
          "mechanicsNoteVi": "Toàn bộ ba tầng mái lợp ngói lưu ly xanh lam cô-ban tượng trưng bầu trời, đỉnh chóp khóa bằng Bảo Đỉnh mạ vàng nặng hàng tấn giúp nén chặt đỉnh hội tụ của 28 hệ kèo hướng tâm.",
          "mechanicsNoteEn": "Cobalt-blue glazed tiles cover all three circular tiers, topped by a heavy gilded finial that applies axial pre-compression to the convergence point of the radial rafters."
        }
      ]
    },
    {
      "id": "arch3d-06-foxiangge",
      "packageId": "Goi-122",
      "groupVi": "Đàn Tế & Viên Lâm Đế Vương",
      "groupEn": "Imperial Altars & Royal Gardens",
      "nameZh": "佛香阁",
      "traditionalZh": "佛香阁",
      "pinyin": "Fóxiānggé",
      "hanViet": "Phật Hương Các Di Hòa Viên",
      "nameVi": "Phật Hương Các Di Hòa Viên",
      "nameEn": "Tower of Buddhist Incense",
      "dynasty": "Thanh",
      "provinceId": "beijing",
      "dimensionsRealMeters": {
        "l": 21.0,
        "w": 21.0,
        "h": 36.44
      },
      "stageRadius": 32,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.88,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 13.8,
        "d": 13.8,
        "baseH": 6.2,
        "bodyH": 7.6,
        "roofH": 5.4,
        "baysX": 8,
        "baysZ": 8,
        "doubleEave": true,
        "roofStyle": "cuanjian",
        "tileKind": "tile",
        "juzheCurve": 1.49,
        "feiyanLift": 0.31,
        "plaqueText": "佛香阁"
      },
      "dougongSpec": {
        "tiers": 5,
        "spacingMeters": 0.85,
        "bracketStyle": "bajiao-wucai-chonggong",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.84,
        "clearcoat": 0,
        "postCount": 48,
        "motifVi": "Lan can đá Hán Bạch Ngọc chạy dọc đỉnh đài đá 20 mét và hai cánh hành lang bậc thang đối xứng tựa sườn Vạn Thọ Sơn",
        "motifEn": "Hanbaiyu marble balustrades crowning the 20-meter stone platform and twin symmetrical staircases against Longevity Hill"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-bedrock-terrace",
          "nameVi": "Đài đá khối cao 20 mét tựa sườn đá Vạn Thọ Sơn",
          "nameEn": "20-Meter Masonry Retaining Terrace on Longevity Hill",
          "explodeOffset": [
            0,
            -5.2,
            0
          ],
          "mechanicsNoteVi": "Bệ tường thành đá hoa cương và gạch thành cao 20 mét xây vát thu nhỏ dần lên trên, ghìm trực tiếp vào nền đá gốc Vạn Thọ Sơn để chống trượt mái dốc khi chịu tải tháp bát giác.",
          "mechanicsNoteEn": "A battered 20-meter granite and fortress-brick platform keys directly into the bedrock of Longevity Hill, preventing slope shear beneath the heavy octagonal tower."
        },
        {
          "partId": "layer-02-twin-stairs-balustrade",
          "nameVi": "Hệ bậc thang đôi hình chữ Bát và lan can đỉnh đài",
          "nameEn": "Twin Diagonal Staircases and Platform Marble Balustrades",
          "explodeOffset": [
            0,
            -2.8,
            1.8
          ],
          "mechanicsNoteVi": "Hai dải cầu thang đá kẹp tường chắn chạy chéo hai bên vừa tạo lối tiếp cận trục cảnh quan hồ Côn Minh vừa đóng vai trò trụ chống tường biên tăng ổn định cho đài cao 20 mét.",
          "mechanicsNoteEn": "Symmetrical diagonal stone staircases flanked by retaining walls provide ceremonial ascent from Kunming Lake while acting as buttresses stabilizing the 20-meter platform."
        },
        {
          "partId": "layer-03-eight-ironwood-pillars",
          "nameVi": "8 đại trụ gỗ Thiết Lê thông suốt ba tầng",
          "nameEn": "8 Continuous Ironwood Core Columns",
          "explodeOffset": [
            0,
            -0.3,
            0
          ],
          "mechanicsNoteVi": "Tám cột gỗ Thiết Lê xuyên suốt chiều cao tháp tạo lõi bát giác chịu nén chính, liên kết ngang ở mỗi tầng bằng dầm vòng khép kín nhằm khống chế độ mảnh của cột cao.",
          "mechanicsNoteEn": "Eight continuous ironwood columns form the primary octagonal compression core, braced at every floor level by closed ring beams to limit slender column buckling."
        },
        {
          "partId": "layer-04-octagonal-outer-shell",
          "nameVi": "Vòng cột ngoại vi bát giác 3 tầng và hành lang Bình Tọa",
          "nameEn": "Three-Story Octagonal Perimeter Columns and Pingzuo Galleries",
          "explodeOffset": [
            0,
            1.5,
            0
          ],
          "mechanicsNoteVi": "Hệ cột vòng ngoài thu nhỏ bán kính theo từng tầng từ dưới lên trên, ghép với dầm giằng hướng tâm Mu-jiegou để truyền tải trọng gió mạnh trên đỉnh đồi xuống lõi tám cột.",
          "mechanicsNoteEn": "Stepped outer octagonal column rings decrease in radius with height, tying radially via Mu-jiegou beams to transfer high-altitude hilltop wind loads into the eight-column core."
        },
        {
          "partId": "layer-05-four-eave-dougong",
          "nameVi": "Hệ Đấu Củng bát giác năm cấp trên 4 tầng mái hiên",
          "nameEn": "Four-Tier Octagonal Five-Step Dougong Brackets",
          "explodeOffset": [
            0,
            3.6,
            0
          ],
          "mechanicsNoteVi": "Bốn vành Đấu Củng bát giác bố trí dày đặc tại 8 góc chuyển hướng 135 độ, triệt tiêu lực xoắn lệch tâm và đỡ bốn vòng mái vươn xa bảo vệ thân gỗ khỏi mưa tạt.",
          "mechanicsNoteEn": "Four tiers of octagonal Dougong brackets concentrate at the eight 135-degree corners, resisting torsional twist while supporting deep cantilevered eaves against driving rain."
        },
        {
          "partId": "layer-06-internal-floor-ring",
          "nameVi": "Hệ sàn tầng lửng Ám Tầng và dầm giằng chữ Thập",
          "nameEn": "Hidden Mezzanine Stiffening Decks and Cross-Braced Beams",
          "explodeOffset": [
            0,
            5.4,
            0
          ],
          "mechanicsNoteVi": "Xen giữa ba tầng sử dụng là các tầng kỹ thuật Ám Tầng chứa hệ thanh giằng chéo ẩn sau mái hiên, tăng đột biến độ cứng chống lật cho công trình cao 36,44 mét.",
          "mechanicsNoteEn": "Concealed structural mezzanine levels between the three visible stories house diagonal timber bracing behind the eaves, sharply increasing overturning resistance across the 36.44-meter tower."
        },
        {
          "partId": "layer-07-octagonal-cuanjian-roof",
          "nameVi": "Khung mái Tản Tiêm bát giác 4 tầng mái độ cong 1,49",
          "nameEn": "Four-Eave Octagonal Cuanjian Roof Frame with 1.49 Juzhe Curve",
          "explodeOffset": [
            0,
            7.4,
            0
          ],
          "mechanicsNoteVi": "Tám sống mái chéo hội tụ về cột đỉnh tâm với độ cong Cử Chiết 1,49 và góc Phi Diêm vểnh 0,31, tạo biên dạng khí động học giảm áp lực hút gió phía khuất gió.",
          "mechanicsNoteEn": "Eight hip rafters converge on the central finial post with a 1.49 Juzhe curve and 0.31 Feiyan corner lift, forming an aerodynamic profile that moderates leeward wind suction."
        },
        {
          "partId": "layer-08-yellow-tiles-finial",
          "nameVi": "Ngói lưu ly vàng hoàng gia và Bảo Đỉnh đồng đỉnh tháp",
          "nameEn": "Imperial Yellow Glazed Tiles and Bronze Apex Finial",
          "explodeOffset": [
            0,
            9.4,
            0
          ],
          "mechanicsNoteVi": "Lớp ngói ống lưu ly vàng lợp kín bốn tầng mái bát giác kết hợp Bảo Đỉnh đồng đỉnh chóp giữ ổn định khối lượng và bảo vệ giao điểm 8 sống mái trước thời tiết khắc nghiệt.",
          "mechanicsNoteEn": "Yellow glazed barrel tiles sheath all four octagonal eaves beneath a bronze apex finial that ballast-locks the intersection of all eight hip ridges."
        }
      ]
    },
    {
      "id": "arch3d-07-wenjinge",
      "packageId": "Goi-122",
      "groupVi": "Đàn Tế & Viên Lâm Đế Vương",
      "groupEn": "Imperial Altars & Royal Gardens",
      "nameZh": "文津阁",
      "traditionalZh": "文津阁",
      "pinyin": "Wénjīngé",
      "hanViet": "Văn Tân Các Tị Thử Sơn Trang",
      "nameVi": "Văn Tân Các Tị Thử Sơn Trang",
      "nameEn": "Wenjin Pavilion at Chengde Mountain Resort",
      "dynasty": "Thanh",
      "provinceId": "hebei",
      "dimensionsRealMeters": {
        "l": 26.0,
        "w": 14.5,
        "h": 15.6
      },
      "stageRadius": 26,
      "lightingPreset": "nocturne",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.89,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 14.2,
        "d": 8.4,
        "baseH": 1.6,
        "bodyH": 5.2,
        "roofH": 3.4,
        "baysX": 6,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "slateTile",
        "juzheCurve": 1.46,
        "feiyanLift": 0.22,
        "plaqueText": "文津阁"
      },
      "dougongSpec": {
        "tiers": 5,
        "spacingMeters": 0.84,
        "bracketStyle": "wucai-chonggong",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.85,
        "clearcoat": 0,
        "postCount": 32,
        "motifVi": "Lan can đá xám và đá trắng chạm hoa văn thủy ba tối giản quanh bệ tàng thư nhìn ra hồ vuông và hòn non bộ Nhật Nguyệt",
        "motifEn": "Restrained stone balustrades with wave-crest carvings bordering the library terrace facing the square fire-prevention pond"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-brick-plinth-pond",
          "nameVi": "Nền đài gạch xám chống ẩm và trục hồ nước phòng hỏa",
          "nameEn": "Moisture-Proof Grey Brick Plinth and Fire-Prevention Pond Axis",
          "explodeOffset": [
            0,
            -3.2,
            0
          ],
          "mechanicsNoteVi": "Đài gạch xanh mài mạch cao 1,6 mét xây đặt rãnh thông gió đáy kết hợp hồ vuông trước mặt theo thuyết Thiên Nhất Sinh Thủy, cách ly hơi ẩm nền đất và dự trữ nước chữa cháy.",
          "mechanicsNoteEn": "A 1.6-meter finely jointed grey-brick plinth incorporates underfloor ventilation ducts and pairs with a frontal square pond to isolate ground dampness and supply firefighting water."
        },
        {
          "partId": "layer-02-balustrade-steps",
          "nameVi": "Bậc đá thềm trước và lan can đá chu vi",
          "nameEn": "Front Stone Steps and Perimeter Balustrades",
          "explodeOffset": [
            0,
            -1.6,
            1.4
          ],
          "mechanicsNoteVi": "Khối bậc đá xanh khóa chặt mép đài gạch và bảo vệ chân cột tầng một khỏi nước bắn khi mưa lớn vùng núi Thừa Đức.",
          "mechanicsNoteEn": "Dressed stone steps lock the grey-brick plinth edge and shield the ground-floor column bases from rainwater splash in the Chengde mountain climate."
        },
        {
          "partId": "layer-03-six-bay-column-grid",
          "nameVi": "Lưới cột 6 gian mặt tiền mô phỏng Thiên Nhất Các",
          "nameEn": "6-Bay Frontal Column Grid Modeled on Tianyi Pavilion",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Áp dụng số chẵn 6 gian mặt tiền (Địa Lục Thành Chi) thay vì số lẻ truyền thống, tạo lưới cột đều gánh trọng lượng hàng vạn quyển Tứ Khố Toàn Thư phân bổ đều qua các giá sách gỗ.",
          "mechanicsNoteEn": "Using an even 6-bay facade modeled on Tianyi Pavilion instead of an odd imperial bay count, the regular column grid evenly carries the dense dead load of the Siku Quanshu timber bookshelves."
        },
        {
          "partId": "layer-04-two-external-three-internal",
          "nameVi": "Kết cấu ngoài hai tầng trong ba tầng kèm tầng lửng Ám Tầng",
          "nameEn": "Two-Exterior Three-Interior Mezzanine Floor Framing",
          "explodeOffset": [
            0,
            1.8,
            0
          ],
          "mechanicsNoteVi": "Nhìn từ ngoài lầu có hai tầng mái nhưng bên trong bố trí thêm một tầng lửng kỹ thuật giấu sau diềm mái tầng dưới, vừa tăng không gian lưu trữ thư tịch vừa tăng độ cứng ngang.",
          "mechanicsNoteEn": "Appearing two-storied from outside, an internal mezzanine floor concealed behind the lower eave increases archival shelf capacity while functioning as a horizontal stiffening diaphragm."
        },
        {
          "partId": "layer-05-fireproof-gable-walls",
          "nameVi": "Tường gạch xám bịt hồi dày chống cháy lan",
          "nameEn": "Thick Grey-Brick Firebreak Gable and Rear Walls",
          "explodeOffset": [
            0,
            2.8,
            -1.5
          ],
          "mechanicsNoteVi": "Ba mặt đông, tây, bắc xây tường gạch xanh dày ôm kín khung cột gỗ Mu-jiegou, ngăn tia lửa từ bên ngoài xâm nhập và ổn định biên độ nhiệt ẩm bảo quản giấy bản cổ.",
          "mechanicsNoteEn": "Thick grey-brick walls enclose the east, west, and north elevations around the Mu-jiegou timber frame, blocking external sparks and buffering indoor temperature and humidity for manuscripts."
        },
        {
          "partId": "layer-06-dougong-green-caihua",
          "nameVi": "Đấu Củng năm cấp và dầm sơn vẽ Tô Thức thanh nhã",
          "nameEn": "Five-Step Dougong Brackets and Suzhou-Style Polychrome Beams",
          "explodeOffset": [
            0,
            4.4,
            0
          ],
          "mechanicsNoteVi": "Hệ Đấu Củng năm cấp truyền tải hai tầng mái Hiết Sơn xuống khung cột 6 gian, sử dụng gam màu xanh lục và lam trầm thuộc hành Thủy để đồng bộ biểu tượng khắc hỏa.",
          "mechanicsNoteEn": "Five-step bracket sets transfer the double-eave Xieshan roof loads to the 6-bay column grid, finished in cool green and blue Suzhou-style pigments symbolizing water dominance over fire."
        },
        {
          "partId": "layer-07-xieshan-roof-frame",
          "nameVi": "Khung mái Trùng Thiềm Hiết Sơn độ cong Cử Chiết 1,46",
          "nameEn": "Double-Eave Xieshan Roof Frame with 1.46 Juzhe Curve",
          "explodeOffset": [
            0,
            6.2,
            0
          ],
          "mechanicsNoteVi": "Độ võng mái Cử Chiết 1,46 và góc vểnh Phi Diêm 0,22 cân bằng giữa thoát tuyết vùng núi Hà Bắc và hạn chế lực gió nâng tại hai đầu hồi Sơn Hoa.",
          "mechanicsNoteEn": "A 1.46 Juzhe curvature with 0.22 Feiyan corner lift balances snow shedding in northern Hebei winters against wind-uplift forces at the two Xieshan gables."
        },
        {
          "partId": "layer-08-black-slate-tiles",
          "nameVi": "Ngói lưu ly đen xám viền xanh lục phòng hỏa",
          "nameEn": "Black-Slate Glazed Fire-Prevention Tiles with Green Trim",
          "explodeOffset": [
            0,
            8.0,
            0
          ],
          "mechanicsNoteVi": "Lớp ngói lưu ly màu đen xám (hành Thủy) viền xanh lục thay thế ngói vàng cung đình, giảm hấp thụ bức xạ nhiệt cục bộ cho tầng áp mái và khẳng định quy chế tàng thư phòng hỏa.",
          "mechanicsNoteEn": "Dark slate-black glazed tiles edged in green replace imperial yellow tiles, signifying the water element for fire protection while shielding the attic book storage from thermal spikes."
        }
      ]
    },
    {
      "id": "arch3d-08-haiyantang",
      "packageId": "Goi-122",
      "groupVi": "Đàn Tế & Viên Lâm Đế Vương",
      "groupEn": "Imperial Altars & Royal Gardens",
      "nameZh": "海晏堂",
      "traditionalZh": "海晏堂",
      "pinyin": "Hǎiyàntáng",
      "hanViet": "Hải Yến Đường Viên Minh Viên",
      "nameVi": "Hải Yến Đường Viên Minh Viên",
      "nameEn": "Hall of Calm Seas at Old Summer Palace",
      "dynasty": "Thanh",
      "provinceId": "beijing",
      "dimensionsRealMeters": {
        "l": 38.0,
        "w": 24.0,
        "h": 14.8
      },
      "stageRadius": 30,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "marble",
        "roughness": 0.82,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 16.4,
        "d": 10.2,
        "baseH": 2.6,
        "bodyH": 4.6,
        "roofH": 3.2,
        "baysX": 7,
        "baysZ": 5,
        "doubleEave": false,
        "roofStyle": "gable",
        "tileKind": "slateTile",
        "juzheCurve": 1.45,
        "feiyanLift": 0.18,
        "plaqueText": "海晏堂"
      },
      "dougongSpec": {
        "tiers": 3,
        "spacingMeters": 1.05,
        "bracketStyle": "sino-baroque-cornice",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.8,
        "clearcoat": 0,
        "postCount": 52,
        "motifVi": "Lan can đá cẩm thạch trắng uốn cong kiểu Baroque ôm đôi cầu thang đối xứng và bể phun nước 12 con giáp",
        "motifEn": "Curved Baroque-style white marble balustrades sweeping down twin symmetrical staircases around the 12-zodiac fountain basin"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-hydraulic-foundation",
          "nameVi": "Nền móng đá chịu tải và hệ đường ống thủy lực ngầm",
          "nameEn": "Masonry Foundation and Subterranean Hydraulic Pipework",
          "explodeOffset": [
            0,
            -3.6,
            0
          ],
          "mechanicsNoteVi": "Móng đá hộc xây kèm hào kỹ thuật ngầm chứa ống đồng dẫn nước có áp từ bể chứa tầng hai phía sau ra mặt tiền, ngăn lún nứt đường ống dưới tải trọng tường đá.",
          "mechanicsNoteEn": "Ashlar stone footings incorporate subterranean utility trenches housing pressurized bronze water pipes from the rear reservoir to the front fountain without pipe crushing."
        },
        {
          "partId": "layer-02-zodiac-fountain-basin",
          "nameVi": "Bể phun nước vỏ sò và 12 tượng đồng Thập Nhị Sinh Tiêu",
          "nameEn": "Clamshell Fountain Basin and 12 Bronze Zodiac Water Clock",
          "explodeOffset": [
            0,
            -1.9,
            2.8
          ],
          "mechanicsNoteVi": "Hai dãy 6 tượng đồng đầu thú thân người bố trí đối xứng quanh bể đá hình vỏ sò, mỗi giờ một tượng phun nước theo chu kỳ thủy lực và đồng loạt phun cả 12 vòi vào giờ Ngọ.",
          "mechanicsNoteEn": "Two symmetrical rows of six bronze zodiac statues flank the carved clamshell basin, spouting sequentially on each two-hour watch and simultaneously at noon via timed valve gates."
        },
        {
          "partId": "layer-03-curved-baroque-stairs",
          "nameVi": "Đôi cầu thang đá uốn lượn đối xứng kiểu Baroque",
          "nameEn": "Twin Curved Baroque Marble Staircases",
          "explodeOffset": [
            0,
            -0.8,
            1.8
          ],
          "mechanicsNoteVi": "Hai cánh thang vòm cuốn bằng đá cẩm thạch Hán Bạch Ngọc ôm lấy bể phun nước, sử dụng kết cấu vòm đá chịu nén để nâng lối lên tầng hai mà không cần cột chống phụ giữa sân.",
          "mechanicsNoteEn": "Twin sweeping Hanbaiyu marble staircases embrace the fountain basin, using masonry compression arches to carry the upper terrace approach without intermediate courtyard piers."
        },
        {
          "partId": "layer-04-rear-cistern-block",
          "nameVi": "Khối lầu bể chứa nước Tích Thủy Lâu phía sau",
          "nameEn": "Rear Elevated Water Reservoir Block (Xishuilou)",
          "explodeOffset": [
            0,
            0.4,
            -2.4
          ],
          "mechanicsNoteVi": "Tòa lầu phía đông tích hợp bể nước thiếc lớn đặt trên tầng hai tạo cột áp trọng lực ổn định, cung cấp năng lượng thủy tĩnh cho toàn bộ đài phun 12 con giáp phía trước.",
          "mechanicsNoteEn": "The rear eastern block houses a tin-lined upper-story water tank generating steady gravitational hydraulic head to drive the entire 12-zodiac fountain array in front."
        },
        {
          "partId": "layer-05-sino-baroque-facade",
          "nameVi": "Tường mặt tiền đá chạm cuốn lá Acanthus và cửa vòm",
          "nameEn": "Carved Marble Sino-Baroque Facade and Arched Portals",
          "explodeOffset": [
            0,
            1.8,
            0.8
          ],
          "mechanicsNoteVi": "Tường gạch ốp đá trắng chạm khắc phù điêu Baroque phương Tây kết hợp trụ bổ tường chịu lực đứng, truyền tải trọng mái xuống móng đá mà vẫn tạo mặt đứng hoành tráng 7 gian.",
          "mechanicsNoteEn": "Brick masonry faced with white marble pilasters and Baroque relief carvings carries vertical roof loads across the 7-bay western elevation while framing recessed arched openings."
        },
        {
          "partId": "layer-06-hybrid-timber-truss",
          "nameVi": "Khung gỗ Mu-jiegou nội bộ kết hợp giằng tường đá",
          "nameEn": "Hybrid Internal Mu-jiegou Timber Frame and Stone Wall Ties",
          "explodeOffset": [
            0,
            3.8,
            0
          ],
          "mechanicsNoteVi": "Bên trong vỏ tường đá Baroque là hệ khung cột dầm gỗ Mu-jiegou truyền thống Trung Hoa, neo vào tường gạch bằng ngàm gỗ để giảm chấn và phân bổ tải trọng mái dốc.",
          "mechanicsNoteEn": "Behind the Baroque marble shell stands a traditional Chinese Mu-jiegou timber post-and-beam core anchored into the masonry walls to cushion lateral loads and distribute roof weight."
        },
        {
          "partId": "layer-07-gable-roof-framing",
          "nameVi": "Khung mái hai dốc Ngạnh Sơn kết hợp hồi tường Baroque",
          "nameEn": "Gable Roof Framing with Curved Baroque Pediment",
          "explodeOffset": [
            0,
            5.6,
            0
          ],
          "mechanicsNoteVi": "Hệ kèo mái dốc Cử Chiết 1,45 với độ vểnh nhẹ Phi Diêm 0,18 kết nối mượt với vòm đỉnh tường hồi phương Tây, đảm bảo thoát nước nhanh cho khí hậu Bắc Kinh.",
          "mechanicsNoteEn": "A 1.45 Juzhe gable timber roof with a subtle 0.18 Feiyan eave lift integrates behind the curved Western stone pediment to maintain rapid rainwater drainage in Beijing."
        },
        {
          "partId": "layer-08-glazed-slate-tiles",
          "nameVi": "Ngói lưu ly đa sắc xanh lam, xám và vàng diềm mái",
          "nameEn": "Polychrome Glazed Slate-Blue and Yellow Trim Roof Tiles",
          "explodeOffset": [
            0,
            7.3,
            0
          ],
          "mechanicsNoteVi": "Mái lợp ngói ống lưu ly xám lam kết hợp diềm lưu ly ngũ sắc mang dấu ấn công nghệ lò nung Thanh triều, tạo lớp phủ chống thấm bền vững trên nền kiến trúc hợp bích Trung-Âu.",
          "mechanicsNoteEn": "Slate-blue glazed barrel tiles bordered with polychrome Qing ceramic trim provide weatherproofing atop the Sino-European masonry and timber hybrid."
        }
      ]
    },
    {
      "id": "arch3d-09-huanghelou",
      "packageId": "Goi-123",
      "groupVi": "Danh Lâu Giang Nam & Trường Giang",
      "groupEn": "Jiangnan and Yangtze River Towers",
      "nameZh": "黄鹤楼",
      "traditionalZh": "黃鶴樓",
      "pinyin": "Huánghèlóu",
      "hanViet": "Hoàng Hạc Lâu",
      "nameVi": "Hoàng Hạc Lâu",
      "nameEn": "Yellow Crane Tower",
      "dynasty": "Tam Quốc – Đường – Thanh (phục dựng 1985)",
      "provinceId": "hubei",
      "dimensionsRealMeters": {
        "l": 30.0,
        "w": 30.0,
        "h": 51.4
      },
      "stageRadius": 36,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.86,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 18.0,
        "d": 18.0,
        "baseH": 3.6,
        "bodyH": 16.5,
        "roofH": 5.4,
        "baysX": 5,
        "baysZ": 5,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "tile",
        "juzheCurve": 1.49,
        "feiyanLift": 0.31,
        "plaqueText": "黄鹤楼"
      },
      "dougongSpec": {
        "tiers": 5,
        "spacingMeters": 0.88,
        "bracketStyle": "wucai-chonggong",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.82,
        "clearcoat": 0,
        "postCount": 64,
        "motifVi": "Lan can đá trắng Hán Bạch Ngọc chạm vân mây cuộn và hạc tiên bay trên sông Trường Giang",
        "motifEn": "White marble balustrades carved with rolling cloud scrolls and cranes soaring above the Yangtze River"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-xashan-terrace",
          "nameVi": "Đài đá ba bậc trên đỉnh Xà Sơn",
          "nameEn": "Three-Tier Stone Terrace on Snake Hill",
          "explodeOffset": [
            0,
            -3.2,
            0
          ],
          "mechanicsNoteVi": "Đài gạch đá giật cấp ba tầng neo trực tiếp vào nền đá gốc Xà Sơn, phân tán tải trọng thẳng đứng của khối tháp cao 51,4 mét và giữ ổn định chống trượt khi gió sông Trường Giang thổi ngang.",
          "mechanicsNoteEn": "The three-tier masonry podium anchors directly into Snake Hill bedrock, spreading the vertical gravity load of the 51.4-meter tower while resisting lateral shear from Yangtze River crosswinds."
        },
        {
          "partId": "layer-02-seventy-two-columns",
          "nameVi": "Hệ 72 cột trụ chịu lực đồng tâm",
          "nameEn": "72 Concentric Load-Bearing Column Grid",
          "explodeOffset": [
            0,
            -1.6,
            0
          ],
          "mechanicsNoteVi": "Lưới 72 cột bố trí theo hai vòng trong ngoài chuyển toàn bộ áp lực mái xuống đài đá; các xà ngang liên kết tạo thành khung cứng không gian, giảm mô-men uốn ở chân cột.",
          "mechanicsNoteEn": "Seventy-two columns arranged in concentric inner and outer rings channel roof loads into the podium, while tie beams form a rigid spatial frame that limits bending moments at column bases."
        },
        {
          "partId": "layer-03-core-shaft",
          "nameVi": "Lõi vách cứng trung tâm năm tầng",
          "nameEn": "Five-Story Central Shear Core",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Phiên bản phục dựng 1985 lấy mẫu Đồng Trị Thanh triều kết hợp lõi kết cấu chịu lực kín ở tâm tháp với hệ dầm liên hoàn bên ngoài, tăng gấp đôi độ cứng chống xoắn trước gió giật qua Đại Kiều Vũ Hán.",
          "mechanicsNoteEn": "The 1985 Tongzhi-style reconstruction pairs a stiff central core with perimeter frames, doubling torsional stiffness against gusts sweeping across the Wuhan Yangtze River Bridge."
        },
        {
          "partId": "layer-04-cantilever-corridors",
          "nameVi": "Hành lang vươn tầng ngoảnh ra Trường Giang",
          "nameEn": "Cantilevered River-Facing Viewing Galleries",
          "explodeOffset": [
            0,
            1.4,
            0
          ],
          "mechanicsNoteVi": "Các hành lang bốn mặt thu hẹp dần từ tầng một lên tầng năm theo tỷ lệ kim tự tháp, vừa hạ thấp trọng tâm tổng thể vừa tạo đối trọng cân bằng cho phần mái hiên vươn dài.",
          "mechanicsNoteEn": "Four-sided galleries step inward progressively from the first to fifth floor, lowering the global center of gravity and providing counterweight balance for projecting eaves."
        },
        {
          "partId": "layer-05-dougong-brackets",
          "nameVi": "Cụm đấu củng năm bậc phân tầng",
          "nameEn": "Five-Tier Dougong Bracket Assemblies",
          "explodeOffset": [
            0,
            2.8,
            0
          ],
          "mechanicsNoteVi": "Hệ đấu củng xếp chồng theo nguyên lý mộng Mu-jiegou đóng vai bộ giảm chấn đàn hồi, truyền tải trọng mái nặng sang đầu cột và tiêu tán năng lượng rung lắc do gió lớn.",
          "mechanicsNoteEn": "Stacked dougong brackets modeled on Mu-jiegou mortise-and-tenon mechanics act as elastic dampers, transferring roof weight to column heads and dissipating wind-induced vibration energy."
        },
        {
          "partId": "layer-06-sixty-flying-eaves",
          "nameVi": "60 góc mái phi diêm cánh hạc",
          "nameEn": "Sixty Crane-Wing Flying Eaves",
          "explodeOffset": [
            0,
            4.3,
            0
          ],
          "mechanicsNoteVi": "Năm tầng mái chồng diêm tạo ra 60 đầu đao vểnh cao với độ nâng feiyanLift 0,31; góc vểnh khí động học cắt dòng gió mạnh và đẩy nước mưa văng xa khỏi tường gạch bên dưới.",
          "mechanicsNoteEn": "Five overlapping eave levels generate sixty upturned corners with a 0.31 feiyanLift ratio, breaking up turbulent updrafts and throwing rainwater clear of the lower masonry walls."
        },
        {
          "partId": "layer-07-glazed-roof-shell",
          "nameVi": "Mái ngói lưu ly vàng yết sơn",
          "nameEn": "Yellow Glazed Xieshan Roof Shell",
          "explodeOffset": [
            0,
            5.8,
            0
          ],
          "mechanicsNoteVi": "Hơn 100.000 viên ngói lưu ly vàng lợp theo đường cong cử chiết juzheCurve 1,49 giúp tăng tốc độ thoát nước mưa ở phần đỉnh dốc và giảm áp lực gió lật ở mép hiên thoai thoải.",
          "mechanicsNoteEn": "Over 100,000 yellow glazed tiles follow a 1.49 juzheCurve profile, accelerating stormwater runoff along the steep upper pitch while reducing wind uplift at the gentler lower eaves."
        },
        {
          "partId": "layer-08-gilded-finial",
          "nameVi": "Đỉnh bảo đỉnh đồng mạ vàng thu lôi",
          "nameEn": "Gilded Bronze Roof Finial and Lightning Spire",
          "explodeOffset": [
            0,
            7.2,
            0
          ],
          "mechanicsNoteVi": "Bảo đỉnh hình hồ lô bằng đồng mạ vàng đặt đúng giao điểm bốn sống mái chính, vừa khóa chặt hệ rui nóc khỏi dịch chuyển vừa liên kết dây tiếp địa chống sét trên đỉnh đồi cao.",
          "mechanicsNoteEn": "The gilded bronze gourd finial locks the intersection of the four main hip ridges against lateral drift and integrates concealed grounding conductors for lightning protection on the hilltop."
        }
      ]
    },
    {
      "id": "arch3d-10-yueyanglou",
      "packageId": "Goi-123",
      "groupVi": "Danh Lâu Giang Nam & Trường Giang",
      "groupEn": "Jiangnan and Yangtze River Towers",
      "nameZh": "岳阳楼",
      "traditionalZh": "岳陽樓",
      "pinyin": "Yuèyánglóu",
      "hanViet": "Nhạc Dương Lâu",
      "nameVi": "Nhạc Dương Lâu",
      "nameEn": "Yueyang Tower",
      "dynasty": "Tam Quốc – Đường – Thanh Quang Tự (1880)",
      "provinceId": "hunan",
      "dimensionsRealMeters": {
        "l": 17.42,
        "w": 14.54,
        "h": 19.42
      },
      "stageRadius": 28,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.87,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 14.2,
        "d": 11.8,
        "baseH": 2.8,
        "bodyH": 9.8,
        "roofH": 4.9,
        "baysX": 3,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "tile",
        "juzheCurve": 1.51,
        "feiyanLift": 0.33,
        "plaqueText": "岳阳楼"
      },
      "dougongSpec": {
        "tiers": 4,
        "spacingMeters": 0.76,
        "bracketStyle": "ruyi-dougong",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.83,
        "clearcoat": 0,
        "postCount": 44,
        "motifVi": "Lan can gỗ sơn son kết hợp bệ đá xám chạm sóng nước hồ Động Đình và họa tiết chữ Vạn",
        "motifEn": "Vermilion timber railings paired with grey stone plinths carved with Dongting Lake waves and fretwork"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-baling-citywall",
          "nameVi": "Nền thành cổ Ba Lăng gạch xám",
          "nameEn": "Baling Ancient Grey-Brick City Gate Base",
          "explodeOffset": [
            0,
            -2.8,
            0
          ],
          "mechanicsNoteVi": "Cổng thành tây cổ Ba Lăng xây bằng gạch xanh nung già và đá hộc tạo khối móng trọng lực lớn, bảo vệ thân lầu gỗ khỏi triều cường mùa lũ hồ Động Đình.",
          "mechanicsNoteEn": "The ancient west gate bastion of Baling built from kiln-fired grey brick and stone blocks forms a gravity foundation that elevates the timber tower above Dongting Lake floodwaters."
        },
        {
          "partId": "layer-02-stone-plinths",
          "nameVi": "Chân tảng đá hoa cương cách ẩm",
          "nameEn": "Granite Column Plinths for Moisture Isolation",
          "explodeOffset": [
            0,
            -1.5,
            0
          ],
          "mechanicsNoteVi": "Hệ chân tảng đá phẳng đặt rời không chôn sâu cho phép chân cột gỗ trượt nhẹ vài milimét khi địa chấn xảy ra, đồng thời ngăn hơi ẩm bốc lên làm mục gỗ Nam Mộc.",
          "mechanicsNoteEn": "Flat granite plinths support unanchored column bases so timber posts can slip slightly during seismic tremors while blocking capillary moisture from rotting the nanmu wood."
        },
        {
          "partId": "layer-03-four-nanmu-columns",
          "nameVi": "Bốn cột Nam Mộc xuyên đỉnh không đóng đinh",
          "nameEn": "Four Full-Height Nanmu Columns Without Nails",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Bốn cột kim trụ bằng gỗ Nam Mộc nguyên cây chạy thẳng từ tầng một xuyên qua cả ba tầng lên tận mái, kết hợp 12 cột hiên và 12 cột tường tạo hệ khung tuần hoàn bền bỉ hoàn toàn không dùng đinh sắt.",
          "mechanicsNoteEn": "Four monolithic nanmu interior columns rise unbroken through all three stories to the roof apex, tied to twelve corridor posts and twelve wall posts purely by joinery without a single iron nail."
        },
        {
          "partId": "layer-04-mu-jiegou-beams",
          "nameVi": "Hệ xà dầm và sàn gỗ ghép mộng Mu-jiegou",
          "nameEn": "Mu-jiegou Interlocking Timber Beams and Floors",
          "explodeOffset": [
            0,
            1.4,
            0
          ],
          "mechanicsNoteVi": "Các thanh phương, xà, hoành và rui ăn khớp bằng mộng đuôi én và mộng xuyên theo hệ Mu-jiegou; khi gió hồ thổi mạnh, toàn bộ khung biến dạng đàn hồi đồng bộ rồi tự hồi vị.",
          "mechanicsNoteEn": "Tie beams, purlins, and rafters lock together via dovetail and through-tenon Mu-jiegou joints, allowing the entire timber cage to flex elastically under lake gales and return to alignment."
        },
        {
          "partId": "layer-05-ruyi-dougong",
          "nameVi": "Đấu củng Như Ý tầng áp mái",
          "nameEn": "Ruyi-Pattern Dougong Bracket Clusters",
          "explodeOffset": [
            0,
            2.7,
            0
          ],
          "mechanicsNoteVi": "Cụm đấu củng Như Ý đan xen dày đặc dưới mái tầng ba đỡ lấy tải trọng mái khôi đỉnh cong gắt, chia nhỏ ứng suất tập trung và tăng khẩu độ vươn của mái hiên.",
          "mechanicsNoteEn": "Dense Ruyi-shaped dougong brackets beneath the third-story eaves support the steeply curved helmet roof, subdividing concentrated bearing stress and extending eave overhang."
        },
        {
          "partId": "layer-06-kuixing-helmet-truss",
          "nameVi": "Khung vì kèo mũ trụ Khôi Tinh Điểm Đẩu",
          "nameEn": "General-Helmet Roof Truss (Kuixing Diandou)",
          "explodeOffset": [
            0,
            4.1,
            0
          ],
          "mechanicsNoteVi": "Bộ vì kèo mũ trụ (khôi đỉnh) có tiết diện cong vồng giống mũ chiến tướng cổ đại; đường cong nén tự nhiên triệt tiêu lực đẩy ngang trên bốn cột cái, đây là mái khôi đỉnh gỗ lớn nhất còn tồn tại ở Trung Hoa.",
          "mechanicsNoteEn": "The curved helmet-roof truss mirrors an ancient military helm; its arched compression profile neutralizes outward thrust atop the four main columns, forming China's largest surviving timber helmet roof."
        },
        {
          "partId": "layer-07-glazed-helmet-tiles",
          "nameVi": "Vỏ ngói lưu ly vàng cong kép",
          "nameEn": "Double-Curved Yellow Glazed Tile Shell",
          "explodeOffset": [
            0,
            5.4,
            0
          ],
          "mechanicsNoteVi": "Mặt mái dốc đứng ở phần chóp rồi vểnh mạnh ở chân mái với juzheCurve 1,51 và feiyanLift 0,33 giúp tản lực gió xoáy từ mặt hồ Động Đình và bảo vệ vách gỗ khỏi mưa tạt.",
          "mechanicsNoteEn": "Steep upper pitches flaring sharply at the skirt with a 1.51 juzheCurve and 0.33 feiyanLift deflect swirling Dongting Lake winds and shield the timber walls from wind-driven rain."
        },
        {
          "partId": "layer-08-ridge-ornaments",
          "nameVi": "Sống mái chính và thú trấn nóc",
          "nameEn": "Central Crest Ridge and Glazed Ridge Beasts",
          "explodeOffset": [
            0,
            6.7,
            0
          ],
          "mechanicsNoteVi": "Sống chính thẳng đứng kết hợp cặp xi vẫn bằng gốm lưu ly khóa chặt hàng ngói nóc, ngăn nước thấm dọc kẽ rui và cân bằng tải trọng đầu hồi.",
          "mechanicsNoteEn": "The crisp crest ridge and glazed chiwen finials clamp the top tile courses against wind lift, sealing the ridge seam from water ingress and balancing gable loads."
        }
      ]
    },
    {
      "id": "arch3d-11-tengwangge",
      "packageId": "Goi-123",
      "groupVi": "Danh Lâu Giang Nam & Trường Giang",
      "groupEn": "Jiangnan and Yangtze River Towers",
      "nameZh": "滕王阁",
      "traditionalZh": "滕王閣",
      "pinyin": "Téngwánggé",
      "hanViet": "Đằng Vương Các",
      "nameVi": "Đằng Vương Các",
      "nameEn": "Pavilion of Prince Teng",
      "dynasty": "Đường Vĩnh Huy (653) – Tống thức (phục dựng 1989)",
      "provinceId": "jiangxi",
      "dimensionsRealMeters": {
        "l": 42.0,
        "w": 32.0,
        "h": 57.5
      },
      "stageRadius": 40,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.85,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": true
      },
      "palaceHallSpec": {
        "w": 21.0,
        "d": 16.0,
        "baseH": 4.5,
        "bodyH": 17.5,
        "roofH": 5.6,
        "baysX": 7,
        "baysZ": 5,
        "doubleEave": true,
        "roofStyle": "wudian",
        "tileKind": "slateTile",
        "juzheCurve": 1.48,
        "feiyanLift": 0.27,
        "plaqueText": "滕王阁"
      },
      "dougongSpec": {
        "tiers": 6,
        "spacingMeters": 0.92,
        "bracketStyle": "song-yingzao-puzuo",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.81,
        "clearcoat": 0,
        "postCount": 76,
        "motifVi": "Lan can đá hoa cương và đá trắng theo quy thức Doanh Tạo Pháp Thức nhà Tống chạm hoa sen và thủy ba",
        "motifEn": "Granite and white marble balustrades following Song Yingzao Fashi proportions carved with lotus and river waves"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-high-podium",
          "nameVi": "Đài cao 12 mét kiểu thành lũy ven sông Cám",
          "nameEn": "12-Meter Riverfront Masonry Podium",
          "explodeOffset": [
            0,
            -3.5,
            0
          ],
          "mechanicsNoteVi": "Đài bệ gạch đá màu xám sẫm cao 12 mét tượng trưng cho thành cổ Nam Xương, tạo nền móng chống ngập vững chãi và chứa hai tầng ngầm kỹ thuật phân tải đều xuống địa tầng ven sông Cám.",
          "mechanicsNoteEn": "The 12-meter dark masonry podium evokes ancient Nanchang city walls, elevating the superstructure above Gan River floods while housing two lower structural levels that distribute load evenly."
        },
        {
          "partId": "layer-02-song-corridors",
          "nameVi": "Hành lang Tống thức màu son–xám đối xứng",
          "nameEn": "Vermilion-and-Grey Song-Style Perimeter Galleries",
          "explodeOffset": [
            0,
            -1.8,
            0
          ],
          "mechanicsNoteVi": "Cặp hành lang cánh phụ hai bên trái phải kết nối bằng bậc đá rộng tạo mặt bằng chữ Sơn ổn định, tăng độ rộng đế chống lật cho tòa chủ các cao 57,5 mét.",
          "mechanicsNoteEn": "Flanking wing pavilions and vermilion-grey colonnades form a broad mountain-shaped footprint that widens the overturning resistance base for the 57.5-meter main tower."
        },
        {
          "partId": "layer-03-ming-an-levels",
          "nameVi": "Kết cấu ba tầng minh và ba tầng ám xen kẽ",
          "nameEn": "Alternating Three Visible and Three Hidden Stories",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Thiết kế theo bản vẽ của Lương Tư Thành tuân thủ nguyên tắc minh tam ám thất (ba tầng hành lang lộ thiên xen ba tầng lửng kín bên trong cùng tầng mái), dùng các tầng ám làm tầng giằng cứng chống biến dạng ngang.",
          "mechanicsNoteEn": "Built from Liang Sicheng's Song-style blueprint, three open galleries alternate with three concealed mezzanine levels that serve as stiff bracing diaphragms against lateral drift."
        },
        {
          "partId": "layer-04-crimson-columns",
          "nameVi": "Hệ cột sơn son theo tỷ lệ Doanh Tạo Pháp Thức",
          "nameEn": "Vermilion Column Grid in Yingzao Fashi Proportions",
          "explodeOffset": [
            0,
            1.5,
            0
          ],
          "mechanicsNoteVi": "Hàng cột mặt tiền bảy gian thu nhỏ nhẹ ở hai gian đầu hồi (sinh khởi và trắc cước theo phép nhà Tống), hướng nhẹ trục cột vào tâm để chống lực đẩy ngang của mái nặng.",
          "mechanicsNoteEn": "Seven-bay facade columns incorporate Song-dynasty corner rise and slight inward batter, directing axial force toward the core to counter outward roof thrust."
        },
        {
          "partId": "layer-05-song-puzuo",
          "nameVi": "Hệ phô tác đấu củng sáu bậc Tống thức",
          "nameEn": "Six-Tier Song-Style Puzuo Dougong Brackets",
          "explodeOffset": [
            0,
            2.9,
            0
          ],
          "mechanicsNoteVi": "Các cụm phô tác lớn có tỷ lệ chiều cao bằng một phần ba cột theo chuẩn Tống triều, kết nối mộng Mu-jiegou giúp vươn mái hiên xa bảo vệ tường son khỏi nắng mưa miền Giang Tây.",
          "mechanicsNoteEn": "Oversized Song puzuo brackets measuring roughly one-third of column height project deep eaves via Mu-jiegou joinery to shield the vermilion facade from Jiangxi sun and rain."
        },
        {
          "partId": "layer-06-wudian-frame",
          "nameVi": "Hệ vì kèo đài lương mái vu điện trùng diêm",
          "nameEn": "Double-Eave Wudian Tailiang Roof Frame",
          "explodeOffset": [
            0,
            4.3,
            0
          ],
          "mechanicsNoteVi": "Hệ dầm chồng giảm dần chiều dài từ dưới lên trên tạo nhịp không gian rộng bên trong tầng thượng mà không cần cột giữa chắn tầm nhìn ra sông Cám.",
          "mechanicsNoteEn": "Stepped tailiang beam tiers span the top banquet hall without obstructive central columns, framing an uninterrupted panorama of the Gan River."
        },
        {
          "partId": "layer-07-emerald-slate-roof",
          "nameVi": "Mái ngói bản xám xanh kiểu Tống",
          "nameEn": "Song-Style Slate-Green Glazed Wudian Roof",
          "explodeOffset": [
            0,
            5.7,
            0
          ],
          "mechanicsNoteVi": "Mái vu điện lợp ngói lưu ly xanh xám đậm theo đường cong juzheCurve 1,48 và feiyanLift 0,27, tạo độ dốc hài hòa cân bằng giữa khả năng thoát mưa rào và ổn định khí động học.",
          "mechanicsNoteEn": "Deep slate-green glazed wudian roof planes follow a 1.48 juzheCurve and 0.27 feiyanLift, balancing rapid monsoon drainage with low-drag aerodynamic stability."
        },
        {
          "partId": "layer-08-bronze-roof-crest",
          "nameVi": "Đỉnh bảo đỉnh đồng cao 3,5 mét",
          "nameEn": "3.5-Meter Cast-Bronze Roof Finial",
          "explodeOffset": [
            0,
            7.1,
            0
          ],
          "mechanicsNoteVi": "Đỉnh chóp bằng đồng đúc nặng hàng tấn đặt tại giao điểm sống nóc chính tạo tải nén ổn định cho đỉnh mái và dẫn dòng sét an toàn xuống hệ tiếp địa ven sông.",
          "mechanicsNoteEn": "The multi-ton cast-bronze finial weights the main ridge apex for uplift resistance and channels lightning strikes safely into the riverfront grounding grid."
        }
      ]
    },
    {
      "id": "arch3d-12-penglaige",
      "packageId": "Goi-123",
      "groupVi": "Danh Lâu Giang Nam & Trường Giang",
      "groupEn": "Jiangnan and Yangtze River Towers",
      "nameZh": "蓬莱阁",
      "traditionalZh": "蓬萊閣",
      "pinyin": "Péngláigé",
      "hanViet": "Bồng Lai Các",
      "nameVi": "Bồng Lai Các Sơn Đông",
      "nameEn": "Penglai Pavilion Shandong",
      "dynasty": "Bắc Tống Gia Hựu (1061) – Minh – Thanh",
      "provinceId": "shandong",
      "dimensionsRealMeters": {
        "l": 14.8,
        "w": 12.6,
        "h": 15.0
      },
      "stageRadius": 26,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.88,
        "clearcoat": 0,
        "hasMarbleBalustrade": false,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 13.6,
        "d": 11.4,
        "baseH": 3.4,
        "bodyH": 7.6,
        "roofH": 4.0,
        "baysX": 5,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "slateTile",
        "juzheCurve": 1.47,
        "feiyanLift": 0.24,
        "plaqueText": "蓬莱阁"
      },
      "dougongSpec": {
        "tiers": 4,
        "spacingMeters": 0.78,
        "bracketStyle": "ming-qing-shandong-dougong",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "greyBrick",
        "roughness": 0.86,
        "clearcoat": 0,
        "postCount": 38,
        "motifVi": "Lan can gỗ sơn son gắn hoa văn thủy ba Bột Hải và tường hoa gạch xám chống gió mặn",
        "motifEn": "Vermilion timber railings with Bohai wave patterns paired with grey-brick windbreak parapets"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-danya-cliff",
          "nameVi": "Nền vách đá Đan Nhai nhô ra biển Bột Hải",
          "nameEn": "Danya Red-Rock Cliff Foundation Overlooking Bohai Sea",
          "explodeOffset": [
            0,
            -3.0,
            0
          ],
          "mechanicsNoteVi": "Chủ các đặt trực tiếp trên mỏm đá trầm tích đỏ Đan Nhai cao hơn mặt biển 60 mét; khối tường đá hộc bám theo địa hình vách dựng đứng chống xói lở sóng biển.",
          "mechanicsNoteEn": "The main pavilion sits directly atop the 60-meter Danya sedimentary cliff; stepped stone retaining walls conform to the sheer rock face to resist marine wave erosion."
        },
        {
          "partId": "layer-02-windbreak-masonry",
          "nameVi": "Tường chắn gió gạch xám tầng trệt",
          "nameEn": "Ground-Floor Grey-Brick Coastal Windbreak Walls",
          "explodeOffset": [
            0,
            -1.6,
            0
          ],
          "mechanicsNoteVi": "Tầng một xây tường gạch xám dày kín mặt bắc hướng biển Bột Hải để chắn gió bấc lạnh mùa đông và hơi muối ăn mòn khung gỗ bên trong.",
          "mechanicsNoteEn": "Thick grey-brick walls enclose the north side facing the Bohai Sea, shielding the interior timber structure from winter gales and corrosive salt spray."
        },
        {
          "partId": "layer-03-hardwood-columns",
          "nameVi": "Khung 16 cột gỗ cứng chịu tải gió biển",
          "nameEn": "Sixteen-Column Hardwood Coastal Wind Frame",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Hệ cột gỗ thông và gỗ sồi Bắc Trung Hoa liên kết bằng thanh giằng chéo và xà xuyên tâm theo mộng Mu-jiegou, hấp thụ lực đẩy ngang liên tục của gió biển cấp mạnh.",
          "mechanicsNoteEn": "Northern pine and oak columns tied with penetrating rails and Mu-jiegou mortise joints absorb persistent lateral wind loads along the exposed headland."
        },
        {
          "partId": "layer-04-perimeter-veranda",
          "nameVi": "Hành lang vọng hải bốn mặt tầng hai",
          "nameEn": "Second-Story Four-Sided Sea-Viewing Veranda",
          "explodeOffset": [
            0,
            1.3,
            0
          ],
          "mechanicsNoteVi": "Hành lang vòng tầng hai mở rộng tầm nhìn ra nơi giao nhau giữa Hoàng Hải và Bột Hải, bố trí cửa bức bàn tháo lắp linh hoạt theo mùa gió.",
          "mechanicsNoteEn": "The wrap-around upper veranda frames views of the Yellow Sea and Bohai Sea boundary, using removable wooden lattice panels that adapt to seasonal wind pressure."
        },
        {
          "partId": "layer-05-shandong-dougong",
          "nameVi": "Hệ đấu củng bốn bậc đặc trưng Sơn Đông",
          "nameEn": "Four-Tier Shandong Regional Dougong Brackets",
          "explodeOffset": [
            0,
            2.6,
            0
          ],
          "mechanicsNoteVi": "Đấu củng kết cấu gọn chắc với khoảng bước 0,78 mét neo chặt phần mái hiên chống hiện tượng gió tốc ngược từ vách đá thẳng đứng thổi hất lên.",
          "mechanicsNoteEn": "Compact dougong brackets spaced at 0.78 meters anchor the projecting eaves against vertical updrafts deflected upward by the sheer cliff face."
        },
        {
          "partId": "layer-06-xieshan-truss",
          "nameVi": "Bộ vì kèo mái yết sơn hai tầng mái",
          "nameEn": "Double-Eave Xieshan Timber Roof Truss",
          "explodeOffset": [
            0,
            3.9,
            0
          ],
          "mechanicsNoteVi": "Hệ vì kèo chồng dầm khóa chặt hai đầu hồi bằng ván bưng gỗ dày, ngăn gió lùa vào khoang áp mái gây chênh lệch áp suất trong bão biển.",
          "mechanicsNoteEn": "Stepped timber trusses paired with heavy gable boarding seal the attic cavity, preventing internal pressurization during coastal storms."
        },
        {
          "partId": "layer-07-slate-tile-roof",
          "nameVi": "Mái ngói bản xám chịu sương muối",
          "nameEn": "Salt-Resistant Grey Slate-Tile Roof",
          "explodeOffset": [
            0,
            5.2,
            0
          ],
          "mechanicsNoteVi": "Ngói ống bản xám nung nhiệt cao lợp khít theo đường cong juzheCurve 1,47 và feiyanLift 0,24 giảm diện tích cản gió so với các lầu nội địa, giữ mái bền bỉ giữa khí hậu duyên hải.",
          "mechanicsNoteEn": "High-fired grey cylindrical tiles laid on a 1.47 juzheCurve and conservative 0.24 feiyanLift reduce wind sail area compared to inland towers, enduring harsh maritime weather."
        },
        {
          "partId": "layer-08-coastal-ridge-crest",
          "nameVi": "Bờ nóc gốm xám khóa chống tốc mái",
          "nameEn": "Weighted Grey Ceramic Ridge Crest",
          "explodeOffset": [
            0,
            6.4,
            0
          ],
          "mechanicsNoteVi": "Bờ nóc xây dày bằng gạch gốm nặng kết hợp khóa đầu đao tăng trọng lượng nén tại sống mái, hạn chế tối đa nguy cơ tốc ngói khi bão đổ bộ bán đảo Giao Đông.",
          "mechanicsNoteEn": "Weighted ceramic ridge courses and locked hip caps add ballast along the roof crest, minimizing tile uplift during Jiaodong Peninsula storms."
        }
      ]
    },
    {
      "id": "arch3d-13-xiaoyanta",
      "packageId": "Goi-124",
      "groupVi": "Bảo Tháp & Cổ Tự Gỗ/Gạch",
      "groupEn": "Ancient Pagodas and Timber-Brick Temples",
      "nameZh": "小雁塔",
      "traditionalZh": "小雁塔",
      "pinyin": "Xiǎoyàntǎ",
      "hanViet": "Tiểu Nhạn Tháp",
      "nameVi": "Tháp Tiểu Nhạn Tây An",
      "nameEn": "Small Wild Goose Pagoda Xi'an",
      "dynasty": "Đường Cảnh Long (707–709)",
      "provinceId": "shaanxi",
      "dimensionsRealMeters": {
        "l": 11.38,
        "w": 11.38,
        "h": 43.4
      },
      "stageRadius": 32,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.9,
        "clearcoat": 0,
        "hasMarbleBalustrade": false,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 11.4,
        "d": 11.4,
        "baseH": 2.4,
        "bodyH": 24.0,
        "roofH": 4.2,
        "baysX": 3,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "cuanjian",
        "tileKind": "slateTile",
        "juzheCurve": 1.46,
        "feiyanLift": 0.18,
        "plaqueText": "小雁塔"
      },
      "dougongSpec": {
        "tiers": 3,
        "spacingMeters": 0.65,
        "bracketStyle": "tang-brick-corbel",
        "surfaceTex": "greyBrick"
      },
      "balustradeSpec": {
        "materialTex": "greyBrick",
        "roughness": 0.89,
        "clearcoat": 0,
        "postCount": 24,
        "motifVi": "Bệ gạch xanh khắc hoa văn dây leo và hình tượng La Hán thời sơ Đường trên mi cửa đá",
        "motifEn": "Grey-brick terrace moldings paired with Early Tang stone door lintels carved with vines and arhats"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-hemispherical-foundation",
          "nameVi": "Móng đất nện bán cầu kiểu bất đảo ông",
          "nameEn": "Hemispherical Rammed-Earth Tumbler Foundation",
          "explodeOffset": [
            0,
            -3.2,
            0
          ],
          "mechanicsNoteVi": "Đáy móng đào hố hình bán cầu rồi đầm chặt đất hoàng thổ xen lớp gạch xanh không dùng vữa cứng; khi sóng địa chấn truyền qua, khối móng phân tán đều ứng suất và tự cân bằng như con lật đật.",
          "mechanicsNoteEn": "Builders excavated a hemispherical pit compacted with loess and brick layers without rigid mortar, allowing seismic waves to disperse evenly so the pagoda self-rights like a tumbler."
        },
        {
          "partId": "layer-02-square-base-story",
          "nameVi": "Tầng đế vuông 11,38 mét cửa vòm đá khắc",
          "nameEn": "11.38-Meter Square Base Story with Carved Stone Arch",
          "explodeOffset": [
            0,
            -1.6,
            0
          ],
          "mechanicsNoteVi": "Tầng một cao lớn với cạnh đáy 11,38 mét và tường gạch dày hơn 3,5 mét tạo phần chân nặng chắc, mở hai cửa vòm trục bắc–nam xuyên thông để giảm ứng suất tập trung.",
          "mechanicsNoteEn": "The tall first story spans 11.38 meters per side with walls over 3.5 meters thick, pierced by aligned north-south arched doorways that balance stress around the base."
        },
        {
          "partId": "layer-03-dry-joint-brick-core",
          "nameVi": "Thân tháp gạch xếp khít không vữa cứng",
          "nameEn": "Mortarless Friction-Fit Brick Tower Shaft",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Gạch xanh mài phẳng xếp khít bằng đất sét mịn thay vì vữa vôi giòn; trong hơn 70 trận động đất vùng Quan Trung, các mạch gạch trượt ma sát tiêu tán năng lượng rồi tự khép lại tạo hiện tượng tam ly tam hợp.",
          "mechanicsNoteEn": "Precision-rubbed grey bricks laid with thin clay slips rather than brittle lime mortar dissipated energy through micro-sliding across seventy Guanzhong earthquakes, yielding the historic split-and-reclose phenomenon."
        },
        {
          "partId": "layer-04-hollow-timber-floors",
          "nameVi": "Lõi rỗng hình ống và sàn thang gỗ Mu-jiegou",
          "nameEn": "Hollow Tubular Core and Mu-jiegou Timber Stairs",
          "explodeOffset": [
            0,
            1.4,
            0
          ],
          "mechanicsNoteVi": "Lõi rỗng bên trong giảm đáng kể khối lượng quán tính khi rung lắc, trong khi hệ dầm sàn và cầu thang gỗ lắp mộng Mu-jiegou giằng giữ các bức tường gạch theo chu vi.",
          "mechanicsNoteEn": "The hollow core reduces seismic inertial mass while internal Mu-jiegou timber floor beams and stair landings tie the four masonry walls together laterally."
        },
        {
          "partId": "layer-05-brick-corbel-eaves",
          "nameVi": "15 tầng mái mật diêm gạch xếp chồng lùi",
          "nameEn": "Fifteen-Story Dense Corbeled Brick Eaves",
          "explodeOffset": [
            0,
            2.8,
            0
          ],
          "mechanicsNoteVi": "Mỗi tầng mái mật diêm xây bằng 8 đến 10 lớp gạch xếp nhô dần (điệp sáp) rồi thu vào, vừa tạo vành đai gia cường chống phình tường vừa che mưa cho thân gạch.",
          "mechanicsNoteEn": "Each dense eave projects via eight to ten stepped corbel brick courses before stepping back, acting as horizontal ring stiffeners that prevent wall buckling while shedding rain."
        },
        {
          "partId": "layer-06-parabolic-profile",
          "nameVi": "Đường bao Parabol thu nhỏ dần theo chiều cao",
          "nameEn": "Parabolic Tapered Elevation Profile",
          "explodeOffset": [
            0,
            4.2,
            0
          ],
          "mechanicsNoteVi": "Bề rộng các tầng từ tầng 1 đến tầng 15 thu hẹp theo đường cong Parabol mềm mại với juzheCurve 1,46 và feiyanLift 0,18, giữ tỷ lệ độ mảnh lý tưởng chống dao động cộng hưởng.",
          "mechanicsNoteEn": "Story widths taper smoothly along a parabolic curve from the first to fifteenth tier with a 1.46 juzheCurve and 0.18 feiyanLift, tuning the slenderness ratio against resonant sway."
        },
        {
          "partId": "layer-07-north-south-windows",
          "nameVi": "Hệ cửa vòm trục bắc–nam giảm tải gió",
          "nameEn": "Aligned North-South Arched Vents",
          "explodeOffset": [
            0,
            5.5,
            0
          ],
          "mechanicsNoteVi": "Các cửa sổ vòm nhỏ mở thẳng hàng theo trục bắc–nam ở mỗi tầng giúp thông gió chống ẩm cho cầu thang gỗ và giải phóng chênh áp khí quyển khi bão lớn quét qua Tây An.",
          "mechanicsNoteEn": "Small arched openings aligned vertically along the north-south axis ventilate internal timber stairs and relieve air pressure differentials during heavy Xi'an windstorms."
        },
        {
          "partId": "layer-08-historic-crown",
          "nameVi": "Đỉnh tháp tầng 13–15 sau trận động đất 1556",
          "nameEn": "Upper Crown Tiers Preserved After the 1556 Quake",
          "explodeOffset": [
            0,
            6.8,
            0
          ],
          "mechanicsNoteVi": "Hai tầng chóp trên cùng bị rung đổ trong đại địa chấn Hoa Huyện năm 1556 để lại chiều cao hiện hữu 43,4 mét, phần đỉnh được gia cố bảo tồn giữ nguyên dáng cong Đường triều.",
          "mechanicsNoteEn": "The top two stories collapsed during the 1556 Huaxian earthquake, leaving the surviving 43.4-meter profile stabilized at the crown to preserve its Tang silhouette."
        }
      ]
    },
    {
      "id": "arch3d-14-huqiuta",
      "packageId": "Goi-124",
      "groupVi": "Bảo Tháp & Cổ Tự Gỗ/Gạch",
      "groupEn": "Ancient Pagodas and Timber-Brick Temples",
      "nameZh": "虎丘塔",
      "traditionalZh": "虎丘塔",
      "pinyin": "Hǔqiūtǎ",
      "hanViet": "Hổ Khâu Tháp",
      "nameVi": "Tháp Hổ Khâu Tô Châu",
      "nameEn": "Tiger Hill Pagoda Suzhou",
      "dynasty": "Ngũ Đại Hậu Chu – Bắc Tống Kiến Long (959–961)",
      "provinceId": "jiangsu",
      "dimensionsRealMeters": {
        "l": 13.66,
        "w": 13.66,
        "h": 47.7
      },
      "stageRadius": 34,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.89,
        "clearcoat": 0,
        "hasMarbleBalustrade": false,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 13.6,
        "d": 13.6,
        "baseH": 2.6,
        "bodyH": 25.0,
        "roofH": 4.4,
        "baysX": 3,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "cuanjian",
        "tileKind": "slateTile",
        "juzheCurve": 1.48,
        "feiyanLift": 0.22,
        "plaqueText": "云岩寺塔"
      },
      "dougongSpec": {
        "tiers": 4,
        "spacingMeters": 0.72,
        "bracketStyle": "song-brick-imitation-dougong",
        "surfaceTex": "greyBrick"
      },
      "balustradeSpec": {
        "materialTex": "greyBrick",
        "roughness": 0.88,
        "clearcoat": 0,
        "postCount": 32,
        "motifVi": "Bệ Tu Di bát giác bằng gạch xanh chạm cánh sen nổi và gờ chỉ phẳng kiểu Giang Nam",
        "motifEn": "Octagonal grey-brick Sumeru plinth embossed with lotus petals and Jiangnan flat moldings"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-unequal-subsoil",
          "nameVi": "Địa tầng đồi Hổ Khâu và 44 cọc khoan gia cố",
          "nameEn": "Tiger Hill Subsoil and 44 Underpinned Concrete Piles",
          "explodeOffset": [
            0,
            -3.2,
            0
          ],
          "mechanicsNoteVi": "Nửa nền đông nam tựa trên đá gốc còn nửa tây bắc nằm trên lớp đất đắp mềm gây lún lệch qua hàng thế kỷ; 44 cọc khoan nhồi ngầm hoàn thiện năm 1986 đã khóa đứng tốc độ nghiêng ở mức 3,59 độ.",
          "mechanicsNoteEn": "Bedrock under the southeast half and soft fill under the northwest half caused centuries of differential settlement; 44 underpinned piles completed in 1986 arrested the tilt at 3.59 degrees."
        },
        {
          "partId": "layer-02-sumeru-octagonal-base",
          "nameVi": "Đế Tu Di hình bát giác gạch xám",
          "nameEn": "Octagonal Grey-Brick Sumeru Plinth",
          "explodeOffset": [
            0,
            -1.7,
            0
          ],
          "mechanicsNoteVi": "Mặt bằng bát giác đều đường kính 13,66 mét phân bố tải trọng đồng đều hơn mặt vuông, giảm ứng suất cắt tại các góc chịu áp lực lớn nhất về phía nghiêng tây bắc.",
          "mechanicsNoteEn": "The regular 13.66-meter octagonal plan distributes bearing stress more uniformly than a square base, curbing corner shear along the heavily loaded northwest tilt side."
        },
        {
          "partId": "layer-03-double-tube-walls",
          "nameVi": "Kết cấu ống lồng hai lớp vỏ gạch xám",
          "nameEn": "Double-Tube Concentric Brick Wall System",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Thân tháp gồm ống tường ngoài và ống lõi vuông bên trong nối nhau bằng hành lang vòm cuốn; hệ ống lồng tạo độ cứng chống uốn cao giúp tháp nặng hơn 6.000 tấn không gãy gập dù đỉnh lệch tâm 2,34 mét.",
          "mechanicsNoteEn": "An outer octagonal wall and inner square shaft linked by vaulted corridors form a stiff double-tube assembly, keeping the 6,000-ton pagoda intact despite a 2.34-meter apex offset."
        },
        {
          "partId": "layer-04-tilted-axis-geometry",
          "nameVi": "Trục thân tháp nghiêng 3,59 độ về tây bắc",
          "nameEn": "3.59-Degree Northwest Tilted Tower Axis",
          "explodeOffset": [
            0,
            1.5,
            0
          ],
          "mechanicsNoteVi": "Các thợ xây Bắc Tống đã chủ động điều chỉnh độ dày mạch vữa ở các tầng trên để bù độ nghiêng ban đầu, giữ đường hợp lực trọng tâm vẫn nằm trong lõi an toàn của tiết diện đáy.",
          "mechanicsNoteEn": "Northern Song masons intentionally adjusted upper mortar joint thicknesses to compensate for early settlement, keeping the resultant gravity vector within the base kern."
        },
        {
          "partId": "layer-05-brick-imitation-dougong",
          "nameVi": "Đấu củng gạch phỏng mộc Giang Nam",
          "nameEn": "Jiangnan Timber-Imitation Brick Dougong",
          "explodeOffset": [
            0,
            2.9,
            0
          ],
          "mechanicsNoteVi": "Các cụm đấu củng đúc sẵn bằng gạch xám sao chép chính xác hình khối mộng gỗ Mu-jiegou nhưng có khả năng chống cháy và chịu ẩm vượt trội trong khí hậu Tô Châu.",
          "mechanicsNoteEn": "Molded grey-brick dougong units replicate Mu-jiegou timber bracket geometry while providing fireproof and moisture-resistant durability in Suzhou's humid climate."
        },
        {
          "partId": "layer-06-seven-octagonal-eaves",
          "nameVi": "Bảy tầng mái hiên bát giác thu giật cấp",
          "nameEn": "Seven-Story Stepped Octagonal Eaves",
          "explodeOffset": [
            0,
            4.3,
            0
          ],
          "mechanicsNoteVi": "Bảy tầng tháp cao tổng 47,7 mét thu nhỏ đều từ dưới lên trên; các mái hiên từng gắn hệ gỗ vươn dài nay giữ lại lõi gạch bậc thang với juzheCurve 1,48 và feiyanLift 0,22.",
          "mechanicsNoteEn": "Seven stories totaling 47.7 meters taper cleanly upward; brick eave cores with a 1.48 juzheCurve and 0.22 feiyanLift remain where historic timber overhangs once projected."
        },
        {
          "partId": "layer-07-corbeled-vault-ceilings",
          "nameVi": "Vòm cuốn hành lang và trần điệp sáp gạch",
          "nameEn": "Corbeled Brick Corridor Vaults",
          "explodeOffset": [
            0,
            5.6,
            0
          ],
          "mechanicsNoteVi": "Trần hành lang vòng mỗi tầng cuốn vòm gạch xếp bậc khóa kín giữa hai lớp vỏ, biến toàn bộ bảy tầng thành một khối không gian liên kết chịu nén thuần túy.",
          "mechanicsNoteEn": "Corbeled brick barrel vaults bridge the inner and outer shells at each level, locking all seven tiers into a unified compression-dominated spatial frame."
        },
        {
          "partId": "layer-08-top-story-cap",
          "nameVi": "Tầng bảy phục dựng thời Minh Sùng Trinh",
          "nameEn": "Ming Chongzhen Restored Seventh-Story Crown",
          "explodeOffset": [
            0,
            6.9,
            0
          ],
          "mechanicsNoteVi": "Tầng bảy xây lại năm 1638 có tường mỏng và nhẹ hơn các tầng Tống bên dưới, chủ động giảm tải trọng tại đỉnh để hạ mô-men lật do độ nghiêng thân tháp.",
          "mechanicsNoteEn": "Rebuilt in 1638 with thinner masonry walls than the Song stories below, the seventh tier deliberately cuts top mass to limit overturning moment from the tower's lean."
        }
      ]
    },
    {
      "id": "arch3d-15-shaolindaxiong",
      "packageId": "Goi-124",
      "groupVi": "Bảo Tháp & Cổ Tự Gỗ/Gạch",
      "groupEn": "Ancient Pagodas and Timber-Brick Temples",
      "nameZh": "少林寺大雄宝殿",
      "traditionalZh": "少林寺大雄寶殿",
      "pinyin": "Shàolínsì Dàxióng Bǎodiàn",
      "hanViet": "Thiếu Lâm Tự Đại Hùng Bảo Điện",
      "nameVi": "Đại Hùng Bảo Điện Chùa Thiếu Lâm",
      "nameEn": "Mahavira Hall of Shaolin Temple",
      "dynasty": "Bắc Ngụy (495) – Minh – Thanh (phục dựng 1986)",
      "provinceId": "henan",
      "dimensionsRealMeters": {
        "l": 24.0,
        "w": 18.0,
        "h": 14.5
      },
      "stageRadius": 30,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.88,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 19.6,
        "d": 14.4,
        "baseH": 2.2,
        "bodyH": 7.8,
        "roofH": 4.5,
        "baysX": 5,
        "baysZ": 4,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "slateTile",
        "juzheCurve": 1.49,
        "feiyanLift": 0.26,
        "plaqueText": "大雄宝殿"
      },
      "dougongSpec": {
        "tiers": 5,
        "spacingMeters": 0.82,
        "bracketStyle": "songshan-chan-dougong",
        "surfaceTex": "caihuaBeam"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.84,
        "clearcoat": 0,
        "postCount": 42,
        "motifVi": "Lan can đá xanh Tung Sơn chạm hoa sen Thiền tông và sư tử đá trấn bậc tam cấp",
        "motifEn": "Songshan bluestone balustrades carved with Chan lotus reliefs and guardian stone lions flanking the steps"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-bluestone-martial-courtyard",
          "nameVi": "Sân luyện võ đá xanh Tung Sơn",
          "nameEn": "Songshan Bluestone Martial Arts Courtyard",
          "explodeOffset": [
            0,
            -2.8,
            0
          ],
          "mechanicsNoteVi": "Sân trước điện lát các phiến đá xanh Tung Sơn dày chịu va đập lớn; mật độ tinh thể đá vôi cao chịu được lực dậm chân trạm trang hàng thế kỷ của võ tăng Thiếu Lâm.",
          "mechanicsNoteEn": "Thick Songshan bluestone slabs pave the forecourt, their dense limestone grain withstanding centuries of high-impact stance training by Shaolin warrior monks."
        },
        {
          "partId": "layer-02-stone-terrace-plinth",
          "nameVi": "Đài bệ đá xanh bậc tam cấp ngự lộ",
          "nameEn": "Bluestone Podium with Central Carved Ramp",
          "explodeOffset": [
            0,
            -1.5,
            0
          ],
          "mechanicsNoteVi": "Đài nền cao 2,2 mét thoát nước mưa sườn núi Thiếu Thất nhanh chóng nhờ rãnh đá ngầm, ngăn ẩm mốc xâm nhập vào kết cấu gỗ phần trên.",
          "mechanicsNoteEn": "The 2.2-meter raised podium channels Shaoshi Mountain runoff through perimeter stone drains, protecting the timber superstructure from ground dampness."
        },
        {
          "partId": "layer-03-pine-columns",
          "nameVi": "Hệ cột gỗ tùng chịu nén cao",
          "nameEn": "High-Compression Pine Timber Column Grid",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Các cột gỗ tùng thân thẳng giàu nhựa tự nhiên đặt trên chân tảng đá khắc sen, bố trí năm gian mặt tiền bốn gian chiều sâu theo phép giảm cột tạo không gian hành lễ rộng thoáng.",
          "mechanicsNoteEn": "Resin-rich straight pine columns rest on lotus-carved stone plinths across five front bays and four depth bays, using a column-reduction layout to open the central sanctuary."
        },
        {
          "partId": "layer-04-tailiang-mu-jiegou",
          "nameVi": "Khung vì kèo đài lương ghép mộng Mu-jiegou",
          "nameEn": "Tailiang Timber Truss with Mu-jiegou Joinery",
          "explodeOffset": [
            0,
            1.4,
            0
          ],
          "mechanicsNoteVi": "Hệ xà ngang ngũ giá lương và cột ngắn qua trụ ghép mộng Mu-jiegou truyền tải mái nặng đều xuống vòng cột ngoài và cột kim trụ mà không cần tường gạch chịu lực.",
          "mechanicsNoteEn": "Five-purlin tailiang beams and king posts joined by Mu-jiegou mortises channel heavy roof loads evenly into outer and inner columns without load-bearing masonry walls."
        },
        {
          "partId": "layer-05-chan-dougong",
          "nameVi": "Đấu củng năm bậc đỡ mái trùng diêm",
          "nameEn": "Five-Tier Dougong Supporting Double Eaves",
          "explodeOffset": [
            0,
            2.7,
            0
          ],
          "mechanicsNoteVi": "Hai tầng đấu củng hạ diêm và thượng diêm bố trí đều khoảng 0,82 mét nâng đỡ phần mái vươn rộng, giảm tải uốn cho xà ngạch và tạo bóng mát cho hành lang gỗ.",
          "mechanicsNoteEn": "Upper and lower dougong rings spaced at 0.82 meters support broad overhanging eaves, reducing bending stress on lintel beams while shading the timber veranda."
        },
        {
          "partId": "layer-06-grey-brick-enclosure",
          "nameVi": "Tường bao gạch xám sơn tường hồi",
          "nameEn": "Non-Load-Bearing Grey-Brick Gable Enclosure Walls",
          "explodeOffset": [
            0,
            4.0,
            0
          ],
          "mechanicsNoteVi": "Tường gạch xám ba mặt đóng vai trò vách ngăn cách nhiệt giữa khí hậu lục địa khô lạnh vùng Hà Nam, tách rời khỏi cột chịu lực để tránh nứt vỡ khi khung gỗ co ngót.",
          "mechanicsNoteEn": "Three-sided grey-brick curtain walls provide thermal insulation against Henan's continental winters while remaining decoupled from load-bearing pine columns."
        },
        {
          "partId": "layer-07-double-xieshan-roof",
          "nameVi": "Mái trùng diêm yết sơn ngói ống xám xanh",
          "nameEn": "Double-Eave Xieshan Slate-Tile Roof",
          "explodeOffset": [
            0,
            5.3,
            0
          ],
          "mechanicsNoteVi": "Mái ngói bản xám viền lưu ly xanh theo đường cong juzheCurve 1,49 và feiyanLift 0,26 thoát tuyết mùa đông Tung Sơn nhanh, tránh tích tải trọng tuyết gây võng rui.",
          "mechanicsNoteEn": "Grey slate tiles bordered with green glaze follow a 1.49 juzheCurve and 0.26 feiyanLift, shedding Songshan winter snow smoothly to prevent rafter sag."
        },
        {
          "partId": "layer-08-glazed-ridge-finials",
          "nameVi": "Sống mái chính gắn xi vẫn và bảo bình",
          "nameEn": "Main Ridge with Chiwen Finials and Treasure Vase",
          "explodeOffset": [
            0,
            6.5,
            0
          ],
          "mechanicsNoteVi": "Sống nóc chính trang trí bảo bình giữa đỉnh và cặp xi vẫn hai đầu hồi khóa chặt hàng ngói nóc, đồng thời ngăn thấm dột tại đỉnh giao hai mái dốc.",
          "mechanicsNoteEn": "A central treasure vase and flanking chiwen finials seal the main ridge seam, anchoring crest tiles against mountain gusts and preventing roof leaks."
        }
      ]
    },
    {
      "id": "arch3d-16-kaifengtieta",
      "packageId": "Goi-124",
      "groupVi": "Bảo Tháp & Cổ Tự Gỗ/Gạch",
      "groupEn": "Ancient Pagodas and Timber-Brick Temples",
      "nameZh": "开封铁塔",
      "traditionalZh": "開封鐵塔",
      "pinyin": "Kāifēng Tiětǎ",
      "hanViet": "Khai Phong Thiết Tháp",
      "nameVi": "Tháp Thiết Tháp Khai Phong",
      "nameEn": "Iron Pagoda of Kaifeng",
      "dynasty": "Bắc Tống Hoàng Hựu nguyên niên (1049)",
      "provinceId": "henan",
      "dimensionsRealMeters": {
        "l": 14.2,
        "w": 14.2,
        "h": 55.88
      },
      "stageRadius": 38,
      "lightingPreset": "nocturne",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.8,
        "clearcoat": 0,
        "hasMarbleBalustrade": false,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 14.2,
        "d": 14.2,
        "baseH": 2.8,
        "bodyH": 28.0,
        "roofH": 4.8,
        "baysX": 3,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "cuanjian",
        "tileKind": "slateTile",
        "juzheCurve": 1.47,
        "feiyanLift": 0.21,
        "plaqueText": "佑国寺塔"
      },
      "dougongSpec": {
        "tiers": 5,
        "spacingMeters": 0.68,
        "bracketStyle": "song-glazed-brick-puzuo",
        "surfaceTex": "fortressBrick"
      },
      "balustradeSpec": {
        "materialTex": "fortressBrick",
        "roughness": 0.81,
        "clearcoat": 0,
        "postCount": 32,
        "motifVi": "Gạch lưu ly men nâu sẫm đúc nổi hơn 50 họa tiết Phi Thiên, Kỳ Lân, Hoa Sen và hàng Phật",
        "motifEn": "Dark brown iron-glazed terracotta bricks molded with over 50 reliefs of flying apsaras, qilin, lotuses, and Buddhas"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-yellow-river-foundation",
          "nameVi": "Nền móng sâu chống lụt bồi tích Hoàng Hà",
          "nameEn": "Deep Alluvial Foundation Against Yellow River Floods",
          "explodeOffset": [
            0,
            -3.4,
            0
          ],
          "mechanicsNoteVi": "Đài móng bát giác đầm nhiều lớp đất sét trộn vôi và gạch xanh ăn sâu dưới lớp phù sa; dù bùn lũ Hoàng Hà đã vùi lấp phần bệ cổ nhiều mét, kết cấu móng vẫn giữ tháp đứng vững gần 1.000 năm.",
          "mechanicsNoteEn": "Layered lime-clay and brick footings extend deep into alluvial silt; even after Yellow River floods buried the original plinth by several meters, the footing kept the tower standing nearly a millennium."
        },
        {
          "partId": "layer-02-octagonal-wind-profile",
          "nameVi": "Mặt cắt bát giác khí động học giảm lực cản gió",
          "nameEn": "Aerodynamic Octagonal Cross-Section",
          "explodeOffset": [
            0,
            -1.8,
            0
          ],
          "mechanicsNoteVi": "Mặt bằng bát giác thu hẹp dần từ đường kính 14,2 mét lên đỉnh cao 55,88 mét cắt nhỏ xoáy gió đồng bằng Hoa Bắc, giảm hơn 25 phần trăm áp lực gió bão so với tháp tiết diện vuông.",
          "mechanicsNoteEn": "The octagonal section tapering from 14.2 meters across to 55.88 meters high breaks up North China Plain vortex shedding, cutting storm wind drag by over 25 percent compared to square towers."
        },
        {
          "partId": "layer-03-spiral-core-column",
          "nameVi": "Trụ lõi tâm đặc và cầu thang xoắn ốc 168 bậc",
          "nameEn": "Solid Central Core Pillar and 168-Step Spiral Stair",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Khác với tháp lõi rỗng, Thiết Tháp dùng trụ lõi gạch đặc ở chính tâm nối với vỏ ngoài qua 168 bậc thang đá gạch xoắn ốc, tạo thanh giằng xoắn chống vặn gãy khi động đất và cuồng phong.",
          "mechanicsNoteEn": "Unlike hollow pagodas, the Iron Pagoda anchors a solid brick core to the outer shell through 168 spiraling steps, acting as an internal helical web against seismic and wind torsion."
        },
        {
          "partId": "layer-04-interlocking-glazed-bricks",
          "nameVi": "28 chủng loại gạch lưu ly ghép mộng rãnh như gỗ",
          "nameEn": "28 Types of Interlocking Glazed Bricks on Mu-jiegou Logic",
          "explodeOffset": [
            0,
            1.5,
            0
          ],
          "mechanicsNoteVi": "Toàn bộ 13 tầng ghép từ 28 khuôn gạch lưu ly đúc sẵn có rãnh âm dương ăn khớp theo tư duy mộng Mu-jiegou, tăng lực khóa cơ học giữa các hàng gạch và chống trượt ngang.",
          "mechanicsNoteEn": "All thirteen stories assemble from 28 standardized glazed-brick molds fitted with tongue-and-groove joints inspired by Mu-jiegou joinery, locking courses mechanically against lateral slip."
        },
        {
          "partId": "layer-05-iron-brown-glaze-skin",
          "nameVi": "Lớp men lưu ly nâu sẫm giả sắt chống phong hóa",
          "nameEn": "Weatherproof Iron-Brown Glazed Terracotta Skin",
          "explodeOffset": [
            0,
            2.9,
            0
          ],
          "mechanicsNoteVi": "Men gốm màu nâu đỏ ánh đồng nung nhiệt cao tạo bề mặt kháng nước và kháng muối kiềm của đất đồng bằng Khai Phong, giữ nguyên nét chạm khắc nổi sau 38 trận động đất và 18 trận bão lớn.",
          "mechanicsNoteEn": "High-fired iron-brown glaze seals the terracotta against alkaline plain moisture and acid weathering, preserving molded reliefs through 38 earthquakes and 18 severe storms."
        },
        {
          "partId": "layer-06-glazed-puzuo-eaves",
          "nameVi": "13 tầng đấu củng phô tác và mái hiên lưu ly",
          "nameEn": "Thirteen-Tier Glazed Puzuo Brackets and Eaves",
          "explodeOffset": [
            0,
            4.3,
            0
          ],
          "mechanicsNoteVi": "Mỗi tầng bố trí vành đấu củng gạch lưu ly đỡ mái hiên bát giác gọn gàng theo juzheCurve 1,47 và feiyanLift 0,21, hạn chế tối đa lực nhổ gió giật trên độ cao trên 50 mét.",
          "mechanicsNoteEn": "Each story carries glazed puzuo brackets supporting compact octagonal eaves at a 1.47 juzheCurve and 0.21 feiyanLift, curbing wind-uplift forces above 50 meters."
        },
        {
          "partId": "layer-07-staggered-vent-windows",
          "nameVi": "Hệ cửa thật giả xen kẽ cân bằng ứng suất tường",
          "nameEn": "Alternating Open and Blind Windows for Wall Balance",
          "explodeOffset": [
            0,
            5.7,
            0
          ],
          "mechanicsNoteVi": "Mỗi tầng mở một cửa sổ lấy sáng thật ở một mặt và đắp cửa giả bảy mặt còn lại, xoay hướng xen kẽ giữa các tầng để tránh tạo đường nứt yếu chạy thẳng đứng dọc thân tháp.",
          "mechanicsNoteEn": "Each tier opens a single real window on one face and blind reliefs on the other seven, rotating orientation floor by floor to prevent vertical weak planes from forming."
        },
        {
          "partId": "layer-08-wind-bells-finial",
          "nameVi": "Chóp tháp lưu ly và 104 chuông đồng góc mái",
          "nameEn": "Glazed Spire Finial and 104 Corner Wind Bells",
          "explodeOffset": [
            0,
            7.0,
            0
          ],
          "mechanicsNoteVi": "Chóp tháp bát giác thu gọn tạo hình mũi tên giảm áp lực gió đỉnh, kết hợp 104 chuông gió đồng treo ở tám góc 13 tầng vừa báo hướng gió vừa tạo tải đối trọng nhỏ ổn định đầu đao.",
          "mechanicsNoteEn": "The tapered octagonal spire sheds peak wind loads, while 104 bronze wind bells hung from all eight corners across thirteen tiers add subtle tip damping at the eave ends."
        }
      ]
    },
    {
      "id": "arch3d-17-luoyangqiao",
      "packageId": "Goi-125",
      "groupVi": "Cầu Cổ Lịch Sử",
      "groupEn": "Historic Stone and Covered Bridges",
      "nameZh": "洛阳桥",
      "traditionalZh": "洛陽橋",
      "pinyin": "Luòyáng Qiáo",
      "hanViet": "Lạc Dương Kiều",
      "nameVi": "Cầu Lạc Dương Tuyền Châu",
      "nameEn": "Luoyang Bridge of Quanzhou",
      "dynasty": "Bắc Tống (1053–1059)",
      "provinceId": "fujian",
      "dimensionsRealMeters": {
        "l": 731.29,
        "w": 4.5,
        "h": 7.3
      },
      "stageRadius": 42,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.88,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 24.0,
        "d": 6.0,
        "baseH": 3.8,
        "bodyH": 3.4,
        "roofH": 2.7,
        "baysX": 7,
        "baysZ": 3,
        "doubleEave": false,
        "roofStyle": "xieshan",
        "tileKind": "slateTile",
        "juzheCurve": 1.47,
        "feiyanLift": 0.24,
        "plaqueText": "万安桥"
      },
      "dougongSpec": {
        "tiers": 5,
        "spacingMeters": 0.9,
        "bracketStyle": "song-puzuo",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.85,
        "clearcoat": 0,
        "postCount": 525,
        "motifVi": "Trụ đá hoa cương đầu búp sen kết hợp bia đá và tháp đá trấn thủy dọc hai bên thành cầu",
        "motifEn": "Granite balustrade posts with lotus-bud finials paired with stone steles and river-guard pagodas along both deck edges"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-raft-subbase",
          "nameVi": "Đê đá ngầm Phạt Hình Cơ Sở",
          "nameEn": "Submerged Stone Raft Foundation",
          "explodeOffset": [
            0,
            -3.6,
            0
          ],
          "mechanicsNoteVi": "Đổ đá hộc dọc toàn tuyến đáy bùn cửa biển tạo dải móng bè rộng phân tán áp lực xuống lớp phù sa yếu, chống lún lệch cho toàn bộ 45 trụ cầu.",
          "mechanicsNoteEn": "Continuous dumped-stone bedding forms a wide raft foundation across estuarine mudflats, spreading vertical loads evenly to prevent differential settlement across all 45 piers."
        },
        {
          "partId": "layer-02-oyster-biocement",
          "nameVi": "Lớp kết dính sinh học Dưỡng Mẫu Cố Đê",
          "nameEn": "Bio-Cemented Oyster Reef Consolidation",
          "explodeOffset": [
            0,
            -2.5,
            0
          ],
          "mechanicsNoteVi": "Thái Tương cho thả giống hàu bám dày đặc quanh khe đá móng; vỏ hàu tiết canxi cacbonat gắn kết khối đá rời thành một thể đặc chịu sóng triều cường.",
          "mechanicsNoteEn": "Cultivated oyster colonies encrust the submerged stone rubble, secreting calcium carbonate that locks loose boulders into a monolithic tidal breakwater."
        },
        {
          "partId": "layer-03-boat-shaped-piers",
          "nameVi": "Trụ đá hoa cương hình mũi thuyền phân dòng",
          "nameEn": "Boat-Shaped Cutwater Granite Piers",
          "explodeOffset": [
            0,
            -1.3,
            0
          ],
          "mechanicsNoteVi": "Hai đầu trụ vát nhọn theo biên dạng mũi thuyền hướng về cả thượng lưu và hạ lưu để xẻ đôi dòng nước triều lên xuống, giảm lực cản thủy động và xói lở chân trụ.",
          "mechanicsNoteEn": "Double-pointed boat-shaped cutwaters face both upstream and seaward to split reversing tidal currents, reducing hydrodynamic drag and pier scour."
        },
        {
          "partId": "layer-04-cantilever-corbels",
          "nameVi": "Mũ trụ đá giật cấp thu hẹp khẩu độ",
          "nameEn": "Stepped Granite Pier Caps",
          "explodeOffset": [
            0,
            -0.3,
            0
          ],
          "mechanicsNoteVi": "Các phiến đá kê giật cấp vươn ra từ đỉnh trụ giúp rút ngắn nhịp thông thủy giữa hai trụ, hạ mô-men uốn tác dụng lên dầm đá nguyên khối bên trên.",
          "mechanicsNoteEn": "Corbeled stone pier caps cantilever outward from each pier crown, shortening the clear span and lowering bending moments on the stone deck beams."
        },
        {
          "partId": "layer-05-granite-beam-deck",
          "nameVi": "Hệ dầm đá hoa cương ghép song song đặt bằng triều cường",
          "nameEn": "Tide-Floated Parallel Granite Deck Beams",
          "explodeOffset": [
            0,
            0.8,
            0
          ],
          "mechanicsNoteVi": "Mỗi nhịp ghép 7 phiến đá hoa cương dài tới 11 m, nặng hơn 10 tấn; thợ Bắc Tống dùng bè gỗ lợi dụng thủy triều lên để nổi dầm vào vị trí và hạ khi nước rút.",
          "mechanicsNoteEn": "Each span carries seven parallel granite slabs up to 11 m long and over 10 tons; Northern Song builders floated the slabs on timber rafts at high tide and settled them at ebb tide."
        },
        {
          "partId": "layer-06-balustrade-pagodas",
          "nameVi": "Lan can đá hoa cương, tượng võ sĩ và tháp đá trấn thủy",
          "nameEn": "Granite Balustrades, Guardian Statues, and Stone Pagodas",
          "explodeOffset": [
            0,
            1.9,
            0
          ],
          "mechanicsNoteVi": "Hệ 525 trụ lan can chốt mộng vào mép dầm biên tăng trọng lượng đè giữ ổn định ngang cho mặt cầu trước gió bão cửa biển Tuyền Châu.",
          "mechanicsNoteEn": "A series of 525 stone posts tenoned into the outer edge beams adds stabilizing ballast against lateral typhoon winds across the Quanzhou estuary."
        },
        {
          "partId": "layer-07-stele-pavilion-frame",
          "nameVi": "Khung gỗ Mu-jiegou và đấu củng đình bia Vạn An Kiều",
          "nameEn": "Mu-jiegou Timber Frame and Dougong of the Stele Pavilion",
          "explodeOffset": [
            0,
            3.0,
            0
          ],
          "mechanicsNoteVi": "Đình bia giữa cầu dựng bằng hệ cột gỗ và đấu củng Tống thức 5 tầng liên kết mộng chốt đàn hồi, bảo vệ bia Vạn An Kiều Ký do Thái Tương soạn thảo.",
          "mechanicsNoteEn": "The mid-bridge stele pavilion employs a Song-style Mu-jiegou timber column frame and five-tier dougong brackets joined with elastic mortises to shelter Cai Xiang's bridge inscription."
        },
        {
          "partId": "layer-08-xieshan-slate-roof",
          "nameVi": "Mái Hiệt Sơn ngói đá xám Mân Nam",
          "nameEn": "Minnan Grey-Slate Xieshan Hip-and-Gable Roof",
          "explodeOffset": [
            0,
            4.2,
            0
          ],
          "mechanicsNoteVi": "Mái dốc cong theo tỷ lệ cử chiết 1.47 với đầu đao vểnh 0.24 giúp thoát nước mưa bão nhanh và triệt tiêu lực nâng gió tại góc mái.",
          "mechanicsNoteEn": "The curved xieshan roof follows a 1.47 juzhe profile with 0.24 corner eave lift to shed monsoon rain rapidly and counter wind uplift at the eaves."
        }
      ]
    },
    {
      "id": "arch3d-18-lugouqiao",
      "packageId": "Goi-125",
      "groupVi": "Cầu Cổ Lịch Sử",
      "groupEn": "Historic Stone and Covered Bridges",
      "nameZh": "卢沟桥",
      "traditionalZh": "盧溝橋",
      "pinyin": "Lúgōu Qiáo",
      "hanViet": "Lư Câu Kiều",
      "nameVi": "Cầu Lư Câu Bắc Kinh",
      "nameEn": "Lugou Bridge of Beijing",
      "dynasty": "Kim (1189–1192)",
      "provinceId": "beijing",
      "dimensionsRealMeters": {
        "l": 266.5,
        "w": 9.3,
        "h": 11.4
      },
      "stageRadius": 40,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "marble",
        "roughness": 0.84,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 22.0,
        "d": 7.5,
        "baseH": 4.2,
        "bodyH": 3.6,
        "roofH": 2.9,
        "baysX": 7,
        "baysZ": 3,
        "doubleEave": false,
        "roofStyle": "xieshan",
        "tileKind": "tile",
        "juzheCurve": 1.48,
        "feiyanLift": 0.25,
        "plaqueText": "卢沟晓月"
      },
      "dougongSpec": {
        "tiers": 5,
        "spacingMeters": 0.92,
        "bracketStyle": "jin-qing-puzuo",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.82,
        "clearcoat": 0,
        "postCount": 281,
        "motifVi": "281 trụ lan can Hán Bạch Ngọc nâng đỡ 501 tượng sư tử đá chạm khắc tư thế khác nhau thời Kim, Nguyên, Minh, Thanh",
        "motifEn": "281 white-marble balustrade posts crowned by 501 individually posed carved stone lions spanning the Jin, Yuan, Ming, and Qing eras"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-pile-foundation",
          "nameVi": "Móng cọc gỗ bách và đài đá vôi đáy sông Vĩnh Định",
          "nameEn": "Cypress Pile Foundation and Limestone Footings",
          "explodeOffset": [
            0,
            -3.5,
            0
          ],
          "mechanicsNoteVi": "Cọc gỗ bách đóng sâu vào lòng cát sỏi sông Vĩnh Định kết hợp khối đá vôi kê khóa bằng mộng sắt tạo chân đế bền vững trước lũ quét mùa hè.",
          "mechanicsNoteEn": "Cypress timber piles driven into the Yongding River gravel bed support iron-clamped limestone footings that resist seasonal flash-flood undermining."
        },
        {
          "partId": "layer-02-icebreaker-piers",
          "nameVi": "10 trụ cầu hình mũi thuyền gắn Trảm Long Kiếm",
          "nameEn": "Ten Boat-Shaped Piers with Iron Ice-Breakers",
          "explodeOffset": [
            0,
            -2.3,
            0
          ],
          "mechanicsNoteVi": "Đầu trụ hướng thượng lưu vát nhọn và lắp thanh sắt tam giác gọi là Trảm Long Kiếm để chẻ băng trôi mùa đông và cành cây lớn mùa lũ, bảo vệ thân trụ đá.",
          "mechanicsNoteEn": "Upstream pier noses taper into sharp prows fitted with triangular iron blades known as dragon-slaying swords to cleave winter ice floes and flood debris."
        },
        {
          "partId": "layer-03-eleven-arch-rings",
          "nameVi": "Hệ 11 nhịp vòm đá vôi liên tục khóa chốt sắt",
          "nameEn": "Eleven Continuous Iron-Clamped Limestone Arch Rings",
          "explodeOffset": [
            0,
            -1.1,
            0
          ],
          "mechanicsNoteVi": "Khẩu độ vòm tăng dần từ 12.35 m ở hai đầu lên 21.6 m ở nhịp giữa, ghép đá vòm bằng khóa sắt chữ I và vữa vôi nếp truyền lực nén thuần túy xuống các trụ.",
          "mechanicsNoteEn": "Arch clear spans graduate from 12.35 m at the banks to 21.6 m at the center, with iron dovetail cramps and sticky-rice lime mortar channeling pure compression into the piers."
        },
        {
          "partId": "layer-04-spandrel-fill",
          "nameVi": "Tường cánh vòm và lớp đá lấp cân bằng lực đẩy ngang",
          "nameEn": "Spandrel Walls and Thrust-Balancing Stone Fill",
          "explodeOffset": [
            0,
            0.1,
            0
          ],
          "mechanicsNoteVi": "Khối tường cánh bằng đá vôi xếp mạch so le cùng đá dăm đầm chặt giữa các lưng vòm giúp triệt tiêu lực đẩy ngang giữa những nhịp vòm liền kề.",
          "mechanicsNoteEn": "Staggered limestone spandrel walls and compacted rubble fill over the arch haunches balance opposing horizontal thrusts between adjacent spans."
        },
        {
          "partId": "layer-05-flagged-roadway",
          "nameVi": "Mặt cầu lát phiến đá xanh cổ chịu tải trọng nặng",
          "nameEn": "Heavy-Load Flagstone Bridge Deck",
          "explodeOffset": [
            0,
            1.2,
            0
          ],
          "mechanicsNoteVi": "Phiến đá xanh dày lát khít theo độ dốc thoai thoải hai chiều về giữa cầu giúp thoát nước mặt nhanh và chịu tải trọng lớn lên tới hàng trăm tấn.",
          "mechanicsNoteEn": "Thick bluestone flagstones laid along a gentle central camber drain rainwater efficiently while distributing extreme concentrated rolling loads."
        },
        {
          "partId": "layer-06-marble-lion-balustrade",
          "nameVi": "281 trụ Hán Bạch Ngọc và 501 tượng sư tử đá",
          "nameEn": "281 White-Marble Posts and 501 Carved Stone Lions",
          "explodeOffset": [
            0,
            2.3,
            0
          ],
          "mechanicsNoteVi": "Bản lan can và 281 trụ Hán Bạch Ngọc ghép ngàm khóa liên tục dọc 266.5 m cầu, vừa bảo vệ người qua lại vừa tăng mô-men giữ biên mặt cầu.",
          "mechanicsNoteEn": "Mortised white-marble panels and 281 posts span the full 266.5 m deck length, securing pedestrians while providing continuous edge containment."
        },
        {
          "partId": "layer-07-stele-pavilion-mu-jiegou",
          "nameVi": "Đình bia Lư Câu Hiểu Nguyệt kết cấu Mu-jiegou",
          "nameEn": "Mu-jiegou Frame of the Lugou Dawn Moon Stele Pavilion",
          "explodeOffset": [
            0,
            3.4,
            0
          ],
          "mechanicsNoteVi": "Đình bia đầu cầu dựng khung gỗ Mu-jiegou bốn cột góc liên kết xà ngang và đấu củng 5 tầng, che chở tấm bia đá ngự bút của hoàng đế Càn Long.",
          "mechanicsNoteEn": "The bridgehead stele pavilion uses a four-column Mu-jiegou timber frame with tie beams and five-tier dougong brackets sheltering the imperial stele."
        },
        {
          "partId": "layer-08-xieshan-imperial-roof",
          "nameVi": "Mái Hiệt Sơn ngói lưu ly vàng đình bia",
          "nameEn": "Yellow Glazed-Tile Xieshan Pavilion Roof",
          "explodeOffset": [
            0,
            4.5,
            0
          ],
          "mechanicsNoteVi": "Hệ mái Hiệt Sơn độ cong cử chiết 1.48 và phi diêm 0.25 phủ ngói lưu ly vàng bảo vệ công trình khỏi tuyết mùa đông Hoa Bắc.",
          "mechanicsNoteEn": "The glazed-tile xieshan roof employs a 1.48 juzhe curve and 0.25 corner lift to shed heavy North China winter snow loads cleanly."
        }
      ]
    },
    {
      "id": "arch3d-19-wutingqiao",
      "packageId": "Goi-125",
      "groupVi": "Cầu Cổ Lịch Sử",
      "groupEn": "Historic Stone and Covered Bridges",
      "nameZh": "五亭桥",
      "traditionalZh": "五亭橋",
      "pinyin": "Wǔtíng Qiáo",
      "hanViet": "Ngũ Đình Kiều",
      "nameVi": "Cầu Ngũ Đình Dương Châu",
      "nameEn": "Five-Pavilion Bridge of Yangzhou",
      "dynasty": "Thanh (Càn Long, 1757)",
      "provinceId": "jiangsu",
      "dimensionsRealMeters": {
        "l": 55.3,
        "w": 17.0,
        "h": 12.2
      },
      "stageRadius": 36,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "marble",
        "roughness": 0.83,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 18.0,
        "d": 12.0,
        "baseH": 4.4,
        "bodyH": 3.5,
        "roofH": 3.8,
        "baysX": 5,
        "baysZ": 5,
        "doubleEave": true,
        "roofStyle": "cuanjian",
        "tileKind": "tile",
        "juzheCurve": 1.5,
        "feiyanLift": 0.31,
        "plaqueText": "莲花桥"
      },
      "dougongSpec": {
        "tiers": 5,
        "spacingMeters": 0.82,
        "bracketStyle": "qing-jiangnan-dougong",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.81,
        "clearcoat": 0,
        "postCount": 76,
        "motifVi": "Lan can đá trắng khắc họa tiết hoa sen, mây cuộn và trụ búp sen theo phong cách viên lâm Giang Nam",
        "motifEn": "White-stone balustrades carved with lotus petals, scrolling clouds, and lotus-bud finials in Jiangnan garden style"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-submerged-ashlar-base",
          "nameVi": "Đài móng đá hoa cương đáy hồ Sấu Tây Hồ",
          "nameEn": "Granite Footing Base in Slender West Lake",
          "explodeOffset": [
            0,
            -3.4,
            0
          ],
          "mechanicsNoteVi": "Móng bè đá khối kê trên hệ cọc gỗ thông ngâm nước đáy hồ Sấu Tây Hồ phân bổ tải trọng tập trung của 12 trụ cầu hình chữ H.",
          "mechanicsNoteEn": "Submerged pine piles and interlocking granite footing blocks distribute the concentrated vertical loads of the twelve H-shaped bridge piers."
        },
        {
          "partId": "layer-02-twelve-ashlar-piers",
          "nameVi": "12 khối trụ đá xanh xếp bậc mặt cắt chữ Công",
          "nameEn": "Twelve Stepped Bluestone Piers",
          "explodeOffset": [
            0,
            -2.3,
            0
          ],
          "mechanicsNoteVi": "Các trụ đá hoa cương xây giật cấp thu nhỏ dần lên cao vừa làm bệ đỡ vòm vừa tạo không gian cho 15 cửa vòm xuyên thông nhau.",
          "mechanicsNoteEn": "Twelve stepped granite piers taper upward to receive the arch springings while framing the intersecting passages of the fifteen vault openings."
        },
        {
          "partId": "layer-03-fifteen-interconnected-arches",
          "nameVi": "Hệ 15 lỗ vòm đá xuyên giao dọc ngang",
          "nameEn": "Fifteen Interconnected Longitudinal and Transverse Arches",
          "explodeOffset": [
            0,
            -1.2,
            0
          ],
          "mechanicsNoteVi": "Gồm 1 vòm lớn chính giữa rộng 7 m, 2 vòm vừa và 12 vòm nhỏ đục thông theo cả hai phương dọc ngang, giúp giảm trọng lượng bản thân và cho phép thuyền qua lại dễ dàng.",
          "mechanicsNoteEn": "One 7 m central arch, two medium arches, and twelve smaller cross-vaulted openings intersect longitudinally and transversely to cut dead weight and pass lake boats."
        },
        {
          "partId": "layer-04-deck-and-balustrade",
          "nameVi": "Mặt cầu hình chữ Công và lan can đá trắng chạm sen",
          "nameEn": "I-Shaped Stone Deck and Lotus-Carved Balustrade",
          "explodeOffset": [
            0,
            -0.1,
            0
          ],
          "mechanicsNoteVi": "Mặt cầu mở rộng ở hai đầu và khu vực trung tâm để tạo bệ đỡ vững cho 5 ngôi đình gỗ, bao quanh bằng lan can đá trắng chạm phù điêu hoa sen.",
          "mechanicsNoteEn": "The bridge deck flares at its center and four corners to form stable platforms for the five wooden pavilions, bordered by lotus-carved white-stone balustrades."
        },
        {
          "partId": "layer-05-five-pavilion-columns",
          "nameVi": "Hệ cột gỗ đỏ Mu-jiegou của 5 đình và hành lang nối",
          "nameEn": "Vermilion Mu-jiegou Columns of Five Pavilions and Corridors",
          "explodeOffset": [
            0,
            1.0,
            0
          ],
          "mechanicsNoteVi": "Cột gỗ sam sơn son liên kết mộng chốt với hành lang ngắn nối 4 đình góc vào đình trung tâm thành khung không gian liên hoàn chống xoắn.",
          "mechanicsNoteEn": "Vermilion fir columns join through mortise-and-tenon corridors linking the four corner pavilions to the central pavilion as one torsion-resistant spatial frame."
        },
        {
          "partId": "layer-06-dougong-and-ceiling",
          "nameVi": "Hệ đấu củng Thanh thức và trần tảo tỉnh chạm họa",
          "nameEn": "Qing Dougong Brackets and Painted Coffered Ceilings",
          "explodeOffset": [
            0,
            2.1,
            0
          ],
          "mechanicsNoteVi": "Đấu củng 5 tầng nhỏ gọn kiểu Giang Nam vươn đỡ mái hiên đôi, kết hợp hệ giằng trần tảo tỉnh khóa chặt đầu cột ở cả năm đình.",
          "mechanicsNoteEn": "Compact five-tier Jiangnan dougong brackets cantilever the double eaves while painted coffered ceilings act as horizontal diaphragms locking the column tops."
        },
        {
          "partId": "layer-07-lower-eave-corridors",
          "nameVi": "Mái hiên tầng dưới và hành lang nối vểnh góc",
          "nameEn": "Lower Double-Eave Skirt and Connecting Corridor Roofs",
          "explodeOffset": [
            0,
            3.2,
            0
          ],
          "mechanicsNoteVi": "Mái tầng dưới phủ ngói lưu ly vàng viền xanh nối liền các đình phụ, điều hướng nước mưa rơi xa khỏi chân cột gỗ trên mặt cầu.",
          "mechanicsNoteEn": "The lower yellow glazed-tile eave skirt with green trim connects the flanking pavilions and throws rainwater well clear of the timber column bases."
        },
        {
          "partId": "layer-08-cuanjian-golden-roofs",
          "nameVi": "Năm đỉnh mái Toàn Tiêm ngói lưu ly vàng chóp bầu hồ lô",
          "nameEn": "Five Yellow Glazed-Tile Cuanjian Pyramidal Roofs with Finials",
          "explodeOffset": [
            0,
            4.4,
            0
          ],
          "mechanicsNoteVi": "Năm mái Toàn Tiêm có độ cong cử chiết 1.50 và góc đao vểnh cao 0.31 tạo dáng hoa sen nở trên mặt nước, đỉnh gắn bầu hồ lô đồng chống sét.",
          "mechanicsNoteEn": "Five pyramidal cuanjian roofs with a 1.50 juzhe curve and dramatic 0.31 upturned eaves evoke a blooming lotus, each capped with a bronze gourd finial."
        }
      ]
    },
    {
      "id": "arch3d-20-hongqiao-fenghuang",
      "packageId": "Goi-125",
      "groupVi": "Cầu Cổ Lịch Sử",
      "groupEn": "Historic Stone and Covered Bridges",
      "nameZh": "凤凰虹桥",
      "traditionalZh": "鳳凰虹橋",
      "pinyin": "Fènghuáng Hóngqiáo",
      "hanViet": "Phượng Hoàng Hồng Kiều",
      "nameVi": "Cầu Phù Dung Phượng Hoàng",
      "nameEn": "Hongqiao Wind-and-Rain Bridge of Fenghuang",
      "dynasty": "Minh Hồng Vũ – Thanh Khang Hi (1368–1670)",
      "provinceId": "hunan",
      "dimensionsRealMeters": {
        "l": 99.8,
        "w": 8.5,
        "h": 15.2
      },
      "stageRadius": 38,
      "lightingPreset": "nocturne",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.87,
        "clearcoat": 0,
        "hasMarbleBalustrade": false,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 26.0,
        "d": 8.5,
        "baseH": 5.2,
        "bodyH": 5.8,
        "roofH": 3.4,
        "baysX": 9,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "slateTile",
        "juzheCurve": 1.49,
        "feiyanLift": 0.29,
        "plaqueText": "虹桥风雨楼"
      },
      "dougongSpec": {
        "tiers": 4,
        "spacingMeters": 0.85,
        "bracketStyle": "xiangxi-chuandou",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "wood",
        "roughness": 0.82,
        "clearcoat": 0,
        "postCount": 88,
        "motifVi": "Lan can gỗ sơn đỏ chấn song chữ Vạn và băng ghế nghỉ mỹ nhân kháo dọc hành lang tầng hai",
        "motifEn": "Red-lacquered wooden balustrades with wan-fret latticework and built-in bench railings along the second-floor corridor"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-bedrock-piers",
          "nameVi": "Móng trụ đá sa thạch đỏ neo trực tiếp vào nền đá sông Đà Giang",
          "nameEn": "Red Sandstone Piers Anchored to Tuojiang Bedrock",
          "explodeOffset": [
            0,
            -3.5,
            0
          ],
          "mechanicsNoteVi": "Hai trụ đá sa thạch đỏ cắt rãnh đặt trực tiếp lên tầng đá gốc đáy sông Đà Giang, mặt thượng lưu vát nhọn hình mũi thuyền chống lũ núi Tương Tây.",
          "mechanicsNoteEn": "Two red-sandstone piers seat directly onto Tuojiang River bedrock with pointed upstream cutwaters engineered to withstand Xiangxi mountain floods."
        },
        {
          "partId": "layer-02-three-stone-arches",
          "nameVi": "Ba nhịp vòm bán nguyệt đá sa thạch đỏ",
          "nameEn": "Three Red-Sandstone Semicircular Arch Spans",
          "explodeOffset": [
            0,
            -2.4,
            0
          ],
          "mechanicsNoteVi": "Ba vòm đá cuốn ghép nêm chịu lực nén lớn, tạo mặt bằng vững chắc để đỡ toàn bộ tải trọng nhà cầu gỗ hai tầng phía trên.",
          "mechanicsNoteEn": "Three semicircular voussoir arches carry heavy compressive loads to provide a rigid masonry platform for the two-story timber superstructure."
        },
        {
          "partId": "layer-03-bridge-deck-corridor",
          "nameVi": "Mặt cầu tầng một chia ba lối đi và dãy gian hàng",
          "nameEn": "First-Floor Tripartite Deck and Market Stalls",
          "explodeOffset": [
            0,
            -1.2,
            0
          ],
          "mechanicsNoteVi": "Mặt cầu lát đá xanh phân chia lối đi bộ ở giữa và hai dãy gian hàng gỗ hai bên, trọng lượng phân bố đối xứng qua trục dọc cầu.",
          "mechanicsNoteEn": "The flagstone lower deck arranges a central pedestrian aisle flanked by symmetrical wooden market bays to keep gravity loads centered on the arch rings."
        },
        {
          "partId": "layer-04-chuandou-level1-frame",
          "nameVi": "Khung gỗ Mu-jiegou kiểu Xuyên Đẩu tầng một",
          "nameEn": "First-Story Chuandou Mu-jiegou Timber Frame",
          "explodeOffset": [
            0,
            -0.1,
            0
          ],
          "mechanicsNoteVi": "Hệ cột gỗ sam xuyên suốt nhiều thanh xà ngang mỏng kiểu Xuyên Đẩu (chuandou) tạo mạng lưới ô chữ nhật cứng vững trước gió lùa dọc thung lũng sông.",
          "mechanicsNoteEn": "Fir columns pierced by multiple tie-beams in a chuandou Mu-jiegou network form a dense rectangular grid that resists lateral wind gusts down the river valley."
        },
        {
          "partId": "layer-05-upper-cantilever-gallery",
          "nameVi": "Tầng hai Tư Giác Lâu và hành lang gỗ vươn console",
          "nameEn": "Second-Floor Sijiaolou Viewing Gallery with Cantilevered Balconies",
          "explodeOffset": [
            0,
            1.0,
            0
          ],
          "mechanicsNoteVi": "Dầm sàn tầng hai vươn hẫng ra ngoài mép tường đá nhờ công-xôn gỗ tầng bậc, mở rộng không gian thưởng trà ngắm sông mà không tăng bề rộng móng trụ.",
          "mechanicsNoteEn": "Second-floor joists cantilever beyond the stone arch faces on stepped wooden brackets, widening the teahouse gallery without enlarging the river piers."
        },
        {
          "partId": "layer-06-lattice-windows-railings",
          "nameVi": "Cửa sổ hoa văn chạm lộng và lan can mỹ nhân kháo",
          "nameEn": "Carved Lattice Windows and Bench Railings",
          "explodeOffset": [
            0,
            2.1,
            0
          ],
          "mechanicsNoteVi": "Cửa sổ cánh gập bằng gỗ chạm lộng cho phép đóng kín chắn mưa bão hoặc mở thoáng giảm áp lực gió thổi xuyên qua tầng hai cầu Phong Vũ.",
          "mechanicsNoteEn": "Folding carved timber lattice shutters close against driving rain or open fully to relieve wind pressure across the upper wind-and-rain corridor."
        },
        {
          "partId": "layer-07-lower-eave-skirt",
          "nameVi": "Mái hiên tầng một ngói âm dương đen Tương Tây",
          "nameEn": "Lower Skirt Roof with Xiangxi Grey-Slate Tiles",
          "explodeOffset": [
            0,
            3.2,
            0
          ],
          "mechanicsNoteVi": "Lớp mái hiên vươn rộng che chắn trực tiếp cho hệ dầm sàn và kết cấu gỗ tầng dưới khỏi độ ẩm cao bốc lên từ sông Đà Giang.",
          "mechanicsNoteEn": "Deep lower eaves shield the timber floor beams and lower joinery from rain splash and rising mist off the Tuojiang River."
        },
        {
          "partId": "layer-08-double-xieshan-roof",
          "nameVi": "Mái Hiệt Sơn trùng thiềm góc đao vểnh cao",
          "nameEn": "Double-Eave Xieshan Roof with Sweeping Corner Eaves",
          "explodeOffset": [
            0,
            4.4,
            0
          ],
          "mechanicsNoteVi": "Mái Hiệt Sơn lợp ngói đá xám cong theo cử chiết 1.49 và góc phi diêm vểnh 0.29, kết hợp hệ giằng đỉnh mái tăng độ cứng dọc cho dãy cầu dài gần 100 m.",
          "mechanicsNoteEn": "The grey-slate double-eave xieshan roof features a 1.49 juzhe curve and 0.29 upturned corners, with continuous ridge purlins stiffening the nearly 100 m wooden superstructure."
        }
      ]
    },
    {
      "id": "arch3d-21-zixiaogong",
      "packageId": "Goi-126",
      "groupVi": "Đạo Quán & Thánh Tích",
      "groupEn": "Daoist Temples and Sacred Sanctuaries",
      "nameZh": "武当山紫霄宫",
      "traditionalZh": "武當山紫霄宮",
      "pinyin": "Wǔdāngshān Zǐxiāogōng",
      "hanViet": "Võ Đang Sơn Tử Tiêu Cung",
      "nameVi": "Tử Tiêu Cung Võ Đang Sơn",
      "nameEn": "Zixiao Palace of Mount Wudang",
      "dynasty": "Minh Vĩnh Lạc (1413)",
      "provinceId": "hubei",
      "dimensionsRealMeters": {
        "l": 29.9,
        "w": 12.0,
        "h": 18.3
      },
      "stageRadius": 40,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.86,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": true
      },
      "palaceHallSpec": {
        "w": 29.9,
        "d": 12.0,
        "baseH": 6.2,
        "bodyH": 5.9,
        "roofH": 6.2,
        "baysX": 5,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "wudian",
        "tileKind": "cobaltTile",
        "juzheCurve": 1.46,
        "feiyanLift": 0.27,
        "plaqueText": "紫霄大殿"
      },
      "dougongSpec": {
        "tiers": 7,
        "spacingMeters": 0.88,
        "bracketStyle": "ming-imperial-puzuo",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.84,
        "clearcoat": 0,
        "postCount": 108,
        "motifVi": "Lan can đá xanh ba tầng sùng đài khắc mây lành, đầu rồng thoát nước (ly thủ) và bậc thềm chạm phù điêu Đạo giáo",
        "motifEn": "Three-tiered bluestone terrace balustrades with auspicious cloud reliefs, carved dragon-head drainage spouts, and Daoist imperial stairways"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-mountain-retaining-terrace",
          "nameVi": "Ba tầng Sùng Đài đá xanh giật cấp men vách núi Triển Kỳ Phong",
          "nameEn": "Three-Tiered Retaining Stone Terrace on Zhanchi Peak",
          "explodeOffset": [
            0,
            -3.8,
            0
          ],
          "mechanicsNoteVi": "Ba tầng tường chắn đá xanh ghép khít men theo sườn dốc núi Võ Đang tạo mặt bằng nhân tạo rộng, bố trí rãnh thoát nước ngầm ngăn sạt lở đất đá.",
          "mechanicsNoteEn": "Three stepped bluestone retaining terraces carved into the slope of Mount Wudang create a level sanctuary platform with concealed sub-drainage channels against landslides."
        },
        {
          "partId": "layer-02-sumeru-pedestal-spouts",
          "nameVi": "Đế Tu Di đá chạm nổi và hệ đầu rồng thoát nước Ly Thủ",
          "nameEn": "Carved Stone Sumeru Pedestal and Dragon Drainage Spouts",
          "explodeOffset": [
            0,
            -2.6,
            0
          ],
          "mechanicsNoteVi": "Bệ Tu Di giật eo phân tán áp lực cột điện xuống nền sùng đài, gắn dãy đầu rồng đá vươn ra ngoài để đẩy nước mưa thoát xa tường chắn.",
          "mechanicsNoteEn": "The waisted stone Sumeru pedestal spreads hall column loads across the terrace while protruding dragon-head spouts cast roof runoff away from the retaining walls."
        },
        {
          "partId": "layer-03-red-masonry-enclosure",
          "nameVi": "Tường bao gạch nung sơn đỏ Chu Sa bao bọc hậu điện",
          "nameEn": "Cinnabar-Red Fired-Brick Enclosure Walls",
          "explodeOffset": [
            0,
            -1.4,
            0
          ],
          "mechanicsNoteVi": "Tường gạch dày xây bao ba mặt Đông, Tây, Bắc không chịu tải mái mà đóng vai trò chắn gió lạnh núi cao và chống ẩm cho khung gỗ nội điện.",
          "mechanicsNoteEn": "Thick fired-brick walls enclose the east, west, and north sides as non-load-bearing windbreaks shielding the interior timber frame from mountain drafts."
        },
        {
          "partId": "layer-04-nanmu-column-grid",
          "nameVi": "Hệ 36 cột gỗ Nam Mộc kết cấu Mu-jiegou",
          "nameEn": "Thirty-Six Nanmu Timber Columns in Mu-jiegou Grid",
          "explodeOffset": [
            0,
            -0.2,
            0
          ],
          "mechanicsNoteVi": "36 cột gỗ Nam Mộc đặt tự do trên tảng đá chân cột theo nguyên lý giảm chấn địa chấn, bố cục 5 gian rộng 3 gian sâu liên kết bằng xà vượt nhịp.",
          "mechanicsNoteEn": "Thirty-six nanmu timber columns rest unpinned on carved stone bases for seismic slip isolation, arranged in a 5-by-3 bay grid tied by spanning beams."
        },
        {
          "partId": "layer-05-tailiang-beam-frame",
          "nameVi": "Hệ vì kèo Đài Lương nâng đỡ hai tầng mái",
          "nameEn": "Tailiang Post-and-Beam Roof Truss System",
          "explodeOffset": [
            0,
            1.0,
            0
          ],
          "mechanicsNoteVi": "Các tầng dầm gỗ chồng giật cấp theo thức Đài Lương truyền tải trọng mái nặng xuống hàng cột trong và cột ngoài một cách cân bằng.",
          "mechanicsNoteEn": "Stepped tiers of horizontal beams in a tailiang post-and-beam frame transfer heavy glazed-roof loads evenly into the inner and outer column rings."
        },
        {
          "partId": "layer-06-ming-dougong-brackets",
          "nameVi": "Đấu củng Minh thức 7 tầng sơn thếp vàng",
          "nameEn": "Seven-Tier Ming Imperial Dougong Bracket Sets",
          "explodeOffset": [
            0,
            2.2,
            0
          ],
          "mechanicsNoteVi": "Đấu củng 7 tầng xếp đều bước 0.88 m đóng vai trò lò xo đàn hồi giảm lực cắt ngang và vươn đỡ độ đua mái lớn bảo vệ tường gỗ.",
          "mechanicsNoteEn": "Seven-tier Ming bracket sets spaced at 0.88 m act as flexible seismic dampers while cantilevering deep eaves that protect the timber colonnade."
        },
        {
          "partId": "layer-07-lower-cobalt-eaves",
          "nameVi": "Mái hiên tầng dưới ngói lưu ly xanh Khổng Tước",
          "nameEn": "Lower Double-Eave Skirt in Peacock-Blue Glazed Tiles",
          "explodeOffset": [
            0,
            3.4,
            0
          ],
          "mechanicsNoteVi": "Tầng mái dưới phủ ngói lưu ly xanh lam nung lửa lớn biểu trưng Đạo giáo hoàng gia nhà Minh, tách dòng nước mưa theo hai cấp để giảm tốc độ rơi.",
          "mechanicsNoteEn": "The lower eave skirt clad in imperial Ming peacock-blue glazed tiles breaks rainwater discharge into two stages to reduce splash erosion."
        },
        {
          "partId": "layer-08-wudian-cobalt-roof",
          "nameVi": "Mái Ổ Điện Trùng Thiềm ngói lưu ly xanh lam và kìm nóc rồng",
          "nameEn": "Double-Eave Cobalt Glazed-Tile Wudian Hip Roof with Dragon Finials",
          "explodeOffset": [
            0,
            4.7,
            0
          ],
          "mechanicsNoteVi": "Mái Ổ Điện độ cong cử chiết 1.46 và góc vểnh phi diêm 0.27 lợp ngói lưu ly xanh lam, đỉnh gắn cặp vẫn thú rồng gốm khóa chặt giao điểm đòn dông.",
          "mechanicsNoteEn": "The cobalt glazed-tile wudian hip roof follows a 1.46 juzhe profile with 0.27 corner lift, topped by glazed ceramic dragon ridge finials sealing the main ridge joints."
        }
      ]
    },
    {
      "id": "arch3d-22-houtumiao",
      "packageId": "Goi-126",
      "groupVi": "Đạo Quán & Thánh Tích",
      "groupEn": "Daoist Temples and Sacred Sanctuaries",
      "nameZh": "山西万荣后土庙",
      "traditionalZh": "山西萬榮后土廟",
      "pinyin": "Shānxī Wànróng Hòutǔmiào",
      "hanViet": "Sơn Tây Vạn Vinh Hậu Thổ Miếu",
      "nameVi": "Lăng Đạt Ma – Hậu Thổ Miếu Sơn Tây",
      "nameEn": "Houtu Temple and Qiufeng Tower of Shanxi",
      "dynasty": "Minh – Thanh Đồng Trị (1870)",
      "provinceId": "shanxi",
      "dimensionsRealMeters": {
        "l": 19.6,
        "w": 15.4,
        "h": 32.6
      },
      "stageRadius": 38,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.88,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 19.6,
        "d": 15.4,
        "baseH": 8.4,
        "bodyH": 12.2,
        "roofH": 6.8,
        "baysX": 5,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "tile",
        "juzheCurve": 1.48,
        "feiyanLift": 0.3,
        "plaqueText": "秋风楼"
      },
      "dougongSpec": {
        "tiers": 6,
        "spacingMeters": 0.86,
        "bracketStyle": "shanxi-mingqing-dougong",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.85,
        "clearcoat": 0,
        "postCount": 64,
        "motifVi": "Lan can đá xanh và gạch chạm hoa văn bát quái, mây cuộn cùng trụ đầu sư tử trên tầng đài Thu Phong Lâu",
        "motifEn": "Bluestone and carved-brick balustrades featuring trigram motifs, scrolling clouds, and lion-topped posts around the Qiufeng Tower terrace"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-loess-rammed-subbase",
          "nameVi": "Nền đất hoàng thổ đầm nện và chân móng đá bờ sông Hoàng Hà",
          "nameEn": "Compacted Loess Subbase and Yellow River Bank Stone Footings",
          "explodeOffset": [
            0,
            -3.8,
            0
          ],
          "mechanicsNoteVi": "Đầm nện nhiều lớp đất hoàng thổ trộn vôi kết hợp đá hộc nhằm nâng cao cốt nền phía trên mực nước lũ sông Hoàng Hà tại vùng hợp lưu Phần Hà.",
          "mechanicsNoteEn": "Lime-stabilized compacted loess layers and stone footings elevate the temple base above historic flood levels near the Fen and Yellow River confluence."
        },
        {
          "partId": "layer-02-arched-brick-podium",
          "nameVi": "Đài gạch xanh cao 8.4 m trổ hai cổng vòm chữ Thập",
          "nameEn": "8.4 m Grey-Brick Podium with Cruciform Vaulted Passages",
          "explodeOffset": [
            0,
            -2.6,
            0
          ],
          "mechanicsNoteVi": "Khối đài gạch xanh đồ sộ có hai lối đi vòm cuốn giao nhau ở tầng trệt giúp truyền tải trọng lầu gỗ cao 32.6 m xuống bốn trụ góc đặc chắc.",
          "mechanicsNoteEn": "The massive grey-brick podium contains intersecting vaulted passages at ground level, channeling the weight of the 32.6 m tower into four solid corner masonry piers."
        },
        {
          "partId": "layer-03-stele-vault-chamber",
          "nameVi": "Phòng bia đá Thu Phong Từ thời Nguyên",
          "nameEn": "Yuan-Dynasty Qiufengci Stone Stele Chamber",
          "explodeOffset": [
            0,
            -1.4,
            0
          ],
          "mechanicsNoteVi": "Lõi tường gạch cuốn vòm bên trong tầng đài vừa tạo phòng trưng bày bia khắc bài Thu Phong Từ của Hán Vũ Đế vừa tăng độ cứng lõi chống gió ngang.",
          "mechanicsNoteEn": "An interior brick vault houses the stone stele inscribed with Emperor Wu of Han's Ode to the Autumn Wind while acting as a stiff central shear core."
        },
        {
          "partId": "layer-04-tiered-timber-core",
          "nameVi": "Khung cột gỗ Mu-jiegou ba tầng giật vào trong",
          "nameEn": "Three-Story Stepped-Back Mu-jiegou Timber Core",
          "explodeOffset": [
            0,
            -0.2,
            0
          ],
          "mechanicsNoteVi": "Mỗi tầng lầu thu hẹp bước cột vào phía trong theo hình chóp cụt, hạ thấp trọng tâm tổng thể để công trình 3 tầng đứng vững trước địa chấn vùng Sơn Tây.",
          "mechanicsNoteEn": "Each upper story steps its column perimeter inward in a tapered profile, lowering the center of gravity to stabilize the three-story tower against Shanxi earthquakes."
        },
        {
          "partId": "layer-05-peristyle-veranda",
          "nameVi": "Hành lang gỗ bao quanh và lan can chạm lộng",
          "nameEn": "Wrap-Around Timber Verandas and Fretwork Balustrades",
          "explodeOffset": [
            0,
            1.0,
            0
          ],
          "mechanicsNoteVi": "Hành lang vây quanh mỗi tầng nối liền với cột lõi bằng hệ dầm xuyên tâm, vừa làm lối dạo ngắm sông Hoàng Hà vừa tăng mô-men kháng lật.",
          "mechanicsNoteEn": "Perimeter verandas tie back into the inner column core via radial floor beams, providing Yellow River viewing galleries while widening the stabilizing base."
        },
        {
          "partId": "layer-06-shanxi-dougong-brackets",
          "nameVi": "Hệ đấu củng Sơn Tây 6 tầng dày đặc nhiều lớp",
          "nameEn": "Dense Six-Tier Shanxi Dougong Bracket Belts",
          "explodeOffset": [
            0,
            2.2,
            0
          ],
          "mechanicsNoteVi": "Đấu củng 6 tầng chạm khắc tinh xảo chạy vòng quanh dưới cả ba tầng mái, đỡ độ vươn mái sâu và phân tán ứng suất tập trung tại đầu cột.",
          "mechanicsNoteEn": "Elaborate six-tier dougong bracket belts encircle all three roof levels, supporting deep cantilevered eaves and dispersing concentrated stresses at the column heads."
        },
        {
          "partId": "layer-07-glazed-lower-skirts",
          "nameVi": "Hai tầng mái hiên phụ ngói lưu ly xanh lục viền vàng",
          "nameEn": "Lower Double-Eave Skirts in Green-and-Yellow Glazed Tiles",
          "explodeOffset": [
            0,
            3.4,
            0
          ],
          "mechanicsNoteVi": "Mái hiên phủ ngói lưu ly xanh lục điểm viền vàng đặc trưng nghề gốm lưu ly Sơn Tây thời Minh Thanh, chống thấm nước và rêu mốc hiệu quả.",
          "mechanicsNoteEn": "Lower eave skirts clad in Ming-Qing Shanxi emerald-green glazed tiles with yellow borders provide an impervious waterproof skin against weathering."
        },
        {
          "partId": "layer-08-xieshan-cross-roof",
          "nameVi": "Mái Hiệt Sơn chữ Thập ngói lưu ly xanh vàng và bờ nóc chạm rồng",
          "nameEn": "Cruciform Green-and-Yellow Glazed Xieshan Roof with Dragon Ridges",
          "explodeOffset": [
            0,
            4.7,
            0
          ],
          "mechanicsNoteVi": "Mái Hiệt Sơn giao nhau hình chữ Thập có cử chiết 1.48 và phi diêm 0.30, trang trí bờ nóc gốm lưu ly chạm rồng phượng tăng trọng lượng khóa ngói góc.",
          "mechanicsNoteEn": "The cruciform xieshan roof combines a 1.48 juzhe curve and 0.30 corner lift, weighted along its ridges by polychrome glazed ceramic dragon and phoenix ornaments."
        }
      ]
    },
    {
      "id": "arch3d-23-kuiwenge-qufu",
      "packageId": "Goi-126",
      "groupVi": "Đạo Quán & Thánh Tích",
      "groupEn": "Daoist Temples and Sacred Sanctuaries",
      "nameZh": "曲阜孔庙奎文阁",
      "traditionalZh": "曲阜孔廟奎文閣",
      "pinyin": "Qūfù Kǒngmiào Kuíwéngé",
      "hanViet": "Khúc Phụ Khổng Miếu Khuê Văn Các",
      "nameVi": "Khuê Văn Các Khúc Phụ",
      "nameEn": "Kuiwen Pavilion of Qufu Confucius Temple",
      "dynasty": "Kim Minh Xương (1191) – Minh Hoằng Trị (1500)",
      "provinceId": "shandong",
      "dimensionsRealMeters": {
        "l": 30.1,
        "w": 17.62,
        "h": 23.35
      },
      "stageRadius": 40,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.85,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 30.1,
        "d": 17.62,
        "baseH": 2.4,
        "bodyH": 14.5,
        "roofH": 6.45,
        "baysX": 7,
        "baysZ": 5,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "tile",
        "juzheCurve": 1.47,
        "feiyanLift": 0.26,
        "plaqueText": "奎文阁"
      },
      "dougongSpec": {
        "tiers": 6,
        "spacingMeters": 0.9,
        "bracketStyle": "jin-ming-hybrid-puzuo",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.83,
        "clearcoat": 0,
        "postCount": 72,
        "motifVi": "Bậc đá xanh và lan can đá chạm hoa văn cuốn thư, mây lành xung quanh bệ các tàng thư",
        "motifEn": "Bluestone steps and balustrades carved with scroll motifs and auspicious clouds encircling the imperial library podium"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-stone-podium-plinth",
          "nameVi": "Đài nền đá xanh và tảng kê cột chống ẩm thư khố",
          "nameEn": "Bluestone Podium and Damp-Proof Column Plinths",
          "explodeOffset": [
            0,
            -3.6,
            0
          ],
          "mechanicsNoteVi": "Đài đá cao 2.4 m xây mạch khít bằng đá xanh Sơn Đông cách ly toàn bộ kết cấu gỗ và kho kinh thư hoàng gia khỏi hơi ẩm mặt đất.",
          "mechanicsNoteEn": "A 2.4 m tight-jointed Shandong bluestone podium isolates the timber superstructure and imperial book archives from ground moisture."
        },
        {
          "partId": "layer-02-outer-inner-columns",
          "nameVi": "Hệ cột gỗ Mu-jiegou 7 gian rộng 5 gian sâu hoàn toàn không đinh sắt",
          "nameEn": "Nail-Free 7-by-5 Bay Mu-jiegou Timber Column Grid",
          "explodeOffset": [
            0,
            -2.4,
            0
          ],
          "mechanicsNoteVi": "Toàn bộ khung gỗ dựng hoàn toàn bằng mộng chốt không dùng một chiếc đinh sắt nào, gồm hai vòng cột trong và cột ngoài liên kết xà ngang chắc chắn.",
          "mechanicsNoteEn": "The entire 7-by-5 bay timber skeleton uses purely mortise-and-tenon joinery without a single iron nail, pairing concentric inner and outer column rings."
        },
        {
          "partId": "layer-03-hidden-mezzanine-bracing",
          "nameVi": "Hai tầng gác ngầm Ám Tầng (Minh Tam Ám Nhị)",
          "nameEn": "Two Hidden Mezzanine Bracing Floors (Three Visible, Two Hidden)",
          "explodeOffset": [
            0,
            -1.2,
            0
          ],
          "mechanicsNoteVi": "Bên ngoài trông như 3 tầng nhưng bên trong bố trí xen kẽ 2 tầng gác ngầm chứa hệ giằng chéo và dầm tăng cứng, giúp công trình chịu được trận động đất Đàm Thành năm 1668.",
          "mechanicsNoteEn": "Appearing three-storied outside, the pavilion conceals two structural mezzanine levels packed with diagonal braces and stiffening girders that survived the 1668 Tancheng earthquake."
        },
        {
          "partId": "layer-04-timber-floor-diaphragms",
          "nameVi": "Sàn gỗ dày và cầu thang nội bộ lưu trữ ngự thư",
          "nameEn": "Heavy Timber Floor Diaphragms and Archive Galleries",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Các bản sàn gỗ ghép ngàm âm dương đóng vai trò màng cứng ngang truyền đều lực động đất giữa các khung cột, đồng thời tạo mặt bằng khô ráo cất giữ sách quý.",
          "mechanicsNoteEn": "Tongue-and-groove timber floor decks function as rigid horizontal diaphragms equalizing seismic shear across the column bays while providing dry book-storage floors."
        },
        {
          "partId": "layer-05-lattice-cladding-walls",
          "nameVi": "Tường gạch xám tầng trệt và vách cửa gỗ thông gió tầng trên",
          "nameEn": "Ground-Floor Grey-Brick Walls and Upper Ventilated Timber Screens",
          "explodeOffset": [
            0,
            1.1,
            0
          ],
          "mechanicsNoteVi": "Tầng dưới xây tường gạch xám chống cháy và chắn ẩm, các tầng trên lắp vách gỗ cửa chớp điều hòa lưu thông không khí bảo quản giấy cổ.",
          "mechanicsNoteEn": "Fire-resistant grey-brick walls enclose the ground story while upper timber louver screens regulate airflow to preserve archival paper manuscripts."
        },
        {
          "partId": "layer-06-four-tier-dougong-belts",
          "nameVi": "Bốn vòng đấu củng Minh thức đỡ bốn tầng mái hiên",
          "nameEn": "Four Rings of Ming-Era Dougong Bracket Sets",
          "explodeOffset": [
            0,
            2.3,
            0
          ],
          "mechanicsNoteVi": "Bốn tầng đấu củng xếp bước 0.90 m tạo cơ chế tiêu tán năng lượng ma sát giữa các khối gỗ khi xảy ra rung chấn, giữ cho chiều cao 23.35 m không bị xô lệch.",
          "mechanicsNoteEn": "Four stacked rings of dougong brackets spaced at 0.90 m dissipate seismic energy through controlled timber friction across the 23.35 m height."
        },
        {
          "partId": "layer-07-triple-lower-eaves",
          "nameVi": "Ba tầng mái hiên phụ bao quanh (Tứ Trùng Thiềm)",
          "nameEn": "Three Lower Overhanging Eave Skirts",
          "explodeOffset": [
            0,
            3.5,
            0
          ],
          "mechanicsNoteVi": "Ba lớp mái hiên nối tiếp vươn rộng ra ngoài thân tường tạo bóng râm sâu, ngăn nước mưa tạt vào tầng gỗ và che giấu khéo léo hai tầng gác ngầm bên trong.",
          "mechanicsNoteEn": "Three stacked lower eave skirts project outward to block driving rain from the wooden walls while visually concealing the two structural mezzanine floors."
        },
        {
          "partId": "layer-08-yellow-xieshan-crown",
          "nameVi": "Mái Hiệt Sơn tầng đỉnh ngói lưu ly vàng hoàng gia",
          "nameEn": "Top Imperial Yellow Glazed-Tile Xieshan Roof",
          "explodeOffset": [
            0,
            4.8,
            0
          ],
          "mechanicsNoteVi": "Tầng mái thứ tư kiểu Hiệt Sơn có độ cong cử chiết 1.47 và góc phi diêm 0.26, phủ ngói lưu ly vàng biểu thị quy chế tàng thư hoàng gia nhà Minh.",
          "mechanicsNoteEn": "The fourth-tier imperial yellow glazed-tile xieshan roof follows a 1.47 juzhe curve and 0.26 corner lift, denoting Ming court patronage of the Confucius Temple library."
        }
      ]
    },
    {
      "id": "arch3d-24-dachengdian",
      "packageId": "Goi-126",
      "groupVi": "Đạo Quán & Thánh Tích",
      "groupEn": "Daoist Temples and Sacred Sanctuaries",
      "nameZh": "曲阜孔庙大成殿",
      "traditionalZh": "曲阜孔廟大成殿",
      "pinyin": "Qūfù Kǒngmiào Dàchéngdiàn",
      "hanViet": "Khúc Phụ Khổng Miếu Đại Thành Điện",
      "nameVi": "Đại Thành Điện Khổng Miếu",
      "nameEn": "Dacheng Hall of Qufu Confucius Temple",
      "dynasty": "Thanh Ung Chính (1724–1730)",
      "provinceId": "shandong",
      "dimensionsRealMeters": {
        "l": 45.78,
        "w": 24.89,
        "h": 24.8
      },
      "stageRadius": 46,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "marble",
        "roughness": 0.82,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": true
      },
      "palaceHallSpec": {
        "w": 45.78,
        "d": 24.89,
        "baseH": 2.6,
        "bodyH": 11.4,
        "roofH": 10.8,
        "baysX": 9,
        "baysZ": 5,
        "doubleEave": true,
        "roofStyle": "wudian",
        "tileKind": "tile",
        "juzheCurve": 1.46,
        "feiyanLift": 0.28,
        "plaqueText": "大成殿"
      },
      "dougongSpec": {
        "tiers": 7,
        "spacingMeters": 0.92,
        "bracketStyle": "qing-imperial-wudian",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "marble",
        "roughness": 0.8,
        "clearcoat": 0,
        "postCount": 144,
        "motifVi": "Lan can đá trắng hai tầng bệ Tu Di chạm mây lành, đầu rồng thoát nước và bệ Đan Bệ khắc song long chầu nguyệt",
        "motifEn": "Two-tiered white-marble Sumeru terrace balustrades with cloud reliefs, dragon drainage spouts, and a central imperial ramp carved with twin dragons"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-double-marble-terrace",
          "nameVi": "Hai tầng bệ Tu Di đá cẩm thạch trắng và sân Lộ Đài tế lễ",
          "nameEn": "Two-Tiered White-Marble Sumeru Terrace and Ritual Apron",
          "explodeOffset": [
            0,
            -3.8,
            0
          ],
          "mechanicsNoteVi": "Hai tầng đài đá trắng rộng rãi nâng cốt điện lên 2.6 m, kết hợp sân Lộ Đài phía trước tạo mặt bằng phân tải đồng đều cho 9 gian đại điện.",
          "mechanicsNoteEn": "A two-tiered white-marble Sumeru terrace raises the sanctuary 2.6 m and connects to the front ritual apron, evenly spreading the load of the nine-bay hall."
        },
        {
          "partId": "layer-02-ten-dragon-stone-columns",
          "nameVi": "10 cột đá tiền hiên nguyên khối chạm sâu rồng quấn mây nổi 3D",
          "nameEn": "Ten Monolithic Front-Veranda Deep-Relief Dragon Stone Columns",
          "explodeOffset": [
            0,
            -2.5,
            0
          ],
          "mechanicsNoteVi": "Mười cột đá vôi nguyên khối cao 5.98 m, đường kính 0.81 m chạm thâm phù điêu rồng cuộn mây vờn ngọc 3D; lõi đá nguyên khối chịu nén trực tiếp từ hàng hiên trước mà không bị mối mọt.",
          "mechanicsNoteEn": "Ten monolithic limestone front columns stand 5.98 m tall and 0.81 m wide with deeply undercut 3D coiled dragon-and-cloud reliefs, carrying front-eave compression without decay."
        },
        {
          "partId": "layer-03-perimeter-stone-columns",
          "nameVi": "18 cột đá bát giác ba mặt hông và hậu hiên chạm hoa văn rồng",
          "nameEn": "Eighteen Octagonal Side and Rear Carved Stone Columns",
          "explodeOffset": [
            0,
            -1.3,
            0
          ],
          "mechanicsNoteVi": "18 cột đá bát giác vây quanh hai bên và phía sau hợp cùng 10 cột tiền hiên thành 28 cột đá chu vi, tạo vành đai chịu lực ngoài bền vững hàng thế kỷ.",
          "mechanicsNoteEn": "Eighteen octagonal carved stone columns along the sides and rear combine with the ten front dragon columns into a 28-column stone perimeter ring."
        },
        {
          "partId": "layer-04-interior-nanmu-columns",
          "nameVi": "Hệ cột gỗ kim trụ Mu-jiegou 9 gian rộng 5 gian sâu nội điện",
          "nameEn": "Interior Nine-by-Five Bay Mu-jiegou Golden Timber Columns",
          "explodeOffset": [
            0,
            -0.1,
            0
          ],
          "mechanicsNoteVi": "Hàng cột gỗ kim trụ cỡ lớn bên trong nối với vành cột đá ngoài bằng hệ dầm vượt nhịp lớn, hình thành không gian thờ Khổng Tử thông thoáng không vướng tầm nhìn.",
          "mechanicsNoteEn": "Massive interior timber golden columns tie to the outer stone colonnade via long-span beams, creating a lofty ceremonial sanctuary for the Confucius shrine."
        },
        {
          "partId": "layer-05-imperial-tailiang-truss",
          "nameVi": "Hệ vì kèo Đài Lương quy chế hoàng cung Thanh thức",
          "nameEn": "Qing Imperial Tailiang Post-and-Beam Roof Framing",
          "explodeOffset": [
            0,
            1.1,
            0
          ],
          "mechanicsNoteVi": "Hệ dầm chín bước xà gồ xếp chồng chuẩn mực theo Công Trình Tác Pháp Tắc Lệ thời Ung Chính truyền trọng lượng mái Ổ Điện xuống hai vòng cột trong ngoài.",
          "mechanicsNoteEn": "A nine-purlin tailiang beam assembly built to Yongzheng-era imperial manual standards channels the massive wudian roof load into the inner and outer column rings."
        },
        {
          "partId": "layer-06-double-eave-dougong",
          "nameVi": "Hai tầng đấu củng hoàng gia 7 tầng sơn hòa tỷ thếp vàng",
          "nameEn": "Double-Tier Seven-Step Imperial Dougong Brackets",
          "explodeOffset": [
            0,
            2.3,
            0
          ],
          "mechanicsNoteVi": "Đấu củng 7 tầng dày đặc ở cả mái dưới và mái trên bước 0.92 m giữ cân bằng mô-men vươn mái lớn và hấp thụ dao động ngang cho công trình dài 45.78 m.",
          "mechanicsNoteEn": "Dense seven-tier imperial dougong sets at 0.92 m intervals along both upper and lower eaves balance deep roof overhangs and damp lateral sway across the 45.78 m facade."
        },
        {
          "partId": "layer-07-lower-wudian-eaves",
          "nameVi": "Mái hiên tầng dưới Trùng Thiềm ngói lưu ly vàng hoàng gia",
          "nameEn": "Lower Double-Eave Skirt in Imperial Yellow Glazed Tiles",
          "explodeOffset": [
            0,
            3.5,
            0
          ],
          "mechanicsNoteVi": "Lớp mái hiên dưới phủ ngói lưu ly vàng vươn sâu che mưa nắng cho toàn bộ 10 cột đá chạm rồng nổi 3D ở tiền hiên và hàng cửa gỗ sơn son.",
          "mechanicsNoteEn": "The deep yellow glazed-tile lower eave skirt shields the ten 3D-carved front dragon stone columns and vermilion lattice doors from direct rain and sun."
        },
        {
          "partId": "layer-08-upper-wudian-roof",
          "nameVi": "Mái Ổ Điện Trùng Thiềm 9 gian ngói lưu ly vàng và kìm nóc rồng",
          "nameEn": "Nine-Bay Double-Eave Yellow Glazed-Tile Wudian Hip Roof",
          "explodeOffset": [
            0,
            4.9,
            0
          ],
          "mechanicsNoteVi": "Mái Ổ Điện cấp bậc cao nhất có độ cong cử chiết 1.46 và góc phi diêm 0.28, bốn bờ mái đổ dốc đều về bốn phía kết hợp đầu kìm nóc rồng khóa đỉnh mái.",
          "mechanicsNoteEn": "The highest-rank double-eave wudian hip roof employs a 1.46 juzhe curve and 0.28 corner lift, sloping evenly on all four sides beneath glazed dragon ridge finials."
        }
      ]
    },
    {
      "id": "arch3d-25-tianyige",
      "packageId": "Goi-127",
      "groupVi": "Dân Cư Cổ & Tạng Thư Lâu",
      "groupEn": "Historic Residences and Private Libraries",
      "nameZh": "天一阁",
      "traditionalZh": "天一閣",
      "pinyin": "Tiānyī Gé",
      "hanViet": "Thiên Nhất Các",
      "nameVi": "Thiên Nhất Các Ninh Ba",
      "nameEn": "Tianyi Pavilion Library of Ningbo",
      "dynasty": "Minh (1561)",
      "provinceId": "zhejiang",
      "dimensionsRealMeters": {
        "l": 18.8,
        "w": 11.4,
        "h": 8.5
      },
      "stageRadius": 28,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.86,
        "clearcoat": 0,
        "hasMarbleBalustrade": false,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 18.8,
        "d": 11.4,
        "baseH": 0.9,
        "bodyH": 5.1,
        "roofH": 2.5,
        "baysX": 6,
        "baysZ": 3,
        "doubleEave": false,
        "roofStyle": "gable",
        "tileKind": "slateTile",
        "juzheCurve": 1.46,
        "feiyanLift": 0.19,
        "plaqueText": "天一阁"
      },
      "dougongSpec": {
        "tiers": 3,
        "spacingMeters": 0.85,
        "bracketStyle": "ming-jiangnan-chuandou",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "greyBrick",
        "roughness": 0.84,
        "clearcoat": 0,
        "postCount": 24,
        "motifVi": "Lan can gỗ chấn song thẳng kết hợp trụ gạch xám Giang Nam tối giản",
        "motifEn": "Minimalist Jiangnan vertical wooden spindles paired with grey brick piers"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-dampproof-plinth",
          "nameVi": "Nền đá xanh kê cao chống ẩm và rãnh thoát nước",
          "nameEn": "Elevated Bluestone Damp-Proof Plinth and Drainage Trench",
          "explodeOffset": [
            0,
            -2.4,
            0
          ],
          "mechanicsNoteVi": "Đài nền lát đá xanh Ninh Ba cao 0,9 m kết hợp rãnh thoát nước ngầm giúp cắt đứt hiện tượng mao dẫn hơi ẩm từ đất bùn Giang Nam, giữ độ ẩm tầng trệt ổn định cho kho mộc bản.",
          "mechanicsNoteEn": "A 0.9 m Ningbo bluestone plinth with perimeter sub-surface drainage channels breaks capillary ground moisture rising from damp Jiangnan soil, stabilizing ground-floor humidity for woodblock archives."
        },
        {
          "partId": "layer-02-firebreak-pond",
          "nameVi": "Hồ Thiên Nhất Trì và tường chắn lửa gạch xám",
          "nameEn": "Tianyi Fire-Suppression Pond and Grey-Brick Firewall",
          "explodeOffset": [
            0,
            -1.5,
            4.2
          ],
          "mechanicsNoteVi": "Hồ nước đào ngay trước hiên theo điển cố Thiên Nhất sinh thủy cung cấp nguồn nước chữa cháy tại chỗ, kết hợp tường gạch xám dày 42 cm ngăn bức xạ nhiệt lan từ khu dân cư lân cận.",
          "mechanicsNoteEn": "Excavated directly in front of the facade under the Heaven One Generates Water principle, the pond supplies immediate firefighting water while 42 cm grey-brick perimeter walls block radiant heat from adjacent houses."
        },
        {
          "partId": "layer-03-six-bay-ground",
          "nameVi": "Mặt bằng tầng một 6 gian mở thông thoáng",
          "nameEn": "Six-Bay Ventilated Ground-Floor Structural Grid",
          "explodeOffset": [
            0,
            -0.6,
            0
          ],
          "mechanicsNoteVi": "Tầng dưới chia 6 gian ngang nhưng bố trí khoảng trống đệm để không khí đối lưu tự nhiên quanh chân cột gỗ sam, hạn chế nấm mốc và mối mọt tấn công kết cấu chịu lực chính.",
          "mechanicsNoteEn": "Divided into six transverse bays, the ground level acts as an open thermal buffer allowing cross-ventilation around cedar column bases to prevent fungal decay and termite damage."
        },
        {
          "partId": "layer-04-chuandou-frame",
          "nameVi": "Khung gỗ Xuyên Đẩu mộng Mu-jiegou hai tầng",
          "nameEn": "Two-Story Chuandou Timber Frame with Mu-jiegou Joinery",
          "explodeOffset": [
            0,
            0.5,
            0
          ],
          "mechanicsNoteVi": "Hệ cột gỗ sam cắm thẳng từ nền lên xà gồ mái, liên kết bằng các thanh xuyên ngang qua lỗ mộng Mu-jiegou không dùng đinh sắt, phân tán đều tải trọng kệ sách nặng trên tầng hai.",
          "mechanicsNoteEn": "Full-height cedar columns run continuously from plinth to roof purlins, locked by transverse tie-beams through iron-free Mu-jiegou mortise-and-tenon joints that distribute heavy upper-floor bookrack loads."
        },
        {
          "partId": "layer-05-single-bay-vault",
          "nameVi": "Tầng hai hợp nhất thành 1 đại gian tàng thư",
          "nameEn": "Unified Single-Bay Upper Book Vault",
          "explodeOffset": [
            0,
            1.8,
            0
          ],
          "mechanicsNoteVi": "Theo quẻ Dịch Lục thành chi, tầng hai tháo bỏ vách ngăn để hợp thành 1 không gian thông suốt đặt tủ sách kê cách tường và cách sàn, tạo hành lang khí động học chống ẩm đồng đều.",
          "mechanicsNoteEn": "Following the I Ching principle of six below and one above, internal partitions are omitted on the second floor so freestanding book cabinets sit away from walls and floorboards for uniform airflow."
        },
        {
          "partId": "layer-06-gable-firewall",
          "nameVi": "Tường hồi Phong Hỏa gạch xám đầu ngựa",
          "nameEn": "Stepped Grey-Brick Matouqiang Gable Firewalls",
          "explodeOffset": [
            3.8,
            2.2,
            0
          ],
          "mechanicsNoteVi": "Hai tường đầu hồi xây vượt cao hơn mặt mái ngói âm dương, vữa vôi cát trộn vỏ sò bám chắc giúp chặn tàn lửa bay ngang trong gió bão duyên hải Chiết Giang.",
          "mechanicsNoteEn": "Both gable walls rise above the roof plane using lime-shell mortar and grey brick to block airborne embers driven by coastal Zhejiang winds."
        },
        {
          "partId": "layer-07-juzhe-gable-roof",
          "nameVi": "Mái hai dốc ngói xám độ cong Cử Chiết 1,46",
          "nameEn": "Gable Slate-Tile Roof with 1.46 Juzhe Curvature",
          "explodeOffset": [
            0,
            3.6,
            0
          ],
          "mechanicsNoteVi": "Mái ngói xám bản nhỏ xếp dày tạo lớp đệm không khí cách nhiệt, độ cong Cử Chiết 1,46 và đuôi mái nâng 0,19 đẩy nước mưa xa khỏi cửa gỗ chớp lật tầng hai.",
          "mechanicsNoteEn": "Dense small-format grey slate tiles form an insulating thermal air pocket, while the 1.46 Juzhe curvature and 0.19 eave lift throw heavy rainwater well clear of the upper louvered shutters."
        }
      ]
    },
    {
      "id": "arch3d-26-wangjiadayuan",
      "packageId": "Goi-127",
      "groupVi": "Dân Cư Cổ & Tạng Thư Lâu",
      "groupEn": "Historic Residences and Private Libraries",
      "nameZh": "王家大院",
      "traditionalZh": "王家大院",
      "pinyin": "Wángjiā Dàyuàn",
      "hanViet": "Vương Gia Đại Viện",
      "nameVi": "Vương Gia Đại Viện Sơn Tây",
      "nameEn": "Wang Family Grand Courtyard of Shanxi",
      "dynasty": "Thanh (1762–1811)",
      "provinceId": "shanxi",
      "dimensionsRealMeters": {
        "l": 158.0,
        "w": 158.0,
        "h": 14.2
      },
      "stageRadius": 42,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.88,
        "clearcoat": 0,
        "hasMarbleBalustrade": false,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 22.0,
        "d": 14.0,
        "baseH": 2.4,
        "bodyH": 7.6,
        "roofH": 4.2,
        "baysX": 5,
        "baysZ": 3,
        "doubleEave": false,
        "roofStyle": "gable",
        "tileKind": "slateTile",
        "juzheCurve": 1.47,
        "feiyanLift": 0.17,
        "plaqueText": "王家大院"
      },
      "dougongSpec": {
        "tiers": 3,
        "spacingMeters": 0.9,
        "bracketStyle": "qing-shanxi-hybrid",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "greyBrick",
        "roughness": 0.86,
        "clearcoat": 0,
        "postCount": 36,
        "motifVi": "Tường chắn đá chạm nổi hoa văn cát tường kết hợp gạch xám chạm khắc Tam Điêu Sơn Tây",
        "motifEn": "Carved auspicious bluestone parapets paired with Shanxi Three-Carvings grey-brick friezes"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-loess-terrace",
          "nameVi": "Nền bậc thang tựa sườn núi hoàng thổ Linh Thạch",
          "nameEn": "Stepped Loess-Hillside Retaining Foundation of Lingshi",
          "explodeOffset": [
            0,
            -2.8,
            0
          ],
          "mechanicsNoteVi": "Toàn bộ quần thể 25.000 m² đặt trên sườn dốc Bắc cao Nam thấp, gia cố bằng tường chắn đá tảng dày 1,8 m khóa chặt địa tầng hoàng thổ chống trượt lở khi mưa lớn.",
          "mechanicsNoteEn": "The 25,000-square-meter complex steps up a north-high, south-low hillside stabilized by 1.8 m ashlar retaining walls that anchor the loess strata against heavy-rain slope failure."
        },
        {
          "partId": "layer-02-fortified-perimeter",
          "nameVi": "Thành bao gạch xám khép kín cao 10 mét",
          "nameEn": "Ten-Meter Enclosed Grey-Brick Fortress Perimeter Wall",
          "explodeOffset": [
            0,
            -1.4,
            4.5
          ],
          "mechanicsNoteVi": "Lớp tường thành ngoài xây gạch xám nung già theo kỹ thuật thu chân đế mở rộng (thu phân), mặt ngoài không trổ cửa sổ để triệt tiêu điểm đột nhập và chắn gió lạnh cao nguyên Hoàng Thổ.",
          "mechanicsNoteEn": "Battered outer walls of high-fired grey brick taper upward without exterior windows, eliminating breach points while shielding inner courtyards from freezing Loess Plateau winter gales."
        },
        {
          "partId": "layer-03-yaodong-vaults",
          "nameVi": "Hệ vòm gạch Diêu Động tầng trệt chịu tải kép",
          "nameEn": "Ground-Level Masonry Yaodong Barrel Vaults",
          "explodeOffset": [
            0,
            -0.3,
            0
          ],
          "mechanicsNoteVi": "Tầng một dùng kết cấu vòm cuốn gạch chịu nén thuần túy thay cho khung gỗ, vừa giữ nhiệt mùa đông vừa làm bệ đỡ vững cho nhà gỗ hai tầng xây chồng phía trên.",
          "mechanicsNoteEn": "Pure-compression brick barrel vaults at ground level replace timber posts, providing high thermal mass in winter while acting as a rigid masonry podium for upper timber halls."
        },
        {
          "partId": "layer-04-tailiang-upper-hall",
          "nameVi": "Khung gỗ Đài Lương mộng Mu-jiegou tầng trên",
          "nameEn": "Upper-Story Tailiang Timber Frame with Mu-jiegou Joinery",
          "explodeOffset": [
            0,
            0.9,
            0
          ],
          "mechanicsNoteVi": "Chính phòng tầng hai dựng khung Đài Lương với xà cái và trụ trốn ghép mộng Mu-jiegou khít sát, truyền tải trọng mái xuống đỉnh vòm gạch mà không tạo lực xô ngang phá vỡ tường hồi.",
          "mechanicsNoteEn": "Upper main halls use Tailiang post-and-beam frames with precision Mu-jiegou tenons, transferring roof loads vertically onto the masonry vault crowns without inducing outward lateral thrust."
        },
        {
          "partId": "layer-05-courtyard-axis",
          "nameVi": "Bố cục Tứ Hợp Viện lồng ghép kiểu chữ Vương",
          "nameEn": "Nested Siheyuan Courtyard Grid in Wang-Character Layout",
          "explodeOffset": [
            -3.6,
            1.5,
            0
          ],
          "mechanicsNoteVi": "Cụm Cao Gia Nhai và Hồng Môn Bảo tổ chức hàng chục sân trong liên thông theo trục chữ Vương, tận dụng hiệu ứng ống khói nhiệt hút gió mát vào mùa hè và giữ nắng hướng Nam mùa đông.",
          "mechanicsNoteEn": "The Gaojia Cliff and Hongmen Castle sectors interlock dozens of courtyards along a Wang-character axial grid, using stack-effect ventilation in summer and southern solar gain in winter."
        },
        {
          "partId": "layer-06-brick-carving-facade",
          "nameVi": "Mặt đứng chạm gạch - chạm đá - chạm gỗ Sơn Tây",
          "nameEn": "Shanxi Brick, Stone, and Wood Carved Facade Assembly",
          "explodeOffset": [
            3.6,
            2.0,
            0
          ],
          "mechanicsNoteVi": "Các mảng phù điêu gạch xám được mài ghép khô không mạch vữa rộng, bảo vệ đầu xà gỗ trước mưa tuyết và giảm ứng suất giãn nở nhiệt giữa vật liệu gạch và gỗ.",
          "mechanicsNoteEn": "Fine grey-brick relief panels are rubbed and dry-fitted with hairline joints to shield exposed beam ends from snow and buffer differential thermal expansion between brick and timber."
        },
        {
          "partId": "layer-07-single-slope-roof",
          "nameVi": "Mái ngói xám dốc vào trong (Tứ Thủy Quy Đường)",
          "nameEn": "Inward-Sloping Slate-Tile Roofs (Four Waters Returning to Hall)",
          "explodeOffset": [
            0,
            3.4,
            0
          ],
          "mechanicsNoteVi": "Các dãy sương phòng hai bên dùng mái một dốc kết hợp chính đường mái hai dốc cong 1,47, dẫn toàn bộ nước mưa đổ vào sân trong qua hệ rãnh đá ngầm tránh xói mòn chân tường ngoài.",
          "mechanicsNoteEn": "Single-pitch wing roofs pair with the 1.47-curve gabled main hall to channel all rainwater inward into courtyard stone drains, preventing exterior foundation erosion."
        }
      ]
    },
    {
      "id": "arch3d-27-huangchengxiangfu",
      "packageId": "Goi-127",
      "groupVi": "Dân Cư Cổ & Tạng Thư Lâu",
      "groupEn": "Historic Residences and Private Libraries",
      "nameZh": "皇城相府",
      "traditionalZh": "皇城相府",
      "pinyin": "Huángchéng Xiàngfǔ",
      "hanViet": "Hoàng Thành Tướng Phủ",
      "nameVi": "Hoàng Thành Tướng Phủ Tấn Thành",
      "nameEn": "House of the Huangcheng Chancellor in Jincheng",
      "dynasty": "Minh – Thanh (1633–1703)",
      "provinceId": "shanxi",
      "dimensionsRealMeters": {
        "l": 120.0,
        "w": 86.0,
        "h": 30.0
      },
      "stageRadius": 45,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.87,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 18.0,
        "d": 12.5,
        "baseH": 12.0,
        "bodyH": 10.8,
        "roofH": 7.2,
        "baysX": 5,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "slateTile",
        "juzheCurve": 1.49,
        "feiyanLift": 0.22,
        "plaqueText": "皇城相府"
      },
      "dougongSpec": {
        "tiers": 5,
        "spacingMeters": 0.82,
        "bracketStyle": "ming-qing-official-fortress",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "fortressBrick",
        "roughness": 0.85,
        "clearcoat": 0,
        "postCount": 42,
        "motifVi": "Tường răng cưa phòng thủ kết hợp lan can đá chạm mây bậc nhất phẩm đại học sĩ",
        "motifEn": "Defensive brick crenellations combined with cloud-carved stone balustrades of Grand Secretary rank"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-bedrock-bunker",
          "nameVi": "Mê cung hầm gạch ngầm và giếng dự trữ nước",
          "nameEn": "Subterranean Brick Tunnel Labyrinth and Cistern Foundation",
          "explodeOffset": [
            0,
            -3.2,
            0
          ],
          "mechanicsNoteVi": "Hệ hầm vòm gạch xây ngầm dưới chân thành Nội và tháp Hà Sơn Lâu có giếng nước, kho lương và lối thoát hiểm nối thông ra khe núi, chịu tải trực tiếp từ khối tháp cao 30 m phía trên.",
          "mechanicsNoteEn": "Subterranean brick-vaulted tunnels beneath the Inner City and Heshan Tower house cisterns, granaries, and escape passages to the ravine while supporting the 30 m tower mass above."
        },
        {
          "partId": "layer-02-cangbingdong",
          "nameVi": "Tường thành 5 tầng hang Tàng Binh Động",
          "nameEn": "Five-Tier Garrison Casemate Walls (Cangbingdong)",
          "explodeOffset": [
            0,
            -1.6,
            4.8
          ],
          "mechanicsNoteVi": "Hơn 125 vòm gạch bố trí xếp chồng trong thân tường thành dày 3 m, vừa là nơi trú ẩn cho hàng nghìn gia binh vừa đóng vai trò khung rỗng giảm tự trọng mà tăng mô-men quán tính chống phá thành.",
          "mechanicsNoteEn": "Over 125 stacked brick casemates embedded inside 3 m thick ramparts shelter garrison troops while acting as a cellular masonry web that increases wall flexural stiffness."
        },
        {
          "partId": "layer-03-heshan-tower",
          "nameVi": "Thân tháp phong hỏa Hà Sơn Lâu 7 tầng gạch đá",
          "nameEn": "Seven-Story Heshan Beacon Watchtower Masonry Shaft",
          "explodeOffset": [
            4.2,
            0.2,
            0
          ],
          "mechanicsNoteVi": "Tháp vuông xây gạch xanh trộn vữa nếp vôi dày 2 m ở chân tháp và thu nhỏ dần lên đỉnh, cửa ra vào đặt cao cách mặt đất 3 m dùng cầu kéo nhằm cô lập hoàn toàn khi bị bao vây.",
          "mechanicsNoteEn": "The square watchtower tapers from 2 m sticky-rice-lime mortar walls at the base toward the summit, with its sole doorway elevated 3 m above grade via a retractable drawbridge."
        },
        {
          "partId": "layer-04-chancellor-hall",
          "nameVi": "Khung gỗ Đài Lương Phủ Đại Học Sĩ Trần Đình Kính",
          "nameEn": "Tailiang Timber Hall of Grand Secretary Chen Tingjing",
          "explodeOffset": [
            0,
            1.1,
            0
          ],
          "mechanicsNoteVi": "Chính điện Ngự Thư Lâu và Trung Đạo Trang dùng khung gỗ Đài Lương mộng Mu-jiegou chuẩn quan thức Bắc phương, cột cái đường kính lớn đặt trên đá tảng chạm hoa sen chống thấm ngược.",
          "mechanicsNoteEn": "The Imperial Calligraphy Pavilion and Zhongdao Manor employ northern official-standard Tailiang frames with Mu-jiegou mortise joints resting on lotus-carved stone plinths to block rising damp."
        },
        {
          "partId": "layer-05-dougong-brackets",
          "nameVi": "Hệ Đấu Củng năm tầng đỡ hiên trùng thiềm",
          "nameEn": "Five-Tier Official Dougong Bracket Sets for Double Eaves",
          "explodeOffset": [
            0,
            2.2,
            0
          ],
          "mechanicsNoteVi": "Các cụm Đấu Củng năm tầng liên kết đầu cột với xà mái theo cơ chế khớp bán cứng, hấp thụ năng lượng rung chấn động đất vùng Sơn Tây và vươn xa bảo vệ mặt tường sơn son.",
          "mechanicsNoteEn": "Five-tier Dougong clusters act as semi-rigid mechanical dampers between column tops and rafters, absorbing Shanxi seismic energy while projecting deep overhangs over painted woodwork."
        },
        {
          "partId": "layer-06-crenellated-parapet",
          "nameVi": "Hành lang tuần canh tường răng cưa và lỗ châu mai",
          "nameEn": "Crenellated Rampart Walkways and Arrow Slits",
          "explodeOffset": [
            -4.0,
            2.5,
            0
          ],
          "mechanicsNoteVi": "Đỉnh tường thành và đỉnh tháp Hà Sơn Lâu bố trí lỗ bắn chéo góc và khe thả đá, tạo lưới hỏa lực khép kín bảo vệ cả khu dân cư Nội Thành lẫn phủ quan Ngoại Thành.",
          "mechanicsNoteEn": "Battlement walkways atop both the ramparts and Heshan Tower feature splayed embrasures and machicolations, establishing interlocking fields of fire across Inner and Outer Cities."
        },
        {
          "partId": "layer-07-double-xieshan-roof",
          "nameVi": "Mái Hiết Sơn hai tầng ngói xám phủ diềm gạch",
          "nameEn": "Double-Eave Xieshan Slate-Tile Roof Assembly",
          "explodeOffset": [
            0,
            4.0,
            0
          ],
          "mechanicsNoteVi": "Mái Hiết Sơn trùng thiềm với độ cong Cử Chiết 1,49 và đuôi mái nâng 0,22 cân bằng tỷ lệ khối đá quân sự nặng bên dưới với đường nét quan phủ thanh thoát phía trên.",
          "mechanicsNoteEn": "The double-eave Xieshan roof with 1.49 Juzhe curvature and 0.22 corner lift visually balances the heavy fortified masonry base with stately official-residence proportions."
        }
      ]
    },
    {
      "id": "arch3d-28-chenjiaci",
      "packageId": "Goi-127",
      "groupVi": "Dân Cư Cổ & Tạng Thư Lâu",
      "groupEn": "Historic Residences and Private Libraries",
      "nameZh": "陈家祠",
      "traditionalZh": "陳家祠",
      "pinyin": "Chénjiā Cí",
      "hanViet": "Trần Gia Từ Đường",
      "nameVi": "Trần Gia Từ Đường Quảng Châu",
      "nameEn": "Chen Clan Ancestral Hall of Guangzhou",
      "dynasty": "Thanh (1888–1894)",
      "provinceId": "guangdong",
      "dimensionsRealMeters": {
        "l": 80.0,
        "w": 80.0,
        "h": 14.5
      },
      "stageRadius": 40,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "greyBrick",
        "roughness": 0.85,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 24.0,
        "d": 15.0,
        "baseH": 1.6,
        "bodyH": 7.8,
        "roofH": 5.1,
        "baysX": 5,
        "baysZ": 4,
        "doubleEave": false,
        "roofStyle": "gable",
        "tileKind": "slateTile",
        "juzheCurve": 1.48,
        "feiyanLift": 0.24,
        "plaqueText": "陈氏书院"
      },
      "dougongSpec": {
        "tiers": 4,
        "spacingMeters": 0.78,
        "bracketStyle": "qing-lingnan-carved-dougong",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "greyBrick",
        "roughness": 0.83,
        "clearcoat": 0,
        "postCount": 48,
        "motifVi": "Lan can đá hoa cương trắng kết hợp mảng phù điêu sắt đúc và gạch chạm Lĩnh Nam",
        "motifEn": "White granite balustrades paired with cast-iron filigree panels and Lingnan brick carvings"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-granite-terrace",
          "nameVi": "Đài nền đá hoa cương và hệ sân chữ Khẩu Lĩnh Nam",
          "nameEn": "Granite Plinth and Three-Axis Lingnan Courtyard Grid",
          "explodeOffset": [
            0,
            -2.5,
            0
          ],
          "mechanicsNoteVi": "Mặt bằng 3 lộ 3 tiến gồm 19 tòa nhà nối bằng hành lang mái che đặt trên nền đá hoa cương cao 1,6 m, tạo giếng trời hút gió đối lưu giải nhiệt khí hậu nhiệt đới Quảng Châu.",
          "mechanicsNoteEn": "The three-road, three-courtyard plan unites 19 halls via covered corridors atop a 1.6 m granite plinth, using shaded lightwells to drive natural cooling airflow in humid Guangzhou."
        },
        {
          "partId": "layer-02-water-polished-brick",
          "nameVi": "Tường gạch xám mài nước mạch chỉ tóc",
          "nameEn": "Water-Polished Grey-Brick Masonry Walls",
          "explodeOffset": [
            0,
            -1.2,
            4.0
          ],
          "mechanicsNoteVi": "Gạch thanh chuyên mài phẳng từng viên rồi gắn bằng vữa vôi dầu trẩu với khe mạch dưới 1 mm, chống thấm nước mưa bão Lĩnh Nam và tạo mặt phẳng cho chạm gạch nổi sâu.",
          "mechanicsNoteEn": "Each grey brick is water-ground flat and bonded with tung-oil lime putty at sub-millimeter joints, resisting monsoon rain penetration while supporting deep-relief brick carvings."
        },
        {
          "partId": "layer-03-granite-wood-columns",
          "nameVi": "Hệ cột đá hoa cương kết hợp cột gỗ thiết lực",
          "nameEn": "Hybrid Granite and Ironwood Column Grid",
          "explodeOffset": [
            0,
            0.0,
            0
          ],
          "mechanicsNoteVi": "Hàng cột ngoài hiên dùng đá hoa cương nguyên khối chịu mưa nắng, còn lõi nội điện dùng cột gỗ thiết lực đường kính lớn gắn mộng Mu-jiegou chịu mô-men uốn của mái gốm nặng.",
          "mechanicsNoteEn": "Exterior veranda columns use monolithic granite to resist tropical weathering, while interior ironwood columns with Mu-jiegou joinery carry the heavy bending moments of the ceramic-laden roof."
        },
        {
          "partId": "layer-04-tailiang-chuandou-hybrid",
          "nameVi": "Khung kèo Đài Lương – Xuyên Đẩu chạm lộng đa tầng",
          "nameEn": "Hybrid Tailiang-Chuandou Openwork Carved Timber Truss",
          "explodeOffset": [
            0,
            1.2,
            0
          ],
          "mechanicsNoteVi": "Kỹ thuật chạm gỗ xuyên thủng (mộc điêu) trên các thanh xà ngang và con chồng vừa giảm trọng lượng tĩnh phần thân khung vừa triệt tiêu lực gió giật xuyên qua không gian đại sảnh Tụ Hiền Đường.",
          "mechanicsNoteEn": "Openwork wood carving across tie-beams and struts reduces structural dead weight while allowing tropical storm gusts to bleed pressure through the Juxian Main Hall."
        },
        {
          "partId": "layer-05-cast-iron-stone",
          "nameVi": "Hệ Tam Điêu Nhị Tô Nhất Chú mặt tiền",
          "nameEn": "Three Carvings, Two Sculptures, and One Casting Facade Trim",
          "explodeOffset": [
            -3.8,
            1.8,
            0
          ],
          "mechanicsNoteVi": "Kỹ nghệ sắt đúc (nhất chú) tạo các tấm thông gió chịu lực ở hành lang, kết hợp đắp vữa vôi (hôi tô) và chạm đá (thạch điêu) bảo vệ mép cửa khỏi ẩm mốc ven sông Châu Giang.",
          "mechanicsNoteEn": "Cast-iron ventilation screens (one casting) combine with lime-plaster reliefs and granite carvings to reinforce corridor openings against Pearl River delta humidity."
        },
        {
          "partId": "layer-06-wok-ear-gables",
          "nameVi": "Tường đầu hồi tai vạc (Hoạch Nhĩ Tường) chắn gió bão",
          "nameEn": "Wok-Ear Stepped Gable Walls for Typhoon Deflection",
          "explodeOffset": [
            3.8,
            2.3,
            0
          ],
          "mechanicsNoteVi": "Hai đầu hồi uốn cong hình tai vạc xây vượt đỉnh mái làm cánh hướng gió khí động học, đẩy luồng gió bão vượt qua bờ nóc và giảm áp suất hút bốc ngói trên mái dốc.",
          "mechanicsNoteEn": "Curved wok-ear gables project above the roofline as aerodynamic wind deflectors, lifting typhoon airstreams over the ridge to cut suction uplift on the slate tiles."
        },
        {
          "partId": "layer-07-shiwan-ceramic-ridge",
          "nameVi": "Bờ nóc đầu rồng gốm Thạch Loan đa sắc dài 27 mét",
          "nameEn": "27-Meter Polychrome Shiwan Ceramic Dragon-Boat Roof Ridge",
          "explodeOffset": [
            0,
            3.8,
            0
          ],
          "mechanicsNoteVi": "11 bờ nóc gốm men Thạch Loan cao tới 2,9 m vừa mang giá trị tạo hình điêu khắc vừa đóng vai trò đối trọng nén chặt hàng ngói đỉnh mái, neo giữ hệ mái hai dốc cong 1,48 trước bão cấp 12.",
          "mechanicsNoteEn": "Eleven polychrome Shiwan ceramic roof ridges standing up to 2.9 m tall act as heavy compressive ballasts pinning down the ridge tiles of the 1.48-curve gable roof against severe typhoons."
        }
      ]
    },
    {
      "id": "arch3d-29-ngomon-hue",
      "packageId": "Goi-128",
      "groupVi": "Đối Chiếu Hoàng Thành Việt Nam",
      "groupEn": "Comparative Vietnamese Imperial Architecture",
      "nameZh": "顺化午门",
      "traditionalZh": "順化午門",
      "pinyin": "Shùnhuà Wǔmén",
      "hanViet": "Thuận Hóa Ngọ Môn",
      "nameVi": "Ngọ Môn Cố Đô Huế",
      "nameEn": "Ngo Mon Meridian Gate of Hue Imperial City",
      "dynasty": "Nguyễn (1833)",
      "provinceId": "vn-hue",
      "dimensionsRealMeters": {
        "l": 57.77,
        "w": 27.6,
        "h": 17.0
      },
      "stageRadius": 48,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.85,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 36.0,
        "d": 14.5,
        "baseH": 5.0,
        "bodyH": 6.4,
        "roofH": 5.6,
        "baysX": 9,
        "baysZ": 4,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "tile",
        "juzheCurve": 1.48,
        "feiyanLift": 0.25,
        "plaqueText": "午門"
      },
      "dougongSpec": {
        "tiers": 4,
        "spacingMeters": 0.88,
        "bracketStyle": "nguyen-imperial-ke-truyen",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "fortressBrick",
        "roughness": 0.82,
        "clearcoat": 0,
        "postCount": 64,
        "motifVi": "Lan can gạch tráng men hoa cúc – chữ Thọ đặc trưng kiến trúc cung đình triều Nguyễn",
        "motifEn": "Glazed-tile balustrades with chrysanthemum and longevity motifs characteristic of Nguyen imperial palaces"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-u-shaped-plinth",
          "nameVi": "Đài gạch vồ chữ U cao 5 mét ốp đá Thanh",
          "nameEn": "Five-Meter U-Shaped Fortress-Brick Platform Clad in Thanh Hoa Stone",
          "explodeOffset": [
            0,
            -2.8,
            0
          ],
          "mechanicsNoteVi": "Khối đài chữ U dài 57,77 m xây gạch vồ vữa mật mía vôi hàu kết hợp đá tảng Thanh Hóa và giằng thanh đồng thau, chịu lực xô ngang tốt hơn tường gạch thuần túy khi đất ven sông Hương lún nhẹ.",
          "mechanicsNoteEn": "The 57.77 m U-shaped podium combines fortress bricks, oyster-lime molasses mortar, Thanh Hoa stone cladding, and bronze tie-bars to resist differential settlement along the Perfume River floodplain."
        },
        {
          "partId": "layer-02-five-archways",
          "nameVi": "Hệ 5 cửa xuyên đài (3 cửa thẳng + 2 cửa Dịch Môn vòm cuốn)",
          "nameEn": "Five-Portal Vaulted Passage System (Three Central and Two Wing Gates)",
          "explodeOffset": [
            0,
            -1.6,
            4.2
          ],
          "mechanicsNoteVi": "Khác với Ngọ Môn Bắc Kinh có 3 vòm giữa và 2 cửa nách ẩn, Ngọ Môn Huế mở 3 cửa chính diện (giữa dành cho vua) và 2 cửa Tả – Hữu Dịch Môn ở hai cánh chữ U giúp phân luồng nghi lễ rõ ràng.",
          "mechanicsNoteEn": "Unlike Beijing Meridian Gate with recessed flank portals, Hue Ngo Mon opens three frontal portals (center reserved for the Emperor) plus two arched wing gates on the U-arms for distinct ceremonial circulation."
        },
        {
          "partId": "layer-03-100-ironwood-columns",
          "nameVi": "100 cột gỗ lim nguyên khối Lầu Ngũ Phụng",
          "nameEn": "One Hundred Monolithic Ironwood Columns of Five-Phoenix Pavilion",
          "explodeOffset": [
            0,
            -0.3,
            0
          ],
          "mechanicsNoteVi": "Hệ 100 cột gỗ lim sơn son đặt trên chân tảng đá Thanh tạo lưới kết cấu chữ U liên hoàn, chịu tải đồng thời hai tầng lầu và chống lực nâng gió bão miền Trung.",
          "mechanicsNoteEn": "One hundred red-lacquered ironwood columns rest on Thanh Hoa stone bases in a continuous U-shaped grid, supporting two pavilion levels while resisting central Vietnam typhoon uplift."
        },
        {
          "partId": "layer-04-ke-truyen-truss",
          "nameVi": "Khung kèo Kẻ Truyền và Giá Chiêng mộng Mu-jiegou Việt Nam",
          "nameEn": "Vietnamese Ke-Truyen and Gia-Chieng Timber Truss with Mu-jiegou Joinery",
          "explodeOffset": [
            0,
            0.9,
            0
          ],
          "mechanicsNoteVi": "Thay vì dùng Đấu Củng chồng nhiều tầng dày đặc như Ngọ Môn Tử Cấm Thành, thợ triều Nguyễn dùng hệ kẻ truyền, bẩy hiên và con chồng giá chiêng ghép mộng Mu-jiegou thanh thoát, giảm tự trọng mái.",
          "mechanicsNoteEn": "Rather than stacking dense multi-tier Dougong clusters like Beijing Forbidden City, Nguyen master carpenters used slender Ke-Truyen cantilever rafters and Gia-Chieng struts with Mu-jiegou joinery to lower roof dead load."
        },
        {
          "partId": "layer-05-upper-pavilion-body",
          "nameVi": "Tầng trên Lầu Ngũ Phụng và vách cửa bức bàn tháo lắp",
          "nameEn": "Upper Five-Phoenix Pavilion Gallery with Removable Louvered Panels",
          "explodeOffset": [
            0,
            1.9,
            0
          ],
          "mechanicsNoteVi": "Tầng hai thu nhỏ diện tích tạo hành lang quan sát lễ Truyền Lô và Ban Sóc; hệ cửa thượng song hạ bản tháo lắp linh hoạt giúp thông gió hoàn toàn trong mùa nắng nóng.",
          "mechanicsNoteEn": "The recessed second story forms a ceremonial viewing gallery for royal edicts, fitted with removable lattice-and-panel doors that open the entire perimeter to cooling breezes."
        },
        {
          "partId": "layer-06-central-yellow-roof",
          "nameVi": "Mái trung tâm ngói Hoàng lưu ly (màu vàng hoàng đế)",
          "nameEn": "Central Pavilion Roof in Imperial Yellow Glazed Tiles (Hoang Luu Ly)",
          "explodeOffset": [
            0,
            3.2,
            0
          ],
          "mechanicsNoteVi": "Bộ mái chính giữa lợp ngói ống Hoàng lưu ly men vàng tượng trưng ngôi vị hoàng đế, độ cong Cử Chiết 1,48 kết hợp đao mái uốn nhẹ giúp thoát nước mưa nhiệt đới cực nhanh.",
          "mechanicsNoteEn": "The central roof uses imperial yellow Hoang Luu Ly tubular glazed tiles signifying sovereign authority, with 1.48 Juzhe curvature and gently upturned eaves shedding monsoon downpours rapidly."
        },
        {
          "partId": "layer-07-flanking-green-roofs",
          "nameVi": "8 bộ mái hai cánh ngói Thanh lưu ly hợp thành 9 mái Ngũ Phụng",
          "nameEn": "Eight Flanking Green Glazed-Tile Roofs (Thanh Luu Ly) Forming Nine-Roof Ensemble",
          "explodeOffset": [
            4.2,
            3.4,
            0
          ],
          "mechanicsNoteVi": "Tám bộ mái hai cánh lợp ngói Thanh lưu ly men xanh phân cấp bậc kiến trúc cao thấp đan xen, tạo 9 bộ mái rời giúp giảm diện tích đón gió bão so với một khối mái liền dài như Bắc Kinh.",
          "mechanicsNoteEn": "Eight staggered flanking roofs clad in green Thanh Luu Ly glazed tiles divide the silhouette into nine independent roof segments, reducing wind-sail area compared to a single continuous Beijing roof."
        }
      ]
    },
    {
      "id": "arch3d-30-dienthaihoa-hue",
      "packageId": "Goi-128",
      "groupVi": "Đối Chiếu Hoàng Thành Việt Nam",
      "groupEn": "Comparative Vietnamese Imperial Architecture",
      "nameZh": "顺化太和殿",
      "traditionalZh": "順化太和殿",
      "pinyin": "Shùnhuà Tàihédiàn",
      "hanViet": "Thuận Hóa Thái Hòa Điện",
      "nameVi": "Điện Thái Hòa Huế",
      "nameEn": "Dien Thai Hoa Palace of Supreme Harmony in Hue",
      "dynasty": "Nguyễn (1805)",
      "provinceId": "vn-hue",
      "dimensionsRealMeters": {
        "l": 44.0,
        "w": 30.5,
        "h": 11.8
      },
      "stageRadius": 44,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.84,
        "clearcoat": 0,
        "hasMarbleBalustrade": true,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 44.0,
        "d": 30.5,
        "baseH": 2.35,
        "bodyH": 4.95,
        "roofH": 4.5,
        "baysX": 7,
        "baysZ": 5,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "tile",
        "juzheCurve": 1.49,
        "feiyanLift": 0.24,
        "plaqueText": "太和殿"
      },
      "dougongSpec": {
        "tiers": 4,
        "spacingMeters": 0.92,
        "bracketStyle": "nguyen-trung-thiem-diep-oc",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "fortressBrick",
        "roughness": 0.81,
        "clearcoat": 0,
        "postCount": 56,
        "motifVi": "Lan can gạch hoa tráng men kết hợp đôi rồng đá bậc thềm hai tầng sân Đại Triều Nghi",
        "motifEn": "Glazed openwork brick balustrades paired with twin stone dragon stairways facing the Great Ceremony Esplanade"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-two-tier-esplanade",
          "nameVi": "Nền điện hai tầng gạch vồ cao 2,35 m và sân Đại Triều Nghi",
          "nameEn": "Two-Tier 2.35 m Brick Platform and Great Ceremony Esplanade",
          "explodeOffset": [
            0,
            -2.6,
            0
          ],
          "mechanicsNoteVi": "Khác với bệ Tu Di bằng đá cẩm thạch trắng ba tầng cao 8,13 m của Điện Thái Hòa Bắc Kinh, Điện Thái Hòa Huế đặt trên nền gạch vồ hai tầng cao 2,35 m lát gạch Bát Tràng để hòa hợp địa hình thấp sông Hương.",
          "mechanicsNoteEn": "Contrasting with the 8.13 m three-tier white marble Sumeru terrace of Beijing Taihedian, Hue Dien Thai Hoa sits on a 2.35 m two-tier brick podium paved with Bat Trang tiles suited to the low Perfume River valley."
        },
        {
          "partId": "layer-02-80-ironwood-columns",
          "nameVi": "Hệ 80 cột gỗ lim sơn son thếp vàng vẽ rồng mây",
          "nameEn": "Eighty Lacquered and Gilded Ironwood Columns with Dragon Motifs",
          "explodeOffset": [
            0,
            -1.2,
            0
          ],
          "mechanicsNoteVi": "Tám mươi cột gỗ lim nguyên thân chia thành 10 hàng dọc gánh toàn bộ tải trọng hai nếp nhà nối tiếp, sơn ta nhiều lớp phủ vàng quỳ bảo vệ thớ gỗ trước độ ẩm trên 85 phần trăm của Huế.",
          "mechanicsNoteEn": "Eighty monolithic ironwood columns arranged in ten longitudinal rows carry both linked palace bays, sealed under multi-coat natural lacquer and gold leaf against Hue humidity exceeding 85 percent."
        },
        {
          "partId": "layer-03-front-rear-halls",
          "nameVi": "Mặt bằng Điệp Ốc gồm Tiền Điện 7 gian và Chính Điện 5 gian",
          "nameEn": "Diep Oc Twin-Hall Plan Linking Seven-Bay Front and Five-Bay Main Halls",
          "explodeOffset": [
            0,
            0.0,
            2.8
          ],
          "mechanicsNoteVi": "Kết cấu Điệp Ốc ghép hai nếp nhà song song (Tiền Điện 7 gian 2 chái và Chính Điện 5 gian 2 chái) nối liền thành một đại sảnh sâu 30,5 m mà không cần vượt khẩu độ xà ngang quá dài.",
          "mechanicsNoteEn": "The Diep Oc twin-hall system joins a seven-bay front hall and a five-bay main hall in tandem, achieving a 30.5 m deep throne room without requiring over-spanned single timber beams."
        },
        {
          "partId": "layer-04-thua-luu-gutter",
          "nameVi": "Trần vòm vỏ cua và máng xối Thừa Lưu bằng đồng thau",
          "nameEn": "Crab-Shell Coffered Ceiling and Bronze Thua Luu Valley Gutter",
          "explodeOffset": [
            0,
            1.0,
            0
          ],
          "mechanicsNoteVi": "Giữa hai mái nối liền đặt máng nước Thừa Lưu bọc đồng thau gác trên hệ vòm trần vỏ cua chạm khắc thơ chữ Hán, thu gom và xả nhanh lượng mưa lớn miền Trung ra hai đầu hồi.",
          "mechanicsNoteEn": "At the valley between the twin roofs, a bronze-lined Thua Luu gutter rests atop a curved crab-shell ceiling inscribed with classical poetry, rapidly discharging monsoon runoff to both gables."
        },
        {
          "partId": "layer-05-co-diem-frieze",
          "nameVi": "Cổ diêm (nhất thi nhất họa) và hệ kết cấu mộng Mu-jiegou",
          "nameEn": "Co Diem Clerestory Frieze and Mu-jiegou Mortise Framework",
          "explodeOffset": [
            0,
            2.0,
            0
          ],
          "mechanicsNoteVi": "Dải cổ diêm nằm giữa tầng mái trên và mái dưới chia thành các ô pháp lam tráng men trang trí nhất thi nhất họa, đồng thời tạo khe lấy sáng và đối lưu khí nóng dưới đỉnh mái.",
          "mechanicsNoteEn": "The Co Diem clerestory band between upper and lower eaves holds enameled poem-and-painting panels while providing upper daylighting and hot-air exhaust beneath the roof ridge."
        },
        {
          "partId": "layer-06-imperial-throne",
          "nameVi": "Ngai vàng – Bửu tán thếp vàng trên bệ gỗ ba bậc",
          "nameEn": "Gilded Imperial Throne and Suspended Canopy on Three-Step Dais",
          "explodeOffset": [
            0,
            0.4,
            -3.2
          ],
          "mechanicsNoteVi": "Bửu tán chạm rồng treo trực tiếp từ hệ vì kèo chính điện bằng thanh giằng gỗ ẩn, cân bằng tải trọng treo ngay trên trục đối xứng của khu Chính Điện.",
          "mechanicsNoteEn": "The dragon-carved royal canopy hangs directly from the main hall king-post truss via concealed timber suspension rods centered on the primary ceremonial axis."
        },
        {
          "partId": "layer-07-trung-thiem-roof",
          "nameVi": "Mái Trùng Thiềm ngói Hoàng lưu ly và lưỡng long chầu nhật",
          "nameEn": "Trung Thiem Double-Eave Yellow Glazed Roof with Twin Dragons",
          "explodeOffset": [
            0,
            3.6,
            0
          ],
          "mechanicsNoteVi": "Hệ mái Trùng Thiềm hai tầng lợp ngói ống Hoàng lưu ly kết hợp mái Hiết Sơn độ cong 1,49 tạo độ dốc trượt nước liên tục, giảm tải gió xoáy so với mái Vụ Điện Bắc Kinh.",
          "mechanicsNoteEn": "The Trung Thiem double-eave roof clad in yellow Hoang Luu Ly tiles adopts a 1.49-curve Xieshan profile that sheds heavy rain smoothly and reduces vortex uplift compared to Beijing Wudian roofs."
        }
      ]
    },
    {
      "id": "arch3d-31-khuevancac-hanoi",
      "packageId": "Goi-128",
      "groupVi": "Đối Chiếu Hoàng Thành Việt Nam",
      "groupEn": "Comparative Vietnamese Imperial Architecture",
      "nameZh": "河内文庙奎文阁",
      "traditionalZh": "河內文廟奎文閣",
      "pinyin": "Hénèi Wénmiào Kuíwéngé",
      "hanViet": "Hà Nội Văn Miếu Khuê Văn Các",
      "nameVi": "Khuê Văn Các Văn Miếu Hà Nội",
      "nameEn": "Khue Van Cac Constellation of Literature Pavilion in Hanoi",
      "dynasty": "Nguyễn (1805)",
      "provinceId": "vn-hanoi",
      "dimensionsRealMeters": {
        "l": 6.8,
        "w": 6.8,
        "h": 8.95
      },
      "stageRadius": 22,
      "lightingPreset": "daylight",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.86,
        "clearcoat": 0,
        "hasMarbleBalustrade": false,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 6.8,
        "d": 6.8,
        "baseH": 0.8,
        "bodyH": 4.95,
        "roofH": 3.2,
        "baysX": 3,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "tile",
        "juzheCurve": 1.46,
        "feiyanLift": 0.28,
        "plaqueText": "奎文閣"
      },
      "dougongSpec": {
        "tiers": 3,
        "spacingMeters": 0.65,
        "bracketStyle": "nguyen-northern-bac-bo-ke-bay",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "fortressBrick",
        "roughness": 0.84,
        "clearcoat": 0,
        "postCount": 16,
        "motifVi": "Lan can gỗ sơn son con tiện thẳng bao quanh sàn gác vuông tầng hai",
        "motifEn": "Red-lacquered vertical timber spindle railings framing the square upper pavilion deck"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-square-brick-plinth",
          "nameVi": "Nền vuông lát gạch Bát Tràng và bậc tam cấp đá xanh",
          "nameEn": "Square Bat Trang Brick Plinth and Bluestone Three-Step Base",
          "explodeOffset": [
            0,
            -2.2,
            0
          ],
          "mechanicsNoteVi": "Đế vuông cạnh 6,8 m tượng trưng cho Đất (Địa phương) xây gạch Bát Tràng vữa vôi cát, phân bố đều áp lực bốn trụ gạch lớn xuống nền đất phù sa đồng bằng sông Hồng.",
          "mechanicsNoteEn": "The 6.8 m square podium symbolizing Earth distributes the concentrated vertical loads of four brick piers evenly into the alluvial Red River Delta subsoil."
        },
        {
          "partId": "layer-02-four-brick-piers",
          "nameVi": "Bốn trụ gạch vuông chạm nổi hoa văn tinh xảo tầng một",
          "nameEn": "Four Square Carved Brick Piers of the Open Ground Story",
          "explodeOffset": [
            0,
            -1.0,
            0
          ],
          "mechanicsNoteVi": "Tầng trệt để trống bốn mặt, chỉ dùng 4 trụ gạch vuông cạnh 0,85 m chịu nén trực tiếp thay vì tường kín, giúp luồng gió từ giếng Thiên Quang thổi xuyên qua trục Thần Đạo.",
          "mechanicsNoteEn": "Left open on all four sides, the ground level relies on four 0.85 m square compression brick piers rather than enclosed walls, channeling cool breezes from Thien Quang Well along the Sacred Way."
        },
        {
          "partId": "layer-03-timber-floor-grid",
          "nameVi": "Hệ dầm sàn gỗ lim liên kết mộng Mu-jiegou chuyển tiếp tầng hai",
          "nameEn": "Ironwood Floor Joist Grid with Mu-jiegou Transfer Joinery",
          "explodeOffset": [
            0,
            0.1,
            0
          ],
          "mechanicsNoteVi": "Hệ dầm chữ thập bằng gỗ lim gối trực tiếp lên đỉnh 4 trụ gạch qua đệm đá, khóa chặt bốn trụ thành khung cứng không gian chống xoay vặn khi có gió giật.",
          "mechanicsNoteEn": "A cruciform ironwood floor-beam grid bears on stone caps atop the four brick piers, locking them into a rigid spatial frame resistant to wind-induced torsion."
        },
        {
          "partId": "layer-04-lower-four-eaves",
          "nameVi": "4 mái tầng dưới ngói mũi hài và hệ con sơn đỡ mái",
          "nameEn": "Lower Four-Eave Nose-Tile Roofs Supported by Timber Cantilevers",
          "explodeOffset": [
            0,
            1.0,
            0
          ],
          "mechanicsNoteVi": "Tầng dưới vươn 4 mái ngói mũi hài đất nung che chắn cho 4 trụ gạch khỏi nước mưa tạt trực tiếp, tạo tỷ lệ tháp gác hai tầng 8 mái hài hòa giữa trục kiến trúc Nho học.",
          "mechanicsNoteEn": "Four lower terracotta nose-tile eaves project outward on timber cantilevers to shield the brick piers from driving rain, forming the lower half of the iconic eight-roof silhouette."
        },
        {
          "partId": "layer-05-sunburst-round-windows",
          "nameVi": "Bốn cửa sổ tròn tám tia mặt trời biểu tượng sao Khuê",
          "nameEn": "Four Circular Eight-Ray Sunburst Windows Symbolizing the Kuei Star",
          "explodeOffset": [
            0,
            1.9,
            3.2
          ],
          "mechanicsNoteVi": "Bốn mặt tầng gác sơn son trổ cửa sổ tròn (Thiên viên) với 8 thanh gỗ tiện tỏa đều như tia sáng sao Khuê, vừa là thanh giằng chéo tăng độ cứng vách gỗ vừa điều tiết ánh sáng chiếu xuống giếng Thiên Quang.",
          "mechanicsNoteEn": "Each red-lacquered upper wall features a circular Heaven window braced by eight radiating wooden spokes depicting the Kuei Star, simultaneously stiffening the timber wall panels and framing light toward Thien Quang Well."
        },
        {
          "partId": "layer-06-upper-timber-truss",
          "nameVi": "Khung kèo gỗ chồng rường giá chiêng mộng Mu-jiegou tầng gác",
          "nameEn": "Upper-Pavilion Chong-Ruong Gia-Chieng Timber Truss with Mu-jiegou Joinery",
          "explodeOffset": [
            0,
            2.7,
            0
          ],
          "mechanicsNoteVi": "Khung mái tầng trên dựng theo thức chồng rường giá chiêng Bắc Bộ với 100 phần trăm mộng Mu-jiegou gỗ lim, đối chiếu thú vị với các Khuê Tinh Các lục giác mái chóp (Cuanjian) tại Văn Miếu Trung Hoa.",
          "mechanicsNoteEn": "The upper roof frame uses northern Vietnamese Chong-Ruong Gia-Chieng joinery in pure Mu-jiegou ironwood, contrasting with hexagonal pointed-roof Kuixing Pavilions commonly found in Chinese Confucian temples."
        },
        {
          "partId": "layer-07-upper-four-roofs",
          "nameVi": "4 mái tầng trên ngói mũi hài và bờ nóc đắp lưỡng long",
          "nameEn": "Upper Four-Slope Terracotta Roof Assembly with Dragon Ridge",
          "explodeOffset": [
            0,
            3.8,
            0
          ],
          "mechanicsNoteVi": "Bốn mái tầng trên hợp cùng bốn mái tầng dưới thành kết cấu hai tầng 8 mái, độ cong Cử Chiết 1,46 và đầu đao vút cao 0,28 tạo điểm nhấn thị giác thanh thoát cho tổng chiều cao 8,95 m.",
          "mechanicsNoteEn": "Four upper slopes combine with the four lower eaves into a two-story, eight-roof pavilion, with 1.46 Juzhe curvature and a 0.28 corner lift giving crisp vertical poise to the 8.95 m monument."
        }
      ]
    },
    {
      "id": "arch3d-32-doanmon-thanglong",
      "packageId": "Goi-128",
      "groupVi": "Đối Chiếu Hoàng Thành Việt Nam",
      "groupEn": "Comparative Vietnamese Imperial Architecture",
      "nameZh": "升龙皇城端门",
      "traditionalZh": "升龍皇城端門",
      "pinyin": "Shēnglóng Huángchéng Duānmén",
      "hanViet": "Thăng Long Hoàng Thành Đoan Môn",
      "nameVi": "Đoan Môn Hoàng Thành Thăng Long",
      "nameEn": "Doan Mon Main South Gate of Thang Long Imperial Citadel",
      "dynasty": "Lê Sơ (thế kỷ XV) – Nguyễn (thế kỷ XIX)",
      "provinceId": "vn-hanoi",
      "dimensionsRealMeters": {
        "l": 46.5,
        "w": 26.5,
        "h": 15.6
      },
      "stageRadius": 46,
      "lightingPreset": "warm",
      "masonryBase": {
        "wallTex": "fortressBrick",
        "roughness": 0.87,
        "clearcoat": 0,
        "hasMarbleBalustrade": false,
        "dragonSpouts": false
      },
      "palaceHallSpec": {
        "w": 24.0,
        "d": 11.5,
        "baseH": 6.4,
        "bodyH": 5.0,
        "roofH": 4.2,
        "baysX": 5,
        "baysZ": 3,
        "doubleEave": true,
        "roofStyle": "xieshan",
        "tileKind": "tile",
        "juzheCurve": 1.47,
        "feiyanLift": 0.23,
        "plaqueText": "端門"
      },
      "dougongSpec": {
        "tiers": 4,
        "spacingMeters": 0.86,
        "bracketStyle": "le-nguyen-imperial-fortress-pavilion",
        "surfaceTex": "wood"
      },
      "balustradeSpec": {
        "materialTex": "fortressBrick",
        "roughness": 0.85,
        "clearcoat": 0,
        "postCount": 52,
        "motifVi": "Tường chắn gạch vồ trổ hoa chanh và gờ chỉ phào đá xanh trên mặt thành Đoan Môn",
        "motifEn": "Fortress-brick parapet walls with quatrefoil brick vents and carved bluestone stringcourses atop Doan Mon"
      },
      "structuralLayers": [
        {
          "partId": "layer-01-tran-le-strata",
          "nameVi": "Địa tầng sân gạch hoa chanh thời Trần và đường Ngự Đạo thời Lê Sơ",
          "nameEn": "Tran-Dynasty Brick Courtyard Strata and Le So Imperial Causeway",
          "explodeOffset": [
            0,
            -2.8,
            0
          ],
          "mechanicsNoteVi": "Hố khai quật ngay dưới chân cổng lộ rõ lớp sân lát gạch hoa chanh thời Trần chồng dưới đường Ngự Đạo thời Lê Sơ, chứng minh trục thần đạo Hoàng Thành Thăng Long ổn định qua nhiều triều đại.",
          "mechanicsNoteEn": "Archaeological trenches beneath the gate expose Tran-dynasty quatrefoil brick pavements underlying the Le So Imperial Causeway, confirming multi-dynasty continuity along the Thang Long central axis."
        },
        {
          "partId": "layer-02-five-stone-arches",
          "nameVi": "Năm cửa vòm cuốn đá xanh – gạch vồ thời Lê Sơ",
          "nameEn": "Five Bluestone-Framed and Fortress-Brick Arched Portals of the Le So Period",
          "explodeOffset": [
            0,
            -1.5,
            4.0
          ],
          "mechanicsNoteVi": "Năm cửa vòm cuốn xây giật cấp đối xứng qua cửa chính giữa cao 4 m rộng 2,7 m, mép vòm ghép đá xanh đẽo hình nêm chốt khóa (voussoir) chịu nén hoàn toàn không cần dầm gỗ ngang.",
          "mechanicsNoteEn": "Five symmetrical vaulted portals step outward from the 4.0 m high, 2.7 m wide central imperial arch, edged with wedged bluestone voussoirs operating in pure compression without timber lintels."
        },
        {
          "partId": "layer-03-fortress-brick-body",
          "nameVi": "Thân tường thành chữ U gạch vồ dài 46,5 mét",
          "nameEn": "46.5-Meter U-Shaped Fortress-Brick Gatehouse Body",
          "explodeOffset": [
            0,
            -0.3,
            0
          ],
          "mechanicsNoteVi": "Thân cổng dày hơn 6 m xây bằng gạch vồ cỡ lớn thời Lê Sơ trộn vữa vôi cát mật mía, kết hợp hai cầu thang đá ẩn bên trong hai cánh dẫn lên sân thượng phòng thủ.",
          "mechanicsNoteEn": "Over 6 m thick, the gatehouse masonry uses oversized Le So fortress bricks bonded in lime-molasses mortar, housing two recessed internal stone stairways ascending to the upper terrace."
        },
        {
          "partId": "layer-04-upper-terrace-parapet",
          "nameVi": "Sân thượng vọng lâu và tường chắn gạch vồ hoa chanh",
          "nameEn": "Upper Gatehouse Terrace and Quatrefoil Brick Parapet",
          "explodeOffset": [
            0,
            0.8,
            0
          ],
          "mechanicsNoteVi": "Mặt sân trên đài lát gạch Bát Tràng có rãnh thoát nước ẩn dẫn qua ống sành xuyên tường, bảo vệ khối vòm gạch bên dưới khỏi thấm nước mưa và đóng vai trò đài duyệt binh của hoàng đế.",
          "mechanicsNoteEn": "The upper terrace is paved with Bat Trang bricks sloped toward ceramic through-wall drainage spouts, protecting the masonry vaults below while serving as an imperial review platform."
        },
        {
          "partId": "layer-05-watchtower-frame",
          "nameVi": "Khung gỗ lim vọng lâu hai tầng mộng Mu-jiegou",
          "nameEn": "Two-Story Ironwood Watchtower Frame with Mu-jiegou Joinery",
          "explodeOffset": [
            0,
            1.9,
            0
          ],
          "mechanicsNoteVi": "Vọng lâu phục dựng thời Nguyễn đặt trên nền đài thời Lê Sơ dùng khung gỗ lim 5 gian 3 vì với mộng Mu-jiegou truyền thống, cho thấy sự tiếp biến quy chuẩn cổng thành giữa Thăng Long, Huế và Đoan Môn Bắc Kinh.",
          "mechanicsNoteEn": "The Nguyen-era watchtower rising above the Le So masonry base employs a five-bay ironwood frame with traditional Mu-jiegou joinery, reflecting shared imperial gatehouse conventions across Thang Long, Hue, and Beijing Duanmen."
        },
        {
          "partId": "layer-06-stone-plaque-doors",
          "nameVi": "Biển đá khắc chữ Đoan Môn và cánh cửa gỗ lim đóng đinh đồng",
          "nameEn": "Carved Stone Doan Mon Plaque and Bronze-Studded Ironwood Gates",
          "explodeOffset": [
            0,
            0.5,
            5.2
          ],
          "mechanicsNoteVi": "Tấm biển đá xanh nguyên khối gắn chìm trong tường gạch ngay trên cửa chính giữa, phía dưới là hai cánh cửa gỗ lim dày gắn trục cối đá âm chịu tải xoay hàng trăm kilôgam.",
          "mechanicsNoteEn": "A monolithic bluestone plaque sits recessed into the brickwork above the central arch, while heavy ironwood gate leaves below pivot on sunken stone socket bearings supporting several hundred kilograms."
        },
        {
          "partId": "layer-07-double-xieshan-roof",
          "nameVi": "Mái vọng lâu 2 tầng Hiết Sơn ngói mũi hài cổ",
          "nameEn": "Two-Tier Xieshan Watchtower Roof in Traditional Terracotta Tiles",
          "explodeOffset": [
            0,
            3.6,
            0
          ],
          "mechanicsNoteVi": "Hệ mái Hiết Sơn hai tầng trùng thiềm với độ cong Cử Chiết 1,47 và đuôi mái nâng 0,23 cân đối hài hòa trên đài gạch vồ đồ sộ, thoát nước nhanh và chống tốc mái trong bão Bắc Bộ.",
          "mechanicsNoteEn": "The double-eave Xieshan roof with 1.47 Juzhe curvature and 0.23 eave lift crowns the massive fortress-brick podium with balanced proportions, fast drainage, and uplift resistance in northern storms."
        }
      ]
    }
  ]
};

  if (typeof window !== "undefined") {
    window.CCE_V13_ARCH_3D_32 = data;
    window.CCE_V13_PACKS = window.CCE_V13_PACKS || {};
    window.CCE_V13_PACKS["v13-arch3d-pack"] = data;
  }
})();
