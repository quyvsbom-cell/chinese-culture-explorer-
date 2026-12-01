(function () {
  "use strict";
  /*
   * Chinese Culture Explorer (CCE v13.2) - Ca 09 (D3-C3, Goi 65-72)
   * Pack: v13-3d-specs-pack | Global: window.CCE_V13_3D_SPECS_30
   * 30 Procedural Three.js r128 PBR Explode 3D Model Specifications (7-9 layers each)
   */
  var DATA = [
  {
    "id": "spec3d-01-hongyadong",
    "titleVi": "Hồng Nhai Động Trùng Khánh (Điếu Cước Lâu 11 Tầng)",
    "titleEn": "Hongyadong Stilt Complex of Chongqing (11-Story Diaojiaolou)",
    "titleZh": "重庆洪崖洞吊脚楼",
    "eraVi": "Khởi nguyên thời Ba-Thục (nhà Hán-Tấn), trùng tu kiến trúc Ba-Du thế kỷ 21 (2006)",
    "eraEn": "Ba-Shu cliffside origins (Han-Jin eras), 21st-century Bayu architectural reconstruction (2006)",
    "dimensionsReal": "Height 75.0 m across 11 stepped cliffside tiers; riverfront span 220.0 m along Jialing River",
    "learningHighlightVi": "Kết cấu Điếu Cước Lâu kiểu Xuyên Đẩu tựa vách đá dốc đứng 75 m, cho phép tầng 1 và tầng 11 cùng tiếp giáp hai tuyến đường phố ở hai cao độ khác nhau.",
    "learningHighlightEn": "Chuan-dou through-jointed Diaojiaolou stilt framing anchored into a 75 m sandstone cliff allows both Floor 1 and Floor 11 to open directly onto street-level roads.",
    "archSpec": {
      "roofStyle": "xieshan",
      "juzheCurve": 1.47,
      "feiyanLift": 0.25,
      "tileKind": "slateTile",
      "dougongSpec": {
        "tiers": 3,
        "bracketStyle": "Bayu cantilevered Chuan-dou stepped timber brackets",
        "spacingM": 0.55
      },
      "balustradeSpec": {
        "material": "wood",
        "pattern": "Bayu geometric ice-crack and carved lattice timber rail",
        "heightM": 1.05
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh mặt đứng sông Gia Lăng",
        "labelEn": "Jialing Riverfront Elevation",
        "pos": [
          18.0,
          11.5,
          22.0
        ],
        "target": [
          0.0,
          7.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh hệ cột treo Xuyên Đẩu",
        "labelEn": "Chuan-dou Stilt Framing Close-up",
        "pos": [
          9.5,
          6.0,
          12.5
        ],
        "target": [
          0.0,
          5.0,
          0.0
        ]
      },
      {
        "labelVi": "Góc nhìn mái chồng tầng trên đỉnh vách đá",
        "labelEn": "Upper Cliffside Tiered Eaves View",
        "pos": [
          -14.0,
          16.5,
          16.0
        ],
        "target": [
          0.0,
          11.0,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-sandstone-cliff-retaining-wall",
        "nameVi": "Vách Đá Sa Thạch & Tường Chắn Gạch Thành Cổ",
        "nameEn": "Sandstone Cliff Anchor & Fortress Brick Retaining Wall",
        "nameZh": "砂岩崖壁与城砖挡土墙",
        "geometryType": "SteppedCliffWall",
        "surfaceTex": "fortressBrick",
        "dimensionsSpec": "32.0m x 12.0m x 18.0m stepped retaining base",
        "explodeOffset": [
          0.0,
          -2.4,
          -3.2
        ],
        "pbrMaterial": {
          "colorHex": "#6d6257",
          "roughness": 0.92,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khối đá sa thạch và tường gạch chịu lực bậc thang triệt tiêu áp lực trượt của sườn dốc ven sông Gia Lăng, tạo bệ ngàm cố định cho toàn bộ hệ sàn treo 11 tầng.",
        "mechanicsNoteEn": "Stepped sandstone masonry and heavy fortress brick retaining walls resist slope shear along the Jialing River cliff, providing anchored sockets for the 11-story stilt framework."
      },
      {
        "partId": "p02-lower-stilt-columns",
        "nameVi": "Hệ Cột Treo Gỗ Nam Mộc Tầng 1-4",
        "nameEn": "Lower Tier Stilt Columns (Floors 1-4)",
        "nameZh": "底层悬挑木柱群",
        "geometryType": "TimberFrame",
        "surfaceTex": "wood",
        "dimensionsSpec": "28.0m x 8.5m x 14.0m braced column grid",
        "explodeOffset": [
          0.0,
          -0.8,
          2.2
        ],
        "pbrMaterial": {
          "colorHex": "#5a3723",
          "roughness": 0.72,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cột tròn đứng trên chân tảng đá rời giúp thoát ẩm mùa lũ, liên kết bằng dầm giằng ngang Xuyên Đẩu để phân tán tải trọng đứng từ các tầng trên xuống vách đá.",
        "mechanicsNoteEn": "Cylindrical timber stilts resting on stone plinths stay above floodwater while horizontal Chuan-dou tie beams transfer vertical loads back into the cliff face."
      },
      {
        "partId": "p03-cantilever-floor-decks",
        "nameVi": "Hệ Sàn Treo 11 Tầng Giật Cấp",
        "nameEn": "11-Story Cantilevered Timber Floor Decks",
        "nameZh": "十一层退台悬挑楼板",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "wood",
        "dimensionsSpec": "29.5m x 11.0m x 42.0m tiered deck stack",
        "explodeOffset": [
          0.0,
          1.4,
          3.6
        ],
        "pbrMaterial": {
          "colorHex": "#70472c",
          "roughness": 0.68,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mỗi tầng vươn ra phía sông từ 1.2 đến 2.4 m so với tầng liền dưới theo nguyên lý công-xôn ngắn, tăng diện tích sử dụng mà không cần mở rộng nền đá.",
        "mechanicsNoteEn": "Each floor projects 1.2 to 2.4 m outward over the level below via short timber cantilevers, expanding usable floor area without widening the cliffside footprint."
      },
      {
        "partId": "p04-bayu-masonry-firewalls",
        "nameVi": "Tường Gạch Xám Chống Cháy & Hồi Tường Ba-Du",
        "nameEn": "Grey Brick Firewalls & Bayu Gable Partitions",
        "nameZh": "巴渝青砖封火墙",
        "geometryType": "MasonryTerrace",
        "surfaceTex": "fortressBrick",
        "dimensionsSpec": "26.0m x 9.0m x 28.0m segmented masonry baffles",
        "explodeOffset": [
          -3.4,
          2.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5d5852",
          "roughness": 0.9,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các vách gạch thô bề mặt nhám cao chia khối gỗ liên hoàn thành từng khoang độc lập, ngăn cháy lan theo chiều ngang và tăng độ cứng chống gió giật ven sông.",
        "mechanicsNoteEn": "High-roughness masonry firewalls divide the dense Mu-jiegou timber bays into fire-isolated compartments while stiffening the elevation against river valley wind gusts."
      },
      {
        "partId": "p05-veranda-lattice-balustrades",
        "nameVi": "Hành Lang Ban Công & Lan Can Chạm Gỗ",
        "nameEn": "Cantilevered Verandas & Carved Timber Balustrades",
        "nameZh": "悬廊雕花木栏杆",
        "geometryType": "LatticeBalustradeMesh",
        "surfaceTex": "palaceDoor",
        "dimensionsSpec": "30.0m x 1.6m x 1.05m per tier (11 tiers)",
        "explodeOffset": [
          0.0,
          3.8,
          5.2
        ],
        "pbrMaterial": {
          "colorHex": "#832c22",
          "roughness": 0.56,
          "metalness": 0.05,
          "clearcoat": 0.15,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khung lan can và cửa chớp gỗ sơn đỏ vừa tạo hành lang thông gió tự nhiên cho khí hậu ẩm Trùng Khánh, vừa giảm tải trọng tĩnh tại mép ngoài dầm treo.",
        "mechanicsNoteEn": "Lacquered timber railings and lattice shutters maintain natural cross-ventilation in humid Chongqing summers while minimizing dead weight at cantilever tips."
      },
      {
        "partId": "p06-chuandou-bracket-eaves",
        "nameVi": "Cụm Đấu Củng & Tay Đỡ Mái Xuyên Đẩu",
        "nameEn": "Chuan-dou Bracket Arms & Eave Struts",
        "nameZh": "穿斗式挑檐斗拱",
        "geometryType": "DougongCluster",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "28.5m x 10.5m x 2.2m bracket belt",
        "explodeOffset": [
          0.0,
          5.4,
          2.0
        ],
        "pbrMaterial": {
          "colorHex": "#8c3b2b",
          "roughness": 0.52,
          "metalness": 0.08,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các thanh xà xuyên trực tiếp qua thân cột và vươn ra đỡ tàu mái, giúp liên kết mộng gỗ đàn hồi tốt trước rung chấn địa chất vùng hẻm núi.",
        "mechanicsNoteEn": "Tie beams pierce directly through column shafts and project outward to cradle the eaves, creating flexible mortise-and-tenon damping against gorge micro-tremors."
      },
      {
        "partId": "p07-xieshan-slate-roofs",
        "nameVi": "Hệ Mái Yết Sơn Lợp Ngói Xám Đá Phiên Chồng Tầng",
        "nameEn": "Multi-Tiered Xieshan Slate-Tile Roof Canopy",
        "nameZh": "重檐歇山青瓦屋顶",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "slateTile",
        "dimensionsSpec": "31.0m x 13.5m x 6.4m stepped roof array",
        "explodeOffset": [
          0.0,
          7.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#3b4147",
          "roughness": 0.62,
          "metalness": 0.05,
          "clearcoat": 0.12,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mái Yết Sơn cong theo độ võng Cử Chiết 1.47 kết hợp mái hắt nhiều tầng dẫn nước mưa trượt nhanh ra xa vách gỗ, bảo vệ kết cấu mộng khỏi mục ẩm.",
        "mechanicsNoteEn": "Xieshan roofs profiled to a 1.47 Juzhe curve shed heavy subtropical rainfall clear of the lower timber framing, preserving structural joints from rot."
      },
      {
        "partId": "p08-top-cliff-pavilion-crown",
        "nameVi": "Đình Đỉnh Tầng 11 & Bờ Nóc Hồi Đầu",
        "nameEn": "Floor-11 Crown Pavilion & Upturned Ridge Finials",
        "nameZh": "十一层山顶亭阁与翘角屋脊",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "slateTile",
        "dimensionsSpec": "12.0m x 9.0m x 4.8m rooftop pavilion",
        "explodeOffset": [
          0.0,
          10.2,
          -1.2
        ],
        "pbrMaterial": {
          "colorHex": "#2f353b",
          "roughness": 0.6,
          "metalness": 0.08,
          "clearcoat": 0.15,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đình đỉnh đánh dấu giao điểm với quảng trường đường Thương Hải ở tầng 11, neo giữ đường bờ nóc cong vút tạo trọng tâm thị giác cho toàn mặt đứng.",
        "mechanicsNoteEn": "The crowning pavilion marks the street-level plaza entrance at Floor 11, anchoring upturned flying eaves that terminate the vertical silhouette."
      }
    ]
  },
  {
    "id": "spec3d-02-leifeng-pagoda",
    "titleVi": "Tháp Lôi Phong Tây Hồ (Tháp Đồng Bát Giác 5 Tầng)",
    "titleEn": "Leifeng Pagoda of West Lake (5-Story Octagonal Bronze Pagoda)",
    "titleZh": "杭州西湖雷峰塔",
    "eraVi": "Khởi dựng năm 975 thời Ngô Việt, trùng kiến vỏ đồng bảo tồn phế tích năm 2002",
    "eraEn": "Originally built in 975 CE (Wuyue Kingdom), reconstructed with bronze cladding over Song ruins in 2002",
    "dimensionsReal": "Total height 71.679 m (including 16.1 m spire); 5 octagonal exterior stories over a 9.8 m archaeological protective podium",
    "learningHighlightVi": "Kết hợp cấu trúc bảo vệ phế tích gạch Nam Tống bên trong lòng đế với 5 tầng tháp bát giác lợp ngói đồng đúc chịu ăn mòn hơi ẩm Tây Hồ.",
    "learningHighlightEn": "Integrates a protective archaeological vault over the original 975 CE brick core with a five-story octagonal bronze-tiled pagoda engineered to resist West Lake humidity.",
    "archSpec": {
      "roofStyle": "cuanjian",
      "juzheCurve": 1.49,
      "feiyanLift": 0.24,
      "tileKind": "bronze",
      "dougongSpec": {
        "tiers": 5,
        "bracketStyle": "Wuyue-Song five-stepped octagonal copper-clad Dougong",
        "spacingM": 0.42
      },
      "balustradeSpec": {
        "material": "wood",
        "pattern": "Southern Song octagonal lotus-post perimeter balustrade",
        "heightM": 1.08
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh tháp bát giác từ đồi Tịch Chiếu",
        "labelEn": "Octagonal Elevation from Sunset Hill",
        "pos": [
          16.0,
          12.0,
          18.0
        ],
        "target": [
          0.0,
          8.5,
          0.0
        ]
      },
      {
        "labelVi": "Mặt cắt bảo tồn phế tích gạch thời Ngô Việt",
        "labelEn": "Wuyue Brick Ruin Core Cutaway",
        "pos": [
          10.0,
          4.0,
          11.0
        ],
        "target": [
          0.0,
          2.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh mái đồng Toản Tiêm & tháp sát",
        "labelEn": "Bronze Cuanjian Roof & Spire Finial",
        "pos": [
          -11.0,
          18.0,
          12.0
        ],
        "target": [
          0.0,
          14.5,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-wuyue-brick-ruin-core",
        "nameVi": "Phế Tích Lõi Gạch Thời Ngô Việt (975)",
        "nameEn": "Preserved 975 CE Wuyue Brick Ruin Core",
        "nameZh": "吴越国古塔砖石遗址核心",
        "geometryType": "MasonryTerrace",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "18.5m octagonal diameter x 6.5m preserved core",
        "explodeOffset": [
          0.0,
          -2.5,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#75726d",
          "roughness": 0.89,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khối gạch xám cổ được bảo tồn nguyên trạng tại tâm đế tháp, tách biệt hoàn toàn với hệ móng mới để không chịu thêm bất kỳ tải trọng đè nén nào.",
        "mechanicsNoteEn": "The original matte grey brick core remains untouched inside the base vault, structurally decoupled from the new perimeter foundation so zero new load bears upon the relics."
      },
      {
        "partId": "p02-protective-stone-podium",
        "nameVi": "Đế Tháp Bát Giác Bọc Gạch Xám & Đá Hộc",
        "nameEn": "Octagonal Archaeological Protective Podium",
        "nameZh": "八角形遗址保护台座",
        "geometryType": "MasonryTerrace",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "34.0m octagonal span x 9.8m height",
        "explodeOffset": [
          0.0,
          -0.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6b6a67",
          "roughness": 0.86,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bệ bát giác nhịp lớn vượt hoàn toàn qua khu di tích gạch cổ bằng hệ dầm vòng chu vi, truyền lực đều xuống nền đá gốc đồi Tịch Chiếu.",
        "mechanicsNoteEn": "A long-span octagonal perimeter podium bridges completely over the buried ruins, channeling superstructure loads straight into the bedrock of Sunset Hill."
      },
      {
        "partId": "p03-octagonal-structural-shaft",
        "nameVi": "Khung Thân Tháp Bát Giác 5 Tầng",
        "nameEn": "Five-Story Octagonal Structural Tower Frame",
        "nameZh": "五层八角形塔身结构框架",
        "geometryType": "TimberFrame",
        "surfaceTex": "wood",
        "dimensionsSpec": "20.4m base diameter tapering to 14.2m x 36.0m height",
        "explodeOffset": [
          0.0,
          1.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6d2f24",
          "roughness": 0.62,
          "metalness": 0.05,
          "clearcoat": 0.12,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mặt bằng bát giác đều thu nhỏ dần theo tỷ lệ hình học từ tầng 1 lên tầng 5, giảm lực cản gió bão và hạ thấp trọng tâm khối tháp.",
        "mechanicsNoteEn": "The symmetrical octagonal plan tapers progressively from Story 1 to Story 5, reducing typhoon wind drag and lowering the tower center of gravity."
      },
      {
        "partId": "p04-octagonal-veranda-balustrades",
        "nameVi": "Hành Lang Bình Tọa & Lan Can Chu Vi 5 Tầng",
        "nameEn": "Five-Tier Octagonal Veranda Balustrades",
        "nameZh": "五层平座回廊栏杆",
        "geometryType": "LatticeBalustradeMesh",
        "surfaceTex": "palaceDoor",
        "dimensionsSpec": "21.8m perimeter ring x 1.08m rail height per tier",
        "explodeOffset": [
          0.0,
          3.2,
          3.2
        ],
        "pbrMaterial": {
          "colorHex": "#823225",
          "roughness": 0.58,
          "metalness": 0.05,
          "clearcoat": 0.15,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ hành lang Bình Tọa vòng quanh tám cạnh giúp phân tách không gian quan sát Tây Hồ với lõi cầu thang và bảo vệ mặt tường trong khỏi mưa tạt.",
        "mechanicsNoteEn": "Perimeter Pingzuo balconies encircle all eight faces, providing viewing decks over West Lake while shielding the inner tower core from driving rain."
      },
      {
        "partId": "p05-bronze-clad-dougong",
        "nameVi": "Cụm Đấu Củng Bọc Đồng 5 Tầng",
        "nameEn": "Bronze-Clad Five-Tier Dougong Brackets",
        "nameZh": "铜饰五铺作斗拱层",
        "geometryType": "DougongCluster",
        "surfaceTex": "bronze",
        "dimensionsSpec": "8 corner sets + 24 inter-column sets per floor",
        "explodeOffset": [
          0.0,
          5.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7c6343",
          "roughness": 0.42,
          "metalness": 0.78,
          "clearcoat": 0.15,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đấu củng năm tầng vươn đỡ các góc mái bát giác vểnh cao, lớp đồng đúc tạo độ bền oxy hóa tự nhiên trước hơi ẩm ven hồ.",
        "mechanicsNoteEn": "Five-stepped Dougong clusters carry the deep octagonal eaves; cast bronze cladding develops a stable protective patina in the lakeside climate."
      },
      {
        "partId": "p06-tiered-bronze-eaves",
        "nameVi": "Hệ Mái Hiên Ngói Đồng 4 Tầng Thân",
        "nameEn": "Four-Tiered Octagonal Bronze Waist Eaves",
        "nameZh": "四层八角铜瓦腰檐",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "bronze",
        "dimensionsSpec": "24.8m outer eave diameter tapering to 18.2m",
        "explodeOffset": [
          0.0,
          7.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8a6d46",
          "roughness": 0.38,
          "metalness": 0.82,
          "clearcoat": 0.2,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bốn tầng mái hiên đồng dập định hình cong theo độ võng Cử Chiết 1.49 giúp thoát nước tập trung tại tám góc đao có gắn chuông gió đồng.",
        "mechanicsNoteEn": "Four bronze waist eaves shaped to a 1.49 Juzhe profile channel runoff cleanly to eight upturned corner ridges fitted with bronze wind bells."
      },
      {
        "partId": "p07-cuanjian-bronze-roof",
        "nameVi": "Mái Đỉnh Toản Tiêm Bát Giác Lợp Ngói Đồng",
        "nameEn": "Octagonal Cuanjian Bronze Crown Roof",
        "nameZh": "八角攒尖铜瓦顶",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "bronze",
        "dimensionsSpec": "16.8m octagonal base x 5.4m curved roof height",
        "explodeOffset": [
          0.0,
          9.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#997848",
          "roughness": 0.36,
          "metalness": 0.85,
          "clearcoat": 0.22,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tám sống mái chính hội tụ đồng tâm tại đỉnh tháp tạo kết cấu vỏ nón cong tám múi, phân bố lực nén đều vào tám cột góc tầng năm.",
        "mechanicsNoteEn": "Eight curved hip ridges converge concentrically at the apex, forming an octagonal shell that directs compressive loads into the eight fifth-floor corner columns."
      },
      {
        "partId": "p08-gilt-bronze-spire",
        "nameVi": "Tháp Sát Đồng Mạ Vàng & Bầu Lộ Bàn",
        "nameEn": "Gilt-Bronze Pagoda Spire & Dew-Basin Finial",
        "nameZh": "鎏金铜塔刹与相轮",
        "geometryType": "LatheColumn",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Height 16.1m; base pedestal diameter 2.6m",
        "explodeOffset": [
          0.0,
          12.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#c89b3c",
          "roughness": 0.28,
          "metalness": 0.9,
          "clearcoat": 0.25,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tháp sát cao 16.1 m đóng vai trò đối trọng đỉnh mái và cột thu lôi tích hợp, neo chặt tám đường sống mái hội tụ tại tâm đỉnh.",
        "mechanicsNoteEn": "The 16.1 m spire serves simultaneously as an apex compression lock for the eight roof ridges and an integrated lightning dissipation rod."
      }
    ]
  },
  {
    "id": "spec3d-03-yellow-crane-tower",
    "titleVi": "Lầu Hoàng Hạc Vũ Hán (Tam Trùng Thiềm Bay)",
    "titleEn": "Yellow Crane Tower of Wuhan (Triple Flying-Eave Pavilion)",
    "titleZh": "武汉黄鹤楼",
    "eraVi": "Khởi dựng năm 223 thời Tam Quốc (Đông Ngô), trùng kiến 5 tầng trên đồi Xà Sơn năm 1985",
    "eraEn": "Originally founded in 223 CE (Eastern Wu), reconstructed as a five-story pavilion on Snake Hill in 1985",
    "dimensionsReal": "Total height 51.4 m; base footprint 30.0 m x 30.0 m; 72 upturned flying eaves clad in yellow glazed tiles",
    "learningHighlightVi": "Hệ mái Yết Sơn Tam Trùng Thiềm kết hợp 72 góc mái bay có độ vểnh Phi Diêm 0.30, tạo hình đôi cánh hạc giang rộng trên đỉnh đồi Xà Sơn bên sông Trường Giang.",
    "learningHighlightEn": "Multi-layered Xieshan triple flying eaves with 72 upturned corners at a 0.30 Feiyan lift evoke outspread crane wings overlooking the Yangtze River from Snake Hill.",
    "archSpec": {
      "roofStyle": "xieshan",
      "juzheCurve": 1.5,
      "feiyanLift": 0.3,
      "tileKind": "tile",
      "dougongSpec": {
        "tiers": 5,
        "bracketStyle": "Qing-style multi-layered cantilevered bracket clusters",
        "spacingM": 0.48
      },
      "balustradeSpec": {
        "material": "marble",
        "pattern": "White marble cloud-scroll and crane-motif carved panels",
        "heightM": 1.12
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh 5 tầng và 72 góc mái bay",
        "labelEn": "Full Five-Story Flying-Eave Elevation",
        "pos": [
          18.0,
          12.5,
          20.0
        ],
        "target": [
          0.0,
          9.0,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh Tam Trùng Thiềm & độ vểnh Phi Diêm 0.30",
        "labelEn": "Triple Eaves & 0.30 Feiyan Lift Detail",
        "pos": [
          11.0,
          14.0,
          13.0
        ],
        "target": [
          0.0,
          11.5,
          0.0
        ]
      },
      {
        "labelVi": "Bệ đá cẩm thạch & hành lang cột son tầng 1",
        "labelEn": "Marble Terrace & Ground Colonnade",
        "pos": [
          -13.0,
          5.5,
          14.0
        ],
        "target": [
          0.0,
          3.0,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-snake-hill-marble-terrace",
        "nameVi": "Đài Bệ Đá Cẩm Thạch Trắng Đồi Xà Sơn",
        "nameEn": "Snake Hill White Marble Stepped Terrace",
        "nameZh": "蛇山汉白玉台基",
        "geometryType": "MasonryTerrace",
        "surfaceTex": "marble",
        "dimensionsSpec": "36.0m x 36.0m x 3.8m stepped marble podium",
        "explodeOffset": [
          0.0,
          -2.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#dcd8cf",
          "roughness": 0.82,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đài bệ đá cẩm thạch nhám tự nhiên chia ba bậc nâng cốt sàn lầu lên cao hơn tán cây đồi Xà Sơn, phân bố tải trọng từ 72 cột trụ xuống móng đá gốc.",
        "mechanicsNoteEn": "The matte white marble stepped podium elevates the pavilion floor above Snake Hill foliage and distributes loads from 72 structural columns into bedrock."
      },
      {
        "partId": "p02-marble-balustrade-ring",
        "nameVi": "Lan Can Đá Chạm Mây & Bậc Thang Bốn Mặt",
        "nameEn": "Carved Marble Balustrades & Four-Way Stairways",
        "nameZh": "云纹汉白玉栏板与踏道",
        "geometryType": "LatticeBalustradeMesh",
        "surfaceTex": "marble",
        "dimensionsSpec": "35.2m perimeter x 1.12m balustrade height",
        "explodeOffset": [
          0.0,
          -0.6,
          3.4
        ],
        "pbrMaterial": {
          "colorHex": "#e4e0d8",
          "roughness": 0.8,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ lan can đá mộng chốt liên kết quanh bốn mặt bệ đài giúp cố định mép nền lát đá và dẫn lối tiếp cận đối xứng từ bốn hướng.",
        "mechanicsNoteEn": "Mortised marble balusters lock the terrace edge paving in place while framing symmetrical four-way ceremonial stairways."
      },
      {
        "partId": "p03-vermilion-colonnade-72",
        "nameVi": "Hệ 72 Cột Son Chu Vi 5 Tầng",
        "nameEn": "72 Vermilion Perimeter Columns Across 5 Tiers",
        "nameZh": "五层七十二根朱漆大柱",
        "geometryType": "LatheColumn",
        "surfaceTex": "wood",
        "dimensionsSpec": "72 columns, 0.72m base diameter, 5 stepped levels",
        "explodeOffset": [
          0.0,
          1.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8e261c",
          "roughness": 0.48,
          "metalness": 0.05,
          "clearcoat": 0.2,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "72 cột sơn son bố trí đồng tâm quanh lõi kết cấu chịu toàn bộ tải trọng các tầng mái đua sâu, tạo hành lang thoáng bốn mặt đón gió sông Trường Giang.",
        "mechanicsNoteEn": "Seventy-two vermilion columns arranged concentrically carry the deep overhanging eaves while leaving open wrap-around galleries facing the Yangtze River."
      },
      {
        "partId": "p04-caihua-beams-and-lintels",
        "nameVi": "Hệ Dầm Ngang & Xà Vẽ Thái Họa Kim Long",
        "nameEn": "Polychrome Caihua Lintels & Tie Beams",
        "nameZh": "彩画额枋与梁架",
        "geometryType": "TimberFrame",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "28.0m x 28.0m multi-tier beam grid",
        "explodeOffset": [
          0.0,
          3.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#2d5a6b",
          "roughness": 0.5,
          "metalness": 0.1,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các dầm giằng ngang trang trí Thái Họa thanh lục khóa chặt đầu cột theo hai phương trực giao, chống xoắn ngang khi gió mạnh thổi dọc lưu vực sông.",
        "mechanicsNoteEn": "Polychrome blue-green Caihua tie beams lock column tops orthogonally, preventing torsional sway during high winds along the Yangtze valley."
      },
      {
        "partId": "p05-dougong-bracket-belts",
        "nameVi": "Vành Đai Đấu Củng Năm Tầng",
        "nameEn": "Five-Tier Cantilevered Dougong Bracket Belts",
        "nameZh": "五层出挑斗拱带",
        "geometryType": "DougongCluster",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "5 perimeter bracket rings; 0.48m spacing",
        "explodeOffset": [
          0.0,
          4.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#9b3926",
          "roughness": 0.52,
          "metalness": 0.08,
          "clearcoat": 0.15,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Vành đai đấu củng tầng tầng vươn ra nâng đỡ hệ tàu mái sâu, chuyển đổi lực cắt từ các cánh mái bay thành lực nén trực tiếp vào đỉnh cột.",
        "mechanicsNoteEn": "Layered Dougong belts extend outward beneath the deep eaves, converting bending shear from the soaring roof wings into direct axial compression on the columns."
      },
      {
        "partId": "p06-lower-triple-flying-eaves",
        "nameVi": "Hệ Mái Tam Trùng Thiềm Bay Tầng 1-3",
        "nameEn": "Lower Triple Flying-Eave Canopies (Floors 1-3)",
        "nameZh": "一至三层三重飞檐",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "tile",
        "dimensionsSpec": "34.5m lower span tapering to 27.0m; feiyanLift 0.30",
        "explodeOffset": [
          0.0,
          6.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#d49b27",
          "roughness": 0.34,
          "metalness": 0.12,
          "clearcoat": 0.45,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Ba tầng mái ngói lưu ly vàng đan xen các mái phụ nhô ra ở bốn mặt chính tạo hiệu ứng tầng lớp so le, dẫn nước mưa tách biệt theo từng cấp mái.",
        "mechanicsNoteEn": "Three interlocking tiers of yellow glazed ceramic tiles with projecting dormer eaves stagger rainwater runoff and build the signature layered crane-wing silhouette."
      },
      {
        "partId": "p07-upper-xieshan-wing-roofs",
        "nameVi": "Hệ Mái Yết Sơn Đôi Cánh Tầng 4-5",
        "nameEn": "Upper Xieshan Winged Roofs (Floors 4-5)",
        "nameZh": "四至五层重檐歇山飞翼顶",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "tile",
        "dimensionsSpec": "24.0m to 18.5m span; juzheCurve 1.50",
        "explodeOffset": [
          0.0,
          9.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#dfb034",
          "roughness": 0.32,
          "metalness": 0.15,
          "clearcoat": 0.48,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mái Yết Sơn tầng trên vểnh mạnh ở góc Phi Diêm 0.30 với độ võng Cử Chiết 1.50, giúp giảm áp lực nâng của gió ngược trên cao độ 45 m.",
        "mechanicsNoteEn": "Upper Xieshan roofs sweep upward at a 0.30 Feiyan lift and 1.50 Juzhe curve, aerodynamically relieving wind uplift pressures at 45 m elevation."
      },
      {
        "partId": "p08-gilt-baoding-finial",
        "nameVi": "Bầu Đỉnh Đồng Mạ Vàng & Bờ Nóc Hạc Bay",
        "nameEn": "Gilt-Bronze Baoding Finial & Ridge Ornaments",
        "nameZh": "鎏金宝顶与吻兽屋脊",
        "geometryType": "LatheColumn",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Height 4.2m; central ridge length 11.4m",
        "explodeOffset": [
          0.0,
          11.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#d8aa3e",
          "roughness": 0.26,
          "metalness": 0.88,
          "clearcoat": 0.25,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bầu đỉnh bằng đồng mạ vàng nặng hàng tấn ghìm chặt điểm giao giữa sống mái chính và bốn sống mái xiên, chống tốc ngói trong bão lớn.",
        "mechanicsNoteEn": "The heavy gilt-bronze Baoding finial weights down the intersection of main and hip ridges, anchoring the glazed tiles against severe storms."
      }
    ]
  },
  {
    "id": "spec3d-04-suzhou-garden-pavilion",
    "titleVi": "Đình Tứ Giác Thuyết Minh Viên Lâm Tô Châu",
    "titleEn": "Suzhou Classical Garden Four-Sided Pavilion (Jiangnan Sifang Ting)",
    "titleZh": "苏州园林四角亭",
    "eraVi": "Phong cách Viên Lâm Giang Nam thời Minh - Thanh (thế kỷ 16-18)",
    "eraEn": "Ming-Qing Jiangnan classical garden architecture (16th-18th centuries)",
    "dimensionsReal": "Footprint 4.6 m x 4.6 m; total height 6.8 m; upturned Qiangjiao eave projection 1.45 m",
    "learningHighlightVi": "Đình Tứ Giác Giang Nam dùng kết cấu khung gỗ thanh mảnh, mái Toản Tiêm ngói xám bản mảnh vểnh cao kiểu Thức Giang Nam và lan can Mỹ Nhân Kháo hoa mai.",
    "learningHighlightEn": "A slender Jiangnan timber pavilion topped by a soaring slate-tile Cuanjian roof with upturned Qiangjiao eaves and plum-blossom Meirenkao reclining balustrades.",
    "archSpec": {
      "roofStyle": "cuanjian",
      "juzheCurve": 1.51,
      "feiyanLift": 0.32,
      "tileKind": "slateTile",
      "dougongSpec": {
        "tiers": 2,
        "bracketStyle": "Jiangnan slender Xiangshan-bang bracket and hanging lotus drops",
        "spacingM": 0.38
      },
      "balustradeSpec": {
        "material": "wood",
        "pattern": "Plum-blossom lattice with curved Meirenkao reclining bench rail",
        "heightM": 0.92
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh đình tứ giác bên hồ đá Thái Hồ",
        "labelEn": "Full Pavilion View by Taihu Rock Pond",
        "pos": [
          8.5,
          5.5,
          9.5
        ],
        "target": [
          0.0,
          3.2,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh lan can hoa mai & ghế tựa Mỹ Nhân Kháo",
        "labelEn": "Plum-Blossom Lattice & Meirenkao Bench Detail",
        "pos": [
          4.8,
          2.2,
          5.2
        ],
        "target": [
          0.0,
          1.5,
          0.0
        ]
      },
      {
        "labelVi": "Góc nhìn mái Toản Tiêm vểnh góc Thương Giác",
        "labelEn": "Upturned Qiangjiao Cuanjian Roof Angle",
        "pos": [
          -7.5,
          7.2,
          8.0
        ],
        "target": [
          0.0,
          4.8,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-taihu-stone-base",
        "nameVi": "Nền Đá Thanh Thạch & Bậc Cấp Ven Hồ",
        "nameEn": "Bluestone Terrace & Waterside Step Base",
        "nameZh": "青石台基与临水踏步",
        "geometryType": "MasonryTerrace",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "5.4m x 5.4m x 0.75m bluestone plinth",
        "explodeOffset": [
          0.0,
          -1.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#76797c",
          "roughness": 0.85,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Nền lát đá thanh thạch ghép khít đặt trên móng cọc gỗ ngâm nước ven ao, chống lún lệch trong địa chất đất bùn vùng đồng bằng Thái Hồ.",
        "mechanicsNoteEn": "Fitted bluestone slabs rest on submerged timber piles along the pond edge, preventing differential settlement in soft Taihu alluvial soil."
      },
      {
        "partId": "p02-four-corner-columns",
        "nameVi": "Bốn Cột Tròn Gỗ Sam Giang Nam & Chân Tảng Đá",
        "nameEn": "Four Jiangnan Fir Columns & Drum Plinths",
        "nameZh": "杉木圆柱与鼓镜柱础",
        "geometryType": "LatheColumn",
        "surfaceTex": "wood",
        "dimensionsSpec": "4 columns, 0.28m diameter x 3.2m height",
        "explodeOffset": [
          0.0,
          -0.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#4b2e21",
          "roughness": 0.64,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bốn cột gỗ sam vát nhẹ độ thu ngọn (Thâu Phân) đứng trên chân tảng hình trống đá nhằm cách ly hoàn toàn thớ gỗ khỏi hơi ẩm mặt hồ.",
        "mechanicsNoteEn": "Four gently tapered fir columns sit atop carved stone drum plinths, isolating end-grain timber from pondside capillary moisture."
      },
      {
        "partId": "p03-plum-blossom-meirenkao",
        "nameVi": "Lan Can Hoa Mai & Ghế Tựa Mỹ Nhân Kháo",
        "nameEn": "Plum-Blossom Lattice Balustrade & Meirenkao Bench",
        "nameZh": "梅花纹美人靠栏杆",
        "geometryType": "LatticeBalustradeMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "3 sides x 3.8m span x 0.92m curved backrest",
        "explodeOffset": [
          0.0,
          0.8,
          2.4
        ],
        "pbrMaterial": {
          "colorHex": "#5c3827",
          "roughness": 0.58,
          "metalness": 0.0,
          "clearcoat": 0.08,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Ghế tựa cong ra ngoài mặt đình kèm khung nan hoa mai liên kết trực tiếp vào thân cột bằng mộng xuyên, vừa làm thanh giằng ngang vừa mở rộng không gian ngồi ngắm cảnh.",
        "mechanicsNoteEn": "Outward-curving Meirenkao benches with plum-blossom latticework tenon directly into the columns, bracing the lower frame while expanding seating views."
      },
      {
        "partId": "p04-guaziluo-hanging-fascia",
        "nameVi": "Yếm Gỗ Chạm Trổ Quải Lạc & Hoa Văn Băng Liệt",
        "nameEn": "Carved Guaziluo Hanging Fascia & Lattice Valance",
        "nameZh": "冰裂梅花挂落",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "wood",
        "dimensionsSpec": "4 bays x 3.9m width x 0.65m drop valance",
        "explodeOffset": [
          0.0,
          2.2,
          1.8
        ],
        "pbrMaterial": {
          "colorHex": "#663d28",
          "roughness": 0.55,
          "metalness": 0.0,
          "clearcoat": 0.1,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khung Quải Lạc chạm rỗng treo dưới thanh xà hiên đóng khung cảnh quan viên lâm như bức tranh thủy mặc mà không cản gió lưu thông qua đình.",
        "mechanicsNoteEn": "Openwork Guaziluo hanging valances below the eave lintels frame garden vistas like scroll paintings while permitting unobstructed summer breezes."
      },
      {
        "partId": "p05-xiangshan-timber-frame",
        "nameVi": "Hệ Vì Kèo Đài Lương Thu Nhỏ Kiểu Hương Sơn Bang",
        "nameEn": "Xiangshan-Bang Slender Timber Truss & Eave Brackets",
        "nameZh": "香山帮抬梁木构架",
        "geometryType": "DougongCluster",
        "surfaceTex": "wood",
        "dimensionsSpec": "4.6m x 4.6m x 1.35m octagonal-in-square truss",
        "explodeOffset": [
          0.0,
          3.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#533424",
          "roughness": 0.6,
          "metalness": 0.0,
          "clearcoat": 0.08,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Nghệ nhân Hương Sơn Bang dùng dầm cong Nguyệt Lương thanh mảnh kết hợp xà bát giác nội tiếp chuyển tiếp êm từ mặt bằng vuông bốn cột lên mái chóp nhọn.",
        "mechanicsNoteEn": "Xiangshan-bang craftsmen employ slender curved crescent beams (Yueliang) to transition smoothly from the four-column square plan into the pointed roof frame."
      },
      {
        "partId": "p06-upturned-qiangjiao-rafters",
        "nameVi": "Hệ Đòn Tay & Xà Góc Vểnh Thương Giác",
        "nameEn": "Upturned Qiangjiao Flying Corner Rafters",
        "nameZh": "戗角发戗飞椽系统",
        "geometryType": "TimberFrame",
        "surfaceTex": "wood",
        "dimensionsSpec": "4 radial corner assemblies; 1.45m projection",
        "explodeOffset": [
          0.0,
          5.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6b452d",
          "roughness": 0.62,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cấu kiện Thương Giác xếp quạt theo độ nâng 0.32 tạo đường cong vút nhẹ đặc trưng của đình Tô Châu, giảm cảm giác nặng nề của mái ngói.",
        "mechanicsNoteEn": "Fanned Qiangjiao corner rafters sweep upward at a 0.32 lift, producing the weightless skyward curve characteristic of Suzhou garden pavilions."
      },
      {
        "partId": "p07-cuanjian-slate-roof",
        "nameVi": "Mái Toản Tiêm Tứ Giác Lợp Ngói Xám Bản Mảnh",
        "nameEn": "Four-Sided Cuanjian Dark Slate-Tile Roof",
        "nameZh": "四角攒尖小青瓦顶",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "slateTile",
        "dimensionsSpec": "6.8m eave span x 2.65m height; juzheCurve 1.51",
        "explodeOffset": [
          0.0,
          7.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#363b40",
          "roughness": 0.66,
          "metalness": 0.04,
          "clearcoat": 0.1,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Ngói xám Tiểu Thanh Ngõa nhẹ hơn ngói lưu ly cung đình, cho phép uốn đường võng Cử Chiết 1.51 sâu và thanh thoát trên bốn cột gỗ mảnh.",
        "mechanicsNoteEn": "Lightweight dark Xiaoqingwa slate tiles weigh far less than imperial glazed tiles, enabling a deep 1.51 Juzhe curvature supported by four slender columns."
      },
      {
        "partId": "p08-terracotta-lotus-finial",
        "nameVi": "Bầu Đỉnh Gốm Xám Hình Hồ Lô & Bờ Nóc Dây Cuốn",
        "nameEn": "Grey Terracotta Gourd Finial & Flared Ridge Ends",
        "nameZh": "青陶葫芦宝顶与嫩戗脊",
        "geometryType": "LatheColumn",
        "surfaceTex": "slateTile",
        "dimensionsSpec": "Height 0.95m; base diameter 0.42m",
        "explodeOffset": [
          0.0,
          9.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#484d52",
          "roughness": 0.72,
          "metalness": 0.02,
          "clearcoat": 0.08,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bầu đỉnh gốm xám khóa kín đỉnh chóp bốn sống mái hội tụ, chống thấm nước mưa tại tâm đỉnh đồng thời hòa sắc trầm mặc cùng tường trắng ngói xám Giang Nam.",
        "mechanicsNoteEn": "The matte terracotta gourd finial seals the four-ridge apex against water ingress while harmonizing with the understated Jiangnan black-and-white palette."
      }
    ]
  },
  {
    "id": "spec3d-05-pingyao-south-gate",
    "titleVi": "Thành Cổ Bình Dao Nam Môn (Nghênh Huân Môn & Tiễn Lâu)",
    "titleEn": "Pingyao Ancient City South Gate (Yingxun Gate & Watchtower)",
    "titleZh": "平遥古城迎薰门（南门）",
    "eraVi": "Mở rộng xây bọc gạch năm 1370 thời Minh Hồng Vũ, trùng tu thời Thanh",
    "eraEn": "Expanded and brick-clad in 1370 CE (Ming Hongwu era), restored in the Qing dynasty",
    "dimensionsReal": "Rampart height 10.0 m; base width 10.0 m; Yingxun Gate watchtower height 16.5 m; barbican courtyard 32.0 m x 28.0 m",
    "learningHighlightVi": "Hệ phòng thủ thành cổ Bình Dao gồm lõi đất nện bọc gạch thành nhám cao (roughness 0.88), cổng vòm bán nguyệt, thành úng và tháp tiễn lâu mái Yết Sơn hai tầng.",
    "learningHighlightEn": "Pingyao military defenses combine a rammed-earth core encased in matte fortress brick (roughness 0.88), a vaulted gatehouse, an outer barbican, and a double-eave Xieshan watchtower.",
    "archSpec": {
      "roofStyle": "xieshan",
      "juzheCurve": 1.46,
      "feiyanLift": 0.21,
      "tileKind": "slateTile",
      "dougongSpec": {
        "tiers": 5,
        "bracketStyle": "Ming-Qing Shanxi five-stepped defensive watchtower Dougong",
        "spacingM": 0.46
      },
      "balustradeSpec": {
        "material": "wood",
        "pattern": "Fortified wooden gallery rail behind crenelated brick parapets",
        "heightM": 1.15
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh Nam Môn & Thành Úng phòng thủ",
        "labelEn": "South Gate & Barbican Defensive Overview",
        "pos": [
          20.0,
          13.0,
          24.0
        ],
        "target": [
          0.0,
          6.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh tường gạch thành cổ & cổng vòm",
        "labelEn": "Fortress Brick Rampart & Vaulted Gate Close-up",
        "pos": [
          10.0,
          5.5,
          16.0
        ],
        "target": [
          0.0,
          4.5,
          0.0
        ]
      },
      {
        "labelVi": "Tháp Tiễn Lâu mái Yết Sơn nhìn từ mặt thành",
        "labelEn": "Xieshan Watchtower from Rampart Walkway",
        "pos": [
          -14.0,
          14.5,
          14.0
        ],
        "target": [
          0.0,
          10.5,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-rammed-earth-core",
        "nameVi": "Lõi Tường Thành Đất Nện Nén Lớp",
        "nameEn": "Compacted Rammed-Earth Rampart Core",
        "nameZh": "夯土城墙核心",
        "geometryType": "MasonryTerrace",
        "surfaceTex": "rammedEarth",
        "dimensionsSpec": "34.0m x 9.2m x 9.5m trapezoidal earth core",
        "explodeOffset": [
          0.0,
          -2.6,
          -2.5
        ],
        "pbrMaterial": {
          "colorHex": "#8c7a61",
          "roughness": 0.92,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lõi đất hoàng thổ Sơn Tây trộn vôi nện chặt từng lớp 15 cm hấp thụ xung lực pháo kích và tạo khối nền ổn định cho lớp áo gạch bên ngoài.",
        "mechanicsNoteEn": "Shanxi loess mixed with lime and rammed in 15 cm lifts absorbs artillery impact while forming a dense structural core beneath the brick casing."
      },
      {
        "partId": "p02-fortress-brick-rampart",
        "nameVi": "Lớp Áo Tường Gạch Thành Cổ & Vòm Cổng Nam Môn",
        "nameEn": "Fortress Brick Rampart Casing & Vaulted Gate Tunnel",
        "nameZh": "青砖包砌城台与拱券门洞",
        "geometryType": "ArchGateVault",
        "surfaceTex": "fortressBrick",
        "dimensionsSpec": "36.0m x 10.8m x 10.0m battered masonry wall",
        "explodeOffset": [
          0.0,
          -0.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5f5d59",
          "roughness": 0.88,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tường gạch xám xây giật mái dốc (Thu Phân) với vòm cuốn nhiều lớp gạch truyền tải trọng tháp tiễn lâu vòng qua khoang cổng rộng 4.2 m.",
        "mechanicsNoteEn": "Battered fortress brick walls (roughness 0.88, clearcoat 0) and multi-ring brick barrel vaults channel watchtower weight safely around the 4.2 m gate passage."
      },
      {
        "partId": "p03-crenelated-parapets",
        "nameVi": "Tường Đốn Răng Cưa & Lỗ Châu Mai Phòng Thủ",
        "nameEn": "Crenelated Battlements & Arrow Embrasures",
        "nameZh": "垛口女墙与射孔",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "fortressBrick",
        "dimensionsSpec": "36.0m perimeter x 1.85m merlon height",
        "explodeOffset": [
          0.0,
          1.4,
          3.4
        ],
        "pbrMaterial": {
          "colorHex": "#666460",
          "roughness": 0.88,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ tường răng cưa cao 1.85 m che chắn cung thủ trên mặt thành, mỗi đốn gạch có khe quan sát và lỗ bắn tên góc thấp xuống chân tường.",
        "mechanicsNoteEn": "Brick merlons rising 1.85 m shield defenders along the rampart walkway, incorporating vertical arrow slits and downward observation embrasures."
      },
      {
        "partId": "p04-studded-iron-gate-leaves",
        "nameVi": "Cánh Cổng Gỗ Nạm Đinh Đồng Thành Cổ",
        "nameEn": "Iron-Studded Timber Fortress Gate Leaves",
        "nameZh": "包铁门钉古城大门",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "gateStuds",
        "dimensionsSpec": "4.2m width x 4.8m height x 0.22m double leaves",
        "explodeOffset": [
          0.0,
          -0.4,
          4.8
        ],
        "pbrMaterial": {
          "colorHex": "#4c231c",
          "roughness": 0.62,
          "metalness": 0.28,
          "clearcoat": 0.1,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai cánh cổng gỗ dày bọc lá sắt và nạm đinh tán chống cháy, liên kết vào hốc trục đá trên dưới để khóa kín lối vào Nam Môn khi báo động.",
        "mechanicsNoteEn": "Thick iron-sheathed timber gate leaves reinforced with metal studs pivot in stone floor and lintel sockets to seal the vaulted tunnel against fire and battering."
      },
      {
        "partId": "p05-watchtower-timber-hall",
        "nameVi": "Khung Gỗ Hai Tầng Tháp Tiễn Lâu Nghênh Huân",
        "nameEn": "Two-Story Yingxun Watchtower Timber Frame",
        "nameZh": "迎薰门二层城楼木构架",
        "geometryType": "TimberFrame",
        "surfaceTex": "wood",
        "dimensionsSpec": "18.6m x 11.4m x 8.2m 5-bay timber core",
        "explodeOffset": [
          0.0,
          3.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6e2e22",
          "roughness": 0.6,
          "metalness": 0.04,
          "clearcoat": 0.12,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khung gỗ năm gian hai tầng kiểu Đài Lương đặt trên bệ gạch cao 10 m, dùng hệ cột thông tầng liên kết giằng chéo tăng độ ổn định trước gió cao nguyên Hoàng Thổ.",
        "mechanicsNoteEn": "A five-bay two-story Tai-liang timber frame atop the 10 m rampart uses continuous through-columns and cross-bracing to resist Loess Plateau gales."
      },
      {
        "partId": "p06-watchtower-dougong-brackets",
        "nameVi": "Hệ Đấu Củng Năm Cấp & Xà Trạm Trổ Tháp Canh",
        "nameEn": "Five-Stepped Watchtower Dougong Bracket System",
        "nameZh": "城楼五踩斗拱层",
        "geometryType": "DougongCluster",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "19.2m x 12.0m x 1.6m dual bracket belts",
        "explodeOffset": [
          0.0,
          5.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#3b5c4f",
          "roughness": 0.56,
          "metalness": 0.06,
          "clearcoat": 0.12,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đấu củng năm cấp xếp dày dưới hai tầng hiên đỡ sức nặng mái ngói xám dày mùa đông và tạo khoảng vươn bảo vệ cửa sổ bắn tên khỏi mưa tuyết.",
        "mechanicsNoteEn": "Dense five-stepped Dougong belts support heavy winter snow loads on the double eaves while overhanging enough to shelter archery shutters from sleet."
      },
      {
        "partId": "p07-double-xieshan-roof",
        "nameVi": "Mái Yết Sơn Hai Tầng Lợp Ngói Xám Sơn Tây",
        "nameEn": "Double-Eave Xieshan Grey Slate-Tile Roof",
        "nameZh": "重檐歇山灰瓦大顶",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "slateTile",
        "dimensionsSpec": "22.4m x 15.2m x 6.8m double roof; juzheCurve 1.46",
        "explodeOffset": [
          0.0,
          7.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#404449",
          "roughness": 0.68,
          "metalness": 0.04,
          "clearcoat": 0.08,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mái Yết Sơn hai tầng độ võng Cử Chiết 1.46 tạo diện mạo uy nghiêm cho cổng chính Nam Môn và thoát tuyết nhanh theo hai mái dốc trước sau.",
        "mechanicsNoteEn": "The double-eave Xieshan roof with a 1.46 Juzhe curve sheds snow cleanly off the front and rear slopes while crowning the defensive gatehouse."
      },
      {
        "partId": "p08-glazed-ridge-beasts",
        "nameVi": "Bờ Nóc Gốm Lưu Ly Xanh & Xi Vẫn Trấn Thành",
        "nameEn": "Green-Glazed Ridge Finials & Chiwen Guardians",
        "nameZh": "绿琉璃正脊与鸱吻",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Ridge length 14.2m; Chiwen height 1.25m",
        "explodeOffset": [
          0.0,
          10.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#4d7a64",
          "roughness": 0.36,
          "metalness": 0.1,
          "clearcoat": 0.35,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cặp Xi Vẫn gốm lưu ly khóa chặt hai đầu bờ nóc chính, ngăn nước thấm dọc đường ghép sống mái và tăng điểm nhấn màu sắc trên nền ngói xám Sơn Tây.",
        "mechanicsNoteEn": "Glazed ceramic Chiwen dragon-fish finials cap both ends of the main ridge, sealing masonry joints and accenting the austere grey Shanxi roof."
      }
    ]
  },
  {
    "id": "spec3d-06-guangji-bridge",
    "titleVi": "Quảng Tế Kiều Triều Châu (Cầu Khải Hợp 18 Thuyền Phao & 24 Mố Đá)",
    "titleEn": "Guangji Bridge of Chaozhou (18 Retractable Pontoons & 24 Stone Piers)",
    "titleZh": "潮州广济桥（湘子桥）",
    "eraVi": "Khởi công năm 1171 thời Nam Tống, hoàn thiện hình thái cầu phao 18 thuyền thời Minh Tuyên Đức (1435)",
    "eraEn": "Begun in 1171 CE (Southern Song), finalized as an 18-pontoon movable bridge in 1435 CE (Ming Xuande era)",
    "dimensionsReal": "Total length 518.0 m across Han River; 24 masonry piers (12 west + 12 east); 97.3 m central channel bridged by 18 wooden pontoons",
    "learningHighlightVi": "Cây cầu khải hợp sớm bậc nhất thế giới: kết hợp cầu dầm đá có 24 lầu cầu mái Yết Sơn hai bên với đoạn giữa gồm 18 thuyền phao gỗ mở ra cho tàu thuyền đi qua.",
    "learningHighlightEn": "One of the world earliest movable bridges, combining stone-beam spans topped with 24 Xieshan pavilions on each flank and a central 18-boat retractable wooden pontoon section.",
    "archSpec": {
      "roofStyle": "xieshan",
      "juzheCurve": 1.48,
      "feiyanLift": 0.26,
      "tileKind": "slateTile",
      "dougongSpec": {
        "tiers": 3,
        "bracketStyle": "Chaoshan coastal three-tiered timber pavilion brackets",
        "spacingM": 0.44
      },
      "balustradeSpec": {
        "material": "wood",
        "pattern": "Chaoshan slatted timber bridge-kiosk parapet and tie-rail",
        "heightM": 1.02
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh cầu đá 24 mố & đoạn 18 thuyền phao giữa sông Hàn",
        "labelEn": "Full Han River Span: 24 Piers & 18 Central Pontoons",
        "pos": [
          24.0,
          10.5,
          22.0
        ],
        "target": [
          0.0,
          2.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh đoạn 18 thuyền phao rút giữa & xích sắt neo",
        "labelEn": "Central 18-Pontoon Retractable Section Detail",
        "pos": [
          8.5,
          4.5,
          13.0
        ],
        "target": [
          0.0,
          1.2,
          0.0
        ]
      },
      {
        "labelVi": "Lầu cầu mái Yết Sơn trên mố đá mũi thuyền",
        "labelEn": "Xieshan Bridge Pavilions Over Cutwater Piers",
        "pos": [
          -15.0,
          6.5,
          11.0
        ],
        "target": [
          -8.0,
          3.2,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-cutwater-stone-piers-24",
        "nameVi": "Hệ 24 Mố Đá Mũi Thuyền Chia Nước Sông Hàn",
        "nameEn": "24 Cutwater Granite Masonry Piers (12 West + 12 East)",
        "nameZh": "二十四座船形分水石桥墩",
        "geometryType": "MasonryTerrace",
        "surfaceTex": "fortressBrick",
        "dimensionsSpec": "24 piers; each 11.5m x 6.2m x 7.5m pointed cutwater",
        "explodeOffset": [
          0.0,
          -2.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#73706a",
          "roughness": 0.87,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "24 mố đá hoa cương xếp hình mũi thuyền nhọn ngược dòng giúp xẻ dòng lũ sông Hàn, giảm xói lở chân móng và tạo bệ đặt lầu cầu kiên cố.",
        "mechanicsNoteEn": "Twenty-four granite piers shaped like pointed boat prows split Han River flood currents, curbing foundation scour while supporting heavy stone beams and pavilions."
      },
      {
        "partId": "p02-granite-beam-spans",
        "nameVi": "Hệ Dầm Đá Phiến Bắc Nhịp Giữa Các Mố",
        "nameEn": "Monolithic Granite Beam Deck Spans",
        "nameZh": "巨型花岗岩石梁桥面",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "22 stone-beam spans; 14.0m max beam length x 5.2m width",
        "explodeOffset": [
          0.0,
          -0.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#82807a",
          "roughness": 0.84,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các phiến đá hoa cương dài đặt gối đơn lên đầu mố đá, tạo mặt cầu tĩnh chịu tải nặng cho người đi bộ và gian hàng buôn bán hai bên bờ.",
        "mechanicsNoteEn": "Simply supported granite slabs span between adjacent masonry piers, forming rigid approach decks that carry foot traffic and commercial bridge kiosks."
      },
      {
        "partId": "p03-pontoon-boats-18",
        "nameVi": "Đội Hình 18 Thuyền Phao Gỗ Rút Giữa Dòng",
        "nameEn": "18 Retractable Wooden Pontoon Boats",
        "nameZh": "十八梭船浮桥段",
        "geometryType": "PontoonHullMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "18 hulls spanning 97.3m central channel; each 13.5m x 3.2m",
        "explodeOffset": [
          0.0,
          -1.2,
          4.2
        ],
        "pbrMaterial": {
          "colorHex": "#6d4528",
          "roughness": 0.7,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "18 thuyền gỗ đáy bằng neo theo dòng nước tạo cầu nổi linh hoạt giữa dòng chảy xiết; mỗi chiều thuyền được tách dây rút dạt vào bờ để mở luồng thông thủy.",
        "mechanicsNoteEn": "Eighteen flat-bottomed wooden pontoons bridge the deep 97.3 m main channel; crews uncouple and swing the boats aside daily to let river barges pass."
      },
      {
        "partId": "p04-pontoon-planks-and-chains",
        "nameVi": "Sàn Ván Gỗ Tháo Lắp & Xích Sắt Neo Thuyền Phao",
        "nameEn": "Removable Timber Pontoon Decking & Iron Mooring Chains",
        "nameZh": "活动木桥板与铁链锚索",
        "geometryType": "TimberFrame",
        "surfaceTex": "wood",
        "dimensionsSpec": "97.3m movable deck x 4.4m width + dual chain lines",
        "explodeOffset": [
          0.0,
          1.0,
          4.6
        ],
        "pbrMaterial": {
          "colorHex": "#805636",
          "roughness": 0.72,
          "metalness": 0.08,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tấm ván gỗ ghép mô-đun gác ngang qua 18 mạn thuyền và khóa bằng xích sắt neo vào hai mố đá đầu cầu phao, hấp thụ dao động lên xuống theo thủy triều.",
        "mechanicsNoteEn": "Modular timber deck planks rest across the 18 pontoon gunwales and anchor via iron chains to the flanking stone piers, flexing smoothly with tidal shifts."
      },
      {
        "partId": "p05-bridge-pavilion-frames",
        "nameVi": "Khung Gỗ 24 Lầu Cầu Thương Mại Trên Mố Đá",
        "nameEn": "Timber Frames of 24 Bridge Pavilions",
        "nameZh": "二十四座桥亭木构架",
        "geometryType": "TimberFrame",
        "surfaceTex": "wood",
        "dimensionsSpec": "24 pavilions; typical 8.4m x 6.0m x 4.2m per pier",
        "explodeOffset": [
          0.0,
          2.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#752d22",
          "roughness": 0.58,
          "metalness": 0.04,
          "clearcoat": 0.12,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mỗi mố đá gánh một lầu gỗ độc lập kiểu Xuyên Đẩu, biến cây cầu thành phố chợ trên sông mà không gây áp lực ngang lên các nhịp dầm đá lân cận.",
        "mechanicsNoteEn": "Each masonry pier carries an independent Chuan-dou timber pavilion, transforming the bridge into an elevated riverfront market without loading adjacent stone spans."
      },
      {
        "partId": "p06-chaoshan-balustrades",
        "nameVi": "Lan Can Gỗ & Cửa Chớp Thông Gió Lầu Cầu",
        "nameEn": "Bridge Pavilion Railings & Coastal Lattice Shutters",
        "nameZh": "潮汕桥亭木栏杆与格扇",
        "geometryType": "LatticeBalustradeMesh",
        "surfaceTex": "palaceDoor",
        "dimensionsSpec": "Continuous side rails; height 1.02m",
        "explodeOffset": [
          0.0,
          3.6,
          2.8
        ],
        "pbrMaterial": {
          "colorHex": "#8a3326",
          "roughness": 0.56,
          "metalness": 0.05,
          "clearcoat": 0.14,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lan can gỗ sơn đỏ và cửa chớp thưa giúp hạ lực cản gió bão vùng duyên hải Triều Sán đồng thời che nắng mưa cho thương nhân và khách qua sông.",
        "mechanicsNoteEn": "Lacquered timber railings and slatted shutters reduce coastal typhoon wind pressure while sheltering pedestrians and vendors crossing the Han River."
      },
      {
        "partId": "p07-pavilion-dougong-brackets",
        "nameVi": "Cụm Đấu Củng Ba Tầng & Dầm Chạm Khắc Triều Sán",
        "nameEn": "Three-Tier Chaoshan Pavilion Dougong Brackets",
        "nameZh": "潮汕三层斗拱与雕梁",
        "geometryType": "DougongCluster",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "24 pavilion eave rings; 0.44m bracket spacing",
        "explodeOffset": [
          0.0,
          5.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#964a2d",
          "roughness": 0.52,
          "metalness": 0.08,
          "clearcoat": 0.16,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ đấu củng kết hợp ván chạm gỗ đặc trưng Triều Châu đỡ tàu mái vươn rộng ra ngoài mép mố đá, thoát nước trực tiếp xuống mặt sông.",
        "mechanicsNoteEn": "Chaoshan bracket sets and carved eave beams project the roofs well beyond the pier edges, shedding rainwater straight into the river below."
      },
      {
        "partId": "p08-xieshan-pavilion-roofs",
        "nameVi": "Hệ Mái Yết Sơn Lầu Cầu & Bờ Nóc Khảm Sứ Triều Châu",
        "nameEn": "Xieshan Bridge Pavilion Roofs & Porcelain-Inlay Ridges",
        "nameZh": "歇山青瓦桥亭顶与嵌瓷屋脊",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "slateTile",
        "dimensionsSpec": "24 curved pavilion roofs; juzheCurve 1.48, feiyanLift 0.26",
        "explodeOffset": [
          0.0,
          7.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#3a4047",
          "roughness": 0.62,
          "metalness": 0.05,
          "clearcoat": 0.14,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các mái Yết Sơn cong mềm nối tiếp nhau dọc 24 mố đá tạo nhịp điệu kiến trúc liên hoàn, bờ nóc khảm sứ chịu mặn tốt trước gió biển.",
        "mechanicsNoteEn": "Repeating Xieshan slate roofs along all 24 piers form a rhythmic skyline, while porcelain-inlay ridges withstand salt-laden coastal air."
      }
    ]
  },
  {
    "id": "spec3d-07-dacheng-hall-qufu",
    "titleVi": "Đại Thành Điện Khúc Phụ (Long Trụ Bàn Long & Mái Vu Điện 2 Tầng)",
    "titleEn": "Dacheng Hall of Qufu Confucius Temple (Coiled-Dragon Pillars & Double Wudian Roof)",
    "titleZh": "曲阜孔庙大成殿",
    "eraVi": "Khởi dựng năm 1018 thời Bắc Tống, trùng kiến quy mô hiện tại năm 1724 thời Thanh Ung Chính",
    "eraEn": "Founded in 1018 CE (Northern Song), rebuilt to its present imperial scale in 1724 CE (Qing Yongzheng era)",
    "dimensionsReal": "Height 24.8 m; width 45.78 m (9 bays); depth 24.89 m (5 bays); 10 monolithic carved dragon marble columns (5.98 m tall)",
    "learningHighlightVi": "Một trong ba đại điện tối cao Trung Hoa, nổi bật với 10 cột đá chạm rồng nổi sâu Long Trụ Bàn Long ở mặt tiền và mái Trùng Thiềm Vu Điện lợp ngói lưu ly vàng hoàng gia.",
    "learningHighlightEn": "One of China three grandest halls, distinguished by ten deeply undercut monolithic Coiled-Dragon marble columns on its front veranda and an imperial double-eave yellow Wudian hip roof.",
    "archSpec": {
      "roofStyle": "wudian",
      "juzheCurve": 1.48,
      "feiyanLift": 0.22,
      "tileKind": "tile",
      "dougongSpec": {
        "tiers": 7,
        "bracketStyle": "Qing imperial seven-stepped golden-dragon Wudian Dougong",
        "spacingM": 0.42
      },
      "balustradeSpec": {
        "material": "marble",
        "pattern": "Two-tier white marble terrace with carved dragon-and-phoenix cloud panels",
        "heightM": 1.18
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Chính diện Đại Thành Điện & hàng 10 Long Trụ Bàn Long",
        "labelEn": "Front Elevation & 10 Coiled-Dragon Pillars",
        "pos": [
          18.0,
          9.5,
          24.0
        ],
        "target": [
          0.0,
          6.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh điêu khắc sâu Long Trụ Bàn Long mặt tiền",
        "labelEn": "Coiled-Dragon Stone Column Relief Close-up",
        "pos": [
          7.5,
          5.2,
          13.5
        ],
        "target": [
          0.0,
          4.5,
          6.0
        ]
      },
      {
        "labelVi": "Góc nghiêng mái Trùng Thiềm Vu Điện ngói lưu ly vàng",
        "labelEn": "Double-Eave Wudian Yellow Glazed Roof Angle",
        "pos": [
          -20.0,
          15.0,
          18.0
        ],
        "target": [
          0.0,
          11.0,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-two-tier-marble-terrace",
        "nameVi": "Đài Bệ Lộ Đài Hai Tầng Đá Trắng Khúc Phụ",
        "nameEn": "Two-Tier White Marble Luda Ceremonial Terrace",
        "nameZh": "两层汉白玉露台基座",
        "geometryType": "MasonryTerrace",
        "surfaceTex": "marble",
        "dimensionsSpec": "52.0m x 36.0m x 2.1m two-tier marble platform",
        "explodeOffset": [
          0.0,
          -2.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#ddd9d0",
          "roughness": 0.81,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Nền đài hai tầng lát đá cẩm thạch nhám chống trơn nâng toàn bộ đại điện lên cao, tích hợp sân Lộ Đài phía trước phục vụ nghi lễ tế Khổng Tử.",
        "mechanicsNoteEn": "A matte two-tier white marble platform elevates the hall above ground dampness and extends forward as the Luda ceremonial terrace for Confucian rites."
      },
      {
        "partId": "p02-marble-balustrades-danbi",
        "nameVi": "Lan Can Đá & Tấm Đan Bệ Chạm Nhị Long Hí Châu",
        "nameEn": "Carved Marble Balustrades & Imperial Danbi Ramp",
        "nameZh": "云龙石栏杆与御路丹陛",
        "geometryType": "LatticeBalustradeMesh",
        "surfaceTex": "marble",
        "dimensionsSpec": "51.0m perimeter x 1.18m height + central 4.2m Danbi slab",
        "explodeOffset": [
          0.0,
          -0.6,
          3.8
        ],
        "pbrMaterial": {
          "colorHex": "#e4e1d9",
          "roughness": 0.8,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tấm đá nguyên khối Đan Bệ đặt chính giữa bậc thang Nam khóa chặt kết cấu hai dãy bậc đá, bao quanh bởi lan can chạm mây và đầu rồng thoát nước.",
        "mechanicsNoteEn": "The monolithic central Danbi relief slab locks the southern grand staircases together, flanked by carved marble balustrades and dragon-head waterspouts."
      },
      {
        "partId": "p03-coiled-dragon-stone-pillars",
        "nameVi": "10 Long Trụ Bàn Long Chạm Rồng Nổi Sâu Mặt Tiền",
        "nameEn": "10 Monolithic Coiled-Dragon Carved Stone Pillars",
        "nameZh": "前檐十根深浮雕盘龙石柱",
        "geometryType": "CarvedReliefPillar",
        "surfaceTex": "marble",
        "dimensionsSpec": "10 monolithic columns; height 5.98m, diameter 0.81m",
        "explodeOffset": [
          0.0,
          1.0,
          4.6
        ],
        "pbrMaterial": {
          "colorHex": "#cfc9be",
          "roughness": 0.84,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mười cột đá vôi cẩm thạch nguyên khối chạm lộng sâu hai con rồng quấn quanh thân trụ vẫn bảo toàn lõi chịu nén đặc đường kính lớn đỡ toàn bộ hiên trước.",
        "mechanicsNoteEn": "Ten monolithic stone columns with deeply undercut twin-dragon high relief retain a thick solid compressive core capable of carrying the heavy front veranda roof."
      },
      {
        "partId": "p04-octagonal-timber-core-doors",
        "nameVi": "Khung Cột Nội Điện & 18 Cột Đá Bát Giác Ba Mặt",
        "nameEn": "Inner Timber Core & 18 Octagonal Perimeter Stone Columns",
        "nameZh": "内殿大木构架与十八根八角石柱",
        "geometryType": "TimberFrame",
        "surfaceTex": "palaceDoor",
        "dimensionsSpec": "45.78m x 24.89m x 10.2m 9-bay x 5-bay hall",
        "explodeOffset": [
          0.0,
          2.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#87251d",
          "roughness": 0.5,
          "metalness": 0.05,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bên trong hàng cột đá chu vi là hệ cột gỗ sơn son Đài Lương nhịp lớn chịu tải trọng mái chính, kết hợp hệ cửa cách phiến chạm song lưới cổ điển.",
        "mechanicsNoteEn": "Inside the stone colonnade, a grand vermilion Tai-liang Mu-jiegou timber frame carries the upper roof loads behind tall lattice palace doors."
      },
      {
        "partId": "p05-golden-dragon-caihua-beams",
        "nameVi": "Hệ Dầm Vẽ Hòa Tỷ Thái Họa Kim Long",
        "nameEn": "Imperial Hexi Golden-Dragon Caihua Beams",
        "nameZh": "金龙和玺彩画梁枋",
        "geometryType": "TimberFrame",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "45.0m x 24.0m polychrome tie-beam grid",
        "explodeOffset": [
          0.0,
          4.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#265268",
          "roughness": 0.46,
          "metalness": 0.14,
          "clearcoat": 0.22,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ xà ngang sơn vẽ Hòa Tỷ cấp bậc hoàng gia liên kết cứng giữa hàng cột hiên đá và cột nội điện, triệt tiêu lực đẩy ngang của mái Vu Điện.",
        "mechanicsNoteEn": "Imperial-grade Hexi polychrome tie beams rigidly link the exterior stone colonnade to the inner timber columns, resisting outward roof thrust."
      },
      {
        "partId": "p06-seven-stepped-dougong",
        "nameVi": "Hệ Đấu Củng Bảy Cấp Trùng Thiềm",
        "nameEn": "Double-Tier Seven-Stepped Imperial Dougong Brackets",
        "nameZh": "重檐七踩斗拱层",
        "geometryType": "DougongCluster",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "Lower and upper eave bracket rings; 0.42m spacing",
        "explodeOffset": [
          0.0,
          5.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#9b3a24",
          "roughness": 0.48,
          "metalness": 0.12,
          "clearcoat": 0.2,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai vành đai đấu củng bảy cấp vươn sâu đỡ tàu mái lớn, phân tán ứng suất tập trung và cho phép khung mái dao động đàn hồi khi xảy ra động đất.",
        "mechanicsNoteEn": "Two concentric belts of seven-stepped Dougong brackets project far past the column line, spreading heavy tile loads and providing seismic friction damping."
      },
      {
        "partId": "p07-lower-wudian-eave-apron",
        "nameVi": "Mái Hiên Tầng Dưới Ngói Lưu Ly Vàng Hoàng Gia",
        "nameEn": "Lower Perimeter Yellow Glazed Tile Eave Apron",
        "nameZh": "下檐黄琉璃瓦披水顶",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "tile",
        "dimensionsSpec": "49.5m x 28.6m outer eave skirt; feiyanLift 0.22",
        "explodeOffset": [
          0.0,
          7.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#d8a025",
          "roughness": 0.3,
          "metalness": 0.14,
          "clearcoat": 0.5,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tầng mái dưới bao quanh bốn mặt che mưa gió cho hàng 10 Long Trụ Bàn Long bằng đá cẩm thạch và tạo lớp đệm thoát nước trước khi chạm nền đài.",
        "mechanicsNoteEn": "The continuous lower glazed-tile eave shields the ten carved dragon pillars from weathering and breaks rainwater momentum before it reaches the marble terrace."
      },
      {
        "partId": "p08-upper-wudian-hip-roof",
        "nameVi": "Mái Chính Vu Điện Bốn Dốc Ngói Vàng & Xi Vẫn",
        "nameEn": "Upper Imperial Wudian Four-Slope Glazed Roof",
        "nameZh": "上檐黄琉璃瓦庑殿大顶",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "tile",
        "dimensionsSpec": "42.0m x 22.0m x 9.6m main hip roof; juzheCurve 1.48",
        "explodeOffset": [
          0.0,
          10.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#e0ab2b",
          "roughness": 0.28,
          "metalness": 0.16,
          "clearcoat": 0.52,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mái Trùng Thiềm Vu Điện là cấp bậc mái cao nhất trong quy chế kiến trúc cổ Trung Hoa, bốn mặt dốc hội tụ về một bờ nóc chính với độ cong Cử Chiết 1.48 chuẩn mực.",
        "mechanicsNoteEn": "The double-eave Wudian hip roof represents the highest rank in classical Chinese architecture, uniting four sweeping slopes along one central ridge at a 1.48 Juzhe curve."
      }
    ]
  },
  {
    "id": "spec3d-08-gate-supreme-harmony",
    "titleVi": "Thái Hòa Môn Bắc Kinh (Cổng Cửu Gian & Đôi Sư Tử Đồng)",
    "titleEn": "Gate of Supreme Harmony of Beijing (Nine-Bay Xieshan Gate & Bronze Lions)",
    "titleZh": "北京故宫太和门",
    "eraVi": "Khởi dựng năm 1420 thời Minh Vĩnh Lạc, trùng kiến năm 1889 thời Thanh Quang Tự",
    "eraEn": "Originally built in 1420 CE (Ming Yongle era), reconstructed in 1889 CE (Qing Guangxu era)",
    "dimensionsReal": "Height 23.8 m; width 49.0 m (9 bays); depth 19.0 m (3 bays); single-tier 3.44 m Sumeru marble terrace",
    "learningHighlightVi": "Cổng cung đình lớn nhất Tử Cấm Thành với mặt tiền 9 gian mái Trùng Thiềm Yết Sơn đặt trên bệ Tu Di tọa 1 tầng đá cẩm thạch, trấn giữ bởi đôi sư tử đồng uy nghi.",
    "learningHighlightEn": "The largest palace gate in the Forbidden City, spanning nine bays under a double-eave Xieshan roof atop a single-tier Sumeru white marble terrace guarded by massive bronze lions.",
    "archSpec": {
      "roofStyle": "xieshan",
      "juzheCurve": 1.49,
      "feiyanLift": 0.23,
      "tileKind": "tile",
      "dougongSpec": {
        "tiers": 7,
        "bracketStyle": "Qing Forbidden City seven-stepped palace-gate Dougong",
        "spacingM": 0.44
      },
      "balustradeSpec": {
        "material": "marble",
        "pattern": "Single-tier Sumeru terrace with dragon-head Chisou waterspouts",
        "heightM": 1.2
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh Thái Hòa Môn 9 gian & quảng trường Nội Kim Thủy",
        "labelEn": "Full Nine-Bay Elevation from Inner Golden Water Courtyard",
        "pos": [
          20.0,
          9.5,
          25.0
        ],
        "target": [
          0.0,
          6.0,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh đôi sư tử đồng & bệ 1 tầng đá cẩm thạch",
        "labelEn": "Bronze Guardian Lions & Single-Tier Marble Terrace",
        "pos": [
          10.0,
          4.2,
          16.0
        ],
        "target": [
          0.0,
          2.5,
          7.0
        ]
      },
      {
        "labelVi": "Góc nghiêng mái Trùng Thiềm Yết Sơn cửu gian",
        "labelEn": "Nine-Bay Double-Eave Xieshan Roof Perspective",
        "pos": [
          -21.0,
          14.5,
          19.0
        ],
        "target": [
          0.0,
          10.5,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-single-tier-marble-xumizuo",
        "nameVi": "Bệ Tu Di Tọa 1 Tầng Đá Cẩm Thạch Trắng",
        "nameEn": "Single-Tier White Marble Sumeru Terrace (Xumizuo)",
        "nameZh": "单层汉白玉须弥座台基",
        "geometryType": "MasonryTerrace",
        "surfaceTex": "marble",
        "dimensionsSpec": "58.0m x 28.0m x 3.44m single-tier Sumeru base",
        "explodeOffset": [
          0.0,
          -2.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#e0dcd4",
          "roughness": 0.8,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đài bệ đá cẩm thạch 1 tầng kiểu Tu Di Tọa thắt eo chạm hoa văn liên hoa nâng cốt sàn cổng cao 3.44 m, liên kết ba lối cầu thang đá chạm Đan Bệ.",
        "mechanicsNoteEn": "The single-tier waisted Sumeru white marble terrace elevates the gate deck by 3.44 m, anchored by three symmetrical staircases and carved Danbi ramps."
      },
      {
        "partId": "p02-marble-balustrades-chisou",
        "nameVi": "Lan Can Đá Cẩm Thạch & Đầu Rồng Thoát Nước Si Thủ",
        "nameEn": "Marble Balustrades & Dragon-Head Chisou Waterspouts",
        "nameZh": "汉白玉望柱栏板与螭首",
        "geometryType": "LatticeBalustradeMesh",
        "surfaceTex": "marble",
        "dimensionsSpec": "57.2m perimeter x 1.20m height; 64 Chisou spouts",
        "explodeOffset": [
          0.0,
          -0.6,
          3.6
        ],
        "pbrMaterial": {
          "colorHex": "#e6e2da",
          "roughness": 0.79,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ lan can đá gắn các đầu rồng Si Thủ đục lỗ thoát nước mưa nhanh khỏi sân đài phẳng, tránh đọng nước đóng băng mùa đông Bắc Kinh.",
        "mechanicsNoteEn": "Carved dragon-head Chisou spouts embedded along the marble parapet drain storm runoff swiftly off the deck, preventing freeze-thaw damage in Beijing winters."
      },
      {
        "partId": "p03-bronze-guardian-lions",
        "nameVi": "Đôi Sư Tử Đồng Đúc Trấn Cổng Thái Hòa",
        "nameEn": "Pair of Cast Bronze Guardian Lions on Marble Pedestals",
        "nameZh": "太和门铜狮一对",
        "geometryType": "BronzeSculptureMesh",
        "surfaceTex": "bronze",
        "dimensionsSpec": "2 cast bronze lions; height 4.2m including stone plinths",
        "explodeOffset": [
          0.0,
          -0.2,
          6.2
        ],
        "pbrMaterial": {
          "colorHex": "#6f5838",
          "roughness": 0.36,
          "metalness": 0.84,
          "clearcoat": 0.2,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đôi sư tử đồng rỗng ruột đúc khuôn sáp mất thời Minh đặt đối xứng hai bên cầu thang giữa (đực đạp cầu phía Đông, cái vờn sư tử con phía Tây), trọng tâm thấp ổn định trên bệ đá.",
        "mechanicsNoteEn": "Hollow-cast Ming bronze guardian lions flank the central stairs (male with orb on the east, female with cub on the west), weighted low on carved marble pedestals."
      },
      {
        "partId": "p04-nine-bay-vermilion-colonnade",
        "nameVi": "Hệ Cột Son Cửu Gian & Ba Lối Cổng Đinh Đồng",
        "nameEn": "Nine-Bay Vermilion Colonnade & Three Studded Palace Gates",
        "nameZh": "九间朱柱与三座门钉大门",
        "geometryType": "TimberFrame",
        "surfaceTex": "gateStuds",
        "dimensionsSpec": "49.0m x 19.0m x 9.8m 9-bay x 3-bay open gate hall",
        "explodeOffset": [
          0.0,
          1.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8d241b",
          "roughness": 0.48,
          "metalness": 0.12,
          "clearcoat": 0.2,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mặt bằng 9 gian chia theo tỷ lệ số dương tối thượng (Cửu Ngũ), ba gian giữa đặt cánh cổng gỗ nạm 81 đinh đồng mạ vàng đóng mở theo nghi lễ triều hội.",
        "mechanicsNoteEn": "The nine-bay frontage embodies imperial numerology, housing three grand timber portals arrayed with 9x9 gilt-bronze door studs for court ceremonies."
      },
      {
        "partId": "p05-imperial-hexi-beams",
        "nameVi": "Hệ Dầm Xà Thái Họa Kim Long Hòa Tỷ",
        "nameEn": "Imperial Golden-Dragon Hexi Caihua Tie Beams",
        "nameZh": "金龙和玺彩画大梁",
        "geometryType": "TimberFrame",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "48.2m x 18.2m multi-bay Tai-liang beam system",
        "explodeOffset": [
          0.0,
          3.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#235066",
          "roughness": 0.46,
          "metalness": 0.14,
          "clearcoat": 0.22,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Dầm Đài Lương nhịp lớn vượt qua ba lối đi thông thoáng không cột chắn, truyền lực thẳng từ vì kèo mái trên sang hai hàng cột chính mặt trước và mặt sau.",
        "mechanicsNoteEn": "Long-span Tai-liang crossbeams bridge the ceremonial passageways cleanly, channeling upper roof loads into the front and rear rows of primary columns."
      },
      {
        "partId": "p06-seven-stepped-gate-dougong",
        "nameVi": "Vành Đai Đấu Củng Bảy Cấp Hai Tầng Mái",
        "nameEn": "Double-Belt Seven-Stepped Palace Gate Dougong",
        "nameZh": "重檐七踩官式斗拱",
        "geometryType": "DougongCluster",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "2 perimeter tiers; 0.44m spacing across 9 bays",
        "explodeOffset": [
          0.0,
          5.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#963722",
          "roughness": 0.48,
          "metalness": 0.1,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đấu củng chuẩn Quan Thức thời Thanh chia nhịp đều tăm tắp dọc 9 gian, đỡ phần mái hiên đua sâu 3.2 m mà không cần cột chống phụ phía ngoài.",
        "mechanicsNoteEn": "Standardized Qing official-style Dougong clusters march evenly across all nine bays, cantilevering the eaves 3.2 m outward without exterior props."
      },
      {
        "partId": "p07-lower-xieshan-eave-tier",
        "nameVi": "Tầng Mái Hiên Dưới Ngói Lưu Ly Vàng",
        "nameEn": "Lower Perimeter Yellow Glazed Eave Tier",
        "nameZh": "下檐黄琉璃瓦腰檐",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "tile",
        "dimensionsSpec": "53.4m x 23.4m outer eave ring; feiyanLift 0.23",
        "explodeOffset": [
          0.0,
          7.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#d8a124",
          "roughness": 0.3,
          "metalness": 0.14,
          "clearcoat": 0.48,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tầng mái dưới bao trọn bốn mặt cổng tạo vùng bóng râm sâu và bảo vệ các bức sơn vẽ Thái Họa trên dầm xà khỏi ánh nắng trực tiếp.",
        "mechanicsNoteEn": "The continuous lower glazed-tile eave casts deep shade over the nine-bay colonnade, protecting the polychrome Caihua beam paintings from UV degradation."
      },
      {
        "partId": "p08-upper-xieshan-roof-nine-bay",
        "nameVi": "Mái Trùng Thiềm Yết Sơn Cửu Gian & Thập Thú Góc Mái",
        "nameEn": "Nine-Bay Upper Xieshan Glazed Roof & Ridge Guardians",
        "nameZh": "上檐九间重檐歇山黄瓦顶",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "tile",
        "dimensionsSpec": "45.5m x 16.5m x 8.8m upper roof; juzheCurve 1.49",
        "explodeOffset": [
          0.0,
          10.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#e2ae2c",
          "roughness": 0.28,
          "metalness": 0.16,
          "clearcoat": 0.52,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mái Yết Sơn hai đầu hồi tam giác tạo cảm giác nhẹ nhàng, thanh thoát hơn mái Vu Điện của Thái Hòa Điện phía sau, phân định rõ thứ bậc cổng và chính điện.",
        "mechanicsNoteEn": "The gabled upper Xieshan roof with a 1.49 Juzhe curve distinguishes the ceremonial gatehouse hierarchically from the higher-ranked Wudian roof of the Hall of Supreme Harmony behind it."
      }
    ]
  },
  {
    "id": "spec3d-09-giant-wild-goose-pagoda",
    "titleVi": "Tháp Đại Nhạn Tây An (Tháp Gạch 7 Tầng Giật Cấp Thời Đường)",
    "titleEn": "Giant Wild Goose Pagoda of Xi'an (7-Story Tang Stepped Brick Pagoda)",
    "titleZh": "西安大雁塔",
    "eraVi": "Khởi dựng năm 652 thời Đường Cao Tông (Huyền Trang chủ trì), cải tạo 7 tầng năm 704 thời Võ Tắc Thiên",
    "eraEn": "Built in 652 CE under Master Xuanzang (Tang Gaozong), rebuilt to seven stories in 704 CE (Wu Zetian era)",
    "dimensionsReal": "Total height 64.517 m; base square side 25.5 m; 7 stepped square brick stories with corbeled Miyan-style eaves",
    "learningHighlightVi": "Biểu tượng kiến trúc tháp gạch vuông thời Thịnh Đường, xây hoàn toàn bằng gạch xám giật cấp 7 tầng (roughness >= 0.85, clearcoat 0) mô phỏng kết cấu cột gỗ bằng gạch nổi.",
    "learningHighlightEn": "A High Tang square pavilion-style brick pagoda rising seven stepped tiers in matte grey brick (roughness >= 0.85, clearcoat 0), expressing timber-frame pilasters directly in masonry.",
    "archSpec": {
      "roofStyle": "cuanjian",
      "juzheCurve": 1.45,
      "feiyanLift": 0.16,
      "tileKind": "slateTile",
      "dougongSpec": {
        "tiers": 3,
        "bracketStyle": "Tang corbeled brick Lingsheng stepped eaves simulating timber brackets",
        "spacingM": 0.5
      },
      "balustradeSpec": {
        "material": "wood",
        "pattern": "Tang interior spiral timber stair handrails and arched doorway lintels",
        "heightM": 1.0
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh 7 tầng gạch giật cấp từ Quảng trường Bắc",
        "labelEn": "Full Seven-Story Stepped Elevation from North Plaza",
        "pos": [
          20.0,
          14.0,
          24.0
        ],
        "target": [
          0.0,
          11.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh mái gạch giật cấp Lăng Nha & cửa vòm đá khắc Đường",
        "labelEn": "Corbeled Brick Eaves & Tang Engraved Stone Arch Detail",
        "pos": [
          10.5,
          7.0,
          13.5
        ],
        "target": [
          0.0,
          6.0,
          0.0
        ]
      },
      {
        "labelVi": "Góc nhìn đỉnh tháp Toản Tiêm & bầu đỉnh gạch",
        "labelEn": "Pyramidal Brick Cuanjian Crown & Finial View",
        "pos": [
          -13.0,
          21.0,
          15.0
        ],
        "target": [
          0.0,
          17.5,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-tang-brick-platform",
        "nameVi": "Đài Bệ Gạch Vuông Cao 4.2 m Chùa Đại Từ Ân",
        "nameEn": "Square Brick Platform Base (4.2 m High)",
        "nameZh": "方形青砖塔基台座",
        "geometryType": "MasonryTerrace",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "48.8m x 45.5m x 4.2m stepped brick terrace",
        "explodeOffset": [
          0.0,
          -2.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8c8172",
          "roughness": 0.88,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đài bệ gạch rộng gần 50 m phân bổ tải trọng khổng lồ của khối tháp gạch đặc lên nền đất hoàng thổ Quan Trung, bảo vệ chân tháp suốt hơn 13 thế kỷ.",
        "mechanicsNoteEn": "The nearly 50 m wide brick terrace spreads the immense dead load of the seven-story masonry tower across Guanzhong loess soil, stabilizing it for over 13 centuries."
      },
      {
        "partId": "p02-tier1-2-masonry-body",
        "nameVi": "Thân Tháp Gạch Xám Tầng 1-2 & Cột Giả Khắc Nổi",
        "nameEn": "Lower Brick Shaft (Stories 1-2) with Pilaster Reliefs",
        "nameZh": "一至二层仿木隐柱砖塔身",
        "geometryType": "CorbelBrickTier",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "25.5m base width tapering to 22.1m; height 19.5m",
        "explodeOffset": [
          0.0,
          -0.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#968875",
          "roughness": 0.87,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tường gạch dày tới 4.2 m ở tầng 1 xây ghép khít không dùng vữa xi măng hiện đại, mặt ngoài đắp nổi cột giả và đà ngang mô phỏng kiến trúc Mu-jiegou thời Đường.",
        "mechanicsNoteEn": "First-story walls up to 4.2 m thick are laid in tight lime-clay brickwork with projecting masonry pilasters and lintels that emulate Tang Mu-jiegou timber bays."
      },
      {
        "partId": "p03-engraved-stone-door-lintels",
        "nameVi": "Cửa Vòm Bốn Mặt & Mi Cửa Đá Khắc Nét Đường (Diêm Lập Bản)",
        "nameEn": "Four-Way Arched Portals & Tang Engraved Stone Lintels",
        "nameZh": "四面券门与唐代线刻石门楣",
        "geometryType": "ArchGateVault",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "4 vaulted entries per floor; stone lintels 2.4m x 1.1m",
        "explodeOffset": [
          0.0,
          0.2,
          4.2
        ],
        "pbrMaterial": {
          "colorHex": "#7a7369",
          "roughness": 0.85,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bốn cửa vòm xuyên tâm ở mỗi tầng vừa tạo trục thông sáng tự nhiên cho cầu thang trong, vừa lưu giữ bản khắc đá sơ đồ Phật điện thời Đường trên mi cửa phía Tây.",
        "mechanicsNoteEn": "Four axial arched portals per story bring daylight into the stairwell while the western stone lintel preserves rare Tang linear engravings of a wooden monastery hall."
      },
      {
        "partId": "p04-interior-timber-staircase",
        "nameVi": "Lõi Cầu Thang Xoắn Gỗ 7 Tầng Nội Tháp",
        "nameEn": "Seven-Story Interior Timber Spiral Staircase Core",
        "nameZh": "塔内七层木质盘旋楼梯",
        "geometryType": "TimberFrame",
        "surfaceTex": "wood",
        "dimensionsSpec": "Interior shaft 11.2m tapering to 5.4m; 248 timber steps",
        "explodeOffset": [
          3.8,
          2.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6d492e",
          "roughness": 0.72,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ sàn và cầu thang gỗ bên trong gác lên gờ tường gạch giật cấp giúp du khách leo lên đỉnh tầng 7 ngắm toàn cảnh Trường An mà không đục phá tường chịu lực.",
        "mechanicsNoteEn": "Interior timber floors and stairs rest on stepped masonry ledges inside the hollow shaft, enabling ascent to Story 7 without weakening the outer load-bearing walls."
      },
      {
        "partId": "p05-tier3-5-stepped-masonry",
        "nameVi": "Thân Tháp Gạch Xám Giật Cấp Tầng 3-5",
        "nameEn": "Middle Stepped Grey-Brick Tiers (Stories 3-5)",
        "nameZh": "三至五层收分青砖塔身",
        "geometryType": "CorbelBrickTier",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "Width tapering 20.2m to 16.4m; height 21.8m",
        "explodeOffset": [
          0.0,
          3.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#9b8d79",
          "roughness": 0.86,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mỗi tầng thu hẹp kích thước đều đặn theo tỷ lệ kim tự tháp cụt, hạ thấp mô-men lật và giúp tháp đứng vững qua nhiều trận động đất lớn vùng Thiểm Tây.",
        "mechanicsNoteEn": "Each middle story steps inward smoothly along a truncated pyramidal profile, reducing overturning moments and helping the tower survive major Shaanxi earthquakes."
      },
      {
        "partId": "p06-corbeled-miyan-brick-eaves",
        "nameVi": "Hệ Mái Gạch Chồng Đấu Lăng Nha 7 Tầng",
        "nameEn": "Seven-Tier Corbeled Miyan Brick Eaves (Lingsheng)",
        "nameZh": "七层叠涩菱角牙子砖檐",
        "geometryType": "CorbelBrickTier",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "7 corbeled brick belts; 11 stepped courses per eave",
        "explodeOffset": [
          0.0,
          5.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#857968",
          "roughness": 0.88,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các hàng gạch xếp chìa bậc thang (Điệp Sáp) kết hợp hàng gạch góc nhọn Lăng Nha Tử tạo mái hiên vươn ra ngoài thân tháp mà không cần gỗ mục nát.",
        "mechanicsNoteEn": "Eleven corbeled masonry courses combined with sawtooth Lingsheng brick rows project weather-shedding eaves cleanly around all seven stories without exposed timber."
      },
      {
        "partId": "p07-tier6-7-upper-shaft",
        "nameVi": "Thân Tháp Gạch Tầng 6-7 Thu Nhỏ Đỉnh",
        "nameEn": "Upper Brick Tiers (Stories 6-7)",
        "nameZh": "六至七层收顶砖塔身",
        "geometryType": "CorbelBrickTier",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "Width tapering 14.8m to 11.8m; height 11.6m",
        "explodeOffset": [
          0.0,
          8.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#9e907c",
          "roughness": 0.86,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai tầng trên cùng giảm bề dày tường xuống 1.8 m để giảm khối lượng quán tính đỉnh tháp, đồng thời thu hẹp nhịp gian cửa từ 9 gian tầng 1 xuống còn 5 gian.",
        "mechanicsNoteEn": "Wall thickness drops to 1.8 m in the top two tiers to cut upper seismic mass while bay divisions narrow gracefully from nine bays at ground level to five."
      },
      {
        "partId": "p08-cuanjian-brick-spire",
        "nameVi": "Mái Chóp Gạch Toản Tiêm & Bầu Đỉnh Tháp Sát",
        "nameEn": "Pyramidal Brick Cuanjian Roof & Lotus Finial",
        "nameZh": "砖砌攒尖塔顶与莲花塔刹",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "11.6m square base x 7.4m spire height; juzheCurve 1.45",
        "explodeOffset": [
          0.0,
          10.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7d7263",
          "roughness": 0.87,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mái chóp vuông xây gạch giật bậc khóa kín buồng tầng 7 và nâng đỡ bầu đỉnh hoa sen bằng gạch đúc, hoàn thiện đường nét trầm hùng thời Đường.",
        "mechanicsNoteEn": "The stepped square brick Cuanjian roof caps the seventh-story chamber and supports the masonry lotus finial, completing the austere Tang silhouette."
      }
    ]
  },
  {
    "id": "spec3d-10-hanging-temple-shanxi",
    "titleVi": "Chùa Huyền Không Sơn Tây (27 Dầm Gỗ Cắm Vách Đá Hằng Sơn)",
    "titleEn": "Hanging Temple of Shanxi (27 Cantilevered Beams Socketed into Mount Heng Cliff)",
    "titleZh": "山西恒山悬空寺",
    "eraVi": "Khởi dựng năm 491 thời Bắc Ngụy, trùng tu hoàn thiện thời Kim - Minh - Thanh",
    "eraEn": "Founded in 491 CE (Northern Wei dynasty), restored and expanded during the Jin, Ming, and Qing eras",
    "dimensionsReal": "Cliff elevation 50.0 m above Jinlong Gorge floor; frontage length 32.0 m; 40 timber chambers supported by 27 cantilevered hemlock crossbeams",
    "learningHighlightVi": "Kỳ công cơ học treo trên vách đá thẳng đứng Hằng Sơn nhờ 27 thanh dầm gỗ Thiết Sam cắm sâu vào lỗ đục vách đá theo nguyên lý đòn bẩy nêm chặt, kết hợp 40 gian điện mái Yết Sơn thu nhỏ.",
    "learningHighlightEn": "Suspended 50 m up the sheer Mount Heng cliff by 27 hemlock crossbeams wedged deep into rock sockets via lever mechanics, carrying 40 miniature Xieshan timber shrines.",
    "archSpec": {
      "roofStyle": "xieshan",
      "juzheCurve": 1.47,
      "feiyanLift": 0.24,
      "tileKind": "slateTile",
      "dougongSpec": {
        "tiers": 3,
        "bracketStyle": "Miniature Shanxi cliffside three-stepped timber Dougong",
        "spacingM": 0.34
      },
      "balustradeSpec": {
        "material": "wood",
        "pattern": "Narrow cliffside plank-bridge timber railings and vertical balusters",
        "heightM": 0.96
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh chùa treo trên vách đá thẳng đứng Hằng Sơn",
        "labelEn": "Full Sheer-Cliff Elevation at Mount Heng",
        "pos": [
          18.0,
          10.5,
          22.0
        ],
        "target": [
          0.0,
          7.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh 27 thanh dầm gỗ cắm sâu vách đá & cột chống mảnh",
        "labelEn": "27 Socketed Cantilever Beams & Slender Struts Detail",
        "pos": [
          9.0,
          5.5,
          12.0
        ],
        "target": [
          0.0,
          5.0,
          0.0
        ]
      },
      {
        "labelVi": "Hành lang cầu ván nối Lầu Nam - Lầu Bắc & mái Yết Sơn thu nhỏ",
        "labelEn": "Suspended Plank Walkway & Miniature Xieshan Roofs",
        "pos": [
          -12.0,
          13.0,
          14.0
        ],
        "target": [
          0.0,
          9.5,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-sheer-limestone-cliff",
        "nameVi": "Vách Đá Vôi Thẳng Đứng & Mái Đá Nhô Tự Nhiên Hằng Sơn",
        "nameEn": "Sheer Mount Heng Limestone Cliff & Natural Rock Overhang",
        "nameZh": "恒山翠屏峰垂直绝壁与天然岩檐",
        "geometryType": "SteppedCliffWall",
        "surfaceTex": "fortressBrick",
        "dimensionsSpec": "42.0m width x 14.0m depth x 34.0m sheer cliff face",
        "explodeOffset": [
          0.0,
          0.0,
          -4.5
        ],
        "pbrMaterial": {
          "colorHex": "#766a5e",
          "roughness": 0.93,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hốc đá lõm tự nhiên trên vách Thúy Bình Phong che mưa tuyết và ánh nắng gay gắt từ trên đỉnh, đồng thời cung cấp nền đá vôi cứng để đục 27 hốc ngàm dầm ngang.",
        "mechanicsNoteEn": "A natural concave limestone recess shields the shrines from rain, rockfall, and direct midday sun while providing solid bedrock for 27 deep horizontal beam sockets."
      },
      {
        "partId": "p02-cantilever-beams-27",
        "nameVi": "27 Thanh Dầm Gỗ Thiết Sam Cắm Sâu Vách Đá",
        "nameEn": "27 Cantilevered Hemlock Crossbeams Socketed into Cliff",
        "nameZh": "二十七根嵌入岩壁的铁杉横梁",
        "geometryType": "CantileverBeamArray",
        "surfaceTex": "wood",
        "dimensionsSpec": "27 hemlock beams; 0.35m x 0.35m section, 2/3 socketed in rock",
        "explodeOffset": [
          0.0,
          0.2,
          1.8
        ],
        "pbrMaterial": {
          "colorHex": "#593a24",
          "roughness": 0.74,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "27 thanh dầm gỗ ngâm dầu trẩu cắm sâu 2/3 chiều dài vào vách đá kèm nêm gỗ nở ngược, chịu tải trọng uốn thực sự của toàn bộ ngôi chùa theo nguyên lý ngàm cứng.",
        "mechanicsNoteEn": "Twenty-seven tung-oil-treated hemlock beams penetrate two-thirds of their length into rock holes locked with wooden wedges, carrying the true cantilever load of the entire temple."
      },
      {
        "partId": "p03-slender-timber-struts",
        "nameVi": "Hệ Cột Chống Gỗ Mảnh Hỗ Trợ Chống Rung Lắc",
        "nameEn": "Slender Vertical Timber Struts & Auxiliary Props",
        "nameZh": "下部细木立柱群",
        "geometryType": "LatheColumn",
        "surfaceTex": "wood",
        "dimensionsSpec": "30 slender struts; 0.16m-0.22m diameter, height 8.0m-14.0m",
        "explodeOffset": [
          0.0,
          -1.8,
          3.2
        ],
        "pbrMaterial": {
          "colorHex": "#6d3a27",
          "roughness": 0.68,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Nhiều cột chống mảnh chỉ chạm tải khi khách đông bước qua hành lang, hoạt động như bộ giảm chấn phụ hỗ trợ 27 dầm ngàm chính chống võng đàn hồi.",
        "mechanicsNoteEn": "Many slender lower struts engage only under live crowd loads, acting as secondary stabilizers that damp vertical bounce beneath the 27 primary cantilevered beams."
      },
      {
        "partId": "p04-suspended-plank-walkway",
        "nameVi": "Cầu Ván Treo Sạn Đạo Nối Lầu Nam - Lầu Bắc",
        "nameEn": "Suspended Timber Plank Walkway (Zhandao) & Railings",
        "nameZh": "连接南北楼的悬空栈道",
        "geometryType": "LatticeBalustradeMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "32.0m frontage walkway; 0.95m deck width, 0.96m rail height",
        "explodeOffset": [
          0.0,
          1.8,
          4.4
        ],
        "pbrMaterial": {
          "colorHex": "#753324",
          "roughness": 0.62,
          "metalness": 0.0,
          "clearcoat": 0.08,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lối đi Sạn Đạo hẹp chạy bám vách đá nối liền hai khối lầu ba tầng Nam - Bắc, giữ tổng trọng lượng tĩnh nhỏ nhất có thể ở rìa ngoài đầu dầm treo.",
        "mechanicsNoteEn": "The narrow Zhandao plank bridge links the three-story South and North pavilions while minimizing dead weight at the outer tips of the cantilevered beams."
      },
      {
        "partId": "p05-miniature-shrine-frames",
        "nameVi": "Khung Gỗ 40 Gian Điện Thờ Tam Giáo Thu Nhỏ",
        "nameEn": "40 Miniature Timber Shrine Chambers (Three-Teachings Hall)",
        "nameZh": "四十间三教殿迷你木构厅堂",
        "geometryType": "TimberFrame",
        "surfaceTex": "palaceDoor",
        "dimensionsSpec": "3 stacked levels; compact 2.8m-3.6m chamber depth",
        "explodeOffset": [
          0.0,
          3.4,
          2.2
        ],
        "pbrMaterial": {
          "colorHex": "#832a20",
          "roughness": 0.56,
          "metalness": 0.04,
          "clearcoat": 0.14,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các gian điện thờ Phật - Đạo - Nho được thu nhỏ tỷ lệ tinh tế và đục một phần hậu điện vào lòng vách đá, vừa tận dụng không gian vừa giảm mô-men lật.",
        "mechanicsNoteEn": "Miniature Buddhist, Daoist, and Confucian chambers recess their rear bays directly into cliff cavities, saving space while pulling the center of mass toward the rock."
      },
      {
        "partId": "p06-cliffside-dougong-clusters",
        "nameVi": "Hệ Đấu Củng Thu Nhỏ Ba Cấp & Xà Vẽ Sơn Tây",
        "nameEn": "Miniature Three-Stepped Cliffside Dougong Brackets",
        "nameZh": "悬空寺三踩迷你斗拱",
        "geometryType": "DougongCluster",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "Compact bracket belts; 0.34m spacing across 3 levels",
        "explodeOffset": [
          0.0,
          5.2,
          2.0
        ],
        "pbrMaterial": {
          "colorHex": "#3d6152",
          "roughness": 0.54,
          "metalness": 0.06,
          "clearcoat": 0.14,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đấu củng ba cấp chế tác tỷ lệ nhỏ gọn giữ đủ chức năng khớp nối mềm Mu-jiegou, hấp thụ rung động địa chấn từng truyền qua vùng Đại Đồng.",
        "mechanicsNoteEn": "Scaled-down three-stepped Dougong brackets preserve full Mu-jiegou joint flexibility, absorbing regional seismic tremors recorded around Datong."
      },
      {
        "partId": "p07-miniature-xieshan-roofs",
        "nameVi": "Hệ Mái Yết Sơn Thu Nhỏ Lợp Ngói Xám Xếp Tầng",
        "nameEn": "Stepped Miniature Xieshan Slate-Tile Roof Cluster",
        "nameZh": "错落迷你歇山灰瓦屋顶群",
        "geometryType": "CurvedRoofMesh",
        "surfaceTex": "slateTile",
        "dimensionsSpec": "6 overlapping miniature roofs; juzheCurve 1.47, feiyanLift 0.24",
        "explodeOffset": [
          0.0,
          7.6,
          1.4
        ],
        "pbrMaterial": {
          "colorHex": "#3e4348",
          "roughness": 0.65,
          "metalness": 0.04,
          "clearcoat": 0.1,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các mái Yết Sơn thu nhỏ bố trí cao thấp so le theo địa hình vách đá, sử dụng ngói xám mỏng nhẹ để không tạo tải trọng dư thừa lên 27 thanh dầm ngang.",
        "mechanicsNoteEn": "Staggered miniature Xieshan roofs follow the irregular cliff contour using thin lightweight slate tiles that keep vertical loads well within the capacity of the 27 beams."
      },
      {
        "partId": "p08-jade-glazed-ridge-accents",
        "nameVi": "Bờ Nóc Gốm Lưu Ly Xanh Ngọc & Cổng Hiểu Tiêu Lâu",
        "nameEn": "Celadon-Glazed Miniature Ridge Ornaments & Top Pavilion Crown",
        "nameZh": "绿琉璃脊饰与顶层楼阁冠顶",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Miniature glazed ridges; finial height 0.55m",
        "explodeOffset": [
          0.0,
          9.8,
          1.0
        ],
        "pbrMaterial": {
          "colorHex": "#4c7c66",
          "roughness": 0.38,
          "metalness": 0.08,
          "clearcoat": 0.32,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bờ nóc gốm lưu ly xanh nhấn sắc nổi bật giữa vách đá vàng nâu Hằng Sơn và bảo vệ đường ghép ngói đỉnh khỏi gió thung lũng Kim Long.",
        "mechanicsNoteEn": "Celadon-glazed miniature ridges stand out crisply against the ochre Mount Heng limestone while sealing peak tile joints against Jinlong Gorge winds."
      }
    ]
  },
  {
    "id": "spec3d-11-siyang-fangzun",
    "titleVi": "Tứ Dương Phương Tôn",
    "titleEn": "Four-Goat Square Zun",
    "titleZh": "四羊方尊",
    "eraVi": "Hậu kỳ nhà Thương (khoảng thế kỷ 13 - 11 TCN)",
    "eraEn": "Late Shang Dynasty (c. 13th - 11th century BCE)",
    "dimensionsReal": "Cao 58.3 cm, miệng vuông 52.4 x 52.4 cm, nặng 34.5 kg",
    "learningHighlightVi": "Kỹ thuật đúc khuôn ghép đa mảnh kết hợp đúc trước 4 đầu dê nổi rồi lồng khuôn thân đồng để tạo liên kết cơ học bền chắc.",
    "learningHighlightEn": "Multi-section piece-mold bronze casting combining pre-cast high-relief ram heads locked mechanically into the molten square vessel body.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.86,
          0.0
        ],
        [
          0.84,
          0.08
        ],
        [
          0.78,
          0.16
        ],
        [
          0.72,
          0.24
        ],
        [
          0.66,
          0.34
        ],
        [
          0.62,
          0.44
        ],
        [
          0.6,
          0.56
        ],
        [
          0.68,
          0.68
        ],
        [
          0.78,
          0.8
        ],
        [
          0.85,
          0.94
        ],
        [
          0.88,
          1.08
        ],
        [
          0.86,
          1.22
        ],
        [
          0.76,
          1.34
        ],
        [
          0.62,
          1.44
        ],
        [
          0.56,
          1.56
        ],
        [
          0.58,
          1.7
        ],
        [
          0.68,
          1.86
        ],
        [
          0.84,
          2.02
        ],
        [
          1.02,
          2.18
        ],
        [
          1.18,
          2.33
        ]
      ],
      "gearSpec": null
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh 3/4",
        "labelEn": "Three-Quarter Overview",
        "pos": [
          4.2,
          3.1,
          4.6
        ],
        "target": [
          0.0,
          1.15,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh vai và 4 đầu dê",
        "labelEn": "Shoulder and Four Ram Heads",
        "pos": [
          2.4,
          1.7,
          2.6
        ],
        "target": [
          0.0,
          1.2,
          0.0
        ]
      },
      {
        "labelVi": "Mặt cắt miệng loe",
        "labelEn": "Flared Rim Cross-View",
        "pos": [
          0.0,
          3.9,
          2.8
        ],
        "target": [
          0.0,
          1.8,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-flared-square-rim",
        "nameVi": "Miệng vuông loe rộng",
        "nameEn": "Wide Flared Square Rim",
        "nameZh": "大喇叭方形口沿",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "52.4 x 52.4 cm, thành dày 0.6 cm",
        "explodeOffset": [
          0.0,
          1.15,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#4f6b5d",
          "roughness": 0.38,
          "metalness": 0.82,
          "clearcoat": 0.15,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Vành miệng loe tạo hình loa vuông giúp tăng tiết diện rót rượu tế lễ và cân bằng thị giác với phần vai nặng.",
        "mechanicsNoteEn": "The flared square trumpet rim widens the ceremonial pouring opening and visually counterbalances the heavy ram-adorned shoulder."
      },
      {
        "partId": "p02-banana-leaf-neck",
        "nameVi": "Cổ thắt hoa văn lá chuối",
        "nameEn": "Waisted Neck with Banana-Leaf Relief",
        "nameZh": "蕉叶纹束颈",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 18.2 cm, cạnh cổ 24.8 cm",
        "explodeOffset": [
          0.0,
          0.72,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#466154",
          "roughness": 0.42,
          "metalness": 0.8,
          "clearcoat": 0.12,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cổ hình vuông thắt eo chạm hoa văn lá chuối đứng xen kẽ văn mây lôi, phân tách khoang chứa rượu và miệng bình.",
        "mechanicsNoteEn": "The constricted square neck carries upright banana-leaf blades filled with thunder-spiral fretwork separating rim from shoulder."
      },
      {
        "partId": "p03-four-ram-heads",
        "nameVi": "Bốn đầu dê đúc nổi góc vai",
        "nameEn": "Four High-Relief Corner Ram Heads",
        "nameZh": "四角高浮雕羊首",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "4 khối góc, sừng xoắn dài 9.5 cm",
        "explodeOffset": [
          0.85,
          0.36,
          0.85
        ],
        "pbrMaterial": {
          "colorHex": "#5d7867",
          "roughness": 0.34,
          "metalness": 0.86,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bốn đầu dê có sừng xoắn uốn cong được đúc rỗng riêng trước rồi đặt vào khuôn tổng để đồng lỏng ôm chặt tại 4 góc vai.",
        "mechanicsNoteEn": "Four hollow ram heads with spiraled horns were pre-cast and positioned inside the main mold so molten bronze fused around their necks."
      },
      {
        "partId": "p04-shoulder-dragons",
        "nameVi": "Bốn rồng nổi trên gờ vai",
        "nameEn": "Four Crested Shoulder Dragons",
        "nameZh": "肩部四条卷尾龙",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "4 dải nổi dài 16.0 cm",
        "explodeOffset": [
          -0.72,
          0.44,
          0.72
        ],
        "pbrMaterial": {
          "colorHex": "#536e5e",
          "roughness": 0.36,
          "metalness": 0.84,
          "clearcoat": 0.16,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bốn con rồng đầu vươn cao khỏi thành vai nằm chính giữa mỗi cạnh, tạo điểm khóa khớp với đường ghép khuôn ngang.",
        "mechanicsNoteEn": "Four crested dragons rise above the midpoint of each shoulder edge, disguising the horizontal piece-mold seam lines."
      },
      {
        "partId": "p05-square-belly-core",
        "nameVi": "Thân bụng vuông chứa rượu",
        "nameEn": "Square Wine Belly Core",
        "nameZh": "方形腹腔主体",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 19.5 cm, rộng 34.0 cm",
        "explodeOffset": [
          0.0,
          0.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#415a4d",
          "roughness": 0.44,
          "metalness": 0.78,
          "clearcoat": 0.1,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lõi thân vuông làm điểm neo trung tâm, bề mặt mang vảy dê và chân trước liền mạch với 4 đầu dê góc vai.",
        "mechanicsNoteEn": "The square belly forms the structural anchor, cast with scaly ram chests and forelegs merging smoothly into the corner heads."
      },
      {
        "partId": "p06-corner-flanges",
        "nameVi": "Gờ sống nổi tám cạnh",
        "nameEn": "Eight Segmented Corner Flanges",
        "nameZh": "八道扉棱",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Dày 1.1 cm, cao 31.0 cm",
        "explodeOffset": [
          0.65,
          -0.05,
          -0.65
        ],
        "pbrMaterial": {
          "colorHex": "#637d6b",
          "roughness": 0.33,
          "metalness": 0.85,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các gờ sống khía rãnh chạy dọc góc thân vừa gia cường độ cứng thành đồng vừa che vết bavia của khuôn đất sét.",
        "mechanicsNoteEn": "Notched vertical flanges reinforce the bronze walls along mold joints while concealing residual casting flash."
      },
      {
        "partId": "p07-openwork-ring-foot",
        "nameVi": "Chân đế cao trổ lỗ chữ thập",
        "nameEn": "High Ring Foot with Cruciform Apertures",
        "nameZh": "十字镂孔高圈足",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 14.8 cm, đáy rộng 35.2 cm",
        "explodeOffset": [
          0.0,
          -0.62,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#3b5246",
          "roughness": 0.46,
          "metalness": 0.76,
          "clearcoat": 0.1,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các lỗ chữ thập ở chân đế là dấu tích của chốt định vị lõi đất sét bên trong giúp giữ đều độ dày thành khi rót đồng.",
        "mechanicsNoteEn": "Cruciform apertures in the tall ring foot mark the chaplet core supports that kept inner and outer molds concentric during pouring."
      },
      {
        "partId": "p08-inner-patina-liner",
        "nameVi": "Lớp gỉ đồng cổ và lõi đúc",
        "nameEn": "Ancient Cuprite-Malachite Patina Shell",
        "nameZh": "古铜氧化表层与内腔",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Lớp phủ vi mô 0.08 - 0.15 cm",
        "explodeOffset": [
          0.0,
          -1.05,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#2f4940",
          "roughness": 0.54,
          "metalness": 0.65,
          "clearcoat": 0.08,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lớp gỉ xanh lục malachite phủ đều trên hợp kim đồng-thiếc-chì giúp bảo vệ lõi kim loại suốt hơn ba thiên niên kỷ dưới đất.",
        "mechanicsNoteEn": "Natural malachite corrosion coats the copper-tin-lead alloy, passivating the bronze core across three millennia of burial."
      }
    ]
  },
  {
    "id": "spec3d-12-hejiacun-agate-rhyton",
    "titleVi": "Chén Mã Não Thú Đầu Hà Gia Thôn",
    "titleEn": "Hejiacun Inlaid Gold Beast-Head Agate Rhyton",
    "titleZh": "镶金兽首玛瑙杯",
    "eraVi": "Thịnh Đường (thế kỷ 8 SCN)",
    "eraEn": "High Tang Dynasty (8th century CE)",
    "dimensionsReal": "Cao 6.5 cm, dài 15.6 cm, đường kính miệng 5.9 cm",
    "learningHighlightVi": "Kỹ thuật điêu khắc xảo sắc tận dụng vân đá mã não đỏ trắng tự nhiên kết hợp nút bịt bằng vàng ròng ở mũi thú để dẫn rượu.",
    "learningHighlightEn": "Qiaose lapidary carving exploiting natural red-and-white sardonyx banding paired with a removable gold muzzle stopper for controlled pouring.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "celadon",
      "latheProfilePts": [
        [
          0.14,
          0.0
        ],
        [
          0.22,
          0.07
        ],
        [
          0.3,
          0.15
        ],
        [
          0.38,
          0.24
        ],
        [
          0.45,
          0.34
        ],
        [
          0.51,
          0.45
        ],
        [
          0.56,
          0.56
        ],
        [
          0.6,
          0.68
        ],
        [
          0.64,
          0.8
        ],
        [
          0.68,
          0.92
        ],
        [
          0.72,
          1.04
        ],
        [
          0.76,
          1.16
        ],
        [
          0.8,
          1.28
        ],
        [
          0.85,
          1.4
        ],
        [
          0.9,
          1.52
        ],
        [
          0.95,
          1.64
        ],
        [
          1.01,
          1.75
        ],
        [
          1.07,
          1.85
        ],
        [
          1.13,
          1.94
        ],
        [
          1.18,
          2.02
        ]
      ],
      "gearSpec": null
    },
    "cameraPresets": [
      {
        "labelVi": "Góc nghiêng thân sừng",
        "labelEn": "Curved Horn Profile",
        "pos": [
          3.6,
          2.2,
          3.8
        ],
        "target": [
          0.0,
          0.7,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh đầu thú và nút vàng",
        "labelEn": "Beast Head and Gold Muzzle",
        "pos": [
          2.2,
          1.1,
          2.0
        ],
        "target": [
          0.6,
          0.45,
          0.2
        ]
      },
      {
        "labelVi": "Góc nhìn miệng chén vân đá",
        "labelEn": "Banded Agate Rim View",
        "pos": [
          -2.6,
          2.8,
          2.4
        ],
        "target": [
          -0.3,
          1.0,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-agate-fluted-rim",
        "nameVi": "Vành miệng loe khía múi nhẹ",
        "nameEn": "Slightly Fluted Oval Agate Rim",
        "nameZh": "微敞椭圆杯口",
        "geometryType": "LatheGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "Đường kính 5.9 cm, thành mỏng 0.25 cm",
        "explodeOffset": [
          -0.65,
          0.85,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#b85b37",
          "roughness": 0.18,
          "metalness": 0.05,
          "clearcoat": 0.65,
          "transparent": true,
          "opacity": 0.9
        },
        "mechanicsNoteVi": "Thành miệng mài mỏng đều dưới 3 mm bằng bột đá thạch anh cho phép ánh sáng xuyên nhẹ qua lớp vân mã não đỏ hổ phách.",
        "mechanicsNoteEn": "Abrasive quartz-slurry grinding thinned the rim below 3 mm, allowing warm light to glow through the translucent amber-red sardonyx."
      },
      {
        "partId": "p02-curved-rhyton-body",
        "nameVi": "Thân sừng cong điêu khắc liền khối",
        "nameEn": "Monolithic Curved Horn Body",
        "nameZh": "弯角状玛瑙杯身",
        "geometryType": "TubeGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "Dài cung ngoài 15.6 cm, khoang rỗng sâu 11.4 cm",
        "explodeOffset": [
          0.0,
          0.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#9e4124",
          "roughness": 0.2,
          "metalness": 0.04,
          "clearcoat": 0.62,
          "transparent": true,
          "opacity": 0.92
        },
        "mechanicsNoteVi": "Khoang rỗng bên trong được khoan mài theo đường cong sừng thú, tiếp biến dáng chén Rhyton vùng Sogdia và Ba Tư thời Con đường Tơ lụa.",
        "mechanicsNoteEn": "The hollow interior follows a curved horn axis adapted from Sogdian and Sasanian rhyta traded along the Silk Road."
      },
      {
        "partId": "p03-sardonyx-band-ribs",
        "nameVi": "Gờ nổi theo thớ vân trắng đỏ",
        "nameEn": "Raised Ribs Along Mineral Veins",
        "nameZh": "缠丝玛瑙凸弦纹",
        "geometryType": "TubeGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "2 đường gờ nổi rộng 0.4 cm",
        "explodeOffset": [
          -0.38,
          0.42,
          0.35
        ],
        "pbrMaterial": {
          "colorHex": "#e4cbb0",
          "roughness": 0.22,
          "metalness": 0.03,
          "clearcoat": 0.58,
          "transparent": true,
          "opacity": 0.94
        },
        "mechanicsNoteVi": "Nghệ nhân chạy hai đường chỉ nổi song song bám sát dải vân trắng kem tự nhiên nhằm tạo cảm giác chuyển động uốn lượn.",
        "mechanicsNoteEn": "Two parallel raised ridges follow the natural creamy mineral bands to emphasize the sweeping curvature of the vessel."
      },
      {
        "partId": "p04-antelope-head-carving",
        "nameVi": "Đầu linh dương chạm nổi",
        "nameEn": "Carved Antelope-Beast Head",
        "nameZh": "圆雕羚羊兽首",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "Dài 5.2 cm, rộng 3.4 cm",
        "explodeOffset": [
          0.68,
          -0.15,
          0.25
        ],
        "pbrMaterial": {
          "colorHex": "#8a341b",
          "roughness": 0.21,
          "metalness": 0.05,
          "clearcoat": 0.6,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hốc mắt sâu, sống mũi thẳng và má chạm tròn khối sắc nét thể hiện tay nghề mài đá cứng độ cứng Mohs 6.5 - 7.",
        "mechanicsNoteEn": "Deep-set eyes, a crisp nasal bridge, and rounded cheeks demonstrate precision carving in Mohs 6.5 to 7 cryptocrystalline chalcedony."
      },
      {
        "partId": "p05-twin-curved-horns",
        "nameVi": "Cặp sừng cong áp thân chén",
        "nameEn": "Twin Swept Horns Hugging the Cup",
        "nameZh": "贴壁双弯角",
        "geometryType": "TubeGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "2 sừng dài 6.4 cm, tiết diện bầu dục",
        "explodeOffset": [
          0.35,
          0.62,
          -0.45
        ],
        "pbrMaterial": {
          "colorHex": "#d8b594",
          "roughness": 0.24,
          "metalness": 0.04,
          "clearcoat": 0.55,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai sừng vươn ngược từ trán thú ôm sát lưng thân chén giúp triệt tiêu điểm gãy mảnh khi cầm rót rượu.",
        "mechanicsNoteEn": "Two horns sweep backward and fuse onto the upper body wall, eliminating fragile overhangs during handling."
      },
      {
        "partId": "p06-erect-ears-relief",
        "nameVi": "Đôi tai thú vểnh đối xứng",
        "nameEn": "Symmetrical Erect Carved Ears",
        "nameZh": "对称立耳",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "Dài 2.1 cm, rộng 0.9 cm",
        "explodeOffset": [
          0.55,
          0.38,
          0.55
        ],
        "pbrMaterial": {
          "colorHex": "#c47451",
          "roughness": 0.23,
          "metalness": 0.04,
          "clearcoat": 0.55,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đôi tai mài vát mỏng nằm ngay dưới gốc sừng, tận dụng lớp đá màu sáng hơn để tạo tương phản tự nhiên với đầu thú.",
        "mechanicsNoteEn": "Thinly beveled ears tucked below the horn roots exploit lighter mineral layers for natural chromatic contrast."
      },
      {
        "partId": "p07-pouring-channel-bore",
        "nameVi": "Kênh dẫn rượu xuyên mũi thú",
        "nameEn": "Internal Muzzle Pouring Bore",
        "nameZh": "兽嘴导流细孔",
        "geometryType": "LatheGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "Đường kính lỗ 0.35 cm, dài 2.8 cm",
        "explodeOffset": [
          0.95,
          -0.35,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6d2815",
          "roughness": 0.32,
          "metalness": 0.02,
          "clearcoat": 0.35,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lỗ khoan mảnh nối từ đáy khoang chén ra đầu mũi cho phép rượu chảy thành tia mịn vào chén nhỏ hoặc trực tiếp khi uống.",
        "mechanicsNoteEn": "A narrow drilled bore links the lower chamber to the muzzle tip, delivering a thin laminar stream of wine when unplugged."
      },
      {
        "partId": "p08-gold-muzzle-plug",
        "nameVi": "Nút bịt mũi bằng vàng ròng",
        "nameEn": "Detachable Pure Gold Muzzle Cap",
        "nameZh": "可拆卸纯金嘴塞",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Dài 2.4 cm, đường kính 1.3 cm",
        "explodeOffset": [
          1.35,
          -0.42,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#d9ab38",
          "roughness": 0.2,
          "metalness": 0.96,
          "clearcoat": 0.3,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Chụp vàng gò khít phần mũi thú vừa che đầu lỗ chảy khi đặt chén nằm nghiêng vừa tạo điểm nhấn hoàng kim chuẩn thị hiếu quý tộc Trường An.",
        "mechanicsNoteEn": "The snug beaten-gold stopper seals the pouring orifice at rest while supplying the gold-and-hardstone luxury favored in Tang Chang'an."
      }
    ]
  },
  {
    "id": "spec3d-13-david-vases-1351",
    "titleVi": "Bình Hoa Lam Nguyên Đại Vị 1351",
    "titleEn": "The David Vases of 1351 CE",
    "titleZh": "元至正十一年青花云龙纹象耳瓶",
    "eraVi": "Nhà Nguyên, niên hiệu Chí Chính thứ 11 (1351 SCN)",
    "eraEn": "Yuan Dynasty, 11th Year of Zhizheng (1351 CE)",
    "dimensionsReal": "Cao 63.6 cm, đường kính miệng 19.6 cm, đường kính đáy 16.5 cm",
    "learningHighlightVi": "Cặp bình sứ hoa lam Cảnh Đức Trấn có minh văn ghi rõ niên đại 1351, vẽ rồng bốn móng bằng men lam cô-ban Ba Tư dưới men trong suốt.",
    "learningHighlightEn": "Dated 1351 Jingdezhen blue-and-white altar vases painted with four-clawed dragons in imported Persian cobalt pigment beneath clear glaze.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "cobaltTile",
      "latheProfilePts": [
        [
          0.62,
          0.0
        ],
        [
          0.64,
          0.08
        ],
        [
          0.6,
          0.16
        ],
        [
          0.54,
          0.26
        ],
        [
          0.5,
          0.38
        ],
        [
          0.48,
          0.5
        ],
        [
          0.52,
          0.64
        ],
        [
          0.6,
          0.78
        ],
        [
          0.7,
          0.94
        ],
        [
          0.8,
          1.1
        ],
        [
          0.88,
          1.26
        ],
        [
          0.92,
          1.42
        ],
        [
          0.88,
          1.56
        ],
        [
          0.76,
          1.68
        ],
        [
          0.6,
          1.78
        ],
        [
          0.46,
          1.9
        ],
        [
          0.42,
          2.04
        ],
        [
          0.44,
          2.18
        ],
        [
          0.5,
          2.3
        ],
        [
          0.62,
          2.4
        ],
        [
          0.74,
          2.48
        ],
        [
          0.78,
          2.54
        ]
      ],
      "gearSpec": null
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn dáng bình tai voi",
        "labelEn": "Full Temple Vase Silhouette",
        "pos": [
          4.4,
          3.0,
          4.8
        ],
        "target": [
          0.0,
          1.25,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh minh văn 62 chữ trên cổ",
        "labelEn": "62-Character Neck Inscription",
        "pos": [
          2.0,
          2.2,
          2.4
        ],
        "target": [
          0.0,
          1.95,
          0.0
        ]
      },
      {
        "labelVi": "Dải rồng mây men lam thân bình",
        "labelEn": "Cobalt Dragon Belly Band",
        "pos": [
          2.6,
          1.3,
          2.8
        ],
        "target": [
          0.0,
          1.25,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-dish-flared-mouth",
        "nameVi": "Miệng bàn loe vẽ hoa cúc dây",
        "nameEn": "Flared Dish Mouth with Chrysanthemum Scroll",
        "nameZh": "盘口缠枝菊纹",
        "geometryType": "LatheGeometry",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Đường kính 19.6 cm, vành dày 0.9 cm",
        "explodeOffset": [
          0.0,
          1.15,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#eef2f6",
          "roughness": 0.14,
          "metalness": 0.04,
          "clearcoat": 0.88,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Vành miệng bàn rộng tạo tỷ lệ cổ điển cho đồ thờ Đạo giáo, phủ men trắng ánh xanh dương nhẹ nung ở 1300 độ C.",
        "mechanicsNoteEn": "The flared dish mouth establishes the classic Daoist altar silhouette beneath a cool blue-tinted glaze fired near 1300 degrees Celsius."
      },
      {
        "partId": "p02-inscribed-neck-collar",
        "nameVi": "Cổ bình ghi minh văn 62 chữ năm 1351",
        "nameEn": "Neck Collar with 62-Character 1351 Inscription",
        "nameZh": "至正十一年铭文颈部",
        "geometryType": "LatheGeometry",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Cao 16.5 cm, 62 chữ Hán viết bút lông cô-ban",
        "explodeOffset": [
          0.0,
          0.72,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#e7edf4",
          "roughness": 0.15,
          "metalness": 0.04,
          "clearcoat": 0.86,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Minh văn của tín đồ Trương Văn Tiến ghi rõ ngày dâng cặp bình lên điện Tinh Sơn, trở thành mốc định niên chuẩn cho sứ hoa lam Nguyên.",
        "mechanicsNoteEn": "Donor Zhang Wenjin's brush-written dedication records the 1351 offering date, forming the primary chronological benchmark for Yuan blue-and-white porcelain."
      },
      {
        "partId": "p03-elephant-ear-handles",
        "nameVi": "Đôi quai đầu voi đeo vòng",
        "nameEn": "Twin Molded Elephant-Head Ring Handles",
        "nameZh": "双象耳活环",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Cao 13.2 cm, nhô ngang 5.8 cm mỗi bên",
        "explodeOffset": [
          0.92,
          0.65,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#dfe7f0",
          "roughness": 0.16,
          "metalness": 0.05,
          "clearcoat": 0.84,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai quai đầu voi đúc khuôn rời rồi dán hồ đất sét vào cổ bình trước khi tráng men, mô phỏng tai đồng đỉnh cổ.",
        "mechanicsNoteEn": "Two press-molded elephant-head handles were luted onto the leather-hard neck with slip before glazing, echoing archaic bronze lugs."
      },
      {
        "partId": "p04-shoulder-phoenix-band",
        "nameVi": "Dải vai vẽ phượng hoàng và mẫu đơn",
        "nameEn": "Shoulder Band with Phoenixes and Peonies",
        "nameZh": "肩部凤穿牡丹纹带",
        "geometryType": "LatheGeometry",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Rộng dải 7.8 cm, đường kính tối đa 22.8 cm",
        "explodeOffset": [
          0.0,
          0.34,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#234987",
          "roughness": 0.14,
          "metalness": 0.06,
          "clearcoat": 0.9,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Dải vai phân tầng rõ rệt bằng đường chỉ đôi màu lam sẫm, kết nối cổ thắt với phần bụng phình của bình.",
        "mechanicsNoteEn": "Double cobalt line borders frame the shoulder band of soaring phoenixes, bridging the narrow neck to the swelling belly."
      },
      {
        "partId": "p05-cobalt-dragon-belly",
        "nameVi": "Thân bụng vẽ rồng bốn móng vờn ngọc",
        "nameEn": "Ovoid Belly with Cobalt Four-Clawed Dragons",
        "nameZh": "腹部青花四爪云龙纹",
        "geometryType": "LatheGeometry",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Cao 21.4 cm, đường kính bụng 24.4 cm",
        "explodeOffset": [
          0.0,
          0.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#1d3f7a",
          "roughness": 0.13,
          "metalness": 0.07,
          "clearcoat": 0.92,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Sắc lam Tô Ma Ly giàu sắt tạo các đốm ánh đen kết tinh trên lớp men trong suốt khi nung khử trong lò long diêu.",
        "mechanicsNoteEn": "Iron-rich imported cobalt pigment produces dark metallic heaped-and-piled spots beneath the clear glaze during reduction firing."
      },
      {
        "partId": "p06-lower-lappet-zone",
        "nameVi": "Dải cánh sen ngửa chân bụng",
        "nameEn": "Lower Belly Inverted Lotus Lappet Band",
        "nameZh": "下腹仰莲瓣纹",
        "geometryType": "LatheGeometry",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Cao 11.2 cm, 12 cánh sen cách điệu",
        "explodeOffset": [
          0.0,
          -0.44,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#2a5294",
          "roughness": 0.15,
          "metalness": 0.05,
          "clearcoat": 0.88,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bố cục nhiều tầng hoa văn từ trên xuống dưới phản ánh thẩm mỹ mật tập đặc trưng của gốm sứ Cảnh Đức Trấn thế kỷ 14.",
        "mechanicsNoteEn": "Stacked horizontal decorative registers reflect the dense multi-band composition distinctive to 14th-century Jingdezhen export and altar ware."
      },
      {
        "partId": "p07-stepped-splayed-foot",
        "nameVi": "Chân đế loe bậc thang",
        "nameEn": "Splayed Stepped Porcelain Foot Ring",
        "nameZh": "外撇阶梯圈足",
        "geometryType": "LatheGeometry",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Cao 8.4 cm, đường kính đáy 16.5 cm",
        "explodeOffset": [
          0.0,
          -0.82,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#e4ebf2",
          "roughness": 0.17,
          "metalness": 0.04,
          "clearcoat": 0.84,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Chân bình vuốt dày và loe vững nhằm hạ thấp trọng tâm cho thân cao hơn 63 cm ghép từ nhiều đoạn tiện bàn xoay.",
        "mechanicsNoteEn": "The heavy splayed foot lowers the center of gravity for the 63.6 cm tall vessel luted together from separately thrown wheel sections."
      },
      {
        "partId": "p08-unglazed-kaolin-base",
        "nameVi": "Đế mộc xương sứ cao lanh",
        "nameEn": "Unglazed Kaolin-Petuntse Porcelain Base",
        "nameZh": "涩底高岭土瓷胎",
        "geometryType": "LatheGeometry",
        "surfaceTex": "marble",
        "dimensionsSpec": "Đường kính 16.5 cm, xương trắng mịn pha đốm sắt",
        "explodeOffset": [
          0.0,
          -1.16,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#e8dfd1",
          "roughness": 0.82,
          "metalness": 0.02,
          "clearcoat": 0.0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Xương sứ kết hợp đất cao lanh và đá tử thạch giúp thành bình chịu nhiệt cao không biến dạng khi nung lò củi.",
        "mechanicsNoteEn": "The binary kaolin-petuntse porcelain body resists slumping at peak kiln temperature, leaving a dry unglazed foot rim with subtle iron flecks."
      }
    ]
  },
  {
    "id": "spec3d-14-maogong-ding",
    "titleVi": "Đỉnh Mao Công Đỉnh",
    "titleEn": "Mao Gong Ding Bronze Cauldron",
    "titleZh": "毛公鼎",
    "eraVi": "Hậu kỳ Tây Chu (thời Chu Tuyên Vương, khoảng 827 - 782 TCN)",
    "eraEn": "Late Western Zhou Dynasty (Reign of King Xuan, c. 827 - 782 BCE)",
    "dimensionsReal": "Cao 53.8 cm, đường kính miệng 47.9 cm, bụng sâu 27.2 cm, nặng 34.7 kg",
    "learningHighlightVi": "Lòng đỉnh đúc nổi bài minh văn dài nhất thời Tây Chu với gần 500 chữ kim văn ghi chiếu mệnh Chu Tuyên Vương ban cho Mao Công Âm.",
    "learningHighlightEn": "Interior wall cast with the longest Western Zhou bronze inscription of nearly 500 archaic characters recording King Xuan's royal mandate to Duke Mao.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.0,
          0.56
        ],
        [
          0.24,
          0.57
        ],
        [
          0.46,
          0.6
        ],
        [
          0.66,
          0.66
        ],
        [
          0.84,
          0.74
        ],
        [
          0.98,
          0.84
        ],
        [
          1.1,
          0.96
        ],
        [
          1.18,
          1.1
        ],
        [
          1.23,
          1.24
        ],
        [
          1.25,
          1.38
        ],
        [
          1.24,
          1.52
        ],
        [
          1.2,
          1.66
        ],
        [
          1.14,
          1.78
        ],
        [
          1.12,
          1.88
        ],
        [
          1.16,
          1.96
        ],
        [
          1.24,
          2.02
        ],
        [
          1.3,
          2.06
        ],
        [
          1.26,
          2.12
        ],
        [
          1.14,
          2.12
        ],
        [
          1.08,
          2.04
        ]
      ],
      "gearSpec": null
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh vạc ba chân",
        "labelEn": "Full Tripod Cauldron View",
        "pos": [
          4.2,
          2.6,
          4.4
        ],
        "target": [
          0.0,
          1.1,
          0.0
        ]
      },
      {
        "labelVi": "Góc nhìn lòng đỉnh và minh văn",
        "labelEn": "Interior Inscription View",
        "pos": [
          0.2,
          4.0,
          1.9
        ],
        "target": [
          0.0,
          1.2,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh chân mã đề và quai đứng",
        "labelEn": "Hoof Legs and Upright Handles",
        "pos": [
          3.2,
          1.5,
          3.0
        ],
        "target": [
          0.0,
          0.9,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-upright-loop-handles",
        "nameVi": "Đôi quai đứng miệng đỉnh",
        "nameEn": "Twin Upright Rectangular Loop Handles",
        "nameZh": "口沿双立耳",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 12.6 cm, rộng 11.4 cm mỗi quai",
        "explodeOffset": [
          0.0,
          1.05,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#4d463a",
          "roughness": 0.42,
          "metalness": 0.8,
          "clearcoat": 0.12,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai quai vuông dày vươn thẳng từ mép miệng cho phép luồn đòn gỗ khiêng vạc đồng nặng 34.7 kg trong nghi lễ tông miếu.",
        "mechanicsNoteEn": "Twin thick rectangular handles rise vertically from the rim so wooden poles can lift the 34.7 kg ritual cauldron during ancestral ceremonies."
      },
      {
        "partId": "p02-everted-heavy-rim",
        "nameVi": "Vành miệng gập ngang dày",
        "nameEn": "Thick Everted Horizontal Rim",
        "nameZh": "厚重折沿口",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính ngoài 47.9 cm, dày 2.2 cm",
        "explodeOffset": [
          0.0,
          0.68,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#574f41",
          "roughness": 0.4,
          "metalness": 0.82,
          "clearcoat": 0.14,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Vành miệng bẻ gập tạo gờ chịu lực vòng tròn giúp chống cong vênh khoang chảo khi nung nóng hoặc nguội đúc.",
        "mechanicsNoteEn": "The reinforced horizontal rim flange acts as a circular stiffening ring against thermal distortion during casting and ritual heating."
      },
      {
        "partId": "p03-double-ring-band",
        "nameVi": "Dải hoa văn trùng hoàn quanh cổ",
        "nameEn": "Double-Ring Wave Neck Band",
        "nameZh": "颈部重环纹带",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao dải 5.8 cm, 2 đường chỉ nổi giới hạn",
        "explodeOffset": [
          0.0,
          0.36,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#635949",
          "roughness": 0.38,
          "metalness": 0.83,
          "clearcoat": 0.15,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hoa văn vòng kép giản lược thay thế họa tiết thú mặt dữ thời Thương, tiêu biểu cho phong cách trang trọng cuối Tây Chu.",
        "mechanicsNoteEn": "Minimalist double-ring scale motifs replace ferocious Shang animal masks, typifying late Western Zhou sober ritual aesthetics."
      },
      {
        "partId": "p04-hemispherical-belly",
        "nameVi": "Thân chảo bán cầu sâu lòng",
        "nameEn": "Deep Hemispherical Cauldron Belly",
        "nameZh": "深半球形鼎腹",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính bụng 49.0 cm, sâu 27.2 cm",
        "explodeOffset": [
          0.0,
          0.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#453e33",
          "roughness": 0.45,
          "metalness": 0.78,
          "clearcoat": 0.1,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Thân chảo tròn sâu tạo khoang chứa lớn và mặt cong đều đặn, lý tưởng để bố trí tấm khuôn khắc minh văn bên trong.",
        "mechanicsNoteEn": "The deep hemispherical wall forms an even interior dome suited for mounting the baked-clay inscription core."
      },
      {
        "partId": "p05-inner-inscription-plate",
        "nameVi": "Bản minh văn 500 chữ kim văn",
        "nameEn": "497-Character Cast Bronze Inscription",
        "nameZh": "腹内壁铭文层",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "32 dòng chữ dọc, cao khoảng 22 cm",
        "explodeOffset": [
          0.0,
          0.25,
          0.78
        ],
        "pbrMaterial": {
          "colorHex": "#6e634f",
          "roughness": 0.36,
          "metalness": 0.85,
          "clearcoat": 0.16,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lớp chữ âm bản được khắc ngược trên lõi đất sét mềm rồi nung cứng trước khi rót đồng, lưu giữ trọn vẹn sắc mệnh vương thất nhà Chu.",
        "mechanicsNoteEn": "Characters were incised in reverse onto a soft clay core prior to firing and bronze pouring, preserving the complete royal decree of King Xuan."
      },
      {
        "partId": "p06-bowstring-rib",
        "nameVi": "Đường gờ huyền văn thắt bụng",
        "nameEn": "Raised Bowstring Fillet Ridge",
        "nameZh": "凸弦纹分界线",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Gờ tròn nổi cao 0.4 cm quanh chu vi",
        "explodeOffset": [
          0.0,
          -0.18,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5c5344",
          "roughness": 0.39,
          "metalness": 0.82,
          "clearcoat": 0.14,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đường chỉ nổi chạy quanh thân tạo phân giới giữa dải trang trí cổ và mặt bụng trơn nhẵn bên dưới.",
        "mechanicsNoteEn": "A crisp raised bowstring rib divides the ornamented upper collar from the undecorated lower cauldron curvature."
      },
      {
        "partId": "p07-three-hoof-legs",
        "nameVi": "Ba chân mã đề chịu lực",
        "nameEn": "Three Sturdy Cabriole Hoof Legs",
        "nameZh": "三蹄足",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 24.6 cm, đường kính cổ chân 7.8 cm",
        "explodeOffset": [
          0.0,
          -0.78,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#3d372d",
          "roughness": 0.48,
          "metalness": 0.76,
          "clearcoat": 0.1,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Ba chân dáng móng ngựa loe nhẹ ở bàn đế phân bố đều góc 120 độ giúp vạc đồng đứng ổn định tuyệt đối trên nền gạch hoặc đất.",
        "mechanicsNoteEn": "Three hoof-shaped legs spaced at 120-degree intervals distribute the 34.7 kg mass stably across uneven temple floors."
      },
      {
        "partId": "p08-casting-seam-base",
        "nameVi": "Đáy bầu mang đường ghép khuôn tam phân",
        "nameEn": "Rounded Bottom with Tripartite Mold Seams",
        "nameZh": "圜底三合范铸缝",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "3 đường ghép khuôn cách đều 120 độ",
        "explodeOffset": [
          0.0,
          -1.12,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#332e26",
          "roughness": 0.52,
          "metalness": 0.72,
          "clearcoat": 0.08,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đáy tròn còn lưu dấu ba đường ghép khuôn ngoài hình chữ Y, chứng minh quy trình đúc tam phân chuẩn mực của công xưởng Tây Chu.",
        "mechanicsNoteEn": "Subtle Y-shaped seam ridges underneath confirm the three-piece outer clay mold assembly standard in Western Zhou foundries."
      }
    ]
  },
  {
    "id": "spec3d-15-lotus-crane-fanghu",
    "titleVi": "Bình Liên Hạc Phương Hồ",
    "titleEn": "Lotus and Crane Rectangular Bronze Hu",
    "titleZh": "莲鹤方壶",
    "eraVi": "Trung kỳ Xuân Thu (khoảng thế kỷ 7 - 6 TCN)",
    "eraEn": "Middle Spring and Autumn Period (c. 7th - 6th century BCE)",
    "dimensionsReal": "Cao 117.0 - 125.7 cm, miệng 30.5 x 24.9 cm, nặng 64.28 kg",
    "learningHighlightVi": "Vương miện 10 cánh sen kép trổ thủng nâng đỡ chim hạc dang cánh ở đỉnh nắp, mở đầu bước chuyển từ lễ khí nghiêm nghị sang nghệ thuật sinh động thời Xuân Thu.",
    "learningHighlightEn": "Double-tiered 10-petal openwork lotus crown framing a poised crane at the summit, marking the Spring and Autumn shift toward lively sculptural realism.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.72,
          0.0
        ],
        [
          0.7,
          0.14
        ],
        [
          0.64,
          0.28
        ],
        [
          0.58,
          0.44
        ],
        [
          0.64,
          0.62
        ],
        [
          0.76,
          0.84
        ],
        [
          0.88,
          1.08
        ],
        [
          0.94,
          1.32
        ],
        [
          0.92,
          1.56
        ],
        [
          0.82,
          1.78
        ],
        [
          0.66,
          1.96
        ],
        [
          0.54,
          2.12
        ],
        [
          0.52,
          2.28
        ],
        [
          0.58,
          2.44
        ],
        [
          0.66,
          2.6
        ],
        [
          0.78,
          2.74
        ],
        [
          0.94,
          2.88
        ],
        [
          1.06,
          3.0
        ],
        [
          0.86,
          3.12
        ],
        [
          0.36,
          3.38
        ]
      ],
      "gearSpec": null
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh phương hồ 1.2 mét",
        "labelEn": "Full Monumental Hu View",
        "pos": [
          4.8,
          3.4,
          5.2
        ],
        "target": [
          0.0,
          1.65,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh vương miện 10 cánh sen và hạc",
        "labelEn": "10-Petal Lotus Crown and Crane",
        "pos": [
          2.2,
          3.3,
          2.6
        ],
        "target": [
          0.0,
          2.95,
          0.0
        ]
      },
      {
        "labelVi": "Quai rồng và thú phục đỡ đế",
        "labelEn": "Dragon Handles and Base Beasts",
        "pos": [
          3.5,
          1.5,
          3.8
        ],
        "target": [
          0.0,
          1.1,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-poised-crane-finial",
        "nameVi": "Tượng hạc dang cánh đỉnh nắp",
        "nameEn": "Poised Wing-Spread Crane Finial",
        "nameZh": "盖顶展翅仙鹤",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 21.5 cm, sải cánh 24.0 cm",
        "explodeOffset": [
          0.0,
          1.45,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#607a66",
          "roughness": 0.34,
          "metalness": 0.85,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Chim hạc đúc riêng với cổ vươn dài và đôi cánh mở rộng, chốt trục vào tâm đài sen tạo cảm giác sắp cất cánh bay lên.",
        "mechanicsNoteEn": "Separately cast with an arched neck and outstretched wings, the crane pins into the central lotus receptacle as if ready to take flight."
      },
      {
        "partId": "p02-lotus-crown-petals",
        "nameVi": "Vương miện 10 cánh sen kép trổ thủng",
        "nameEn": "Double-Tiered 10-Petal Openwork Lotus Crown",
        "nameZh": "双层十瓣镂空莲瓣盖",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "2 tầng x 10 cánh sen, rộng mở 42.0 cm",
        "explodeOffset": [
          0.0,
          1.02,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#536d59",
          "roughness": 0.36,
          "metalness": 0.84,
          "clearcoat": 0.16,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mười cánh sen rỗng xếp so le hai tầng uốn cong ra ngoài bằng kỹ thuật đúc khuôn sáp hoặc khuôn mảnh tinh xảo.",
        "mechanicsNoteEn": "Ten openwork lotus petals arranged in two staggered tiers flare outward, achieved through intricate sectional investment casting."
      },
      {
        "partId": "p03-flared-square-neck",
        "nameVi": "Cổ phương hồ vát cạnh",
        "nameEn": "Chamfered Rectangular Vessel Neck",
        "nameZh": "弧角方形壶颈",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 28.4 cm, miệng 30.5 x 24.9 cm",
        "explodeOffset": [
          0.0,
          0.56,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#475f4d",
          "roughness": 0.4,
          "metalness": 0.8,
          "clearcoat": 0.14,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cổ hình chữ nhật bo góc giúp lắp khít đế nắp hoa sen đồng thời dẫn lực nén đều xuống bốn góc thân bình.",
        "mechanicsNoteEn": "The chamfered rectangular neck seats the lotus crown lid securely while transferring upper load evenly down the four corners."
      },
      {
        "partId": "p04-horned-dragon-handles",
        "nameVi": "Đôi quai rồng có sừng ngoái đầu",
        "nameEn": "Twin Horned Dragon Side Handles",
        "nameZh": "双角龙形耳",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 34.0 cm, nhô ngang 12.5 cm mỗi bên",
        "explodeOffset": [
          0.95,
          0.32,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5c7561",
          "roughness": 0.35,
          "metalness": 0.85,
          "clearcoat": 0.16,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai quai tạo dáng rồng thân uốn chữ S ngoái đầu nhìn lại, gắn chốt hàn đồng chắc chắn vào hai cạnh hẹp của cổ bình.",
        "mechanicsNoteEn": "Twin S-curved horned dragons turn backward as side handles, brazed and keyed solidly into the narrow neck walls."
      },
      {
        "partId": "p05-panchi-belly-body",
        "nameVi": "Thân bụng phình phủ văn bàn li",
        "nameEn": "Swelling Belly with Interlaced Serpent Relief",
        "nameZh": "蟠螭纹方形壶腹",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 44.5 cm, rộng tối đa 46.2 cm",
        "explodeOffset": [
          0.0,
          0.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#425948",
          "roughness": 0.43,
          "metalness": 0.78,
          "clearcoat": 0.12,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bề mặt thân phủ kín các khối văn rồng rắn quấn nhau đúc từ con dấu đất sét lặp lại theo mô-đun trên khuôn ngoài.",
        "mechanicsNoteEn": "Interlaced dragon-serpent motifs cover the belly, impressed modularly into the clay outer molds using carved pattern stamps."
      },
      {
        "partId": "p06-climbing-felines",
        "nameVi": "Bốn thú nhỏ leo dọc góc thân",
        "nameEn": "Four Climbing Corner Felines",
        "nameZh": "四角攀附小兽",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "4 khối dài 14.5 cm tại 4 góc vai",
        "explodeOffset": [
          -0.78,
          0.08,
          0.78
        ],
        "pbrMaterial": {
          "colorHex": "#657e6a",
          "roughness": 0.34,
          "metalness": 0.86,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bốn linh thú nhỏ bám dọc gờ góc thân phá vỡ đường thẳng cứng nhắc và tạo nhịp chuyển thị giác từ bụng lên cổ.",
        "mechanicsNoteEn": "Four small climbing felines grip the corner edges, breaking the geometric silhouette with upward visual momentum."
      },
      {
        "partId": "p07-ring-foot-collar",
        "nameVi": "Đế vòng chữ nhật gia cường",
        "nameEn": "Reinforced Rectangular Ring Foot",
        "nameZh": "方形圈足座",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 12.8 cm, đáy 34.0 x 28.5 cm",
        "explodeOffset": [
          0.0,
          -0.68,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#3b5041",
          "roughness": 0.46,
          "metalness": 0.76,
          "clearcoat": 0.1,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Vành đế dày phân tán tải trọng hơn 64 kg xuống hai tượng thú nâng đỡ phía dưới mà không làm biến dạng đáy bình.",
        "mechanicsNoteEn": "The thick rectangular foot collar distributes over 64 kg of bronze onto the two supporting beasts below without bottom sag."
      },
      {
        "partId": "p08-crouching-base-beasts",
        "nameVi": "Hai linh thú phục đỡ toàn thân",
        "nameEn": "Twin Crouching Mythical Support Beasts",
        "nameZh": "底座双伏兽",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "2 tượng thú dài 26.0 cm, cao 11.5 cm",
        "explodeOffset": [
          0.0,
          -1.12,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#4f6654",
          "roughness": 0.42,
          "metalness": 0.8,
          "clearcoat": 0.12,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai tượng thú thè lưỡi gánh phần đáy vòng ở hai đầu tạo khe thoáng dưới gầm và tăng diện tích chân đế chống lật.",
        "mechanicsNoteEn": "Two crouching beasts bear the ring foot at opposite ends, creating under-base clearance and widening the anti-tip footprint."
      }
    ]
  },
  {
    "id": "spec3d-16-han-bronze-crossbow-trigger",
    "titleVi": "Nỏ Đồng Cơ Lẫy Thời Hán",
    "titleEn": "Han Dynasty Bronze Crossbow Trigger Mechanism",
    "titleZh": "汉代青铜弩机",
    "eraVi": "Tây Hán - Đông Hán (202 TCN - 220 SCN)",
    "eraEn": "Western to Eastern Han Dynasty (202 BCE - 220 CE)",
    "dimensionsReal": "Hộp khóa đồng dài 14.5 cm, cao 13.8 cm, rộng 3.8 cm; báng gỗ dài 58.0 cm",
    "learningHighlightVi": "Hệ đòn bẩy 3 chi tiết khớp chốt đồng chuẩn hóa hàng loạt tại xưởng binh khí triều Hán, giữ lực kéo dây cung tới hàng trăm kilôgam nhưng chỉ cần lực bóp cò nhẹ.",
    "learningHighlightEn": "Standardized three-piece bronze lever lockset mass-produced in Han imperial armories, holding extreme bowstring draw weight while releasing under light finger pull.",
    "archSpec": {
      "roofStyle": "gear",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.18,
          0.0
        ],
        [
          0.22,
          0.08
        ],
        [
          0.26,
          0.16
        ],
        [
          0.3,
          0.26
        ],
        [
          0.34,
          0.36
        ],
        [
          0.38,
          0.46
        ],
        [
          0.42,
          0.56
        ],
        [
          0.46,
          0.66
        ],
        [
          0.48,
          0.76
        ],
        [
          0.46,
          0.86
        ],
        [
          0.42,
          0.96
        ],
        [
          0.36,
          1.06
        ],
        [
          0.32,
          1.16
        ],
        [
          0.3,
          1.26
        ],
        [
          0.32,
          1.36
        ],
        [
          0.36,
          1.46
        ],
        [
          0.4,
          1.56
        ],
        [
          0.38,
          1.66
        ],
        [
          0.3,
          1.76
        ],
        [
          0.2,
          1.84
        ]
      ],
      "gearSpec": {
        "teeth": 12,
        "radius": 0.42,
        "thickness": 0.16
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh cơ cấu lẫy lắp báng",
        "labelEn": "Assembled Lockset and Stock",
        "pos": [
          4.0,
          2.2,
          4.2
        ],
        "target": [
          0.0,
          0.7,
          0.0
        ]
      },
      {
        "labelVi": "Tách lớp 3 chi tiết khớp chốt",
        "labelEn": "Exploded Three-Lever Lockset",
        "pos": [
          2.8,
          1.8,
          3.0
        ],
        "target": [
          0.0,
          0.8,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh thước ngắm Vọng Sơn",
        "labelEn": "Wangshan Graduated Sight Close-Up",
        "pos": [
          -2.4,
          2.1,
          2.2
        ],
        "target": [
          0.0,
          1.2,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-wooden-stock-bi",
        "nameVi": "Báng nỏ gỗ cứng sơn then",
        "nameEn": "Lacquered Hardwood Crossbow Stock",
        "nameZh": "髹漆硬木弩臂",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "wood",
        "dimensionsSpec": "Dài 58.0 cm, rộng 5.6 cm, khoét mộng giữa",
        "explodeOffset": [
          0.0,
          -0.58,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#4d3221",
          "roughness": 0.58,
          "metalness": 0.05,
          "clearcoat": 0.25,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Thân gỗ xẻ rãnh dẫn mũi tên ở mặt trên và khoét hốc mộng vuông chuẩn kích thước để lắp hộp khóa đồng không bị xê dịch khi giật.",
        "mechanicsNoteEn": "The carved hardwood tiller channels the bolt arrow groove on top and houses a precision rectangular mortise for the bronze lockbox."
      },
      {
        "partId": "p02-bronze-housing-guo",
        "nameVi": "Hộp vỏ đồng Quách bọc ngoài",
        "nameEn": "Slotted Bronze Lock Housing Guo",
        "nameZh": "青铜郭壳",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Dài 14.5 cm, rộng 3.8 cm, thành dày 0.55 cm",
        "explodeOffset": [
          0.0,
          0.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#546958",
          "roughness": 0.34,
          "metalness": 0.86,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hộp đồng đúc có khe rãnh dọc chịu toàn bộ lực cắt từ dây cung căng, ngăn không cho chốt trục xé nứt gỗ báng nỏ.",
        "mechanicsNoteEn": "The cast bronze casing absorbs sheer bowstring tension across its reinforced walls, preventing pivot pins from splitting the wooden stock."
      },
      {
        "partId": "p03-tooth-sight-wangshan",
        "nameVi": "Nanh giữ dây và thước ngắm Vọng Sơn",
        "nameEn": "Bowstring Catch and Graduated Sight Wangshan",
        "nameZh": "牙与刻度望山",
        "geometryType": "TriggerMechanism",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 9.6 cm, khắc vạch chia cự ly bắn",
        "explodeOffset": [
          0.0,
          0.82,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6c806a",
          "roughness": 0.3,
          "metalness": 0.88,
          "clearcoat": 0.2,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Chi tiết trên cùng gồm hai nanh giữ dây cung và cột thước ngắm có vạch chia giúp xạ thủ hiệu chỉnh góc nâng theo khoảng cách mục tiêu.",
        "mechanicsNoteEn": "The upper tumbler combines twin bowstring hooks with a calibrated vertical sighting scale for elevation compensation across target ranges."
      },
      {
        "partId": "p04-intermediate-sear-niuji",
        "nameVi": "Lẫy truyền lực trung gian Ngưu Cơ",
        "nameEn": "Intermediate Locking Sear Niuji",
        "nameZh": "中间联动件牛机",
        "geometryType": "TriggerMechanism",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Dài 5.8 cm, dày 1.2 cm, mặt tiếp xúc mài phẳng",
        "explodeOffset": [
          0.68,
          0.32,
          0.45
        ],
        "pbrMaterial": {
          "colorHex": "#7a8c73",
          "roughness": 0.28,
          "metalness": 0.9,
          "clearcoat": 0.22,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Thanh trung gian đóng vai trò chốt khóa ngàm giữa nanh dây và cò bóp, phân chia tỉ số đòn bẩy để giảm mạnh lực ma sát khi nhả dây.",
        "mechanicsNoteEn": "The intermediate sear bridges the upper catch and lower trigger, dividing lever ratios so heavy string tension releases smoothly."
      },
      {
        "partId": "p05-hanging-trigger-xuandao",
        "nameVi": "Cò bóp Huyền Đao phía dưới",
        "nameEn": "Curved Hanging Trigger Xuandao",
        "nameZh": "下方扳机悬刀",
        "geometryType": "TriggerMechanism",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Dài 7.4 cm, lưỡi cong vừa ngón trỏ",
        "explodeOffset": [
          0.0,
          -0.45,
          0.65
        ],
        "pbrMaterial": {
          "colorHex": "#5e735f",
          "roughness": 0.32,
          "metalness": 0.88,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cò treo cong hướng xuống dưới báng gỗ, khi kéo về sau sẽ xoay thanh trung gian tụt xuống cho nanh dây lật về trước bắn mũi tên.",
        "mechanicsNoteEn": "Pulling the curved lower trigger back drops the intermediate sear, allowing the upper catch to pivot forward and loose the bolt."
      },
      {
        "partId": "p06-transverse-pivot-pins",
        "nameVi": "Hai chốt trục đồng ngang Thuyên",
        "nameEn": "Twin Transverse Cylindrical Pivot Pins",
        "nameZh": "两根横向铜栓",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính 0.85 cm, dài 6.2 cm",
        "explodeOffset": [
          0.0,
          0.15,
          1.08
        ],
        "pbrMaterial": {
          "colorHex": "#8a987b",
          "roughness": 0.26,
          "metalness": 0.92,
          "clearcoat": 0.22,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai chốt trụ tiện tròn xuyên ngang qua báng gỗ và vỏ hộp cho phép người lính tháo lắp vệ sinh hoặc thay thế linh kiện ngay ngoài chiến trường.",
        "mechanicsNoteEn": "Two turned cylindrical pins pass through stock and lockbox, enabling rapid field disassembly and interchangeable part replacement."
      },
      {
        "partId": "p07-arrow-guide-groove",
        "nameVi": "Rãnh dẫn hướng mũi tên bọc đồng",
        "nameEn": "Bronze-Lined Bolt Guide Channel",
        "nameZh": "箭槽铜衬",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Dài 24.0 cm, rãnh chữ U rộng 1.1 cm",
        "explodeOffset": [
          -0.72,
          0.46,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#4c5e4f",
          "roughness": 0.36,
          "metalness": 0.84,
          "clearcoat": 0.16,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Rãnh phẳng đồng trục với khe giữa hai nanh dây bảo đảm mũi tên đồng ba cạnh trượt thẳng không rung lắc khi phóng.",
        "mechanicsNoteEn": "Aligned centrally between the twin string hooks, the smooth channel stabilizes the three-bladed bronze bolt during acceleration."
      },
      {
        "partId": "p08-armory-inscription-plate",
        "nameVi": "Mặt khắc minh văn công xưởng triều Hán",
        "nameEn": "Imperial Armory Workshop Inscription",
        "nameZh": "官营工坊铭文面",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Khắc niên hiệu, tên thợ đúc và lực kéo thạch",
        "explodeOffset": [
          -0.68,
          -0.18,
          -0.58
        ],
        "pbrMaterial": {
          "colorHex": "#465849",
          "roughness": 0.38,
          "metalness": 0.82,
          "clearcoat": 0.14,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ thống quản lý chất lượng Vật Lặc Công Danh khắc tên quan giám sát và thợ đúc trực tiếp lên vỏ hộp để truy xuất trách nhiệm kỹ thuật.",
        "mechanicsNoteEn": "Quality-control inscriptions record the casting year, supervising official, and master artisan directly on the casing for accountability."
      }
    ]
  },
  {
    "id": "spec3d-17-changxin-palace-lamp",
    "titleVi": "Đèn Trường Tín Cung Nữ",
    "titleEn": "Changxin Palace Gilt-Bronze Lamp",
    "titleZh": "长信宫灯",
    "eraVi": "Tây Hán (khoảng năm 172 TCN)",
    "eraEn": "Western Han Dynasty (c. 172 BCE)",
    "dimensionsReal": "Cao 48.0 cm, nặng 15.85 kg (đồng đúc mạ vàng hỏa ngân)",
    "learningHighlightVi": "Thiết kế khí động học khép kín gồm 6 bộ phận tháo rời: chụp xoay chỉnh hướng sáng và ống tay áo rỗng hút khói dầu dẫn ngược xuống khoang nước trong thân tượng.",
    "learningHighlightEn": "Closed-loop six-part detachable gilt-bronze lamp featuring rotatable light shutters and a hollow sleeve flue drawing lamp soot downward into a water-filled torso chamber.",
    "archSpec": {
      "roofStyle": "gear",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.92,
          0.0
        ],
        [
          0.9,
          0.12
        ],
        [
          0.84,
          0.26
        ],
        [
          0.76,
          0.42
        ],
        [
          0.7,
          0.6
        ],
        [
          0.64,
          0.78
        ],
        [
          0.6,
          0.96
        ],
        [
          0.56,
          1.14
        ],
        [
          0.54,
          1.32
        ],
        [
          0.58,
          1.48
        ],
        [
          0.62,
          1.62
        ],
        [
          0.56,
          1.76
        ],
        [
          0.44,
          1.88
        ],
        [
          0.34,
          2.0
        ],
        [
          0.3,
          2.12
        ],
        [
          0.36,
          2.24
        ],
        [
          0.42,
          2.36
        ],
        [
          0.4,
          2.48
        ],
        [
          0.3,
          2.58
        ],
        [
          0.16,
          2.66
        ]
      ],
      "gearSpec": {
        "teeth": 24,
        "radius": 0.55,
        "thickness": 0.08
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh cung nữ nâng đèn",
        "labelEn": "Full Kneeling Attendant View",
        "pos": [
          4.0,
          2.8,
          4.4
        ],
        "target": [
          0.0,
          1.25,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh chụp xoay và ống tay hút khói",
        "labelEn": "Rotating Shade and Sleeve Flue",
        "pos": [
          2.4,
          2.1,
          2.5
        ],
        "target": [
          0.35,
          1.5,
          0.2
        ]
      },
      {
        "labelVi": "Mặt cắt khoang chứa nước lọc muội",
        "labelEn": "Torso Soot-Trap Chamber Cutaway",
        "pos": [
          -3.0,
          1.6,
          3.2
        ],
        "target": [
          0.0,
          1.0,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-detachable-head",
        "nameVi": "Đầu cung nữ búi tóc tháo rời",
        "nameEn": "Detachable Coiffed Head Assembly",
        "nameZh": "可拆卸宫女头部",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 11.8 cm, cổ cắm khớp trụ vào thân",
        "explodeOffset": [
          0.0,
          1.15,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#c99d3b",
          "roughness": 0.26,
          "metalness": 0.92,
          "clearcoat": 0.24,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Phần đầu đúc rỗng gắn khớp cắm vào cổ tượng, đội khăn chít búi tóc thấp chuẩn phục trang cung nữ Tây Hán.",
        "mechanicsNoteEn": "The hollow gilt-bronze head plugs cleanly into the neck collar, wearing the low bun and headband typical of Western Han palace attendants."
      },
      {
        "partId": "p02-sleeve-smoke-flue",
        "nameVi": "Ống tay áo phải dẫn khói ngược",
        "nameEn": "Hollow Right Sleeve Smoke Flue",
        "nameZh": "导烟空心右袖管",
        "geometryType": "TubeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Dài đường ống 24.5 cm, tiết diện loe 11.0 cm",
        "explodeOffset": [
          0.85,
          0.65,
          0.45
        ],
        "pbrMaterial": {
          "colorHex": "#d4aa46",
          "roughness": 0.24,
          "metalness": 0.93,
          "clearcoat": 0.26,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Ống tay áo rộng vươn trùm ngay trên ngọn lửa tạo dòng đối lưu hút khói muội đi qua vai rồi đổ ngược xuống khoang thân.",
        "mechanicsNoteEn": "The wide overhanging right sleeve acts as an arched chimney, using thermal convection to pull soot-laden exhaust down into the torso."
      },
      {
        "partId": "p03-rotating-lampshade",
        "nameVi": "Chụp đèn hai mảnh xoay chỉnh sáng",
        "nameEn": "Dual-Panel Rotating Lampshade Shutter",
        "nameZh": "双片旋转调光灯罩",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 12.2 cm, đường kính 11.4 cm, rãnh trượt 360 độ",
        "explodeOffset": [
          1.05,
          0.22,
          0.85
        ],
        "pbrMaterial": {
          "colorHex": "#ddb554",
          "roughness": 0.22,
          "metalness": 0.94,
          "clearcoat": 0.28,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai tấm chắn cong lồng trên rãnh tròn cho phép xoay mở khe hẹp hay rộng để điều tiết cường độ sáng và chắn gió tạt tắt bấc.",
        "mechanicsNoteEn": "Two curved bronze panels slide along a circular track to modulate beam width, direct illumination, and shield the flame from drafts."
      },
      {
        "partId": "p04-oil-dish-wick-prick",
        "nameVi": "Đĩa dầu tay cầm và kim cắm bấc",
        "nameEn": "Shallow Oil Pan with Prick Wick Holder",
        "nameZh": "带柄油盘与灯钎",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính đĩa 12.5 cm, sâu 2.4 cm",
        "explodeOffset": [
          0.95,
          -0.18,
          0.68
        ],
        "pbrMaterial": {
          "colorHex": "#b88c2e",
          "roughness": 0.28,
          "metalness": 0.9,
          "clearcoat": 0.22,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đĩa dầu gắn cán ngắn giúp xoay nhẹ toàn bộ cụm đĩa, chính giữa có kim đồng giữ bấc dầu mỡ động vật cháy đều.",
        "mechanicsNoteEn": "A short stub handle lets attendants turn the oil tray, while a central bronze prick secures the tallow wick at optimal combustion height."
      },
      {
        "partId": "p05-left-support-arm",
        "nameVi": "Cánh tay trái đỡ đáy đĩa đèn",
        "nameEn": "Left Arm Supporting Lamp Base",
        "nameZh": "托灯左臂",
        "geometryType": "TubeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Dài 18.0 cm, chốt khớp vào hông đĩa",
        "explodeOffset": [
          -0.62,
          0.12,
          0.58
        ],
        "pbrMaterial": {
          "colorHex": "#c59838",
          "roughness": 0.26,
          "metalness": 0.91,
          "clearcoat": 0.24,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tay trái đưa ngang nâng đỡ trực tiếp đáy đĩa dầu tạo thế tam giác vững chắc cùng vai phải và thân ngồi.",
        "mechanicsNoteEn": "The extended left forearm supports the oil pan from beneath, forming a rigid structural triangle with the right sleeve and seated torso."
      },
      {
        "partId": "p06-hollow-torso-chamber",
        "nameVi": "Thân áo khoang rỗng lắng nước lọc khói",
        "nameEn": "Hollow Torso Water-Trap Soot Reservoir",
        "nameZh": "空心躯干蓄水滤烟腔",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cao 29.5 cm, dung tích khoang khoảng 3.2 lít",
        "explodeOffset": [
          0.0,
          0.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#c29636",
          "roughness": 0.27,
          "metalness": 0.91,
          "clearcoat": 0.24,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khoang rỗng bên trong chứa lớp nước nông giúp giữ lại hạt muội than từ dầu đốt, giữ không khí cung thất sạch khói.",
        "mechanicsNoteEn": "A shallow water layer inside the hollow body traps airborne carbon soot drawn through the sleeve flue, keeping palace chambers smoke-free."
      },
      {
        "partId": "p07-kneeling-robe-base",
        "nameVi": "Phần quỳ gối và vạt áo đáy phẳng",
        "nameEn": "Kneeling Lower Robe Stable Base",
        "nameZh": "跪坐衣裾底座",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Rộng đáy 25.5 x 22.0 cm",
        "explodeOffset": [
          0.0,
          -0.78,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#ae832b",
          "roughness": 0.3,
          "metalness": 0.89,
          "clearcoat": 0.2,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tư thế quỳ ngồi theo lễ nghi Hán hạ thấp trọng tâm, giúp ngọn đèn không bị nghiêng đổ khi thao tác xoay chụp hay châm dầu.",
        "mechanicsNoteEn": "The traditional Han kneeling posture lowers the center of mass, keeping the lamp steady while adjusting shutters or refilling oil."
      },
      {
        "partId": "p08-changxin-inscriptions",
        "nameVi": "Chín vị trí khắc minh văn Trường Tín",
        "nameEn": "Nine Incised Changxin Palace Inscriptions",
        "nameZh": "九处长信宫铭文",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "65 chữ khắc phân bố trên đầu, thân, đĩa, chụp",
        "explodeOffset": [
          -0.72,
          -0.35,
          -0.52
        ],
        "pbrMaterial": {
          "colorHex": "#e0bd62",
          "roughness": 0.2,
          "metalness": 0.95,
          "clearcoat": 0.3,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Minh văn khắc rõ trọng lượng từng bộ phận và nơi lưu giữ Trường Tín Cung của Đậu Thái hậu, hỗ trợ lắp ráp đúng cặp linh kiện.",
        "mechanicsNoteEn": "Nine inscriptions record exact part weights and Changxin Palace ownership under Empress Dowager Dou, ensuring matched reassembly after cleaning."
      }
    ]
  },
  {
    "id": "spec3d-18-heirloom-jade-seal",
    "titleVi": "Ấn Ngọc Truyền Quốc",
    "titleEn": "Heirloom Seal of the Realm",
    "titleZh": "传国玉玺",
    "eraVi": "Nhà Tần - Nhà Hán (chế tác năm 221 TCN, truyền ngôi qua các đời Hán)",
    "eraEn": "Qin to Han Dynasty (Carved 221 BCE, Transmitted as Han Imperial Regalia)",
    "dimensionsReal": "Vuông 4 thốn Hán (khoảng 9.2 x 9.2 cm), cao 6.8 cm (phục dựng theo Hán Quan Nghi)",
    "learningHighlightVi": "Biểu trưng thiên mệnh tối cao tạc từ ngọc Hòa Thị Bích với núm ngũ long giao triền, góc mẻ dát vàng phục chế và mặt triện 8 chữ Điểu Trùng Triện.",
    "learningHighlightEn": "Supreme dynastic legitimacy seal carved from Heshibi nephrite with five intertwined dragons on the knob, a gold-repaired chipped corner, and eight Bird-Worm Seal characters.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "celadon",
      "latheProfilePts": [
        [
          0.92,
          0.0
        ],
        [
          0.92,
          0.1
        ],
        [
          0.92,
          0.22
        ],
        [
          0.92,
          0.34
        ],
        [
          0.92,
          0.46
        ],
        [
          0.9,
          0.56
        ],
        [
          0.84,
          0.64
        ],
        [
          0.76,
          0.7
        ],
        [
          0.68,
          0.76
        ],
        [
          0.64,
          0.84
        ],
        [
          0.62,
          0.94
        ],
        [
          0.6,
          1.04
        ],
        [
          0.58,
          1.14
        ],
        [
          0.54,
          1.24
        ],
        [
          0.48,
          1.32
        ],
        [
          0.42,
          1.38
        ],
        [
          0.34,
          1.42
        ],
        [
          0.26,
          1.46
        ],
        [
          0.16,
          1.48
        ],
        [
          0.0,
          1.5
        ]
      ],
      "gearSpec": null
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh ấn ngọc và núm rồng",
        "labelEn": "Full Seal and Dragon Knob",
        "pos": [
          3.4,
          2.6,
          3.6
        ],
        "target": [
          0.0,
          0.7,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh núm ngũ long giao triền",
        "labelEn": "Five Intertwined Dragons Knob",
        "pos": [
          2.0,
          2.2,
          2.2
        ],
        "target": [
          0.0,
          1.05,
          0.0
        ]
      },
      {
        "labelVi": "Góc nhìn ngược mặt triện 8 chữ",
        "labelEn": "Underside Eight-Character Seal Face",
        "pos": [
          0.2,
          -2.8,
          1.8
        ],
        "target": [
          0.0,
          0.1,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-five-dragon-knob",
        "nameVi": "Núm ấn ngũ long giao triền",
        "nameEn": "Five Intertwined Hornless Dragons Knob",
        "nameZh": "交盘五龙玉钮",
        "geometryType": "BronzeRelief",
        "surfaceTex": "jade",
        "dimensionsSpec": "Cao 3.8 cm, rộng 6.4 x 6.4 cm",
        "explodeOffset": [
          0.0,
          0.95,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#d8e2d5",
          "roughness": 0.18,
          "metalness": 0.04,
          "clearcoat": 0.68,
          "transparent": true,
          "opacity": 0.92
        },
        "mechanicsNoteVi": "Năm con ly long uốn lượn quấn lấy nhau tạo thành vòm cầm chắc chắn đồng thời chừa khe rỗng luồn dây tua lụa hoàng gia.",
        "mechanicsNoteEn": "Five coiled hornless dragons intertwine to form an ergonomic grip arch with an underpass tunnel for the imperial silk cord."
      },
      {
        "partId": "p02-beveled-terrace",
        "nameVi": "Bậc vai vát cạnh cổ ấn",
        "nameEn": "Beveled Square Shoulder Terrace",
        "nameZh": "斜肩印台",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "Rộng 8.4 x 8.4 cm, cao 0.8 cm",
        "explodeOffset": [
          0.0,
          0.48,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#cfd9cb",
          "roughness": 0.2,
          "metalness": 0.03,
          "clearcoat": 0.65,
          "transparent": true,
          "opacity": 0.94
        },
        "mechanicsNoteVi": "Gờ vát 45 độ giúp chuyển tiếp mượt từ khối đế vuông sang khối điêu khắc rồng tròn và phân tán lực ép khi đóng dấu.",
        "mechanicsNoteEn": "A 45-degree chamfer transitions cleanly from the square plinth to the sculpted dragons while spreading downward stamping pressure."
      },
      {
        "partId": "p03-nephrite-seal-block",
        "nameVi": "Thân đế ngọc vuông Hòa Thị",
        "nameEn": "Square Heshibi Nephrite Seal Plinth",
        "nameZh": "方形和氏璧印体",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "9.2 x 9.2 cm, dày thân 2.2 cm",
        "explodeOffset": [
          0.0,
          0.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#c5d2c1",
          "roughness": 0.19,
          "metalness": 0.03,
          "clearcoat": 0.66,
          "transparent": true,
          "opacity": 0.93
        },
        "mechanicsNoteVi": "Khối ngọc mềm nephrite độ dai sợi cao chịu được lực dập lặp lại hàng trăm năm mà không nứt vỡ toàn khối.",
        "mechanicsNoteEn": "Interlocking tremolite-actinolite nephrite fibers give the square block high fracture toughness across centuries of imperial sealing."
      },
      {
        "partId": "p04-gold-repaired-corner",
        "nameVi": "Góc mẻ bọc vàng phục chế",
        "nameEn": "Gold-Inlaid Repaired Chipped Corner",
        "nameZh": "镶金补缺印角",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Góc vát 1.6 x 1.6 cm bọc vàng ròng",
        "explodeOffset": [
          0.85,
          0.05,
          0.85
        ],
        "pbrMaterial": {
          "colorHex": "#deb33c",
          "roughness": 0.22,
          "metalness": 0.95,
          "clearcoat": 0.28,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Theo Hậu Hán Thư, khi Vương Mãng ép đoạt ấn, Thái hậu ném ấn xuống nền làm mẻ một góc rồi được thợ kim hoàn dát vàng bịt kín.",
        "mechanicsNoteEn": "Per the Book of Later Han, a corner chipped when the Empress Dowager hurled the seal during Wang Mang's usurpation was restored with inlaid gold."
      },
      {
        "partId": "p05-seal-face-inscription",
        "nameVi": "Mặt triện 8 chữ Điểu Trùng Triện",
        "nameEn": "Recessed Eight-Character Bird-Worm Seal Face",
        "nameZh": "受命于天既寿永昌篆面",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "8 chữ Hán khắc sâu 0.25 cm, 2 cột dọc",
        "explodeOffset": [
          0.0,
          -0.52,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#9d382b",
          "roughness": 0.35,
          "metalness": 0.02,
          "clearcoat": 0.3,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tám chữ Thụ Mệnh Vu Thiên Ký Thọ Vĩnh Xương do Lý Tư viết theo lối Điểu Trùng Triện, in nổi rõ nét trên niêm phong đất sét và lụa chiếu thư.",
        "mechanicsNoteEn": "Eight characters drafted by Li Si in Bird-Worm Seal Script read Mandated by Heaven, May the Emperor Live Long and Prosper, leaving crisp impressions on clay and silk."
      },
      {
        "partId": "p06-cord-tunnel-channel",
        "nameVi": "Kênh luồn dây tua ấn thụ",
        "nameEn": "Drilled Imperial Silk Cord Channel",
        "nameZh": "穿绶孔道",
        "geometryType": "TubeGeometry",
        "surfaceTex": "jade",
        "dimensionsSpec": "Đường kính lỗ 0.9 cm xuyên tâm núm rồng",
        "explodeOffset": [
          0.0,
          0.68,
          0.72
        ],
        "pbrMaterial": {
          "colorHex": "#b8c6b4",
          "roughness": 0.24,
          "metalness": 0.02,
          "clearcoat": 0.55,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lỗ khoan mài nhẵn mép xuyên dưới bụng năm con rồng giúp dây tua lụa ngũ sắc không bị sờn đứt khi mang theo xa giá.",
        "mechanicsNoteEn": "A polished transverse bore beneath the dragons protects the five-color imperial silk ribbon from abrasion during court transport."
      },
      {
        "partId": "p07-silk-tassel-cord",
        "nameVi": "Dây tua lụa Ấn Thụ hoàng gia",
        "nameEn": "Imperial Woven Silk Seal Ribbon",
        "nameZh": "皇室丝织印绶",
        "geometryType": "TubeGeometry",
        "surfaceTex": "palaceDoor",
        "dimensionsSpec": "Dài 32.0 cm, rộng dải 1.4 cm",
        "explodeOffset": [
          -0.88,
          0.58,
          0.42
        ],
        "pbrMaterial": {
          "colorHex": "#a82622",
          "roughness": 0.76,
          "metalness": 0.02,
          "clearcoat": 0.05,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Dây thụ sắc đỏ son dệt gấm giúp hoàng đế và quan giữ ấn cầm giữ an toàn và phân biệt cấp bậc ấn tín triều Hán.",
        "mechanicsNoteEn": "The crimson woven silk cord identifies supreme imperial rank and provides a secure tether when lifting the seal from its case."
      },
      {
        "partId": "p08-lacquer-seal-tray",
        "nameVi": "Khay gỗ sơn mài đựng ấn",
        "nameEn": "Lacquered Wood Protective Seal Box Base",
        "nameZh": "髹漆木质印匣座",
        "geometryType": "ExtrudeGeometry",
        "surfaceTex": "wood",
        "dimensionsSpec": "12.8 x 12.8 cm, cao 3.2 cm",
        "explodeOffset": [
          0.0,
          -1.02,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#3b1d17",
          "roughness": 0.32,
          "metalness": 0.06,
          "clearcoat": 0.52,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hộp gỗ phủ sơn ta nhiều lớp lót lụa êm giúp cách ẩm và bảo vệ các cạnh ngọc sắc khỏi va đập cơ học.",
        "mechanicsNoteEn": "Multi-coat natural lacquer over silk-lined hardwood cushions the jade edges and shields the regalia from humidity swings."
      }
    ]
  },
  {
    "id": "spec3d-19-liu-sheng-jade-shroud",
    "titleVi": "Áo Ngọc Chỉ Vàng Lưu Thắng",
    "titleEn": "Gold-Wired Jade Burial Suit of Prince Liu Sheng",
    "titleZh": "刘胜金缕玉衣",
    "eraVi": "Tây Hán (năm 113 TCN, lăng Mãn Thành số 1, Hà Bắc)",
    "eraEn": "Western Han Dynasty (113 BCE, Mancheng Tomb No. 1, Hebei)",
    "dimensionsReal": "Dài 188.0 cm, ghép từ 2.498 miếng ngọc và khoảng 1.100 gram chỉ vàng ròng",
    "learningHighlightVi": "Bộ giáp ngọc toàn thân gồm 12 phần giải phẫu tách lớp lắp từ 2.498 phiến ngọc khoan lỗ góc và khâu bằng sợi vàng mảnh 0.35 - 0.5 mm.",
    "learningHighlightEn": "Full-body anatomical jade armor in 12 modular sections assembled from 2,498 corner-drilled nephrite plaques laced with 0.35 to 0.5 mm fine gold wire.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "celadon",
      "latheProfilePts": [
        [
          0.22,
          0.0
        ],
        [
          0.28,
          0.14
        ],
        [
          0.3,
          0.3
        ],
        [
          0.34,
          0.48
        ],
        [
          0.4,
          0.68
        ],
        [
          0.46,
          0.88
        ],
        [
          0.52,
          1.08
        ],
        [
          0.54,
          1.28
        ],
        [
          0.52,
          1.48
        ],
        [
          0.56,
          1.68
        ],
        [
          0.62,
          1.88
        ],
        [
          0.68,
          2.08
        ],
        [
          0.72,
          2.26
        ],
        [
          0.66,
          2.42
        ],
        [
          0.44,
          2.54
        ],
        [
          0.32,
          2.66
        ],
        [
          0.36,
          2.8
        ],
        [
          0.34,
          2.94
        ],
        [
          0.24,
          3.06
        ],
        [
          0.0,
          3.12
        ]
      ],
      "gearSpec": null
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn thân 12 phần giải phẫu",
        "labelEn": "Full 12-Section Anatomical Suit",
        "pos": [
          3.8,
          3.6,
          4.6
        ],
        "target": [
          0.0,
          1.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh mũ trùm mặt và chỉ vàng",
        "labelEn": "Face Mask and Gold Wire Lacing",
        "pos": [
          1.8,
          2.9,
          2.2
        ],
        "target": [
          0.0,
          2.7,
          0.0
        ]
      },
      {
        "labelVi": "Giáp ngực và ống tay tách lớp",
        "labelEn": "Exploded Cuirass and Sleeves",
        "pos": [
          3.2,
          2.2,
          3.0
        ],
        "target": [
          0.0,
          1.8,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-head-hood-mask",
        "nameVi": "Mũ trùm đầu và mặt nạ ngọc",
        "nameEn": "Anatomical Jade Head Hood and Face Mask",
        "nameZh": "头部玉罩与面具",
        "geometryType": "JadePlaqueAssembly",
        "surfaceTex": "jade",
        "dimensionsSpec": "Gồm 2 phần (mũ + mặt), ghép hơn 320 miếng ngọc nhỏ",
        "explodeOffset": [
          0.0,
          1.18,
          0.25
        ],
        "pbrMaterial": {
          "colorHex": "#b4c7b0",
          "roughness": 0.24,
          "metalness": 0.06,
          "clearcoat": 0.55,
          "transparent": true,
          "opacity": 0.94
        },
        "mechanicsNoteVi": "Các miếng ngọc hình thang và tam giác mài cong nhẹ ôm theo hốc mắt, sống mũi và cằm để định hình khuôn mặt chủ nhân.",
        "mechanicsNoteEn": "Trapezoidal and triangular jade plaques are beveled along eye sockets, nasal bridge, and chin to contour the prince's facial structure."
      },
      {
        "partId": "p02-front-torso-jacket",
        "nameVi": "Thân áo trước giáp ngọc",
        "nameEn": "Front Torso Jade Cuirass Panel",
        "nameZh": "前胸玉衣片",
        "geometryType": "JadePlaqueAssembly",
        "surfaceTex": "jade",
        "dimensionsSpec": "Ghép lưới chữ nhật, mỗi miếng trung bình 3.5 x 2.5 cm",
        "explodeOffset": [
          0.0,
          0.42,
          0.78
        ],
        "pbrMaterial": {
          "colorHex": "#9fb69b",
          "roughness": 0.25,
          "metalness": 0.05,
          "clearcoat": 0.54,
          "transparent": true,
          "opacity": 0.94
        },
        "mechanicsNoteVi": "Phần ngực tạo thành mảng giáp hơi phồng theo lồng ngực, viền mép bọc dải lụa và khung đồng mảnh chống xô lệch.",
        "mechanicsNoteEn": "The chest panel curves gently over the ribcage with silk-backed edges and thin bronze border strips preventing lateral shift."
      },
      {
        "partId": "p03-back-torso-panel",
        "nameVi": "Thân áo sau giáp lưng",
        "nameEn": "Back Torso Jade Armor Panel",
        "nameZh": "后背玉衣片",
        "geometryType": "JadePlaqueAssembly",
        "surfaceTex": "jade",
        "dimensionsSpec": "Mảng phẳng gia cường, dài 68.0 cm",
        "explodeOffset": [
          0.0,
          0.35,
          -0.78
        ],
        "pbrMaterial": {
          "colorHex": "#8fa88c",
          "roughness": 0.26,
          "metalness": 0.05,
          "clearcoat": 0.52,
          "transparent": true,
          "opacity": 0.95
        },
        "mechanicsNoteVi": "Mặt lưng dùng các phiến ngọc dày hơn (0.3 - 0.35 cm) để chịu trọng lượng toàn bộ bộ áo khi đặt nằm ngửa trong quan tài sơn mài.",
        "mechanicsNoteEn": "Slightly thicker 3 to 3.5 mm back plaques bear the suit's resting load inside the nested lacquer coffin."
      },
      {
        "partId": "p04-twin-arm-sleeves",
        "nameVi": "Đôi ống tay ngọc hình trụ",
        "nameEn": "Left and Right Cylindrical Jade Sleeves",
        "nameZh": "左右玉袖筒",
        "geometryType": "JadePlaqueAssembly",
        "surfaceTex": "jade",
        "dimensionsSpec": "2 phần ống tay dài 54.0 cm",
        "explodeOffset": [
          1.05,
          0.38,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#a8bda4",
          "roughness": 0.24,
          "metalness": 0.05,
          "clearcoat": 0.55,
          "transparent": true,
          "opacity": 0.94
        },
        "mechanicsNoteVi": "Mỗi ống tay lắp khép kín hình trụ nhẹ thu nhỏ dần về cổ tay, nối khớp linh hoạt với vai áo bằng vòng dây vàng xoắn.",
        "mechanicsNoteEn": "Each cylindrical sleeve tapers toward the wrist and hinges onto the shoulder edges via twisted gold-wire loops."
      },
      {
        "partId": "p05-twin-jade-gloves",
        "nameVi": "Đôi bao tay ngọc nắm giữ ngọc hoàng",
        "nameEn": "Left and Right Jade Hand Gloves",
        "nameZh": "左右玉手套",
        "geometryType": "JadePlaqueAssembly",
        "surfaceTex": "jade",
        "dimensionsSpec": "2 phần bao tay dài 19.5 cm, uốn cong ôm bàn tay",
        "explodeOffset": [
          -1.02,
          -0.05,
          0.35
        ],
        "pbrMaterial": {
          "colorHex": "#b8cbb4",
          "roughness": 0.23,
          "metalness": 0.05,
          "clearcoat": 0.56,
          "transparent": true,
          "opacity": 0.94
        },
        "mechanicsNoteVi": "Bao tay thiết kế dạng nắm tay hở lòng nhẹ ôm lấy hai miếng ngọc cầm tay hình bán nguyệt theo lễ tang Hán.",
        "mechanicsNoteEn": "Mitten-like jade gloves curve around semi-circular hand-held jade arcs in keeping with Han funerary ritual."
      },
      {
        "partId": "p06-twin-trouser-legs",
        "nameVi": "Đôi ống quần ngọc tách rời",
        "nameEn": "Left and Right Jade Trouser Legs",
        "nameZh": "左右玉裤筒",
        "geometryType": "JadePlaqueAssembly",
        "surfaceTex": "jade",
        "dimensionsSpec": "2 phần ống chân dài 76.0 cm",
        "explodeOffset": [
          0.42,
          -0.58,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#98b094",
          "roughness": 0.26,
          "metalness": 0.05,
          "clearcoat": 0.52,
          "transparent": true,
          "opacity": 0.94
        },
        "mechanicsNoteVi": "Hai ống quần hình nón cụt nối với vạt dưới thân áo, sử dụng các phiến ngọc lớn nhất toàn bộ trang phục để tiết kiệm mối khâu.",
        "mechanicsNoteEn": "Tapered trouser tubes link to the lower jacket hem and employ the largest plaques in the suit to reduce seam count."
      },
      {
        "partId": "p07-twin-jade-boots",
        "nameVi": "Đôi hài ngọc ghép khối",
        "nameEn": "Left and Right Molded Jade Boots",
        "nameZh": "左右玉鞋",
        "geometryType": "JadePlaqueAssembly",
        "surfaceTex": "jade",
        "dimensionsSpec": "2 phần hài dài 26.5 cm, đế phẳng khâu kín",
        "explodeOffset": [
          0.0,
          -1.15,
          0.35
        ],
        "pbrMaterial": {
          "colorHex": "#8ba387",
          "roughness": 0.27,
          "metalness": 0.05,
          "clearcoat": 0.5,
          "transparent": true,
          "opacity": 0.95
        },
        "mechanicsNoteVi": "Đế hài ghép từ các miếng ngọc dày liền mạch ôm lấy bàn chân, hoàn tất đủ 12 phần giải phẫu khép kín cơ thể.",
        "mechanicsNoteEn": "Flat-soled jade boots enclose both feet, completing all 12 anatomical compartments of the burial shroud."
      },
      {
        "partId": "p08-gold-wire-lattice",
        "nameVi": "Mạng chỉ vàng 1.1 kg và gối đồng mạ vàng",
        "nameEn": "1.1 kg Fine Gold Wire Lattice and Gilt Headrest",
        "nameZh": "1.1公斤金缕编织网与鎏金铜枕",
        "geometryType": "TubeGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Chỉ vàng đường kính 0.35 - 0.5 mm xuyên 4 góc mỗi miếng",
        "explodeOffset": [
          0.0,
          0.0,
          1.12
        ],
        "pbrMaterial": {
          "colorHex": "#e2b843",
          "roughness": 0.2,
          "metalness": 0.96,
          "clearcoat": 0.3,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hơn 1.100 gram vàng nguyên chất được kéo sợi siêu mảnh và xoắn 12 sợi thành dây luồn qua gần 10.000 lỗ khoan góc; chỉ hoàng đế và chư hầu vương đặc ân mới được dùng chỉ vàng.",
        "mechanicsNoteEn": "Over 1,100 grams of pure gold were drawn and twisted into fine wire threaded through nearly 10,000 corner holes, a privilege reserved for emperors and favored kings."
      }
    ]
  },
  {
    "id": "spec3d-20-han-magic-mirror",
    "titleVi": "Gương Thấu Quang Thời Hán",
    "titleEn": "Western Han Light-Transmitting Magic Bronze Mirror",
    "titleZh": "西汉透光镜",
    "eraVi": "Tây Hán (thế kỷ 2 - 1 TCN)",
    "eraEn": "Western Han Dynasty (2nd - 1st century BCE)",
    "dimensionsReal": "Đường kính 7.4 cm (mẫu chuẩn Bảo tàng Thượng Hải; dòng phổ biến 7.4 - 18.5 cm), vành dày 0.5 cm, lòng mỏng 0.12 cm",
    "learningHighlightVi": "Hiện tượng quang học thấu quang: chênh lệch độ dày đúc mặt sau tạo ứng suất co ngót vi mô (0.002 - 0.005 mm) làm biến dạng độ cong mặt gương trước, hội tụ ánh sáng chiếu ngược hoa văn mặt sau lên tường.",
    "learningHighlightEn": "Differential cooling shrinkage from the reverse relief produces 2 to 5 micron curvature variations across the polished obverse mirror face, projecting the hidden back pattern in reflected sunlight.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.0,
          0.0
        ],
        [
          0.12,
          0.002
        ],
        [
          0.24,
          0.005
        ],
        [
          0.36,
          0.01
        ],
        [
          0.48,
          0.016
        ],
        [
          0.6,
          0.022
        ],
        [
          0.72,
          0.03
        ],
        [
          0.84,
          0.038
        ],
        [
          0.94,
          0.048
        ],
        [
          1.02,
          0.06
        ],
        [
          1.08,
          0.085
        ],
        [
          1.1,
          0.14
        ],
        [
          1.08,
          0.21
        ],
        [
          1.0,
          0.235
        ],
        [
          0.88,
          0.195
        ],
        [
          0.72,
          0.155
        ],
        [
          0.52,
          0.135
        ],
        [
          0.32,
          0.145
        ],
        [
          0.18,
          0.215
        ],
        [
          0.0,
          0.285
        ]
      ],
      "gearSpec": null
    },
    "cameraPresets": [
      {
        "labelVi": "Góc nghiêng mặt phản chiếu và mặt sau",
        "labelEn": "Obverse and Reverse Angled View",
        "pos": [
          3.2,
          2.2,
          3.4
        ],
        "target": [
          0.0,
          0.4,
          0.0
        ]
      },
      {
        "labelVi": "Mặt sau hoa văn và minh văn 8 chữ",
        "labelEn": "Reverse Relief and Inscription",
        "pos": [
          0.0,
          3.2,
          1.4
        ],
        "target": [
          0.0,
          0.2,
          0.0
        ]
      },
      {
        "labelVi": "Mặt cắt vi cong quang học",
        "labelEn": "Optical Curvature Cross-Section",
        "pos": [
          3.4,
          0.5,
          0.8
        ],
        "target": [
          0.0,
          0.15,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-amalgam-reflective-face",
        "nameVi": "Mặt gương trước tráng thiếc thủy ngân",
        "nameEn": "Polished Tin-Mercury Amalgam Mirror Face",
        "nameZh": "正面水银镀锡镜面",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính 7.4 cm, độ cong lồi nhẹ bán kính ~1.2 m",
        "explodeOffset": [
          0.0,
          -0.82,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#d8dedc",
          "roughness": 0.06,
          "metalness": 0.98,
          "clearcoat": 0.45,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hợp kim đồng giàu thiếc (khoảng 70% Cu, 24% Sn, 6% Pb) mài bóng bằng hỗn hợp thiếc thủy ngân tạo hệ số phản xạ gần như gương bạc hiện đại.",
        "mechanicsNoteEn": "High-tin bronze (roughly 70 percent Cu, 24 percent Sn, 6 percent Pb) burnished with tin-mercury amalgam achieves crisp near-modern specular reflectance."
      },
      {
        "partId": "p02-micro-curvature-field",
        "nameVi": "Lớp biến dạng độ cong vi mô 2 - 5 micron",
        "nameEn": "2-to-5 Micron Optical Curvature Stress Map",
        "nameZh": "微米级曲率应力层",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Biên độ sai lệch độ cong 0.002 - 0.005 mm",
        "explodeOffset": [
          0.0,
          -0.45,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#98b2b8",
          "roughness": 0.16,
          "metalness": 0.85,
          "clearcoat": 0.35,
          "transparent": true,
          "opacity": 0.72
        },
        "mechanicsNoteVi": "Tại vùng tương ứng nét chữ dày mặt sau, kim loại nguội chậm hơn và ít bị uốn cong hơn khi cạo mài, tạo vùng phẳng hơn hội tụ tia phản xạ sáng hơn.",
        "mechanicsNoteEn": "Zones opposite thicker reverse relief cool more slowly and flex less during scraping, creating slightly flatter facets that focus brighter reflected light."
      },
      {
        "partId": "p03-thin-bronze-web",
        "nameVi": "Đĩa lõi đồng mỏng 1.2 mm",
        "nameEn": "Ultra-Thin High-Tin Bronze Core Web",
        "nameZh": "1.2毫米超薄镜体",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Độ dày trung tâm 0.12 cm, độ cứng cao nhưng giòn",
        "explodeOffset": [
          0.0,
          0.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7a877d",
          "roughness": 0.3,
          "metalness": 0.88,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Độ mỏng cực hạn ở lòng đĩa là điều kiện tiên quyết để ứng suất dư từ mặt sau truyền xuyên sang mặt trước mà không bị triệt tiêu.",
        "mechanicsNoteEn": "Extreme 1.2 mm central thinness is essential so residual casting and polishing stresses transmit through to the front reflecting surface."
      },
      {
        "partId": "p04-thick-outer-rim",
        "nameVi": "Vành ngoài dày gia cường chống vênh",
        "nameEn": "Thick Beveled Outer Reinforcing Rim",
        "nameZh": "加厚斜缘镜边",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Dày 0.5 cm, rộng vành 0.9 cm",
        "explodeOffset": [
          0.0,
          0.28,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5e6c63",
          "roughness": 0.34,
          "metalness": 0.86,
          "clearcoat": 0.16,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Vành dày hơn gấp bốn lần lòng gương đóng vai trò khung neo cứng tạo hiệu ứng trống căng khi thợ cạo và mài bóng mặt trước.",
        "mechanicsNoteEn": "Four times thicker than the web, the outer rim acts as a rigid clamping ring that amplifies differential elastic deflection during grinding."
      },
      {
        "partId": "p05-reverse-inscription-ring",
        "nameVi": "Vành minh văn Kiến Nhật Chi Quang",
        "nameEn": "Reverse Cast Inscription Band",
        "nameZh": "见日之光天下大明铭文带",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "8 chữ triện Hán đúc nổi cao 0.11 cm",
        "explodeOffset": [
          0.0,
          0.62,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6d7b70",
          "roughness": 0.32,
          "metalness": 0.87,
          "clearcoat": 0.18,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Tám chữ Kiến Nhật Chi Quang Thiên Hạ Đại Minh đúc nổi sắc nét vừa mang ý nghĩa cát tường vừa chính là mẫu hình hiện ra trên tường khi chiếu nắng.",
        "mechanicsNoteEn": "Eight raised characters reading Seeing the Light of the Sun, All Under Heaven Is Bright serve both as auspicious motto and the projected optical pattern."
      },
      {
        "partId": "p06-coiled-dragon-ring",
        "nameVi": "Vành hoa văn vân lôi và liên hồ",
        "nameEn": "Connected-Arc and Cloud-Scroll Relief Ring",
        "nameZh": "连弧云雷纹饰带",
        "geometryType": "BronzeRelief",
        "surfaceTex": "bronze",
        "dimensionsSpec": "8 cung liên hồ đối xứng quanh tâm",
        "explodeOffset": [
          0.0,
          0.88,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#637167",
          "roughness": 0.34,
          "metalness": 0.85,
          "clearcoat": 0.16,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Chuỗi tám cung bán nguyệt nối tiếp tạo độ chênh dày đều đặn quanh vòng trong, giúp ảnh phản chiếu trên tường hiện rõ khung viền hoa văn.",
        "mechanicsNoteEn": "Eight linked arcs generate periodic thickness modulation around the inner zone, projecting a distinct scalloped halo onto a shaded wall."
      },
      {
        "partId": "p07-central-cord-boss",
        "nameVi": "Núm bán cầu xỏ dây và đài bốn lá",
        "nameEn": "Hemispherical Central Boss and Quatrefoil Seat",
        "nameZh": "半球形穿绳钮与柿蒂座",
        "geometryType": "LatheGeometry",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính núm 1.4 cm, lỗ xỏ dây 0.35 cm",
        "explodeOffset": [
          0.0,
          1.18,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#55645b",
          "roughness": 0.35,
          "metalness": 0.84,
          "clearcoat": 0.16,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Núm tròn giữa mặt sau dùng luồn dây lụa cầm tay, tránh chạm ngón tay làm mờ lớp tráng bóng ở mặt phản chiếu.",
        "mechanicsNoteEn": "The central hemispherical knob anchors a silk hand cord so users hold the mirror without smudging the polished obverse surface."
      },
      {
        "partId": "p08-optical-projection-cone",
        "nameVi": "Chùm tia phản xạ chiếu ảnh thấu quang",
        "nameEn": "Reflected Caustic Projection Beam",
        "nameZh": "光学反射投影锥",
        "geometryType": "LatheGeometry",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Góc mở tia 18 độ, tạo ảnh sáng rõ ở cự ly 1 - 2 m",
        "explodeOffset": [
          0.0,
          -1.28,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#f4e6a4",
          "roughness": 0.12,
          "metalness": 0.05,
          "clearcoat": 0.15,
          "transparent": true,
          "opacity": 0.32
        },
        "mechanicsNoteVi": "Khi nguồn sáng song song chiếu vuông góc vào mặt gương, độ cong vi mô điều biến cường độ chùm phản xạ tạo ảnh sáng trùng khớp hoa văn mặt lưng.",
        "mechanicsNoteEn": "Under collimated sunlight, microscopic surface undulations modulate reflected ray density to project a luminous image matching the reverse relief."
      }
    ]
  },
  {
    "id": "spec3d-21-wooden-ox-flowing-horse",
    "titleVi": "Xe Cút Kít Mộc Ngưu Lưu Mã",
    "titleEn": "Wooden Ox and Flowing Horse Mountain Wheelbarrow",
    "titleZh": "木牛流马",
    "eraVi": "Tam Quốc - Thục Hán (231-234 SCN, Gia Cát Lượng Bắc Phạt)",
    "eraEn": "Three Kingdoms - Shu Han (231-234 CE, Zhuge Liang Northern Expeditions)",
    "dimensionsReal": "Dài 1,85 m x Rộng 0,72 m x Cao 1,05 m; tải trọng 1 thạch (khoảng 200 kg lương thảo)",
    "learningHighlightVi": "Đặt bánh xe đơn ngay dưới trọng tâm thùng hàng kết hợp trục cam bánh cóc khóa dốc giúp một binh sĩ đẩy 200 kg lương thảo qua đường núi Tần Lĩnh hẹp.",
    "learningHighlightEn": "Positioning the single wheel directly beneath the cargo center of gravity with a slope-locking ratchet camshaft allowed one soldier to haul 200 kg of grain across narrow Qinling mountain trails.",
    "archSpec": {
      "roofStyle": "gear",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.06,
          0.0
        ],
        [
          0.14,
          0.0
        ],
        [
          0.16,
          0.04
        ],
        [
          0.16,
          0.12
        ],
        [
          0.14,
          0.16
        ],
        [
          0.22,
          0.18
        ],
        [
          0.34,
          0.19
        ],
        [
          0.4,
          0.2
        ],
        [
          0.44,
          0.22
        ],
        [
          0.46,
          0.26
        ],
        [
          0.46,
          0.34
        ],
        [
          0.44,
          0.38
        ],
        [
          0.4,
          0.4
        ],
        [
          0.34,
          0.41
        ],
        [
          0.22,
          0.42
        ],
        [
          0.14,
          0.44
        ],
        [
          0.16,
          0.48
        ],
        [
          0.06,
          0.52
        ]
      ],
      "gearSpec": {
        "teeth": 16,
        "radius": 0.42,
        "thickness": 0.1
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh 3/4 trục chịu tải",
        "labelEn": "Three-Quarter Load Axis Overview",
        "pos": [
          3.2,
          2.2,
          3.6
        ],
        "target": [
          0.0,
          0.6,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh trục cam khóa dốc",
        "labelEn": "Slope-Locking Ratchet Cam Close-Up",
        "pos": [
          1.4,
          0.9,
          1.8
        ],
        "target": [
          0.0,
          0.45,
          0.0
        ]
      },
      {
        "labelVi": "Mặt cắt dọc phân bố trọng tâm",
        "labelEn": "Longitudinal Center-of-Gravity Profile",
        "pos": [
          0.0,
          1.3,
          4.2
        ],
        "target": [
          0.0,
          0.55,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-central-load-wheel",
        "nameVi": "Bánh đơn trọng tâm gỗ cứng",
        "nameEn": "Hardwood Central Load-Bearing Wheel",
        "nameZh": "中心承重独轮",
        "geometryType": "LatheWheelMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Đường kính 0,88 m; bề rộng vành gỗ 0,09 m; 12 nan gỗ du",
        "explodeOffset": [
          0.0,
          -0.55,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7A5230",
          "roughness": 0.72,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bánh đơn đặt trùng phương đứng của khối tâm hàng hóa giúp trục bánh gánh trên 85% tải trọng, giảm lực nâng tay cầm xuống mức tối thiểu.",
        "mechanicsNoteEn": "Aligning the single wheel directly beneath the cargo center of mass transfers over 85 percent of total load to the axle, minimizing vertical lift at the handles."
      },
      {
        "partId": "p02-bronze-rim-band",
        "nameVi": "Đai vành đồng sắt chống mài mòn",
        "nameEn": "Wear-Resistant Bronze-Iron Rim Band",
        "nameZh": "防磨包铜铁轮箍",
        "geometryType": "LatheRingMesh",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính ngoài 0,90 m; độ dày đai 0,012 m; tán đinh chìm",
        "explodeOffset": [
          0.0,
          -0.95,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6E5D46",
          "roughness": 0.42,
          "metalness": 0.82,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đai kim loại ép nóng ôm chặt vành gỗ chống nứt vỡ khi lăn qua đá cuội và bậc sàn gỗ sàn đạo trên vách núi.",
        "mechanicsNoteEn": "A shrink-fitted metal tire binds the wooden felloe tightly, preventing splitting across rocky mountain paths and timber plank roads."
      },
      {
        "partId": "p03-ratchet-slope-cam",
        "nameVi": "Trục cam bánh cóc khóa dốc một chiều",
        "nameEn": "One-Way Slope-Locking Ratchet Camshaft",
        "nameZh": "止退棘轮凸轮轴",
        "geometryType": "CamShaft",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính đĩa cóc 0,24 m; 16 răng nghiêng 32 độ; trục vuông 0,055 m",
        "explodeOffset": [
          0.0,
          -0.25,
          0.75
        ],
        "pbrMaterial": {
          "colorHex": "#8C6F3E",
          "roughness": 0.36,
          "metalness": 0.85,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đĩa bánh cóc quay đồng trục cho phép bánh tiến lên dốc tự do nhưng khóa cứng ngay khi xe có xu hướng trôi ngược về sau.",
        "mechanicsNoteEn": "The coaxial ratchet cam permits forward rotation uphill while engaging instantly to prevent backward rollback on steep gradients."
      },
      {
        "partId": "p04-tongue-brake-pawl",
        "nameVi": "Lẫy chốt hãm thiệt ngắt truyền động",
        "nameEn": "Tongue Brake Pawl and Disengagement Latch",
        "nameZh": "舌形止动棘爪",
        "geometryType": "LeverPawlMesh",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Chiều dài cần lẫy 0,28 m; chốt xoay đường kính 0,018 m",
        "explodeOffset": [
          0.35,
          0.15,
          0.85
        ],
        "pbrMaterial": {
          "colorHex": "#7B6138",
          "roughness": 0.38,
          "metalness": 0.84,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cơ cấu lưỡi gài mô tả trong Tam Quốc Chí cho phép người vận chuyển xoay khóa bánh khi dừng nghỉ hoặc tháo chốt nhanh để vô hiệu hóa xe trước địch.",
        "mechanicsNoteEn": "This tongue-shaped pawl latch lets the operator lock the wheel during rest stops or remove the pin rapidly to immobilize the cart."
      },
      {
        "partId": "p05-mortise-chassis-frame",
        "nameVi": "Khung gầm mộng gỗ cứng chịu uốn",
        "nameEn": "Mortise-and-Tenon Hardwood Load Chassis",
        "nameZh": "榫卯承重车架",
        "geometryType": "TimberTruss",
        "surfaceTex": "wood",
        "dimensionsSpec": "Dài 1,42 m x Rộng 0,58 m; tiết diện dầm dọc 0,07 x 0,09 m",
        "explodeOffset": [
          0.0,
          0.25,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6B4527",
          "roughness": 0.76,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khung dầm đôi liên kết mộng xuyên không dùng đinh sắt giúp kết cấu đàn hồi tốt khi chịu tải trọng xung kích trên đường núi gồ ghề.",
        "mechanicsNoteEn": "Twin longitudinal beams joined by through-mortises absorb shock loads elastically on uneven mountain trails without relying on iron nails."
      },
      {
        "partId": "p06-balanced-grain-panniers",
        "nameVi": "Thùng lương đôi hạ thấp trọng tâm",
        "nameEn": "Low-Center-of-Gravity Dual Grain Panniers",
        "nameZh": "低重心双侧粮箱",
        "geometryType": "BoxAssemblyMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Mỗi thùng 0,92 x 0,24 x 0,48 m; nắp vát chống nước mưa",
        "explodeOffset": [
          0.0,
          0.85,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8A5E36",
          "roughness": 0.74,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai khoang chứa lương treo đối xứng hai bên bánh đơn đưa trọng tâm xuống gần trục bánh, hạn chế lật ngang khi nghiêng xe.",
        "mechanicsNoteEn": "Symmetrical saddle panniers flanking the central wheel lower the vertical center of gravity near the axle, reducing lateral tipping torque."
      },
      {
        "partId": "p07-curved-push-handles",
        "nameVi": "Càng đẩy cong trợ lực vai",
        "nameEn": "Curved Ergonomic Push Shafts",
        "nameZh": "曲柄推扶车辕",
        "geometryType": "CurvedBeamMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Chiều dài vươn sau 0,68 m; khoảng cách hai tay nắm 0,56 m",
        "explodeOffset": [
          -0.85,
          0.35,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#754C2B",
          "roughness": 0.7,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cánh tay đòn dài tạo lợi thế cơ học khi giữ thăng bằng ngang và móc dây đai qua vai để phân bổ lực đẩy đều sang thân người.",
        "mechanicsNoteEn": "Extended rear shafts provide leverage for roll stabilization and accept a shoulder harness strap to transfer pushing force efficiently."
      },
      {
        "partId": "p08-foldable-stand-legs",
        "nameVi": "Chân chống gập cố định trên dốc",
        "nameEn": "Folding Slope-Parking Support Legs",
        "nameZh": "坡道驻车支腿",
        "geometryType": "TimberStrutMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Bốn chân chống cao 0,44 m; đế chốt gỗ chống lún bùn",
        "explodeOffset": [
          0.75,
          -0.45,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#624024",
          "roughness": 0.78,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bốn chân chống gỗ dưới khung gầm nâng đáy thùng khỏi mặt đất ẩm và tạo điểm tựa vững khi đoàn vận lương dừng nghỉ giữa đèo.",
        "mechanicsNoteEn": "Four underside wooden legs keep the grain boxes clear of wet ground and anchor the cart steadily when convoys halt on mountain passes."
      }
    ]
  },
  {
    "id": "spec3d-22-zigong-salt-derrick",
    "titleVi": "Tháp Khoan Sâu Giếng Muối Tự Cống",
    "titleEn": "Zigong Deep-Borehole Salt Well Derrick",
    "titleZh": "自贡燊海井天车钻井架",
    "eraVi": "Thanh Đạo Quang (1835 SCN, Giếng Thần Hải, Tự Cống, Tứ Xuyên)",
    "eraEn": "Qing Dynasty Daoguang Reign (1835 CE, Shenhai Well, Zigong, Sichuan)",
    "dimensionsReal": "Tháp tre cao 18,4 m (cụm tháp lớn Tự Cống đạt tới 113 m); giếng sâu 1.001,42 m, đường kính lỗ khoan 0,12 m",
    "learningHighlightVi": "Kỹ thuật khoan đập cáp tre đàn hồi kết hợp tháp bó gỗ sam - tre và trống tời bò giúp Giếng Thần Hải trở thành giếng khoan sâu trên 1.000 m đầu tiên trên thế giới.",
    "learningHighlightEn": "Elastic bamboo-splint cable percussion drilling paired with bundled fir-bamboo derricks and ox-driven whim drums enabled Shenhai Well to become the first borehole exceeding 1,000 meters in depth.",
    "archSpec": {
      "roofStyle": "gable",
      "tileKind": "tile",
      "latheProfilePts": [
        [
          0.12,
          0.0
        ],
        [
          0.18,
          0.02
        ],
        [
          0.18,
          0.25
        ],
        [
          0.16,
          0.5
        ],
        [
          0.16,
          0.85
        ],
        [
          0.15,
          1.2
        ],
        [
          0.15,
          1.6
        ],
        [
          0.14,
          2.0
        ],
        [
          0.14,
          2.4
        ],
        [
          0.13,
          2.8
        ],
        [
          0.13,
          3.2
        ],
        [
          0.12,
          3.6
        ],
        [
          0.12,
          4.0
        ],
        [
          0.11,
          4.4
        ],
        [
          0.11,
          4.8
        ],
        [
          0.1,
          5.1
        ],
        [
          0.08,
          5.25
        ],
        [
          0.04,
          5.35
        ]
      ],
      "gearSpec": {
        "teeth": 20,
        "radius": 0.85,
        "thickness": 0.16
      },
      "juzheCurve": 1.46,
      "feiyanLift": 0.18,
      "dougongSpec": {
        "tiers": 1,
        "bracketCountPerBay": 2,
        "style": "Sichuan timber tie-beam corbel under brine-house gable eaves"
      },
      "balustradeSpec": {
        "material": "wood",
        "postSpacingM": 1.4,
        "railStyle": "Hardwood safety rail around brine winch pit and derrick platform"
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh tháp khoan và tời bò",
        "labelEn": "Full Derrick Tower and Whim Overview",
        "pos": [
          14.0,
          12.0,
          18.0
        ],
        "target": [
          0.0,
          7.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh miệng giếng và cần đạp đập",
        "labelEn": "Wellhead and Percussion Beam Close-Up",
        "pos": [
          4.5,
          2.8,
          5.5
        ],
        "target": [
          0.0,
          1.4,
          0.0
        ]
      },
      {
        "labelVi": "Góc nhìn ròng rọc đỉnh tháp",
        "labelEn": "Crown Pulley Sheave Elevation View",
        "pos": [
          6.0,
          18.5,
          8.0
        ],
        "target": [
          0.0,
          16.5,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-rammed-earth-apron",
        "nameVi": "Nền đất nện đầm chặt chịu tải chân tháp",
        "nameEn": "Compacted Rammed-Earth Derrick Foundation",
        "nameZh": "夯土井台基础",
        "geometryType": "FoundationSlabMesh",
        "surfaceTex": "rammedEarth",
        "dimensionsSpec": "Rộng 12,0 m x Dài 16,0 m x Dày 0,65 m; rãnh thoát nước muối",
        "explodeOffset": [
          0.0,
          -1.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#9B866B",
          "roughness": 0.9,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Nền đất nện pha đá dăm phân tán tải trọng thẳng đứng và lực giật động của cần khoan đập xuống tầng đá nền Tứ Xuyên.",
        "mechanicsNoteEn": "Compacted earth mixed with crushed stone distributes vertical derrick weight and cyclic percussion impact loads into the Sichuan bedrock."
      },
      {
        "partId": "p02-stone-wellhead-collar",
        "nameVi": "Cổ giếng đá sa thạch dẫn hướng lỗ khoan",
        "nameEn": "Sandstone Wellhead Guide Collar",
        "nameZh": "砂岩井口导管石",
        "geometryType": "LatheCollarMesh",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "Đường kính ngoài 0,85 m; lỗ tâm 0,12 m; sâu 2,4 m xuống lớp đá gốc",
        "explodeOffset": [
          0.0,
          -0.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#787B7D",
          "roughness": 0.86,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khối đá khoan lỗ định tâm giữ mũi khoan thẳng đứng tuyệt đối trong đoạn địa tầng đất mềm gần bề mặt, ngăn sập vách miệng giếng.",
        "mechanicsNoteEn": "A bored sandstone collar guides the drill string vertically through unconsolidated topsoil and prevents upper borehole collapse."
      },
      {
        "partId": "p03-bundled-derrick-tower",
        "nameVi": "Tháp giàn gỗ sam bó dây tre cao tầng",
        "nameEn": "Bundled Fir-and-Bamboo Derrick Tower",
        "nameZh": "杉木竹篾绑扎天车",
        "geometryType": "TimberTruss",
        "surfaceTex": "wood",
        "dimensionsSpec": "Cao 18,4 m (tổ hợp mở rộng tới 113 m); bó 3-6 thân gỗ sam ghép mộng dây tre",
        "explodeOffset": [
          0.0,
          2.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8C693B",
          "roughness": 0.78,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Các thân gỗ sam mảnh được bó chồng tầng bằng dây nan tre và chêm gỗ tạo kết cấu giàn không gian nhẹ, chịu kéo nén gió bão cực tốt.",
        "mechanicsNoteEn": "Slender fir poles lashed in staggered tiers with bamboo strips and wooden wedges form a lightweight space frame resistant to buckling and wind loads."
      },
      {
        "partId": "p04-crown-pulley-sheave",
        "nameVi": "Ròng rọc đỉnh tháp dẫn hướng cáp tre",
        "nameEn": "Crown Block Bamboo-Cable Pulley Sheave",
        "nameZh": "天滚顶滑轮",
        "geometryType": "GearWheelMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Đường kính ròng rọc 1,70 m; rãnh dẫn rộng 0,14 m; trục thép bôi mỡ",
        "explodeOffset": [
          0.0,
          4.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6D4B28",
          "roughness": 0.72,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Ròng rọc đường kính lớn giảm bán kính uốn của dây nan tre, kéo dài tuổi thọ cáp khi kéo ống hút nước muối nặng hàng trăm cân từ độ sâu 1 km.",
        "mechanicsNoteEn": "The large-diameter crown sheave reduces bending stress on the flat bamboo cable while hoisting heavy brine bailers from a kilometer underground."
      },
      {
        "partId": "p05-bamboo-splint-cable",
        "nameVi": "Dây cáp nan tre đàn hồi chịu kéo",
        "nameEn": "Elastic Bamboo-Splint Drilling Cable",
        "nameZh": "弹性竹篾钻绳",
        "geometryType": "CableCoilMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Bản rộng 0,045 m x Dày 0,006 m; nối mộng bậc dài liên tục 1.050 m",
        "explodeOffset": [
          0.0,
          1.0,
          1.8
        ],
        "pbrMaterial": {
          "colorHex": "#B69352",
          "roughness": 0.68,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Sợi tre ngâm nước muối càng dẻo dai và có độ đàn hồi dọc trục, tạo hiệu ứng bật nảy tăng động năng cho mũi khoan khi chạm đáy đá.",
        "mechanicsNoteEn": "Brine-soaked bamboo strips gain tensile toughness and axial elasticity, producing a whip-rebound effect that amplifies bit impact on deep rock."
      },
      {
        "partId": "p06-percussion-fishtail-bit",
        "nameVi": "Đầu khoan đập hình đuôi cá bằng sắt rèn",
        "nameEn": "Forged Iron Fishtail Percussion Drill Bit",
        "nameZh": "鱼尾形顿钻钻头",
        "geometryType": "PercussionBitMesh",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Dài 2,80 m; nặng 135 kg; lưỡi rèn hình đuôi cá rộng 0,115 m",
        "explodeOffset": [
          0.0,
          -2.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#4B4E52",
          "roughness": 0.44,
          "metalness": 0.86,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lưỡi khoan nặng rơi tự do đập vỡ tầng đá vôi và đá phiến, đồng thời thợ khoan xoay cáp 15 độ sau mỗi nhịp để lỗ giếng tròn đều.",
        "mechanicsNoteEn": "The heavy forged bit drops freely to fracture limestone and shale, while drillers rotate the cable 15 degrees per stroke to maintain a circular bore."
      },
      {
        "partId": "p07-walking-beam-seesaw",
        "nameVi": "Đòn bẩy đạp chân tạo nhịp khoan đập",
        "nameEn": "Foot-Operated Percussion Walking Beam",
        "nameZh": "踩架碓板杠杆",
        "geometryType": "LeverBeamMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Dài 5,20 m x Tiết diện 0,22 x 0,28 m; tỷ số cánh tay đòn 1:2,5",
        "explodeOffset": [
          -2.8,
          0.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#78532E",
          "roughness": 0.76,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Nhóm công nhân bước lên đầu dài đòn bẩy để nhấc mũi khoan lên 0,6 m rồi nhảy sang bệ đỡ cho mũi khoan rơi tự do nhịp nhàng 30 lần mỗi phút.",
        "mechanicsNoteEn": "Workers step onto the long lever arm to lift the bit 0.6 m and step off to release a controlled free-fall strike at roughly 30 blows per minute."
      },
      {
        "partId": "p08-ox-driven-whim-drum",
        "nameVi": "Trống tời đứng kéo bằng sức bò",
        "nameEn": "Ox-Driven Vertical Whim Hoist Drum",
        "nameZh": "牛拉大车盘绞车",
        "geometryType": "LatheDrumMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Đường kính lồng tời 4,80 m; cao 3,40 m; chứa 1.100 m cáp tre",
        "explodeOffset": [
          4.2,
          0.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#835A32",
          "roughness": 0.75,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lồng tời đứng đường kính lớn khuếch đại mô-men kéo của 4 con trâu bò đi vòng tròn, thu cuộn toàn bộ cáp tre khi rút ống múc nước muối.",
        "mechanicsNoteEn": "The wide vertical cage drum multiplies the torque of four oxen walking in a circle, reeling in the full bamboo cable during brine-bailing runs."
      }
    ]
  },
  {
    "id": "spec3d-23-jili-guche-odometer",
    "titleVi": "Xe Đếm Dặm Ký Lý Cổ Xa",
    "titleEn": "Jili Guche Mechanical Odometer Drum Chariot",
    "titleZh": "记里鼓车",
    "eraVi": "Đông Hán đến Bắc Tống (1027 SCN, Lô Đạo Long chuẩn hóa tỷ số truyền trong Tống Sử)",
    "eraEn": "Eastern Han to Northern Song (1027 CE, Lu Daolong gear ratios in Song Shi)",
    "dimensionsReal": "Cao 3,10 m x Dài 2,40 m x Rộng 1,85 m; đường kính bánh xe 1,80 m (chu vi 18 xích Tống)",
    "learningHighlightVi": "Hệ hộp số giảm tốc nhiều tầng chuyển đổi chính xác 100 vòng quay bánh xe thành một nhịp gõ trống báo hiệu đúng 1 lý đường và một tiếng chuông sau mỗi 10 lý.",
    "learningHighlightEn": "A multi-stage wooden and bronze reduction gear train converts exactly 100 wheel revolutions into one automatic drum strike per li and one bell chime every ten li.",
    "archSpec": {
      "roofStyle": "gear",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.1,
          0.0
        ],
        [
          0.24,
          0.02
        ],
        [
          0.34,
          0.08
        ],
        [
          0.4,
          0.16
        ],
        [
          0.44,
          0.26
        ],
        [
          0.46,
          0.38
        ],
        [
          0.46,
          0.5
        ],
        [
          0.44,
          0.62
        ],
        [
          0.4,
          0.72
        ],
        [
          0.34,
          0.8
        ],
        [
          0.24,
          0.86
        ],
        [
          0.16,
          0.9
        ],
        [
          0.12,
          0.96
        ],
        [
          0.15,
          1.04
        ],
        [
          0.11,
          1.12
        ],
        [
          0.08,
          1.18
        ],
        [
          0.05,
          1.24
        ],
        [
          0.01,
          1.3
        ]
      ],
      "gearSpec": {
        "teeth": 24,
        "radius": 0.9,
        "thickness": 0.14
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh xe lầu hai tầng",
        "labelEn": "Two-Tier Pavilion Chariot Overview",
        "pos": [
          4.6,
          3.2,
          5.2
        ],
        "target": [
          0.0,
          1.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh hộp số bánh răng vi sai",
        "labelEn": "Reduction Gearbox Assembly Close-Up",
        "pos": [
          2.0,
          1.1,
          2.4
        ],
        "target": [
          0.0,
          0.85,
          0.0
        ]
      },
      {
        "labelVi": "Góc nhìn tượng gỗ đánh trống",
        "labelEn": "Automaton Drummer Upper Deck View",
        "pos": [
          2.2,
          2.7,
          2.6
        ],
        "target": [
          0.0,
          2.1,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-calibrated-road-wheels",
        "nameVi": "Cặp bánh xe chuẩn chu vi 18 xích",
        "nameEn": "Calibrated 18-Chi Measuring Road Wheels",
        "nameZh": "定周长足轮",
        "geometryType": "LatheWheelMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Đường kính 1,80 m; chu vi chuẩn 18 xích Tống; 24 nan gỗ sơn son",
        "explodeOffset": [
          0.0,
          -0.4,
          1.35
        ],
        "pbrMaterial": {
          "colorHex": "#8A3324",
          "roughness": 0.56,
          "metalness": 0.0,
          "clearcoat": 0.25,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Chu vi bánh xe được tiện chuẩn xác bằng 1/100 chiều dài 1 lý (1.800 xích), làm tín hiệu đầu vào cơ học cho toàn bộ hộp số.",
        "mechanicsNoteEn": "Each wheel rim is turned to a circumference of exactly 1/100 of one li (1,800 chi), serving as the primary mechanical distance sensor."
      },
      {
        "partId": "p02-gearbox-timber-chassis",
        "nameVi": "Khung gầm hộp số gỗ cứng chịu xoắn",
        "nameEn": "Torsion-Resistant Timber Gearbox Chassis",
        "nameZh": "齿轮箱底盘木架",
        "geometryType": "TimberTruss",
        "surfaceTex": "wood",
        "dimensionsSpec": "Dài 2,10 m x Rộng 1,45 m; ổ trục đồng giảm ma sát",
        "explodeOffset": [
          0.0,
          -0.3,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6B4226",
          "roughness": 0.72,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khung sàn gia cường giữ khoảng cách tâm trục bánh răng không đổi khi xe chạy qua mặt đường lát đá, đảm bảo ăn khớp chính xác.",
        "mechanicsNoteEn": "The reinforced floor frame holds gear-shaft center distances constant over stone-paved roads to preserve mesh accuracy."
      },
      {
        "partId": "p03-axle-drive-pinion",
        "nameVi": "Bánh răng đứng trục chính 18 răng",
        "nameEn": "Axle-Mounted 18-Tooth Vertical Drive Gear",
        "nameZh": "附轮十八齿立轮",
        "geometryType": "GearWheelMesh",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính vòng chia 0,42 m; 18 răng thẳng; gắn đồng trục bánh trái",
        "explodeOffset": [
          -0.75,
          0.15,
          0.45
        ],
        "pbrMaterial": {
          "colorHex": "#9A7A42",
          "roughness": 0.34,
          "metalness": 0.86,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bánh răng đứng quay cùng tốc độ với bánh xe lăn trên đường, truyền chuyển động vuông góc sang bánh răng nằm ngang tầng một.",
        "mechanicsNoteEn": "Rotating in lockstep with the left road wheel, this vertical gear drives the first horizontal reduction wheel at a right angle."
      },
      {
        "partId": "p04-intermediate-reduction-gear",
        "nameVi": "Bánh răng giảm tốc trung gian 54 răng",
        "nameEn": "54-Tooth Intermediate Horizontal Reduction Gear",
        "nameZh": "五十四齿下平轮",
        "geometryType": "GearWheelMesh",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính 0,76 m; 54 răng; tỷ số truyền tầng một 3:1",
        "explodeOffset": [
          0.0,
          0.45,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8E6F3A",
          "roughness": 0.36,
          "metalness": 0.85,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Giảm tốc độ quay xuống 1/3 và gắn đồng trục với bánh răng nhỏ 3 răng phía trên để dẫn động tiếp tầng tích lũy 100 răng.",
        "mechanicsNoteEn": "It steps down rotational speed by a 3:1 ratio and carries a coaxial 3-tooth pinion that advances the upper 100-tooth accumulator wheel."
      },
      {
        "partId": "p05-centurion-accumulator-gear",
        "nameVi": "Bánh răng 100 răng tích lũy chu kỳ 1 lý",
        "nameEn": "100-Tooth One-Li Accumulator Gear",
        "nameZh": "百齿旋风轮",
        "geometryType": "GearWheelMesh",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Đường kính 0,92 m; 100 răng đều; 1 vòng quay tương ứng đúng 1 lý",
        "explodeOffset": [
          0.0,
          0.95,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#A68449",
          "roughness": 0.32,
          "metalness": 0.88,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hoàn thành đúng một vòng quay sau 100 vòng bánh xe lăn, chốt cam trên mặt đĩa gạt tay tượng gỗ tầng dưới đánh một tiếng trống.",
        "mechanicsNoteEn": "Completing one full revolution per 100 road-wheel turns, its face pin trips the lower wooden figure to strike the drum once."
      },
      {
        "partId": "p06-cam-striker-linkage",
        "nameVi": "Trục cam đòn bẩy và cơ cấu truyền tầng 10 lý",
        "nameEn": "Cam Striker Linkage and Ten-Li Gear Transfer",
        "nameZh": "拨杆击鼓凸轮机构",
        "geometryType": "CamShaft",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Trục đứng cao 1,45 m; chốt gạt đồng và lò xo lá tre hồi vị",
        "explodeOffset": [
          0.85,
          1.25,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7D6236",
          "roughness": 0.38,
          "metalness": 0.84,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Chốt cam nâng dùi gõ lên rồi thả đột ngột bằng lực hồi của lá tre đàn hồi, đồng thời quay bánh răng tầng trên thêm 1/10 vòng.",
        "mechanicsNoteEn": "The cam lifts the mallet and releases it via a springy bamboo leaf while indexing the upper ten-li gear by one-tenth of a turn."
      },
      {
        "partId": "p07-two-tier-pavilion-frame",
        "nameVi": "Lầu gỗ hai tầng trang trí hoa văn thái họa",
        "nameEn": "Two-Tier Painted Timber Pavilion Superstructure",
        "nameZh": "双层彩绘木亭",
        "geometryType": "PavilionFrameMesh",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "Cao 2,05 m; bốn cột góc sơn son; lan can chạm khắc mây",
        "explodeOffset": [
          0.0,
          1.85,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#9B3A2B",
          "roughness": 0.52,
          "metalness": 0.0,
          "clearcoat": 0.2,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khung lầu mở bốn mặt bảo vệ hệ trục đứng đồng thời giúp đoàn nghi trượng và trắc địa nghe rõ âm thanh trống chuông từ xa.",
        "mechanicsNoteEn": "The open-sided pavilion shields the vertical gear shaft while projecting clear acoustic signals of drum and bell to the survey escort."
      },
      {
        "partId": "p08-automaton-drummer-bell",
        "nameVi": "Tượng gỗ đánh trống 1 lý và chuông đồng 10 lý",
        "nameEn": "Automaton One-Li Drummer and Ten-Li Bronze Bell",
        "nameZh": "击鼓报里木人与铜钟",
        "geometryType": "LatheDrumMesh",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Trống đường kính 0,48 m ở tầng một; chuông đồng cao 0,36 m ở tầng hai",
        "explodeOffset": [
          0.0,
          2.75,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8F713D",
          "roughness": 0.35,
          "metalness": 0.85,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai tượng gỗ cơ khí hoạt động theo chu kỳ thập phân, biểu diễn trực quan hệ đếm quãng đường tự động thời cổ đại.",
        "mechanicsNoteEn": "Two mechanical wooden figures operate on a decimal cycle, providing an audible and visual mechanical readout of distance traveled."
      }
    ]
  },
  {
    "id": "spec3d-24-tang-bamboo-noria",
    "titleVi": "Guồng Nước Bơm Cao Đường - Đồng Xa Trúc",
    "titleEn": "Tang-Song Bamboo High-Lift Noria Waterwheel",
    "titleZh": "唐宋高转筒车",
    "eraVi": "Thịnh Đường đến Nam Tống (thế kỷ VIII-XIII, hệ thống hóa trong Nông Thư Vương Trinh 1313 SCN)",
    "eraEn": "High Tang to Southern Song (8th-13th century, documented in Wang Zhen Nongshu 1313 CE)",
    "dimensionsReal": "Đường kính bánh xe 10,5 m; chiều cao nâng nước 8,8 m; 24 cánh gạt tre và 24 ống múc nước",
    "learningHighlightVi": "Lợi dụng hoàn toàn động năng dòng chảy tự nhiên xoay 24 cánh gạt tre để múc và đổ nước liên tục lên máng gỗ cao gần 9 m mà không cần sức người hay gia súc.",
    "learningHighlightEn": "Driven purely by river current acting on 24 bamboo paddles, the wheel lifts water continuously in oblique bamboo tubes to an elevated trough nearly 9 meters high without human or animal labor.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "tile",
      "latheProfilePts": [
        [
          0.05,
          0.0
        ],
        [
          0.09,
          0.0
        ],
        [
          0.09,
          0.08
        ],
        [
          0.085,
          0.16
        ],
        [
          0.085,
          0.26
        ],
        [
          0.088,
          0.34
        ],
        [
          0.085,
          0.42
        ],
        [
          0.085,
          0.52
        ],
        [
          0.088,
          0.6
        ],
        [
          0.085,
          0.68
        ],
        [
          0.085,
          0.78
        ],
        [
          0.088,
          0.86
        ],
        [
          0.085,
          0.94
        ],
        [
          0.082,
          1.02
        ],
        [
          0.078,
          1.08
        ],
        [
          0.072,
          1.14
        ],
        [
          0.068,
          1.18
        ],
        [
          0.062,
          1.2
        ]
      ],
      "gearSpec": {
        "teeth": 24,
        "radius": 5.25,
        "thickness": 0.18
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh guồng tre và máng trên cao",
        "labelEn": "Full Bamboo Noria and Elevated Flume View",
        "pos": [
          11.5,
          6.5,
          13.0
        ],
        "target": [
          0.0,
          4.8,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh máng hứng đỉnh guồng",
        "labelEn": "Top Discharge Trough Close-Up",
        "pos": [
          4.0,
          10.2,
          5.5
        ],
        "target": [
          0.6,
          8.8,
          0.0
        ]
      },
      {
        "labelVi": "Góc nhìn cánh gạt đón dòng chảy",
        "labelEn": "Lower River-Driven Paddles View",
        "pos": [
          5.5,
          1.8,
          6.8
        ],
        "target": [
          0.0,
          0.8,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-stone-riverbed-piers",
        "nameVi": "Trụ đá kè bờ sông đỡ gối trục",
        "nameEn": "Masonry Riverbank Axle-Support Piers",
        "nameZh": "河岸砌石轴墩",
        "geometryType": "MasonryPierMesh",
        "surfaceTex": "fortressBrick",
        "dimensionsSpec": "Cao 5,4 m x Rộng 1,4 m; hai trụ kè đá xanh chịu lực dòng xiết",
        "explodeOffset": [
          0.0,
          -1.0,
          1.8
        ],
        "pbrMaterial": {
          "colorHex": "#6B6D6E",
          "roughness": 0.85,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cặp trụ đá khối xây sát lòng dòng chảy nâng tâm trục guồng vượt trên mực nước lũ mùa hạ và giữ ổn định mặt phẳng quay.",
        "mechanicsNoteEn": "Twin masonry piers positioned along the fast-flowing channel elevate the main axle above seasonal high water and stabilize wheel alignment."
      },
      {
        "partId": "p02-hardwood-main-axle",
        "nameVi": "Trục gỗ cứng đặt trên gối đá bôi dầu",
        "nameEn": "Hardwood Main Axle on Oil-Lubricated Bearings",
        "nameZh": "硬木主轴与石臼轴承",
        "geometryType": "LatheAxleMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Dài 2,80 m x Đường kính 0,34 m; hai ngõng trục bọc gỗ sồi",
        "explodeOffset": [
          0.0,
          0.0,
          2.4
        ],
        "pbrMaterial": {
          "colorHex": "#644123",
          "roughness": 0.72,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Trục gỗ cứng đường kính lớn chịu mô-men uốn từ toàn bộ khối lượng guồng ướt nước và giảm ma sát quay nhờ rãnh đá bôi mỡ trẩu.",
        "mechanicsNoteEn": "The stout hardwood shaft resists bending from the waterlogged wheel while turning smoothly in tung-oil lubricated stone bearing blocks."
      },
      {
        "partId": "p03-radial-bamboo-spokes",
        "nameVi": "Hệ nan tre đan chéo hình mạng nhện",
        "nameEn": "Cross-Braced Radial Bamboo Spoke Lattice",
        "nameZh": "交叉辐射状竹辐条",
        "geometryType": "TimberTruss",
        "surfaceTex": "wood",
        "dimensionsSpec": "24 cặp nan tre già dài 5,25 m; đan chéo hai mặt tạo góc chống vặn",
        "explodeOffset": [
          0.0,
          0.0,
          0.9
        ],
        "pbrMaterial": {
          "colorHex": "#A68446",
          "roughness": 0.7,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bố trí nan tre theo lưới tam giác tiếp tuyến với moay-ơ trục giúp truyền mô-men xoắn đều từ vành ngoài vào tâm mà không làm gãy nan.",
        "mechanicsNoteEn": "Tangential triangulation of paired bamboo spokes transmits rim torque evenly to the hub while keeping structural weight low."
      },
      {
        "partId": "p04-concentric-rim-hoops",
        "nameVi": "Hai vành tròn đồng tâm buộc dây mây",
        "nameEn": "Dual Concentric Rattan-Bound Bamboo Rims",
        "nameZh": "双道藤绑竹轮圈",
        "geometryType": "LatheRingMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Vành ngoài đường kính 10,5 m; vành trong 9,4 m; buộc dây mây nêm chặt",
        "explodeOffset": [
          0.0,
          0.0,
          -0.6
        ],
        "pbrMaterial": {
          "colorHex": "#96743A",
          "roughness": 0.72,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Vành kép tạo khung định vị vững chắc để gài 24 cánh gạt phẳng và buộc cố định góc nghiêng của 24 ống tre múc nước.",
        "mechanicsNoteEn": "Concentric double rims form a rigid mounting ring that anchors both the 24 flat paddles and the angled water-lifting tubes."
      },
      {
        "partId": "p05-twentyfour-bamboo-paddles",
        "nameVi": "24 cánh gạt tre đan đón lực dòng chảy",
        "nameEn": "24 Woven Bamboo Stream-Driven Paddles",
        "nameZh": "二十四片竹制受水板",
        "geometryType": "GearWheelMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "24 bản cánh kích thước 0,72 x 0,38 m; chia đều mỗi 15 độ chu vi",
        "explodeOffset": [
          0.0,
          -1.1,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8E6B35",
          "roughness": 0.76,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mỗi cánh gạt nhúng ngập dưới mặt nước 0,45 m nhận xung lực thủy động của dòng suối, tạo mô-men quay liên tục suốt 24 giờ mỗi ngày.",
        "mechanicsNoteEn": "Submerged 0.45 m into the stream, each paddle intercepts hydrodynamic thrust to sustain continuous round-the-clock rotation."
      },
      {
        "partId": "p06-oblique-bamboo-buckets",
        "nameVi": "24 ống tre vát miệng múc nước nghiêng 35 độ",
        "nameEn": "24 Oblique Bamboo Lifting Tubes at 35 Degrees",
        "nameZh": "二十四支斜挂汲水竹筒",
        "geometryType": "BambooBucketArray",
        "surfaceTex": "wood",
        "dimensionsSpec": "24 ống tre lồ ô dài 1,20 m x đường kính 0,14 m; dung tích 12 lít mỗi ống",
        "explodeOffset": [
          0.0,
          0.6,
          -1.6
        ],
        "pbrMaterial": {
          "colorHex": "#B39250",
          "roughness": 0.66,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Góc nghiêng 35 độ so với tiếp tuyến vành giúp ống ngập đầy nước ở đáy, giữ nguyên lượng nước suốt nửa vòng lên và tự dốc sạch khi vượt đỉnh.",
        "mechanicsNoteEn": "Mounted at 35 degrees to the rim tangent, each tube fills completely at the bottom, retains water during ascent, and empties cleanly past top dead center."
      },
      {
        "partId": "p07-elevated-receiving-trough",
        "nameVi": "Máng gỗ trên cao hứng nước từ đỉnh guồng",
        "nameEn": "Elevated Timber Receiving Trough",
        "nameZh": "高位承水木槽",
        "geometryType": "BambooTrough",
        "surfaceTex": "wood",
        "dimensionsSpec": "Đặt ở cao độ 8,8 m; dài 3,6 m x rộng 0,65 m; trát dầu trẩu chống rò",
        "explodeOffset": [
          1.8,
          1.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6E4B2A",
          "roughness": 0.68,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Máng hứng đặt sát bên hông đỉnh guồng thu gom dòng nước đổ ra từ 3 ống liên tiếp, chuyển đổi dòng gián đoạn thành dòng chảy ổn định.",
        "mechanicsNoteEn": "Positioned beside the upper rim, the wide trough collects overlapping discharges from sequential tubes and smooths them into steady flow."
      },
      {
        "partId": "p08-timber-aqueduct-flume",
        "nameVi": "Hệ máng dẫn thủy trên cao đưa nước vào ruộng",
        "nameEn": "Elevated Timber Aqueduct Distribution Flume",
        "nameZh": "输水高架木槽架",
        "geometryType": "HydraulicChannel",
        "surfaceTex": "wood",
        "dimensionsSpec": "Dài 14,0 m; độ dốc thủy lực 1,5%; chống đỡ bằng giá chữ A gỗ tre",
        "explodeOffset": [
          3.4,
          0.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7D5832",
          "roughness": 0.74,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Độ dốc 1,5% dẫn nước tự chảy từ máng hứng vượt qua bờ cao vào hệ thống mương tưới tiêu cho hàng chục mẫu ruộng bậc thang.",
        "mechanicsNoteEn": "A 1.5 percent gravity grade carries water from the receiving trough across high riverbanks into terraced irrigation canals."
      }
    ]
  },
  {
    "id": "spec3d-25-du-shi-water-bellows",
    "titleVi": "Lò Cao Bễ Thủy lực Đỗ Thi",
    "titleEn": "Du Shi Hydraulic Water-Powered Blast Furnace",
    "titleZh": "东汉杜诗水排鼓风高炉",
    "eraVi": "Đông Hán Kiến Vũ năm thứ 7 (31 SCN, Thái thú Nam Dương Đỗ Thi chế tạo)",
    "eraEn": "Eastern Han Jianwu Year 7 (31 CE, engineered by Nanyang Governor Du Shi)",
    "dimensionsReal": "Bánh xe nước ngang đường kính 3,6 m; lò cao luyện gang cao 5,8 m, đường kính bụng lò 2,1 m",
    "learningHighlightVi": "Bánh xe nước nằm ngang qua trục khuỷu thanh truyền chuyển động quay thành chuyển động tịnh tiến kéo bễ da, cấp gió cao áp liên tục giúp lò cao Đông Hán đạt nhiệt độ trên 1.300 độ C để đúc gang lỏng.",
    "learningHighlightEn": "A horizontal waterwheel driving an eccentric crank and connecting rod converts rotary hydro-power into reciprocating bellows strokes, sustaining high-pressure blast air above 1,300 degrees Celsius for molten cast iron.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "slateTile",
      "latheProfilePts": [
        [
          1.15,
          0.0
        ],
        [
          1.15,
          0.4
        ],
        [
          1.12,
          0.8
        ],
        [
          1.08,
          1.2
        ],
        [
          1.05,
          1.6
        ],
        [
          1.06,
          2.0
        ],
        [
          1.04,
          2.4
        ],
        [
          0.98,
          2.8
        ],
        [
          0.92,
          3.2
        ],
        [
          0.85,
          3.6
        ],
        [
          0.78,
          4.0
        ],
        [
          0.72,
          4.4
        ],
        [
          0.66,
          4.8
        ],
        [
          0.62,
          5.1
        ],
        [
          0.6,
          5.35
        ],
        [
          0.62,
          5.55
        ],
        [
          0.65,
          5.7
        ],
        [
          0.58,
          5.8
        ]
      ],
      "gearSpec": {
        "teeth": 16,
        "radius": 1.8,
        "thickness": 0.22
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh dây chuyền thủy lực - lò cao",
        "labelEn": "Full Hydraulic Drive to Blast Furnace Overview",
        "pos": [
          10.5,
          6.2,
          11.5
        ],
        "target": [
          0.5,
          2.4,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh cơ cấu trục khuỷu thanh truyền",
        "labelEn": "Eccentric Crank and Connecting Rod Close-Up",
        "pos": [
          -2.8,
          3.6,
          5.2
        ],
        "target": [
          -2.2,
          1.6,
          0.0
        ]
      },
      {
        "labelVi": "Góc nhìn cửa thổi gió và thân lò cao",
        "labelEn": "Tuyere Blast Nozzle and Furnace Hearth View",
        "pos": [
          5.8,
          2.6,
          5.4
        ],
        "target": [
          3.0,
          2.2,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-headrace-flume-channel",
        "nameVi": "Kênh đá dẫn nước áp lực cao",
        "nameEn": "Pressurized Masonry Headrace Flume Channel",
        "nameZh": "引水冲槽石渠",
        "geometryType": "HydraulicChannel",
        "surfaceTex": "fortressBrick",
        "dimensionsSpec": "Rộng lòng kênh 1,40 m x Sâu 1,20 m; cửa điều tiết van gỗ",
        "explodeOffset": [
          -3.6,
          -0.9,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#66696C",
          "roughness": 0.84,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Kênh thu hẹp tiết diện dòng chảy thành tia nước áp lực đánh tiếp tuyến vào một nửa vành bánh xe nước nằm ngang để tối ưu mô-men.",
        "mechanicsNoteEn": "The narrowing masonry chute concentrates stream discharge into a high-velocity jet striking one side of the horizontal wheel tangentially."
      },
      {
        "partId": "p02-horizontal-waterwheel",
        "nameVi": "Bánh xe nước đặt ngang 16 cánh gỗ",
        "nameEn": "16-Blade Horizontal Impulse Waterwheel",
        "nameZh": "卧式十六叶水轮",
        "geometryType": "GearWheelMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Đường kính 3,60 m; 16 cánh gỗ sồi nghiêng 20 độ đón tia nước",
        "explodeOffset": [
          -3.2,
          -0.3,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6B4A2B",
          "roughness": 0.74,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Bánh xe nằm ngang quay trực tiếp quanh trục đứng không cần hộp bánh răng đổi hướng, giảm tổn thất cơ năng trước khi truyền lên đĩa khuỷu.",
        "mechanicsNoteEn": "The horizontal runner turns a vertical shaft directly without bevel gears, minimizing friction losses ahead of the crank mechanism."
      },
      {
        "partId": "p03-vertical-shaft-eccentric",
        "nameVi": "Trục đứng và đĩa khuỷu lệch tâm",
        "nameEn": "Vertical Shaft and Eccentric Crank Wheel",
        "nameZh": "立轴与偏心曲柄轮",
        "geometryType": "CamShaft",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Trục cao 2,60 m; đĩa khuỷu đường kính 1,10 m; bán kính lệch tâm 0,425 m",
        "explodeOffset": [
          -2.8,
          1.1,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7E643B",
          "roughness": 0.38,
          "metalness": 0.84,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Chốt lệch tâm trên đĩa quay tạo hành trình đẩy kéo 0,85 m ổn định mỗi vòng, là nguyên lý chuyển đổi chuyển động quay sang tịnh tiến sớm nhất thế giới.",
        "mechanicsNoteEn": "An off-center crankpin generates a steady 0.85 m reciprocating stroke per revolution, an early mechanical conversion of rotary to linear motion."
      },
      {
        "partId": "p04-connecting-rod-rocker",
        "nameVi": "Thanh truyền và tay đòn khớp xoay",
        "nameEn": "Articulated Connecting Rod and Rocker Arm",
        "nameZh": "连杆与曲柄推拉机构",
        "geometryType": "CrankConnectingRod",
        "surfaceTex": "wood",
        "dimensionsSpec": "Thanh truyền dài 2,40 m; chốt khớp bọc đồng chống mài mòn",
        "explodeOffset": [
          -0.8,
          1.3,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7C542F",
          "roughness": 0.72,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Thanh truyền nối chốt đĩa khuỷu với tay đòn bễ da, truyền lực kéo đẩy nhịp nhàng giúp duy trì áp suất gió không bị ngắt quãng.",
        "mechanicsNoteEn": "The wooden connecting rod links the crankpin to the bellows rocker arm, delivering smooth reciprocating thrust without airflow stalls."
      },
      {
        "partId": "p05-double-acting-bellows",
        "nameVi": "Bễ da trâu hai chiều nén khí liên tục",
        "nameEn": "Double-Acting Leather Air Bellows",
        "nameZh": "双动牛皮鼓风囊",
        "geometryType": "BellowsChamberMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Dài 1,95 m x Rộng 1,10 m; khung gỗ có van lá một chiều hút khí",
        "explodeOffset": [
          0.8,
          0.7,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6A4329",
          "roughness": 0.76,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai khoang da ép phồng luân phiên theo nhịp thanh truyền cung cấp lưu lượng oxy gấp nhiều lần bễ kéo tay, thay thế sức lao động của hàng chục thợ thổi.",
        "mechanicsNoteEn": "Alternating compression chambers supply high-volume blast air continuously, replacing teams of manual bellows operators."
      },
      {
        "partId": "p06-ceramic-tuyere-nozzle",
        "nameVi": "Ống gốm chịu nhiệt dẫn gió vào đáy lò",
        "nameEn": "Refractory Ceramic Blast Tuyere Nozzle",
        "nameZh": "耐火陶制进风管",
        "geometryType": "LathePipeMesh",
        "surfaceTex": "tile",
        "dimensionsSpec": "Dài 1,35 m; đường kính trong thu nhỏ từ 0,18 m xuống 0,09 m",
        "explodeOffset": [
          2.0,
          0.3,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#9A6248",
          "roughness": 0.8,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đầu ống gốm thu hẹp tăng tốc luồng gió thổi thẳng vào vùng cháy than củi, đẩy nhiệt độ vùng hoàn nguyên quặng sắt vượt ngưỡng nóng chảy gang.",
        "mechanicsNoteEn": "The tapered refractory clay nozzle accelerates pressurized air into the charcoal combustion zone, raising hearth temperature past iron melting point."
      },
      {
        "partId": "p07-refractory-blast-furnace",
        "nameVi": "Thân lò cao xây gạch chịu lửa bọc đất nện",
        "nameEn": "Refractory Brick and Rammed-Earth Blast Furnace Shaft",
        "nameZh": "夯土耐火砖高炉炉身",
        "geometryType": "LatheFurnaceMesh",
        "surfaceTex": "rammedEarth",
        "dimensionsSpec": "Cao 5,80 m; đường kính đáy 2,30 m; vách dày 0,55 m nạp quặng và than xen lớp",
        "explodeOffset": [
          3.4,
          1.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8F775C",
          "roughness": 0.88,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mặt cắt hình bầu thu nhỏ dần lên miệng lò giữ khí khử CO tiếp xúc lâu với quặng sắt, bảo toàn nhiệt lượng và giúp quá trình nấu gang diễn ra liên tục nhiều ngày.",
        "mechanicsNoteEn": "The tapered shaft profile prolongs carbon monoxide reduction contact with descending iron ore and conserves heat for multi-day smelting campaigns."
      },
      {
        "partId": "p08-molten-iron-tapping-hearth",
        "nameVi": "Cửa tháo gang lỏng và máng khuôn đúc",
        "nameEn": "Molten Iron Tapping Hearth and Mold Runner",
        "nameZh": "出铁口与砂型浇道",
        "geometryType": "HearthChannelMesh",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "Rộng 1,60 m x Dài 2,20 m; rãnh dẫn gang lỏng vào khuôn đúc nông cụ",
        "explodeOffset": [
          4.4,
          -0.5,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5E6163",
          "roughness": 0.85,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đáy lò xây gạch xám chịu nhiệt cao tích tụ gang lỏng sạch xỉ để rót trực tiếp vào khuôn đúc lưỡi cày và công cụ nông nghiệp hàng loạt.",
        "mechanicsNoteEn": "The refractory grey-brick hearth collects slag-free molten pig iron for direct tapping into mass-production agricultural tool molds."
      }
    ]
  },
  {
    "id": "spec3d-26-dujiangyan-weir-system",
    "titleVi": "Hệ Thống Đập Ngư Chủy - Phi Sa Yển - Bảo Bình Khẩu Đô Giang Yển",
    "titleEn": "Dujiangyan Irrigation System: Yuzui, Feishayan, and Baopingkou",
    "titleZh": "都江堰鱼嘴-飞沙堰-宝瓶口水利工程",
    "eraVi": "Chiến Quốc - Tần Chiêu Tương Vương (256 TCN, Thái thú đất Thục Lý Băng xây dựng)",
    "eraEn": "Warring States - Qin Kingdom (256 BCE, engineered by Governor Li Bing in Shu)",
    "dimensionsReal": "Khu đầu mối 420 m x 260 m (đê Ngư Chủy tổng dài 3,0 km; đập tràn Phi Sa Yển 240 m; khe Bảo Bình Khẩu rộng 20 m)",
    "learningHighlightVi": "Công trình trị thủy không đập chắn ngang duy nhất còn vận hành sau hơn 2.280 năm, dùng hình học dòng uốn cong tự động phân lưu 4/6 mùa kiệt - mùa lũ và thải 80% phù sa sỏi đá qua đập tràn thấp Phi Sa Yển.",
    "learningHighlightEn": "The oldest operating damless diversion system after over 2,280 years, using river-bend hydraulics to split flow 40/60 automatically between dry and flood seasons while discharging 80 percent of gravel and silt over the Feishayan spillway.",
    "archSpec": {
      "roofStyle": "gable",
      "tileKind": "slateTile",
      "latheProfilePts": [
        [
          0.18,
          0.0
        ],
        [
          0.34,
          0.04
        ],
        [
          0.38,
          0.14
        ],
        [
          0.39,
          0.3
        ],
        [
          0.4,
          0.5
        ],
        [
          0.4,
          0.75
        ],
        [
          0.4,
          1.0
        ],
        [
          0.4,
          1.25
        ],
        [
          0.4,
          1.5
        ],
        [
          0.4,
          1.75
        ],
        [
          0.4,
          2.0
        ],
        [
          0.4,
          2.25
        ],
        [
          0.39,
          2.5
        ],
        [
          0.39,
          2.7
        ],
        [
          0.38,
          2.86
        ],
        [
          0.34,
          2.94
        ],
        [
          0.24,
          2.98
        ],
        [
          0.16,
          3.0
        ]
      ],
      "gearSpec": {
        "teeth": 12,
        "radius": 0.65,
        "thickness": 0.12
      },
      "juzheCurve": 1.48,
      "feiyanLift": 0.22,
      "dougongSpec": {
        "tiers": 2,
        "bracketCountPerBay": 3,
        "style": "Chuan-dou through-jointed Sichuan bracket set on Fulong Temple observation pavilion"
      },
      "balustradeSpec": {
        "material": "marble",
        "postSpacingM": 1.6,
        "railStyle": "Carved stone flood-gauge parapet along Baopingkou diversion embankment"
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh tam giác phân lưu 4/6",
        "labelEn": "40/60 Triangular Diversion Overview",
        "pos": [
          16.0,
          14.0,
          18.0
        ],
        "target": [
          0.0,
          1.0,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh mũi phân thủy Ngư Chủy",
        "labelEn": "Yuzui Fish-Mouth Levee Close-Up",
        "pos": [
          -6.0,
          5.5,
          9.0
        ],
        "target": [
          -3.0,
          0.8,
          0.0
        ]
      },
      {
        "labelVi": "Góc nhìn Phi Sa Yển và khe Bảo Bình Khẩu",
        "labelEn": "Feishayan Spillway and Baopingkou Gorge View",
        "pos": [
          9.0,
          6.2,
          10.5
        ],
        "target": [
          4.5,
          1.2,
          1.5
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-min-river-bed-topography",
        "nameVi": "Địa hình lòng sông Dân Giang uốn khúc tự nhiên",
        "nameEn": "Meandering Min Riverbed Topography",
        "nameZh": "岷江弯道河床地形",
        "geometryType": "TerrainMesh",
        "surfaceTex": "rammedEarth",
        "dimensionsSpec": "Tỷ lệ mô hình 420 m x 260 m; độ dốc lòng sông 4‰; lòng Nội Giang sâu hơn Ngoại Giang",
        "explodeOffset": [
          0.0,
          -1.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8C7B65",
          "roughness": 0.92,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đào sâu lòng Nội Giang hẹp ở bờ lõm và giữ nông lòng Ngoại Giang rộng ở bờ lồi giúp quy luật hoàn lưu vòng cong tự động điều tiết tỷ lệ nước theo mùa.",
        "mechanicsNoteEn": "Excavating a deep narrow Inner River along the concave bend and a wider shallow Outer River enables bend-flow hydraulics to self-regulate seasonal discharge."
      },
      {
        "partId": "p02-yuzui-fish-mouth-levee",
        "nameVi": "Đê phân thủy Ngư Chủy chia dòng 4/6",
        "nameEn": "Yuzui Fish-Mouth 40/60 Diversion Levee",
        "nameZh": "鱼嘴四六分水堤",
        "geometryType": "DiversionWeirPrism",
        "surfaceTex": "fortressBrick",
        "dimensionsSpec": "Mũi đê hình đầu cá thuôn dài; góc mở thủy lực tối ưu giảm xoáy xói",
        "explodeOffset": [
          -1.8,
          0.5,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#737577",
          "roughness": 0.86,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mùa khô 60% nước chảy vào Nội Giang sâu tưới đồng bằng Thành Đô; mùa lũ mực nước dâng tràn sang Ngoại Giang đẩy 60% lưu lượng lũ thoát thẳng ra ngoài.",
        "mechanicsNoteEn": "In dry seasons 60 percent of flow enters the deep Inner River to irrigate the Chengdu Plain; during floods 60 percent diverts automatically down the wide Outer River."
      },
      {
        "partId": "p03-zhulong-bamboo-gabions",
        "nameVi": "Rọ tre nhồi đá cuội trúc lung bảo vệ thân đê",
        "nameEn": "Zhulong Bamboo-Cage Cobble Gabions",
        "nameZh": "竹笼卵石护岸结构",
        "geometryType": "LatheGabionMesh",
        "surfaceTex": "wood",
        "dimensionsSpec": "Mỗi rọ đường kính 0,80 m x dài 3,0 m; đan tre mắt cáo nhồi đá cuội sông",
        "explodeOffset": [
          -1.4,
          1.4,
          1.4
        ],
        "pbrMaterial": {
          "colorHex": "#A1814B",
          "roughness": 0.78,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Kết cấu rọ tre đá cuội mềm dẻo cho nước thấm qua mà không gây áp lực đẩy ngược, tự lún bù vào hố xói cục bộ khi gặp lũ lớn.",
        "mechanicsNoteEn": "Permeable bamboo cobble cages relieve hydrostatic uplift pressure and settle flexibly into local scour pockets during severe floods."
      },
      {
        "partId": "p04-macha-tripod-cofferdams",
        "nameVi": "Giá gỗ ba chân mã tra chặn dòng nạo vét hàng năm",
        "nameEn": "Macha Timber Tripod Cofferdam Frames",
        "nameZh": "杩槎三脚木截流架",
        "geometryType": "TimberTruss",
        "surfaceTex": "wood",
        "dimensionsSpec": "Chiều cao khung 3,2 m; ghép 3 thân gỗ buộc dây tre chất rọ đá chắn dòng",
        "explodeOffset": [
          -2.6,
          1.9,
          -1.6
        ],
        "pbrMaterial": {
          "colorHex": "#7A5530",
          "roughness": 0.76,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Công cụ chặn dòng truyền thống giúp đóng luân phiên Nội Giang hoặc Ngoại Giang vào mùa đông để thực hiện phép nạo vét Thâm Đào Than Đê Tác Yển.",
        "mechanicsNoteEn": "Portable wooden tripods weighted with stone baskets allow engineers to dam either channel during winter maintenance dredging."
      },
      {
        "partId": "p05-feishayan-spillway-weir",
        "nameVi": "Đập tràn thấp Phi Sa Yển xả lũ và thoát 80% phù sa",
        "nameEn": "Feishayan Low Spillway and Silt-Discharge Weir",
        "nameZh": "飞沙堰溢洪排沙低堰",
        "geometryType": "SpillwayWeirMesh",
        "surfaceTex": "greyBrick",
        "dimensionsSpec": "Dài 240 m; đỉnh đập cao hơn đáy Nội Giang 2,15 m",
        "explodeOffset": [
          1.4,
          0.9,
          -1.8
        ],
        "pbrMaterial": {
          "colorHex": "#7D8082",
          "roughness": 0.84,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Nhờ hiệu ứng dòng xoáy ngang ở khúc cua trước Bảo Bình Khẩu, dòng đáy giàu cát sỏi bị đẩy tràn qua đỉnh đập thấp sang Ngoại Giang, loại bỏ 80% bùn cát.",
        "mechanicsNoteEn": "Secondary helical currents ahead of Baopingkou sweep bottom-layer gravel and 80 percent of sediment over this low weir back into the Outer River."
      },
      {
        "partId": "p06-baopingkou-rock-gorge",
        "nameVi": "Khe xẻ đá Bảo Bình Khẩu khống chế lưu lượng",
        "nameEn": "Baopingkou Rock-Cut Intake Gorge",
        "nameZh": "宝瓶口人工凿石引水口",
        "geometryType": "RockGorgeMesh",
        "surfaceTex": "marble",
        "dimensionsSpec": "Rộng 20 m x Sâu 40 m x Dài 80 m; xẻ tách đồi Ly Đôi khỏi núi Ngọc Lũy",
        "explodeOffset": [
          3.8,
          0.8,
          1.2
        ],
        "pbrMaterial": {
          "colorHex": "#8A8780",
          "roughness": 0.82,
          "metalness": 0.0,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cổ chai đá tự nhiên hoạt động như van tiết lưu vĩnh cửu, tự động giới hạn lưu lượng cực đại vào đồng bằng Thành Đô và dâng mực nước xả tràn ngược qua Phi Sa Yển.",
        "mechanicsNoteEn": "Carved through solid bedrock via fire-setting and cold-water quenching, this 20 m bottleneck caps peak inflow and backs excess floodwater over Feishayan."
      },
      {
        "partId": "p07-inner-outer-flow-volumes",
        "nameVi": "Hai nhánh dòng chảy Nội Giang tưới tiêu và Ngoại Giang xả lũ",
        "nameEn": "Inner Irrigation and Outer Flood-Discharge Flow Volumes",
        "nameZh": "内江灌溉与外江泄洪流场",
        "geometryType": "HydraulicChannel",
        "surfaceTex": "celadon",
        "dimensionsSpec": "Phân lưu mùa kiệt 60/40 Nội-Ngoại; mùa lũ đảo chiều 40/60 Ngoại-Nội",
        "explodeOffset": [
          0.0,
          2.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#3A7D8C",
          "roughness": 0.18,
          "metalness": 0.05,
          "clearcoat": 0.6,
          "transparent": true,
          "opacity": 0.68
        },
        "mechanicsNoteVi": "Lớp thể tích nước bán trong suốt minh họa trực quan quỹ đạo dòng mặt sạch chảy vào Bảo Bình Khẩu và dòng đáy mang sỏi vọt qua Phi Sa Yển.",
        "mechanicsNoteEn": "Semi-transparent water volumes illustrate clean surface flow entering Baopingkou while sediment-laden bottom currents divert across Feishayan."
      },
      {
        "partId": "p08-fulong-gauge-terrace",
        "nameVi": "Đài quan trắc mực nước và bia Lục Tự Quyết",
        "nameEn": "Water-Level Gauge Terrace and Six-Character Motto Stele",
        "nameZh": "伏龙观水则碑观澜台",
        "geometryType": "PavilionFrameMesh",
        "surfaceTex": "slateTile",
        "dimensionsSpec": "Tượng đá Lý Băng làm thước đo thủy văn và bia khắc 6 chữ nguyên tắc trị thủy",
        "explodeOffset": [
          4.2,
          2.4,
          2.2
        ],
        "pbrMaterial": {
          "colorHex": "#52585E",
          "roughness": 0.68,
          "metalness": 0.05,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ thống thước đo thủy văn cổ trên đồi Ly Đôi cho phép quan lại kiểm soát trực tiếp độ sâu nạo vét hàng năm và cảnh báo mức xả lũ an toàn.",
        "mechanicsNoteEn": "Stone water-level markers on Lidui Hill allowed hydraulic officials to verify annual dredging depth and monitor safe flood-stage thresholds."
      }
    ]
  },
  {
    "id": "spec3d-27-tihua-drawloom",
    "titleVi": "Máy Dệt Thoi Hoa Văn Lạc Dương Thời Hán-Tống",
    "titleEn": "Han-Song Luoyang Tihua Pattern Drawloom",
    "titleZh": "汉宋洛阳提花织机",
    "eraVi": "Thời Hán - Tống (thế kỷ II TCN - thế kỷ XIII)",
    "eraEn": "Han to Song Dynasties (2nd century BCE - 13th century CE)",
    "dimensionsReal": "Dài 3,80 m x Rộng 1,45 m x Cao 3,10 m (gồm tháp hoa lầu cao 1,85 m phía trên khung dệt ngang)",
    "learningHighlightVi": "Hệ khung dệt hai tầng kết hợp bàn đạp chân cho sợi nền và bộ thẻ hoa bản đục lỗ trên tháp hoa lầu điều khiển từng nhóm sợi dọc, cho phép dệt lặp lại chính xác hàng nghìn hàng gấm hoa đa sắc theo chương trình cơ học.",
    "learningHighlightEn": "A two-tier loom combining foot treadles for ground weave with a flower-tower pattern harness of perforated pattern cards controlling individual warp groups, enabling repeatable mechanical weaving of multi-color brocade motifs.",
    "archSpec": {
      "roofStyle": "gear",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.08,
          0.0
        ],
        [
          0.14,
          0.05
        ],
        [
          0.14,
          0.14
        ],
        [
          0.1,
          0.18
        ],
        [
          0.1,
          0.42
        ],
        [
          0.16,
          0.46
        ],
        [
          0.16,
          0.54
        ],
        [
          0.11,
          0.58
        ],
        [
          0.11,
          1.02
        ],
        [
          0.16,
          1.06
        ],
        [
          0.16,
          1.14
        ],
        [
          0.1,
          1.18
        ],
        [
          0.1,
          1.42
        ],
        [
          0.14,
          1.46
        ],
        [
          0.14,
          1.55
        ],
        [
          0.09,
          1.6
        ],
        [
          0.06,
          1.66
        ],
        [
          0.0,
          1.7
        ]
      ],
      "gearSpec": {
        "teeth": 24,
        "radius": 1.05,
        "thickness": 0.14
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh khung dệt 2 tầng",
        "labelEn": "Two-Tier Drawloom Overview",
        "pos": [
          7.5,
          5.2,
          8.8
        ],
        "target": [
          0.0,
          1.8,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh tháp hoa lầu và thẻ đục lỗ",
        "labelEn": "Flower Tower and Pattern Harness Close-Up",
        "pos": [
          3.8,
          4.4,
          4.2
        ],
        "target": [
          0.0,
          2.5,
          0.2
        ]
      },
      {
        "labelVi": "Góc nghiêng bàn đạp và trục cuốn vải",
        "labelEn": "Treadle Linkage and Cloth Beam Oblique",
        "pos": [
          -5.6,
          2.4,
          6.2
        ],
        "target": [
          0.0,
          1.0,
          -0.4
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-drawloom-base-frame",
        "nameVi": "Khung Đế Gỗ Du Nối Mộng Chịu Lực",
        "nameEn": "Elmwood Mortise-and-Tenon Base Frame",
        "nameZh": "榆木卯榫主座架",
        "geometryType": "DrawloomFrame",
        "surfaceTex": "wood",
        "dimensionsSpec": "Dài 3,80 m x Rộng 1,45 m x Cao 1,25 m; thanh dầm tiết diện 11 cm x 14 cm",
        "explodeOffset": [
          0.0,
          -1.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#6B4A2D",
          "roughness": 0.72,
          "metalness": 0.04,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khung chính ghép hoàn toàn bằng mộng xuyên và chốt gỗ cứng, triệt tiêu rung lắc khi lược đập sợi ngang dao động liên tục ở nhịp độ cao.",
        "mechanicsNoteEn": "The main frame uses through-mortise joints and hardwood pegs to absorb vibration during rapid swinging strokes of the weft batten."
      },
      {
        "partId": "p02-warp-roller-beam",
        "nameVi": "Trục Cuốn Sợi Dọc Căng Lực Có Bánh Cóc",
        "nameEn": "Tensioned Warp Beam with Ratchet Wheel",
        "nameZh": "经轴棘轮张力装置",
        "geometryType": "WarpBeamRoller",
        "surfaceTex": "wood",
        "dimensionsSpec": "Đường kính trục 24 cm x Dài 1,35 m; giữ sức căng đều cho 2.400 đến 4.800 sợi tơ dọc",
        "explodeOffset": [
          0.0,
          0.2,
          -1.8
        ],
        "pbrMaterial": {
          "colorHex": "#7E5835",
          "roughness": 0.68,
          "metalness": 0.05,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Trục gỗ tròn đặt cuối khung tích trữ toàn bộ chùm sợi dọc, gắn bánh răng cóc khóa ngược giúp duy trì lực kéo đồng đều trên suốt khổ gấm.",
        "mechanicsNoteEn": "The rear cylindrical beam stores the full warp sheet and locks with a ratchet wheel to keep tension uniform across the brocade width."
      },
      {
        "partId": "p03-flower-tower-frame",
        "nameVi": "Tháp Hoa Lầu Tầng Trên",
        "nameEn": "Upper Drawboy Flower Tower",
        "nameZh": "上层花楼支架",
        "geometryType": "FlowerTowerStage",
        "surfaceTex": "caihuaBeam",
        "dimensionsSpec": "Rộng 1,38 m x Sâu 0,95 m x Cao 1,85 m; bệ ngồi thợ kéo hoa ở độ cao 1,90 m",
        "explodeOffset": [
          0.0,
          1.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#8C3B2B",
          "roughness": 0.62,
          "metalness": 0.06,
          "clearcoat": 0.08,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Kết cấu tầng hai dựng trực tiếp trên dầm giữa, tạo sàn làm việc cho thợ đề hoa điều khiển dây nâng sợi dọc tách biệt hoàn toàn với người đạp khung nền bên dưới.",
        "mechanicsNoteEn": "Mounted over the central crossbeams, the upper tower seats the drawboy who pulls pattern cords independently from the weaver operating the ground treadles below."
      },
      {
        "partId": "p04-punched-pattern-cards",
        "nameVi": "Hệ Thẻ Hoa Bản Đục Lỗ Điều Khiển Sợi Dọc",
        "nameEn": "Perforated Pattern-Card Warp Harness",
        "nameZh": "提花穿孔花本线综组",
        "geometryType": "PatternCardHarness",
        "surfaceTex": "wood",
        "dimensionsSpec": "Chuỗi 48 đến 96 thẻ tre đục lỗ và bó dây hoa bản nối xuống 1.200 mắt go nâng",
        "explodeOffset": [
          0.0,
          2.6,
          0.6
        ],
        "pbrMaterial": {
          "colorHex": "#C8A97E",
          "roughness": 0.74,
          "metalness": 0.02,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mỗi thẻ tre đục lỗ và nút thắt hoa bản mã hóa vị trí nâng hay hạ của từng nhóm sợi dọc cho một hàng sợi ngang, đóng vai trò bộ nhớ cơ học tái sử dụng được nhiều lần.",
        "mechanicsNoteEn": "Each perforated bamboo card and knotted pattern loop encodes which warp groups lift or stay down for a single weft pass, acting as a reusable mechanical memory."
      },
      {
        "partId": "p05-heddle-shaft-array",
        "nameVi": "Dàn Khung Go Nâng Sợi Dọc Đa Tầng",
        "nameEn": "Multi-Shaft Ground Heddle Array",
        "nameZh": "多页地经综框",
        "geometryType": "HeddleShaftArray",
        "surfaceTex": "wood",
        "dimensionsSpec": "6 đến 8 khung go treo song song, cao 42 cm x rộng 1,28 m, liên kết thanh đòn cân bằng",
        "explodeOffset": [
          0.0,
          0.9,
          0.3
        ],
        "pbrMaterial": {
          "colorHex": "#9A744B",
          "roughness": 0.7,
          "metalness": 0.03,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Dàn khung go tách mặt phẳng sợi dọc thành miệng mở hình tam giác để thoi luồn qua mượt mà mà không làm xước tơ tằm mảnh.",
        "mechanicsNoteEn": "The suspended heddle shafts separate the warp sheet into a clean triangular shed so the shuttle glides through without abrading fine silk filaments."
      },
      {
        "partId": "p06-bamboo-reed-batten",
        "nameVi": "Lược Đập Sợi Ngang Khung Tre Treo",
        "nameEn": "Suspended Bamboo Reed and Swinging Batten",
        "nameZh": "悬吊竹筘打纬机构",
        "geometryType": "BambooReedBatten",
        "surfaceTex": "wood",
        "dimensionsSpec": "Khung treo cao 1,15 m; lược tre mật độ 22 răng/cm gắn thanh nặng cân bằng",
        "explodeOffset": [
          0.0,
          0.6,
          1.3
        ],
        "pbrMaterial": {
          "colorHex": "#B58D54",
          "roughness": 0.66,
          "metalness": 0.03,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hai cánh tay treo cho phép lược tre vung theo quỹ đạo con lắc, ép chặt từng đường sợi ngang vào mép vải để tạo mật độ gấm đồng nhất.",
        "mechanicsNoteEn": "Twin pivot arms let the bamboo reed swing like a pendulum, beating each newly inserted weft thread tightly against the fell of the cloth."
      },
      {
        "partId": "p07-bronze-treadle-ratchet",
        "nameVi": "Hệ Bàn Đạp Đòn Bẩy Và Khớp Cóc Đồng",
        "nameEn": "Foot Treadles and Bronze Ratchet Pawls",
        "nameZh": "脚踏杠杆与青铜棘爪",
        "geometryType": "TreadleRatchetMechanism",
        "surfaceTex": "bronze",
        "dimensionsSpec": "6 thanh bàn đạp dài 95 cm; cặp khớp cóc và chốt trục bằng đồng đúc đường kính 18 cm",
        "explodeOffset": [
          0.0,
          -1.8,
          1.1
        ],
        "pbrMaterial": {
          "colorHex": "#8E7348",
          "roughness": 0.42,
          "metalness": 0.82,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Thợ dệt đạp luân phiên các đòn bẩy theo chuỗi nhịp cố định để kéo khung go nền đồng thời kích hoạt khớp cóc đồng tịnh tiến chu kỳ hoa văn.",
        "mechanicsNoteEn": "The weaver depresses the foot levers in sequence to cycle the ground heddles while bronze ratchet pawls advance the pattern indexing shaft."
      },
      {
        "partId": "p08-cloth-beam-shuttle",
        "nameVi": "Trục Cuốn Lụa Thành Phẩm Và Thoi Gỗ",
        "nameEn": "Finished Silk Cloth Beam and Boat Shuttle",
        "nameZh": "卷布轴与木梭",
        "geometryType": "ClothBeamShuttle",
        "surfaceTex": "wood",
        "dimensionsSpec": "Trục cuốn đường kính 20 cm x Dài 1,32 m; thoi gỗ hoàng dương dài 28 cm có ống suốt tơ",
        "explodeOffset": [
          0.0,
          -0.3,
          2.1
        ],
        "pbrMaterial": {
          "colorHex": "#A67B46",
          "roughness": 0.58,
          "metalness": 0.04,
          "clearcoat": 0.05,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Trục phía trước cuộn gọn tấm gấm đã dệt xong qua thanh tỳ ngực, trong khi thoi gỗ mài nhẵn mang ống suốt sợi ngang phóng qua miệng mở sợi dọc.",
        "mechanicsNoteEn": "The front cloth beam winds completed brocade over the breast beam while the polished boxwood shuttle carries the weft bobbin across the open warp shed."
      }
    ]
  },
  {
    "id": "spec3d-28-wang-zhen-revolving-type",
    "titleVi": "Khung Chữ Rời Bàn Xoay Vương Trinh",
    "titleEn": "Wang Zhen Revolving Movable-Type Table",
    "titleZh": "王祯转轮排字盘",
    "eraVi": "Thời Nguyên (năm 1313, ghi chép trong Nông Thư)",
    "eraEn": "Yuan Dynasty (1313 CE, documented in Nong Shu)",
    "dimensionsReal": "Đường kính mỗi mâm xoay 2,10 m (7 thước Nguyên) x Cao trục 0,92 m; gồm 2 mâm xoay chứa hơn 30.000 con chữ gỗ",
    "learningHighlightVi": "Thiết kế hai mâm gỗ xoay tròn quanh trục đứng phân loại hơn 30.000 con chữ rời theo 106 Vận bộ và nhóm chữ thông dụng, giúp thợ sắp chữ ngồi tại chỗ xoay mâm lấy chữ thay vì đi bộ dọc các dãy kệ dài.",
    "learningHighlightEn": "Dual wooden tables rotating around vertical spindles organize over 30,000 wooden movable types by the 106 rhyme groups and high-frequency characters, allowing a seated typesetter to bring characters to hand instead of walking between shelves.",
    "archSpec": {
      "roofStyle": "gear",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.0,
          0.0
        ],
        [
          0.42,
          0.0
        ],
        [
          0.42,
          0.08
        ],
        [
          0.34,
          0.12
        ],
        [
          0.16,
          0.16
        ],
        [
          0.12,
          0.24
        ],
        [
          0.12,
          0.52
        ],
        [
          0.18,
          0.56
        ],
        [
          0.18,
          0.64
        ],
        [
          0.13,
          0.68
        ],
        [
          0.28,
          0.76
        ],
        [
          0.65,
          0.8
        ],
        [
          1.05,
          0.84
        ],
        [
          1.08,
          0.9
        ],
        [
          1.04,
          0.94
        ],
        [
          0.24,
          0.94
        ],
        [
          0.1,
          0.98
        ],
        [
          0.0,
          1.0
        ]
      ],
      "gearSpec": {
        "teeth": 32,
        "radius": 1.15,
        "thickness": 0.12
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh đôi bàn xoay xếp chữ",
        "labelEn": "Dual Revolving Type Tables Overview",
        "pos": [
          7.2,
          5.8,
          7.6
        ],
        "target": [
          0.0,
          1.0,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh mâm chia 106 Vận bộ",
        "labelEn": "106-Rhyme Radial Compartments Close-Up",
        "pos": [
          2.8,
          4.2,
          3.2
        ],
        "target": [
          -1.2,
          1.0,
          0.0
        ]
      },
      {
        "labelVi": "Mặt cắt trục đồng và khung bản in",
        "labelEn": "Bronze Spindle and Chase Cutaway",
        "pos": [
          -4.5,
          2.2,
          5.2
        ],
        "target": [
          0.8,
          0.8,
          0.4
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-stone-plinth-base",
        "nameVi": "Bệ Đá Phẳng Chống Lún Và Cân Bằng",
        "nameEn": "Leveling Dressed Stone Plinth Base",
        "nameZh": "平整石座基盘",
        "geometryType": "StonePlinthBase",
        "surfaceTex": "marble",
        "dimensionsSpec": "Đường kính 1,10 m x Dày 14 cm mỗi bệ; đục hốc tâm sâu 6 cm định vị trục đứng",
        "explodeOffset": [
          0.0,
          -1.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#B8B5AC",
          "roughness": 0.84,
          "metalness": 0.02,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khối đá mài phẳng nặng giúp hạ thấp trọng tâm toàn hệ thống, giữ trục quay thẳng đứng tuyệt đối dưới tải trọng hàng trăm kilôgam con chữ gỗ.",
        "mechanicsNoteEn": "The heavy dressed stone plinth lowers the center of gravity and holds the vertical pivot plumb under hundreds of kilograms of wooden type."
      },
      {
        "partId": "p02-tripod-timber-pedestal",
        "nameVi": "Khung Chân Chữ Thập Gỗ Trắc Chịu Lực",
        "nameEn": "Cross-Braced Hardwood Pedestal",
        "nameZh": "十字硬木座架",
        "geometryType": "TimberPedestal",
        "surfaceTex": "wood",
        "dimensionsSpec": "Cao 0,72 m x Sải chân 1,35 m; bốn thanh chống xiên liên kết mộng chốt",
        "explodeOffset": [
          0.0,
          -0.7,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5E3E24",
          "roughness": 0.74,
          "metalness": 0.04,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khung chân chữ thập nâng mâm xoay lên ngang tầm khuỷu tay người ngồi, đồng thời phân tán lực nén đều xuống bệ đá bên dưới.",
        "mechanicsNoteEn": "The cross-braced pedestal elevates the wheel to seated elbow height while transferring axial loads evenly onto the stone plinth."
      },
      {
        "partId": "p03-central-pivot-spindle",
        "nameVi": "Trục Đứng Gỗ Cứng Và Vòng Bi Đỡ Đồng",
        "nameEn": "Vertical Pivot Spindle and Bronze Thrust Collar",
        "nameZh": "中央立轴与青铜止推套",
        "geometryType": "CentralPivotSpindle",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Trục đường kính 12 cm x Cao 0,92 m; vòng đệm đồng thau bôi trơn mỡ thực vật",
        "explodeOffset": [
          0.0,
          0.1,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#9B7B49",
          "roughness": 0.38,
          "metalness": 0.85,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cặp vòng đệm đồng tại cổ trục giảm tối đa ma sát trượt, cho phép một tay đẩy nhẹ là cả mâm rộng hơn hai mét quay êm không giật.",
        "mechanicsNoteEn": "Matched bronze thrust collars minimize sliding friction so a single hand push rotates the two-meter platter smoothly without chatter."
      },
      {
        "partId": "p04-primary-rhyme-wheel",
        "nameVi": "Mâm Xoay Chính Phân 106 Vận Bộ",
        "nameEn": "Primary Revolving Wheel for 106 Rhyme Groups",
        "nameZh": "主韵部转轮盘",
        "geometryType": "RevolvingTypeTable",
        "surfaceTex": "wood",
        "dimensionsSpec": "Đường kính 2,10 m x Thành cao 9 cm; chia 24 cung lớn bọc nan tre phân 106 Vận bộ",
        "explodeOffset": [
          -1.4,
          0.9,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#875D37",
          "roughness": 0.66,
          "metalness": 0.04,
          "clearcoat": 0.04,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mâm chính sắp xếp toàn bộ kho chữ Hán theo trật tự 106 Vận bộ Bình Thủy và năm thanh điệu, giúp tra tìm âm đọc nhanh như mục lục tròn.",
        "mechanicsNoteEn": "The primary wheel arranges the character inventory by the 106 Pingshui rhyme groups and tonal classes, turning phonetic lookup into a circular index."
      },
      {
        "partId": "p05-secondary-common-wheel",
        "nameVi": "Mâm Xoay Phụ Chứa Chữ Tạp Tự Thông Dụng",
        "nameEn": "Secondary Revolving Wheel for High-Frequency Characters",
        "nameZh": "杂字副转轮盘",
        "geometryType": "RevolvingTypeTable",
        "surfaceTex": "wood",
        "dimensionsSpec": "Đường kính 1,95 m x Thành cao 9 cm; đặt kề bên phải ghế ngồi thợ sắp chữ",
        "explodeOffset": [
          1.5,
          0.9,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#966A3E",
          "roughness": 0.66,
          "metalness": 0.04,
          "clearcoat": 0.04,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mâm phụ gom riêng hư từ, số từ và các chữ xuất hiện tần suất cao để hai tay thợ thao tác song song mà không phải quay mâm chính quá nhiều vòng.",
        "mechanicsNoteEn": "The companion wheel isolates particles, numerals, and high-frequency characters so the typesetter works with both hands and minimizes full rotations of the main wheel."
      },
      {
        "partId": "p06-radial-bamboo-dividers",
        "nameVi": "Nan Tre Chia Ô Đồng Tâm Và Thẻ Đánh Số Vận",
        "nameEn": "Concentric Bamboo Dividers and Rhyme Index Tabs",
        "nameZh": "竹片同心分格与韵目签标",
        "geometryType": "RadialPartitionDividers",
        "surfaceTex": "wood",
        "dimensionsSpec": "4 vòng đồng tâm kết hợp 24 nan hướng tâm; gắn thẻ giấy ghi số thứ tự từng ô chữ",
        "explodeOffset": [
          -0.6,
          1.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#C9A86A",
          "roughness": 0.72,
          "metalness": 0.02,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ lưới nan tre nhẹ giữ từng nhóm con chữ đứng thẳng không đổ xô khi mâm xoay tốc độ nhanh, đồng thời định vị chính xác từng mã số gọi chữ.",
        "mechanicsNoteEn": "Lightweight bamboo partitions keep type rows upright during rapid wheel rotation while labeling each pocket with a numbered call code."
      },
      {
        "partId": "p07-wooden-movable-types",
        "nameVi": "Bộ Con Chữ Gỗ Táo Khắc Nổi Chuẩn Cỡ",
        "nameEn": "Standardized Carved Jujube-Wood Movable Types",
        "nameZh": "枣木规格活字模组",
        "geometryType": "MovableTypeBlocks",
        "surfaceTex": "palaceDoor",
        "dimensionsSpec": "Mỗi con chữ cao 2,4 cm x rộng 1,4 cm x dày 1,4 cm; khắc ngược trên gỗ táo già ít cong vênh",
        "explodeOffset": [
          0.6,
          2.3,
          0.4
        ],
        "pbrMaterial": {
          "colorHex": "#6D2E22",
          "roughness": 0.62,
          "metalness": 0.04,
          "clearcoat": 0.06,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Con chữ được cưa chuẩn chiều cao bằng cữ gỗ để mặt chữ tạo thành mặt phẳng đều khi siết khung, giúp mực in bám sắc nét không bị nhòe nét.",
        "mechanicsNoteEn": "Each jujube-wood block is trimmed to uniform height with a sizing gauge so all character faces sit flush in the chase for crisp ink transfer."
      },
      {
        "partId": "p08-typesetting-chase-brayer",
        "nameVi": "Khung Sắp Bản In Nêm Tre Và Chổi Xơ Cọ",
        "nameEn": "Bamboo-Wedged Typesetting Chase and Coir Ink Brush",
        "nameZh": "竹楔排版字框与棕毛印刷",
        "geometryType": "TypesettingChase",
        "surfaceTex": "wood",
        "dimensionsSpec": "Khung bản in 36 cm x 24 cm x 3,2 cm; đi kèm nêm tre khóa hàng và chổi chà mực",
        "explodeOffset": [
          0.0,
          1.4,
          1.9
        ],
        "pbrMaterial": {
          "colorHex": "#4F3722",
          "roughness": 0.7,
          "metalness": 0.05,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Sau khi nhặt đủ chữ từ hai mâm xoay, thợ xếp hàng vào khung gỗ rồi đóng nêm tre chặt bốn cạnh để cố định bản in trước khi quét mực và ép giấy.",
        "mechanicsNoteEn": "Once characters are picked from both wheels, they are locked into the wooden chase with tapered bamboo wedges before inking and rubbing paper impressions."
      }
    ]
  },
  {
    "id": "spec3d-29-fuchuan-rudder-compass",
    "titleVi": "Bánh Lái Cân Bằng Phúc Thuyền Và La Bàn Thủy Từ 24 Sơn",
    "titleEn": "Fuchuan Balanced Sternpost Rudder and 24-Azimuth Wet Compass",
    "titleZh": "福船平衡舵与二十四山指南水罗盘",
    "eraVi": "Thời Tống - Minh (thế kỷ XI - thế kỷ XVI)",
    "eraEn": "Song to Ming Dynasties (11th - 16th century CE)",
    "dimensionsReal": "Thân Phúc Thuyền dài 34,0 m x Rộng 9,8 m (13 khoang kín nước); bánh lái cao 6,2 m; bát la bàn thủy từ đường kính 28 cm",
    "learningHighlightVi": "Sự kết hợp giữa thân thuyền đáy chữ V chia 13 khoang kín nước chống đắm, bánh lái cân bằng đục lỗ hình thoi giảm lực cản nước và la bàn thủy từ 24 Sơn giúp đội thuyền viễn dương Trung Hoa vượt Ấn Độ Dương chính xác trong mọi thời tiết.",
    "learningHighlightEn": "Integrating a V-bottom hull divided into 13 watertight bulkheads, a diamond-fenestrated balanced sternpost rudder that lowers steering torque, and a 24-azimuth floating magnetic compass enabled Chinese ocean fleets to navigate open seas reliably.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.0,
          0.0
        ],
        [
          0.52,
          0.0
        ],
        [
          0.64,
          0.06
        ],
        [
          0.76,
          0.14
        ],
        [
          0.86,
          0.24
        ],
        [
          0.92,
          0.34
        ],
        [
          0.95,
          0.44
        ],
        [
          0.95,
          0.5
        ],
        [
          0.88,
          0.52
        ],
        [
          0.82,
          0.46
        ],
        [
          0.74,
          0.36
        ],
        [
          0.62,
          0.26
        ],
        [
          0.48,
          0.18
        ],
        [
          0.32,
          0.14
        ],
        [
          0.16,
          0.12
        ],
        [
          0.08,
          0.14
        ],
        [
          0.04,
          0.18
        ],
        [
          0.0,
          0.18
        ]
      ],
      "gearSpec": {
        "teeth": 24,
        "radius": 1.0,
        "thickness": 0.1
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh cắt dọc 13 khoang Phúc Thuyền",
        "labelEn": "Fuchuan 13-Bulkhead Cutaway Overview",
        "pos": [
          10.5,
          5.5,
          9.2
        ],
        "target": [
          0.0,
          1.5,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh bánh lái cân bằng đục lỗ",
        "labelEn": "Fenestrated Balanced Rudder Close-Up",
        "pos": [
          -6.4,
          2.2,
          4.8
        ],
        "target": [
          -3.6,
          0.8,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh la bàn thủy từ 24 Sơn",
        "labelEn": "24-Azimuth Wet Compass Close-Up",
        "pos": [
          2.4,
          4.2,
          3.6
        ],
        "target": [
          0.0,
          2.4,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-v-shaped-keel",
        "nameVi": "Sống Thuyền Chữ V Gỗ Sam Phúc Kiến",
        "nameEn": "Fujian Fir V-Shaped Deep Keel",
        "nameZh": "福杉尖底龙骨",
        "geometryType": "FuchuanDeepKeel",
        "surfaceTex": "wood",
        "dimensionsSpec": "Dài 31,5 m x Tiết diện sống chính 42 cm x 48 cm; ghép ba đoạn mộng cá có chốt sắt",
        "explodeOffset": [
          0.0,
          -1.6,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5A3D25",
          "roughness": 0.76,
          "metalness": 0.04,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đáy chữ V sâu ăn nước giúp Phúc Thuyền xé sóng ổn định trên đại dương và giảm độ trôi dạt ngang khi chạy gió ngang.",
        "mechanicsNoteEn": "The deep V-section keel bites into ocean swells, improving directional stability and cutting leeway when sailing under crosswinds."
      },
      {
        "partId": "p02-watertight-bulkheads-13",
        "nameVi": "Hệ 13 Vách Ngăn Khoang Kín Nước",
        "nameEn": "Thirteen Transverse Watertight Bulkheads",
        "nameZh": "十三道水密隔舱板",
        "geometryType": "WatertightBulkhead",
        "surfaceTex": "wood",
        "dimensionsSpec": "13 vách gỗ long não dày 12 cm đặt cách nhau 2,2 m đến 2,5 m; trét kín bằng hỗn hợp dầu trẩu vôi sò",
        "explodeOffset": [
          0.0,
          0.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7A5433",
          "roughness": 0.72,
          "metalness": 0.03,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Mười ba khoang độc lập vừa đóng vai trò sườn ngang gia cường thân tàu vừa cô lập nước tràn nếu vỏ thuyền bị rạn thủng do đá ngầm.",
        "mechanicsNoteEn": "Thirteen sealed transverse compartments stiffen the hull laterally and localize flooding if a submerged reef breaches one section."
      },
      {
        "partId": "p03-clinker-hull-planking",
        "nameVi": "Vỏ Mạn Thuyền Hai Lớp Trét Dầu Trẩu",
        "nameEn": "Double-Planked Hull Sheathing with Tung-Oil Putty",
        "nameZh": "双层船壳与桐油灰缝",
        "geometryType": "HullPlankingShell",
        "surfaceTex": "wood",
        "dimensionsSpec": "Hai lớp ván gỗ sam dày tổng cộng 16 cm; ghép rãnh mộng và trét kín xơ gai dầu trẩu",
        "explodeOffset": [
          0.0,
          -0.4,
          2.0
        ],
        "pbrMaterial": {
          "colorHex": "#69472B",
          "roughness": 0.74,
          "metalness": 0.04,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Vỏ mạn hai lớp bảo vệ khoang hàng khỏi sâu hà biển nhiệt đới và chịu được áp lực sóng lớn khi tàu chở nặng viễn dương.",
        "mechanicsNoteEn": "Double planking shields the inner hull against tropical shipworms and resists heavy hydrostatic wave impacts under full cargo load."
      },
      {
        "partId": "p04-sternpost-rudder-trunk",
        "nameVi": "Hộp Trục Lái Đuôi Và Tời Nâng Hạ Độ Sâu",
        "nameEn": "Sternpost Rudder Trunk and Lifting Windlass",
        "nameZh": "舵柱井与升降绞车",
        "geometryType": "RudderWindlassTrunk",
        "surfaceTex": "wood",
        "dimensionsSpec": "Trục lái gỗ thiết lực đường kính 36 cm x Cao 7,4 m; nối dây cáp nâng qua tời gỗ đuôi tàu",
        "explodeOffset": [
          -1.8,
          0.9,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5E3F26",
          "roughness": 0.7,
          "metalness": 0.05,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Cơ cấu tời nâng cho phép kéo bánh lái lên cao khi vào luồng nước cạn và hạ sâu dưới sống thuyền khi ra biển khơi để tăng hiệu quả bẻ lái.",
        "mechanicsNoteEn": "The stern windlass raises the rudder in shallow harbor channels and lowers it below the keel line in deep water for stronger steering authority."
      },
      {
        "partId": "p05-fenestrated-balanced-rudder",
        "nameVi": "Lá Bánh Lái Cân Bằng Đục Lỗ Hình Thoi",
        "nameEn": "Diamond-Fenestrated Balanced Rudder Blade",
        "nameZh": "菱形开孔平衡舵叶",
        "geometryType": "BalancedRudderBlade",
        "surfaceTex": "wood",
        "dimensionsSpec": "Cao 6,2 m x Rộng 2,4 m; phần lá phía trước trục chiếm 28 phần trăm diện tích, đục 16 lỗ hình thoi",
        "explodeOffset": [
          -2.8,
          -0.5,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#784F2E",
          "roughness": 0.68,
          "metalness": 0.04,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Phần diện tích nằm trước trục quay cân bằng mô-men thủy động, trong khi các lỗ hình thoi xả bớt áp lực nước xoáy giúp thủy thủ bẻ lái nhẹ hơn mà không giảm lực đổi hướng.",
        "mechanicsNoteEn": "Blade area ahead of the pivot balances hydrodynamic torque, while diamond perforations vent turbulent pressure so helmsmen turn the rudder with less force without losing steering grip."
      },
      {
        "partId": "p06-iron-pintle-gudgeon",
        "nameVi": "Đai Ngàm Đồng Sắt Và Cần Lái Đuôi",
        "nameEn": "Cast-Bronze Rudder Straps and Tiller Arm",
        "nameZh": "青铜铁箍舵销与舵柄",
        "geometryType": "RudderTillerHardware",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Cần lái dài 3,4 m gắn 4 bộ đai ngàm chịu lực và hệ ròng rọc dây kéo hai mạn",
        "explodeOffset": [
          -2.2,
          1.5,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7E6743",
          "roughness": 0.44,
          "metalness": 0.8,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hệ đai kim loại khóa chặt lá lái vào trục gỗ thiết lực, truyền trực tiếp lực kéo từ dây tời hai mạn sang góc xoay chính xác của bánh lái.",
        "mechanicsNoteEn": "Heavy metal straps lock the blade to the ironwood rudderpost, transmitting tackle-line pulls from both gunwales into precise rudder angles."
      },
      {
        "partId": "p07-compass-lacquer-bowl",
        "nameVi": "Bát Gỗ Sơn Mài Chia 24 Sơn Phương Vị",
        "nameEn": "Lacquered 24-Azimuth Directional Compass Bowl",
        "nameZh": "二十四山漆木罗盘碗",
        "geometryType": "CompassBowl24Azimuth",
        "surfaceTex": "palaceDoor",
        "dimensionsSpec": "Đường kính 28 cm x Cao 11 cm; vành chia 24 cung (mỗi cung 15 độ) theo 8 Can, 12 Chi và 4 Quái",
        "explodeOffset": [
          0.8,
          2.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7A231D",
          "roughness": 0.36,
          "metalness": 0.05,
          "clearcoat": 0.35,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Vành bát sơn son khắc 24 Sơn chia vòng chân trời thành 24 phương vị chuẩn 15 độ, phối hợp sổ hải trình châm lộ để định tuyến chính xác giữa đại dương.",
        "mechanicsNoteEn": "The lacquered rim divides the horizon into 24 azimuth sectors of 15 degrees each using stems, branches, and trigrams for rutter-book course plotting."
      },
      {
        "partId": "p08-floating-magnet-needle",
        "nameVi": "Kim Từ Hóa Nổi Trên Nước Và Vòng Treo Đồng",
        "nameEn": "Floating Magnetized Needle and Bronze Gimbal Ring",
        "nameZh": "浮水磁针与青铜平衡环",
        "geometryType": "FloatingCompassNeedle",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Kim thép từ hóa dài 6,5 cm xuyên qua lõi bấc đèn nổi trên nước; vòng gimbal đồng đường kính 32 cm",
        "explodeOffset": [
          0.8,
          3.0,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#B3904F",
          "roughness": 0.32,
          "metalness": 0.88,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đệm nước và vòng treo đồng hai trục triệt tiêu độ chòng chành của con tàu giữa sóng lớn, giữ kim nam châm luôn nằm ngang ổn định chỉ hướng Bắc Nam.",
        "mechanicsNoteEn": "Water damping combined with a two-axis bronze gimbal neutralizes ship pitch and roll in heavy seas, keeping the magnetized needle level along the meridian."
      }
    ]
  },
  {
    "id": "spec3d-30-ywofeng-rocket-launcher",
    "titleVi": "Ống Phóng Hỏa Tiễn Chùm Nhất Oa Phong Thời Minh",
    "titleEn": "Ming Dynasty Yi Wo Feng Cluster Rocket Launcher",
    "titleZh": "明代一窝蜂集束火箭发射箱",
    "eraVi": "Thời Minh (thế kỷ XIV - XVII, ghi chép trong Võ Bị Chí)",
    "eraEn": "Ming Dynasty (14th - 17th century CE, documented in Wubei Zhi)",
    "dimensionsReal": "Thùng phóng lục giác dài 0,78 m x Đường kính 0,34 m chứa 32 mũi tên hỏa tiễn dài 1,15 m; tầm bắn 250 - 300 m",
    "learningHighlightVi": "Hệ thống phóng loạt 32 mũi tên thuốc phóng đen đặt trong cụm ống tre tổ ong, kích hỏa đồng thời qua một khoang ngòi chung phía sau và điều chỉnh góc tầm bằng cung răng đồng trên giá ba chân.",
    "learningHighlightEn": "A salvo launcher housing 32 black-powder rocket arrows inside a honeycomb bamboo tube cluster, ignited simultaneously via a rear master fuse chamber and aimed with a bronze elevation quadrant on a tripod stand.",
    "archSpec": {
      "roofStyle": "lathe",
      "tileKind": "bronze",
      "latheProfilePts": [
        [
          0.0,
          0.0
        ],
        [
          0.34,
          0.0
        ],
        [
          0.38,
          0.06
        ],
        [
          0.36,
          0.14
        ],
        [
          0.34,
          0.22
        ],
        [
          0.34,
          0.42
        ],
        [
          0.37,
          0.46
        ],
        [
          0.37,
          0.54
        ],
        [
          0.34,
          0.58
        ],
        [
          0.34,
          0.92
        ],
        [
          0.37,
          0.96
        ],
        [
          0.37,
          1.04
        ],
        [
          0.34,
          1.08
        ],
        [
          0.34,
          1.32
        ],
        [
          0.38,
          1.38
        ],
        [
          0.36,
          1.44
        ],
        [
          0.3,
          1.46
        ],
        [
          0.0,
          1.46
        ]
      ],
      "gearSpec": {
        "teeth": 16,
        "radius": 0.95,
        "thickness": 0.1
      }
    },
    "cameraPresets": [
      {
        "labelVi": "Toàn cảnh thùng phóng 32 ống trên giá đỡ",
        "labelEn": "32-Tube Launcher and Elevation Stand Overview",
        "pos": [
          6.8,
          4.4,
          7.6
        ],
        "target": [
          0.0,
          1.4,
          0.0
        ]
      },
      {
        "labelVi": "Tách lớp cụm 32 mũi tên thuốc phóng",
        "labelEn": "Exploded 32-Rocket Arrow Cluster",
        "pos": [
          4.2,
          3.2,
          5.4
        ],
        "target": [
          0.6,
          1.6,
          0.0
        ]
      },
      {
        "labelVi": "Cận cảnh khoang mồi lửa đồng bộ phía sau",
        "labelEn": "Rear Unified Ignition Chamber Close-Up",
        "pos": [
          -5.2,
          2.6,
          4.2
        ],
        "target": [
          -1.2,
          1.4,
          0.0
        ]
      }
    ],
    "layers": [
      {
        "partId": "p01-elevation-tripod-stand",
        "nameVi": "Giá Đỡ Ba Chân Gỗ Sồi Có Trục Xoay",
        "nameEn": "Oak Elevation Tripod and Swivel Yoke",
        "nameZh": "橡木俯仰三脚支架",
        "geometryType": "ElevationTripodStand",
        "surfaceTex": "wood",
        "dimensionsSpec": "Cao 1,18 m x Độ mở chân 1,10 m; chạc chữ U bằng gỗ sồi bọc đai sắt chịu giật",
        "explodeOffset": [
          0.0,
          -1.5,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5C4028",
          "roughness": 0.74,
          "metalness": 0.05,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Giá ba chân gập gọn giúp binh sĩ cơ động nhanh trên chiến trường hoặc thành lũy, cố định thùng phóng ổn định trước luồng khí phụt đồng loạt.",
        "mechanicsNoteEn": "The folding oak tripod allows rapid deployment on ramparts or open ground, anchoring the launcher against the backblast of simultaneous ignition."
      },
      {
        "partId": "p02-quadrant-ratchet-arc",
        "nameVi": "Cung Răng Đồng Chỉnh Góc Tầm Phóng",
        "nameEn": "Bronze Elevation Quadrant Ratchet Arc",
        "nameZh": "青铜俯仰齿弧锁",
        "geometryType": "ElevationQuadrantGear",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Bán kính cung 28 cm x 16 khấc răng khóa góc nâng từ 15 độ đến 45 độ",
        "explodeOffset": [
          0.0,
          -0.7,
          0.9
        ],
        "pbrMaterial": {
          "colorHex": "#8F7448",
          "roughness": 0.4,
          "metalness": 0.84,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Chốt khóa trượt dọc cung răng đồng cho phép ấn định nhanh góc bắn tầm xa 45 độ hoặc góc bắn phẳng sát thương đội hình kỵ binh đang tiến gần.",
        "mechanicsNoteEn": "A locking pin along the toothed bronze arc sets the elevation rapidly between a 45-degree maximum-range trajectory and lower direct-fire angles."
      },
      {
        "partId": "p03-hexagonal-wooden-box",
        "nameVi": "Thùng Phóng Lục Giác Bọc Đai Đồng Đinh Tán",
        "nameEn": "Brass-Hooped Hexagonal Wooden Launcher Box",
        "nameZh": "铜箍六棱木箭箱",
        "geometryType": "LauncherOuterCasing",
        "surfaceTex": "gateStuds",
        "dimensionsSpec": "Dài 0,78 m x Đường kính lục giác 0,34 m; vỏ gỗ sơn dầu chống ẩm kẹp 3 đai đồng",
        "explodeOffset": [
          0.0,
          0.8,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7A3424",
          "roughness": 0.6,
          "metalness": 0.28,
          "clearcoat": 0.05,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Lớp vỏ lục giác sơn dầu bảo vệ thuốc phóng bên trong khỏi mưa ẩm và giữ chặt toàn bộ bó ống phóng không bị biến dạng khi rung xóc hành quân.",
        "mechanicsNoteEn": "The oil-sealed hexagonal timber housing protects black-powder charges from rain while three bronze hoops keep the internal bundle rigid during marches."
      },
      {
        "partId": "p04-bamboo-guide-cluster",
        "nameVi": "Cụm 32 Ống Dẫn Hướng Tre Dạng Tổ Ong",
        "nameEn": "32-Cell Honeycomb Bamboo Guide Tube Cluster",
        "nameZh": "三十二孔竹制导向管束",
        "geometryType": "RocketTubeCluster",
        "surfaceTex": "wood",
        "dimensionsSpec": "32 ống tre đường kính trong 3,6 cm x Dài 0,72 m; bó chặt theo lưới tổ ong lệch góc tỏa",
        "explodeOffset": [
          0.9,
          0.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#BDA065",
          "roughness": 0.7,
          "metalness": 0.02,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Ba mươi hai ống tre xếp khít kiểu tổ ong định hướng giai đoạn tăng tốc đầu nòng, đồng thời cách ly luồng lửa giữa các mũi tên để tránh va chạm sớm.",
        "mechanicsNoteEn": "Thirty-two bamboo tubes packed in a honeycomb matrix guide initial launch acceleration and separate exhaust plumes so adjacent rockets do not collide."
      },
      {
        "partId": "p05-rocket-arrow-shafts",
        "nameVi": "Thân Mũi Tên Tre Vót Nhọn Và Cánh Lông Vũ",
        "nameEn": "Fletched Bamboo Rocket Arrow Shafts",
        "nameZh": "羽尾竹箭杆集群",
        "geometryType": "RocketArrowShafts",
        "surfaceTex": "wood",
        "dimensionsSpec": "32 thân tên tre già dài 1,15 m x Đường kính 0,9 cm; đuôi gắn 3 cánh lông ngỗng ổn định khí động",
        "explodeOffset": [
          1.8,
          0.2,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#CBB27A",
          "roughness": 0.68,
          "metalness": 0.02,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Chiều dài thân tên gấp rưỡi thùng phóng kết hợp cánh lông vũ phía đuôi giữ trọng tâm phía trước tâm áp suất khí động, giúp mũi tên bay ổn định theo đường đạn cầu vồng.",
        "mechanicsNoteEn": "Long bamboo shafts with rear goose-feather fletching keep the center of mass ahead of the aerodynamic center of pressure for stable parabolic flight."
      },
      {
        "partId": "p06-blackpowder-propellant-tubes",
        "nameVi": "Ống Giấy Nén Thuốc Phóng Đen Đầu Phun Đất Sét",
        "nameEn": "Paper Propellant Tubes with Clay Choke Nozzles",
        "nameZh": "纸筒黑火药推进器",
        "geometryType": "PropellantCylinderCluster",
        "surfaceTex": "rammedEarth",
        "dimensionsSpec": "32 ống giấy bồi 8 lớp dài 16 cm x Đường kính 2,8 cm; nút đất sét đục lỗ phun đường kính 0,8 cm",
        "explodeOffset": [
          2.4,
          0.7,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#A89376",
          "roughness": 0.85,
          "metalness": 0.02,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Hỗn hợp diêm tiêu, lưu huỳnh và than gỗ nén chặt quanh lõi rỗng hình nón cháy từ trong ra ngoài, đẩy khí nóng qua lỗ phun đất sét tạo phản lực tức thì.",
        "mechanicsNoteEn": "Compacted saltpeter, sulfur, and charcoal around a conical core burn outward, accelerating hot gas through the clay choke nozzle for instant thrust."
      },
      {
        "partId": "p07-barbed-iron-arrowheads",
        "nameVi": "Đầu Mũi Tên Sắt Rèn Xuyên Giáp Hình Lăng Trụ",
        "nameEn": "Forged Iron Armor-Piercing Arrowheads",
        "nameZh": "锻铁破甲箭头组",
        "geometryType": "IronArrowheadCluster",
        "surfaceTex": "bronze",
        "dimensionsSpec": "32 mũi sắt rèn tiết diện ba cạnh dài 7,5 cm; cân trọng lượng đồng bộ 28 g mỗi mũi",
        "explodeOffset": [
          3.2,
          0.4,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#5A5D60",
          "roughness": 0.46,
          "metalness": 0.86,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Đầu mũi sắt ba cạnh nặng tập trung động năng tại điểm tiếp xúc để xuyên giáp da hoặc giáp mảnh sắt, đồng thời tạo đối trọng cân bằng cho toàn thân hỏa tiễn.",
        "mechanicsNoteEn": "Triangular forged-iron heads concentrate kinetic energy to penetrate lamellar armor while providing the forward ballast required for flight stability."
      },
      {
        "partId": "p08-unified-fuse-manifold",
        "nameVi": "Khoang Mồi Lửa Chung Và Hệ Ngòi Cháy Đồng Bộ",
        "nameEn": "Rear Unified Ignition Manifold and Master Fuse",
        "nameZh": "后膛总药线齐发室",
        "geometryType": "IgnitionFuseManifold",
        "surfaceTex": "bronze",
        "dimensionsSpec": "Nắp hậu đồng đục khe thoát khí, kết nối 32 nhánh ngòi phụ vào 1 ngòi cháy nhanh trung tâm",
        "explodeOffset": [
          -1.8,
          0.3,
          0.0
        ],
        "pbrMaterial": {
          "colorHex": "#7A623F",
          "roughness": 0.44,
          "metalness": 0.82,
          "clearcoat": 0,
          "transparent": false,
          "opacity": 1.0
        },
        "mechanicsNoteVi": "Khi châm một ngòi tổng duy nhất, tia lửa lan đều qua buồng dẫn phía sau kích nổ cả 32 ống phóng trong vòng chưa đầy nửa giây, tạo mật độ hỏa lực áp đảo diện rộng.",
        "mechanicsNoteEn": "Lighting a single master fuse flashes across the rear manifold to ignite all 32 rocket tubes within half a second, saturating a wide target zone."
      }
    ]
  }
];
  if (typeof window !== "undefined") {
    window.CCE_V13_3D_SPECS_30 = DATA;
    window.CCE_V13_PACKS = window.CCE_V13_PACKS || {};
    window.CCE_V13_PACKS["v13-3d-specs-pack"] = {
      id: "v13-3d-specs-pack",
      version: "13.2",
      shift: "D3-C3",
      count: DATA.length,
      items: DATA
    };
  }
})();
