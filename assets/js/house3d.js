/**
 * СК «Династия» — Интерактивная 3D-студия планировок v3 (Реалистичный интерьер, газон, мангальная зона, цветы на крыльце)
 * Проекты по реальным чертежам:
 *   1. ул. Лазурная, 64 — 91,3 м² (10,80 × 9,97 м, 8 помещений, баварская кладка)
 *   2. ул. Рябиновая, 26 — ~87 м² (7,41 × 11,75 м, 6 помещений, тёмный кирпич, белые окна)
 *   3. Краснодар ИЖС — 77 м² (9,2 × 9,0 м, 6 помещений, терракотовый кирпич)
 * Self-hosted Three.js r147 · 0 внешних запросов · 60fps GPU-демпинг.
 */
(function () {
  "use strict";

  const BRICK_PALETTES = {
    bavarian: [
      "#C88E58", "#BC7D4B", "#D29E6B", "#A76942",
      "#C48752", "#8E5538", "#CFA070", "#B57647",
      "#9B5E3C", "#D8AC7B", "#AE7046", "#7D4C33",
    ],
    chocolate: [
      "#5D3A2D", "#6E4638", "#4D2F24", "#7C5242",
      "#553429", "#694234", "#462B22", "#744B3C",
    ],
    terracotta: [
      "#CE874E", "#D9955B", "#C37B43", "#DF9F67",
      "#B9713B", "#D48E54", "#C98249", "#E2A670",
    ],
  };

  function makeGrassTexture() {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#56823F";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle mowed-lawn stripes
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(120,165,85,0.14)" : "rgba(42,74,28,0.10)";
      ctx.fillRect(0, i * 64, 512, 64);
    }

    let seed = 109;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    const tones = ["#4A7634", "#639149", "#3E662C", "#729E56", "#507B39"];
    for (let i = 0; i < 7500; i++) {
      ctx.fillStyle = tones[Math.floor(rand() * tones.length)];
      const x = rand() * 512;
      const y = rand() * 512;
      ctx.fillRect(x, y, 2 + rand() * 2.5, 4 + rand() * 5);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(7, 7);
    tex.anisotropy = 4;
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makePavingTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#CEC6BA";
    ctx.fillRect(0, 0, 256, 256);
    const cols = 4, rows = 8, cw = 64, rh = 32;
    const shades = ["#D4CCC0", "#C8C0B4", "#DBD3C8", "#C4BCB0"];
    for (let r = 0; r < rows; r++) {
      const off = (r % 2) * 32;
      for (let k = -1; k <= cols; k++) {
        ctx.fillStyle = shades[(r * 3 + k + 4) % shades.length];
        ctx.fillRect(k * cw + off + 1.5, r * rh + 1.5, cw - 3, rh - 3);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeBrickTexture(paletteKey, isBump) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    ctx.fillStyle = isBump ? "#2E2E2E" : (paletteKey === "chocolate" ? "#CFC8BE" : "#B8AEA0");
    ctx.fillRect(0, 0, 512, 512);

    const palette = BRICK_PALETTES[paletteKey] || BRICK_PALETTES.bavarian;
    const rows = 16;
    const cols = 6;
    const rowH = 512 / rows;
    const colW = 512 / cols;
    const gap = 3.2;

    let seed = paletteKey === "chocolate" ? 91 : (paletteKey === "terracotta" ? 137 : 42);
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

        if (!isBump) {
          ctx.fillStyle = `rgba(255,245,230,${(rand() * 0.08).toFixed(3)})`;
          ctx.fillRect(x, y, w, h * 0.34);
          ctx.fillStyle = `rgba(30,16,8,${(rand() * 0.12).toFixed(3)})`;
          ctx.fillRect(x, y + h * 0.66, w, h * 0.34);
        }
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3.2, 1.4);
    tex.anisotropy = 4;
    if (!isBump && THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeRoofTexture(isBump) {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");

    ctx.fillStyle = isBump ? "#888888" : "#252A31";
    ctx.fillRect(0, 0, 512, 512);

    const ribs = 16;
    const ribW = 512 / ribs;
    for (let i = 0; i < ribs; i++) {
      const x = i * ribW;
      const g = ctx.createLinearGradient(x, 0, x + ribW, 0);
      if (isBump) {
        g.addColorStop(0.0, "#4B4B4B");
        g.addColorStop(0.45, "#E0E0E0");
        g.addColorStop(0.55, "#FFFFFF");
        g.addColorStop(1.0, "#424242");
      } else {
        g.addColorStop(0.0, "#1A1E24");
        g.addColorStop(0.42, "#343A44");
        g.addColorStop(0.58, "#3A414C");
        g.addColorStop(1.0, "#191D22");
      }
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, ribW, 512);
    }

    const steps = 10;
    const stepH = 512 / steps;
    for (let j = 0; j < steps; j++) {
      const y = j * stepH;
      ctx.fillStyle = isBump ? "#1E1E1E" : "rgba(8,10,14,0.6)";
      ctx.fillRect(0, y, 512, 5);
      ctx.fillStyle = isBump ? "#DFDFDF" : "rgba(185,200,220,0.12)";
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
    ctx.fillStyle = "#D5BC99";
    ctx.fillRect(0, 0, 512, 512);
    const planks = 14;
    const ph = 512 / planks;
    const tones = ["#DBC4A3", "#CEB38E", "#C6A880", "#E0CBAE", "#D1B793"];
    for (let i = 0; i < planks; i++) {
      ctx.fillStyle = tones[i % tones.length];
      ctx.fillRect(0, i * ph + 1, 512, ph - 2);
      ctx.fillStyle = "rgba(100,72,44,0.15)";
      ctx.fillRect(0, i * ph, 512, 1.5);
      // Plank butt joint
      const jx = ((i * 173 + 90) % 440) + 36;
      ctx.fillRect(jx, i * ph, 1.5, ph);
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
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.5, 2.5);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function createHouse3D(container) {
    if (!container || typeof THREE === "undefined") return null;

    const canvas = container.querySelector("#house3dCanvas");
    const labelsLayer = container.querySelector("#house3dLabels");
    const badgeText = container.querySelector("#house3dBadgeText");
    const walkNav = container.querySelector("#house3dWalkNav");
    const hintEl = container.querySelector("#house3dHint");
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
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    const dayBg = new THREE.Color("#DDE6EC"); // Soft crisp Krasnodar morning sky
    const duskBg = new THREE.Color("#11171E");
    const walkBg = new THREE.Color("#D6E1EA");
    scene.background = dayBg.clone();
    scene.fog = new THREE.FogExp2(dayBg.getHex(), 0.0085);

    const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.12, 120);

    // Natural sunlight + crisp hemisphere sky bounce
    const hemiLight = new THREE.HemisphereLight("#FFFDF7", "#5F7850", 0.78);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight("#FFF5E4", 1.35);
    sunLight.position.set(14, 18, 13);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 52;
    const sc = 15;
    sunLight.shadow.camera.left = -sc;
    sunLight.shadow.camera.right = sc;
    sunLight.shadow.camera.top = sc;
    sunLight.shadow.camera.bottom = -sc;
    sunLight.shadow.bias = -0.0005;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight("#CBE0F2", 0.35);
    fillLight.position.set(-12, 9, -10);
    scene.add(fillLight);

    // Warm interior lights + BBQ ember glow
    const interiorLights = [];
    [
      [-2.4, 2.55, -2.8],
      [2.5, 2.55, -2.8],
      [-2.8, 2.55, 2.8],
      [0.6, 2.55, 2.8],
      [0.0, 2.55, 0.0],
      [3.6, 2.45, 2.2],
    ].forEach(([lx, ly, lz]) => {
      const pl = new THREE.PointLight("#FFBD6E", 0.0, 10.5, 1.7);
      pl.position.set(lx, ly, lz);
      scene.add(pl);
      interiorLights.push(pl);
    });

    const bbqGlowLight = new THREE.PointLight("#FF6A24", 0.65, 5.5, 2.0);
    scene.add(bbqGlowLight);

    // Materials
    const brickBump = makeBrickTexture("bavarian", true);
    const brickMats = {
      bavarian: new THREE.MeshStandardMaterial({
        map: makeBrickTexture("bavarian", false),
        bumpMap: brickBump,
        bumpScale: 0.045,
        roughness: 0.86,
        metalness: 0.04,
      }),
      chocolate: new THREE.MeshStandardMaterial({
        map: makeBrickTexture("chocolate", false),
        bumpMap: brickBump,
        bumpScale: 0.048,
        roughness: 0.84,
        metalness: 0.05,
      }),
      terracotta: new THREE.MeshStandardMaterial({
        map: makeBrickTexture("terracotta", false),
        bumpMap: brickBump,
        bumpScale: 0.042,
        roughness: 0.85,
        metalness: 0.03,
      }),
    };

    const matGrass = new THREE.MeshStandardMaterial({ map: makeGrassTexture(), roughness: 0.94, metalness: 0.0 });
    const matPaving = new THREE.MeshStandardMaterial({ map: makePavingTexture(), roughness: 0.88, metalness: 0.02 });
    const matPlinth = new THREE.MeshStandardMaterial({ color: "#BEB5A8", roughness: 0.9, metalness: 0.02 });
    const matConcrete = new THREE.MeshStandardMaterial({ color: "#D6CEC2", roughness: 0.88, metalness: 0.02 });
    const matInteriorWall = new THREE.MeshStandardMaterial({ color: "#F5F0E8", roughness: 0.86, metalness: 0.0 });
    const matBaseboard = new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.55 });
    const matCeiling = new THREE.MeshStandardMaterial({ color: "#FAF7F2", roughness: 0.92, transparent: true, opacity: 1.0, side: THREE.DoubleSide });
    const matFrameDark = new THREE.MeshStandardMaterial({ color: "#25292F", roughness: 0.42, metalness: 0.38 });
    const matFrameWhite = new THREE.MeshStandardMaterial({ color: "#F2EFEA", roughness: 0.36, metalness: 0.08 });
    const matChrome = new THREE.MeshStandardMaterial({ color: "#D8DEE3", roughness: 0.18, metalness: 0.88 });
    const matBrass = new THREE.MeshStandardMaterial({ color: "#C69C6D", roughness: 0.32, metalness: 0.72 });
    const matCastIron = new THREE.MeshStandardMaterial({ color: "#1C1E21", roughness: 0.62, metalness: 0.65 });
    const matEmbers = new THREE.MeshStandardMaterial({ color: "#3A1408", emissive: new THREE.Color("#FF5314"), emissiveIntensity: 1.4, roughness: 0.9 });

    const matGlass = new THREE.MeshStandardMaterial({
      color: "#5A768A",
      emissive: new THREE.Color("#FFAD52"),
      emissiveIntensity: 0.0,
      roughness: 0.1,
      metalness: 0.62,
      transparent: true,
      opacity: 0.42,
    });

    const matRoof = new THREE.MeshStandardMaterial({
      map: makeRoofTexture(false),
      bumpMap: makeRoofTexture(true),
      bumpScale: 0.06,
      roughness: 0.5,
      metalness: 0.35,
      transparent: true,
      opacity: 1.0,
      side: THREE.DoubleSide,
    });

    const matRoofTrim = new THREE.MeshStandardMaterial({ color: "#23272D", roughness: 0.48, metalness: 0.36, transparent: true, opacity: 1.0 });
    const matSoffit = new THREE.MeshStandardMaterial({ color: "#31363D", roughness: 0.72, metalness: 0.2, transparent: true, opacity: 1.0 });
    const matWoodFloor = new THREE.MeshStandardMaterial({ map: makeWoodFloorTexture(), roughness: 0.72 });
    const matHallTile = new THREE.MeshStandardMaterial({ map: makeTileTexture("#E6DFD3", "#CFC5B6"), roughness: 0.55 });
    const matBathTile = new THREE.MeshStandardMaterial({ map: makeTileTexture("#8F969A", "#737A7E"), roughness: 0.38 });
    const matWoodDark = new THREE.MeshStandardMaterial({ color: "#684C36", roughness: 0.62 });
    const matWoodOak = new THREE.MeshStandardMaterial({ color: "#B89368", roughness: 0.58 });
    const matDoor = new THREE.MeshStandardMaterial({ color: "#EDE8DF", roughness: 0.52 });
    const matFabricCream = new THREE.MeshStandardMaterial({ color: "#EAE3D7", roughness: 0.92 });
    const matFabricWarm = new THREE.MeshStandardMaterial({ color: "#C5A17E", roughness: 0.9 });
    const matFabricSage = new THREE.MeshStandardMaterial({ color: "#5E7458", roughness: 0.9 });
    const matFabricTerra = new THREE.MeshStandardMaterial({ color: "#B8532F", roughness: 0.88 });
    const matCounterStone = new THREE.MeshStandardMaterial({ color: "#3A3936", roughness: 0.38, metalness: 0.12 });
    const matKitchen = new THREE.MeshStandardMaterial({ color: "#ECE6DD", roughness: 0.36 });
    const matPorcelain = new THREE.MeshStandardMaterial({ color: "#F8F6F2", roughness: 0.22 });
    const matTv = new THREE.MeshStandardMaterial({ color: "#14171B", roughness: 0.18, metalness: 0.55 });
    const matMirror = new THREE.MeshStandardMaterial({ color: "#C8D5DC", roughness: 0.08, metalness: 0.9 });
    const matPotTerra = new THREE.MeshStandardMaterial({ color: "#AE5E3A", roughness: 0.82 });
    const matPotCeramic = new THREE.MeshStandardMaterial({ color: "#E6E0D6", roughness: 0.55 });
    const matFoliageA = new THREE.MeshStandardMaterial({ color: "#214620", roughness: 0.86 });
    const matFoliageB = new THREE.MeshStandardMaterial({ color: "#2F5E29", roughness: 0.84 });
    const matSoil = new THREE.MeshStandardMaterial({ color: "#36281E", roughness: 0.96 });
    const matFlowerCoral = new THREE.MeshStandardMaterial({ color: "#D93824", roughness: 0.65 });
    const matFlowerCream = new THREE.MeshStandardMaterial({ color: "#F2A922", roughness: 0.65 });
    const matFlowerLav = new THREE.MeshStandardMaterial({ color: "#8B46B0", roughness: 0.68 });
    const matLampShade = new THREE.MeshStandardMaterial({ color: "#F7EFE2", emissive: new THREE.Color("#FFC47A"), emissiveIntensity: 0.35, roughness: 0.75 });
    const matSpotGlow = new THREE.MeshStandardMaterial({ color: "#FFF7E6", emissive: new THREE.Color("#FFD28A"), emissiveIntensity: 0.55, transparent: true, opacity: 1.0 });

    const houseRoot = new THREE.Group();
    scene.add(houseRoot);

    // Rich manicured Krasnodar green lawn base + subtle soil rim
    const groundMesh = new THREE.Mesh(new THREE.CylinderGeometry(16.2, 16.5, 0.34, 64), matGrass);
    groundMesh.position.set(0, -0.17, 0.0);
    groundMesh.receiveShadow = true;
    houseRoot.add(groundMesh);

    const modelGroup = new THREE.Group();
    const roofGroup = new THREE.Group();
    houseRoot.add(modelGroup);
    houseRoot.add(roofGroup);

    function addBox(parent, w, h, d, x, y, z, mat, cast = true, recv = true) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y, z);
      mesh.castShadow = cast;
      mesh.receiveShadow = recv;
      parent.add(mesh);
      return mesh;
    }

    // =========================================================================
    // DETAILED ARCHITECTURAL PROP BUILDERS (FLOWERS, BBQ, REALISTIC FURNITURE!)
    // =========================================================================
    function addFlowerPlanter(parent, x, y, z, scale = 1.0, flowerMat = matFlowerCoral, ceramic = false) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.scale.setScalar(scale);
      // Tapered architectural planter pot
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.17, 0.36, 16), ceramic ? matPotCeramic : matPotTerra);
      pot.position.y = 0.18;
      pot.castShadow = true;
      pot.receiveShadow = true;
      g.add(pot);
      // Pot rim + soil
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.25, 0.05, 16), ceramic ? matPotCeramic : matPotTerra);
      rim.position.y = 0.35;
      g.add(rim);
      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.03, 14), matSoil);
      soil.position.y = 0.36;
      g.add(soil);
      // Layered organic botanical bush foliage
      const foliageOffsets = [
        [0, 0.50, 0, 0.21, matFoliageA],
        [0.14, 0.48, 0.10, 0.16, matFoliageB],
        [-0.14, 0.47, 0.08, 0.17, matFoliageB],
        [0.06, 0.46, -0.14, 0.16, matFoliageA],
        [-0.10, 0.55, -0.07, 0.15, matFoliageB],
        [0.04, 0.62, 0.03, 0.14, matFoliageA],
      ];
      foliageOffsets.forEach(([fx, fy, fz, fr, fm]) => {
        const b = new THREE.Mesh(new THREE.DodecahedronGeometry(fr, 0), fm);
        b.position.set(fx, fy, fz);
        b.scale.set(1.0, 0.85, 1.0);
        b.castShadow = true;
        g.add(b);
      });
      // Vibrant blooming flower clusters on top!
      if (flowerMat) {
        [
          [0.10, 0.72, 0.09, 0.078],
          [-0.12, 0.68, 0.12, 0.075],
          [0.16, 0.63, -0.06, 0.072],
          [-0.03, 0.77, -0.03, 0.082],
          [0.02, 0.66, 0.18, 0.070],
          [-0.16, 0.61, -0.09, 0.072],
          [0.07, 0.74, -0.11, 0.068],
          [-0.09, 0.73, 0.02, 0.068],
        ].forEach(([bx, by, bz, br]) => {
          const fl = new THREE.Mesh(new THREE.DodecahedronGeometry(br, 0), flowerMat);
          fl.position.set(bx, by, bz);
          g.add(fl);
        });
      }
      parent.add(g);
    }

    function addGardenShrub(parent, x, y, z, r = 0.55) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      [[0, r * 0.65, 0, r, matFoliageA], [r * 0.45, r * 0.5, r * 0.2, r * 0.72, matFoliageB], [-r * 0.4, r * 0.48, -r * 0.25, r * 0.68, matFoliageB]].forEach(([sx, sy, sz, sr, sm]) => {
        const m = new THREE.Mesh(new THREE.DodecahedronGeometry(sr, 1), sm);
        m.position.set(sx, sy, sz);
        m.castShadow = true;
        m.receiveShadow = true;
        g.add(m);
      });
      parent.add(g);
    }

    function addTujaTree(parent, x, y, z, h = 2.2) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.45, 8), matWoodDark);
      trunk.position.y = 0.22;
      g.add(trunk);
      const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.52, h * 0.65, 10), matFoliageA);
      c1.position.y = 0.42 + h * 0.30;
      c1.castShadow = true;
      g.add(c1);
      const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.38, h * 0.55, 10), matFoliageB);
      c2.position.y = 0.42 + h * 0.62;
      c2.castShadow = true;
      g.add(c2);
      parent.add(g);
    }

    function addBBQZone(parent, x, z, rotY = 0) {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = rotY;

      // Stone paved BBQ patio pad
      addBox(g, 3.8, 0.08, 2.8, 0, 0.04, 0, matPaving, false, true);

      // Detailed Cast-Iron + Wood-Shelf Mangal (Мангал!)
      const mx = -0.95, mz = -0.55;
      // 4 legs
      [[-0.46, -0.22], [0.46, -0.22], [-0.46, 0.22], [0.46, 0.22]].forEach(([lx, lz]) => {
        addBox(g, 0.045, 0.78, 0.045, mx + lx, 0.43, mz + lz, matCastIron);
      });
      // Lower wood storage rack + stacked firewood logs!
      addBox(g, 0.94, 0.03, 0.44, mx, 0.28, mz, matCastIron);
      for (let i = 0; i < 5; i++) {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.36, 8), i % 2 ? matWoodDark : matWoodOak);
        log.rotation.x = Math.PI * 0.5;
        log.position.set(mx - 0.30 + i * 0.14, 0.35, mz);
        log.castShadow = true;
        g.add(log);
      }
      // Firebox walls & glowing coals
      addBox(g, 1.0, 0.24, 0.48, mx, 0.88, mz, matCastIron);
      addBox(g, 0.90, 0.06, 0.38, mx, 0.96, mz, matEmbers, false, false);
      // Chrome skewers (шампуры!) resting across the grill
      for (let s = 0; s < 5; s++) {
        addBox(g, 0.015, 0.015, 0.56, mx - 0.32 + s * 0.16, 1.02, mz, matChrome, false, false);
      }
      // Side oak prep shelf + metal wind hood canopy
      addBox(g, 0.44, 0.04, 0.46, mx + 0.72, 0.84, mz, matWoodOak);
      addBox(g, 1.12, 0.06, 0.58, mx, 1.92, mz, matCastIron);
      addBox(g, 0.04, 1.04, 0.04, mx - 0.48, 1.40, mz - 0.22, matCastIron);
      addBox(g, 0.04, 1.04, 0.04, mx + 0.48, 1.40, mz - 0.22, matCastIron);

      // Cozy wooden garden picnic table + 2 benches right next to the BBQ!
      const tx = 0.78, tz = 0.30;
      addBox(g, 1.45, 0.06, 0.78, tx, 0.76, tz, matWoodOak);
      addBox(g, 0.08, 0.70, 0.64, tx - 0.56, 0.39, tz, matCastIron);
      addBox(g, 0.08, 0.70, 0.64, tx + 0.56, 0.39, tz, matCastIron);
      // Benches
      addBox(g, 1.38, 0.05, 0.30, tx, 0.46, tz - 0.62, matWoodOak);
      addBox(g, 1.38, 0.05, 0.30, tx, 0.46, tz + 0.62, matWoodOak);
      addBox(g, 0.06, 0.40, 0.24, tx - 0.52, 0.24, tz - 0.62, matCastIron);
      addBox(g, 0.06, 0.40, 0.24, tx + 0.52, 0.24, tz - 0.62, matCastIron);
      addBox(g, 0.06, 0.40, 0.24, tx - 0.52, 0.24, tz + 0.62, matCastIron);
      addBox(g, 0.06, 0.40, 0.24, tx + 0.52, 0.24, tz + 0.62, matCastIron);

      // Update BBQ ember light position in world coords
      const wp = new THREE.Vector3(mx, 1.25, mz).applyAxisAngle(new THREE.Vector3(0, 1, 0), rotY);
      bbqGlowLight.position.set(x + wp.x, 1.25, z + wp.z);

      // Decorative planter & shrub framing BBQ zone
      addFlowerPlanter(g, -1.65, 0.08, 0.95, 0.95, matFlowerLav, true);
      addGardenShrub(g, 1.95, 0, -1.25, 0.48);

      parent.add(g);
    }

    function addDetailedBed(parent, x, y, z, w, l, rotY, accentMat = matFabricSage) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.y = rotY;
      // Wood frame base + legs
      addBox(g, w + 0.08, 0.20, l + 0.08, 0, 0.14, 0, matWoodOak);
      // Upholstered tall headboard
      addBox(g, w + 0.12, 1.05, 0.14, 0, 0.54, -l * 0.5 - 0.02, matFabricWarm);
      // Mattress
      addBox(g, w, 0.24, l, 0, 0.34, 0, matPorcelain);
      // Folded duvet / throw blanket at foot of bed
      addBox(g, w + 0.04, 0.26, l * 0.56, 0, 0.35, l * 0.22, accentMat);
      // Plump pillows
      const pw = w > 1.4 ? w * 0.40 : w * 0.65;
      if (w > 1.4) {
        addBox(g, pw, 0.15, 0.38, -w * 0.24, 0.52, -l * 0.35, matFabricCream);
        addBox(g, pw, 0.15, 0.38, w * 0.24, 0.52, -l * 0.35, matFabricCream);
        addBox(g, pw * 0.72, 0.14, 0.24, 0, 0.53, -l * 0.20, matFabricTerra);
      } else {
        addBox(g, pw, 0.15, 0.36, 0, 0.52, -l * 0.35, matFabricCream);
      }
      // Nightstands + glowing bedside lamps
      const nsx = w * 0.5 + 0.30;
      addBox(g, 0.44, 0.46, 0.40, -nsx, 0.23, -l * 0.34, matWoodDark);
      const lamp1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.18, 12), matLampShade);
      lamp1.position.set(-nsx, 0.60, -l * 0.34);
      g.add(lamp1);
      if (w > 1.4) {
        addBox(g, 0.44, 0.46, 0.40, nsx, 0.23, -l * 0.34, matWoodDark);
        const lamp2 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.18, 12), matLampShade);
        lamp2.position.set(nsx, 0.60, -l * 0.34);
        g.add(lamp2);
      }
      parent.add(g);
    }

    function addDetailedLSoFa(parent, x, y, z) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      // Base plinth
      addBox(g, 2.35, 0.18, 0.88, 0, 0.11, 0, matWoodDark);
      addBox(g, 0.88, 0.18, 1.25, -0.735, 0.11, 0.98, matWoodDark);
      // Plump individual seat cushions
      addBox(g, 0.72, 0.22, 0.82, -0.74, 0.30, 0.02, matFabricCream);
      addBox(g, 0.72, 0.22, 0.82, 0.0, 0.30, 0.02, matFabricCream);
      addBox(g, 0.72, 0.22, 0.82, 0.74, 0.30, 0.02, matFabricCream);
      addBox(g, 0.82, 0.22, 1.15, -0.735, 0.30, 0.98, matFabricCream);
      // Backrest & armrests
      addBox(g, 2.38, 0.68, 0.18, 0, 0.44, -0.36, matFabricCream);
      addBox(g, 0.18, 0.54, 0.88, 1.14, 0.35, 0, matFabricCream);
      addBox(g, 0.18, 0.54, 2.04, -1.14, 0.35, 0.56, matFabricCream);
      // Accent throw cushions
      addBox(g, 0.36, 0.32, 0.14, -0.72, 0.54, -0.18, matFabricTerra);
      addBox(g, 0.36, 0.32, 0.14, 0.78, 0.54, -0.18, matFabricSage);
      addBox(g, 0.34, 0.30, 0.14, 0.05, 0.53, -0.18, matFabricWarm);
      parent.add(g);
    }

    function addDiningSet(parent, x, y, z, rotY = 0) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.y = rotY;
      // Oak tabletop + 4 legs
      addBox(g, 1.35, 0.06, 0.82, 0, 0.74, 0, matWoodOak);
      [[-0.58, -0.32], [0.58, -0.32], [-0.58, 0.32], [0.58, 0.32]].forEach(([lx, lz]) => {
        addBox(g, 0.06, 0.72, 0.06, lx, 0.36, lz, matWoodDark);
      });
      // Center ceramic vase + greenery
      const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.18, 12), matPotCeramic);
      vase.position.set(0, 0.86, 0);
      g.add(vase);
      // 4 chairs with seat + backrest + legs
      [[-0.36, -0.52, 0], [0.36, -0.52, 0], [-0.36, 0.52, Math.PI], [0.36, 0.52, Math.PI]].forEach(([cx, cz, cr]) => {
        const ch = new THREE.Group();
        ch.position.set(cx, 0, cz);
        ch.rotation.y = cr;
        addBox(ch, 0.42, 0.06, 0.40, 0, 0.45, 0, matFabricWarm);
        addBox(ch, 0.42, 0.42, 0.05, 0, 0.68, -0.18, matFabricWarm);
        addBox(ch, 0.04, 0.44, 0.04, -0.17, 0.22, -0.16, matWoodDark);
        addBox(ch, 0.04, 0.44, 0.04, 0.17, 0.22, -0.16, matWoodDark);
        addBox(ch, 0.04, 0.44, 0.04, -0.17, 0.22, 0.16, matWoodDark);
        addBox(ch, 0.04, 0.44, 0.04, 0.17, 0.22, 0.16, matWoodDark);
        g.add(ch);
      });
      parent.add(g);
    }

    function addDetailedKitchen(parent, x, y, z, len, orientX) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      if (!orientX) g.rotation.y = Math.PI * 0.5;
      // Lower cabinets + dark stone countertop + brass pulls
      addBox(g, len, 0.84, 0.60, 0, 0.42, 0, matKitchen);
      addBox(g, len + 0.03, 0.05, 0.64, 0, 0.865, 0.01, matCounterStone);
      // Backsplash + upper wall cabinets
      addBox(g, len, 0.62, 0.04, 0, 1.20, -0.28, matPorcelain, false, false);
      addBox(g, len, 0.72, 0.34, 0, 1.88, -0.13, matKitchen);
      // Induction cooktop + sink + chrome faucet
      addBox(g, 0.56, 0.02, 0.46, -len * 0.22, 0.90, 0.02, matTv, false, false);
      addBox(g, 0.48, 0.03, 0.38, len * 0.22, 0.89, 0.02, matChrome, false, false);
      addBox(g, 0.04, 0.24, 0.04, len * 0.22, 1.02, -0.14, matChrome, false, false);
      addBox(g, 0.04, 0.04, 0.14, len * 0.22, 1.12, -0.08, matChrome, false, false);
      // Range hood over cooktop
      addBox(g, 0.60, 0.18, 0.38, -len * 0.22, 1.56, -0.10, matChrome);
      parent.add(g);
    }

    function addDetailedWardrobe(parent, x, y, z, w, d, rotY = 0) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.y = rotY;
      addBox(g, w, 2.10, d, 0, 1.05, 0, matWoodDark);
      // Subtle vertical panel groove & brass handles
      addBox(g, 0.02, 2.02, d + 0.02, 0, 1.05, 0.01, matFrameDark, false, false);
      addBox(g, 0.02, 0.26, 0.03, -0.08, 1.08, d * 0.5 + 0.02, matBrass, false, false);
      addBox(g, 0.02, 0.26, 0.03, 0.08, 1.08, d * 0.5 + 0.02, matBrass, false, false);
      parent.add(g);
    }

    function addStudyDesk(parent, x, y, z, rotY = 0) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.y = rotY;
      addBox(g, 1.25, 0.05, 0.58, 0, 0.74, 0, matWoodOak);
      addBox(g, 0.06, 0.72, 0.54, -0.58, 0.36, 0, matFrameDark);
      addBox(g, 0.36, 0.72, 0.54, 0.42, 0.36, 0, matKitchen);
      // Sleek monitor + chair
      addBox(g, 0.52, 0.32, 0.03, -0.10, 1.00, -0.16, matTv);
      addBox(g, 0.08, 0.14, 0.08, -0.10, 0.82, -0.16, matChrome);
      addBox(g, 0.44, 0.06, 0.42, -0.12, 0.45, 0.45, matFabricSage);
      addBox(g, 0.44, 0.42, 0.05, -0.12, 0.68, 0.64, matFabricSage);
      parent.add(g);
    }

    function addInteriorDoor(parent, x, y, z, rotY = 0) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.y = rotY;
      // Slightly open architectural cream interior door with brass handle
      addBox(g, 0.78, 2.06, 0.05, 0.39, 1.03, 0, matDoor);
      addBox(g, 0.10, 0.03, 0.09, 0.68, 0.98, 0, matBrass, false, false);
      parent.add(g);
    }

    function addFloorLamp(parent, x, y, z) {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.03, 14), matBrass);
      base.position.y = 0.015;
      g.add(base);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.55, 8), matBrass);
      pole.position.y = 0.78;
      g.add(pole);
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.28, 16), matLampShade);
      shade.position.y = 1.56;
      g.add(shade);
      parent.add(g);
    }

    function addWallArt(parent, x, y, z, rotY) {
      const grp = new THREE.Group();
      grp.position.set(x, y, z);
      grp.rotation.y = rotY;
      addBox(grp, 0.98, 0.70, 0.04, 0, 0, 0, matFrameDark, false, false);
      addBox(grp, 0.88, 0.60, 0.05, 0, 0, 0.01, matFabricCream, false, false);
      addBox(grp, 0.32, 0.32, 0.055, -0.14, 0.04, 0.015, matFabricTerra, false, false);
      addBox(grp, 0.24, 0.18, 0.055, 0.18, -0.10, 0.015, matFabricSage, false, false);
      parent.add(grp);
    }

    // Wall builder WITH smooth warm plaster interior lining (so interior rooms look finished, not raw outer brick!)
    function addSegmentedWall(parent, matBrick, matFrame, W0, WH, WT, axis, fixedCoord, start, end, openings, insideSign) {
      const sorted = openings.slice().sort((a, b) => a.pos - b.pos);
      let cursor = start;
      const brickT = WT * 0.74;
      const plasterT = WT * 0.26;
      const brickOff = -insideSign * (plasterT * 0.5);
      const plasterOff = insideSign * (brickT * 0.5);

      function placeSeg(s0, s1, y0, y1) {
        const len = s1 - s0;
        const h = y1 - y0;
        if (len < 0.04 || h < 0.04) return;
        const mid = (s0 + s1) * 0.5;
        const my = (y0 + y1) * 0.5;
        if (axis === "x") {
          addBox(parent, len, h, brickT, mid, my, fixedCoord + brickOff, matBrick);
          addBox(parent, len, h, plasterT, mid, my, fixedCoord + plasterOff, matInteriorWall, false, true);
        } else {
          addBox(parent, brickT, h, len, fixedCoord + brickOff, my, mid, matBrick);
          addBox(parent, plasterT, h, len, fixedCoord + plasterOff, my, mid, matInteriorWall, false, true);
        }
      }

      sorted.forEach((op) => {
        const o0 = op.pos - op.width * 0.5;
        const o1 = op.pos + op.width * 0.5;
        placeSeg(cursor, o0, W0, W0 + WH);
        if (op.sill > 0.04) placeSeg(o0, o1, W0, W0 + op.sill);
        placeSeg(o0, o1, W0 + op.sill + op.height, W0 + WH);

        const cx = axis === "x" ? op.pos : fixedCoord;
        const cz = axis === "x" ? fixedCoord : op.pos;
        const cy = W0 + op.sill + op.height * 0.5;
        const ft = 0.085;
        const isX = axis === "x";

        addBox(parent, isX ? op.width : 0.14, ft, isX ? 0.14 : op.width, cx, W0 + op.sill + op.height - ft * 0.5, cz, matFrame);
        addBox(parent, isX ? op.width : 0.14, ft, isX ? 0.14 : op.width, cx, W0 + op.sill + ft * 0.5, cz, matFrame);
        addBox(parent, isX ? ft : 0.14, op.height, isX ? 0.14 : ft, isX ? o0 + ft * 0.5 : cx, cy, isX ? cz : o0 + ft * 0.5, matFrame);
        addBox(parent, isX ? ft : 0.14, op.height, isX ? 0.14 : ft, isX ? o1 - ft * 0.5 : cx, cy, isX ? cz : o1 - ft * 0.5, matFrame);

        if (op.isDoor) {
          addBox(parent, isX ? op.width - 0.12 : 0.07, op.height - 0.09, isX ? 0.07 : op.width - 0.12, cx, cy, cz, matFrameDark);
          // Brass entrance door handle
          addBox(parent, isX ? 0.14 : 0.09, 0.03, isX ? 0.09 : 0.14, isX ? cx + 0.34 : cx, W0 + 1.05, isX ? cz : cz + 0.34, matBrass, false, false);
        } else {
          if (op.width > 1.35) {
            addBox(parent, isX ? 0.055 : 0.12, op.height - 0.14, isX ? 0.12 : 0.055, cx, cy, cz, matFrame);
          }
          addBox(parent, isX ? op.width - 0.14 : 0.03, op.height - 0.14, isX ? 0.03 : op.width - 0.14, cx, cy, cz, matGlass, false, false);
        }
        cursor = o1;
      });
      placeSeg(cursor, end, W0, W0 + WH);
    }

    function buildHipRoof(xL, xR, zB, zF, RY, ridgeY, rX0, rX1, rZ, matBrick) {
      const geo = new THREE.BufferGeometry();
      const verts = [];
      const uvs = [];
      function pushTri(a, b, c) {
        verts.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
        uvs.push(a[0] * 0.25, a[2] * 0.25, b[0] * 0.25, b[2] * 0.25, c[0] * 0.25, c[2] * 0.25);
      }
      const FL = [xL, RY, zF], FR = [xR, RY, zF], BR = [xR, RY, zB], BL = [xL, RY, zB];
      const RL = [rX0, ridgeY, rZ], RR = [rX1, ridgeY, rZ];
      pushTri(FL, FR, RR); pushTri(FL, RR, RL);
      pushTri(BR, BL, RL); pushTri(BR, RL, RR);
      pushTri(BL, FL, RL); pushTri(FR, BR, RR);
      geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geo.computeVertexNormals();

      const mesh = new THREE.Mesh(geo, matRoof);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      roofGroup.add(mesh);

      addBox(roofGroup, xR - xL, 0.14, zF - zB, (xL + xR) * 0.5, RY - 0.05, (zB + zF) * 0.5, matSoffit, true, true);
      addBox(roofGroup, (xR - xL) - 1.4, 0.04, (zF - zB) - 1.4, (xL + xR) * 0.5, RY - 0.15, (zB + zF) * 0.5, matCeiling, false, false);
      addBox(roofGroup, Math.max(0.4, rX1 - rX0 + 0.16), 0.10, 0.16, (rX0 + rX1) * 0.5, ridgeY + 0.02, rZ, matRoofTrim);
      addBox(roofGroup, (xR - xL) * 0.34, 0.06, 0.08, xL * 0.45, RY + 0.54, zF - 1.15, matRoofTrim);
      addBox(roofGroup, (xR - xL) * 0.30, 0.06, 0.08, xR * 0.45, RY + 0.54, zF - 1.15, matRoofTrim);
      addBox(roofGroup, 0.58, 1.80, 0.52, rX1 + 0.55, ridgeY - 0.15, rZ - 1.65, matBrick);
      addBox(roofGroup, 0.72, 0.10, 0.66, rX1 + 0.55, ridgeY + 0.78, rZ - 1.65, matRoofTrim);

      [[-2.5, -2.8], [2.4, -2.8], [-2.6, 2.8], [0.8, 2.8], [0.0, 0.0]].forEach(([sx, sz]) => {
        const spot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 14), matSpotGlow);
        spot.position.set(sx, RY - 0.18, sz);
        roofGroup.add(spot);
      });
    }

    function clearGroup(grp) {
      while (grp.children.length > 0) {
        const child = grp.children[0];
        grp.remove(child);
        if (child.geometry) child.geometry.dispose();
      }
    }

    // =========================================================================
    // 3 REAL HOUSE PROJECTS FROM SK DINASTIA BLUEPRINTS (UPGRADED INTERIORS + YARD)
    // =========================================================================
    const PLANS = {
      lazurnaya91: {
        badge: "3D-МАКЕТ · УЛ. ЛАЗУРНАЯ, 64 · 10,8 × 10 М · 91,3 М²",
        bounds: { minX: -4.75, maxX: 4.75, minZ: -4.35, maxZ: 4.35 },
        porchCam: { theta: 0.36, phi: 1.46, radius: 7.2, tx: 3.75, ty: 1.52, tz: 2.45 },
        labels: [
          { text: "Гостиная · 21,1 м²", pos: new THREE.Vector3(-2.55, 1.05, -3.05) },
          { text: "Спальня · 16,5 м²", pos: new THREE.Vector3(2.85, 1.05, -3.05) },
          { text: "Спальня · 13,5 м²", pos: new THREE.Vector3(-3.35, 1.05, 3.05) },
          { text: "Детская · 13,5 м²", pos: new THREE.Vector3(0.35, 1.05, 3.05) },
          { text: "Холл · 10,7 м²", pos: new THREE.Vector3(-0.25, 1.05, 0.05) },
          { text: "С/у · 5,5 м²", pos: new THREE.Vector3(-3.85, 1.05, 0.05) },
          { text: "Прихожая · 6,2 м²", pos: new THREE.Vector3(3.65, 1.05, 0.05) },
          { text: "Крыльцо · 4,3 м²", pos: new THREE.Vector3(3.85, 0.95, 2.25) },
        ],
        walkSpots: [
          { name: "Кухня-гостиная", pos: [-1.1, 1.98, -2.2], yaw: 1.05, pitch: -0.06 },
          { name: "Холл",           pos: [1.3, 1.98, 0.05],  yaw: 1.55, pitch: -0.04 },
          { name: "Мастер-спальня", pos: [1.5, 1.98, -2.0],  yaw: -0.95, pitch: -0.08 },
          { name: "Спальня 13,5",   pos: [-2.2, 1.98, 2.1],  yaw: 0.72, pitch: -0.08 },
          { name: "Детская 13,5",   pos: [-0.7, 1.98, 2.1],  yaw: -0.68, pitch: -0.08 },
          { name: "Санузел",        pos: [-2.95, 1.98, 0.4], yaw: 0.92, pitch: -0.08 },
          { name: "Терраса и мангал", pos: [-2.55, 1.98, -6.1], yaw: 2.65, pitch: -0.08 },
        ],
        build() {
          const matBrick = brickMats.bavarian;
          const W0 = 0.48, WH = 2.95, WT = 0.34, FY = 0.50, IH = 2.75, IY = FY + IH * 0.5, IT = 0.16;

          // Paved blind area & front walkway
          addBox(modelGroup, 12.2, 0.07, 11.4, 0, 0.035, 0, matPaving, false, true);
          addBox(modelGroup, 2.6, 0.07, 4.4, 3.85, 0.035, 6.2, matPaving, false, true);
          // Rear covered terrace + visible side-lawn BBQ / мангальная зона!
          addBox(modelGroup, 4.6, 0.46, 2.4, -2.55, 0.23, -6.18, matPlinth);
          addBox(modelGroup, 4.56, 0.04, 2.36, -2.55, 0.48, -6.18, matHallTile, false, true);
          addBBQZone(modelGroup, 8.15, -0.85, -Math.PI * 0.5);

          // Lush yard trees & shrubs around lawn
          addTujaTree(modelGroup, -7.6, 0, 4.2, 2.5);
          addTujaTree(modelGroup, -7.9, 0, 1.6, 2.1);
          addTujaTree(modelGroup, 8.3, 0, -4.3, 2.4);
          addGardenShrub(modelGroup, -7.2, 0, -4.8, 0.62);
          addGardenShrub(modelGroup, 7.6, 0, 2.7, 0.52);
          addGardenShrub(modelGroup, -4.6, 0, 6.3, 0.48);

          // L-shaped plinth + 3 concrete porch steps
          addBox(modelGroup, 10.80, 0.48, 6.16, 0, 0.24, -1.905, matPlinth);
          addBox(modelGroup, 7.69, 0.48, 3.81, -1.555, 0.24, 3.08, matPlinth);
          addBox(modelGroup, 3.11, 0.48, 2.06, 3.845, 0.24, 2.205, matPlinth);
          addBox(modelGroup, 2.75, 0.34, 0.38, 3.82, 0.17, 3.42, matConcrete);
          addBox(modelGroup, 2.75, 0.20, 0.38, 3.82, 0.10, 3.80, matConcrete);
          addBox(modelGroup, 2.75, 0.08, 0.38, 3.82, 0.04, 4.18, matConcrete);
          // Gate pillar accent
          addBox(modelGroup, 0.44, 1.55, 0.44, 6.2, 0.78, 6.4, matBrick);
          addBox(modelGroup, 0.50, 0.09, 0.50, 6.2, 1.60, 6.4, matFrameDark);

          // Blooming flowers & plants ON THE PORCH and beside the steps!
          addFlowerPlanter(modelGroup, 2.66, 0.52, 2.86, 1.05, matFlowerCoral, false);
          addFlowerPlanter(modelGroup, 4.86, 0.52, 2.66, 1.0, matFlowerCream, true);
          addFlowerPlanter(modelGroup, 4.55, 0.52, 1.72, 0.92, matFlowerLav, false);
          addFlowerPlanter(modelGroup, 2.45, 0.07, 4.35, 1.12, matFlowerCoral, true);
          addFlowerPlanter(modelGroup, 5.25, 0.07, 4.35, 1.12, matFlowerCream, false);
          addFlowerPlanter(modelGroup, -4.35, 0.50, -6.95, 1.05, matFlowerCoral, false);
          addFlowerPlanter(modelGroup, -0.75, 0.50, -6.95, 1.0, matFlowerLav, true);

          // Floors
          addBox(modelGroup, 5.45, 0.04, 3.55, -2.35, FY, -2.96, matWoodFloor, false, true);
          addBox(modelGroup, 4.55, 0.04, 3.55, 2.82, FY, -2.96, matWoodFloor, false, true);
          addBox(modelGroup, 2.45, 0.04, 2.15, -3.85, FY, 0.03, matBathTile, false, true);
          addBox(modelGroup, 4.65, 0.04, 2.15, -0.25, FY, 0.03, matHallTile, false, true);
          addBox(modelGroup, 2.85, 0.04, 2.15, 3.65, FY, 0.03, matHallTile, false, true);
          addBox(modelGroup, 3.53, 0.04, 3.60, -3.32, FY, 3.00, matWoodFloor, false, true);
          addBox(modelGroup, 3.45, 0.04, 3.60, 0.35, FY, 3.00, matWoodFloor, false, true);
          addBox(modelGroup, 3.05, 0.04, 2.02, 3.84, FY, 2.20, matHallTile, false, true);

          // Exterior walls with warm plastered interior faces!
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "x", 4.815, -5.40, 2.29, [
            { pos: -3.35, width: 1.75, sill: 0.78, height: 1.55 },
            { pos: 0.35, width: 1.75, sill: 0.78, height: 1.55 },
          ], -1);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "z", 2.12, 1.18, 4.985, [
            { pos: 3.95, width: 0.92, sill: 0.78, height: 1.55 },
          ], -1);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "x", 1.34, 2.12, 5.40, [
            { pos: 3.45, width: 1.05, sill: 0.04, height: 2.18, isDoor: true },
          ], -1);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "z", -5.23, -4.985, 4.985, [
            { pos: -3.10, width: 1.65, sill: 0.78, height: 1.55 },
            { pos: 0.05, width: 0.85, sill: 1.15, height: 1.15 },
          ], +1);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "z", 5.23, -4.985, 1.51, [
            { pos: -2.95, width: 1.70, sill: 0.78, height: 1.55 },
            { pos: 0.08, width: 1.05, sill: 0.90, height: 1.40 },
          ], -1);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "x", -4.815, -5.40, 5.40, [
            { pos: -2.55, width: 2.15, sill: 0.06, height: 2.24 },
          ], +1);

          // Porch column & rear terrace canopy
          addBox(modelGroup, 0.42, WH, 0.42, 5.18, W0 + WH * 0.5, 3.04, matBrick);
          addBox(modelGroup, 3.20, 0.36, 0.34, 3.76, W0 + WH - 0.18, 3.04, matBrick);
          addBox(modelGroup, 0.34, 0.36, 1.85, 5.22, W0 + WH - 0.18, 2.20, matBrick);
          addBox(modelGroup, 0.14, 2.75, 0.14, -4.72, W0 + 1.375, -7.24, matFrameDark);
          addBox(modelGroup, 0.14, 2.75, 0.14, -0.38, W0 + 1.375, -7.24, matFrameDark);
          addBox(modelGroup, 4.65, 0.12, 2.48, -2.55, W0 + 2.80, -6.16, matRoofTrim);

          // Interior partition walls + white baseboards
          addBox(modelGroup, 4.55, IH, IT, -2.85, IY, -1.12, matInteriorWall);
          addBox(modelGroup, 0.40, IH, IT, 0.42, IY, -1.12, matInteriorWall);
          addBox(modelGroup, 3.60, IH, IT, 3.35, IY, -1.12, matInteriorWall);
          addBox(modelGroup, 2.85, IH, IT, -3.70, IY, 1.18, matInteriorWall);
          addBox(modelGroup, 0.45, IH, IT, -1.10, IY, 1.18, matInteriorWall);
          addBox(modelGroup, 2.15, IH, IT, 1.05, IY, 1.18, matInteriorWall);
          addBox(modelGroup, IT, IH, 3.60, 0.42, IY, -2.96, matInteriorWall);
          addBox(modelGroup, IT, IH, 1.15, -2.55, IY, -0.46, matInteriorWall);
          addBox(modelGroup, IT, IH, 1.15, 2.12, IY, -0.46, matInteriorWall);
          addBox(modelGroup, IT, IH, 3.55, -1.52, IY, 3.00, matInteriorWall);

          // Interior doors slightly ajar
          addInteriorDoor(modelGroup, -0.52, FY, -1.12, -0.65);
          addInteriorDoor(modelGroup, 0.68, FY, -1.12, -2.45);
          addInteriorDoor(modelGroup, -2.55, FY, 0.12, 0.85);
          addInteriorDoor(modelGroup, -2.25, FY, 1.18, 0.65);
          addInteriorDoor(modelGroup, -0.85, FY, 1.18, 2.45);

          // REALISTIC DETAILED INTERIOR FURNITURE
          // Room 7: Living & Kitchen (21.1 м²)
          addBox(modelGroup, 2.85, 0.025, 2.15, -2.85, FY + 0.03, -3.15, matFabricWarm, false, true);
          addDetailedLSoFa(modelGroup, -3.15, FY + 0.02, -4.08);
          const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.34, 20), matWoodOak);
          tbl.position.set(-2.75, FY + 0.19, -3.02);
          tbl.castShadow = true;
          modelGroup.add(tbl);
          addBox(modelGroup, 0.44, 0.46, 1.85, 0.08, FY + 0.25, -3.05, matWoodDark);
          addBox(modelGroup, 0.06, 0.82, 1.42, 0.28, FY + 1.38, -3.05, matTv);
          addWallArt(modelGroup, -2.75, FY + 1.72, -1.24, 0);
          addDetailedKitchen(modelGroup, -4.72, FY + 0.02, -2.15, 1.85, false);
          addDiningSet(modelGroup, -2.95, FY + 0.02, -1.85, 0);
          addFloorLamp(modelGroup, -1.35, FY + 0.02, -4.35);
          addFlowerPlanter(modelGroup, -0.22, FY + 0.02, -4.35, 0.88, null, true);

          // Room 8: Master Bedroom (16.5 м²)
          addBox(modelGroup, 2.75, 0.025, 2.55, 2.80, FY + 0.03, -3.05, matFabricCream, false, true);
          addDetailedBed(modelGroup, 2.75, FY + 0.02, -3.25, 1.78, 2.05, 0, matFabricSage);
          addDetailedWardrobe(modelGroup, 4.66, FY + 0.02, -2.95, 1.95, 0.58, -Math.PI * 0.5);
          addWallArt(modelGroup, 2.75, FY + 1.72, -4.58, 0);
          addFlowerPlanter(modelGroup, 4.45, FY + 0.02, -4.35, 0.85, null, true);

          // Room 5: Bedroom (13.5 м²)
          addBox(modelGroup, 2.25, 0.025, 2.10, -3.65, FY + 0.03, 2.95, matFabricCream, false, true);
          addDetailedBed(modelGroup, -3.85, FY + 0.02, 2.95, 1.56, 2.0, Math.PI * 0.5, matFabricTerra);
          addDetailedWardrobe(modelGroup, -3.45, FY + 0.02, 1.62, 1.55, 0.56, 0);

          // Room 4: Kids / Study Bedroom (13.5 м²)
          addDetailedBed(modelGroup, 1.18, FY + 0.02, 3.28, 1.12, 1.98, Math.PI, matFabricSage);
          addStudyDesk(modelGroup, -0.45, FY + 0.02, 4.22, Math.PI);
          addDetailedWardrobe(modelGroup, 1.56, FY + 0.02, 1.85, 1.18, 0.54, -Math.PI * 0.5);

          // Room 6: Bathroom (5.5 м²)
          addBox(modelGroup, 0.96, 0.12, 0.96, -3.10, FY + 0.08, -0.52, matPorcelain);
          addBox(modelGroup, 0.04, 2.0, 0.94, -3.58, FY + 1.02, -0.52, matGlass, false, false);
          addBox(modelGroup, 0.18, 0.04, 0.18, -3.10, FY + 2.15, -0.52, matChrome);
          addBox(modelGroup, 0.82, 0.78, 0.48, -4.45, FY + 0.41, -0.72, matWoodOak);
          addBox(modelGroup, 0.56, 0.12, 0.36, -4.45, FY + 0.84, -0.72, matPorcelain);
          const mirror = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.04, 24), matMirror);
          mirror.rotation.x = Math.PI * 0.5;
          mirror.position.set(-4.45, FY + 1.50, -0.96);
          modelGroup.add(mirror);
          addBox(modelGroup, 0.42, 0.42, 0.58, -4.65, FY + 0.23, 0.72, matPorcelain);

          // Room 3 & 2: Hall & Entry
          addBox(modelGroup, 2.55, 0.025, 1.25, -0.25, FY + 0.03, 0.05, matFabricWarm, false, true);
          addBox(modelGroup, 1.20, 0.78, 0.34, -0.25, FY + 0.41, -0.88, matWoodOak);
          addBox(modelGroup, 0.54, 0.78, 0.34, 3.55, FY + 1.58, -0.86, matPorcelain);
          addBox(modelGroup, 0.55, 0.80, 1.05, 4.65, FY + 0.42, 0.08, matKitchen);
          addBox(modelGroup, 1.05, 0.44, 0.38, 2.75, FY + 0.24, 0.92, matWoodDark);

          const ov = 0.62;
          buildHipRoof(-5.40 - ov, 5.40 + ov, -4.985 - ov, 4.985 + ov, W0 + WH, W0 + WH + 2.55, -1.75, 1.75, -0.35, matBrick);
        },
      },

      ryabinovaya87: {
        badge: "3D-МАКЕТ · УЛ. РЯБИНОВАЯ, 26 · 7,41 × 11,75 М · ~87 М²",
        bounds: { minX: -3.2, maxX: 3.2, minZ: -5.3, maxZ: 5.3 },
        porchCam: { theta: 1.48, phi: 1.50, radius: 6.2, tx: 3.45, ty: 1.75, tz: 0.45 },
        labels: [
          { text: "Гостиная · 22,4 м²", pos: new THREE.Vector3(0.0, 1.05, -3.95) },
          { text: "Спальня · 10,4 м²", pos: new THREE.Vector3(-1.85, 1.05, -0.55) },
          { text: "Спальня · 13,9 м²", pos: new THREE.Vector3(-1.85, 1.05, 3.45) },
          { text: "Спальня · 10,0 м²", pos: new THREE.Vector3(1.80, 1.05, 3.95) },
          { text: "С/у · 5,3 м²", pos: new THREE.Vector3(2.15, 1.05, -0.95) },
          { text: "Холл · 8,9 м²", pos: new THREE.Vector3(1.25, 1.05, 1.35) },
        ],
        walkSpots: [
          { name: "Кухня-гостиная", pos: [0.2, 1.98, -3.1], yaw: 1.15, pitch: -0.06 },
          { name: "Прихожая",       pos: [1.5, 1.98, 1.35], yaw: 2.35, pitch: -0.05 },
          { name: "Спальня 13,9",   pos: [-1.1, 1.98, 2.3], yaw: 0.65, pitch: -0.08 },
          { name: "Спальня 10,4",   pos: [-0.9, 1.98, -0.5], yaw: 1.45, pitch: -0.08 },
          { name: "Спальня 10,0",   pos: [1.1, 1.98, 3.2],  yaw: -0.75, pitch: -0.08 },
          { name: "Санузел",        pos: [1.55, 1.98, -0.95], yaw: -1.4, pitch: -0.08 },
        ],
        build() {
          const matBrick = brickMats.chocolate;
          const W0 = 0.48, WH = 2.95, WT = 0.34, FY = 0.50, IH = 2.75, IY = FY + IH * 0.5, IT = 0.16;

          addBox(modelGroup, 9.2, 0.07, 13.4, 0, 0.035, 0, matPaving, false, true);
          addBox(modelGroup, 7.41, 0.48, 11.75, 0, 0.24, 0, matPlinth);
          // Side entry porch steps & flowers
          addBox(modelGroup, 0.95, 0.34, 1.8, 4.18, 0.17, 0.45, matConcrete);
          addFlowerPlanter(modelGroup, 4.35, 0.36, -0.25, 1.0, matFlowerCoral, false);
          addFlowerPlanter(modelGroup, 4.35, 0.36, 1.15, 1.0, matFlowerCream, true);
          // Rear covered terrace + BBQ zone!
          addBox(modelGroup, 4.4, 0.46, 2.3, 1.1, 0.23, -7.02, matPlinth);
          addBox(modelGroup, 4.35, 0.04, 2.26, 1.1, 0.48, -7.02, matHallTile, false, true);
          addBox(modelGroup, 0.14, 2.75, 0.14, -1.0, W0 + 1.375, -8.08, matFrameDark);
          addBox(modelGroup, 0.14, 2.75, 0.14, 3.2, W0 + 1.375, -8.08, matFrameDark);
          addBox(modelGroup, 4.5, 0.12, 2.4, 1.1, W0 + 2.80, -7.0, matRoofTrim);
          addBBQZone(modelGroup, 6.85, -3.4, -Math.PI * 0.5);
          addTujaTree(modelGroup, -6.2, 0, 4.4, 2.4);
          addTujaTree(modelGroup, 6.6, 0, -6.4, 2.3);
          addGardenShrub(modelGroup, -5.8, 0, -1.5, 0.55);

          addBox(modelGroup, 6.8, 0.04, 3.35, 0, FY, -3.95, matWoodFloor, false, true);
          addBox(modelGroup, 3.3, 0.04, 3.2, -1.8, FY, -0.55, matWoodFloor, false, true);
          addBox(modelGroup, 3.3, 0.04, 4.25, -1.8, FY, 3.45, matWoodFloor, false, true);
          addBox(modelGroup, 3.3, 0.04, 3.05, 1.8, FY, 4.05, matWoodFloor, false, true);
          addBox(modelGroup, 2.2, 0.04, 2.5, 2.3, FY, -0.95, matBathTile, false, true);
          addBox(modelGroup, 3.4, 0.04, 4.5, 1.2, FY, 0.95, matHallTile, false, true);

          addSegmentedWall(modelGroup, matBrick, matFrameWhite, W0, WH, WT, "x", 5.705, -3.705, 3.705, [
            { pos: -1.85, width: 1.55, sill: 0.78, height: 1.52 },
            { pos: 1.85, width: 1.55, sill: 0.78, height: 1.52 },
          ], -1);
          addSegmentedWall(modelGroup, matBrick, matFrameWhite, W0, WH, WT, "x", -5.705, -3.705, 3.705, [
            { pos: -1.75, width: 1.55, sill: 0.78, height: 1.52 },
            { pos: 1.45, width: 1.75, sill: 0.06, height: 2.22 },
          ], +1);
          addSegmentedWall(modelGroup, matBrick, matFrameWhite, W0, WH, WT, "z", -3.535, -5.875, 5.875, [
            { pos: -0.55, width: 1.55, sill: 0.78, height: 1.52 },
          ], +1);
          addSegmentedWall(modelGroup, matBrick, matFrameWhite, W0, WH, WT, "z", 3.535, -5.875, 5.875, [
            { pos: 0.45, width: 1.0, sill: 0.04, height: 2.18, isDoor: true },
          ], -1);

          addBox(modelGroup, 3.55, IH, IT, -1.75, IY, -2.25, matInteriorWall);
          addBox(modelGroup, 2.35, IH, IT, 2.35, IY, -2.25, matInteriorWall);
          addBox(modelGroup, 3.40, IH, IT, -1.80, IY, 1.12, matInteriorWall);
          addBox(modelGroup, 2.35, IH, IT, 2.35, IY, 0.35, matInteriorWall);
          addBox(modelGroup, 2.40, IH, IT, 2.35, IY, 2.42, matInteriorWall);
          addBox(modelGroup, IT, IH, 6.2, -0.08, IY, 2.45, matInteriorWall);
          addBox(modelGroup, IT, IH, 1.4, 1.15, IY, -1.45, matInteriorWall);

          // Rich furniture
          addDetailedKitchen(modelGroup, -2.95, FY + 0.02, -4.15, 2.6, false);
          addDiningSet(modelGroup, -1.25, FY + 0.02, -3.75, 0);
          addDetailedLSoFa(modelGroup, 1.25, FY + 0.02, -4.75);
          addWallArt(modelGroup, 1.4, FY + 1.72, -2.38, 0);
          addBox(modelGroup, 0.52, 0.75, 0.34, -2.9, FY + 1.65, -2.42, matPorcelain);
          addDetailedBed(modelGroup, -2.15, FY + 0.02, -0.55, 1.45, 1.95, Math.PI * 0.5, matFabricSage);
          addDetailedBed(modelGroup, -2.05, FY + 0.02, 3.85, 1.65, 2.0, 0, matFabricTerra);
          addDetailedBed(modelGroup, 1.95, FY + 0.02, 4.25, 1.45, 1.95, Math.PI, matFabricSage);
          addBox(modelGroup, 1.75, 0.55, 0.75, 2.45, FY + 0.29, -1.65, matPorcelain);
          addBox(modelGroup, 0.65, 0.78, 0.45, 2.85, FY + 0.41, -0.25, matWoodOak);

          const ov = 0.58;
          buildHipRoof(-3.705 - ov, 3.705 + ov, -5.875 - ov, 5.875 + ov, W0 + WH, W0 + WH + 2.35, 0, 0, 0, matBrick);
        },
      },

      izhs77: {
        badge: "3D-МАКЕТ · КРАСНОДАР ИЖС · 9,2 × 9,0 М · 77 М²",
        bounds: { minX: -4.1, maxX: 4.1, minZ: -4.0, maxZ: 4.0 },
        porchCam: { theta: 0.28, phi: 1.50, radius: 6.2, tx: 0.0, ty: 1.75, tz: 4.45 },
        labels: [
          { text: "Кухня · 18,8 м²", pos: new THREE.Vector3(-1.45, 1.05, -2.55) },
          { text: "Спальня · 15,3 м²", pos: new THREE.Vector3(2.75, 1.05, -2.15) },
          { text: "Детская · 14,3 м²", pos: new THREE.Vector3(2.75, 1.05, 2.35) },
          { text: "Детская · 11,1 м²", pos: new THREE.Vector3(-2.65, 1.05, 2.45) },
          { text: "Холл · 10,7 м²", pos: new THREE.Vector3(0.05, 1.05, 1.75) },
          { text: "С/у · 6,5 м²", pos: new THREE.Vector3(-2.65, 1.05, -0.15) },
        ],
        walkSpots: [
          { name: "Кухня-гостиная", pos: [-0.4, 1.98, -1.8], yaw: 0.95, pitch: -0.06 },
          { name: "Холл",           pos: [0.05, 1.98, 2.75], yaw: 0.0, pitch: -0.04 },
          { name: "Спальня 15,3",   pos: [1.65, 1.98, -1.3], yaw: -0.95, pitch: -0.08 },
          { name: "Детская 14,3",   pos: [1.65, 1.98, 1.6],  yaw: -0.78, pitch: -0.08 },
          { name: "Детская 11,1",   pos: [-1.45, 1.98, 1.8], yaw: 0.78, pitch: -0.08 },
          { name: "Санузел 6,5",    pos: [-1.75, 1.98, -0.1], yaw: 1.5, pitch: -0.08 },
        ],
        build() {
          const matBrick = brickMats.terracotta;
          const W0 = 0.48, WH = 2.95, WT = 0.34, FY = 0.50, IH = 2.75, IY = FY + IH * 0.5, IT = 0.16;

          addBox(modelGroup, 10.8, 0.07, 10.6, 0, 0.035, 0, matPaving, false, true);
          addBox(modelGroup, 9.2, 0.48, 9.0, 0, 0.24, 0, matPlinth);
          // Front entry porch steps + flowers!
          addBox(modelGroup, 3.2, 0.32, 1.05, 0, 0.16, 4.95, matConcrete);
          addBox(modelGroup, 3.2, 0.16, 0.48, 0, 0.08, 5.65, matConcrete);
          addFlowerPlanter(modelGroup, -1.25, 0.34, 4.95, 1.05, matFlowerCoral, false);
          addFlowerPlanter(modelGroup, 1.25, 0.34, 4.95, 1.05, matFlowerCream, true);
          addFlowerPlanter(modelGroup, -1.45, 0.07, 6.05, 1.0, matFlowerLav, true);
          addFlowerPlanter(modelGroup, 1.45, 0.07, 6.05, 1.0, matFlowerCoral, false);

          // Side-lawn BBQ zone & yard trees
          addBBQZone(modelGroup, 7.65, -1.2, -Math.PI * 0.5);
          addTujaTree(modelGroup, -6.6, 0, 3.5, 2.4);
          addTujaTree(modelGroup, 7.4, 0, -4.6, 2.3);
          addGardenShrub(modelGroup, 6.2, 0, 4.2, 0.55);

          addBox(modelGroup, 5.3, 0.04, 3.6, -1.6, FY, -2.55, matWoodFloor, false, true);
          addBox(modelGroup, 3.3, 0.04, 4.5, 2.7, FY, -2.0, matWoodFloor, false, true);
          addBox(modelGroup, 3.3, 0.04, 3.9, 2.7, FY, 2.35, matWoodFloor, false, true);
          addBox(modelGroup, 3.1, 0.04, 3.6, -2.7, FY, 2.45, matWoodFloor, false, true);
          addBox(modelGroup, 2.2, 0.04, 5.0, 0.05, FY, 1.8, matHallTile, false, true);
          addBox(modelGroup, 3.1, 0.04, 1.9, -2.7, FY, -0.1, matBathTile, false, true);

          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "x", 4.33, -4.6, 4.6, [
            { pos: -2.65, width: 1.55, sill: 0.78, height: 1.52 },
            { pos: 0.0, width: 1.05, sill: 0.04, height: 2.18, isDoor: true },
            { pos: 2.65, width: 1.55, sill: 0.78, height: 1.52 },
          ], -1);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "x", -4.33, -4.6, 4.6, [
            { pos: -2.4, width: 1.65, sill: 0.78, height: 1.52 },
            { pos: 2.7, width: 1.65, sill: 0.78, height: 1.52 },
          ], +1);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "z", -4.43, -4.5, 4.5, [
            { pos: -0.1, width: 0.85, sill: 1.15, height: 1.12 },
          ], +1);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "z", 4.43, -4.5, 4.5, [], -1);

          addBox(modelGroup, IT, IH, 3.9, 1.05, IY, -2.4, matInteriorWall);
          addBox(modelGroup, IT, IH, 3.0, 1.05, IY, 2.85, matInteriorWall);
          addBox(modelGroup, 3.3, IH, IT, 2.75, IY, 0.35, matInteriorWall);
          addBox(modelGroup, 3.4, IH, IT, -2.7, IY, -1.05, matInteriorWall);
          addBox(modelGroup, 3.4, IH, IT, -2.7, IY, 0.85, matInteriorWall);
          addBox(modelGroup, IT, IH, 2.5, -1.05, IY, 3.1, matInteriorWall);

          // Rich detailed furniture
          addDetailedKitchen(modelGroup, -3.95, FY + 0.02, -2.65, 2.8, false);
          addDiningSet(modelGroup, -2.45, FY + 0.02, -2.65, Math.PI * 0.5);
          addDetailedLSoFa(modelGroup, -0.35, FY + 0.02, -3.45);
          addDetailedBed(modelGroup, 2.75, FY + 0.02, -2.25, 1.72, 1.95, -Math.PI * 0.5, matFabricSage);
          addDetailedBed(modelGroup, 2.45, FY + 0.02, 2.45, 1.35, 1.95, Math.PI, matFabricTerra);
          addDetailedBed(modelGroup, -3.45, FY + 0.02, 2.35, 1.15, 1.95, Math.PI * 0.5, matFabricSage);
          addStudyDesk(modelGroup, -2.35, FY + 0.02, 3.72, Math.PI);
          addBox(modelGroup, 0.92, 0.12, 0.92, -3.75, FY + 0.08, -0.45, matPorcelain);
          addBox(modelGroup, 0.75, 0.78, 0.48, -1.95, FY + 0.41, 0.45, matWoodOak);
          addBox(modelGroup, 1.25, 0.025, 2.65, 0.05, FY + 0.03, 1.85, matFabricWarm, false, true);

          const ov = 0.58;
          buildHipRoof(-4.6 - ov, 4.6 + ov, -4.5 - ov, 4.5 + ov, W0 + WH, W0 + WH + 2.35, -0.9, 0.9, 0, matBrick);
        },
      },
    };

    // =========================================================================
    // STATE, CAMERA RIG (WITH CUSTOM TX/TY/TZ FOR UNDER-ROOF PORCH VIEW!)
    // =========================================================================
    const ORBIT_PRESETS = {
      exterior: { theta: 0.54, phi: 1.14, radius: 19.6, tx: 0, ty: 1.45, tz: 0, roofCut: 0, dusk: 0, autoRotate: true },
      cutaway:  { theta: 0.34, phi: 0.62, radius: 18.2, tx: 0, ty: 0.85, tz: 0, roofCut: 1, dusk: 0, autoRotate: false },
      porch:    { theta: 0.42, phi: 1.50, radius: 6.4,  tx: 3.65, ty: 1.75, tz: 2.35, roofCut: 0, dusk: 0, autoRotate: false },
      evening:  { theta: 0.46, phi: 1.16, radius: 18.2, tx: 0, ty: 1.55, tz: 0, roofCut: 0, dusk: 1, autoRotate: true },
    };

    let activePlanKey = "lazurnaya91";
    let activePreset = "exterior";
    let isWalkMode = false;
    let autoRotate = true;
    let lastInteractionTime = 0;
    let isDragging = false;
    let dragX = 0;
    let dragY = 0;
    let pinchDist = 0;
    let pointerNx = 0;
    let pointerNy = 0;
    let isRunning = false;
    let rafId = 0;
    let lastTs = 0;
    let labelNodes = [];

    const cur = { theta: 0.54, phi: 1.14, radius: 19.6, tx: 0, ty: 1.45, tz: 0, roofCut: 0, dusk: 0 };
    const tgt = { theta: 0.54, phi: 1.14, radius: 19.6, tx: 0, ty: 1.45, tz: 0, roofCut: 0, dusk: 0 };

    const walkCur = { x: -1.1, y: 1.98, z: -2.2, yaw: 1.05, pitch: -0.06 };
    const walkTgt = { x: -1.1, y: 1.98, z: -2.2, yaw: 1.05, pitch: -0.06 };
    const keysDown = Object.create(null);

    function loadPlan(key) {
      const plan = PLANS[key];
      if (!plan) return;
      activePlanKey = key;
      clearGroup(modelGroup);
      clearGroup(roofGroup);
      plan.build();

      if (badgeText) badgeText.textContent = plan.badge;

      labelNodes = [];
      if (labelsLayer) {
        labelsLayer.innerHTML = "";
        plan.labels.forEach((rm) => {
          const el = document.createElement("span");
          el.className = "house3d-tag";
          el.textContent = rm.text;
          labelsLayer.appendChild(el);
          labelNodes.push({ el, pos: rm.pos });
        });
      }

      if (walkNav) {
        walkNav.innerHTML = "";
        plan.walkSpots.forEach((sp, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "house3d-room-btn";
          btn.textContent = sp.name;
          btn.setAttribute("aria-pressed", String(idx === 0));
          btn.addEventListener("click", () => jumpWalkSpot(idx));
          walkNav.appendChild(btn);
        });
      }

      container.querySelectorAll("[data-3d-plan]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset["3dPlan"] === key));
      });

      if (isWalkMode) jumpWalkSpot(0);
      else if (activePreset === "porch") setPreset("porch");
    }

    function jumpWalkSpot(index) {
      const plan = PLANS[activePlanKey];
      if (!plan || !plan.walkSpots[index]) return;
      const sp = plan.walkSpots[index];
      walkTgt.x = sp.pos[0];
      walkTgt.y = sp.pos[1];
      walkTgt.z = sp.pos[2];
      walkTgt.yaw = sp.yaw;
      walkTgt.pitch = sp.pitch;
      if (walkNav) {
        Array.from(walkNav.children).forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
      }
    }

    function setPreset(name) {
      activePreset = name;
      container.querySelectorAll("[data-3d-preset]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset["3dPreset"] === name));
      });

      if (name === "walk") {
        isWalkMode = true;
        tgt.roofCut = 0;
        tgt.dusk = 0;
        autoRotate = false;
        camera.fov = 62;
        camera.updateProjectionMatrix();
        jumpWalkSpot(0);
        walkCur.x = walkTgt.x; walkCur.y = walkTgt.y; walkCur.z = walkTgt.z;
        walkCur.yaw = walkTgt.yaw; walkCur.pitch = walkTgt.pitch;
        if (walkNav) walkNav.hidden = false;
        if (hintEl) hintEl.textContent = "Прогулка внутри · тяните чтобы оглядеться, WASD / стрелки или комнаты ниже";
        return;
      }

      isWalkMode = false;
      camera.fov = name === "porch" ? 44 : 36;
      camera.updateProjectionMatrix();
      if (walkNav) walkNav.hidden = true;
      if (hintEl) hintEl.textContent = "Тяните мышкой или пальцем для вращения 360° · выберите ракурс или прогулку внутри";

      const baseP = ORBIT_PRESETS[name];
      if (!baseP) return;
      // Use plan-specific low eye-level porch camera so roof NEVER blocks the porch!
      const p = name === "porch" && PLANS[activePlanKey] && PLANS[activePlanKey].porchCam
        ? Object.assign({}, baseP, PLANS[activePlanKey].porchCam)
        : baseP;

      const twoPi = Math.PI * 2;
      const diff = ((p.theta - cur.theta + Math.PI) % twoPi + twoPi) % twoPi - Math.PI;
      tgt.theta = cur.theta + diff;
      tgt.phi = p.phi;
      tgt.radius = p.radius;
      tgt.tx = p.tx || 0;
      tgt.ty = p.ty;
      tgt.tz = p.tz || 0;
      tgt.roofCut = p.roofCut;
      tgt.dusk = p.dusk;
      autoRotate = p.autoRotate;
      lastInteractionTime = performance.now();
    }

    canvas.addEventListener("pointerdown", (e) => {
      isDragging = true;
      dragX = e.clientX;
      dragY = e.clientY;
      lastInteractionTime = performance.now();
      try { canvas.setPointerCapture(e.pointerId); } catch {}
    });

    canvas.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      if (r.width && r.height) {
        pointerNx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        pointerNy = ((e.clientY - r.top) / r.height - 0.5) * 2;
      }
      if (!isDragging) return;
      const dx = e.clientX - dragX;
      const dy = e.clientY - dragY;
      dragX = e.clientX;
      dragY = e.clientY;
      if (isWalkMode) {
        walkTgt.yaw -= dx * 0.0052;
        walkTgt.pitch = Math.max(-0.58, Math.min(0.45, walkTgt.pitch - dy * 0.0042));
      } else {
        tgt.theta -= dx * 0.0072;
        tgt.phi = Math.max(0.30, Math.min(1.52, tgt.phi - dy * 0.0058));
      }
      lastInteractionTime = performance.now();
    });

    function endDrag() { isDragging = false; }
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    window.addEventListener("keydown", (e) => {
      if (!isRunning || !isWalkMode) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
        keysDown[e.code] = true;
        if (e.code.startsWith("Arrow")) e.preventDefault();
      }
    });
    window.addEventListener("keyup", (e) => { delete keysDown[e.code]; });

    canvas.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        pinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    }, { passive: true });

    canvas.addEventListener("touchmove", (e) => {
      if (!isWalkMode && e.touches.length === 2 && pinchDist > 0) {
        const nd = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        tgt.radius = Math.max(5.0, Math.min(26.0, tgt.radius * (pinchDist / nd)));
        pinchDist = nd;
      }
    }, { passive: true });

    container.querySelectorAll("[data-3d-preset]").forEach((btn) => {
      btn.addEventListener("click", () => setPreset(btn.dataset["3dPreset"]));
    });
    container.querySelectorAll("[data-3d-plan]").forEach((btn) => {
      btn.addEventListener("click", () => loadPlan(btn.dataset["3dPlan"]));
    });
    const zoomInBtn = container.querySelector("[data-3d-zoom='in']");
    const zoomOutBtn = container.querySelector("[data-3d-zoom='out']");
    if (zoomInBtn) zoomInBtn.addEventListener("click", () => { tgt.radius = Math.max(5.0, tgt.radius - 2.4); });
    if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => { tgt.radius = Math.min(26.0, tgt.radius + 2.4); });

    function resize() {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      camera.aspect = rect.width / rect.height;
      camera.updateProjectionMatrix();
      renderer.setSize(rect.width, rect.height, false);
    }

    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(container);
    else window.addEventListener("resize", resize);

    const tempVec = new THREE.Vector3();
    const daySunColor = new THREE.Color("#FFF5E4");
    const duskSunColor = new THREE.Color("#5D769C");
    const dayHemiSky = new THREE.Color("#FFFDF7");
    const duskHemiSky = new THREE.Color("#293748");

    function frame(ts) {
      if (!isRunning) return;
      const dt = lastTs ? Math.min(ts - lastTs, 50) : 16.667;
      lastTs = ts;

      const k = 1 - Math.pow(1 - 0.095, dt / 16.667);
      cur.roofCut += (tgt.roofCut - cur.roofCut) * (1 - Math.pow(1 - 0.085, dt / 16.667));
      cur.dusk += (tgt.dusk - cur.dusk) * (1 - Math.pow(1 - 0.075, dt / 16.667));

      if (isWalkMode) {
        const speed = 0.0028 * dt;
        const fwdX = -Math.sin(walkTgt.yaw), fwdZ = -Math.cos(walkTgt.yaw);
        const rgtX = Math.cos(walkTgt.yaw), rgtZ = -Math.sin(walkTgt.yaw);
        if (keysDown.KeyW || keysDown.ArrowUp) { walkTgt.x += fwdX * speed; walkTgt.z += fwdZ * speed; }
        if (keysDown.KeyS || keysDown.ArrowDown) { walkTgt.x -= fwdX * speed; walkTgt.z -= fwdZ * speed; }
        if (keysDown.KeyD || keysDown.ArrowRight) { walkTgt.x += rgtX * speed; walkTgt.z += rgtZ * speed; }
        if (keysDown.KeyA || keysDown.ArrowLeft) { walkTgt.x -= rgtX * speed; walkTgt.z -= rgtZ * speed; }

        const b = PLANS[activePlanKey].bounds;
        walkTgt.x = Math.max(b.minX, Math.min(b.maxX, walkTgt.x));
        walkTgt.z = Math.max(b.minZ - 2.6, Math.min(b.maxZ, walkTgt.z));

        walkCur.x += (walkTgt.x - walkCur.x) * k;
        walkCur.y += (walkTgt.y - walkCur.y) * k;
        walkCur.z += (walkTgt.z - walkCur.z) * k;
        walkCur.yaw += (walkTgt.yaw - walkCur.yaw) * k;
        walkCur.pitch += (walkTgt.pitch - walkCur.pitch) * k;

        camera.position.set(walkCur.x, walkCur.y, walkCur.z);
        camera.lookAt(
          walkCur.x - Math.sin(walkCur.yaw) * Math.cos(walkCur.pitch),
          walkCur.y + Math.sin(walkCur.pitch),
          walkCur.z - Math.cos(walkCur.yaw) * Math.cos(walkCur.pitch)
        );
      } else {
        if (autoRotate && !isDragging && ts - lastInteractionTime > 4000) {
          tgt.theta += 0.00014 * dt;
        }
        cur.theta += (tgt.theta - cur.theta) * k;
        cur.phi += (tgt.phi - cur.phi) * k;
        cur.radius += (tgt.radius - cur.radius) * k;
        cur.tx += (tgt.tx - cur.tx) * k;
        cur.ty += (tgt.ty - cur.ty) * k;
        cur.tz += (tgt.tz - cur.tz) * k;

        const px = isDragging ? 0 : pointerNx * 0.035;
        const py = isDragging ? 0 : pointerNy * 0.018;
        const effTheta = cur.theta + px;
        const effPhi = Math.max(0.30, Math.min(1.52, cur.phi + py));

        const sinP = Math.sin(effPhi);
        camera.position.set(
          cur.tx + cur.radius * sinP * Math.sin(effTheta),
          Math.max(1.25, cur.ty + cur.radius * Math.cos(effPhi)),
          cur.tz + cur.radius * sinP * Math.cos(effTheta)
        );
        camera.lookAt(cur.tx, cur.ty, cur.tz);
      }

      roofGroup.position.y = cur.roofCut * 4.4;
      const roofAlpha = Math.max(0, 1 - cur.roofCut * 1.18);
      roofGroup.visible = roofAlpha > 0.02;
      matRoof.opacity = roofAlpha;
      matRoofTrim.opacity = roofAlpha;
      matSoffit.opacity = roofAlpha;
      matCeiling.opacity = roofAlpha;
      matSpotGlow.opacity = roofAlpha;

      const d = cur.dusk;
      if (isWalkMode) scene.background.lerp(walkBg, 0.08);
      else scene.background.copy(dayBg).lerp(duskBg, d);
      scene.fog.color.copy(scene.background);
      sunLight.color.copy(daySunColor).lerp(duskSunColor, d);
      sunLight.intensity = 1.35 - d * 0.96;
      hemiLight.color.copy(dayHemiSky).lerp(duskHemiSky, d);
      hemiLight.intensity = isWalkMode ? 1.05 : (0.78 - d * 0.44);
      matGlass.emissiveIntensity = d * 1.35;
      bbqGlowLight.intensity = 0.65 + d * 1.65;

      const roomLightTarget = isWalkMode ? 0.95 : d * 1.85;
      interiorLights.forEach((pl) => {
        pl.intensity += (roomLightTarget - pl.intensity) * 0.12;
      });

      renderer.render(scene, camera);

      if (labelsLayer) {
        const labelAlpha = isWalkMode ? 0 : Math.max(0, (cur.roofCut - 0.35) / 0.65);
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

    loadPlan("lazurnaya91");
    setPreset("exterior");
    resize();

    return { start, stop, setPreset, loadPlan, resize };
  }

  window.SKDinastiaHouse3D = { create: createHouse3D };
})();
