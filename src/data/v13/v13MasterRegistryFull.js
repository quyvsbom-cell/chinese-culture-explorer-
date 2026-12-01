(function () {
  "use strict";

  if (typeof window === "undefined") {
    return;
  }

  window.CCE_V13_PACKS = window.CCE_V13_PACKS || {};

  var mapping = [
    ["v13-mono-6a", "CCE_V10_MONOGRAPHS_SHARD6A"],
    ["v13-mono-6b", "CCE_V10_MONOGRAPHS_SHARD6B"],
    ["v13-mono-6c", "CCE_V10_MONOGRAPHS_SHARD6C"],
    ["v13-unesco-pack", "CCE_V13_UNESCO"],
    ["v13-cities-pack", "CCE_V13_CITIES_64"],
    ["v13-dialogues-pack", "CCE_V13_DIALOGUES_420"],
    ["v13-paintings-pack", "CCE_V13_PAINTINGS_88"],
    ["v13-relics-pack", "CCE_V13_RELICS_120"],
    ["v13-3d-specs-pack", "CCE_V13_3D_SPECS_30"],
    ["v13-lit-pack", "CCE_V13_LITERATURE"],
    ["v13-paleo-pack", "CCE_V13_PALEOGRAPHY"],
    ["v13-tcm-arts-pack", "CCE_V13_TCM_ARTS"],
    ["v13-b2b-pack", "CCE_V13_B2B_VERTICALS"],
    ["v13-academy-pack", "CCE_V13_ACADEMY_EXP"],
    ["v13-quiz1000-pack", "CCE_V13_QUIZ_1000"],
    ["v13-arch3d-pack", "CCE_V13_ARCH_3D_32"],
    ["v13-relic3d-pack", "CCE_V13_RELIC_3D_40"],
    ["v13-sinosphere-pack", "CCE_V13_SINOSPHERE_ATLAS"],
    ["v13-cartography-pack", "CCE_V13_CARTOGRAPHY_64"],
    ["v13-epigraphy-pack", "CCE_V13_EPIGRAPHY_OPERA"],
    ["v13-graph-tracks-pack", "CCE_V13_GRAPH_TRACKS"]
  ];

  for (var i = 0; i < mapping.length; i++) {
    var packId = mapping[i][0];
    var globalName = mapping[i][1];
    if (!window.CCE_V13_PACKS[packId] && typeof window[globalName] !== "undefined") {
      window.CCE_V13_PACKS[packId] = window[globalName];
    }
  }

  window.CCE_V13_MASTER_FULL = {
    version: "13.2",
    coverage: "D1-C1..D7-C3 (All 21 Shifts / 168 Packages)",
    totalPacks: Object.keys(window.CCE_V13_PACKS).length,
    packIds: Object.keys(window.CCE_V13_PACKS)
  };
})();
