// ============================================================================
// CHINESE CULTURE EXPLORER v13.2 — Parametric 102-Model WebGL 3D Studio
// Unified 3D Explorer for:
//   - 32 Architectural Hall & Pavilion Blueprints (CCE_V13_ARCH_3D_32)
//   - 40 Museum Relic Lathe & WebAudio Blueprints (CCE_V13_RELIC_3D_40)
//   - 30 Multi-Layer Exploded Procedural Specs (CCE_V13_3D_SPECS_30)
// Strictly shares 1 active WebGL context via CCE_WEBGL_MGR (Zero GPU Leak).
// Pure ES5 IIFE — Zero UI emojis, WCAG AAA dark-mode first.
// ============================================================================
(function () {
  "use strict";

  var rt = null;
  var activeBank = "arch32"; // "arch32" | "relic40" | "spec30"
  var activeIdx = 0;
  var activeLayerIdx = 0;
  var activePresetIdx = 0;
  var explodePct = 28; // 0..100
  var autoSpin = true;
  var searchQuery = "";
  var audioCtx = null;

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function ensureMgr() {
    if (window.CCE_WEBGL_MGR) return window.CCE_WEBGL_MGR;
    return { register: function () {}, disposeAll: function () {} };
  }

  function getBankItems(bank) {
    if (bank === "arch32") {
      return (window.CCE_V13_ARCH_3D_32 && Array.isArray(window.CCE_V13_ARCH_3D_32.blueprints))
        ? window.CCE_V13_ARCH_3D_32.blueprints : [];
    }
    if (bank === "relic40") {
      return (window.CCE_V13_RELIC_3D_40 && Array.isArray(window.CCE_V13_RELIC_3D_40.relics))
        ? window.CCE_V13_RELIC_3D_40.relics : [];
    }
    return Array.isArray(window.CCE_V13_3D_SPECS_30) ? window.CCE_V13_3D_SPECS_30 : [];
  }

  function getFilteredItems() {
    var list = getBankItems(activeBank);
    var q = String(searchQuery || "").trim().toLowerCase();
    if (!q) return list;
    return list.filter(function (it) {
      var hay = [
        it.id || "", it.nameVi || "", it.nameEn || "", it.nameZh || "",
        it.titleVi || "", it.titleEn || "", it.titleZh || "",
        it.groupVi || "", it.eraVi || "", it.era || ""
      ].join(" ").toLowerCase();
      return hay.indexOf(q) >= 0;
    });
  }

  function playAcousticFreqs(freqs) {
    if (!Array.isArray(freqs) || !freqs.length) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended" && audioCtx.resume) audioCtx.resume();
      var now = audioCtx.currentTime;
      freqs.slice(0, 6).forEach(function (hz, idx) {
        var f = Number(hz);
        if (!f || f < 40 || f > 12000) return;
        var osc = audioCtx.createOscillator();
        var gain = audioCtx.createGain();
        osc.type = idx === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(f, now);
        var amp = Math.max(0.025, 0.22 / (idx + 1));
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(amp, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + (idx === 0 ? 1.85 : 1.1));
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 1.9);
      });
    } catch (_e) {}
  }

  function dispose() {
    if (!rt) return;
    if (rt.rafId) cancelAnimationFrame(rt.rafId);
    if (rt.cleanup) rt.cleanup();
    if (rt.ro) rt.ro.disconnect();
    if (window.CCE_3D_PBR && rt.scene) {
      try { window.CCE_3D_PBR.disposeScene(rt.scene, rt.renderer); } catch (_e) {}
    }
    if (rt.renderer) {
      try { rt.renderer.dispose(); } catch (_e) {}
    }
    rt = null;
  }

  function makeMat(THREE, colorHex, texKind, roughness, metalness, clearcoat, isSel) {
    var PBR = window.CCE_3D_PBR;
    var MatCls = (clearcoat > 0.05 && THREE.MeshPhysicalMaterial) ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
    var cfg = {
      color: new THREE.Color(colorHex || "#9E6B43"),
      roughness: typeof roughness === "number" ? roughness : 0.55,
      metalness: typeof metalness === "number" ? metalness : 0.14
    };
    if (PBR && texKind) {
      try { cfg.map = PBR.getTexture(THREE, texKind); } catch (_e) {}
    }
    if (MatCls === THREE.MeshPhysicalMaterial) {
      cfg.clearcoat = clearcoat;
      cfg.clearcoatRoughness = 0.18;
    }
    if (isSel) {
      cfg.emissive = new THREE.Color("#E5A93C");
      cfg.emissiveIntensity = 0.22;
    }
    return new MatCls(cfg);
  }

  function buildArchModel(THREE, bp, explodeRatio) {
    var root = new THREE.Group();
    var ARCH = window.CCE_3D_ARCH;
    var hs = bp.palaceHallSpec || { w: 14, d: 9, baseH: 2.4, bodyH: 4.2, roofH: 3.2, baysX: 7, baysZ: 5, doubleEave: true, tileKind: "tile", plaqueText: bp.nameZh || "" };
    var scale = Math.min(1, 16 / Math.max(8, (hs.w || 14)));
    var layers = Array.isArray(bp.structuralLayers) ? bp.structuralLayers : [];
    var mb = bp.masonryBase || {};

    if (ARCH && typeof ARCH.createPalaceHall === "function") {
      var hall = ARCH.createPalaceHall(THREE, {
        w: (hs.w || 14) * scale,
        d: (hs.d || 9) * scale,
        baseH: (hs.baseH || 2.2) * scale,
        bodyH: (hs.bodyH || 4.0) * scale,
        roofH: (hs.roofH || 3.0) * scale,
        baysX: hs.baysX || 7,
        baysZ: hs.baysZ || 5,
        doubleEave: hs.doubleEave !== false,
        tileKind: hs.tileKind || "tile",
        wallTex: mb.wallTex || "marble",
        plaqueText: hs.plaqueText || bp.nameZh || ""
      });
      root.add(hall);
      if (mb.hasMarbleBalustrade && typeof ARCH.createMarbleBalustrade === "function") {
        var bw = (hs.w || 14) * scale * 0.56;
        var bd = (hs.d || 9) * scale * 0.58;
        var by = (hs.baseH || 2.2) * scale;
        var frontRail = ARCH.createMarbleBalustrade(THREE, bw * 2, 0.72, 12);
        frontRail.position.set(0, by, bd);
        root.add(frontRail);
        var backRail = ARCH.createMarbleBalustrade(THREE, bw * 2, 0.72, 12);
        backRail.position.set(0, by, -bd);
        root.add(backRail);
      }
      if (explodeRatio > 0.02) {
        var idxChild = 0;
        hall.traverse(function (ch) {
          if (ch.isGroup && ch !== hall) {
            var lay = layers[idxChild % Math.max(1, layers.length)];
            var off = (lay && Array.isArray(lay.explodeOffset)) ? lay.explodeOffset : [0, (idxChild - 1) * 1.15, 0];
            ch.position.y += (off[1] || idxChild * 0.85) * explodeRatio * 0.55;
            idxChild++;
          }
        });
      }
    } else {
      var fallbackBox = new THREE.Mesh(
        new THREE.BoxGeometry(10, 5, 7),
        makeMat(THREE, "#8B2620", "wood", 0.5, 0.1, 0, false)
      );
      fallbackBox.position.y = 2.5;
      root.add(fallbackBox);
    }

    // Visual layer indicator rings
    layers.forEach(function (ly, li) {
      if (li === activeLayerIdx) {
        var off = Array.isArray(ly.explodeOffset) ? ly.explodeOffset : [0, li * 1.2, 0];
        var ring = new THREE.Mesh(
          new THREE.RingGeometry((hs.w || 12) * scale * 0.45, (hs.w || 12) * scale * 0.49, 48),
          new THREE.MeshBasicMaterial({ color: 0xe5a93c, side: THREE.DoubleSide, transparent: true, opacity: 0.7 })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.set(0, Math.max(0.2, 2.2 + (off[1] || 0) * explodeRatio * 0.55), 0);
        root.add(ring);
      }
    });
    return root;
  }

  function buildRelicModel(THREE, rel, explodeRatio) {
    var root = new THREE.Group();
    var ptsRaw = Array.isArray(rel.latheProfilePts) && rel.latheProfilePts.length ? rel.latheProfilePts : [[0, 0], [0.22, 0.05], [0.26, 0.25], [0.18, 0.48], [0.23, 0.62], [0.18, 0.65], [0, 0.65]];
    var maxY = 0.01;
    var maxR = 0.01;
    for (var i = 0; i < ptsRaw.length; i++) {
      if (ptsRaw[i][0] > maxR) maxR = ptsRaw[i][0];
      if (ptsRaw[i][1] > maxY) maxY = ptsRaw[i][1];
    }
    var targetScale = 6.2 / Math.max(maxY, maxR * 2, 0.25);
    var vPts = ptsRaw.map(function (p) {
      return new THREE.Vector2(Math.max(0, p[0] * targetScale), p[1] * targetScale);
    });
    var pbr = rel.pbr || {};
    var texLookup = { bronze: "bronze", jade: "jade", porcelain: "celadon", gold: "gold", lacqueredWood: "wood", stone: "marble" };
    var mat = makeMat(THREE, pbr.colorHex || "#5F7466", texLookup[rel.surfaceTex] || "bronze", pbr.roughness, pbr.metalness, pbr.clearcoat, true);

    var latheMesh = new THREE.Mesh(new THREE.LatheGeometry(vPts, 48), mat);
    latheMesh.castShadow = true;
    root.add(latheMesh);

    var bodyH = maxY * targetScale;
    var bodyR = maxR * targetScale;
    var aux = Array.isArray(rel.auxiliaryAttachments) ? rel.auxiliaryAttachments : [];
    aux.forEach(function (at, ai) {
      var cnt = Math.min(8, Math.max(1, Number(at.count || 2)));
      var t = String(at.type || "");
      for (var k = 0; k < cnt; k++) {
        var ang = (k / cnt) * Math.PI * 2;
        var geom;
        if (t === "leg") {
          geom = new THREE.CylinderGeometry(0.18, 0.12, bodyH * 0.28, 12);
        } else if (t === "gear") {
          geom = new THREE.BoxGeometry(0.14, bodyH * 0.65, 0.32);
        } else if (t === "lid") {
          geom = new THREE.ConeGeometry(bodyR * 0.65, 0.75, 24);
        } else {
          geom = new THREE.TorusGeometry(0.32, 0.08, 10, 20);
        }
        var m = new THREE.Mesh(geom, mat);
        var expOut = 1 + explodeRatio * 0.65;
        if (t === "lid") {
          m.position.set(0, bodyH + 0.35 + explodeRatio * 1.4, 0);
          root.add(m);
          break;
        } else if (t === "leg") {
          m.position.set(Math.cos(ang) * bodyR * 0.68 * expOut, -bodyH * 0.08, Math.sin(ang) * bodyR * 0.68 * expOut);
        } else {
          m.position.set(Math.cos(ang) * bodyR * 0.98 * expOut, bodyH * (0.55 - (ai % 2) * 0.18), Math.sin(ang) * bodyR * 0.98 * expOut);
          m.rotation.y = -ang;
        }
        root.add(m);
      }
    });

    // Plinth disc under relic
    var plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(bodyR * 1.25, bodyR * 1.32, 0.35, 36),
      makeMat(THREE, "#2B2623", "wood", 0.65, 0.08, 0.2, false)
    );
    plinth.position.y = -bodyH * 0.18 - 0.18;
    root.add(plinth);
    root.position.y = -bodyH * 0.35;
    return root;
  }

  function buildProceduralSpecModel(THREE, spec, explodeRatio) {
    var root = new THREE.Group();
    var layers = Array.isArray(spec.layers) ? spec.layers : [];
    layers.forEach(function (ly, li) {
      var pm = ly.pbrMaterial || {};
      var mat = makeMat(THREE, pm.colorHex || "#9E6B43", ly.surfaceTex || "wood", pm.roughness, pm.metalness, pm.clearcoat, li === activeLayerIdx);
      var gt = String(ly.geometryType || "");
      var mesh;
      if (gt.indexOf("Roof") >= 0) {
        mesh = new THREE.Mesh(new THREE.ConeGeometry(5.6 - li * 0.22, 1.8, 4), mat);
        mesh.rotation.y = Math.PI / 4;
      } else if (gt.indexOf("Cylinder") >= 0 || gt.indexOf("Wheel") >= 0 || gt.indexOf("Disc") >= 0) {
        mesh = new THREE.Mesh(new THREE.CylinderGeometry(3.2 - li * 0.18, 3.4 - li * 0.18, 0.85, 28), mat);
      } else if (gt.indexOf("Dougong") >= 0 || gt.indexOf("Lattice") >= 0) {
        mesh = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.9, 4.4), mat);
      } else {
        var span = Math.max(2.6, 6.2 - li * 0.3);
        mesh = new THREE.Mesh(new THREE.BoxGeometry(span, 0.95, span * 0.72), mat);
      }
      var off = Array.isArray(ly.explodeOffset) ? ly.explodeOffset : [0, (li - 2) * 1.25, 0];
      mesh.position.set(
        (off[0] || 0) * explodeRatio * 0.38,
        li * 0.92 + (off[1] || 0) * explodeRatio * 0.42,
        (off[2] || 0) * explodeRatio * 0.38
      );
      root.add(mesh);
    });
    root.position.y = -2.2;
    return root;
  }

  function initMountedCanvasIfAny() {
    var canvas = document.getElementById("cce-v13-parametric-3d-canvas");
    if (!canvas || typeof window.THREE === "undefined") return;
    dispose();

    var items = getFilteredItems();
    if (!items.length) return;
    activeIdx = Math.max(0, Math.min(activeIdx, items.length - 1));
    var item = items[activeIdx];
    var THREE = window.THREE;

    var w = Math.max(320, canvas.clientWidth || 720);
    var h = Math.max(360, canvas.clientHeight || 440);
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
    }

    var scene = new THREE.Scene();
    scene.background = new THREE.Color("#13110F");
    var camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 220);

    var amb = new THREE.AmbientLight(0xfff1dc, 0.78);
    scene.add(amb);
    var key = new THREE.DirectionalLight(0xffe7c2, 1.35);
    key.position.set(14, 20, 16);
    scene.add(key);
    var rim = new THREE.DirectionalLight(0x7fb4b0, 0.55);
    rim.position.set(-16, 10, -14);
    scene.add(rim);

    var explodeRatio = Math.max(0, Math.min(1, explodePct / 100));
    var modelGroup;
    if (activeBank === "arch32") {
      modelGroup = buildArchModel(THREE, item, explodeRatio);
      camera.position.set(16, 11, 20);
    } else if (activeBank === "relic40") {
      modelGroup = buildRelicModel(THREE, item, explodeRatio);
      camera.position.set(7.5, 4.5, 9.5);
    } else {
      modelGroup = buildProceduralSpecModel(THREE, item, explodeRatio);
      var presets = Array.isArray(item.cameraPresets) ? item.cameraPresets : [];
      var pr = presets[activePresetIdx];
      if (pr && Array.isArray(pr.pos) && pr.pos.length === 3) {
        camera.position.set(pr.pos[0], pr.pos[1], pr.pos[2]);
      } else {
        camera.position.set(12, 8.5, 14.5);
      }
    }
    scene.add(modelGroup);

    var target = new THREE.Vector3(0, activeBank === "relic40" ? 1.2 : 2.2, 0);
    camera.lookAt(target);

    var sph = { theta: Math.atan2(camera.position.x, camera.position.z), phi: 1.12, dist: camera.position.length() };
    var dragging = false, lx = 0, ly = 0;
    var onDown = function (e) { dragging = true; autoSpin = false; lx = e.clientX; ly = e.clientY; };
    var onMove = function (e) {
      if (!dragging) return;
      sph.theta -= (e.clientX - lx) * 0.009;
      sph.phi = Math.max(0.28, Math.min(1.48, sph.phi - (e.clientY - ly) * 0.007));
      lx = e.clientX; ly = e.clientY;
    };
    var onUp = function () { dragging = false; };
    var onWheel = function (e) {
      e.preventDefault();
      sph.dist = Math.max(5, Math.min(48, sph.dist + e.deltaY * 0.015));
    };
    canvas.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    var ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(function () {
        var nw = Math.max(320, canvas.clientWidth || 720);
        var nh = Math.max(360, canvas.clientHeight || 440);
        camera.aspect = nw / nh;
        camera.updateProjectionMatrix();
        renderer.setSize(nw, nh, false);
      });
      ro.observe(canvas);
    }

    rt = {
      scene: scene,
      renderer: renderer,
      ro: ro,
      rafId: 0,
      cleanup: function () {
        canvas.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        canvas.removeEventListener("wheel", onWheel);
      }
    };
    ensureMgr().register(canvas, dispose);

    function tick() {
      if (!rt) return;
      if (autoSpin) sph.theta += 0.0038;
      camera.position.x = target.x + sph.dist * Math.sin(sph.phi) * Math.sin(sph.theta);
      camera.position.y = target.y + sph.dist * Math.cos(sph.phi);
      camera.position.z = target.z + sph.dist * Math.sin(sph.phi) * Math.cos(sph.theta);
      camera.lookAt(target);
      renderer.render(scene, camera);
      rt.rafId = requestAnimationFrame(tick);
    }
    tick();
  }

  function renderPanel(enM) {
    var items = getFilteredItems();
    activeIdx = items.length ? Math.max(0, Math.min(activeIdx, items.length - 1)) : 0;
    var cur = items[activeIdx] || null;
    var layers = cur ? (cur.structuralLayers || cur.layers || cur.auxiliaryAttachments || []) : [];
    activeLayerIdx = layers.length ? Math.max(0, Math.min(activeLayerIdx, layers.length - 1)) : 0;
    var selLayer = layers[activeLayerIdx] || null;
    var freqs = cur && Array.isArray(cur.acousticFreqsHz) ? cur.acousticFreqsHz : [];

    return (
      '<div id="cce-v13-parametric-wrap" style="color:var(--text-primary,#EFECE6);">' +
      '  <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:0.75rem;margin-bottom:0.85rem;">' +
      '    <div>' +
      '      <div class="editorial-kicker" style="color:#E5A93C;margin:0;">' + (enM ? "102 PARAMETRIC WEBGL BLUEPRINTS · ARCHITECTURE, RELICS & MECHANICS" : "102 MÔ HÌNH 3D THAM SỐ · KIẾN TRÚC, QUỐC BẢO & CƠ KHÍ CỔ") + "</div>" +
      '      <h4 style="margin:0.2rem 0 0;font-size:1.2rem;font-family:var(--font-editorial);">' +
             (enM ? "Unified Parametric Geometry & Acoustic Heritage Lab" : "Phòng Thí Nghiệm Hình Học Tham Số & Âm Học Cổ Vật") +
      '      </h4>' +
      '    </div>' +
      '    <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">' +
      [
        { id: "arch32", vi: "32 Điện Thờ & Lầu Các", en: "32 Imperial Buildings" },
        { id: "relic40", vi: "40 Cổ Vật Tiện Tròn + Âm Thanh", en: "40 Lathe Relics + Audio" },
        { id: "spec30", vi: "30 Giải Phẫu Cơ Khí", en: "30 Exploded Mechanics" }
      ].map(function (b) {
        var on = activeBank === b.id;
        return '<button type="button" data-v133d-bank="' + b.id + '" style="padding:0.42rem 0.78rem;border-radius:3px;border:1px solid ' + (on ? "#E5A93C" : "var(--hairline,#3a3630)") + ';background:' + (on ? "rgba(229,169,60,0.16)" : "var(--bg-surface,#1E1B18)") + ';color:' + (on ? "#E5A93C" : "inherit") + ';font-size:0.8rem;font-weight:700;cursor:pointer;">' + esc(enM ? b.en : b.vi) + "</button>";
      }).join("") +
      '    </div>' +
      '  </div>' +
      '  <div style="display:flex;gap:0.55rem;flex-wrap:wrap;align-items:center;margin-bottom:0.85rem;">' +
      '    <input id="cce-v133d-search" type="text" class="form-input" value="' + esc(searchQuery) + '" placeholder="' + esc(enM ? "Filter 102 3D blueprints by name, dynasty, Hanzi..." : "Tìm trong 102 mẫu 3D theo tên, triều đại, Hán tự...") + '" style="flex:1;min-width:200px;font-size:0.82rem;" />' +
      '    <select id="cce-v133d-select" class="form-select" style="max-width:340px;font-size:0.82rem;">' +
           items.map(function (it, i) {
             var nm = enM ? (it.nameEn || it.titleEn || it.nameVi || it.titleVi) : (it.nameVi || it.titleVi || it.nameEn);
             return '<option value="' + i + '"' + (i === activeIdx ? " selected" : "") + ">#" + (i + 1) + " · " + esc(nm) + "</option>";
           }).join("") +
      '    </select>' +
      '  </div>' +
      (cur ? (
        '<div class="grid grid-2" style="gap:1rem;align-items:start;">' +
        '  <div style="position:relative;border:1px solid var(--hairline,#3a3630);border-radius:4px;overflow:hidden;background:#13110F;">' +
        '    <canvas id="cce-v13-parametric-3d-canvas" style="width:100%;height:420px;display:block;"></canvas>' +
        '    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;padding:0.55rem 0.85rem;background:rgba(19,17,15,0.9);border-top:1px solid var(--hairline,#3a3630);flex-wrap:wrap;">' +
        '      <label style="font-size:0.78rem;display:flex;align-items:center;gap:0.45rem;">' +
                 (enM ? "Explode Layers:" : "Tách lớp:") +
        '        <input id="cce-v133d-explode" type="range" min="0" max="100" value="' + explodePct + '" style="width:110px;" /> ' + explodePct + "%" +
        '      </label>' +
        '      <div style="display:flex;gap:0.4rem;">' +
                 (freqs.length ? '<button type="button" id="cce-v133d-sound" style="padding:0.3rem 0.7rem;border:1px solid #E5A93C;background:rgba(229,169,60,0.18);color:#E5A93C;border-radius:3px;font-size:0.78rem;font-weight:700;cursor:pointer;">' + (enM ? "Strike Acoustic Resonance" : "Gõ Cộng Hưởng Âm Thanh") + "</button>" : "") +
        '        <button type="button" id="cce-v133d-spin" style="padding:0.3rem 0.65rem;border:1px solid var(--hairline,#3a3630);background:transparent;color:inherit;border-radius:3px;font-size:0.76rem;cursor:pointer;">' + (autoSpin ? (enM ? "Pause Orbit" : "Dừng xoay") : (enM ? "Auto Orbit" : "Tự xoay")) + "</button>" +
        '      </div>' +
        '    </div>' +
        '  </div>' +
        '  <div style="background:var(--bg-surface,#1B1917);border:1px solid var(--hairline,#3a3630);border-radius:4px;padding:1rem;">' +
        '    <div style="font-size:0.76rem;color:#E5A93C;font-weight:700;letter-spacing:0.04em;">' + esc((cur.groupEn && enM ? cur.groupEn : cur.groupVi) || (cur.eraEn && enM ? cur.eraEn : (cur.eraVi || cur.era || cur.dynasty || ""))) + "</div>" +
        '    <h5 style="margin:0.25rem 0 0.25rem;font-size:1.12rem;font-family:var(--font-editorial);">' + esc(enM ? (cur.nameEn || cur.titleEn || cur.nameVi || cur.titleVi) : (cur.nameVi || cur.titleVi)) + "</h5>" +
        '    <div class="hanzi" style="font-size:0.94rem;color:var(--text-muted);margin-bottom:0.55rem;">' + esc((cur.nameZh || cur.titleZh || "") + (cur.pinyin ? " · " + cur.pinyin : "") + (cur.hanViet ? " · " + cur.hanViet : "")) + "</div>" +
             (cur.learningHighlightVi || cur.curatorialNotesVi || cur.curatorialNotesEn ? '<p style="font-size:0.84rem;line-height:1.58;margin:0 0 0.75rem;color:var(--text-secondary);">' + esc(enM ? (cur.learningHighlightEn || cur.curatorialNotesEn || cur.learningHighlightVi || cur.curatorialNotesVi) : (cur.learningHighlightVi || cur.curatorialNotesVi || cur.curatorialNotesEn)) + "</p>" : "") +
        '    <div style="font-size:0.76rem;font-weight:700;margin-bottom:0.35rem;color:var(--jade-green);">' + (enM ? "STRUCTURAL & MECHANICS LAYERS (" + layers.length + ")" : "CHI TIẾT KẾT CẤU & CƠ HỌC (" + layers.length + " LỚP)") + "</div>" +
        '    <div style="display:flex;gap:0.35rem;flex-wrap:wrap;margin-bottom:0.65rem;">' +
             layers.map(function (ly, li) {
               var lbl = (enM ? (ly.nameEn || ly.type || ly.nameVi) : (ly.nameVi || ly.type || ly.nameEn)) || ("Layer " + (li + 1));
               return '<button type="button" data-v133d-layer="' + li + '" style="padding:0.26rem 0.55rem;font-size:0.74rem;border-radius:3px;border:1px solid ' + (li === activeLayerIdx ? "var(--jade-green)" : "var(--hairline)") + ';background:' + (li === activeLayerIdx ? "rgba(27,77,62,0.22)" : "transparent") + ';color:inherit;cursor:pointer;">' + esc(String(lbl).slice(0, 34)) + "</button>";
             }).join("") +
        '    </div>' +
             (selLayer ? '<div style="padding:0.65rem 0.8rem;background:var(--bg-paper,#141311);border-left:3px solid var(--jade-green);font-size:0.83rem;line-height:1.58;"><strong>' + esc((enM ? (selLayer.nameEn || selLayer.type) : (selLayer.nameVi || selLayer.type)) || "") + "</strong><br/>" + esc((enM ? (selLayer.mechanicsNoteEn || selLayer.spec || selLayer.mechanicsNoteVi) : (selLayer.mechanicsNoteVi || selLayer.spec || selLayer.mechanicsNoteEn)) || "") + "</div>" : "") +
        '  </div>' +
        '</div>'
      ) : "") +
      "</div>"
    );
  }

  function bindEvents() {
    if (window._cceV133dBound || typeof document === "undefined") return;
    window._cceV133dBound = true;
    document.addEventListener("click", function (e) {
      var bk = e.target && e.target.closest ? e.target.closest("[data-v133d-bank]") : null;
      if (bk) {
        activeBank = bk.getAttribute("data-v133d-bank") || "arch32";
        activeIdx = 0; activeLayerIdx = 0;
        if (typeof window.CCE_RENDER === "function") window.CCE_RENDER();
        return;
      }
      var ly = e.target && e.target.closest ? e.target.closest("[data-v133d-layer]") : null;
      if (ly) {
        activeLayerIdx = parseInt(ly.getAttribute("data-v133d-layer") || "0", 10) || 0;
        if (typeof window.CCE_RENDER === "function") window.CCE_RENDER();
        return;
      }
      var snd = e.target && e.target.closest ? e.target.closest("#cce-v133d-sound") : null;
      if (snd) {
        var list = getFilteredItems();
        var item = list[activeIdx];
        if (item && item.acousticFreqsHz) playAcousticFreqs(item.acousticFreqsHz);
        return;
      }
      var spn = e.target && e.target.closest ? e.target.closest("#cce-v133d-spin") : null;
      if (spn) {
        autoSpin = !autoSpin;
        spn.textContent = autoSpin ? "Tự xoay" : "Dừng xoay";
      }
    });
    document.addEventListener("change", function (e) {
      if (e.target && e.target.id === "cce-v133d-select") {
        activeIdx = parseInt(e.target.value || "0", 10) || 0;
        activeLayerIdx = 0;
        if (typeof window.CCE_RENDER === "function") window.CCE_RENDER();
      } else if (e.target && e.target.id === "cce-v133d-explode") {
        explodePct = parseInt(e.target.value || "0", 10) || 0;
        initMountedCanvasIfAny();
      }
    });
    document.addEventListener("input", function (e) {
      if (e.target && e.target.id === "cce-v133d-search") {
        searchQuery = e.target.value || "";
        activeIdx = 0;
        if (typeof window.CCE_RENDER === "function") window.CCE_RENDER();
      }
    });
  }
  bindEvents();

  window.CCE_3D_V13_PARAMETRIC = {
    version: "13.2",
    renderPanel: renderPanel,
    initMountedCanvasIfAny: initMountedCanvasIfAny,
    dispose: dispose
  };
})();
