/**
 * СК «Династия» — Интерактивный 3D-обзор кирпичного дома 10,8 × 10 м (91,3 м²)
 * Построен строго по реальному чертежу (plan-900.webp) и фото фасада (ул. Лазурная, 64).
 * Self-hosted Three.js r147 · 0 внешних запросов · 60fps GPU-демпинг.
 */
(function () {
  "use strict";

  function makeBrickTexture(isBump) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    // Mortar base
    ctx.fillStyle = isBump ? "#303030" : "#B8AEA0";
    ctx.fillRect(0, 0, 512, 512);

    // Bavarian masonry warm multi-tone brick palette (from real SK Dinastia photos)
    const palette = [
      "#C88E58", "#BC7D4B", "#D29E6B", "#A76942",
      "#C48752", "#8E5538", "#CFA070", "#B57647",
      "#9B5E3C", "#D8AC7B", "#AE7046", "#7D4C33",
    ];

    const rows = 16;
    const cols = 6;
    const rowH = 512 / rows;
    const colW = 512 / cols;
    const gap = 3.2;

    let seed = 42;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (colW * 0.5);
      for (let k = -1; k <= cols; k++) {
        const x = k * colW + offset + gap * 0.5;
        const y = r * rowH + gap * 0.5;
        const w = colW - gap;
        const h = rowH - gap;

        if (isBump) {
          const lum = Math.floor(175 + rand() * 60);
          ctx.fillStyle = `rgb(${lum},${lum},${lum})`;
        } else {
          ctx.fillStyle = palette[Math.floor(rand() * palette.length)];
        }
        ctx.fillRect(x, y, w, h);

        // Subtle mineral brick grain
        if (!isBump) {
          ctx.fillStyle = `rgba(255,245,230,${(rand() * 0.09).toFixed(3)})`;
          ctx.fillRect(x, y, w, h * 0.35);
          ctx.fillStyle = `rgba(38,22,12,${(rand() * 0.12).toFixed(3)})`;
          ctx.fillRect(x, y + h * 0.65, w, h * 0.35);
        }
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    if (!isBump && THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeRoofTexture(isBump) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    ctx.fillStyle = isBump ? "#888888" : "#272C33";
    ctx.fillRect(0, 0, 512, 512);

    // Vertical standing-wave metal tile ribs
    const ribs = 16;
    const ribW = 512 / ribs;
    for (let i = 0; i < ribs; i++) {
      const x = i * ribW;
      const g = ctx.createLinearGradient(x, 0, x + ribW, 0);
      if (isBump) {
        g.addColorStop(0.0, "#505050");
        g.addColorStop(0.45, "#E0E0E0");
        g.addColorStop(0.55, "#FFFFFF");
        g.addColorStop(1.0, "#454545");
      } else {
        g.addColorStop(0.0, "#1D2127");
        g.addColorStop(0.42, "#353B44");
        g.addColorStop(0.58, "#3B424D");
        g.addColorStop(1.0, "#1B1F24");
      }
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, ribW, 512);
    }

    // Horizontal metal-tile step seams
    const steps = 10;
    const stepH = 512 / steps;
    for (let j = 0; j < steps; j++) {
      const y = j * stepH;
      ctx.fillStyle = isBump ? "#202020" : "rgba(10,12,16,0.58)";
      ctx.fillRect(0, y, 512, 5);
      ctx.fillStyle = isBump ? "#DFDFDF" : "rgba(180,195,215,0.12)";
      ctx.fillRect(0, y + 5, 512, 2);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 3);
    tex.anisotropy = 4;
    if (!isBump && THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeWoodFloorTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#D8C2A3";
    ctx.fillRect(0, 0, 512, 512);
    const planks = 12;
    const ph = 512 / planks;
    const tones = ["#DEC9AA", "#D4BC9A", "#CAAE89", "#E2CEB2", "#D0B693"];
    for (let i = 0; i < planks; i++) {
      ctx.fillStyle = tones[i % tones.length];
      ctx.fillRect(0, i * ph + 1, 512, ph - 2);
      ctx.fillStyle = "rgba(110,82,52,0.12)";
      ctx.fillRect(0, i * ph, 512, 1.5);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeTileTexture(base, line) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = line;
    ctx.lineWidth = 2;
    for (let i = 0; i <= 256; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(256, i);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createHouse3D(container) {
    if (!container || typeof THREE === "undefined") return null;

    const canvas = container.querySelector("#house3dCanvas");
    const labelsLayer = container.querySelector("#house3dLabels");
    if (!canvas) return null;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const dayBg = new THREE.Color("#EAE3D7");
    const duskBg = new THREE.Color("#161E26");
    scene.background = dayBg.clone();
    scene.fog = new THREE.FogExp2(dayBg.getHex(), 0.015);

    const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.2, 120);

    // Lighting rig (Day <-> Evening smoothly interpolated)
    const hemiLight = new THREE.HemisphereLight("#FFFBF2", "#8E8476", 0.78);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight("#FFF4E2", 1.32);
    sunLight.position.set(14, 18, 13);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1536;
    sunLight.shadow.mapSize.height = 1536;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 48;
    const sc = 13;
    sunLight.shadow.camera.left = -sc;
    sunLight.shadow.camera.right = sc;
    sunLight.shadow.camera.top = sc;
    sunLight.shadow.camera.bottom = -sc;
    sunLight.shadow.bias = -0.0006;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight("#D6E4F0", 0.34);
    fillLight.position.set(-12, 9, -10);
    scene.add(fillLight);

    // Warm interior lights (turn up smoothly in Evening mode)
    const interiorLights = [];
    [
      [-2.5, 2.3, -3.0], // Kitchen-Living
      [2.6, 2.3, -3.0],  // Master bedroom
      [-3.5, 2.3, 3.0],  // Bedroom 5
      [0.4, 2.3, 3.0],   // Bedroom 4
      [3.8, 2.35, 2.2],  // Porch sconce
    ].forEach(([lx, ly, lz]) => {
      const pl = new THREE.PointLight("#FFB968", 0.0, 9.5, 1.8);
      pl.position.set(lx, ly, lz);
      scene.add(pl);
      interiorLights.push(pl);
    });

    // Shared materials
    const brickTex = makeBrickTexture(false);
    const brickBump = makeBrickTexture(true);
    brickTex.repeat.set(3.2, 1.4);
    brickBump.repeat.set(3.2, 1.4);

    const matBrick = new THREE.MeshStandardMaterial({
      map: brickTex,
      bumpMap: brickBump,
      bumpScale: 0.045,
      roughness: 0.86,
      metalness: 0.04,
    });

    const matBrickCol = matBrick.clone();
    matBrickCol.map = brickTex.clone();
    matBrickCol.map.needsUpdate = true;
    matBrickCol.map.repeat.set(0.35, 1.4);

    const matPlinth = new THREE.MeshStandardMaterial({
      color: "#C4BBB0",
      roughness: 0.92,
      metalness: 0.02,
    });

    const matConcrete = new THREE.MeshStandardMaterial({
      color: "#D8D0C4",
      roughness: 0.9,
      metalness: 0.02,
    });

    const matGrass = new THREE.MeshStandardMaterial({
      color: "#8B9C78",
      roughness: 0.96,
      metalness: 0.0,
    });

    const matInteriorWall = new THREE.MeshStandardMaterial({
      color: "#F0EAE0",
      roughness: 0.88,
      metalness: 0.0,
    });

    const matFrame = new THREE.MeshStandardMaterial({
      color: "#272B30",
      roughness: 0.42,
      metalness: 0.38,
    });

    const matGlass = new THREE.MeshStandardMaterial({
      color: "#557184",
      emissive: new THREE.Color("#FFAD52"),
      emissiveIntensity: 0.0,
      roughness: 0.12,
      metalness: 0.65,
      transparent: true,
      opacity: 0.56,
    });

    const roofTex = makeRoofTexture(false);
    const roofBump = makeRoofTexture(true);
    const matRoof = new THREE.MeshStandardMaterial({
      map: roofTex,
      bumpMap: roofBump,
      bumpScale: 0.06,
      roughness: 0.5,
      metalness: 0.35,
      transparent: true,
      opacity: 1.0,
      side: THREE.DoubleSide,
    });

    const matRoofTrim = new THREE.MeshStandardMaterial({
      color: "#23272D",
      roughness: 0.48,
      metalness: 0.36,
      transparent: true,
      opacity: 1.0,
    });

    const matSoffit = new THREE.MeshStandardMaterial({
      color: "#31363D",
      roughness: 0.72,
      metalness: 0.2,
      transparent: true,
      opacity: 1.0,
    });

    const matWoodFloor = new THREE.MeshStandardMaterial({
      map: makeWoodFloorTexture(),
      roughness: 0.78,
    });

    const matHallTile = new THREE.MeshStandardMaterial({
      map: makeTileTexture("#E6DFD3", "#CFC5B6"),
      roughness: 0.62,
    });

    const matBathTile = new THREE.MeshStandardMaterial({
      map: makeTileTexture("#9BA0A3", "#7F8588"),
      roughness: 0.45,
    });

    const matWoodDark = new THREE.MeshStandardMaterial({ color: "#6E513A", roughness: 0.68 });
    const matFabric = new THREE.MeshStandardMaterial({ color: "#E7DFD2", roughness: 0.92 });
    const matOlive = new THREE.MeshStandardMaterial({ color: "#687860", roughness: 0.9 });
    const matPlant = new THREE.MeshStandardMaterial({ color: "#4D6947", roughness: 0.85 });
    const matPorcelain = new THREE.MeshStandardMaterial({ color: "#F7F5F0", roughness: 0.28 });

    const houseRoot = new THREE.Group();
    scene.add(houseRoot);

    function addBox(parent, w, h, d, x, y, z, mat, cast = true, recv = true) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = cast;
      mesh.receiveShadow = recv;
      parent.add(mesh);
      return mesh;
    }

    // =========================================================================
    // 1. ARCHITECTURAL SITE GROUND, BLIND AREA (ОТМОСТКА) & PLINTH (ЦОКОЛЬ)
    // =========================================================================
    // Soft circular-edged diorama lawn slab
    const groundMesh = new THREE.Mesh(new THREE.CylinderGeometry(14.5, 14.8, 0.28, 48), matGrass);
    groundMesh.position.set(0, -0.14, 0.2);
    groundMesh.receiveShadow = true;
    houseRoot.add(groundMesh);

    // Concrete blind area (отмостка) around 10.8 x 10 m footprint + entry path
    addBox(houseRoot, 12.4, 0.08, 11.6, 0, 0.04, 0, matConcrete, false, true);
    addBox(houseRoot, 2.8, 0.08, 4.2, 3.85, 0.04, 6.2, matConcrete, false, true);

    // Rear covered terrace concrete slab (behind Kitchen-Living)
    addBox(houseRoot, 4.6, 0.46, 2.4, -2.55, 0.23, -6.18, matPlinth, true, true);
    addBox(houseRoot, 4.56, 0.04, 2.36, -2.55, 0.48, -6.18, matHallTile, false, true);

    // Foundation plinth (цоколь): exact L-shaped footprint matching plan-900.webp
    // Main back block (10.80m x 6.16m) + front-left bedrooms block (7.69m x 3.81m) + recessed porch (3.11m x 2.06m)
    addBox(houseRoot, 10.80, 0.48, 6.16, 0, 0.24, -1.905, matPlinth);
    addBox(houseRoot, 7.69, 0.48, 3.81, -1.555, 0.24, 3.08, matPlinth);
    addBox(houseRoot, 3.11, 0.48, 2.06, 3.845, 0.24, 2.205, matPlinth);
    // 3 Wide concrete porch steps
    addBox(houseRoot, 2.75, 0.34, 0.38, 3.82, 0.17, 3.42, matConcrete);
    addBox(houseRoot, 2.75, 0.20, 0.38, 3.82, 0.10, 3.80, matConcrete);
    addBox(houseRoot, 2.75, 0.08, 0.38, 3.82, 0.04, 4.18, matConcrete);

    // Subtle low entrance fence pillar accent on right side (from render-900.webp, kept low so facade is fully open)
    addBox(houseRoot, 0.44, 1.55, 0.44, 6.2, 0.78, 6.4, matBrickCol);
    addBox(houseRoot, 0.50, 0.09, 0.50, 6.2, 1.60, 6.4, matFrame);

    // =========================================================================
    // 2. FLOORS FOR EACH OF THE 8 REAL BLUEPRINT ROOMS (Y = 0.50)
    // =========================================================================
    const FY = 0.50;
    // Room 7: Кухня-гостиная (21.1 м²) — top-left
    addBox(houseRoot, 5.45, 0.04, 3.55, -2.35, FY, -2.96, matWoodFloor, false, true);
    // Room 8: Мастер-спальня (16.5 м²) — top-right
    addBox(houseRoot, 4.55, 0.04, 3.55, 2.82, FY, -2.96, matWoodFloor, false, true);
    // Room 6: Санузел (5.5 м²) — mid-left
    addBox(houseRoot, 2.45, 0.04, 2.15, -3.85, FY, 0.03, matBathTile, false, true);
    // Room 3: Холл (10.7 м²) — center
    addBox(houseRoot, 4.65, 0.04, 2.15, -0.25, FY, 0.03, matHallTile, false, true);
    // Room 2: Прихожая / Котельная (6.2 м²) — mid-right
    addBox(houseRoot, 2.85, 0.04, 2.15, 3.65, FY, 0.03, matHallTile, false, true);
    // Room 5: Спальня (13.5 м²) — bottom-left
    addBox(houseRoot, 3.53, 0.04, 3.60, -3.32, FY, 3.00, matWoodFloor, false, true);
    // Room 4: Детская / Спальня (13.5 м²) — bottom-center
    addBox(houseRoot, 3.45, 0.04, 3.60, 0.35, FY, 3.00, matWoodFloor, false, true);
    // Room 1: Крыльцо (4.3 м²) — bottom-right recessed porch
    addBox(houseRoot, 3.05, 0.04, 2.02, 3.84, FY, 2.20, matHallTile, false, true);

    // =========================================================================
    // 3. EXTERIOR BAVARIAN BRICK WALLS WITH REAL WINDOW & DOOR OPENINGS
    // =========================================================================
    const W0 = 0.48;  // bottom of brick wall
    const WH = 2.95;  // wall height (top at 3.43)
    const WT = 0.34;  // exterior wall thickness

    function addSegmentedWall(axis, fixedCoord, start, end, openings) {
      // openings: [{ pos, width, sill, height, isDoor }]
      const sorted = openings.slice().sort((a, b) => a.pos - b.pos);
      let cursor = start;

      function placeBrickSeg(s0, s1, y0, y1) {
        const len = s1 - s0;
        const h = y1 - y0;
        if (len < 0.04 || h < 0.04) return;
        const mid = (s0 + s1) * 0.5;
        const my = (y0 + y1) * 0.5;
        if (axis === "x") {
          addBox(houseRoot, len, h, WT, mid, my, fixedCoord, matBrick);
        } else {
          addBox(houseRoot, WT, h, len, fixedCoord, my, mid, matBrick);
        }
      }

      sorted.forEach((op) => {
        const o0 = op.pos - op.width * 0.5;
        const o1 = op.pos + op.width * 0.5;
        placeBrickSeg(cursor, o0, W0, W0 + WH);
        // Sill below window
        if (op.sill > 0.04) {
          placeBrickSeg(o0, o1, W0, W0 + op.sill);
        }
        // Lintel above opening
        placeBrickSeg(o0, o1, W0 + op.sill + op.height, W0 + WH);

        // Dark anthracite window / door frame + glass pane
        const cx = axis === "x" ? op.pos : fixedCoord;
        const cz = axis === "x" ? fixedCoord : op.pos;
        const cy = W0 + op.sill + op.height * 0.5;
        const frameT = 0.09;
        const isX = axis === "x";

        // Outer frame bars (top, bottom, left, right)
        addBox(houseRoot, isX ? op.width : 0.14, frameT, isX ? 0.14 : op.width, cx, W0 + op.sill + op.height - frameT * 0.5, cz, matFrame);
        addBox(houseRoot, isX ? op.width : 0.14, frameT, isX ? 0.14 : op.width, cx, W0 + op.sill + frameT * 0.5, cz, matFrame);
        addBox(houseRoot, isX ? frameT : 0.14, op.height, isX ? 0.14 : frameT, isX ? o0 + frameT * 0.5 : cx, cy, isX ? cz : o0 + frameT * 0.5, matFrame);
        addBox(houseRoot, isX ? frameT : 0.14, op.height, isX ? 0.14 : frameT, isX ? o1 - frameT * 0.5 : cx, cy, isX ? cz : o1 - frameT * 0.5, matFrame);

        if (op.isDoor) {
          // Entrance steel/anthracite door leaf
          addBox(houseRoot, isX ? op.width - 0.12 : 0.08, op.height - 0.1, isX ? 0.08 : op.width - 0.12, cx, cy, cz, matFrame);
        } else {
          // Mullion bar for wide windows
          if (op.width > 1.35) {
            addBox(houseRoot, isX ? 0.06 : 0.12, op.height - 0.14, isX ? 0.12 : 0.06, cx, cy, cz, matFrame);
          }
          // Reflective glass
          addBox(houseRoot, isX ? op.width - 0.14 : 0.03, op.height - 0.14, isX ? 0.03 : op.width - 0.14, cx, cy, cz, matGlass, false, false);
        }

        cursor = o1;
      });
      placeBrickSeg(cursor, end, W0, W0 + WH);
    }

    // Front wall (Rooms 5 & 4, Z = +4.815, X: -5.40 .. +2.29)
    addSegmentedWall("x", 4.815, -5.40, 2.29, [
      { pos: -3.35, width: 1.75, sill: 0.78, height: 1.55 }, // Bedroom 5 front window
      { pos: 0.35, width: 1.75, sill: 0.78, height: 1.55 },  // Bedroom 4 front window
    ]);

    // Recessed Porch return wall (X = +2.12, Z: +1.18 .. +4.985) — window for Room 4
    addSegmentedWall("z", 2.12, 1.18, 4.985, [
      { pos: 3.95, width: 0.92, sill: 0.78, height: 1.55 },
    ]);

    // Recessed Porch front entry wall (Z = +1.34, X: +2.12 .. +5.40) — entrance door into Room 2
    addSegmentedWall("x", 1.34, 2.12, 5.40, [
      { pos: 3.45, width: 1.05, sill: 0.04, height: 2.18, isDoor: true },
    ]);

    // Left facade wall (X = -5.23, Z: -4.985 .. +4.985) — Living room window + Bathroom window
    addSegmentedWall("z", -5.23, -4.985, 4.985, [
      { pos: -3.10, width: 1.65, sill: 0.78, height: 1.55 }, // Room 7 window
      { pos: 0.05, width: 0.85, sill: 1.15, height: 1.15 },  // Room 6 bathroom window
    ]);

    // Right facade wall (X = +5.23, Z: -4.985 .. +1.51) — Master bedroom window + Boiler window
    addSegmentedWall("z", 5.23, -4.985, 1.51, [
      { pos: -2.95, width: 1.70, sill: 0.78, height: 1.55 }, // Room 8 master bedroom window
      { pos: 0.08, width: 1.05, sill: 0.90, height: 1.40 },  // Room 2 boiler/entry window
    ]);

    // Rear facade wall (Z = -4.815, X: -5.40 .. +5.40) — Panoramic terrace glass exit from Kitchen-Living
    addSegmentedWall("x", -4.815, -5.40, 5.40, [
      { pos: -2.55, width: 2.15, sill: 0.06, height: 2.24 }, // Panoramic glass terrace exit
    ]);

    // Corner Bavarian brick support column at recessed porch (matches render-900.webp!)
    addBox(houseRoot, 0.42, WH, 0.42, 5.18, W0 + WH * 0.5, 3.04, matBrickCol);
    // Porch fascia beam connecting column to front-right walls
    addBox(houseRoot, 3.20, 0.36, 0.34, 3.76, W0 + WH - 0.18, 3.04, matBrick);
    addBox(houseRoot, 0.34, 0.36, 1.85, 5.22, W0 + WH - 0.18, 2.20, matBrick);

    // Rear terrace dark columns & canopy frame
    addBox(houseRoot, 0.14, 2.75, 0.14, -4.72, W0 + 1.375, -7.24, matFrame);
    addBox(houseRoot, 0.14, 2.75, 0.14, -0.38, W0 + 1.375, -7.24, matFrame);
    addBox(houseRoot, 4.65, 0.12, 2.48, -2.55, W0 + 2.80, -6.16, matRoofTrim);

    // =========================================================================
    // 4. INTERIOR PARTITION WALLS & ARCHITECTURAL FURNITURE (FROM plan-900.webp)
    // =========================================================================
    const IH = 2.68;
    const IY = FY + IH * 0.5;
    const IT = 0.16;

    // Horizontal partition separating rear (Rooms 7 & 8) from middle (6, 3, 2) at Z = -1.12
    addBox(houseRoot, 4.70, IH, IT, -2.75, IY, -1.12, matInteriorWall); // Left segment
    addBox(houseRoot, 0.40, IH, IT, 0.42, IY, -1.12, matInteriorWall);  // Center pier between doors
    addBox(houseRoot, 3.70, IH, IT, 3.30, IY, -1.12, matInteriorWall);  // Right segment

    // Horizontal partition separating middle (6, 3) from front bedrooms (5, 4) at Z = +1.18
    addBox(houseRoot, 2.95, IH, IT, -3.65, IY, 1.18, matInteriorWall);
    addBox(houseRoot, 0.45, IH, IT, -1.10, IY, 1.18, matInteriorWall);
    addBox(houseRoot, 2.20, IH, IT, 1.00, IY, 1.18, matInteriorWall);

    // Vertical partition between Room 7 (Living) & Room 8 (Master) at X = +0.42
    addBox(houseRoot, IT, IH, 3.60, 0.42, IY, -2.96, matInteriorWall);

    // Vertical partition between Room 6 (Bath) & Room 3 (Hall) at X = -2.55
    addBox(houseRoot, IT, IH, 1.25, -2.55, IY, -0.42, matInteriorWall);

    // Vertical partition between Room 3 (Hall) & Room 2 (Entry/Boiler) at X = +2.12
    addBox(houseRoot, IT, IH, 1.25, 2.12, IY, -0.42, matInteriorWall);

    // Vertical partition between Room 5 & Room 4 at X = -1.52
    addBox(houseRoot, IT, IH, 3.55, -1.52, IY, 3.00, matInteriorWall);

    // Miniature architectural furniture (clean Scandinavian palette matching plan-900.webp!)
    // Room 7: L-shaped sofa, rug, round coffee table, dining table, TV console
    addBox(houseRoot, 2.8, 0.02, 2.1, -2.9, FY + 0.03, -3.1, matFabric, false, true); // Rug
    addBox(houseRoot, 2.1, 0.42, 0.82, -3.45, FY + 0.23, -4.15, matFabric); // Sofa back leg
    addBox(houseRoot, 0.82, 0.42, 1.95, -4.10, FY + 0.23, -3.55, matFabric); // Sofa L-wing
    addBox(houseRoot, 2.1, 0.72, 0.18, -3.45, FY + 0.38, -4.47, matFabric); // Sofa backrest
    const coffeeTbl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.34, 20), matWoodDark);
    coffeeTbl.position.set(-2.95, FY + 0.19, -3.05);
    coffeeTbl.castShadow = true;
    houseRoot.add(coffeeTbl);
    addBox(houseRoot, 0.45, 0.48, 1.75, -0.05, FY + 0.26, -3.05, matWoodDark); // TV console
    addBox(houseRoot, 1.25, 0.72, 0.76, -3.75, FY + 0.38, -1.78, matWoodDark); // Dining table

    // Room 8: Master bed + olive pillows + wardrobe
    addBox(houseRoot, 2.5, 0.02, 2.4, 2.8, FY + 0.03, -3.0, matFabric, false, true); // Rug
    addBox(houseRoot, 1.75, 0.42, 2.05, 2.75, FY + 0.23, -3.15, matFabric); // Bed
    addBox(houseRoot, 0.55, 0.16, 0.38, 2.38, FY + 0.50, -3.85, matOlive); // Pillow
    addBox(houseRoot, 0.55, 0.16, 0.38, 3.12, FY + 0.50, -3.85, matOlive); // Pillow
    addBox(houseRoot, 0.55, 1.85, 1.75, 4.68, FY + 0.95, -2.95, matWoodDark); // Wardrobe

    // Room 5: Double bed + nightstand + wardrobe
    addBox(houseRoot, 2.0, 0.42, 1.55, -3.88, FY + 0.23, 2.88, matFabric);
    addBox(houseRoot, 0.42, 0.16, 0.55, -4.55, FY + 0.50, 2.55, matOlive);
    addBox(houseRoot, 0.42, 0.16, 0.55, -4.55, FY + 0.50, 3.20, matOlive);
    addBox(houseRoot, 0.48, 0.52, 0.45, -3.65, FY + 0.28, 1.65, matWoodDark);

    // Room 4: Single bed + study desk + wardrobe
    addBox(houseRoot, 1.15, 0.40, 1.95, 1.15, FY + 0.22, 3.35, matFabric);
    addBox(houseRoot, 0.55, 0.15, 0.35, 1.15, FY + 0.48, 4.02, matOlive);
    addBox(houseRoot, 1.25, 0.72, 0.58, -0.58, FY + 0.38, 4.22, matWoodDark);
    addBox(houseRoot, 0.52, 1.80, 1.15, 1.58, FY + 0.92, 1.85, matWoodDark);

    // Room 6: Bathroom vanity, shower base, toilet
    addBox(houseRoot, 0.92, 0.12, 0.92, -3.10, FY + 0.08, -0.52, matPorcelain);
    addBox(houseRoot, 0.75, 0.78, 0.48, -4.45, FY + 0.41, -0.72, matPorcelain);
    addBox(houseRoot, 0.42, 0.42, 0.58, -4.65, FY + 0.23, 0.72, matPorcelain);

    // Room 3: Hallway rug
    addBox(houseRoot, 2.35, 0.02, 1.15, -0.25, FY + 0.03, 0.05, matFabric, false, true);

    // Room 2: Boiler unit + utility sink
    addBox(houseRoot, 0.52, 0.75, 0.34, 3.55, FY + 1.55, -0.86, matPorcelain);
    addBox(houseRoot, 0.55, 0.80, 1.05, 4.65, FY + 0.42, 0.08, matPorcelain);

    // Corner potted plants (subtle organic life inside blueprint!)
    [[-0.25, -4.35], [4.55, -4.35], [-2.15, 4.28]].forEach(([px, pz]) => {
      const plant = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), matPlant);
      plant.position.set(px, FY + 0.44, pz);
      plant.castShadow = true;
      houseRoot.add(plant);
    });

    // =========================================================================
    // 5. AUTHENTIC HIP METAL-TILE ROOF (ВАЛЬМОВАЯ КРОВЛЯ) — LEVITATION GROUP
    // =========================================================================
    const roofGroup = new THREE.Group();
    houseRoot.add(roofGroup);

    const RY = W0 + WH; // 3.43m eave line
    const ov = 0.62;    // overhang
    const xL = -5.40 - ov;
    const xR = 5.40 + ov;
    const zB = -4.985 - ov;
    const zF = 4.985 + ov;
    const ridgeY = RY + 2.55;
    const rX0 = -1.75;
    const rX1 = 1.75;
    const rZ = -0.35;

    // Build true 4-slope hip roof geometry with UV coordinates
    const roofGeo = new THREE.BufferGeometry();
    const verts = [];
    const uvs = [];

    function pushTri(a, b, c) {
      verts.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      // Simple planar/slope UVs
      uvs.push(a[0] * 0.25, a[2] * 0.25, b[0] * 0.25, b[2] * 0.25, c[0] * 0.25, c[2] * 0.25);
    }

    const FL = [xL, RY, zF];
    const FR = [xR, RY, zF];
    const BR = [xR, RY, zB];
    const BL = [xL, RY, zB];
    const RL = [rX0, ridgeY, rZ];
    const RR = [rX1, ridgeY, rZ];

    // Front slope
    pushTri(FL, FR, RR);
    pushTri(FL, RR, RL);
    // Back slope
    pushTri(BR, BL, RL);
    pushTri(BR, RL, RR);
    // Left hip slope
    pushTri(BL, FL, RL);
    // Right hip slope
    pushTri(FR, BR, RR);

    roofGeo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    roofGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    roofGeo.computeVertexNormals();

    const roofMesh = new THREE.Mesh(roofGeo, matRoof);
    roofMesh.castShadow = true;
    roofMesh.receiveShadow = true;
    roofGroup.add(roofMesh);

    // Dark soffit ceiling underside + fascia gutter edge
    addBox(roofGroup, xR - xL, 0.14, zF - zB, 0, RY - 0.05, 0, matSoffit, true, true);
    // Ridge cap beam + hip ridge caps
    addBox(roofGroup, rX1 - rX0 + 0.16, 0.10, 0.16, 0, ridgeY + 0.02, rZ, matRoofTrim);
    // Snow guards on front slope (matches render-900.webp!)
    addBox(roofGroup, 3.8, 0.06, 0.08, -2.5, RY + 0.56, zF - 1.15, matRoofTrim);
    addBox(roofGroup, 3.4, 0.06, 0.08, 2.4, RY + 0.56, zF - 1.15, matRoofTrim);

    // Brick chimney stack emerging from rear-right slope
    addBox(roofGroup, 0.62, 1.85, 0.54, 2.45, ridgeY - 0.18, -2.15, matBrickCol);
    addBox(roofGroup, 0.76, 0.10, 0.68, 2.45, ridgeY + 0.78, -2.15, matRoofTrim);

    // =========================================================================
    // 6. FLOATING 3D ROOM CALLOUT LABELS (SHOWN IN CUTAWAY PLAN MODE)
    // =========================================================================
    const ROOM_LABELS = [
      { text: "Кухня-гостиная · 21,1 м²", pos: new THREE.Vector3(-2.55, 1.35, -3.05) },
      { text: "Мастер-спальня · 16,5 м²", pos: new THREE.Vector3(2.85, 1.35, -3.05) },
      { text: "Спальня · 13,5 м²", pos: new THREE.Vector3(-3.35, 1.35, 3.05) },
      { text: "Детская · 13,5 м²", pos: new THREE.Vector3(0.35, 1.35, 3.05) },
      { text: "Холл · 10,7 м²", pos: new THREE.Vector3(-0.25, 1.35, 0.05) },
      { text: "Санузел · 5,5 м²", pos: new THREE.Vector3(-3.85, 1.35, 0.05) },
      { text: "Прихожая · 6,2 м²", pos: new THREE.Vector3(3.65, 1.35, 0.05) },
      { text: "Крыльцо · 4,3 м²", pos: new THREE.Vector3(3.85, 1.20, 2.25) },
    ];

    const labelNodes = [];
    if (labelsLayer) {
      labelsLayer.innerHTML = "";
      ROOM_LABELS.forEach((rm) => {
        const el = document.createElement("span");
        el.className = "house3d-tag";
        el.textContent = rm.text;
        labelsLayer.appendChild(el);
        labelNodes.push({ el, pos: rm.pos });
      });
    }

    // =========================================================================
    // 7. SILKY DAMPED ORBIT CAMERA + PRESETS + AUTO-ROTATION
    // =========================================================================
    const PRESETS = {
      exterior: { theta: 0.54, phi: 1.12, radius: 19.2, ty: 1.55, roofCut: 0, dusk: 0, autoRotate: true },
      cutaway:  { theta: 0.34, phi: 0.62, radius: 18.2, ty: 0.90, roofCut: 1, dusk: 0, autoRotate: false },
      porch:    { theta: 0.78, phi: 1.26, radius: 13.6, ty: 1.75, roofCut: 0, dusk: 0, autoRotate: false },
      evening:  { theta: 0.46, phi: 1.16, radius: 17.8, ty: 1.65, roofCut: 0, dusk: 1, autoRotate: true },
    };

    const cur = { theta: 0.54, phi: 1.12, radius: 19.2, ty: 1.55, roofCut: 0, dusk: 0 };
    const tgt = { theta: 0.54, phi: 1.12, radius: 19.2, ty: 1.55, roofCut: 0, dusk: 0 };

    let activePreset = "exterior";
    let autoRotate = true;
    let lastInteractionTime = 0;
    let isDragging = false;
    let dragX = 0;
    let dragY = 0;
    let pinchDist = 0;
    let isRunning = false;
    let rafId = 0;
    let lastTs = 0;

    function setPreset(name) {
      const p = PRESETS[name];
      if (!p) return;
      activePreset = name;
      // Keep theta within shortest turn from current angle
      const twoPi = Math.PI * 2;
      const diff = ((p.theta - cur.theta + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
      tgt.theta = cur.theta + diff;
      tgt.phi = p.phi;
      tgt.radius = p.radius;
      tgt.ty = p.ty;
      tgt.roofCut = p.roofCut;
      tgt.dusk = p.dusk;
      autoRotate = p.autoRotate;
      lastInteractionTime = performance.now();

      container.querySelectorAll("[data-3d-preset]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset["3dPreset"] === name));
      });
    }

    // Pointer / Touch Drag Orbit
    canvas.addEventListener("pointerdown", (e) => {
      isDragging = true;
      dragX = e.clientX;
      dragY = e.clientY;
      lastInteractionTime = performance.now();
      try { canvas.setPointerCapture(e.pointerId); } catch {}
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - dragX;
      const dy = e.clientY - dragY;
      dragX = e.clientX;
      dragY = e.clientY;
      tgt.theta -= dx * 0.0072;
      tgt.phi = Math.max(0.32, Math.min(1.42, tgt.phi - dy * 0.0058));
      lastInteractionTime = performance.now();
    });

    function endDrag() {
      isDragging = false;
    }
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // Touch pinch-to-zoom
    canvas.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        pinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    }, { passive: true });

    canvas.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2 && pinchDist > 0) {
        const nd = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        tgt.radius = Math.max(10.5, Math.min(26.0, tgt.radius * (pinchDist / nd)));
        pinchDist = nd;
      }
    }, { passive: true });

    // Wheel zoom when Shift/Ctrl pressed or pointer directly over 3D controls, plus buttons
    container.querySelectorAll("[data-3d-preset]").forEach((btn) => {
      btn.addEventListener("click", () => setPreset(btn.dataset["3dPreset"]));
    });
    const zoomInBtn = container.querySelector("[data-3d-zoom='in']");
    const zoomOutBtn = container.querySelector("[data-3d-zoom='out']");
    if (zoomInBtn) zoomInBtn.addEventListener("click", () => { tgt.radius = Math.max(10.5, tgt.radius - 2.4); });
    if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => { tgt.radius = Math.min(26.0, tgt.radius + 2.4); });

    function resize() {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    }

    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(container);
    } else {
      window.addEventListener("resize", resize);
    }

    const tempVec = new THREE.Vector3();
    const daySunColor = new THREE.Color("#FFF4E2");
    const duskSunColor = new THREE.Color("#5D769C");
    const dayHemiSky = new THREE.Color("#FFFBF2");
    const duskHemiSky = new THREE.Color("#293748");

    function frame(ts) {
      if (!isRunning) return;
      const dt = lastTs ? Math.min(ts - lastTs, 50) : 16.667;
      lastTs = ts;

      // Gentle cinematic auto-orbit when idle
      if (autoRotate && !isDragging && ts - lastInteractionTime > 4500) {
        tgt.theta += 0.00014 * dt;
      }

      const k = 1 - Math.pow(1 - 0.095, dt / 16.667);
      cur.theta += (tgt.theta - cur.theta) * k;
      cur.phi += (tgt.phi - cur.phi) * k;
      cur.radius += (tgt.radius - cur.radius) * k;
      cur.ty += (tgt.ty - cur.ty) * k;
      cur.roofCut += (tgt.roofCut - cur.roofCut) * (1 - Math.pow(1 - 0.08, dt / 16.667));
      cur.dusk += (tgt.dusk - cur.dusk) * (1 - Math.pow(1 - 0.07, dt / 16.667));

      // Spherical camera positioning
      const sinP = Math.sin(cur.phi);
      camera.position.set(
        cur.radius * sinP * Math.sin(cur.theta),
        cur.ty + cur.radius * Math.cos(cur.phi),
        cur.radius * sinP * Math.cos(cur.theta)
      );
      camera.lookAt(0, cur.ty, 0);

      // Smooth roof levitation & dissolve for cutaway floorplan mode
      roofGroup.position.y = cur.roofCut * 4.4;
      const roofAlpha = Math.max(0, 1 - cur.roofCut * 1.18);
      roofGroup.visible = roofAlpha > 0.02;
      matRoof.opacity = roofAlpha;
      matRoofTrim.opacity = roofAlpha;
      matSoffit.opacity = roofAlpha;

      // Smooth Day <-> Evening lighting & glowing windows
      const d = cur.dusk;
      scene.background.copy(dayBg).lerp(duskBg, d);
      scene.fog.color.copy(scene.background);
      sunLight.color.copy(daySunColor).lerp(duskSunColor, d);
      sunLight.intensity = 1.32 - d * 0.96;
      hemiLight.color.copy(dayHemiSky).lerp(duskHemiSky, d);
      hemiLight.intensity = 0.78 - d * 0.44;
      matGlass.emissiveIntensity = d * 1.35;
      interiorLights.forEach((pl) => {
        pl.intensity = d * 1.85;
      });

      renderer.render(scene, camera);

      // Update projected 3D room callout labels (only visible in cutaway mode)
      if (labelsLayer) {
        const labelAlpha = Math.max(0, (cur.roofCut - 0.35) / 0.65);
        labelsLayer.style.opacity = labelAlpha.toFixed(3);
        if (labelAlpha > 0.02) {
          const w = container.clientWidth;
          const h = container.clientHeight;
          for (let i = 0; i < labelNodes.length; i++) {
            const item = labelNodes[i];
            tempVec.copy(item.pos).project(camera);
            const sx = (tempVec.x * 0.5 + 0.5) * w;
            const sy = (-tempVec.y * 0.5 + 0.5) * h;
            item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
          }
        }
      }

      rafId = requestAnimationFrame(frame);
    }

    function start() {
      if (isRunning) return;
      isRunning = true;
      lastTs = 0;
      resize();
      rafId = requestAnimationFrame(frame);
    }

    function stop() {
      isRunning = false;
      if (rafId) cancelAnimationFrame(rafId);
    }

    setPreset("exterior");
    resize();

    return { start, stop, setPreset, resize };
  }

  window.SKDinastiaHouse3D = { create: createHouse3D };
})();
