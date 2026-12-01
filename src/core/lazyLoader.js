// ============================================================================
// CHINESE CULTURE EXPLORER — On-Demand Route & Encyclopedia Bundle Loader
// Pre-seeds safe global data containers BEFORE app.js initializes so bundles
// stream in on demand without detaching Array/Object references.
// ============================================================================

(function () {
  "use strict";

  // Pre-seed mutable containers before core scripts read references
  var _seedArticles = (window.CCE_ARTICLES = window.CCE_ARTICLES || []);
  window.CCE_ARTICLES_EN = window.CCE_ARTICLES_EN || {};
  var _seedDict = (window.CCE_DICTIONARY = window.CCE_DICTIONARY || []);
  var _seedSurvival = (window.CCE_SURVIVAL_PACKS = window.CCE_SURVIVAL_PACKS || []);
  window.CCE_PHILOSOPHY = window.CCE_PHILOSOPHY || { schools: [], classicalTexts: [], comparisonMatrix: [] };
  window.CCE_MUSEUM = window.CCE_MUSEUM || { categories: [], culturalShowcase: [], artifacts: [], articleSupplements: {} };
  window.CCE_PAINTINGS = window.CCE_PAINTINGS || { masterpieces: [], eras: [], genres: [], comparisons: [], museums: [] };
  window.CCE_PAINTINGS_EN = window.CCE_PAINTINGS_EN || {};
  window.CCE_DESTINATIONS_ATLAS = window.CCE_DESTINATIONS_ATLAS || { hubs: [], corridors: [] };
  window.CCE_DESTINATIONS_ATLAS_EN = window.CCE_DESTINATIONS_ATLAS_EN || {};
  var _seedIntel = (window.CCE_INTELLIGENCE = window.CCE_INTELLIGENCE || {});
  var _seedComp = (window.CCE_COMPENDIA = window.CCE_COMPENDIA || {});
  window.CCE_MUSEUM_199_COMPLETE_ARCHIVE = window.CCE_MUSEUM_199_COMPLETE_ARCHIVE || {};
  window.CCE_QUOCHOA_72_DEEP_DOSSIERS = window.CCE_QUOCHOA_72_DEEP_DOSSIERS || {};
  window.CCE_PROVINCES_34_MASTER_ATLAS = window.CCE_PROVINCES_34_MASTER_ATLAS || {};
  window.CCE_MASTER_QUIZ_830 = window.CCE_MASTER_QUIZ_830 || [];
  window.CCE_STUDY_PATHS_12 = window.CCE_STUDY_PATHS_12 || [];

  var BUNDLES = {
    "dictionary-base-pack": [
      "src/data/dictionaryData.js",
      "src/data/dictionaryExpansionBatch2026.js"
    ],
    "compendia-intel-pack": [
      "src/data/intelligenceAuditData.js",
      "src/data/compendiaData.js",
      "src/data/compendiaArticles.js"
    ],
    "regions-batches-pack": [
      "src/data/regionsProvincesBatch1.js",
      "src/data/regionsProvincesBatch2.js",
      "src/data/regionsProvincesBatch3.js",
      "src/data/destinationsDeepAtlas2026.js",
      "src/data/regionsExpansionBatch2026.js",
      "src/data/provincesReadiness2026.js",
      "src/data/provincesVisualsMap2026.js"
    ],
    "articles-deep-batches-pack": [
      "src/data/articlesMonographsPart1.js",
      "src/data/articlesMonographsPart2.js",
      "src/data/articlesDepthEnrichmentBatch1.js",
      "src/data/articlesDepthEnrichmentBatch2.js",
      "src/data/articlesDepthEnrichmentBatch3.js",
      "src/data/hotspotsAndMetadataUpgradeBatch1.js",
      "src/data/hotspotsAndMetadataUpgradeBatch2.js",
      "src/data/articlesExpansionBatch2026.js",
      "src/data/classicsExpansionBatch2026.js",
      "src/data/museumExpansionBatch2026.js",
      "src/data/curatorialAndMatrices2026.js",
      "src/data/paintingsCuratorial2026.js",
      "src/data/uniformDepthAndEn2026.js",
      "src/data/editorialMediaPack2026.js"
    ],
    "subpage-ui-pack": [
      "src/components/interactiveLabs2026.js",
      "src/components/labsExpansionPart2_2026.js",
      "src/components/v3WaveModules.js",
      "src/components/galleryReaderV3.js",
      "src/components/hanziStrokePad.js",
      "src/components/learningLabV3.js",
      "src/components/v3Wave5Modules.js",
      "src/components/pentatonicStudio.js",
      "src/components/presentationMode.js",
      "src/components/civilizationAtlas.js",
      "src/components/v4UXEnhancements.js",
      "src/components/travelUXHub.js",
      "src/components/v4KnowledgeHub.js",
      "src/components/trilingualTradeStudio.js",
      "src/components/v9HomeExperience.js",
      "src/components/v9VisualDiscovery.js",
      "src/components/v9HandscrollViewer.js",
      "src/components/v9SplitAtlas.js",
      "src/components/v9ScrollytellingReader.js",
      "src/components/v9DataStories.js",
      "src/views/v13MasterViews.js"
    ],
    "v5-v8-core-pack": [
      "src/data/v5/laozihaoBrandsV5.js",
      "src/data/v5/laozihaoBrandsExpandedV5.js",
      "src/data/v5/courseLessonsV5.js",
      "src/data/v5/hskEssaysV5.js",
      "src/data/v5/wuxingCasebookV5.js",
      "src/data/v5/supplyChainCasesV5.js",
      "src/data/v5/quizMasteryV5.js",
      "src/data/v5/v5DeepEnrichmentLayer.js",
      "src/components/laozihaoPavilionV5.js",
      "src/components/v5CourseAcademy.js",
      "src/data/v6/v6EncyclopediaAndVisuals.js",
      "src/data/v7/v7CompleteEncyclopedia.js",
      "src/data/v8/V8_Pack1.js",
      "src/data/v8/V8_Pack2.js",
      "src/data/v8/V8_Pack3.js",
      "src/data/v8/V8_Pack4.js",
      "src/data/v8/V8_Pack5.js",
      "src/data/v8/V8_Pack6.js",
      "src/data/v8/V8_Pack7.js",
      "src/data/v8/V8_Pack8.js",
      "src/data/v8/v8MasterBridge.js",
      "src/components/v6VisualAcademyStudios.js",
      "src/components/v8EncyclopediaStudios.js"
    ],
    "v104-monographs-pack": [
      "src/data/cce_v10_upgrade/cceV10Monographs294Bundle.js"
    ],
    "v104-mono-shard-1": [
      "src/data/cce_v10_upgrade/cceV10MonographsShard1.js"
    ],
    "v104-mono-shard-2": [
      "src/data/cce_v10_upgrade/cceV10MonographsShard2.js"
    ],
    "v104-mono-shard-3": [
      "src/data/cce_v10_upgrade/cceV10MonographsShard3.js"
    ],
    "v104-mono-shard-4": [
      "src/data/cce_v10_upgrade/cceV10MonographsShard4.js"
    ],
    "v104-mono-shard-5": [
      "src/data/cce_v10_upgrade/cceV10MonographsShard5.js"
    ],
    "v13-mono-6a": [
      "src/data/cce_v10_upgrade/cceV10MonographsShard6a.js"
    ],
    "v13-mono-6b": [
      "src/data/cce_v10_upgrade/cceV10MonographsShard6b.js"
    ],
    "v13-mono-6c": [
      "src/data/cce_v10_upgrade/cceV10MonographsShard6c.js"
    ],
    "v13-unesco-pack": [
      "src/data/v13/v13UnescoWorldHeritage59.js"
    ],
    "v13-cities-pack": [
      "src/data/v13/v13HistoricCities64.js"
    ],
    "v13-dialogues-pack": [
      "src/data/v13/v13FieldDialogues420.js"
    ],
    "v13-paintings-pack": [
      "src/data/v13/v13QuocHoaExpansion88.js"
    ],
    "v13-relics-pack": [
      "src/data/v13/v13MuseumRelicsExpansion120.js"
    ],
    "v13-3d-specs-pack": [
      "src/data/v13/v13Procedural3DSpecs30.js",
      "src/data/v13/v13Arch3DBlueprints32.js",
      "src/data/v13/v13Relic3DBlueprints40.js",
      "src/components/3d/v13ParametricStudio3D.js"
    ],
    "v13-lit-pack": [
      "src/data/v13/v13LiteratureAndPoetryCorpus.js"
    ],
    "v13-paleo-pack": [
      "src/data/v13/v13PaleographyAndChengyu620.js"
    ],
    "v13-tcm-arts-pack": [
      "src/data/v13/v13TcmMateriaAndArts.js"
    ],
    "v13-b2b-pack": [
      "src/data/v13/v13B2BVerticalSectors16.js"
    ],
    "v13-academy-pack": [
      "src/data/v13/v13Academy60AndHsk100.js"
    ],
    "v13-quiz1000-pack": [
      "src/data/v13/v13Quiz1000AndCritique.js"
    ],
    "v13-sinosphere-pack": [
      "src/data/v13/v13SinosphereAtlas.js"
    ],
    "v13-cartography-pack": [
      "src/data/v13/v13HistoricalCartography64.js"
    ],
    "v13-epigraphy-pack": [
      "src/data/v13/v13EpigraphyAndOpera120.js"
    ],
    "v13-graph-tracks-pack": [
      "src/data/v13/v13KnowledgeGraphAndTracks.js",
      "src/data/v13/v13MasterRegistryFull.js"
    ],
    "v12-home-curatorial-pack": [
      "src/data/v12/v12CuratedChaptersData.js",
      "src/data/v12/v12CuratorialHotspotsData.js"
    ],
    "v12-field-atlas-pack": [
      "src/data/v12/v12FieldAtlas12306Data.js",
      "src/data/v12/v12LexiconCulinaryAndSynchronyData.js"
    ],
    "v12-3d-explode-pack": [
      "src/data/v12/v12Procedural3DSpecs.js",
      "src/components/3d/v12ProceduralExplode3D.js"
    ],
    "v12-b2b-quiz-pack": [
      "src/data/v12/v12B2BAndQuizExpansion.js",
      "src/data/v12/v12LaozihaoAndIchMasterData.js"
    ],
    "v12-classics-cosmology-pack": [
      "src/data/v12/v12ClassicalAndHanNomCorpus.js",
      "src/data/v12/v12CosmologyYijingAndAcademyData.js"
    ],
    "v104-live108-patches": [
      "src/data/cce_v10_upgrade/cceV10Live108Patches.js"
    ],
    "v104-museum-pack": [
      "src/data/cce_v10_upgrade/cceV10Museum199Bundle.js"
    ],
    "v104-paintings-pack": [
      "src/data/cce_v10_upgrade/cceV10QuocHoa72Bundle.js"
    ],
    "v104-provinces-pack": [
      "src/data/cce_v10_upgrade/cceV10Provinces34AtlasBundle.js"
    ],
    "v104-quiz-pack": [
      "src/data/cce_v10_upgrade/cceV10Quiz830AndIndexesBundle.js"
    ],
    "3d-pack": [
      "src/vendor/three.min.js",
      "src/components/forbiddenCity3D.js",
      "src/components/artifacts3DStudio.js"
    ],
    "3d-studio-ext-pack": [
      "src/components/china3DMap.js",
      "src/components/3d/dougongJoinery3D.js",
      "src/components/3d/vernacular3DStudio.js",
      "src/components/3d/euChinaLogistics3D.js",
      "src/components/3d/hydraulic3DStudio.js",
      "src/components/3d/armillary3DStudio.js",
      "src/components/3d/artifacts3DExtra.js",
      "src/components/3d/v6HeritageStudios3D.js",
      "src/components/3d/v7Masterpieces3D.js",
      "src/components/3d/v8InteractiveStudios3D.js",
      "src/components/3d/cceV10Unified3DStudio72.js",
      "src/components/3d/studioHub3D.js"
    ],
    "en-pack": [
      "src/data/articlesEnData.js",
      "src/data/enParityPhilCustomsBiz2026.js",
      "src/data/enParityMuseum2026.js",
      "src/data/enParityPaintings2026.js",
      "src/data/enParityRegionsHistory2026.js",
      "src/data/coreModulesEnParity2026.js",
      "src/data/v3/enParityArticlesV3_Part1a.js",
      "src/data/v3/enParityArticlesV3_Part1b.js",
      "src/data/v3/enParityArticlesV3_Part2a.js",
      "src/data/v3/enParityArticlesV3_Part2b.js",
      "src/data/v3/enParityArticlesV3_Part3a.js",
      "src/data/v3/enParityArticlesV3_Part3b.js",
      "src/data/v3/enParityArticlesV3_Part4.js",
      "src/data/v3/enParityArticlesV3_Part5a.js",
      "src/data/v3/enParityArticlesV3_Part5b.js",
      "src/data/v3/enParityPaintingsV3.js",
      "src/data/v3/enParityMuseumV3.js",
      "src/data/v3/enParityClassicsV3.js",
      "src/data/v3/enParityComprehensionV3_p1.js",
      "src/data/v3/enParityComprehensionV3_p2.js",
      "src/data/v3/enParityCustomsV3.js"
    ],
    "zh-i18n-pack": [
      "src/data/v3/uiI18nZh2026.js"
    ],
    "articles-v3-pack": [
      "src/data/v3/articlesExpansionV3_Part1a.js",
      "src/data/v3/articlesExpansionV3_Part1b.js",
      "src/data/v3/articlesExpansionV3_Part2a.js",
      "src/data/v3/articlesExpansionV3_Part2b.js",
      "src/data/v3/articlesExpansionV3_Part3a.js",
      "src/data/v3/articlesExpansionV3_Part3b.js",
      "src/data/v3/articlesExpansionV3_Part4.js",
      "src/data/v3/articlesExpansionV3_Part5a.js",
      "src/data/v3/articlesExpansionV3_Part5b.js",
      "src/data/v3/articlesDepthEnrichmentBatch3_p1.js",
      "src/data/v3/articlesDepthEnrichmentBatch3_p2.js",
      "src/data/v3/articleComprehensionV3_p1.js",
      "src/data/v3/articleComprehensionV3_p2.js",
      "src/data/crossLinkGraph2026.js"
    ],
    "regions-deep-pack": [
      "src/data/v3/destinationsDeepAtlasPart2_3a.js",
      "src/data/v3/destinationsDeepAtlasPart2_3b.js",
      "src/data/v3/destinationsDeepAtlasPart2_3c.js",
      "src/data/crossLinkGraph2026.js"
    ],
    "paintings-pack": [
      "src/data/v3/paintingsExpansionV3.js"
    ],
    "museum-classics-v3-pack": [
      "src/data/museumExpansionBatch2026.js",
      "src/data/v3/museumExpansionV3.js",
      "src/data/v3/classicsExpansionV3.js",
      "src/data/v3/customsExpansionV3.js",
      "src/data/v3/conceptPairs2026_a.js",
      "src/data/v3/conceptPairs2026_b.js",
      "src/data/v3/guidedTracks2026.js"
    ],
    "dictionary-pack": [
      "src/data/v3/dictionaryExpansionV3_p1.js",
      "src/data/v3/dictionaryExpansionV3_p2.js",
      "src/data/v3/survivalPacksExpansionV3.js",
      "src/data/v3/quizArenaBank2026.js"
    ],
    "history-biz-v3-pack": [
      "src/data/v3/historySyncV3.js",
      "src/data/v3/falseFriendsV3.js",
      "src/data/v3/bizExpansionV3.js"
    ],
    "v4-knowledge-pack": [
      "src/data/v4/unescoHeritageEncyclopediaV4.js",
      "src/data/v4/literatureOperaArtsV4.js",
      "src/data/v4/scienceTeaMedicineFoodV4.js",
      "src/data/v4/sinoVietModernChinaV4.js",
      "src/data/v4/politicsEconHskTcmStudyV4.js",
      "src/data/v4/knowledgeGraphV4.js",
      "src/data/v4/quizArenaV4.js"
    ],
    "v4-trilingual-pack": [
      "src/data/v4/tradeTrilingualBridgeV4.js"
    ]
  };

  var _loadedScripts = {};
  var _bundlePromises = {};
  var _activeBundles = {};
  var _listeners = [];

  function isArticleStub(art) {
    if (!art) return true;
    return Boolean(art._v104Stub || art._v23Stub || !Array.isArray(art.mainContent) || art.mainContent.length === 0);
  }

  function reconcileGlobalRefs() {
    var i, j, art;
    if (window.CCE_ARTICLES !== _seedArticles && Array.isArray(window.CCE_ARTICLES)) {
      if (_seedArticles.length === 0) {
        // Adopt the pre-populated bootstrap array (captured by app.js) instead of detaching it
        _seedArticles = window.CCE_ARTICLES;
      } else {
        Array.prototype.push.apply(_seedArticles, window.CCE_ARTICLES);
        window.CCE_ARTICLES = _seedArticles;
      }
    }
    // Ingest V13 monograph shards (#331-#480) before stub replacement loop
    var v13ShardKeys = ["CCE_V10_MONOGRAPHS_SHARD6A", "CCE_V10_MONOGRAPHS_SHARD6B", "CCE_V10_MONOGRAPHS_SHARD6C"];
    for (var sk = 0; sk < v13ShardKeys.length; sk++) {
      var shArr = window[v13ShardKeys[sk]];
      if (Array.isArray(shArr) && shArr.length) {
        Array.prototype.push.apply(_seedArticles, shArr);
      }
    }
    // Deduplicate _seedArticles in-place so full monographs cleanly replace _v104Stub / _v23Stub entries
    var bestIdx = Object.create(null);
    var writeIdx = 0;
    for (i = 0; i < _seedArticles.length; i++) {
      art = _seedArticles[i];
      if (!art || !art.id) continue;
      if (Object.prototype.hasOwnProperty.call(bestIdx, art.id)) {
        var prevIdx = bestIdx[art.id];
        var prev = _seedArticles[prevIdx];
        var prevStub = isArticleStub(prev);
        var curStub = isArticleStub(art);
        if (prevStub && !curStub) {
          _seedArticles[prevIdx] = art;
        }
        continue;
      }
      bestIdx[art.id] = writeIdx;
      _seedArticles[writeIdx++] = art;
    }
    if (writeIdx < _seedArticles.length) {
      _seedArticles.length = writeIdx;
    }

    if (window.CCE_DICTIONARY !== _seedDict && Array.isArray(window.CCE_DICTIONARY)) {
      if (_seedDict.length === 0) {
        _seedDict = window.CCE_DICTIONARY;
      } else {
        var seenIds = Object.create(null);
        for (i = 0; i < _seedDict.length; i++) {
          if (_seedDict[i] && _seedDict[i].id) seenIds[_seedDict[i].id] = true;
        }
        for (j = 0; j < window.CCE_DICTIONARY.length; j++) {
          var d = window.CCE_DICTIONARY[j];
          if (!d || (d.id && seenIds[d.id])) continue;
          if (d.id) seenIds[d.id] = true;
          _seedDict.push(d);
        }
        window.CCE_DICTIONARY = _seedDict;
      }
    }

    // Merge V12 Lexicon 120 into CCE_DICTIONARY idempotently (even if later packs re-seeded)
    if (window.CCE_V12_LEXICON_CULINARY_SYNC && Array.isArray(window.CCE_V12_LEXICON_CULINARY_SYNC.lexicon120)) {
      var dictTarget = Array.isArray(window.CCE_DICTIONARY) ? window.CCE_DICTIONARY : _seedDict;
      var dictSeen = Object.create(null);
      for (i = 0; i < dictTarget.length; i++) {
        if (dictTarget[i]) {
          if (dictTarget[i].id) dictSeen[dictTarget[i].id] = true;
          if (dictTarget[i].hanzi) dictSeen["hz:" + dictTarget[i].hanzi] = true;
        }
      }
      var lexList = window.CCE_V12_LEXICON_CULINARY_SYNC.lexicon120;
      for (j = 0; j < lexList.length; j++) {
        var lx = lexList[j];
        if (!lx || !lx.hanzi || dictSeen[lx.id] || dictSeen["hz:" + lx.hanzi]) continue;
        dictSeen[lx.id] = true;
        dictSeen["hz:" + lx.hanzi] = true;
        dictTarget.push({
          id: lx.id,
          hanzi: lx.hanzi,
          traditional: lx.traditionalZh || lx.hanzi,
          pinyin: lx.pinyin || "",
          hanViet: lx.hanViet || "",
          level: "HSK 7-9 / Văn ngôn",
          topicTag: lx.liushuCategory || "Văn hiến 4 tầng tự dạng",
          vietnamese: lx.meaningVi || "",
          english: lx.meaningEn || "",
          context: lx.sinoVietNuanceVi || "",
          mnemonic: lx.sinoVietNuanceVi || "",
          liushuCategory: lx.liushuCategory || "",
          radical: lx.radical || "",
          strokes: lx.strokes || 0,
          scriptEvolution4: lx.scriptEvolution4 || null,
          examples: lx.exampleZh ? [{ zh: lx.exampleZh, vi: lx.exampleVi || "", en: lx.exampleEn || "" }] : []
        });
      }
    }

    // Merge V12 170 MCQs (#831-#1000) into CCE_MASTER_QUIZ_830 idempotently (re-applies even after cceV10Quiz830 overwrites)
    if (window.CCE_V12_B2B_QUIZ && Array.isArray(window.CCE_V12_B2B_QUIZ.quiz170)) {
      window.CCE_MASTER_QUIZ_830 = Array.isArray(window.CCE_MASTER_QUIZ_830) ? window.CCE_MASTER_QUIZ_830 : [];
      var qSeen = Object.create(null);
      for (i = 0; i < window.CCE_MASTER_QUIZ_830.length; i++) {
        if (window.CCE_MASTER_QUIZ_830[i] && window.CCE_MASTER_QUIZ_830[i].id) qSeen[window.CCE_MASTER_QUIZ_830[i].id] = true;
      }
      var pillarNames = {
        history: "V12 History",
        philosophy: "V12 Philosophy",
        museum: "V12 Museum & Art",
        field: "V12 Field Atlas",
        business: "V12 B2B & Sino-Viet"
      };
      var q170 = window.CCE_V12_B2B_QUIZ.quiz170;
      for (j = 0; j < q170.length; j++) {
        var qx = q170[j];
        if (!qx || !qx.id || qSeen[qx.id]) continue;
        qSeen[qx.id] = true;
        window.CCE_MASTER_QUIZ_830.push({
          id: qx.id,
          pack: qx.pack || pillarNames[qx.pillar] || "Tổng hợp Bách khoa & Đông Á",
          monographId: qx.monographId || "",
          topicVi: qx.topicVi || "",
          topicEn: qx.topicEn || "",
          qVi: qx.qVi || "",
          qEn: qx.qEn || "",
          optionsVi: qx.optionsVi || [],
          optionsEn: qx.optionsEn || [],
          correctIndex: typeof qx.correctIndex === "number" ? qx.correctIndex : Number(qx.answerIdx || 0),
          explanationVi: qx.explanationVi || "",
          explanationEn: qx.explanationEn || ""
        });
      }
    }

    // Merge V13 1,000 MCQs (#1001-#2000) into CCE_MASTER_QUIZ_830 idempotently
    if (window.CCE_V13_QUIZ_1000 && Array.isArray(window.CCE_V13_QUIZ_1000.mcqs)) {
      window.CCE_MASTER_QUIZ_830 = Array.isArray(window.CCE_MASTER_QUIZ_830) ? window.CCE_MASTER_QUIZ_830 : [];
      var qSeen13 = Object.create(null);
      for (i = 0; i < window.CCE_MASTER_QUIZ_830.length; i++) {
        if (window.CCE_MASTER_QUIZ_830[i] && window.CCE_MASTER_QUIZ_830[i].id) qSeen13[window.CCE_MASTER_QUIZ_830[i].id] = true;
      }
      var v13PillarMap = {
        history: "Chế độ & Lịch sử Triều đại",
        philosophy: "Triết học, Đạo – Nho – Thiền",
        arts: "Mỹ thuật, Kiến trúc & Thủ công",
        museum: "Bảo tàng, Di sản & Khoa kỹ",
        regions: "Địa văn hóa, Trà thực & Thực địa",
        cuisine: "Địa văn hóa, Trà thực & Thực địa",
        sino_viet: "Đối chiếu Văn hóa Việt – Trung",
        business: "Thương mại ACFTA 3.0 & Logistics"
      };
      var q1000 = window.CCE_V13_QUIZ_1000.mcqs;
      for (j = 0; j < q1000.length; j++) {
        var q13 = q1000[j];
        if (!q13 || !q13.id || qSeen13[q13.id]) continue;
        qSeen13[q13.id] = true;
        window.CCE_MASTER_QUIZ_830.push({
          id: q13.id,
          pack: v13PillarMap[q13.pillar] || q13.pack || "Khảo cứu Bách khoa Mở rộng",
          monographId: q13.monographId || "",
          topicVi: q13.topicVi || "",
          topicEn: q13.topicEn || "",
          qVi: q13.qVi || "",
          qEn: q13.qEn || "",
          optionsVi: q13.optionsVi || [],
          optionsEn: q13.optionsEn || [],
          correctIndex: typeof q13.correctIndex === "number" ? q13.correctIndex : Number(q13.answerIdx || 0),
          explanationVi: q13.explanationVi || "",
          explanationEn: q13.explanationEn || ""
        });
      }
    }

    // Merge V13 400 Paleography Hanzi into CCE_DICTIONARY idempotently
    if (window.CCE_V13_PALEOGRAPHY && Array.isArray(window.CCE_V13_PALEOGRAPHY.hanziPaleography)) {
      var dictTarget13 = Array.isArray(window.CCE_DICTIONARY) ? window.CCE_DICTIONARY : _seedDict;
      var dSeen13 = Object.create(null);
      for (i = 0; i < dictTarget13.length; i++) {
        if (dictTarget13[i]) {
          if (dictTarget13[i].id) dSeen13[dictTarget13[i].id] = true;
          if (dictTarget13[i].hanzi) dSeen13["hz:" + dictTarget13[i].hanzi] = true;
        }
      }
      var palList = window.CCE_V13_PALEOGRAPHY.hanziPaleography;
      for (j = 0; j < palList.length; j++) {
        var pl = palList[j];
        if (!pl || !pl.hanzi || dSeen13[pl.id] || dSeen13["hz:" + pl.hanzi]) continue;
        dSeen13[pl.id] = true;
        dSeen13["hz:" + pl.hanzi] = true;
        dictTarget13.push({
          id: pl.id,
          hanzi: pl.hanzi,
          traditional: pl.traditionalZh || pl.hanzi,
          pinyin: pl.pinyin || "",
          hanViet: pl.hanViet || "",
          level: "Cổ văn tự · " + (pl.domain || "Lục thư"),
          topicTag: pl.liushuCategory || pl.domain || "Cổ văn tự",
          vietnamese: pl.meaningVi || "",
          english: pl.meaningEn || "",
          context: pl.radicalBreakdown || "",
          mnemonic: pl.etymologyEvolutionVi || "",
          liushuCategory: pl.liushuCategory || ""
        });
      }
    }

    if (window.CCE_SURVIVAL_PACKS !== _seedSurvival && Array.isArray(window.CCE_SURVIVAL_PACKS)) {
      if (_seedSurvival.length === 0) {
        _seedSurvival = window.CCE_SURVIVAL_PACKS;
      } else {
        var existPack = Object.create(null);
        for (var p = 0; p < _seedSurvival.length; p++) {
          if (_seedSurvival[p] && _seedSurvival[p].id) existPack[_seedSurvival[p].id] = true;
        }
        for (var q = 0; q < window.CCE_SURVIVAL_PACKS.length; q++) {
          var sp = window.CCE_SURVIVAL_PACKS[q];
          if (!sp || (sp.id && existPack[sp.id])) continue;
          _seedSurvival.push(sp);
        }
        window.CCE_SURVIVAL_PACKS = _seedSurvival;
      }
    }
    if (window.CCE_INTELLIGENCE && window.CCE_INTELLIGENCE !== _seedIntel) {
      Object.assign(_seedIntel, window.CCE_INTELLIGENCE);
      window.CCE_INTELLIGENCE = _seedIntel;
    }
    if (window.CCE_COMPENDIA && window.CCE_COMPENDIA !== _seedComp) {
      Object.assign(_seedComp, window.CCE_COMPENDIA);
      window.CCE_COMPENDIA = _seedComp;
    }

    // Merge V13 +88 National Paintings into CCE_PAINTINGS.masterpieces in-place (72 -> 160)
    if (Array.isArray(window.CCE_V13_PAINTINGS_88) && window.CCE_V13_PAINTINGS_88.length) {
      window.CCE_PAINTINGS = window.CCE_PAINTINGS || { masterpieces: [], eras: [], genres: [], comparisons: [], museums: [] };
      if (!Array.isArray(window.CCE_PAINTINGS.masterpieces)) window.CCE_PAINTINGS.masterpieces = [];
      var pTarget = window.CCE_PAINTINGS.masterpieces;
      var pSeen = Object.create(null);
      var pTitleImg = Object.create(null);
      var normZhKey = function (s) {
        return String(s || "").replace(/[《》()（）\s·、，。]/g, "");
      };
      for (i = 0; i < pTarget.length; i++) {
        var pe = pTarget[i];
        if (!pe || !pe.id) continue;
        pSeen[pe.id] = true;
        if (pe.titleZh && pe.image) pTitleImg[normZhKey(pe.titleZh)] = pe.image;
      }
      var P88_EXACT_IMG = {
        "五牛图": "assets/images/paintings/55_wuniu_tu.jpg",
        "照夜白图": "assets/images/paintings/56_zhaoye_bai_tu.jpg",
        "江行初雪图": "assets/images/paintings/57_jiangxing_chuxue_tu.jpg",
        "听琴图": "assets/images/paintings/58_tingqin_tu.jpg",
        "寒江独钓图": "assets/images/paintings/59_hanjiang_dudiao_tu.jpg",
        "九龙图": "assets/images/paintings/60_jiulong_tu.jpg",
        "溪山清远图": "assets/images/paintings/61_xishan_qingyuan_tu.jpg",
        "墨兰图": "assets/images/paintings/62_molan_tu.jpg",
        "秋郊饮马图": "assets/images/paintings/63_qiujiao_yinma_tu.jpg",
        "渔父图": "assets/images/paintings/64_yufu_tu.jpg",
        "墨梅图": "assets/images/paintings/65_momei_tu.jpg",
        "桃源仙境图": "assets/images/paintings/66_taohuayuan_tu.jpg",
        "松隐访友图": "assets/images/paintings/67_songyin_fangyou_tu.jpg",
        "荷花水鸟图": "assets/images/paintings/68_hehua_shuiqin_tu.jpg",
        "兰竹石图": "assets/images/paintings/69_zhushi_zhengbanqiao.jpg",
        "黄山图册": "assets/images/paintings/70_huangshan_tu_meiqing.jpg",
        "百骏图": "assets/images/paintings/71_bajun_tu_langshining.jpg",
        "姑苏繁华图": "assets/images/paintings/72_gusu_fanhua_tu.jpg",
        "康熙南巡图第三卷": "assets/images/paintings/44_kangxi_nanxun.jpg",
        "康熙南巡图": "assets/images/paintings/44_kangxi_nanxun.jpg",
        "江山如此多娇画稿": "assets/images/paintings/53_jiangshan_duojiao.jpg",
        "愚公移山": "assets/images/paintings/50_benma_tu.jpg",
        "墨虾螃蟹六帧连环图": "assets/images/paintings/49_moxia_tu.jpg",
        "长江万里图": "assets/images/paintings/51_lushan_tu_daqian.jpg"
      };
      var resolveV13PaintingMeta = function (vp) {
        var dynStr = String(vp.dynasty || "");
        var txt = (String(vp.titleVi || "") + " " + String(vp.titleEn || "") + " " + String(vp.titleZh || "") + " " + String(vp.inkTechnique || "")).toLowerCase();
        var eraId = "song";
        if (/đông tấn|bắc ngụy|ngụy|tấn|đức/i.test(dynStr) && !/đường/i.test(dynStr)) eraId = "weijin";
        else if (/tùy|đường|nam đường/i.test(dynStr)) eraId = "suitang";
        else if (/tống/i.test(dynStr) && !/nguyên/i.test(dynStr)) eraId = "song";
        else if (/nguyên/i.test(dynStr)) eraId = "yuan";
        else if (/minh/i.test(dynStr)) eraId = "ming";
        else if (/thanh/i.test(dynStr) && !/dân quốc/i.test(dynStr)) eraId = "qing";
        else if (/cận hiện đại|dân quốc|thế kỷ xx/i.test(dynStr)) eraId = "modern";

        var genreId = "landscape";
        var genreVi = "Sơn thủy họa";
        var genreEn = "Landscape Painting";
        if (/bích họa|hang 257|hang 220|vĩnh lạc|pháp hải|tam thanh/i.test(txt)) {
          genreId = "figure"; genreVi = "Bích họa & Nhân vật cổ điển"; genreEn = "Classical Mural & Figure Painting";
        } else if (/sĩ nữ|đế vương|nữ sử|lạc thần|hàn hy tải|văn cơ|tiên nhân|quần tiên|sản nghiệp|xuất du|đại duyệt|phục sinh|tây viên|huệ sơn|chúc thọ|thái vi/i.test(txt)) {
          genreId = "figure"; genreVi = "Nhân vật họa"; genreEn = "Figure Painting";
        } else if (/hạc|kê|hoa điểu|mặc mai|bồ đào|trúc|lan|hà hoa|tôm cua|hồ lô|hoa quả|tùng thạch|lục thị|lão tùng/i.test(txt)) {
          genreId = "flower-bird"; genreVi = "Hoa điểu họa"; genreEn = "Bird-and-Flower Painting";
        } else if (/nam tuần|hoàng đế|cung|lâu các|xuân hiểu/i.test(txt)) {
          genreId = "court"; genreVi = "Cung đình hội họa"; genreEn = "Imperial Court Painting";
        } else if (/bát mặc|túy tượng|quỷ thú|khổ qua|thủy mặc|mặc/i.test(txt)) {
          genreId = "freehand"; genreVi = "Tả ý thủy mặc"; genreEn = "Freehand Ink-Wash";
        }

        var nZh = normZhKey(vp.titleZh);
        var img = pTitleImg[nZh] || P88_EXACT_IMG[nZh];
        if (!img) {
          if (/đôn hoàng|bích họa|hang 257|hang 220|vĩnh lạc|pháp hải/i.test(txt)) img = "assets/images/articles_v8/dunhuang-nine-story.jpg";
          else if (/hàng hải|canh chức|tràng giang/i.test(txt)) img = "assets/images/paintings/21_qingming_shanghe.jpg";
          else if (/ngựa|bách tuấn|mã|chiếu dạ/i.test(txt)) img = "assets/images/paintings/71_bajun_tu_langshining.jpg";
          else if (/trúc|lan|mai|hoa điểu|tùng|hồ lô|quả/i.test(txt)) img = eraId === "qing" ? "assets/images/paintings/69_zhushi_zhengbanqiao.jpg" : (eraId === "ming" ? "assets/images/paintings/41_mo_putao.jpg" : "assets/images/paintings/47_kongque_zhushi.jpg");
          else if (/hà hoa|sen|thủy điểu|hạc|chim/i.test(txt)) img = "assets/images/paintings/68_hehua_shuiqin_tu.jpg";
          else if (/lâu các|nam tuần|hán cung|đại duyệt|cung/i.test(txt)) img = "assets/images/paintings/39_hangong_chunxiao.jpg";
          else if (/sĩ nữ|mỹ nhân|hoàn phiến|tiên|nữ|văn cơ|tây viên|xuất du/i.test(txt)) img = "assets/images/paintings/11_huishan_shinv_tu.jpg";
          else if (/ngư phủ|thủy thôn|khê sơn|giang sơn|lư sơn|hoàng sơn|phú xuân|thanh biện|tuyết sơn|đan hà|hoa hạ|tầm sơn|tĩnh ngọa|đông trang|bột hải|thủy đồ|tứ cảnh/i.test(txt)) {
            if (eraId === "song") img = "assets/images/paintings/19_zao_chun_tu.jpg";
            else if (eraId === "yuan") img = "assets/images/paintings/32_fuchun_shanju.jpg";
            else if (eraId === "ming") img = "assets/images/paintings/36_lushan_gao.jpg";
            else if (eraId === "qing") img = "assets/images/paintings/43_luomu_qiuse.jpg";
            else img = "assets/images/paintings/54_wanshan_hongbian.jpg";
          } else {
            img = "assets/images/paintings/22_qianli_jiangshan.jpg";
          }
        }
        return { eraId: eraId, genreId: genreId, genreVi: genreVi, genreEn: genreEn, img: img };
      };

      for (j = 0; j < window.CCE_V13_PAINTINGS_88.length; j++) {
        var vp = window.CCE_V13_PAINTINGS_88[j];
        if (!vp || !vp.id || pSeen[vp.id]) continue;
        pSeen[vp.id] = true;
        var pm = resolveV13PaintingMeta(vp);
        var tbVi = (vp.tombstone && vp.tombstone.vi) || "";
        var tbEn = (vp.tombstone && vp.tombstone.en) || tbVi;
        var bwVi = (vp.brushworkAnatomy && vp.brushworkAnatomy.vi) || "";
        var bwEn = (vp.brushworkAnatomy && vp.brushworkAnatomy.en) || bwVi;
        var seals = Array.isArray(vp.sealsAndColophons) ? vp.sealsAndColophons : [];
        var leadSeal = seals[0] || { textZh: vp.titleZh || "", pinyin: "", ownerVi: vp.artistVi || "Giám định Bảo tàng", noteEn: tbEn };
        var sealListVi = seals.map(function (s) { return s.textZh + " (" + (s.ownerVi || "") + "): " + (s.noteEn || ""); }).join("; ");
        var hsList = (Array.isArray(vp.zoomHotspots) ? vp.zoomHotspots : []).map(function (h) {
          return {
            x: Number(h.xPct) || 50,
            y: Number(h.yPct) || 50,
            titleVi: h.titleVi || vp.titleVi,
            titleEn: h.titleEn || vp.titleEn,
            titleZh: vp.titleZh || "",
            detail: h.noteVi || "",
            detailEn: h.noteEn || h.noteVi || "",
            category: "Điểm nhấn kiệt tác",
            categoryEn: "Masterpiece Detail"
          };
        });
        var matText = (vp.medium === "silk" ? "Thiết sắc trên lụa (绢本设色)" : "Thủy mặc / Thiết sắc trên giấy (纸本水墨设色)") + (vp.inkTechnique ? " — " + vp.inkTechnique : "");
        var matTextEn = (vp.medium === "silk" ? "Pigment & ink on silk" : "Ink & mineral pigment on paper") + (vp.inkTechnique ? " — " + vp.inkTechnique : "");
        pTarget.push({
          id: vp.id,
          indexNum: vp.indexNum,
          titleZh: vp.titleZh || "",
          pinyin: vp.artistPinyin || "",
          titleEn: vp.titleEn || vp.titleVi,
          titleVi: vp.titleVi || vp.titleEn,
          eraId: pm.eraId,
          artist: {
            nameZh: vp.artistZh || "Khuyết danh",
            pinyin: vp.artistPinyin || "",
            nameVi: vp.artistVi || vp.artistPinyin || "Khuyết danh",
            nameEn: vp.artistPinyin || vp.artistVi || "Anonymous Master",
            school: vp.dynasty || "Danh họa Lịch đại",
            schoolEn: (vp.dynasty || "Classical Atelier") + " School",
            bio: tbVi,
            bioEn: tbEn
          },
          dynasty: {
            eraId: pm.eraId,
            nameZh: vp.dynasty || "",
            nameVi: vp.dynasty || "",
            nameEn: vp.dynasty || ""
          },
          creationDate: vp.yearApprox || vp.dynasty || "",
          creationDateEn: vp.yearApprox || vp.dynasty || "",
          genreId: pm.genreId,
          genres: [pm.genreId, vp.medium === "paper" ? "ink-wash" : "fine-brush"],
          genreLabel: pm.genreVi,
          genreLabelEn: pm.genreEn,
          material: matText,
          materialEn: matTextEn,
          dimensions: (vp.dimensionsCm ? vp.dimensionsCm + " cm" : "Lưu trữ bảo tàng"),
          dimensionsEn: (vp.dimensionsCm ? vp.dimensionsCm + " cm" : "Museum archival dimensions"),
          museum: vp.museumHolding || "Bảo tàng Cố Cung / Bộ sưu tập Quốc gia",
          museumEn: vp.museumHolding || "National Museum Holding",
          attribution: "Hồ sơ giám định Quốc họa V13 — Ấn triện & đề bạt: " + (sealListVi || vp.museumHolding || "Đối chứng bảo tàng gốc"),
          attributionEn: "Curatorial Dossier — Verified holding at " + (vp.museumHolding || "National Archive") + (seals.length ? " with documented collector seals." : "."),
          image: pm.img,
          imageUrl: pm.img,
          imageThumb: pm.img,
          hotspotAnnotations: hsList,
          featuredQuote: {
            zh: leadSeal.textZh || vp.titleZh || "笔墨传神",
            vi: leadSeal.noteEn || tbVi,
            en: leadSeal.noteEn || tbEn,
            author: leadSeal.ownerVi || vp.artistVi || "Hồ sơ giám định",
            authorEn: leadSeal.ownerVi || vp.artistPinyin || "Curatorial Record",
            source: vp.museumHolding || "Ấn giám Bảo tàng",
            sourceEn: vp.museumHolding || "Museum Archive Seal"
          },
          analysis: {
            historicalBackground: tbVi,
            artistBiography: (vp.artistVi || "") + " (" + (vp.artistZh || "") + ", " + (vp.yearApprox || "") + ") — " + tbVi,
            artisticComposition: bwVi,
            brushwork: (vp.inkTechnique || "") + ". " + bwVi,
            inkAndColor: matText + ". " + bwVi,
            spatialPerspective: hsList.map(function (h) { return h.titleVi + ": " + h.detail; }).join(" | "),
            symbolism: sealListVi || tbVi,
            philosophicalMeaning: tbVi,
            artisticLegacy: "Tác phẩm được ghi nhận tại " + (vp.museumHolding || "bảo tàng trung ương") + " với " + seals.length + " dấu ấn & đề bạt lưu truyền qua nhiều triều đại."
          },
          analysisEn: {
            historicalBackground: tbEn,
            artistBiography: (vp.artistPinyin || vp.artistVi || "") + " (" + (vp.yearApprox || "") + ") — " + tbEn,
            artisticComposition: bwEn,
            brushwork: bwEn,
            inkAndColor: matTextEn + ". " + bwEn,
            spatialPerspective: hsList.map(function (h) { return h.titleEn + ": " + h.detailEn; }).join(" | "),
            symbolism: seals.map(function (s) { return s.textZh + ": " + (s.noteEn || ""); }).join("; ") || tbEn,
            philosophicalMeaning: tbEn,
            artisticLegacy: "Documented at " + (vp.museumHolding || "holding institution") + " with " + seals.length + " recorded provenance seals and colophons."
          },
          scholarlyResearch: {
            scholarlyConsensus: tbVi + " Hiện trạng lưu giữ: " + (vp.museumHolding || "") + ".",
            debatedIssues: bwVi,
            comparativeContext: sealListVi || tbVi,
            academicCitations: seals.map(function (s) {
              return (s.ownerVi || "") + " — Ấn giám \"" + (s.textZh || "") + "\" (" + (s.pinyin || "") + "): " + (s.noteEn || "");
            })
          },
          scholarlyResearchEn: {
            scholarlyConsensus: tbEn,
            debatedIssues: bwEn,
            comparativeContext: seals.map(function (s) { return s.textZh + " (" + (s.ownerVi || "") + ")"; }).join("; ") || tbEn,
            academicCitations: seals.map(function (s) {
              return (s.ownerVi || "") + " — Seal \"" + (s.textZh || "") + "\": " + (s.noteEn || "");
            })
          }
        });
      }
    }

    // Merge V13 +120 Museum Relics into CCE_MUSEUM.artifacts in-place (199 -> 319)
    if (Array.isArray(window.CCE_V13_RELICS_120) && window.CCE_V13_RELICS_120.length) {
      window.CCE_MUSEUM = window.CCE_MUSEUM || { categories: [], culturalShowcase: [], artifacts: [], articleSupplements: {} };
      if (!Array.isArray(window.CCE_MUSEUM.artifacts)) window.CCE_MUSEUM.artifacts = [];
      var mTarget = window.CCE_MUSEUM.artifacts;
      var mSeen = Object.create(null);
      var mZhImg = Object.create(null);
      for (i = 0; i < mTarget.length; i++) {
        var ma = mTarget[i];
        if (!ma || !ma.id) continue;
        mSeen[ma.id] = true;
        if (ma.nameZh && ma.imageUrl) mZhImg[ma.nameZh] = ma.imageUrl;
      }
      var resolveRelicMeta = function (vr) {
        var txt = (String(vr.id || "") + " " + String(vr.titleVi || "") + " " + String(vr.titleEn || "") + " " + String(vr.eraVi || "")).toLowerCase();
        var cat = "artifacts";
        var catVi = "Thanh đồng & Ngọc khí";
        var catEn = "Bronze, Jade & Artifacts";
        if (/gốm|sứ|men|bát |bình |chén |đĩa |cizhou|ding|jun|ru-ware|guan|ge-ware|jian|longquan|chenghua|xuande|yongle|jiajing|nam hải|chu đậu|bát tràng|thạch loan|bán pha|lương chử|long sơn|hồ lô phấn thái|tiêu hà|diệu diêu/i.test(txt)) {
          cat = "ceramics"; catVi = "Gốm sứ Cổ truyền"; catEn = "Classical Ceramics";
        } else if (/cổ thư|tứ khố|đại tạng kinh|mẫu đơn|thẻ tre|cư duyên|mẫu|bản đồ|hồng đức/i.test(txt)) {
          cat = /bản đồ|hồng đức/i.test(txt) ? "maps" : "ancient-books";
          catVi = cat === "maps" ? "Bản đồ Lịch sử" : "Cổ tịch Thiện bản";
          catEn = cat === "maps" ? "Historical Maps" : "Ancient Books & Manuscripts";
        } else if (/ấn triện|nghiên mực|thỏi mực|thạch cổ|bia tiến sĩ/i.test(txt)) {
          cat = "calligraphy"; catVi = "Văn phòng Tứ bảo & Văn bia"; catEn = "Scholar Studio & Epigraphy";
        } else if (/uyeen ương|hoàng thành|đèn bão|kiến trúc|ngũ tầng/i.test(txt)) {
          cat = "architecture"; catVi = "Kiến trúc & Cổ vật Hoàng cung"; catEn = "Architecture & Court Objects";
        }

        var img = mZhImg[vr.titleZh];
        if (!img) {
          if (/hồng sơn|lương chử|xẻng ngọc|bảo tỷ|khánh ngọc|tiêu xanh|tiêu ngọc/i.test(txt)) img = "assets/images/museum/liangzhu-yucong.jpg";
          else if (/áo ngọc|mã vương đôi|gấm hán|long bào|kesi/i.test(txt)) img = /gấm|long bào|kesi/i.test(txt) ? "assets/images/museum/mawangdui-silk-gown.jpg" : "assets/images/museum/jinlv-yuyi.jpg";
          else if (/tam tinh đôi/i.test(txt)) img = /mặt nạ/i.test(txt) ? "assets/images/museum/sanxingdui-mask.jpg" : "assets/images/museum/sanxingdui-bronze-tree.jpg";
          else if (/phụ hảo/i.test(txt)) img = "assets/images/museum/fuhao-owl-zun.jpg";
          else if (/mao công đỉnh|đại vu|đại hòa|đồng khắc|nhũ đinh|đỉnh/i.test(txt)) img = /mao công/i.test(txt) ? "assets/images/museum/mao-gong-ding.jpg" : "assets/images/museum/houmuwu-ding.jpg";
          else if (/liên hạc|tôn|lợi quỹ|tán thị bàn|tứ bát/i.test(txt)) img = /hà tôn|tứ bát/i.test(txt) ? "assets/images/museum/siyang-fangzun.jpg" : "assets/images/museum/lianhe-fanghu.jpg";
          else if (/biên chung|hầu ất|chuông đồng|cổ tranh|tỳ bà|trống da cá sấu/i.test(txt)) img = /biên chung|hầu ất/i.test(txt) ? "assets/images/museum/zeng-hou-yi-bells.jpg" : "assets/images/museum/guqin-jiuxiao-huanpei.jpg";
          else if (/trống đồng/i.test(txt)) img = "assets/images/museum/ngoc-lu-bronze-drum.jpg";
          else if (/kiếm|rìu|hổ phù|thần công/i.test(txt)) img = "assets/images/museum/goujian-sword.jpg";
          else if (/mã đạp|xa mã/i.test(txt)) img = "assets/images/museum/ma-dap-phi-yen.jpg";
          else if (/đèn|bác sơn|mạ vàng|bạc|vàng|mão phượng|tháp vàng|hà gia thôn/i.test(txt)) img = /đèn/i.test(txt) ? "assets/images/museum/changxin-palace-lamp.jpg" : "assets/images/museum/hejiacun-agate-cup.jpg";
          else if (/tam thái|lạc đà|la hán/i.test(txt)) img = "assets/images/museum/tang-sancai-camel.jpg";
          else if (/nhữ diêu|ru-ware/i.test(txt)) img = "assets/images/museum/ru-yao-tianqing.jpg";
          else if (/quân diêu|jun-ware/i.test(txt)) img = "assets/images/museum/jun-yao-bowl.jpg";
          else if (/định diêu|ding-ware|hình diêu/i.test(txt)) img = "assets/images/museum/ding-yao-bowl.jpg";
          else if (/quan diêu|guan-ware/i.test(txt)) img = "assets/images/museum/quan-yao-vase.jpg";
          else if (/ca diêu|ge-ware/i.test(txt)) img = "assets/images/museum/ge-yao-incense-burner.jpg";
          else if (/kiến diêu|jian-ware|thiên mục/i.test(txt)) img = "assets/images/museum/jian-yao-yaobian-tenmoku.jpg";
          else if (/long tuyền|longquan/i.test(txt)) img = "assets/images/museum/longquan-celadon-vase.jpg";
          else if (/đấu thái|thành hóa|gà đấu thái/i.test(txt)) img = "assets/images/museum/chenghua-cup.jpg";
          else if (/vĩnh lạc|tuyên đức|tiêu hà|gia tĩnh|phấn thái|từ châu|bát tràng|pháp lam/i.test(txt)) img = /tuyên đức|tiêu hà|bát tràng/i.test(txt) ? "assets/images/museum/xuande-blue-white-meiping.jpg" : "assets/images/museum/david-vases.jpg";
          else if (/chu đậu|nam hải/i.test(txt)) img = "assets/images/museum/chu-dau-ceramic.jpg";
          else if (/thời lý|men ngọc|hoàng thành/i.test(txt)) img = "assets/images/museum/ly-tran-celadon-lotus-jar.jpg";
          else if (/bản đồ|hồng đức/i.test(txt)) img = "assets/images/museum/daming-hunyitu.jpg";
          else if (/bia|thạch cổ/i.test(txt)) img = "assets/images/museum/jinshi-stele.jpg";
          else if (/nghiên mực|thỏi mực|ấn triện/i.test(txt)) img = "assets/images/museum/zhaoqing-duanyan-inkstone.jpg";
          else if (/tứ khố|đại tạng kinh|mẫu đơn|thẻ tre/i.test(txt)) img = "assets/images/museum/yongle-dadian.jpg";
          else if (/thiên văn|giang hồ|đồng hồ|bàn cờ|quạt ngà|cốc ngà/i.test(txt)) img = "assets/images/museum/acupuncture-bronze.jpg";
          else img = "assets/images/museum/ding-yao-bowl.jpg";
        }
        return { cat: cat, catVi: catVi, catEn: catEn, img: img };
      };

      for (j = 0; j < window.CCE_V13_RELICS_120.length; j++) {
        var vr = window.CCE_V13_RELICS_120[j];
        if (!vr || !vr.id || mSeen[vr.id]) continue;
        mSeen[vr.id] = true;
        var rm = resolveRelicMeta(vr);
        var matVi = (vr.materialComposition && vr.materialComposition.vi) || "";
        var matEn = (vr.materialComposition && vr.materialComposition.en) || matVi;
        var castVi = (vr.castingOrKilnTech && vr.castingOrKilnTech.vi) || "";
        var castEn = (vr.castingOrKilnTech && vr.castingOrKilnTech.en) || castVi;
        var cultVi = (vr.culturalMeaning && vr.culturalMeaning.vi) || "";
        var cultEn = (vr.culturalMeaning && vr.culturalMeaning.en) || cultVi;
        var mHs = (Array.isArray(vr.hotspots) ? vr.hotspots : []).map(function (h) {
          return {
            x: Number(h.xPct) || 50,
            y: Number(h.yPct) || 50,
            titleVi: h.labelVi || vr.titleVi,
            titleEn: h.labelEn || vr.titleEn,
            titleZh: vr.titleZh || "",
            detail: h.detailVi || "",
            detailEn: h.detailEn || h.detailVi || "",
            category: "Điểm nhấn bảo vật",
            categoryEn: "Artifact Inspection Pin"
          };
        });
        mTarget.push({
          id: vr.id,
          indexNum: vr.indexNum,
          category: rm.cat,
          categoryLabel: rm.catVi,
          categoryLabelEn: rm.catEn,
          featuredCollections: [rm.cat, "collections"],
          nameVi: vr.titleVi || "",
          nameEn: vr.titleEn || vr.titleVi,
          nameZh: vr.titleZh || "",
          nameZhTrad: vr.traditionalZh || vr.titleZh || "",
          pinyin: vr.pinyin || "",
          periodId: "classical",
          periodLabel: vr.eraVi || "",
          periodLabelEn: vr.eraEn || vr.eraVi,
          dateEstimate: vr.eraVi || "",
          dateEstimateEn: vr.eraEn || vr.eraVi,
          material: matVi + (castVi ? " — " + castVi : ""),
          materialEn: matEn + (castEn ? " — " + castEn : ""),
          dimensions: "Thông số đo đạc trực tiếp trong hồ sơ vật liệu",
          dimensionsEn: "Measured physical profile recorded in conservation file",
          origin: vr.originSite || "",
          originEn: vr.originSite || "",
          culturalSignificance: cultVi + (vr.vietnamMuseumParallelVi ? " Đối sánh Việt Nam: " + vr.vietnamMuseumParallelVi : ""),
          culturalSignificanceEn: cultEn + (vr.vietnamMuseumParallelVi ? " Vietnam Museum Parallel: " + vr.vietnamMuseumParallelVi : ""),
          historicalContext: castVi + (cultVi ? " " + cultVi : ""),
          historicalContextEn: castEn + (cultEn ? " " + cultEn : ""),
          collection: vr.museumHolding || "Bảo tàng Quốc gia",
          collectionEn: vr.museumHolding || "National Museum Holding",
          attribution: "Hồ sơ Khảo cổ & Bảo tồn V13 · Lưu giữ tại " + (vr.museumHolding || "bảo tàng trung ương"),
          attributionEn: "Archival Conservation Record · Held at " + (vr.museumHolding || "National Museum"),
          imageUrl: rm.img,
          hotspotAnnotations: mHs,
          visitorNote: {
            techniqueDissection: castVi || matVi,
            techniqueDissectionEn: castEn || matEn,
            rotationStatus: "Hiện vật trưng bày & nghiên cứu tại " + (vr.museumHolding || "bảo tàng chuyên đề") + ".",
            rotationStatusEn: "Curated and preserved at " + (vr.museumHolding || "holding institution") + ".",
            whatToLookForFirst: vr.vietnamMuseumParallelVi || cultVi,
            whatToLookForFirstEn: cultEn
          },
          relatedIds: []
        });
      }
    }
  }

  function hasScriptInDom(src) {
    var norm = src.replace(/^\//, "");
    var list = document.querySelectorAll("script[src]");
    for (var i = 0; i < list.length; i++) {
      var s = (list[i].getAttribute("src") || "").replace(/^\//, "");
      if (s === norm || s.indexOf(norm) === 0) return true;
    }
    return false;
  }

  function loadScript(src) {
    if (_loadedScripts[src]) return _loadedScripts[src];
    if (hasScriptInDom(src)) {
      _loadedScripts[src] = Promise.resolve();
      return _loadedScripts[src];
    }
    _loadedScripts[src] = new Promise(function (resolve) {
      var el = document.createElement("script");
      var cleanSrc = "/" + src.replace(/^\//, "");
      el.src = cleanSrc + (cleanSrc.indexOf("?") >= 0 ? "" : "?v=12.0");
      el.async = false;
      el.onload = function () {
        resolve();
      };
      el.onerror = function () {
        resolve();
      };
      document.head.appendChild(el);
    });
    return _loadedScripts[src];
  }

  function emitProgress(bundleName, done) {
    for (var i = 0; i < _listeners.length; i++) {
      try { _listeners[i](bundleName, done); } catch (e) {}
    }
  }

  function ensureBundle(name) {
    if (_bundlePromises[name]) return _bundlePromises[name];
    var files = BUNDLES[name];
    if (!files || !files.length) return Promise.resolve();
    _activeBundles[name] = true;
    emitProgress(name, false);
    var chain = Promise.resolve();
    files.forEach(function (file) {
      chain = chain.then(function () { return loadScript(file); });
    });
    _bundlePromises[name] = chain.then(function () {
      reconcileGlobalRefs();
      delete _activeBundles[name];
      emitProgress(name, true);
      if (window.CCE_SEARCH && typeof window.CCE_SEARCH.markDirty === "function") {
        window.CCE_SEARCH.markDirty();
      }
    });
    return _bundlePromises[name];
  }

  function ensureMany(names) {
    return Promise.all((names || []).map(ensureBundle));
  }

  function computeNeededBundles(pageId, extraFlags) {
    var need = [];
    if (pageId === "home") {
      need.push("dictionary-base-pack", "v12-home-curatorial-pack", "v12-field-atlas-pack", "v12-b2b-quiz-pack");
    } else if (pageId === "explore") {
      need.push("dictionary-base-pack", "subpage-ui-pack", "v12-home-curatorial-pack", "v13-graph-tracks-pack");
    } else if (pageId === "article") {
      need.push("dictionary-base-pack", "subpage-ui-pack");
      if (extraFlags && extraFlags.needs3d) need.push("3d-pack", "3d-studio-ext-pack", "v13-3d-specs-pack");
    } else if (pageId === "history") {
      need.push("dictionary-base-pack", "history-biz-v3-pack", "v4-knowledge-pack", "subpage-ui-pack", "v5-v8-core-pack", "v12-field-atlas-pack", "v13-cartography-pack", "v13-epigraphy-pack");
    } else if (pageId === "regions") {
      need.push("regions-batches-pack", "regions-deep-pack", "subpage-ui-pack", "v104-provinces-pack", "v12-field-atlas-pack", "v13-unesco-pack", "v13-cities-pack", "v13-dialogues-pack", "3d-pack", "3d-studio-ext-pack", "v13-3d-specs-pack");
    } else if (pageId === "paintings") {
      need.push("paintings-pack", "subpage-ui-pack", "v104-paintings-pack", "v12-home-curatorial-pack", "v13-paintings-pack");
    } else if (pageId === "museum") {
      need.push("museum-classics-v3-pack", "paintings-pack", "subpage-ui-pack", "v104-museum-pack", "v12-home-curatorial-pack", "v12-3d-explode-pack", "v13-relics-pack", "v13-epigraphy-pack", "3d-pack", "3d-studio-ext-pack", "v13-3d-specs-pack");
    } else if (pageId === "philosophy" || pageId === "traditional" || pageId === "library") {
      need.push("dictionary-base-pack", "compendia-intel-pack", "museum-classics-v3-pack", "dictionary-pack", "subpage-ui-pack", "v5-v8-core-pack", "v4-knowledge-pack", "v12-classics-cosmology-pack", "v12-b2b-quiz-pack", "v13-lit-pack", "v13-tcm-arts-pack", "v13-epigraphy-pack", "v13-quiz1000-pack", "3d-pack", "3d-studio-ext-pack", "v13-3d-specs-pack");
    } else if (pageId === "learning") {
      need.push("dictionary-base-pack", "dictionary-pack", "museum-classics-v3-pack", "history-biz-v3-pack", "v4-knowledge-pack", "v4-trilingual-pack", "subpage-ui-pack", "v104-quiz-pack", "v12-b2b-quiz-pack", "v12-classics-cosmology-pack", "v12-field-atlas-pack", "v13-academy-pack", "v13-quiz1000-pack", "v13-paleo-pack", "v13-graph-tracks-pack");
    } else if (pageId === "sino-vietnam" || pageId === "business") {
      need.push("dictionary-base-pack", "compendia-intel-pack", "history-biz-v3-pack", "v4-trilingual-pack", "v4-knowledge-pack", "subpage-ui-pack", "v5-v8-core-pack", "v12-b2b-quiz-pack", "v12-classics-cosmology-pack", "v13-sinosphere-pack", "v13-paleo-pack", "v13-b2b-pack", "3d-pack", "3d-studio-ext-pack", "v13-3d-specs-pack");
    } else if (pageId === "about") {
      need.push("compendia-intel-pack", "subpage-ui-pack");
    }
    return need;
  }

  function ensureForState(pageId, uiLang, extraFlags) {
    var need = computeNeededBundles(pageId, extraFlags);
    return ensureMany(need).then(function () {
      var langPacks = [];
      if (uiLang === "en") langPacks.push("en-pack");
      if (uiLang === "zh-CN" || uiLang === "zh-TW") langPacks.push("zh-i18n-pack");
      return langPacks.length ? ensureMany(langPacks) : Promise.resolve();
    });
  }

  function hasUnloaded(pageId, uiLang, extraFlags) {
    var need = computeNeededBundles(pageId, extraFlags);
    if (uiLang === "en") need.push("en-pack");
    if (uiLang === "zh-CN" || uiLang === "zh-TW") need.push("zh-i18n-pack");
    for (var i = 0; i < need.length; i++) {
      if (!_bundlePromises[need[i]]) return true;
    }
    return false;
  }

  function warmAllInIdle() {
    var queue = [
      "dictionary-base-pack",
      "subpage-ui-pack",
      "regions-batches-pack",
      "compendia-intel-pack"
    ];
    var stepIdx = 0;
    function pumpNext() {
      if (stepIdx >= queue.length) return;
      var name = queue[stepIdx++];
      ensureBundle(name).then(function () {
        setTimeout(pumpNext, 1200);
      });
    }
    var runner = window.requestIdleCallback || function (cb) { return setTimeout(cb, 2600); };
    runner(function () {
      setTimeout(pumpNext, 800);
    });
  }

  if (typeof document !== "undefined") {
    document.addEventListener("pointerover", function (e) {
      var navEl = e.target && e.target.closest ? e.target.closest('[data-action="nav"][data-page], [data-v10-go-page]') : null;
      if (!navEl) return;
      var targetPage = navEl.getAttribute("data-page") || navEl.getAttribute("data-v10-go-page");
      if (!targetPage || targetPage === "home") return;
      var lang = (window.CCE_STORE && window.CCE_STORE.getState().uiLang) || "vi";
      ensureForState(targetPage, lang, {});
    }, { passive: true });
  }

  window.CCE_LAZY = {
    BUNDLES: BUNDLES,
    ensureBundle: ensureBundle,
    ensureMany: ensureMany,
    ensureForState: ensureForState,
    hasUnloaded: hasUnloaded,
    warmAllInIdle: warmAllInIdle,
    isLoading: function (name) {
      if (name) return Boolean(_activeBundles[name]);
      return Object.keys(_activeBundles).length > 0;
    },
    onStatus: function (fn) {
      if (typeof fn === "function") _listeners.push(fn);
    }
  };
})();
