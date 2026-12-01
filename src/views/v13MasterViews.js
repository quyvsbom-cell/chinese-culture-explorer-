// ============================================================================
// CHINESE CULTURE EXPLORER — Extended Encyclopedic Master Views
// Lazily renders all expanded corpus studios with full untruncated content:
//   1. Regions: 68 UNESCO Sites + 64 Historic Cities + 420 Dialogues & Signs
//   2. Paintings: 88 Master Paintings (#73-#160) linked to 9-Dim Curatorial Modal
//   3. Museum: 120 Relics (#200-#319) linked to Relic Modal + 80 Epigraphy Rubbings
//   4. History: 64 Historical Maps & Silk Road Cartography
//   5. Library: 120 Poems (word-by-word, translation, critique) + 32 Prose Excerpts
//   6. Traditional: 120 Materia Medica + 42 Four Arts/Martial + 32 Dishes + 96 Veg/Tea + 40 Operas
//   7. Sino-Vietnam & Paleo: 48 Sinosphere Axes + 400 Paleography Roots + 160 Chengyu + 60 Dialects
//   8. Business: 16 B2B Sectors + 120 ACFTA 3.0 Contract Clauses
//   9. Learning & Explore: 36 Universities + 100 HSK 7-9 Passages + 2 Mock Exams + 60 Critiques + 24 Tracks
// Pure ES5 IIFE — Zero UI emojis, WCAG AAA dark-mode CSS variables.
// ============================================================================
(function () {
  "use strict";

  var st = {
    tabReg: "unesco", qReg: "", pgReg: 0,
    qPaint: "", pgPaint: 0,
    tabRelic: "relics", qRelic: "", pgRelic: 0,
    qHist: "", pgHist: 0,
    tabLib: "poetry", qLib: "", pgLib: 0,
    tabTrad: "tcm", qTrad: "", pgTrad: 0,
    tabSv: "sinosphere", qSv: "", pgSv: 0,
    tabBiz: "sectors", qBiz: "", pgBiz: 0,
    tabLrn: "uni36", qLrn: "", pgLrn: 0,
    ansSel: Object.create(null)
  };
  var PAGE_SZ = 8;
  var _hyd = Object.create(null);

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function loc(val, enM) {
    if (val == null) return "";
    if (typeof val === "object" && !Array.isArray(val)) {
      var pick = enM ? (val.en || val.vi || "") : (val.vi || val.en || "");
      return String(pick || "");
    }
    return String(val);
  }

  function hydrate(bundleName) {
    if (!window.CCE_LAZY || _hyd[bundleName]) return;
    _hyd[bundleName] = true;
    window.CCE_LAZY.ensureBundle(bundleName).then(function () {
      if (typeof window.CCE_RENDER === "function") window.CCE_RENDER();
    }).catch(function () {});
  }

  function boxStyle(accent) {
    return "background:var(--bg-surface,#1A1816);border:1px solid var(--hairline,#322D28);border-top:3px solid " +
      (accent || "var(--imperial-red)") + ";border-radius:4px;padding:1.25rem;margin:1.5rem 0;";
  }

  function cardStyle() {
    return "background:var(--bg-paper,#13110F);border:1px solid var(--hairline,#322D28);border-radius:4px;padding:1rem;display:flex;flex-direction:column;gap:0.42rem;";
  }

  function subPanelStyle() {
    return "background:var(--bg-surface,#1A1816);border:1px solid var(--hairline,#322D28);border-radius:4px;padding:0.6rem 0.75rem;font-size:0.81rem;line-height:1.55;";
  }

  function speakBtn(zh) {
    if (!zh) return "";
    return '<button type="button" class="tts-speak-btn" data-action="speak" data-zh="' + esc(zh) + '" title="Phát âm zh-CN" aria-label="Phát âm">' +
      '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg></button>';
  }

  function pagerHtml(key, total, pageIdx, enM) {
    var pages = Math.max(1, Math.ceil(total / PAGE_SZ));
    if (pages <= 1) return "";
    return (
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:0.9rem;font-size:0.82rem;">' +
      '  <button type="button" class="btn btn-secondary btn-sm" data-v13-pg="' + key + '" data-dir="-1"' + (pageIdx <= 0 ? " disabled" : "") + ">" + (enM ? "← Previous" : "← Trang trước") + "</button>" +
      '  <span style="font-family:var(--font-mono);color:var(--text-muted);">' + (enM ? "Page " : "Trang ") + (pageIdx + 1) + " / " + pages + " (" + total + ")</span>" +
      '  <button type="button" class="btn btn-secondary btn-sm" data-v13-pg="' + key + '" data-dir="1"' + (pageIdx >= pages - 1 ? " disabled" : "") + ">" + (enM ? "Next →" : "Trang sau →") + "</button>" +
      "</div>"
    );
  }

  function sliceList(arr, q, fieldsFn, pgKey) {
    var query = String(q || "").trim().toLowerCase();
    var filtered = !query ? arr : arr.filter(function (x) {
      return String(fieldsFn(x) || "").toLowerCase().indexOf(query) >= 0;
    });
    var pages = Math.max(1, Math.ceil(filtered.length / PAGE_SZ));
    st[pgKey] = Math.max(0, Math.min(st[pgKey] || 0, pages - 1));
    var start = st[pgKey] * PAGE_SZ;
    return { total: filtered.length, items: filtered.slice(start, start + PAGE_SZ), pageIdx: st[pgKey] };
  }

  function renderTabs(tabKey, tabs, activeVal, enM) {
    return '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.85rem;">' +
      tabs.map(function (t) {
        var on = activeVal === t.id;
        return '<button type="button" class="btn ' + (on ? "btn-primary" : "btn-secondary") + ' btn-sm" data-v13-tab="' + tabKey + '" data-val="' + t.id + '">' + esc(enM ? t.en : t.vi) + "</button>";
      }).join("") + "</div>";
  }

  function filterInput(inpKey, val, phVi, phEn, enM) {
    return '<input type="text" class="form-input" data-v13-q="' + inpKey + '" value="' + esc(val) + '" placeholder="' + esc(enM ? phEn : phVi) + '" style="margin-bottom:0.85rem;font-size:0.84rem;" />';
  }

  function renderMcqBlock(q, enM) {
    if (!q || !Array.isArray(q.optionsZh)) return "";
    var picked = st.ansSel[q.qId];
    var answered = typeof picked === "number";
    var isRight = answered && picked === Number(q.answerIndex);
    var optsHtml = q.optionsZh.map(function (opt, idx) {
      var btnCls = "btn-secondary";
      if (answered) {
        if (idx === Number(q.answerIndex)) btnCls = "btn-jade";
        else if (idx === picked) btnCls = "btn-primary";
      }
      return '<button type="button" class="btn ' + btnCls + ' btn-sm" style="text-align:left;justify-content:flex-start;white-space:normal;line-height:1.45;height:auto;padding:0.38rem 0.6rem;" data-v13-ans="' + esc(q.qId) + '" data-opt="' + idx + '">' + esc(opt) + "</button>";
    }).join("");
    var expTxt = enM ? (q.explanationEn || q.explanationVi || "") : (q.explanationVi || q.explanationEn || "");
    return '<div style="' + subPanelStyle() + 'margin-top:0.35rem;">' +
      '<div class="hanzi" style="font-weight:700;margin-bottom:0.35rem;">' + esc(q.promptZh || "") + "</div>" +
      '<div style="display:flex;flex-direction:column;gap:0.3rem;">' + optsHtml + "</div>" +
      (answered && expTxt
        ? '<div style="margin-top:0.45rem;padding-top:0.4rem;border-top:1px solid var(--hairline,#322D28);font-size:0.79rem;color:' + (isRight ? "var(--jade-green)" : "#E5A93C") + ';"><strong>' +
          (isRight ? (enM ? "Correct: " : "Chính xác: ") : (enM ? "Answer Key: " : "Đáp án chuẩn: ")) +
          "</strong>" + esc(expTxt) + "</div>"
        : "") +
      "</div>";
  }

  // 1. REGIONS: 68 UNESCO + 64 Historic Cities + 420 Dialogues & Signs
  function renderRegionsEncyclopedia(enM) {
    var unesco = window.CCE_V13_UNESCO;
    var cities = window.CCE_V13_CITIES_64;
    var dlg = window.CCE_V13_DIALOGUES_420;
    if (!unesco) hydrate("v13-unesco-pack");
    if (!cities) hydrate("v13-cities-pack");
    if (!dlg) hydrate("v13-dialogues-pack");

    var body = "";
    if (st.tabReg === "unesco") {
      if (!Array.isArray(unesco)) return loadingBox(enM, "68 Di sản UNESCO (59 CN + 9 VN)", "68 UNESCO Heritage Sites");
      var sl = sliceList(unesco, st.qReg, function (u) {
        return [u.nameVi, u.nameEn, u.nameZh, u.nearestHsrStation12306, u.country, u.architecturalAnatomyVi].join(" ");
      }, "pgReg");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + sl.items.map(function (u) {
        var coords = u.coordinates ? (u.coordinates.lat + ", " + u.coordinates.lng) : "";
        var crit = Array.isArray(u.criteria) ? u.criteria.join(" ") : (u.criteria || "");
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--jade-green);font-family:var(--font-mono);">' +
          esc((u.country || "CN") + " · " + (u.siteCode || "UNESCO") + " (" + (u.yearInscribed || "") + ") · " + (u.category || "") + (crit ? " " + crit : "")) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (u.nameEn || u.nameVi) : u.nameVi) + "</h4>" +
          '<div class="hanzi" style="font-size:0.86rem;color:var(--text-muted);">' +
          esc((u.nameZh || "") + (u.traditionalZh && u.traditionalZh !== u.nameZh ? " / " + u.traditionalZh : "") + (u.pinyin ? " · " + u.pinyin : "") + (u.hanViet ? " · " + u.hanViet : "")) +
          " " + speakBtn(u.nameZh) + (coords ? " · <code>" + esc(coords) + "</code>" : "") + "</div>" +
          '<p style="margin:0;font-size:0.83rem;line-height:1.6;color:var(--text-secondary);">' + esc(enM ? (u.architecturalAnatomyEn || u.architecturalAnatomyVi) : u.architecturalAnatomyVi) + "</p>" +
          '<div style="' + subPanelStyle() + '">' +
          '  <div style="color:#E5A93C;margin-bottom:0.25rem;"><strong>12306 HSR:</strong> ' + esc(u.nearestHsrStation12306 || "") + "</div>" +
          '  <div style="color:var(--text-secondary);"><strong>' + (enM ? "2026 Ticket Protocol:" : "Quy định Đặt vé 2026:") + "</strong> " + esc(enM ? (u.ticketBookingRule2026En || u.ticketBookingRule2026Vi) : u.ticketBookingRule2026Vi) + "</div>" +
          (u.vietnamParallelSiteId ? '<div style="margin-top:0.25rem;color:var(--jade-green);"><strong>' + (enM ? "Vietnam Parallel ID:" : "Di sản đối chiếu VN:") + "</strong> " + esc(u.vietnamParallelSiteId) + "</div>" : "") +
          "</div></article>";
      }).join("") + "</div>" + pagerHtml("pgReg", sl.total, sl.pageIdx, enM);
    } else if (st.tabReg === "cities") {
      if (!Array.isArray(cities)) return loadingBox(enM, "64 Đô thị Lịch sử & Ga 12306", "64 Historic Cities & 12306 Stations");
      var slC = sliceList(cities, st.qReg, function (c) {
        return [c.nameVi, c.nameEn, c.nameZh, c.tier, c.historicalRoleVi, c.vietnamConnectionVi].join(" ");
      }, "pgReg");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slC.items.map(function (c) {
        var hsr = Array.isArray(c.hsrStations12306)
          ? c.hsrStations12306.map(function (stObj) {
              if (!stObj || typeof stObj !== "object") return String(stObj || "");
              var lines = Array.isArray(stObj.keyLines) ? stObj.keyLines.join(", ") : (stObj.keyLines || "");
              return (stObj.stationNameEn || stObj.stationZh || "") +
                (stObj.stationZh && stObj.stationNameEn ? " (" + stObj.stationZh + ")" : "") +
                (lines ? " [" + lines + "]" : "") +
                (stObj.travelMinFromHub ? " ~" + stObj.travelMinFromHub + " min" : "");
            }).join(" · ")
          : loc(c.hsrStations12306, enM);
        var trail = enM ? (c.twoDayTrailEn || c.twoDayTrailVi) : c.twoDayTrailVi;
        var trailHtml = Array.isArray(trail)
          ? '<ul style="margin:0.25rem 0 0 1.15rem;padding:0;font-size:0.8rem;line-height:1.5;color:var(--text-secondary);">' + trail.map(function (step) { return "<li>" + esc(step) + "</li>"; }).join("") + "</ul>"
          : '<div style="font-size:0.8rem;color:var(--text-secondary);">' + esc(trail || "") + "</div>";
        var dishes = Array.isArray(c.signatureDishes) ? c.signatureDishes.map(function (d) {
          return (enM ? (d.en || d.vi) : (d.vi || d.en)) + (d.zh ? " (" + d.zh + ")" : "");
        }).join(" · ") : "";
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--jade-green);font-family:var(--font-mono);">' + esc((c.tier || "") + " · " + (c.provinceId || "")) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (c.nameEn || c.nameVi) : c.nameVi) + "</h4>" +
          '<div class="hanzi" style="font-size:0.86rem;color:var(--text-muted);">' + esc((c.nameZh || "") + " · " + (c.pinyin || "") + " · " + (c.hanViet || "")) + " " + speakBtn(c.nameZh) + "</div>" +
          (hsr ? '<div style="font-size:0.78rem;color:#E5A93C;"><strong>12306 Stations:</strong> ' + esc(hsr) + "</div>" : "") +
          '<p style="margin:0;font-size:0.83rem;line-height:1.6;">' + esc(enM ? (c.historicalRoleEn || c.historicalRoleVi) : c.historicalRoleVi) + "</p>" +
          '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "48h Heritage Route:" : "Lộ trình Thực địa 48 Giờ:") + "</strong>" + trailHtml + "</div>" +
          (dishes ? '<div style="font-size:0.79rem;color:var(--text-secondary);"><strong>' + (enM ? "Local Cuisine:" : "Đặc sản bản địa:") + "</strong> " + esc(dishes) + "</div>" : "") +
          ((c.museumMustSeeEn || c.museumMustSeeVi) ? '<div style="font-size:0.79rem;color:var(--text-secondary);"><strong>' + (enM ? "Museum Must-See:" : "Bảo vật Phải Xem:") + "</strong> " + esc(enM ? (c.museumMustSeeEn || c.museumMustSeeVi) : c.museumMustSeeVi) + "</div>" : "") +
          (c.vietnamConnectionVi ? '<div style="font-size:0.79rem;color:var(--jade-green);"><strong>' + (enM ? "Vietnam Connection:" : "Liên hệ Việt Nam:") + "</strong> " + esc(c.vietnamConnectionVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgReg", slC.total, slC.pageIdx, enM);
    } else {
      var listD = dlg ? [].concat(dlg.dialogues || [], dlg.signs || []) : null;
      if (!Array.isArray(listD)) return loadingBox(enM, "420 Thẻ Hội thoại & Biển báo Thực địa", "420 Field Dialogues & Signs");
      var slD = sliceList(listD, st.qReg, function (d) {
        return [d.zh, d.signZh, d.pinyin, d.hanViet, d.vi, d.meaningVi, d.en, d.meaningEn, d.category, d.zone, d.formalReplyZh, d.actionRuleVi].join(" ");
      }, "pgReg");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slD.items.map(function (d) {
        var zh = d.zh || d.signZh || "";
        var viTxt = d.vi || d.meaningVi || "";
        var enTxt = d.en || d.meaningEn || "";
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.72rem;color:var(--imperial-red);font-family:var(--font-mono);">' + esc(d.category || d.zone || "Field Card") + "</div>" +
          '<div class="hanzi" style="font-size:1.1rem;font-weight:700;">' + esc(zh) + (d.traditionalZh && d.traditionalZh !== zh ? ' <span style="font-weight:400;color:var(--text-muted);">(' + esc(d.traditionalZh) + ")</span>" : "") + " " + speakBtn(zh) + "</div>" +
          '<div style="font-size:0.8rem;color:var(--text-muted);">' + esc((d.pinyin || "") + (d.hanViet ? " · " + d.hanViet : "")) + "</div>" +
          '<p style="margin:0;font-size:0.84rem;line-height:1.55;">' + esc(enM ? (enTxt || viTxt) : viTxt) + "</p>" +
          ((enM && viTxt && enTxt) ? '<div style="font-size:0.78rem;color:var(--text-muted);">' + esc(viTxt) + "</div>" : (!enM && enTxt ? '<div style="font-size:0.78rem;color:var(--text-muted);">' + esc(enTxt) + "</div>" : "")) +
          (d.formalReplyZh ? '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Standard Response:" : "Câu đáp chuẩn:") + '</strong> <span class="hanzi">' + esc(d.formalReplyZh) + "</span> (" + esc(d.formalReplyPinyin || "") + ") " + speakBtn(d.formalReplyZh) + "</div>" : "") +
          ((d.actionRuleVi || d.actionRuleEn) ? '<div style="font-size:0.8rem;color:var(--jade-green);"><strong>' + (enM ? "Field Action:" : "Quy tắc xử lý:") + "</strong> " + esc(enM ? (d.actionRuleEn || d.actionRuleVi) : d.actionRuleVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgReg", slD.total, slD.pageIdx, enM);
    }

    return '<section style="' + boxStyle("var(--jade-green)") + '">' +
      '<div class="editorial-kicker" style="color:var(--jade-green);">' + (enM ? "UNESCO HERITAGE, HISTORIC CITIES & FIELD COMMUNICATION" : "BÁCH KHOA ĐỊA LÝ DI SẢN, ĐÔ THỊ CỔ & GIAO TIẾP THỰC ĐỊA") + "</div>" +
      '<h3 style="margin:0.2rem 0 0.75rem;font-family:var(--font-editorial);">' + (enM ? "68 UNESCO Sites · 64 Historic Cities · 420 Field Signs & Dialogues" : "68 Di Sản UNESCO · 64 Thành Thị Lịch Sử · 420 Hội Thoại & Biển Báo") + "</h3>" +
      renderTabs("tabReg", [
        { id: "unesco", vi: "68 Di sản UNESCO", en: "68 UNESCO Sites" },
        { id: "cities", vi: "64 Đô thị & Ga 12306", en: "64 Historic Cities" },
        { id: "dialogues", vi: "420 Hội thoại & Biển báo", en: "420 Field Cards" }
      ], st.tabReg, enM) +
      filterInput("qReg", st.qReg, "Lọc theo tên di sản, thành phố, ga 12306 hoặc câu giao tiếp...", "Filter UNESCO sites, cities, or field cards...", enM) +
      body + "</section>";
  }

  // 2. PAINTINGS: 88 Master Paintings (#73-#160)
  function renderPaintings88Expansion(enM) {
    var arr = window.CCE_V13_PAINTINGS_88;
    if (!Array.isArray(arr)) { hydrate("v13-paintings-pack"); return loadingBox(enM, "88 Kiệt tác Quốc Họa (#73–#160)", "88 Expanded Master Paintings (#73-#160)"); }
    var sl = sliceList(arr, st.qPaint, function (p) {
      return [p.titleVi, p.titleEn, p.titleZh, p.artistVi, p.dynasty, p.inkTechnique, loc(p.tombstone, enM)].join(" ");
    }, "pgPaint");
    return '<section style="' + boxStyle("var(--imperial-red)") + '">' +
      '<div class="editorial-kicker" style="color:var(--imperial-red);">' + (enM ? "EXPANDED MASTER PAINTINGS ARCHIVE (#73-#160)" : "BỘ SƯU TẬP QUỐC HỌA MỞ RỘNG (#73–#160)") + "</div>" +
      '<h3 style="margin:0.2rem 0 0.75rem;font-family:var(--font-editorial);">' + (enM ? "88 Masterpieces of Brushwork, Seals & Landscape Ink" : "88 Danh Họa Kinh Điển: Bút Pháp, Ấn Triện & Lưu Bảo") + "</h3>" +
      filterInput("qPaint", st.qPaint, "Tìm tranh, danh họa, triều đại, kỹ pháp thủy mặc...", "Filter paintings, masters, dynasties, ink techniques...", enM) +
      '<div class="grid grid-2" style="gap:0.85rem;">' + sl.items.map(function (pt) {
        var seals = Array.isArray(pt.sealsAndColophons) ? pt.sealsAndColophons : [];
        var hs = Array.isArray(pt.zoomHotspots) ? pt.zoomHotspots : [];
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--imperial-red);font-family:var(--font-mono);">#' + esc(pt.indexNum || "") + " · " + esc(pt.dynasty || "") + " (" + esc(pt.yearApprox || "") + ") · " + esc(pt.medium || "") + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (pt.titleEn || pt.titleVi) : pt.titleVi) + "</h4>" +
          '<div class="hanzi" style="font-size:0.86rem;color:var(--text-muted);">' + esc((pt.titleZh || "") + " — " + (pt.artistVi || "") + (pt.artistZh ? " (" + pt.artistZh + ", " + (pt.artistPinyin || "") + ")" : "")) + " " + speakBtn(pt.titleZh) + "</div>" +
          '<div style="font-size:0.79rem;color:#E5A93C;"><strong>' + (enM ? "Technique & Size:" : "Bút pháp & Kích thước:") + "</strong> " + esc((pt.inkTechnique || "") + (pt.dimensionsCm ? " · " + pt.dimensionsCm + " cm" : "")) + "</div>" +
          '<p style="margin:0;font-size:0.83rem;line-height:1.6;">' + esc(loc(pt.tombstone, enM)) + "</p>" +
          '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Brushwork Anatomy:" : "Giải phẫu Bút pháp:") + "</strong> " + esc(loc(pt.brushworkAnatomy, enM)) + "</div>" +
          (seals.length ? '<div style="font-size:0.79rem;color:var(--text-secondary);"><strong>' + (enM ? "Seals & Colophons:" : "Ấn triện & Đề bạt:") + "</strong> " + seals.map(function (s) { return esc((s.textZh || "") + " [" + (s.ownerVi || "") + "]: " + (s.noteEn || "")); }).join(" · ") + "</div>" : "") +
          (hs.length ? '<ul style="margin:0.15rem 0 0 1.1rem;padding:0;font-size:0.78rem;color:var(--text-muted);line-height:1.5;">' + hs.map(function (h) { return "<li><strong>" + esc(enM ? (h.titleEn || h.titleVi) : h.titleVi) + ":</strong> " + esc(enM ? (h.noteEn || h.noteVi) : h.noteVi) + "</li>"; }).join("") + "</ul>" : "") +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-top:auto;padding-top:0.45rem;border-top:1px solid var(--hairline,#322D28);">' +
          '  <span style="font-size:0.76rem;color:var(--jade-green);">' + esc(pt.museumHolding || "") + "</span>" +
          '  <button type="button" class="btn btn-primary btn-sm" data-action="open-painting-detail" data-id="' + esc(pt.id) + '">' + (enM ? "9-Dim Curatorial Study →" : "Mở Hồ sơ Quốc họa →") + "</button>" +
          "</div></article>";
      }).join("") + "</div>" + pagerHtml("pgPaint", sl.total, sl.pageIdx, enM) + "</section>";
  }

  // 3. MUSEUM: 120 Relics (#200-#319) + 80 Epigraphy Rubbings (Paginated in Full)
  function renderMuseumRelicsAndEpigraphy(enM) {
    var relics = window.CCE_V13_RELICS_120;
    var epi = window.CCE_V13_EPIGRAPHY_OPERA && window.CCE_V13_EPIGRAPHY_OPERA.epigraphy;
    if (!relics) hydrate("v13-relics-pack");
    if (!epi) hydrate("v13-epigraphy-pack");

    var body = "";
    if (st.tabRelic === "epigraphy") {
      if (!Array.isArray(epi)) return loadingBox(enM, "80 Văn Khắc Kim Thạch – Bi Ký – Giản Độc", "80 Bronze, Stone & Bamboo Epigraphy Rubbings");
      var slE = sliceList(epi, st.qRelic, function (ep) {
        return [ep.titleVi, ep.titleEn, ep.titleZh, ep.dynasty, ep.medium, ep.originalExcerptZh, ep.translationVi].join(" ");
      }, "pgRelic");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slE.items.map(function (ep) {
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:#E5A93C;font-family:var(--font-mono);">' + esc((ep.dynasty || "") + " · " + (ep.medium || "") + " · " + (ep.rubbingCalligraphyStyle || "")) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1rem;">' + esc(enM ? (ep.titleEn || ep.titleVi) : ep.titleVi) + ' <span class="hanzi">' + esc(ep.titleZh || "") + "</span> " + speakBtn(ep.titleZh) + "</h4>" +
          '<div style="font-size:0.78rem;color:var(--jade-green);">' + esc(ep.locationSite || "") + "</div>" +
          '<div class="hanzi" style="font-size:0.95rem;line-height:1.7;background:var(--bg-surface,#1A1816);padding:0.55rem 0.7rem;border-left:2px solid #E5A93C;">' + esc(ep.originalExcerptZh || "") + " " + speakBtn(ep.originalExcerptZh) + "</div>" +
          '<div style="font-size:0.79rem;color:var(--text-muted);">' + esc((ep.pinyin || "") + (ep.hanViet ? " | " + ep.hanViet : "")) + "</div>" +
          '<p style="margin:0;font-size:0.83rem;line-height:1.6;">' + esc(enM ? (ep.translationEn || ep.translationVi) : ep.translationVi) + "</p>" +
          (ep.historicalVerificationNoteVi ? '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Epigraphic Verification:" : "Khảo chứng Văn khắc:") + "</strong> " + esc(ep.historicalVerificationNoteVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgRelic", slE.total, slE.pageIdx, enM);
    } else {
      if (!Array.isArray(relics)) return loadingBox(enM, "120 Quốc Bảo Bảo Tàng (#200–#319)", "120 Museum Relics (#200-#319)");
      var sl = sliceList(relics, st.qRelic, function (r) {
        return [r.titleVi, r.titleEn, r.titleZh, r.eraVi, r.museumHolding, r.originSite, loc(r.materialComposition, enM), loc(r.culturalMeaning, enM)].join(" ");
      }, "pgRelic");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + sl.items.map(function (r) {
        var hs = Array.isArray(r.hotspots) ? r.hotspots : [];
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:#E5A93C;font-family:var(--font-mono);">#' + esc(r.indexNum || "") + " · " + esc(enM ? (r.eraEn || r.eraVi) : r.eraVi) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (r.titleEn || r.titleVi) : r.titleVi) + "</h4>" +
          '<div class="hanzi" style="font-size:0.86rem;color:var(--text-muted);">' + esc((r.titleZh || "") + (r.traditionalZh && r.traditionalZh !== r.titleZh ? " / " + r.traditionalZh : "") + " · " + (r.pinyin || "") + " · " + (r.hanViet || "")) + " " + speakBtn(r.titleZh) + "</div>" +
          '<div style="font-size:0.78rem;color:var(--text-muted);"><strong>' + (enM ? "Origin:" : "Xuất thổ:") + "</strong> " + esc(r.originSite || "") + "</div>" +
          '<div style="' + subPanelStyle() + '"><div><strong>' + (enM ? "Material:" : "Chất liệu:") + "</strong> " + esc(loc(r.materialComposition, enM)) + '</div><div style="margin-top:0.25rem;"><strong>' + (enM ? "Casting/Kiln Craft:" : "Kỹ nghệ chế tác:") + "</strong> " + esc(loc(r.castingOrKilnTech, enM)) + "</div></div>" +
          '<p style="margin:0;font-size:0.83rem;line-height:1.6;">' + esc(loc(r.culturalMeaning, enM)) + "</p>" +
          (hs.length ? '<ul style="margin:0.15rem 0 0 1.1rem;padding:0;font-size:0.78rem;color:var(--text-muted);line-height:1.5;">' + hs.map(function (h) { return "<li><strong>" + esc(enM ? (h.labelEn || h.labelVi) : h.labelVi) + ":</strong> " + esc(enM ? (h.detailEn || h.detailVi) : h.detailVi) + "</li>"; }).join("") + "</ul>" : "") +
          (r.vietnamMuseumParallelVi ? '<div style="font-size:0.79rem;color:var(--jade-green);"><strong>' + (enM ? "Vietnam Parallel:" : "Đối chứng Việt Nam:") + "</strong> " + esc(r.vietnamMuseumParallelVi) + "</div>" : "") +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-top:auto;padding-top:0.45rem;border-top:1px solid var(--hairline,#322D28);">' +
          '  <span style="font-size:0.76rem;color:#E5A93C;">' + esc(r.museumHolding || "") + "</span>" +
          '  <button type="button" class="btn btn-primary btn-sm" data-action="open-artifact" data-id="' + esc(r.id) + '">' + (enM ? "Inspect Artifact Dossier →" : "Mở Hồ sơ Bảo vật →") + "</button>" +
          "</div></article>";
      }).join("") + "</div>" + pagerHtml("pgRelic", sl.total, sl.pageIdx, enM);
    }

    return '<section style="' + boxStyle("var(--imperial-gold,#E5A93C)") + '">' +
      '<div class="editorial-kicker" style="color:#E5A93C;">' + (enM ? "CURATED NATIONAL TREASURES & EPIGRAPHY ARCHIVE" : "KHO TÀNG BẢO VẬT BẢO TÀNG (#200–#319) & 80 VĂN KHẮC KIM THẠCH") + "</div>" +
      '<h3 style="margin:0.2rem 0 0.75rem;font-family:var(--font-editorial);">' + (enM ? "120 Newly Cataloged Relics · 80 Bronze, Stone & Bamboo Epigraphy Rubbings" : "120 Hiện Vật Khảo Cổ Luyện Kim · 80 Bia Ký & Minh Văn Đối Chứng") + "</h3>" +
      renderTabs("tabRelic", [{ id: "relics", vi: "120 Bảo Vật (#200–#319)", en: "120 Museum Relics" }, { id: "epigraphy", vi: "80 Văn Khắc Kim Thạch", en: "80 Epigraphy Rubbings" }], st.tabRelic, enM) +
      filterInput("qRelic", st.qRelic, "Tìm cổ vật, niên đại, minh văn, chất liệu hoặc bảo tàng...", "Filter relics or epigraphy rubbings...", enM) +
      body + "</section>";
  }

  // 4. HISTORY: 64 Historical Maps & 432 Waypoints
  function renderHistoryCartography(enM) {
    var cart = window.CCE_V13_CARTOGRAPHY_64 && window.CCE_V13_CARTOGRAPHY_64.maps;
    if (!Array.isArray(cart)) { hydrate("v13-cartography-pack"); return loadingBox(enM, "64 Bản Đồ Lịch Sử & Tọa Độ", "64 Historical Maps & Silk Road Waypoints"); }
    var sl = sliceList(cart, st.qHist, function (m) {
      return [m.titleVi, m.titleEn, m.titleZh, m.dynastyOrEra, m.category, m.historicalShiftVi].join(" ");
    }, "pgHist");
    return '<section style="' + boxStyle("var(--imperial-red)") + '">' +
      '<div class="editorial-kicker" style="color:var(--imperial-red);">' + (enM ? "HISTORICAL CARTOGRAPHY & GEOPOLITICAL WAYPOINTS" : "BẢN ĐỒ HỌC LỊCH SỬ & 432 TỌA ĐỘ GIAO THƯƠNG") + "</div>" +
      '<h3 style="margin:0.2rem 0 0.75rem;font-family:var(--font-editorial);">' + (enM ? "64 Dynastic, Caravan & Maritime Atlases" : "64 Bản Đồ Cương Vực, Lục Địa & Hải Trình Cổ Đại") + "</h3>" +
      filterInput("qHist", st.qHist, "Tìm bản đồ theo triều đại, tuyến đường, tọa độ...", "Filter historical maps by dynasty or route...", enM) +
      '<div class="grid grid-2" style="gap:0.85rem;">' + sl.items.map(function (mp) {
        var wps = Array.isArray(mp.waypoints) ? mp.waypoints : [];
        var srcs = Array.isArray(mp.cartographicSources) ? mp.cartographicSources : [];
        var shiftTxt = enM ? (mp.historicalShiftEn || mp.historicalShiftVi || "") : (mp.historicalShiftVi || mp.historicalShiftEn || "");
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--imperial-red);font-family:var(--font-mono);">' + esc((mp.dynastyOrEra || "") + " · " + (mp.yearRange || "") + " · " + (mp.category || "")) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (mp.titleEn || mp.titleVi) : mp.titleVi) + ' <span class="hanzi">' + esc(mp.titleZh || "") + "</span></h4>" +
          (shiftTxt ? '<p style="margin:0;font-size:0.82rem;line-height:1.55;color:var(--text-secondary);">' + esc(shiftTxt) + "</p>" : "") +
          '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Historical Waypoints (" + wps.length + "):" : "Các điểm mốc tọa độ (" + wps.length + "):") + "</strong>" +
          '<ul style="margin:0.25rem 0 0 1.1rem;padding:0;font-size:0.79rem;line-height:1.5;">' + wps.map(function (w) {
            return "<li><strong>" + esc((w.nameVi || w.name || "") + (w.nameZh ? " (" + w.nameZh + ")" : "")) + "</strong>" +
              (w.lat ? " <code>[" + esc(w.lat + ", " + w.lng) + "]</code>" : "") +
              (w.historicalNoteVi ? " — " + esc(w.historicalNoteVi) : "") + "</li>";
          }).join("") + "</ul></div>" +
          (srcs.length ? '<div style="font-size:0.76rem;color:var(--text-muted);"><strong>' + (enM ? "Cartographic Sources:" : "Thư tịch địa chí:") + "</strong> " + esc(srcs.join(" · ")) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgHist", sl.total, sl.pageIdx, enM) + "</section>";
  }

  // 5. LIBRARY: 120 Poems + 32 Prose Excerpts (100% Full Original, Translation, Word-by-Word & Critique)
  function renderLibraryLiterature152(enM) {
    var lit = window.CCE_V13_LITERATURE;
    if (!lit) { hydrate("v13-lit-pack"); return loadingBox(enM, "152 Trích Đoạn Tản Văn & Đường–Tống Thi Ca", "152 Classical Prose & Poetry Works"); }
    var body = "";
    if (st.tabLib === "prose") {
      var prs = lit.proseExcerpts || [];
      var slPr = sliceList(prs, st.qLib, function (p) {
        return [p.titleVi, p.titleEn, p.titleZh, p.workId, p.excerptZh, p.translationVi, p.historicalAndSocialNoteVi].join(" ");
      }, "pgLib");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slPr.items.map(function (pr) {
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--jade-green);font-family:var(--font-mono);">' + esc((pr.workId || "").toUpperCase() + (pr.chapterNo ? " · Hồi/Chương " + pr.chapterNo : "")) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (pr.titleEn || pr.titleVi) : pr.titleVi) + ' <span class="hanzi">' + esc(pr.titleZh || "") + "</span> " + speakBtn(pr.excerptZh) + "</h4>" +
          '<div class="hanzi" style="font-size:0.96rem;line-height:1.75;white-space:pre-line;background:var(--bg-surface,#1A1816);padding:0.65rem 0.75rem;border-left:3px solid var(--jade-green);">' + esc(pr.excerptZh || "") + "</div>" +
          '<div style="font-size:0.8rem;color:var(--text-muted);line-height:1.55;"><strong>Pinyin:</strong> ' + esc(pr.pinyin || "") + (pr.hanViet ? "<br><strong>Hán-Việt:</strong> " + esc(pr.hanViet) : "") + "</div>" +
          '<p style="margin:0;font-size:0.84rem;line-height:1.65;"><strong>' + (enM ? "Translation:" : "Dịch nghĩa:") + "</strong> " + esc(enM ? (pr.translationEn || pr.translationVi) : pr.translationVi) + "</p>" +
          (pr.historicalAndSocialNoteVi ? '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Historical & Narrative Context:" : "Chú giải Lịch sử – Thi pháp:") + "</strong> " + esc(pr.historicalAndSocialNoteVi) + "</div>" : "") +
          (pr.vietnamReceptionVi ? '<div style="font-size:0.8rem;color:var(--jade-green);line-height:1.55;"><strong>' + (enM ? "Vietnamese Reception:" : "Tiếp nhận tại Việt Nam:") + "</strong> " + esc(pr.vietnamReceptionVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgLib", slPr.total, slPr.pageIdx, enM);
    } else {
      var pms = lit.poetryCorpus || [];
      var slPm = sliceList(pms, st.qLib, function (p) {
        return [p.titleVi, p.titleEn, p.titleZh, p.poetVi, p.dynasty, p.originalZh, p.poeticTranslationVi, p.critiqueVi].join(" ");
      }, "pgLib");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slPm.items.map(function (pm) {
        var wbw = Array.isArray(pm.wordByWord) ? pm.wordByWord : [];
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--jade-green);font-family:var(--font-mono);">' + esc((pm.dynasty || "") + " · " + (pm.poetVi || "") + (pm.poetZh ? " (" + pm.poetZh + ")" : "") + (pm.formMeterVi ? " · " + pm.formMeterVi : "")) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (pm.titleEn || pm.titleVi) : pm.titleVi) + ' <span class="hanzi">' + esc(pm.titleZh || "") + "</span> " + speakBtn(pm.originalZh) + "</h4>" +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.65rem;background:var(--bg-surface,#1A1816);padding:0.7rem;border-radius:4px;">' +
          '  <div class="hanzi" style="font-size:0.98rem;line-height:1.8;white-space:pre-line;border-right:1px solid var(--hairline,#322D28);padding-right:0.5rem;">' + esc(pm.originalZh || "") + "</div>" +
          '  <div style="font-size:0.84rem;line-height:1.75;white-space:pre-line;font-style:italic;color:var(--text-primary);">' + esc(enM ? (pm.literalTranslationEn || pm.poeticTranslationVi) : (pm.poeticTranslationVi || pm.literalTranslationEn)) + "</div>" +
          "</div>" +
          '<div style="font-size:0.79rem;color:var(--text-muted);white-space:pre-line;line-height:1.5;">' +
          (pm.pinyin ? "<strong>Pinyin:</strong>\n" + esc(pm.pinyin) + "\n" : "") +
          (pm.hanViet ? "<strong>Hán-Việt:</strong>\n" + esc(pm.hanViet) : "") + "</div>" +
          (wbw.length ? '<div style="display:flex;flex-wrap:wrap;gap:0.32rem;">' + wbw.map(function (w) {
            return '<span style="font-size:0.75rem;padding:0.2rem 0.45rem;border:1px solid var(--hairline,#322D28);border-radius:3px;background:var(--bg-surface,#1A1816);"><strong class="hanzi">' + esc(w.charZh || "") + "</strong> [" + esc(w.hanViet || w.pinyin || "") + "]: " + esc(enM ? (w.glossEn || w.glossVi) : w.glossVi) + "</span>";
          }).join("") + "</div>" : "") +
          '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Poetic Critique:" : "Bình giảng & Nghệ thuật:") + "</strong> " + esc(enM ? (pm.critiqueEn || pm.critiqueVi) : pm.critiqueVi) + "</div>" +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgLib", slPm.total, slPm.pageIdx, enM);
    }

    return '<section style="' + boxStyle("var(--jade-green)") + '">' +
      '<div class="editorial-kicker" style="color:var(--jade-green);">' + (enM ? "CHINESE CLASSICAL PROSE & POETRY CORPUS" : "VĂN KHỐ TẢN VĂN KINH ĐIỂN & THI CA TRUNG HOA") + "</div>" +
      '<h3 style="margin:0.2rem 0 0.75rem;font-family:var(--font-editorial);">' + (enM ? "120 Annotated Poems & 32 Classical Prose Excerpts" : "120 Bài Thơ Đối Chiếu Hán – Nôm & 32 Trích Đoạn Tản Văn Kinh Điển") + "</h3>" +
      renderTabs("tabLib", [{ id: "poetry", vi: "120 Tuyệt Tác Thi Ca", en: "120 Poems" }, { id: "prose", vi: "32 Trích Đoạn Tản Văn", en: "32 Prose Excerpts" }], st.tabLib, enM) +
      filterInput("qLib", st.qLib, "Tìm bài thơ, tác giả, triều đại hoặc câu trích...", "Search poems, poets, or classical prose...", enM) +
      body + "</section>";
  }

  // 6. TRADITIONAL: 120 TCM Materia Medica + 42 Four Arts & Martial + 32 Dishes + 96 Veg/Tea + 40 Operas
  function renderTraditionalHerbsAndOpera(enM) {
    var tcm = window.CCE_V13_TCM_ARTS;
    var eo = window.CCE_V13_EPIGRAPHY_OPERA;
    if (!tcm) hydrate("v13-tcm-arts-pack");
    if (!eo) hydrate("v13-epigraphy-pack");

    var banner = '<div class="epistemic-box" style="margin:0 0 0.85rem;border-left:3px solid var(--imperial-red);background:rgba(158,42,43,0.08);padding:0.75rem 0.95rem;font-size:0.82rem;">' +
      "<strong>" + (enM ? "Non-Clinical Disclaimer: " : "Giới hạn Nhận thức luận: ") + "</strong>" +
      esc(enM
        ? ((tcm && tcm.epistemicBannerEn) || "Historical pharmacology & cultural reference only — NOT clinical medical advice or prescription.")
        : ((tcm && tcm.epistemicBannerVi) || "Tư liệu khảo cứu lịch sử dược học & văn hóa Đông Á — KHÔNG thay thế chẩn đoán hay chỉ định y khoa.")) +
      "</div>";

    var body = "";
    if (st.tabTrad === "tcm") {
      var herbs = (tcm && tcm.materiaMedica120) || null;
      if (!Array.isArray(herbs)) return loadingBox(enM, "120 Dược Liệu Bản Thảo Học Lịch Sử", "120 Historical Materia Medica");
      var slH = sliceList(herbs, st.qTrad, function (h) { return [h.nameVi, h.nameEn, h.nameZh, h.latinBotanical, h.group, h.classicalTextRefVi].join(" "); }, "pgTrad");
      body = banner + '<div class="grid grid-2" style="gap:0.85rem;">' + slH.items.map(function (h) {
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--jade-green);font-family:var(--font-mono);">#' + esc(h.indexNum || "") + " · " + esc(h.group || "") + " · <em>" + esc(h.latinBotanical || "") + "</em></div>" +
          '<h4 style="margin:0.15rem 0;font-size:1rem;">' + esc(enM ? (h.nameEn || h.nameVi) : h.nameVi) + ' <span class="hanzi">' + esc(h.nameZh || "") + "</span> " + speakBtn(h.nameZh) + "</h4>" +
          '<div style="font-size:0.79rem;color:var(--text-muted);">' + esc(h.pinyin || "") + "</div>" +
          '<p style="margin:0;font-size:0.82rem;line-height:1.55;"><strong>' + (enM ? "Properties:" : "Tính vị quy kinh:") + "</strong> " + esc(enM ? (h.fourNaturesFiveFlavorsEn || h.fourNaturesFiveFlavorsVi) : h.fourNaturesFiveFlavorsVi) + "</p>" +
          '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Classical Citation:" : "Bản thảo cổ thư:") + "</strong> " + esc(enM ? (h.classicalTextRefEn || h.classicalTextRefVi) : h.classicalTextRefVi) + "</div>" +
          (h.vietnamParallelVi ? '<div style="font-size:0.79rem;color:var(--jade-green);"><strong>' + (enM ? "Nam Duoc Parallel:" : "Đối chiếu Nam Dược:") + "</strong> " + esc(h.vietnamParallelVi) + "</div>" : "") +
          (h.historicalCautionNoteVi ? '<div style="font-size:0.78rem;color:#E5A93C;"><strong>' + (enM ? "Caution History:" : "Lưu ý sử liệu:") + "</strong> " + esc(h.historicalCautionNoteVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgTrad", slH.total, slH.pageIdx, enM);
    } else if (st.tabTrad === "fourArts") {
      var fa = (tcm && tcm.fourArtsAndMartial) || null;
      if (!fa) return loadingBox(enM, "42 Tứ Nghệ Văn Nhân & Võ Học", "42 Four Arts & Martial Biomechanics");
      var faAll = []
        .concat((fa.guqinPieces12 || []).map(function (x) { return { kind: "Guqin · Cổ Cầm", item: x }; }))
        .concat((fa.weiqiConcepts12 || []).map(function (x) { return { kind: "Weiqi · Cờ Vây", item: x }; }))
        .concat((fa.calligraphyMasterworks12 || []).map(function (x) { return { kind: "Calligraphy · Thư Pháp", item: x }; }))
        .concat((fa.martialArtsBiomechanics6 || []).map(function (x) { return { kind: "Martial Biomechanics · Võ Thuật", item: x }; }));
      var slFa = sliceList(faAll, st.qTrad, function (w) {
        var it = w.item;
        return [w.kind, it.titleVi, it.titleEn, it.termVi, it.styleVi, it.titleZh, it.termZh, it.styleZh, it.techniqueNoteVi, it.tacticalLogicVi, it.brushworkAnatomyVi, it.biomechanicalPrincipleVi].join(" ");
      }, "pgTrad");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slFa.items.map(function (w) {
        var x = w.item;
        var tVi = x.titleVi || x.termVi || x.styleVi || "";
        var tEn = x.titleEn || x.termEn || x.styleEn || tVi;
        var tZh = x.titleZh || x.termZh || x.styleZh || "";
        var noteA = enM ? (x.techniqueNoteEn || x.tacticalLogicEn || x.brushworkAnatomyEn || x.biomechanicalPrincipleEn || x.techniqueNoteVi || x.tacticalLogicVi || x.brushworkAnatomyVi || x.biomechanicalPrincipleVi) : (x.techniqueNoteVi || x.tacticalLogicVi || x.brushworkAnatomyVi || x.biomechanicalPrincipleVi);
        var noteB = x.culturalNoteVi || x.strategicPhilosophyVi || x.museumHolding || x.forceGenerationVi || "";
        var extra = x.tuningModeVi || x.categoryVi || x.scriptStyle || x.historicalLineageVi || "";
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:#E5A93C;font-family:var(--font-mono);">' + esc(w.kind + (x.eraVi ? " · " + x.eraVi : (x.dynasty ? " · " + x.dynasty : (x.originRegion ? " · " + x.originRegion : "")))) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1rem;">' + esc(enM ? tEn : tVi) + ' <span class="hanzi">' + esc(tZh) + "</span> " + speakBtn(tZh) + "</h4>" +
          '<div style="font-size:0.79rem;color:var(--text-muted);">' + esc((x.pinyin || "") + (x.pentatonicScale ? " · " + x.pentatonicScale : (x.artistVi ? " · " + x.artistVi : ""))) + "</div>" +
          (extra ? '<div style="font-size:0.79rem;color:var(--jade-green);">' + esc(extra) + "</div>" : "") +
          '<p style="margin:0;font-size:0.82rem;line-height:1.6;">' + esc(noteA || "") + "</p>" +
          (noteB ? '<div style="' + subPanelStyle() + '">' + esc(noteB) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgTrad", slFa.total, slFa.pageIdx, enM);
    } else if (st.tabTrad === "imperial") {
      var dishArr = (tcm && tcm.imperialCuisine32) || null;
      if (!Array.isArray(dishArr)) return loadingBox(enM, "32 Ngự Thiện Mãn–Hán", "32 Imperial Banquet Dishes");
      var slI = sliceList(dishArr, st.qTrad, function (d) { return [d.nameVi, d.nameEn, d.nameZh, d.courseGroup, d.dynastyOriginVi, d.culinaryTechniqueVi].join(" "); }, "pgTrad");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slI.items.map(function (d) {
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:#E5A93C;font-family:var(--font-mono);">' + esc((d.courseGroup || "") + " · " + (d.dynastyOriginVi || "")) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1rem;">' + esc(enM ? (d.nameEn || d.nameVi) : d.nameVi) + ' <span class="hanzi">' + esc(d.nameZh || "") + "</span> " + speakBtn(d.nameZh) + "</h4>" +
          '<div style="font-size:0.79rem;color:var(--text-muted);">' + esc(d.pinyin || "") + "</div>" +
          '<p style="margin:0;font-size:0.82rem;line-height:1.6;">' + esc(enM ? (d.culinaryTechniqueEn || d.culinaryTechniqueVi) : d.culinaryTechniqueVi) + "</p>" +
          (d.servingRitualVi ? '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Serving Ritual:" : "Nghi thức Dâng tiệc:") + "</strong> " + esc(d.servingRitualVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgTrad", slI.total, slI.pageIdx, enM);
    } else if (st.tabTrad === "vegTea") {
      var vt = (tcm && tcm.templeVegetarianAndTea) || null;
      if (!vt) return loadingBox(enM, "96 Trai Phạn Thiền Tự & Nghi Thức Trà", "96 Monastic Vegetarian & Zen Tea");
      var vtAll = []
        .concat((vt.vegetarianDishes64 || []).map(function (x) { return { kind: "Thiền Trai · Vegetarian", item: x }; }))
        .concat((vt.zenTeaRituals32 || []).map(function (x) { return { kind: "Trà Đạo · Zen Tea", item: x }; }));
      var slVt = sliceList(vtAll, st.qTrad, function (w) {
        var x = w.item;
        return [w.kind, x.nameVi, x.titleVi, x.nameEn, x.titleEn, x.nameZh, x.titleZh, x.plantIngredientsVi, x.techniqueVi, x.stepSequenceVi].join(" ");
      }, "pgTrad");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slVt.items.map(function (w) {
        var x = w.item;
        var tVi = x.nameVi || x.titleVi || "";
        var tEn = x.nameEn || x.titleEn || tVi;
        var tZh = x.nameZh || x.titleZh || "";
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--jade-green);font-family:var(--font-mono);">' + esc(w.kind + " · " + (x.monasteryTradition || x.eraSchool || "")) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1rem;">' + esc(enM ? tEn : tVi) + ' <span class="hanzi">' + esc(tZh) + "</span> " + speakBtn(tZh) + "</h4>" +
          '<div style="font-size:0.79rem;color:var(--text-muted);">' + esc(x.pinyin || "") + "</div>" +
          '<p style="margin:0;font-size:0.82rem;line-height:1.55;"><strong>' + (x.plantIngredientsVi ? (enM ? "Ingredients:" : "Nguyên liệu:") : (enM ? "Vessels & Heat:" : "Trà khí & Nhiệt độ:")) + "</strong> " + esc(x.plantIngredientsVi || x.waterTempAndVesselVi || "") + "</p>" +
          '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Technique / Steps:" : "Kỹ thuật chế tác:") + "</strong> " + esc(enM ? (x.techniqueEn || x.stepSequenceEn || x.techniqueVi || x.stepSequenceVi) : (x.techniqueVi || x.stepSequenceVi)) + "</div>" +
          (x.zenPrincipleVi || x.culturalNoteVi ? '<div style="font-size:0.79rem;color:#E5A93C;"><strong>' + (enM ? "Zen Ethos:" : "Ý vị Thiền gia:") + "</strong> " + esc(x.zenPrincipleVi || x.culturalNoteVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgTrad", slVt.total, slVt.pageIdx, enM);
    } else {
      var ops = (eo && eo.operas) || null;
      if (!Array.isArray(ops)) return loadingBox(enM, "40 Vở Hí Kịch Truyền Thống", "40 Traditional Operas");
      var slO = sliceList(ops, st.qTrad, function (o) { return [o.titleVi, o.titleEn, o.titleZh, o.operaGenre, o.musicalModeVi, o.synopsisVi].join(" "); }, "pgTrad");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slO.items.map(function (op) {
        var roles = Array.isArray(op.roleTypes) ? op.roleTypes.join(" · ") : (op.roleTypes || "");
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--imperial-red);font-family:var(--font-mono);">' + esc(String(op.operaGenre || "").toUpperCase()) + (roles ? " · " + esc(roles) : "") + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (op.titleEn || op.titleVi) : op.titleVi) + ' <span class="hanzi">' + esc(op.titleZh || "") + "</span> " + speakBtn(op.titleZh) + "</h4>" +
          (op.signatureAriaZh ? '<div class="hanzi" style="font-size:0.9rem;background:var(--bg-surface,#1A1816);padding:0.5rem 0.65rem;border-left:2px solid var(--imperial-red);">' + esc(op.signatureAriaZh) + " " + speakBtn(op.signatureAriaZh) + "</div>" : "") +
          '<p style="margin:0;font-size:0.82rem;line-height:1.6;">' + esc(enM ? (op.synopsisEn || op.synopsisVi || "") : (op.synopsisVi || "")) + "</p>" +
          '<div style="' + subPanelStyle() + '"><div><strong>' + (enM ? "Musical Mode:" : "Làn điệu & Nhạc khí:") + "</strong> " + esc(op.musicalModeVi || "") + '</div><div style="margin-top:0.25rem;"><strong>' + (enM ? "Costume & Makeup:" : "Phục trang & Kiểm phổ:") + "</strong> " + esc(op.costumeMakeupSpecVi || "") + "</div>" + (op.videoVisualNotesVi ? '<div style="margin-top:0.25rem;color:var(--jade-green);"><strong>' + (enM ? "Stage Choreography:" : "Vũ đạo sân khấu:") + "</strong> " + esc(op.videoVisualNotesVi) + "</div>" : "") + "</div>" +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgTrad", slO.total, slO.pageIdx, enM);
    }

    return '<section style="' + boxStyle("var(--jade-green)") + '">' +
      '<div class="editorial-kicker" style="color:var(--jade-green);">' + (enM ? "BOTANICAL HISTORY, FOUR ARTS, GASTRONOMY & STAGE" : "BẢN THẢO HỌC, TỨ NGHỆ VĂN NHÂN, NGỰ THIỆN, TRAI TRÀ & HÍ KỊCH") + "</div>" +
      '<h3 style="margin:0.2rem 0 0.75rem;font-family:var(--font-editorial);">' + (enM ? "120 Materia Medica · 42 Four Arts · 32 Banquet Dishes · 96 Veg/Tea · 40 Operas" : "120 Vị Thuốc · 42 Tứ Nghệ Võ Học · 32 Ngự Thiện · 96 Trai Phạn Trà · 40 Hí Kịch") + "</h3>" +
      renderTabs("tabTrad", [
        { id: "tcm", vi: "120 Bản Thảo Sử", en: "120 Materia Medica" },
        { id: "fourArts", vi: "42 Tứ Nghệ & Võ Học", en: "42 Four Arts" },
        { id: "imperial", vi: "32 Ngự Thiện Mãn–Hán", en: "32 Imperial Dishes" },
        { id: "vegTea", vi: "96 Trai Phạn & Trà", en: "96 Veg & Tea" },
        { id: "opera", vi: "40 Vở Hí Kịch", en: "40 Operas" }
      ], st.tabTrad, enM) +
      filterInput("qTrad", st.qTrad, "Lọc dược liệu, cầm kỳ thư họa, ngự thiện, trà thiền hoặc hí kịch...", "Filter materia medica, four arts, dishes, or operas...", enM) +
      body + "</section>";
  }

  // 7. SINO-VIETNAM: 48 Sinosphere Axes + 400 Paleography Roots + 160 Chengyu + 60 Dialects
  function renderSinosphereAndPaleo(enM) {
    var sino = window.CCE_V13_SINOSPHERE_ATLAS && window.CCE_V13_SINOSPHERE_ATLAS.entries;
    var paleo = window.CCE_V13_PALEOGRAPHY;
    if (!sino) hydrate("v13-sinosphere-pack");
    if (!paleo) hydrate("v13-paleo-pack");

    var body = "";
    if (st.tabSv === "sinosphere") {
      if (!Array.isArray(sino)) return loadingBox(enM, "48 Trục Đồng Văn Đông Á (CN-VN-JP-KR)", "48 Sinosphere Parallel Axes");
      var slS = sliceList(sino, st.qSv, function (s) { return [s.conceptVi, s.conceptEn, s.sharedHanzi, s.axis, s.comparativeThesisVi].join(" "); }, "pgSv");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slS.items.map(function (s) {
        var cty = function (lbl, obj) {
          if (!obj) return "";
          return '<div style="' + subPanelStyle() + '"><strong>' + lbl + ":</strong> " + esc(obj.term || "") +
            (obj.noteVi ? '<div style="font-size:0.78rem;color:var(--text-secondary);margin-top:0.2rem;">' + esc(obj.noteVi) + "</div>" : "") + "</div>";
        };
        var thesis = enM ? (s.comparativeThesisEn || s.comparativeThesisVi || "") : (s.comparativeThesisVi || s.comparativeThesisEn || "");
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--imperial-red);font-family:var(--font-mono);">' + esc(s.axis || "") + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (s.conceptEn || s.conceptVi) : s.conceptVi) + ' <span class="hanzi">' + esc(s.sharedHanzi || "") + "</span> " + speakBtn(s.sharedHanzi) + "</h4>" +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.45rem;">' +
          cty("CN · Trung Quốc", s.china) + cty("VN · Việt Nam", s.vietnam) + cty("JP · Nhật Bản", s.japan) + cty("KR · Triều Tiên", s.korea) +
          "</div>" +
          (thesis ? '<p style="margin:0.2rem 0 0;font-size:0.82rem;line-height:1.58;color:var(--text-secondary);"><strong>' + (enM ? "Comparative Thesis:" : "Tổng luận Tứ Quốc:") + "</strong> " + esc(thesis) + "</p>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgSv", slS.total, slS.pageIdx, enM);
    } else if (st.tabSv === "paleo") {
      var roots = paleo && paleo.hanziPaleography;
      if (!Array.isArray(roots)) return loadingBox(enM, "400 Tự Nguyên Cổ Tự 4 Tầng", "400 Paleography Script Evolutions");
      var slP = sliceList(roots, st.qSv, function (r) {
        return [r.hanzi, r.pinyin, r.hanViet, r.meaningVi, r.meaningEn, r.liushuCategory, r.domain, r.oracleBoneNoteVi].join(" ");
      }, "pgSv");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slP.items.map(function (r) {
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--jade-green);font-family:var(--font-mono);">' + esc((r.domain || "") + " · " + (r.liushuCategory || "")) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.15rem;"><span class="hanzi">' + esc(r.hanzi || "") + "</span>" + (r.traditionalZh && r.traditionalZh !== r.hanzi ? ' <span class="hanzi" style="color:var(--text-muted);">(' + esc(r.traditionalZh) + ")</span>" : "") + " · " + esc((r.pinyin || "") + " · " + (r.hanViet || "")) + " " + speakBtn(r.hanzi) + "</h4>" +
          '<div style="font-size:0.85rem;font-weight:600;">' + esc(enM ? (r.meaningEn || r.meaningVi) : r.meaningVi) + "</div>" +
          (r.radicalBreakdown ? '<div style="font-size:0.78rem;color:#E5A93C;">' + esc(r.radicalBreakdown) + "</div>" : "") +
          '<div style="' + subPanelStyle() + '">' +
          (r.oracleBoneNoteVi ? '<div><strong>Giáp cốt:</strong> ' + esc(r.oracleBoneNoteVi) + "</div>" : "") +
          (r.bronzeScriptNoteVi ? '<div style="margin-top:0.2rem;"><strong>Kim văn:</strong> ' + esc(r.bronzeScriptNoteVi) + "</div>" : "") +
          (r.sealScriptNoteVi ? '<div style="margin-top:0.2rem;"><strong>Tiểu triện:</strong> ' + esc(r.sealScriptNoteVi) + "</div>" : "") +
          (r.kaishuNoteVi ? '<div style="margin-top:0.2rem;"><strong>Khải thư:</strong> ' + esc(r.kaishuNoteVi) + "</div>" : "") +
          (r.etymologyEvolutionVi ? '<div style="margin-top:0.2rem;">' + esc(r.etymologyEvolutionVi) + "</div>" : "") +
          "</div>" +
          (r.sinoVietNuanceVi ? '<div style="font-size:0.79rem;color:var(--jade-green);"><strong>Sắc thái Hán-Việt:</strong> ' + esc(r.sinoVietNuanceVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgSv", slP.total, slP.pageIdx, enM);
    } else if (st.tabSv === "chengyu") {
      var cys = paleo && paleo.chengyuCorpus;
      if (!Array.isArray(cys)) return loadingBox(enM, "160 Thành Ngữ Điển Cố & Xuất Xứ", "160 Idioms & Classical Sources");
      var slY = sliceList(cys, st.qSv, function (c) { return [c.chengyuZh, c.hanViet, c.meaningVi, c.meaningEn, c.sourceText, c.historicalStoryVi].join(" "); }, "pgSv");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slY.items.map(function (c) {
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:#E5A93C;font-family:var(--font-mono);">' + esc((c.eraGroup || "") + (c.registerTone ? " · Tone: " + c.registerTone : "")) + "</div>" +
          '<div class="hanzi" style="font-size:1.12rem;font-weight:800;">' + esc(c.chengyuZh || "") + " " + speakBtn(c.chengyuZh) + "</div>" +
          '<div style="font-size:0.8rem;color:var(--jade-green);font-weight:700;">' + esc((c.pinyin || "") + " · " + (c.hanViet || "")) + "</div>" +
          '<p style="margin:0;font-size:0.83rem;line-height:1.55;">' + esc(enM ? (c.meaningEn || c.meaningVi) : c.meaningVi) + "</p>" +
          '<div style="' + subPanelStyle() + '"><strong>' + esc(c.sourceText || "Điển cố lịch sử") + ":</strong> " + esc(c.historicalStoryVi || "") + "</div>" +
          (c.vietnameseProverbEquivalent ? '<div style="font-size:0.79rem;color:#E5A93C;"><strong>' + (enM ? "Vietnamese Idiom Parallel:" : "Tương đương Việt ngữ:") + "</strong> " + esc(c.vietnameseProverbEquivalent) + "</div>" : "") +
          ((c.b2bAndHskUsageEn || c.b2bAndHskUsageVi) ? '<div style="font-size:0.79rem;color:var(--text-secondary);"><strong>' + (enM ? "Register & B2B/HSK Use:" : "Ngữ cảnh B2B & HSK:") + "</strong> " + esc(enM ? (c.b2bAndHskUsageEn || c.b2bAndHskUsageVi) : c.b2bAndHskUsageVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgSv", slY.total, slY.pageIdx, enM);
    } else {
      var dials = paleo && paleo.dialectComparisons;
      if (!Array.isArray(dials)) return loadingBox(enM, "60 Bảng So Sánh 4 Phương Ngữ Hán", "60 Four-Dialect Comparisons");
      var slDl = sliceList(dials, st.qSv, function (d) { return [d.hanzi, d.meaningVi, d.meaningEn, d.theme, d.phonologyNoteVi].join(" "); }, "pgSv");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slDl.items.map(function (d) {
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:1.05rem;font-weight:700;"><span class="hanzi">' + esc(d.hanzi || "") + "</span> — " + esc(enM ? (d.meaningEn || d.meaningVi) : d.meaningVi) + " " + speakBtn(d.hanzi) + "</div>" +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:0.35rem;font-size:0.78rem;">' +
          '  <div><strong>Mandarin:</strong> ' + esc((d.mandarin && (d.mandarin.pinyin || d.mandarin.roman)) || d.mandarin || "") + (d.mandarin && d.mandarin.ipa ? " <code>" + esc(d.mandarin.ipa) + "</code>" : "") + "</div>" +
          '  <div><strong>Cantonese:</strong> ' + esc((d.cantonese && (d.cantonese.jyutping || d.cantonese.roman)) || d.cantonese || "") + (d.cantonese && d.cantonese.ipa ? " <code>" + esc(d.cantonese.ipa) + "</code>" : "") + "</div>" +
          '  <div><strong>Hokkien:</strong> ' + esc((d.hokkien && (d.hokkien.poj || d.hokkien.roman)) || d.hokkien || "") + (d.hokkien && d.hokkien.ipa ? " <code>" + esc(d.hokkien.ipa) + "</code>" : "") + "</div>" +
          '  <div><strong>Wu (Shanghai):</strong> ' + esc((d.wuShanghai && (d.wuShanghai.romanization || d.wuShanghai.roman)) || d.wuShanghai || "") + (d.wuShanghai && d.wuShanghai.ipa ? " <code>" + esc(d.wuShanghai.ipa) + "</code>" : "") + "</div>" +
          (d.sichuanese ? '  <div><strong>Sichuanese:</strong> ' + esc((d.sichuanese.pinyin || "") + (d.sichuanese.ipa ? " " + d.sichuanese.ipa : "")) + "</div>" : "") +
          (d.sinoVietnamese ? '  <div><strong>Sino-VN:</strong> ' + esc((d.sinoVietnamese.reading || "") + (d.sinoVietnamese.middleChineseCoda ? " (" + d.sinoVietnamese.middleChineseCoda + ")" : "")) + "</div>" : "") +
          "</div>" +
          ((d.phonologyNoteEn || d.phonologyNoteVi) ? '<div style="' + subPanelStyle() + '">' + esc(enM ? (d.phonologyNoteEn || d.phonologyNoteVi) : d.phonologyNoteVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgSv", slDl.total, slDl.pageIdx, enM);
    }

    return '<section style="' + boxStyle("var(--imperial-red)") + '">' +
      '<div class="editorial-kicker" style="color:var(--imperial-red);">' + (enM ? "EAST ASIAN SINOSPHERE, PALEOGRAPHY, CHENGYU & SINITIC DIALECTS" : "ĐỊA ĐỒ ĐỒNG VĂN TỨ QUỐC (CN–VN–JP–KR), 400 CỔ TỰ, THÀNH NGỮ & PHƯƠNG NGỮ") + "</div>" +
      '<h3 style="margin:0.2rem 0 0.75rem;font-family:var(--font-editorial);">' + (enM ? "48 Sinosphere Axes · 400 Paleography Roots · 160 Chengyu · 60 Dialects" : "48 Trục Đồng Văn · 400 Cổ Tự · 160 Thành Ngữ · 60 Phương Ngữ") + "</h3>" +
      renderTabs("tabSv", [
        { id: "sinosphere", vi: "48 Trục Đồng Văn (CN-VN-JP-KR)", en: "48 Sinosphere Axes" },
        { id: "paleo", vi: "400 Tự Nguyên Cổ Tự", en: "400 Paleography" },
        { id: "chengyu", vi: "160 Thành Ngữ Điển Cố", en: "160 Chengyu" },
        { id: "dialects", vi: "60 Phương Ngữ Hoa", en: "60 Dialects" }
      ], st.tabSv, enM) +
      filterInput("qSv", st.qSv, "Lọc khái niệm, cổ tự Giáp cốt, thành ngữ hoặc phương ngữ...", "Filter Sinosphere concepts, paleography, idioms, or dialects...", enM) +
      body + "</section>";
  }

  // 8. BUSINESS: 16 B2B Sectors + 120 Contract Clauses
  function renderBusinessB2B(enM) {
    var b2b = window.CCE_V13_B2B_VERTICALS;
    if (!b2b) { hydrate("v13-b2b-pack"); return loadingBox(enM, "16 Ngành B2B Dọc & 120 Điều Khoản ACFTA 3.0", "16 B2B Vertical Sectors & 120 Contract Clauses"); }
    var body = "";
    if (st.tabBiz === "sectors") {
      var secs = b2b.verticalSectors || [];
      var slB = sliceList(secs, st.qBiz, function (s) { return [s.sectorVi, s.sectorEn, s.sectorZh, s.hsCodePrefix, s.hubCitiesZh, s.acfta30TariffNoteVi].join(" "); }, "pgBiz");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slB.items.map(function (s) {
        var hubs = Array.isArray(s.hubCitiesZh) ? s.hubCitiesZh.join(" · ") : (s.hubCitiesZh || "");
        var checks = Array.isArray(s.complianceChecklistZh) ? s.complianceChecklistZh : [s.complianceChecklistZh].filter(Boolean);
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--jade-green);font-family:var(--font-mono);">HS ' + esc(s.hsCodePrefix || "") + " · " + esc(hubs) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (s.sectorEn || s.sectorVi) : s.sectorVi) + ' <span class="hanzi">' + esc(s.sectorZh || "") + "</span></h4>" +
          '<ul style="margin:0;padding:0 0 0 1.15rem;font-size:0.8rem;line-height:1.5;color:var(--text-secondary);">' + checks.map(function (ch) { return "<li>" + esc(ch) + "</li>"; }).join("") + "</ul>" +
          '<div style="font-size:0.79rem;color:#E5A93C;"><strong>AQL / Payment:</strong> ' + esc((s.inspectionAql || "") + " · " + (s.paymentTermsNorm || "")) + "</div>" +
          (s.acfta30TariffNoteVi ? '<div style="' + subPanelStyle() + '"><strong>ACFTA 3.0 & Form E:</strong> ' + esc(s.acfta30TariffNoteVi) + "</div>" : "") +
          ((s.riskTrapEn || s.riskTrapVi) ? '<div style="font-size:0.8rem;color:var(--imperial-red);line-height:1.55;"><strong>' + (enM ? "Procurement Risk Trap:" : "Cạm bẫy Thu mua & Phòng ngừa:") + "</strong> " + esc(enM ? (s.riskTrapEn || s.riskTrapVi) : s.riskTrapVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgBiz", slB.total, slB.pageIdx, enM);
    } else {
      var cls = b2b.contractClauses || [];
      var slCl = sliceList(cls, st.qBiz, function (c) { return [c.titleVi, c.titleEn, c.titleZh, c.clauseVi, c.clauseZh, c.domain].join(" "); }, "pgBiz");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slCl.items.map(function (c) {
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.72rem;color:var(--imperial-red);font-family:var(--font-mono);">' + esc(c.domain || "Clause") + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:0.98rem;">' + esc(enM ? (c.titleEn || c.titleVi) : c.titleVi) + ' <span class="hanzi">' + esc(c.titleZh || "") + "</span> " + speakBtn(c.clauseZh) + "</h4>" +
          '<div class="hanzi" style="font-size:0.85rem;line-height:1.65;background:var(--bg-surface,#1A1816);padding:0.55rem 0.65rem;border-left:3px solid var(--jade-green);">' + esc(c.clauseZh || "") + "</div>" +
          '<p style="margin:0;font-size:0.82rem;line-height:1.6;color:var(--text-secondary);">' + esc(enM ? (c.clauseEn || c.clauseVi) : c.clauseVi) + "</p>" +
          (c.negotiationTipVi ? '<div style="' + subPanelStyle() + 'color:var(--jade-green);"><strong>' + (enM ? "Negotiation Note:" : "Lưu ý Đàm phán VN–CN:") + "</strong> " + esc(c.negotiationTipVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgBiz", slCl.total, slCl.pageIdx, enM);
    }

    return '<section style="' + boxStyle("var(--jade-green)") + '">' +
      '<div class="editorial-kicker" style="color:var(--jade-green);">' + (enM ? "B2B SUPPLY CHAIN CORRIDORS & TRILINGUAL CONTRACT CLAUSES" : "16 NGÀNH B2B DỌC & 120 ĐIỀU KHOẢN HỢP ĐỒNG ACFTA 3.0") + "</div>" +
      '<h3 style="margin:0.2rem 0 0.75rem;font-family:var(--font-editorial);">' + (enM ? "Industrial Hubs, HS Prefixes, AQL Inspections & Bilingual Legal Clauses" : "Tâm Điểm Công Nghiệp Trung Quốc, Mã HS & Điều Khoản Pháp Lý Song Ngữ") + "</h3>" +
      renderTabs("tabBiz", [{ id: "sectors", vi: "16 Ngành B2B Trọng Điểm", en: "16 Vertical Sectors" }, { id: "clauses", vi: "120 Điều Khoản Hợp Đồng", en: "120 Contract Clauses" }], st.tabBiz, enM) +
      filterInput("qBiz", st.qBiz, "Lọc theo mã HS, thành phố công xưởng hoặc điều khoản...", "Filter HS prefixes, manufacturing hubs, or clauses...", enM) +
      body + "</section>";
  }

  // 9. LEARNING & CRITIQUE: 36 Universities (#25-#60), 100 HSK 7-9 Passages, 2 Mock Exams, 60 Debates, 24 Tracks
  function renderLearningAcademyExpansion(enM) {
    var acad = window.CCE_V13_ACADEMY_EXP;
    var qz = window.CCE_V13_QUIZ_1000;
    var gt = window.CCE_V13_GRAPH_TRACKS;
    if (!acad) hydrate("v13-academy-pack");
    if (!qz) hydrate("v13-quiz1000-pack");
    if (!gt) hydrate("v13-graph-tracks-pack");

    var body = "";
    if (st.tabLrn === "uni36") {
      var unis = acad && acad.universities36;
      if (!Array.isArray(unis)) return loadingBox(enM, "36 Đại Học Song Nhất Lưu (#25–#60)", "36 Double First-Class Universities");
      var slU = sliceList(unis, st.qLrn, function (u) { return [u.nameVi, u.nameEn, u.nameZh, u.cityVi, u.cscAgencyCode, u.campusHeritageVi].join(" "); }, "pgLrn");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slU.items.map(function (u) {
        var disps = enM ? (u.flagshipDisciplinesEn || u.flagshipDisciplinesVi) : u.flagshipDisciplinesVi;
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--jade-green);font-family:var(--font-mono);">#' + esc(u.indexNum || "") + " · " + esc(enM ? (u.cityEn || u.cityVi) : u.cityVi) + " · " + esc((u.tierTags || []).join(" / ")) + (u.cscAgencyCode ? " · CSC " + esc(u.cscAgencyCode) : "") + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (u.nameEn || u.nameVi) : u.nameVi) + "</h4>" +
          '<div class="hanzi" style="font-size:0.85rem;color:var(--text-muted);">' + esc((u.nameZh || "") + " · " + (u.pinyin || "") + " (" + (u.foundedYear || "") + ")") + " " + speakBtn(u.nameZh) + "</div>" +
          (Array.isArray(disps) && disps.length ? '<div style="font-size:0.79rem;color:#E5A93C;"><strong>' + (enM ? "Flagship Disciplines:" : "Ngành mũi nhọn:") + "</strong> " + esc(disps.join(" · ")) + "</div>" : "") +
          '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "CSC Scholarship:" : "Học bổng CSC:") + "</strong> " + esc(enM ? (u.cscScholarshipNoteEn || u.cscScholarshipNoteVi) : u.cscScholarshipNoteVi) + "</div>" +
          '<p style="margin:0;font-size:0.81rem;line-height:1.58;color:var(--text-secondary);">' + esc(enM ? (u.campusHeritageEn || u.campusHeritageVi) : u.campusHeritageVi) + "</p>" +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgLrn", slU.total, slU.pageIdx, enM);
    } else if (st.tabLrn === "hsk100") {
      var psgs = acad && acad.hsk79ReadingPassages100;
      if (!Array.isArray(psgs)) return loadingBox(enM, "100 Bài Đọc Hiểu HSK 7–9", "100 HSK 7-9 Reading Passages");
      var slP = sliceList(psgs, st.qLrn, function (p) { return [p.titleVi, p.titleEn, p.titleZh, p.topic, p.passageZh].join(" "); }, "pgLrn");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slP.items.map(function (p) {
        var qs = Array.isArray(p.questions) ? p.questions : [];
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--imperial-red);font-family:var(--font-mono);">' + esc((p.topic || "HSK 7-9") + " · " + (p.charCountZh || 0) + " chars") + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (p.titleEn || p.titleVi) : p.titleVi) + ' <span class="hanzi">' + esc(p.titleZh || "") + "</span></h4>" +
          '<div class="hanzi" style="font-size:0.92rem;line-height:1.75;background:var(--bg-surface,#1A1816);padding:0.65rem;border-left:2px solid var(--imperial-red);">' + esc(p.passageZh || "") + " " + speakBtn(p.passageZh) + "</div>" +
          (Array.isArray(p.keywordsHsk79) && p.keywordsHsk79.length ? '<div style="font-size:0.77rem;color:#E5A93C;"><strong>Keywords:</strong> ' + esc(p.keywordsHsk79.map(function (k) { return typeof k === "string" ? k : ((k.zh || k.hanzi || "") + (k.vi ? " (" + k.vi + ")" : "")); }).join(" · ")) + "</div>" : "") +
          qs.map(function (q) { return renderMcqBlock(q, enM); }).join("") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgLrn", slP.total, slP.pageIdx, enM);
    } else if (st.tabLrn === "mock2") {
      var mocks = acad && acad.hsk79MockExams2;
      if (!Array.isArray(mocks)) return loadingBox(enM, "2 Bộ Đề Thi Thử HSK 7–9 Hoàn Chỉnh (180 Phút)", "2 Complete HSK 7-9 Mock Exams");
      body = '<div style="display:flex;flex-direction:column;gap:1.1rem;">' + mocks.map(function (mx) {
        var lTasks = (mx.listeningSection && mx.listeningSection.tasks) || [];
        var rTiers = (mx.readingSection && mx.readingSection.tiers) || [];
        var tTasks = (mx.translationSection && mx.translationSection.tasks) || [];
        var wEssays = (mx.writingSection && mx.writingSection.essays) || [];
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.75rem;color:var(--jade-green);font-family:var(--font-mono);">' + esc((mx.focusDomain || "") + " · " + (mx.durationMinutes || 180) + " min") + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.1rem;">' + esc(enM ? (mx.titleEn || mx.titleVi) : mx.titleVi) + ' <span class="hanzi">' + esc(mx.titleZh || "") + "</span></h4>" +
          '<div style="' + subPanelStyle() + '"><strong>I. Listening (' + lTasks.length + ' tasks):</strong> ' + esc(enM ? (mx.listeningSection && mx.listeningSection.instructionsEn) : (mx.listeningSection && mx.listeningSection.instructionsVi)) +
          lTasks.map(function (lt, idx) {
            return '<div style="margin-top:0.55rem;padding-top:0.5rem;border-top:1px dashed var(--hairline,#322D28);">' +
              '<div class="hanzi" style="font-size:0.86rem;line-height:1.65;"><strong>Task ' + (idx + 1) + ":</strong> " + esc(lt.transcriptZh || "") + " " + speakBtn(lt.transcriptZh) + "</div>" +
              (lt.questions || []).map(function (q) { return renderMcqBlock(q, enM); }).join("") + "</div>";
          }).join("") + "</div>" +
          '<div style="' + subPanelStyle() + '"><strong>II. Reading Comprehension Tiers 7–9 (' + rTiers.length + '):</strong>' +
          rTiers.map(function (rt) {
            return '<div style="margin-top:0.55rem;padding-top:0.5rem;border-top:1px dashed var(--hairline,#322D28);">' +
              '<div style="font-weight:700;color:#E5A93C;margin-bottom:0.25rem;">' + esc(rt.tierLabelVi || ("Level " + rt.tierLevel)) + "</div>" +
              '<div class="hanzi" style="font-size:0.87rem;line-height:1.7;">' + esc(rt.passageZh || "") + " " + speakBtn(rt.passageZh) + "</div>" +
              (rt.questions || []).map(function (q) { return renderMcqBlock(q, enM); }).join("") + "</div>";
          }).join("") + "</div>" +
          '<div style="' + subPanelStyle() + '"><strong>III. Translation Section (' + tTasks.length + '):</strong>' +
          tTasks.map(function (tt, idx) {
            return '<div style="margin-top:0.5rem;"><strong>#' + (idx + 1) + ' <span class="hanzi">' + esc(tt.sourceZh || "") + "</span></strong><div style=\"margin-top:0.25rem;color:var(--jade-green);\">" + esc(enM ? (tt.referenceEn || tt.referenceVi) : (tt.referenceVi || "")) + "</div></div>";
          }).join("") + "</div>" +
          '<div style="' + subPanelStyle() + '"><strong>IV. Academic Essay Prompts (' + wEssays.length + '):</strong>' +
          wEssays.map(function (es, idx) {
            return '<div style="margin-top:0.45rem;"><div class="hanzi"><strong>Essay #' + (idx + 1) + ":</strong> " + esc(es.promptZh || "") + '</div><div style="color:var(--text-secondary);margin-top:0.2rem;">' + esc(enM ? (es.promptEn || es.promptVi) : es.promptVi) + "</div></div>";
          }).join("") + "</div></article>";
      }).join("") + "</div>";
    } else if (st.tabLrn === "critiques") {
      var crs = qz && qz.historicalCritiques;
      if (!Array.isArray(crs)) return loadingBox(enM, "60 Chuyên Đề Phản Biện Sử Học", "60 Historical Debates");
      var slCr = sliceList(crs, st.qLrn, function (c) { return [c.titleVi, c.titleEn, c.titleZh, c.thesisAVi, c.thesisBVi, c.synthesisVi].join(" "); }, "pgLrn");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slCr.items.map(function (c) {
        var srcs = Array.isArray(c.primarySourcesZh) ? c.primarySourcesZh : [];
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:#E5A93C;font-family:var(--font-mono);">' + esc(c.domain || "Critique") + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (c.titleEn || c.titleVi) : c.titleVi) + ' <span class="hanzi">' + esc(c.titleZh || "") + "</span></h4>" +
          '<p style="margin:0;font-size:0.82rem;line-height:1.58;"><strong>' + (enM ? "Thesis A:" : "Luận điểm A:") + "</strong> " + esc(enM ? (c.thesisAEn || c.thesisAVi) : c.thesisAVi) + "</p>" +
          '<p style="margin:0;font-size:0.82rem;line-height:1.58;color:var(--text-secondary);"><strong>' + (enM ? "Thesis B:" : "Luận điểm B:") + "</strong> " + esc(enM ? (c.thesisBEn || c.thesisBVi) : c.thesisBVi) + "</p>" +
          '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Historiographical Synthesis:" : "Tổng hợp & Đánh giá Sử học:") + "</strong> " + esc(enM ? (c.synthesisEn || c.synthesisVi) : c.synthesisVi) + "</div>" +
          (srcs.length ? '<div style="font-size:0.78rem;color:#E5A93C;"><strong>' + (enM ? "Primary Sources:" : "Nguyên điển đối chứng:") + '</strong> <span class="hanzi">' + esc(srcs.join(" · ")) + "</span></div>" : "") +
          (c.vietnamRelevanceVi ? '<div style="font-size:0.79rem;color:var(--jade-green);"><strong>' + (enM ? "Vietnam Historiography:" : "Liên hệ Sử học Việt Nam:") + "</strong> " + esc(c.vietnamRelevanceVi) + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgLrn", slCr.total, slCr.pageIdx, enM);
    } else {
      var trks = gt && gt.masterTracks;
      if (!Array.isArray(trks)) return loadingBox(enM, "24 Lộ Trình Nghiên Cứu Liên Ngành (227 Ngày)", "24 Master Study Tracks");
      var slT = sliceList(trks, st.qLrn, function (t) { return [t.titleVi, t.titleEn, t.summaryVi, t.pillarFocus].join(" "); }, "pgLrn");
      body = '<div class="grid grid-2" style="gap:0.85rem;">' + slT.items.map(function (t) {
        var links = Array.isArray(t.linkedMonographIds) ? t.linkedMonographIds : [];
        var plan = Array.isArray(t.dailyPlan) ? t.dailyPlan : [];
        return '<article style="' + cardStyle() + '">' +
          '<div style="font-size:0.74rem;color:var(--jade-green);font-family:var(--font-mono);">' + esc((t.durationDays || 7) + (enM ? " days · " : " ngày · ") + (t.level || "") + " · " + (t.pillarFocus || "")) + "</div>" +
          '<h4 style="margin:0.15rem 0;font-size:1.02rem;">' + esc(enM ? (t.titleEn || t.titleVi) : t.titleVi) + "</h4>" +
          '<p style="margin:0;font-size:0.82rem;line-height:1.58;color:var(--text-secondary);">' + esc(enM ? (t.summaryEn || t.summaryVi) : t.summaryVi) + "</p>" +
          (plan.length ? '<div style="' + subPanelStyle() + '"><strong>' + (enM ? "Full Daily Curriculum (" + plan.length + " days):" : "Lịch trình Từng ngày (" + plan.length + " ngày):") + '</strong><ul style="margin:0.25rem 0 0 1.1rem;padding:0;font-size:0.78rem;line-height:1.5;">' + plan.map(function (dp) {
            return "<li><strong>Day " + esc(dp.day) + ":</strong> " + esc(enM ? (dp.topicEn || dp.topicVi) : dp.topicVi) + (dp.deliverableVi ? " — <em>" + esc(dp.deliverableVi) + "</em>" : "") + "</li>";
          }).join("") + "</ul></div>" : "") +
          (links.length ? '<div style="display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:auto;">' + links.map(function (mid, idx) {
            return '<button type="button" class="btn btn-secondary btn-sm" data-action="open-article" data-id="' + esc(mid) + '">' + (enM ? "Monograph #" : "Chuyên luận #") + (idx + 1) + " →</button>";
          }).join("") + "</div>" : "") +
          "</article>";
      }).join("") + "</div>" + pagerHtml("pgLrn", slT.total, slT.pageIdx, enM);
    }

    return '<section style="' + boxStyle("var(--imperial-red)") + '">' +
      '<div class="editorial-kicker" style="color:var(--imperial-red);">' + (enM ? "DOUBLE FIRST-CLASS UNIVERSITIES, HSK 7-9 CORPUS & RESEARCH TRACKS" : "60 ĐẠI HỌC SONG NHẤT LƯU, HSK 7–9, ĐỀ THI THỬ, PHẢN BIỆN & 24 LỘ TRÌNH") + "</div>" +
      '<h3 style="margin:0.2rem 0 0.75rem;font-family:var(--font-editorial);">' + (enM ? "36 Universities · 100 HSK 7-9 Passages · 2 Mock Exams · 60 Debates · 24 Tracks" : "36 Trường (#25–#60) · 100 Bài HSK 7–9 · 2 Đề Thi Thử · 60 Phản Biện · 24 Lộ Trình") + "</h3>" +
      renderTabs("tabLrn", [
        { id: "uni36", vi: "36 Đại Học (#25–#60)", en: "36 Universities" },
        { id: "hsk100", vi: "100 Bài Đọc HSK 7–9", en: "100 HSK 7-9" },
        { id: "mock2", vi: "2 Bộ Đề Thi HSK 7–9", en: "2 Mock Exams" },
        { id: "critiques", vi: "60 Phản Biện Sử Học", en: "60 Historical Debates" },
        { id: "tracks", vi: "24 Lộ Trình 227 Ngày", en: "24 Master Tracks" }
      ], st.tabLrn, enM) +
      (st.tabLrn !== "mock2" ? filterInput("qLrn", st.qLrn, "Tìm trường, bài đọc HSK 7–9, chủ đề phản biện hoặc lộ trình...", "Filter universities, HSK 7-9 passages, or study tracks...", enM) : "") +
      body + "</section>";
  }

  function loadingBox(enM, viTitle, enTitle) {
    return '<section style="' + boxStyle("var(--jade-green)") + '"><div class="editorial-kicker">' + (enM ? "LOADING CORPUS MODULE" : "ĐANG TẢI HỌC LIỆU CHUYÊN ĐỀ") + '</div><p style="margin:0.35rem 0 0;font-size:0.86rem;color:var(--text-secondary);">' + esc(enM ? enTitle : viTitle) + "...</p></section>";
  }

  function bindEvents() {
    if (window._cceV13ViewsBound || typeof document === "undefined") return;
    window._cceV13ViewsBound = true;
    document.addEventListener("click", function (e) {
      var ans = e.target && e.target.closest ? e.target.closest("[data-v13-ans]") : null;
      if (ans) {
        st.ansSel[ans.getAttribute("data-v13-ans")] = parseInt(ans.getAttribute("data-opt") || "0", 10);
        if (typeof window.CCE_RENDER === "function") window.CCE_RENDER();
        return;
      }
      var tb = e.target && e.target.closest ? e.target.closest("[data-v13-tab]") : null;
      if (tb) {
        var k = tb.getAttribute("data-v13-tab");
        st[k] = tb.getAttribute("data-val") || "";
        var pgMap = { tabReg: "pgReg", tabRelic: "pgRelic", tabLib: "pgLib", tabTrad: "pgTrad", tabSv: "pgSv", tabBiz: "pgBiz", tabLrn: "pgLrn" };
        if (pgMap[k]) st[pgMap[k]] = 0;
        if (typeof window.CCE_RENDER === "function") window.CCE_RENDER();
        return;
      }
      var pg = e.target && e.target.closest ? e.target.closest("[data-v13-pg]") : null;
      if (pg) {
        var pk = pg.getAttribute("data-v13-pg");
        var dir = parseInt(pg.getAttribute("data-dir") || "1", 10) || 1;
        st[pk] = Math.max(0, (st[pk] || 0) + dir);
        if (typeof window.CCE_RENDER === "function") window.CCE_RENDER();
      }
    });
    document.addEventListener("input", function (e) {
      var inp = e.target && e.target.getAttribute ? e.target.getAttribute("data-v13-q") : null;
      if (inp) {
        st[inp] = e.target.value || "";
        var pgReset = { qReg: "pgReg", qPaint: "pgPaint", qRelic: "pgRelic", qHist: "pgHist", qLib: "pgLib", qTrad: "pgTrad", qSv: "pgSv", qBiz: "pgBiz", qLrn: "pgLrn" };
        if (pgReset[inp]) st[pgReset[inp]] = 0;
        if (typeof window.CCE_RENDER === "function") window.CCE_RENDER();
      }
    });
  }
  bindEvents();

  window.CCE_V13_VIEWS = {
    version: "13.2",
    renderRegionsEncyclopedia: renderRegionsEncyclopedia,
    renderPaintings88Expansion: renderPaintings88Expansion,
    renderMuseumRelicsAndEpigraphy: renderMuseumRelicsAndEpigraphy,
    renderHistoryCartography: renderHistoryCartography,
    renderLibraryLiterature152: renderLibraryLiterature152,
    renderTraditionalHerbsAndOpera: renderTraditionalHerbsAndOpera,
    renderSinosphereAndPaleo: renderSinosphereAndPaleo,
    renderBusinessB2B: renderBusinessB2B,
    renderLearningAcademyExpansion: renderLearningAcademyExpansion
  };
})();
