/**
 * СК «Династия» — Интерактивная 3D-студия планировок (3 реальных проекта + прогулка внутри от 1-го лица)
 * Проекты построены по реальным чертежам:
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
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    const dayBg = new THREE.Color("#EAE3D7");
    const duskBg = new THREE.Color("#11171E");
    const walkBg = new THREE.Color("#DCE3E8");
    scene.background = dayBg.clone();
    scene.fog = new THREE.FogExp2(dayBg.getHex(), 0.013);

    const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.12, 120);

    // Lighting rig
    const hemiLight = new THREE.HemisphereLight("#FFFBF2", "#8E8476", 0.82);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight("#FFF5E4", 1.32);
    sunLight.position.set(14, 18, 13);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1536;
    sunLight.shadow.mapSize.height = 1536;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 48;
    const sc = 13.5;
    sunLight.shadow.camera.left = -sc;
    sunLight.shadow.camera.right = sc;
    sunLight.shadow.camera.top = sc;
    sunLight.shadow.camera.bottom = -sc;
    sunLight.shadow.bias = -0.0006;
    scene.add(sunLight);

    const fillLight = new THREE.DirectionalLight("#D6E4F0", 0.36);
    fillLight.position.set(-12, 9, -10);
    scene.add(fillLight);

    // Warm interior lights (lit gently in Walkthrough & brightly in Evening!)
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

    // Cached brick textures for all 3 real projects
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

    const matPlinth = new THREE.MeshStandardMaterial({ color: "#C4BBB0", roughness: 0.92, metalness: 0.02 });
    const matConcrete = new THREE.MeshStandardMaterial({ color: "#D8D0C4", roughness: 0.9, metalness: 0.02 });
    const matGrass = new THREE.MeshStandardMaterial({ color: "#8B9C78", roughness: 0.96, metalness: 0.0 });
    const matInteriorWall = new THREE.MeshStandardMaterial({ color: "#F2ECE3", roughness: 0.88, metalness: 0.0 });
    const matCeiling = new THREE.MeshStandardMaterial({ color: "#FAF7F2", roughness: 0.92, transparent: true, opacity: 1.0, side: THREE.DoubleSide });
    const matFrameDark = new THREE.MeshStandardMaterial({ color: "#262A30", roughness: 0.42, metalness: 0.38 });
    const matFrameWhite = new THREE.MeshStandardMaterial({ color: "#F1EEE9", roughness: 0.38, metalness: 0.1 });

    const matGlass = new THREE.MeshStandardMaterial({
      color: "#5A768A",
      emissive: new THREE.Color("#FFAD52"),
      emissiveIntensity: 0.0,
      roughness: 0.1,
      metalness: 0.62,
      transparent: true,
      opacity: 0.44,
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

    const matWoodFloor = new THREE.MeshStandardMaterial({ map: makeWoodFloorTexture(), roughness: 0.76 });
    const matHallTile = new THREE.MeshStandardMaterial({ map: makeTileTexture("#E6DFD3", "#CFC5B6"), roughness: 0.58 });
    const matBathTile = new THREE.MeshStandardMaterial({ map: makeTileTexture("#8F9599", "#72787C"), roughness: 0.42 });
    const matWoodDark = new THREE.MeshStandardMaterial({ color: "#6E513A", roughness: 0.66 });
    const matWoodLight = new THREE.MeshStandardMaterial({ color: "#B9946A", roughness: 0.62 });
    const matFabric = new THREE.MeshStandardMaterial({ color: "#E7DFD2", roughness: 0.92 });
    const matFabricWarm = new THREE.MeshStandardMaterial({ color: "#C8A682", roughness: 0.9 });
    const matOlive = new THREE.MeshStandardMaterial({ color: "#5E7158", roughness: 0.9 });
    const matAccentOrange = new THREE.MeshStandardMaterial({ color: "#EA4E1B", roughness: 0.65 });
    const matPlant = new THREE.MeshStandardMaterial({ color: "#4D6947", roughness: 0.85 });
    const matPorcelain = new THREE.MeshStandardMaterial({ color: "#F7F5F0", roughness: 0.26 });
    const matKitchen = new THREE.MeshStandardMaterial({ color: "#DFD7CC", roughness: 0.42 });
    const matTv = new THREE.MeshStandardMaterial({ color: "#15181C", roughness: 0.2, metalness: 0.5 });
    const matMirror = new THREE.MeshStandardMaterial({ color: "#C8D5DC", roughness: 0.08, metalness: 0.88 });
    const matSpotGlow = new THREE.MeshStandardMaterial({
      color: "#FFF7E6",
      emissive: new THREE.Color("#FFD28A"),
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 1.0,
    });

    const houseRoot = new THREE.Group();
    scene.add(houseRoot);

    // Permanent architectural diorama lawn base
    const groundMesh = new THREE.Mesh(new THREE.CylinderGeometry(14.8, 15.2, 0.28, 56), matGrass);
    groundMesh.position.set(0, -0.14, 0.2);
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

    function addSegmentedWall(parent, matBrick, matFrame, W0, WH, WT, axis, fixedCoord, start, end, openings) {
      const sorted = openings.slice().sort((a, b) => a.pos - b.pos);
      let cursor = start;

      function placeSeg(s0, s1, y0, y1) {
        const len = s1 - s0;
        const h = y1 - y0;
        if (len < 0.04 || h < 0.04) return;
        const mid = (s0 + s1) * 0.5;
        const my = (y0 + y1) * 0.5;
        if (axis === "x") addBox(parent, len, h, WT, mid, my, fixedCoord, matBrick);
        else addBox(parent, WT, h, len, fixedCoord, my, mid, matBrick);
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

      // Soffit + bright interior ceiling plane + recessed ceiling LED spotlights!
      addBox(roofGroup, xR - xL, 0.14, zF - zB, (xL + xR) * 0.5, RY - 0.05, (zB + zF) * 0.5, matSoffit, true, true);
      addBox(roofGroup, (xR - xL) - 1.4, 0.04, (zF - zB) - 1.4, (xL + xR) * 0.5, RY - 0.15, (zB + zF) * 0.5, matCeiling, false, false);
      addBox(roofGroup, Math.max(0.4, rX1 - rX0 + 0.16), 0.10, 0.16, (rX0 + rX1) * 0.5, ridgeY + 0.02, rZ, matRoofTrim);
      // Snow guards
      addBox(roofGroup, (xR - xL) * 0.34, 0.06, 0.08, xL * 0.45, RY + 0.54, zF - 1.15, matRoofTrim);
      addBox(roofGroup, (xR - xL) * 0.30, 0.06, 0.08, xR * 0.45, RY + 0.54, zF - 1.15, matRoofTrim);
      // Brick chimney
      addBox(roofGroup, 0.58, 1.80, 0.52, rX1 + 0.55, ridgeY - 0.15, rZ - 1.65, matBrick);
      addBox(roofGroup, 0.72, 0.10, 0.66, rX1 + 0.55, ridgeY + 0.78, rZ - 1.65, matRoofTrim);

      // Recessed ceiling warm LED spots (visible when walking inside!)
      [[-2.5, -2.8], [2.4, -2.8], [-2.6, 2.8], [0.8, 2.8], [0.0, 0.0]].forEach(([sx, sz]) => {
        const spot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.03, 14), matSpotGlow);
        spot.position.set(sx, RY - 0.18, sz);
        roofGroup.add(spot);
      });
    }

    function addKitchenCabinetry(parent, x, y, z, len, orientX) {
      if (orientX) {
        addBox(parent, len, 0.86, 0.60, x, y + 0.43, z, matKitchen);
        addBox(parent, len + 0.02, 0.05, 0.64, x, y + 0.88, z, matWoodLight);
        addBox(parent, len, 0.68, 0.34, x, y + 1.88, z - 0.12, matKitchen);
      } else {
        addBox(parent, 0.60, 0.86, len, x, y + 0.43, z, matKitchen);
        addBox(parent, 0.64, 0.05, len + 0.02, x, y + 0.88, z, matWoodLight);
        addBox(parent, 0.34, 0.68, len, x - 0.12, y + 1.88, z, matKitchen);
      }
    }

    function addWallArt(parent, x, y, z, rotY) {
      const grp = new THREE.Group();
      grp.position.set(x, y, z);
      grp.rotation.y = rotY;
      addBox(grp, 0.95, 0.68, 0.04, 0, 0, 0, matFrameDark, false, false);
      addBox(grp, 0.85, 0.58, 0.05, 0, 0, 0.01, matFabricWarm, false, false);
      addBox(grp, 0.28, 0.28, 0.055, -0.14, 0.04, 0.015, matAccentOrange, false, false);
      parent.add(grp);
    }

    function clearGroup(grp) {
      while (grp.children.length > 0) {
        const child = grp.children[0];
        grp.remove(child);
        if (child.geometry) child.geometry.dispose();
      }
    }

    // =========================================================================
    // 3 REAL HOUSE PROJECTS FROM SK DINASTIA BLUEPRINTS
    // =========================================================================
    const PLANS = {
      lazurnaya91: {
        badge: "3D-МАКЕТ · УЛ. ЛАЗУРНАЯ, 64 · 10,8 × 10 М · 91,3 М²",
        bounds: { minX: -4.75, maxX: 4.75, minZ: -4.35, maxZ: 4.35 },
        labels: [
          { text: "Кухня-гостиная · 21,1 м²", pos: new THREE.Vector3(-2.55, 1.35, -3.05) },
          { text: "Мастер-спальня · 16,5 м²", pos: new THREE.Vector3(2.85, 1.35, -3.05) },
          { text: "Спальня · 13,5 м²", pos: new THREE.Vector3(-3.35, 1.35, 3.05) },
          { text: "Детская · 13,5 м²", pos: new THREE.Vector3(0.35, 1.35, 3.05) },
          { text: "Холл · 10,7 м²", pos: new THREE.Vector3(-0.25, 1.35, 0.05) },
          { text: "Санузел · 5,5 м²", pos: new THREE.Vector3(-3.85, 1.35, 0.05) },
          { text: "Прихожая · 6,2 м²", pos: new THREE.Vector3(3.65, 1.35, 0.05) },
          { text: "Крыльцо · 4,3 м²", pos: new THREE.Vector3(3.85, 1.20, 2.25) },
        ],
        walkSpots: [
          { name: "Кухня-гостиная", pos: [-1.1, 1.98, -2.2], yaw: 1.05, pitch: -0.06 },
          { name: "Холл",           pos: [1.3, 1.98, 0.05],  yaw: 1.55, pitch: -0.04 },
          { name: "Мастер-спальня", pos: [1.5, 1.98, -2.0],  yaw: -0.95, pitch: -0.08 },
          { name: "Спальня 13,5",   pos: [-2.2, 1.98, 2.1],  yaw: 0.72, pitch: -0.08 },
          { name: "Детская 13,5",   pos: [-0.7, 1.98, 2.1],  yaw: -0.68, pitch: -0.08 },
          { name: "Санузел",        pos: [-2.95, 1.98, 0.4], yaw: 0.92, pitch: -0.08 },
          { name: "Терраса",        pos: [-2.55, 1.98, -6.1], yaw: 3.14, pitch: -0.05 },
        ],
        build() {
          const matBrick = brickMats.bavarian;
          const W0 = 0.48, WH = 2.95, WT = 0.34, FY = 0.50, IH = 2.75, IY = FY + IH * 0.5, IT = 0.16;

          addBox(modelGroup, 12.4, 0.08, 11.6, 0, 0.04, 0, matConcrete, false, true);
          addBox(modelGroup, 2.8, 0.08, 4.2, 3.85, 0.04, 6.2, matConcrete, false, true);
          // Rear covered terrace
          addBox(modelGroup, 4.6, 0.46, 2.4, -2.55, 0.23, -6.18, matPlinth);
          addBox(modelGroup, 4.56, 0.04, 2.36, -2.55, 0.48, -6.18, matHallTile, false, true);
          // L-shaped plinth + 3 steps
          addBox(modelGroup, 10.80, 0.48, 6.16, 0, 0.24, -1.905, matPlinth);
          addBox(modelGroup, 7.69, 0.48, 3.81, -1.555, 0.24, 3.08, matPlinth);
          addBox(modelGroup, 3.11, 0.48, 2.06, 3.845, 0.24, 2.205, matPlinth);
          addBox(modelGroup, 2.75, 0.34, 0.38, 3.82, 0.17, 3.42, matConcrete);
          addBox(modelGroup, 2.75, 0.20, 0.38, 3.82, 0.10, 3.80, matConcrete);
          addBox(modelGroup, 2.75, 0.08, 0.38, 3.82, 0.04, 4.18, matConcrete);
          // Gate pillar accent
          addBox(modelGroup, 0.44, 1.55, 0.44, 6.2, 0.78, 6.4, matBrick);
          addBox(modelGroup, 0.50, 0.09, 0.50, 6.2, 1.60, 6.4, matFrameDark);

          // Floors
          addBox(modelGroup, 5.45, 0.04, 3.55, -2.35, FY, -2.96, matWoodFloor, false, true);
          addBox(modelGroup, 4.55, 0.04, 3.55, 2.82, FY, -2.96, matWoodFloor, false, true);
          addBox(modelGroup, 2.45, 0.04, 2.15, -3.85, FY, 0.03, matBathTile, false, true);
          addBox(modelGroup, 4.65, 0.04, 2.15, -0.25, FY, 0.03, matHallTile, false, true);
          addBox(modelGroup, 2.85, 0.04, 2.15, 3.65, FY, 0.03, matHallTile, false, true);
          addBox(modelGroup, 3.53, 0.04, 3.60, -3.32, FY, 3.00, matWoodFloor, false, true);
          addBox(modelGroup, 3.45, 0.04, 3.60, 0.35, FY, 3.00, matWoodFloor, false, true);
          addBox(modelGroup, 3.05, 0.04, 2.02, 3.84, FY, 2.20, matHallTile, false, true);

          // Exterior walls
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "x", 4.815, -5.40, 2.29, [
            { pos: -3.35, width: 1.75, sill: 0.78, height: 1.55 },
            { pos: 0.35, width: 1.75, sill: 0.78, height: 1.55 },
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "z", 2.12, 1.18, 4.985, [
            { pos: 3.95, width: 0.92, sill: 0.78, height: 1.55 },
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "x", 1.34, 2.12, 5.40, [
            { pos: 3.45, width: 1.05, sill: 0.04, height: 2.18, isDoor: true },
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "z", -5.23, -4.985, 4.985, [
            { pos: -3.10, width: 1.65, sill: 0.78, height: 1.55 },
            { pos: 0.05, width: 0.85, sill: 1.15, height: 1.15 },
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "z", 5.23, -4.985, 1.51, [
            { pos: -2.95, width: 1.70, sill: 0.78, height: 1.55 },
            { pos: 0.08, width: 1.05, sill: 0.90, height: 1.40 },
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "x", -4.815, -5.40, 5.40, [
            { pos: -2.55, width: 2.15, sill: 0.06, height: 2.24 },
          ]);
          // Porch column & rear terrace canopy
          addBox(modelGroup, 0.42, WH, 0.42, 5.18, W0 + WH * 0.5, 3.04, matBrick);
          addBox(modelGroup, 3.20, 0.36, 0.34, 3.76, W0 + WH - 0.18, 3.04, matBrick);
          addBox(modelGroup, 0.34, 0.36, 1.85, 5.22, W0 + WH - 0.18, 2.20, matBrick);
          addBox(modelGroup, 0.14, 2.75, 0.14, -4.72, W0 + 1.375, -7.24, matFrameDark);
          addBox(modelGroup, 0.14, 2.75, 0.14, -0.38, W0 + 1.375, -7.24, matFrameDark);
          addBox(modelGroup, 4.65, 0.12, 2.48, -2.55, W0 + 2.80, -6.16, matRoofTrim);

          // Interior partition walls (with generous open doorways for walkthrough!)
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

          // Rich Eye-Level Interior Furniture
          addBox(modelGroup, 2.8, 0.02, 2.1, -2.9, FY + 0.03, -3.1, matFabric, false, true);
          addBox(modelGroup, 2.1, 0.42, 0.82, -3.45, FY + 0.23, -4.15, matFabric);
          addBox(modelGroup, 0.82, 0.42, 1.95, -4.10, FY + 0.23, -3.55, matFabric);
          addBox(modelGroup, 2.1, 0.72, 0.18, -3.45, FY + 0.38, -4.47, matFabric);
          const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.34, 20), matWoodDark);
          tbl.position.set(-2.95, FY + 0.19, -3.05);
          tbl.castShadow = true;
          modelGroup.add(tbl);
          addBox(modelGroup, 0.45, 0.48, 1.75, 0.08, FY + 0.26, -3.05, matWoodDark);
          addBox(modelGroup, 0.06, 0.78, 1.35, 0.28, FY + 1.35, -3.05, matTv); // Wall TV
          addWallArt(modelGroup, -2.8, FY + 1.75, -1.24, 0); // Living room framed art
          addKitchenCabinetry(modelGroup, -4.70, FY, -1.95, 1.5, false);
          addBox(modelGroup, 1.25, 0.72, 0.76, -3.35, FY + 0.38, -1.78, matWoodLight);

          // Master bedroom
          addBox(modelGroup, 2.5, 0.02, 2.4, 2.8, FY + 0.03, -3.0, matFabric, false, true);
          addBox(modelGroup, 1.75, 0.42, 2.05, 2.75, FY + 0.23, -3.15, matFabric);
          addBox(modelGroup, 0.55, 0.16, 0.38, 2.38, FY + 0.50, -3.85, matOlive);
          addBox(modelGroup, 0.55, 0.16, 0.38, 3.12, FY + 0.50, -3.85, matOlive);
          addBox(modelGroup, 0.55, 2.0, 1.75, 4.68, FY + 1.02, -2.95, matWoodDark);
          addWallArt(modelGroup, 2.75, FY + 1.65, -4.58, 0);

          // Bedroom 5
          addBox(modelGroup, 2.0, 0.42, 1.55, -3.88, FY + 0.23, 2.88, matFabric);
          addBox(modelGroup, 0.42, 0.16, 0.55, -4.55, FY + 0.50, 2.55, matOlive);
          addBox(modelGroup, 0.42, 0.16, 0.55, -4.55, FY + 0.50, 3.20, matOlive);
          addBox(modelGroup, 0.48, 0.52, 0.45, -3.65, FY + 0.28, 1.65, matWoodDark);

          // Bedroom 4
          addBox(modelGroup, 1.15, 0.40, 1.95, 1.15, FY + 0.22, 3.35, matFabric);
          addBox(modelGroup, 0.55, 0.15, 0.35, 1.15, FY + 0.48, 4.02, matOlive);
          addBox(modelGroup, 1.25, 0.72, 0.58, -0.58, FY + 0.38, 4.22, matWoodLight);
          addBox(modelGroup, 0.52, 1.95, 1.15, 1.58, FY + 0.99, 1.85, matWoodDark);

          // Bathroom 6 (glass shower + vanity + mirror + toilet)
          addBox(modelGroup, 0.92, 0.12, 0.92, -3.10, FY + 0.08, -0.52, matPorcelain);
          addBox(modelGroup, 0.04, 1.95, 0.90, -3.55, FY + 1.02, -0.52, matGlass, false, false);
          addBox(modelGroup, 0.75, 0.78, 0.48, -4.45, FY + 0.41, -0.72, matPorcelain);
          addBox(modelGroup, 0.68, 0.75, 0.04, -4.45, FY + 1.48, -0.96, matMirror, false, false);
          addBox(modelGroup, 0.42, 0.42, 0.58, -4.65, FY + 0.23, 0.72, matPorcelain);

          // Hall & Boiler
          addBox(modelGroup, 2.35, 0.02, 1.15, -0.25, FY + 0.03, 0.05, matFabric, false, true);
          addBox(modelGroup, 0.52, 0.75, 0.34, 3.55, FY + 1.55, -0.86, matPorcelain);
          addBox(modelGroup, 0.55, 0.80, 1.05, 4.65, FY + 0.42, 0.08, matPorcelain);

          [[-0.25, -4.35], [4.55, -4.35], [-2.15, 4.28]].forEach(([px, pz]) => {
            const p = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), matPlant);
            p.position.set(px, FY + 0.44, pz);
            p.castShadow = true;
            modelGroup.add(p);
          });

          const ov = 0.62;
          buildHipRoof(-5.40 - ov, 5.40 + ov, -4.985 - ov, 4.985 + ov, W0 + WH, W0 + WH + 2.55, -1.75, 1.75, -0.35, matBrick);
        },
      },

      ryabinovaya87: {
        badge: "3D-МАКЕТ · УЛ. РЯБИНОВАЯ, 26 · 7,41 × 11,75 М · ~87 М²",
        bounds: { minX: -3.2, maxX: 3.2, minZ: -5.3, maxZ: 5.3 },
        labels: [
          { text: "Кухня-гостиная · 22,4 м²", pos: new THREE.Vector3(0.0, 1.35, -3.95) },
          { text: "Спальня 4 · 10,4 м²", pos: new THREE.Vector3(-1.85, 1.35, -0.55) },
          { text: "Спальня 3 · 13,9 м²", pos: new THREE.Vector3(-1.85, 1.35, 3.45) },
          { text: "Спальня 2 · 10,0 м²", pos: new THREE.Vector3(1.80, 1.35, 3.95) },
          { text: "Санузел · 5,3 м²", pos: new THREE.Vector3(2.15, 1.35, -0.95) },
          { text: "Прихожая-холл · 8,9 м²", pos: new THREE.Vector3(1.25, 1.35, 1.35) },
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
          // Exact 7.41m wide x 11.75m deep (X: -3.705..3.705, Z: -5.875..5.875)
          addBox(modelGroup, 9.2, 0.08, 13.4, 0, 0.04, 0, matConcrete, false, true);
          addBox(modelGroup, 7.41, 0.48, 11.75, 0, 0.24, 0, matPlinth);
          // Rear covered terrace
          addBox(modelGroup, 4.4, 0.46, 2.3, 1.1, 0.23, -7.02, matPlinth);
          addBox(modelGroup, 4.35, 0.04, 2.26, 1.1, 0.48, -7.02, matHallTile, false, true);
          addBox(modelGroup, 0.14, 2.75, 0.14, -1.0, W0 + 1.375, -8.08, matFrameDark);
          addBox(modelGroup, 0.14, 2.75, 0.14, 3.2, W0 + 1.375, -8.08, matFrameDark);
          addBox(modelGroup, 4.5, 0.12, 2.4, 1.1, W0 + 2.80, -7.0, matRoofTrim);

          // Floors matching ryab-plan.webp
          addBox(modelGroup, 6.8, 0.04, 3.35, 0, FY, -3.95, matWoodFloor, false, true); // 5: Kitchen-living
          addBox(modelGroup, 3.3, 0.04, 3.2, -1.8, FY, -0.55, matWoodFloor, false, true); // 4: Bedroom
          addBox(modelGroup, 3.3, 0.04, 4.25, -1.8, FY, 3.45, matWoodFloor, false, true); // 3: Bedroom
          addBox(modelGroup, 3.3, 0.04, 3.05, 1.8, FY, 4.05, matWoodFloor, false, true);  // 2: Bedroom
          addBox(modelGroup, 2.2, 0.04, 2.5, 2.3, FY, -0.95, matBathTile, false, true);   // 6: Bath
          addBox(modelGroup, 3.4, 0.04, 4.5, 1.2, FY, 0.95, matHallTile, false, true);    // 1: Hall

          // Exterior walls (white window frames matching real Ryabinovaya 26 photos!)
          addSegmentedWall(modelGroup, matBrick, matFrameWhite, W0, WH, WT, "x", 5.705, -3.705, 3.705, [
            { pos: -1.85, width: 1.55, sill: 0.78, height: 1.52 },
            { pos: 1.85, width: 1.55, sill: 0.78, height: 1.52 },
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameWhite, W0, WH, WT, "x", -5.705, -3.705, 3.705, [
            { pos: -1.75, width: 1.55, sill: 0.78, height: 1.52 },
            { pos: 1.45, width: 1.75, sill: 0.06, height: 2.22 }, // Panoramic exit to terrace
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameWhite, W0, WH, WT, "z", -3.535, -5.875, 5.875, [
            { pos: -0.55, width: 1.55, sill: 0.78, height: 1.52 },
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameWhite, W0, WH, WT, "z", 3.535, -5.875, 5.875, [
            { pos: 0.45, width: 1.0, sill: 0.04, height: 2.18, isDoor: true },
          ]);

          // Partitions matching ryab-plan.webp exact measurements
          addBox(modelGroup, 3.55, IH, IT, -1.75, IY, -2.25, matInteriorWall);
          addBox(modelGroup, 2.35, IH, IT, 2.35, IY, -2.25, matInteriorWall);
          addBox(modelGroup, 3.40, IH, IT, -1.80, IY, 1.12, matInteriorWall);
          addBox(modelGroup, 2.35, IH, IT, 2.35, IY, 0.35, matInteriorWall);
          addBox(modelGroup, 2.40, IH, IT, 2.35, IY, 2.42, matInteriorWall);
          addBox(modelGroup, IT, IH, 6.2, -0.08, IY, 2.45, matInteriorWall);
          addBox(modelGroup, IT, IH, 1.4, 1.15, IY, -1.45, matInteriorWall);

          // Rich interior furniture (3D accent wall + boiler + sofa + beds + marble bath)
          addKitchenCabinetry(modelGroup, -2.95, FY, -4.25, 2.6, false);
          addBox(modelGroup, 2.4, 0.42, 0.85, 0.6, FY + 0.23, -4.65, matFabric);
          addBox(modelGroup, 1.35, 0.72, 0.78, -1.25, FY + 0.38, -3.55, matWoodLight);
          addBox(modelGroup, 0.52, 0.75, 0.34, -2.9, FY + 1.65, -2.42, matPorcelain); // Gas boiler
          addWallArt(modelGroup, 1.5, FY + 1.7, -2.38, 0);
          addBox(modelGroup, 1.85, 0.42, 1.45, -2.25, FY + 0.23, -0.55, matFabric);
          addBox(modelGroup, 1.95, 0.42, 1.65, -2.25, FY + 0.23, 3.65, matFabric);
          addBox(modelGroup, 1.85, 0.42, 1.50, 2.15, FY + 0.23, 4.15, matFabric);
          addBox(modelGroup, 1.75, 0.55, 0.75, 2.45, FY + 0.29, -1.65, matPorcelain); // Bathtub (matches real photos!)
          addBox(modelGroup, 0.65, 0.75, 0.45, 2.85, FY + 0.40, -0.25, matPorcelain);

          const ov = 0.58;
          buildHipRoof(-3.705 - ov, 3.705 + ov, -5.875 - ov, 5.875 + ov, W0 + WH, W0 + WH + 2.35, 0, 0, 0, matBrick);
        },
      },

      izhs77: {
        badge: "3D-МАКЕТ · КРАСНОДАР ИЖС · 9,2 × 9,0 М · 77 М²",
        bounds: { minX: -4.1, maxX: 4.1, minZ: -4.0, maxZ: 4.0 },
        labels: [
          { text: "Кухня-гостиная · 18,8 м²", pos: new THREE.Vector3(-1.45, 1.35, -2.55) },
          { text: "Спальня · 15,3 м²", pos: new THREE.Vector3(2.75, 1.35, -2.15) },
          { text: "Детская · 14,3 м²", pos: new THREE.Vector3(2.75, 1.35, 2.35) },
          { text: "Детская · 11,1 м²", pos: new THREE.Vector3(-2.65, 1.35, 2.45) },
          { text: "Холл · 10,7 м²", pos: new THREE.Vector3(0.05, 1.35, 1.75) },
          { text: "Санузел · 6,5 м²", pos: new THREE.Vector3(-2.65, 1.35, -0.15) },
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
          // 9.2m x 9.0m (X: -4.6..4.6, Z: -4.5..4.5)
          addBox(modelGroup, 10.8, 0.08, 10.6, 0, 0.04, 0, matConcrete, false, true);
          addBox(modelGroup, 9.2, 0.48, 9.0, 0, 0.24, 0, matPlinth);
          // Front entry porch steps
          addBox(modelGroup, 3.0, 0.32, 0.95, 0, 0.16, 4.95, matConcrete);
          addBox(modelGroup, 3.0, 0.16, 0.45, 0, 0.08, 5.58, matConcrete);

          // Floors matching izhs77-plan.webp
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
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "x", -4.33, -4.6, 4.6, [
            { pos: -2.4, width: 1.65, sill: 0.78, height: 1.52 },
            { pos: 2.7, width: 1.65, sill: 0.78, height: 1.52 },
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "z", -4.43, -4.5, 4.5, [
            { pos: -0.1, width: 0.85, sill: 1.15, height: 1.12 },
          ]);
          addSegmentedWall(modelGroup, matBrick, matFrameDark, W0, WH, WT, "z", 4.43, -4.5, 4.5, []);

          // Interior partitions matching izhs77-plan.webp
          addBox(modelGroup, IT, IH, 3.9, 1.05, IY, -2.4, matInteriorWall);
          addBox(modelGroup, IT, IH, 3.0, 1.05, IY, 2.85, matInteriorWall);
          addBox(modelGroup, 3.3, IH, IT, 2.75, IY, 0.35, matInteriorWall);
          addBox(modelGroup, 3.4, IH, IT, -2.7, IY, -1.05, matInteriorWall);
          addBox(modelGroup, 3.4, IH, IT, -2.7, IY, 0.85, matInteriorWall);
          addBox(modelGroup, IT, IH, 2.5, -1.05, IY, 3.1, matInteriorWall);

          // Furniture matching izhs77-plan.webp
          addKitchenCabinetry(modelGroup, -3.95, FY, -2.7, 2.9, false);
          addBox(modelGroup, 0.95, 0.72, 1.55, -2.55, FY + 0.38, -2.65, matWoodLight); // Dining table
          addBox(modelGroup, 0.85, 0.42, 1.85, 0.42, FY + 0.23, -2.55, matFabric); // Living sofa
          addBox(modelGroup, 1.95, 0.42, 1.75, 2.85, FY + 0.23, -2.35, matFabric); // Master bed
          addBox(modelGroup, 1.45, 0.42, 1.95, 2.35, FY + 0.23, 2.45, matFabric);  // Kids room 14.3
          addBox(modelGroup, 1.15, 0.42, 1.95, -3.55, FY + 0.23, 2.45, matFabric); // Kids room 11.1
          addBox(modelGroup, 0.92, 0.12, 0.92, -3.75, FY + 0.08, -0.45, matPorcelain); // Shower
          addBox(modelGroup, 0.75, 0.78, 0.48, -1.95, FY + 0.41, 0.45, matPorcelain);  // Vanity
          addBox(modelGroup, 1.25, 0.02, 2.65, 0.05, FY + 0.03, 1.85, matFabric, false, true); // Hall rug

          const ov = 0.58;
          buildHipRoof(-4.6 - ov, 4.6 + ov, -4.5 - ov, 4.5 + ov, W0 + WH, W0 + WH + 2.35, -0.9, 0.9, 0, matBrick);
        },
      },
    };

    // =========================================================================
    // STATE, CAMERA RIG & FIRST-PERSON WALKTHROUGH ENGINE
    // =========================================================================
    const ORBIT_PRESETS = {
      exterior: { theta: 0.54, phi: 1.12, radius: 19.2, ty: 1.55, roofCut: 0, dusk: 0, autoRotate: true },
      cutaway:  { theta: 0.34, phi: 0.62, radius: 18.2, ty: 0.90, roofCut: 1, dusk: 0, autoRotate: false },
      porch:    { theta: 0.78, phi: 1.26, radius: 13.6, ty: 1.75, roofCut: 0, dusk: 0, autoRotate: false },
      evening:  { theta: 0.46, phi: 1.16, radius: 17.8, ty: 1.65, roofCut: 0, dusk: 1, autoRotate: true },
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

    const cur = { theta: 0.54, phi: 1.12, radius: 19.2, ty: 1.55, roofCut: 0, dusk: 0 };
    const tgt = { theta: 0.54, phi: 1.12, radius: 19.2, ty: 1.55, roofCut: 0, dusk: 0 };

    // First-person walk state (position + yaw/pitch smoothed smoothly!)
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

      // Rebuild floating 3D room callout tags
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

      // Rebuild walkthrough room teleport pills
      if (walkNav) {
        walkNav.innerHTML = "";
        plan.walkSpots.forEach((sp, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "house3d-room-btn";
          btn.textContent = sp.name;
          btn.setAttribute("aria-pressed", String(idx === 0));
          btn.addEventListener("click", () => {
            jumpWalkSpot(idx);
          });
          walkNav.appendChild(btn);
        });
      }

      // Sync plan switcher buttons
      container.querySelectorAll("[data-3d-plan]").forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset["3dPlan"] === key));
      });

      if (isWalkMode) {
        jumpWalkSpot(0);
      }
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
        Array.from(walkNav.children).forEach((b, i) => {
          b.setAttribute("aria-pressed", String(i === index));
        });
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
        walkCur.x = walkTgt.x;
        walkCur.y = walkTgt.y;
        walkCur.z = walkTgt.z;
        walkCur.yaw = walkTgt.yaw;
        walkCur.pitch = walkTgt.pitch;
        if (walkNav) walkNav.hidden = false;
        if (hintEl) hintEl.textContent = "Прогулка внутри · тяните чтобы оглядеться, WASD / стрелки или комнаты ниже";
        return;
      }

      isWalkMode = false;
      camera.fov = 36;
      camera.updateProjectionMatrix();
      if (walkNav) walkNav.hidden = true;
      if (hintEl) hintEl.textContent = "Тяните мышкой или пальцем для вращения 360° · выберите ракурс или прогулку внутри";

      const p = ORBIT_PRESETS[name];
      if (!p) return;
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
    }

    // Pointer / Touch Drag Orbit & First-Person Look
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
        tgt.phi = Math.max(0.30, Math.min(1.42, tgt.phi - dy * 0.0058));
      }
      lastInteractionTime = performance.now();
    });

    function endDrag() { isDragging = false; }
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // Keyboard WASD / Arrow navigation inside Walkthrough mode
    window.addEventListener("keydown", (e) => {
      if (!isRunning || !isWalkMode) return;
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
        keysDown[e.code] = true;
        if (e.code.startsWith("Arrow")) e.preventDefault();
      }
    });
    window.addEventListener("keyup", (e) => {
      delete keysDown[e.code];
    });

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
      if (!isWalkMode && e.touches.length === 2 && pinchDist > 0) {
        const nd = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        tgt.radius = Math.max(10.5, Math.min(26.0, tgt.radius * (pinchDist / nd)));
        pinchDist = nd;
      }
    }, { passive: true });

    // Toolbar buttons
    container.querySelectorAll("[data-3d-preset]").forEach((btn) => {
      btn.addEventListener("click", () => setPreset(btn.dataset["3dPreset"]));
    });
    container.querySelectorAll("[data-3d-plan]").forEach((btn) => {
      btn.addEventListener("click", () => loadPlan(btn.dataset["3dPlan"]));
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
    const daySunColor = new THREE.Color("#FFF5E4");
    const duskSunColor = new THREE.Color("#5D769C");
    const dayHemiSky = new THREE.Color("#FFFBF2");
    const duskHemiSky = new THREE.Color("#293748");

    function frame(ts) {
      if (!isRunning) return;
      const dt = lastTs ? Math.min(ts - lastTs, 50) : 16.667;
      lastTs = ts;

      const k = 1 - Math.pow(1 - 0.095, dt / 16.667);
      cur.roofCut += (tgt.roofCut - cur.roofCut) * (1 - Math.pow(1 - 0.085, dt / 16.667));
      cur.dusk += (tgt.dusk - cur.dusk) * (1 - Math.pow(1 - 0.075, dt / 16.667));

      if (isWalkMode) {
        // Keyboard walking smoothly inside house bounds
        const speed = 0.0028 * dt;
        const fwdX = -Math.sin(walkTgt.yaw);
        const fwdZ = -Math.cos(walkTgt.yaw);
        const rgtX = Math.cos(walkTgt.yaw);
        const rgtZ = -Math.sin(walkTgt.yaw);
        if (keysDown.KeyW || keysDown.ArrowUp) { walkTgt.x += fwdX * speed; walkTgt.z += fwdZ * speed; }
        if (keysDown.KeyS || keysDown.ArrowDown) { walkTgt.x -= fwdX * speed; walkTgt.z -= fwdZ * speed; }
        if (keysDown.KeyD || keysDown.ArrowRight) { walkTgt.x += rgtX * speed; walkTgt.z += rgtZ * speed; }
        if (keysDown.KeyA || keysDown.ArrowLeft) { walkTgt.x -= rgtX * speed; walkTgt.z -= rgtZ * speed; }

        const b = PLANS[activePlanKey].bounds;
        walkTgt.x = Math.max(b.minX, Math.min(b.maxX, walkTgt.x));
        walkTgt.z = Math.max(b.minZ - 2.2, Math.min(b.maxZ, walkTgt.z));

        walkCur.x += (walkTgt.x - walkCur.x) * k;
        walkCur.y += (walkTgt.y - walkCur.y) * k;
        walkCur.z += (walkTgt.z - walkCur.z) * k;
        walkCur.yaw += (walkTgt.yaw - walkCur.yaw) * k;
        walkCur.pitch += (walkTgt.pitch - walkCur.pitch) * k;

        camera.position.set(walkCur.x, walkCur.y, walkCur.z);
        const lookX = walkCur.x - Math.sin(walkCur.yaw) * Math.cos(walkCur.pitch);
        const lookY = walkCur.y + Math.sin(walkCur.pitch);
        const lookZ = walkCur.z - Math.cos(walkCur.yaw) * Math.cos(walkCur.pitch);
        camera.lookAt(lookX, lookY, lookZ);
      } else {
        if (autoRotate && !isDragging && ts - lastInteractionTime > 4000) {
          tgt.theta += 0.00014 * dt;
        }
        cur.theta += (tgt.theta - cur.theta) * k;
        cur.phi += (tgt.phi - cur.phi) * k;
        cur.radius += (tgt.radius - cur.radius) * k;
        cur.ty += (tgt.ty - cur.ty) * k;

        // Chipsa-style micro-parallax response to cursor position
        const px = isDragging ? 0 : pointerNx * 0.045;
        const py = isDragging ? 0 : pointerNy * 0.025;
        const effTheta = cur.theta + px;
        const effPhi = Math.max(0.30, Math.min(1.42, cur.phi + py));

        const sinP = Math.sin(effPhi);
        camera.position.set(
          cur.radius * sinP * Math.sin(effTheta),
          cur.ty + cur.radius * Math.cos(effPhi),
          cur.radius * sinP * Math.cos(effTheta)
        );
        camera.lookAt(0, cur.ty, 0);
      }

      // Smooth roof levitation & dissolve
      roofGroup.position.y = cur.roofCut * 4.4;
      const roofAlpha = Math.max(0, 1 - cur.roofCut * 1.18);
      roofGroup.visible = roofAlpha > 0.02;
      matRoof.opacity = roofAlpha;
      matRoofTrim.opacity = roofAlpha;
      matSoffit.opacity = roofAlpha;
      matCeiling.opacity = roofAlpha;
      matSpotGlow.opacity = roofAlpha;

      // Dynamic Day / Evening / Interior lighting
      const d = cur.dusk;
      if (isWalkMode) {
        scene.background.lerp(walkBg, 0.08);
      } else {
        scene.background.copy(dayBg).lerp(duskBg, d);
      }
      scene.fog.color.copy(scene.background);
      sunLight.color.copy(daySunColor).lerp(duskSunColor, d);
      sunLight.intensity = 1.32 - d * 0.96;
      hemiLight.color.copy(dayHemiSky).lerp(duskHemiSky, d);
      hemiLight.intensity = isWalkMode ? 1.05 : (0.82 - d * 0.44);
      matGlass.emissiveIntensity = d * 1.35;

      const roomLightTarget = isWalkMode ? 0.95 : d * 1.85;
      interiorLights.forEach((pl) => {
        pl.intensity += (roomLightTarget - pl.intensity) * 0.12;
      });

      renderer.render(scene, camera);

      // Floating 3D room callout labels (visible in Cutaway Plan mode)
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
