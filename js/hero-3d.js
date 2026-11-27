/**
 * TMKG Foods UK - Hyper-Realistic 3D Indian Tiffin & Real Food Experience
 * High-definition procedural food textures, authentic stainless steel mirror shader,
 * 3D paneer cubes, ghee phulkas, dal tadka, jeera basmati rice, and rising steam particles.
 */

(function () {
  const container = document.getElementById('threejs-container-ANIMATION_8') ||
                    document.getElementById('threejs-container') ||
                    document.querySelector('[id*="threejs-container"]');
  if (!container) return;

  // Clear any existing children
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }

  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || 520;

  // 1. Scene
  const scene = new THREE.Scene();

  // 2. Camera: Elevated 38-degree angle so user looks directly INSIDE the tiers!
  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  camera.position.set(0, 4.2, 6.8);
  camera.lookAt(0, 0.35, 0);

  // 3. Renderer with high dynamic range tone mapping & antialiasing
  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  container.appendChild(renderer.domElement);

  // 4. Lighting: Luxury warm culinary studio illumination
  const ambientLight = new THREE.AmbientLight(0xfff8ee, 1.6);
  scene.add(ambientLight);

  // Key Light (Bright overhead studio lamp)
  const keyLight = new THREE.DirectionalLight(0xffffff, 2.6);
  keyLight.position.set(4, 9, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  // Warm food highlight (Simulating appetizing warm kitchen glow)
  const warmFoodLight = new THREE.DirectionalLight(0xffedd5, 1.8);
  warmFoodLight.position.set(-4, 6, 3);
  scene.add(warmFoodLight);

  // Cool rim light for sparkling chrome edge highlights
  const rimLight = new THREE.DirectionalLight(0xdbeafe, 2.2);
  rimLight.position.set(0, 5, -6);
  scene.add(rimLight);

  // Bottom bounce light
  const bounceLight = new THREE.PointLight(0xf59e0b, 0.8, 8);
  bounceLight.position.set(0, -1.5, 2);
  scene.add(bounceLight);

  // 5. Studio Environment Map for Mirror-Polished Stainless Steel
  function createStudioEnvMap() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0.0, '#ffffff'); // bright ceiling softbox
    grad.addColorStop(0.2, '#f8fafc');
    grad.addColorStop(0.42, '#e2e8f0');
    grad.addColorStop(0.5, '#cbd5e1'); // horizon band
    grad.addColorStop(0.65, '#94a3b8');
    grad.addColorStop(0.85, '#64748b');
    grad.addColorStop(1.0, '#1e293b'); // ground reflection
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    // Studio softbox light reflection strips
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.fillRect(140, 50, 280, 140);
    ctx.fillRect(600, 70, 240, 120);

    // Warm golden culinary reflection
    ctx.fillStyle = 'rgba(234, 88, 12, 0.2)';
    ctx.beginPath();
    ctx.arc(512, 380, 150, 0, Math.PI * 2);
    ctx.fill();

    const tex = new THREE.CanvasTexture(canvas);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    return tex;
  }

  const envMap = createStudioEnvMap();

  // 6. Polished Stainless Steel & Brass Materials
  const steelMaterial = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.95,
    roughness: 0.12,
    envMap: envMap,
    envMapIntensity: 1.4
  });

  const brushedSteelMaterial = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.88,
    roughness: 0.28,
    envMap: envMap,
    envMapIntensity: 1.0
  });

  const goldBrassMaterial = new THREE.MeshStandardMaterial({
    color: 0xdfab35,
    metalness: 0.92,
    roughness: 0.18,
    envMap: envMap,
    envMapIntensity: 1.5
  });

  // 7. HIGH-RESOLUTION MOUTH-WATERING REAL FOOD TEXTURES
  
  // A. Top Tier: Hand-rolled Ghee Phulkas + Fresh Crisp Kachumber Salad & Pickle
  function createPhulkasSaladTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // Base background plate
    ctx.fillStyle = '#fafaf9';
    ctx.beginPath();
    ctx.arc(512, 512, 500, 0, Math.PI * 2);
    ctx.fill();

    // Banana leaf or warm paper lining accent
    ctx.fillStyle = '#2d6a2f';
    ctx.beginPath();
    ctx.arc(512, 512, 480, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a803c';
    ctx.beginPath();
    ctx.arc(512, 512, 460, 0, Math.PI * 2);
    ctx.fill();

    // Roti 1 (Bottom stacked phulka)
    drawPhulka(ctx, 470, 530, 310, 0.1);
    // Roti 2 (Middle stacked phulka)
    drawPhulka(ctx, 520, 480, 300, -0.15);
    // Roti 3 (Top folded phulka with golden ghee shine)
    drawPhulka(ctx, 490, 500, 280, 0.05);

    // Crisp Fresh Kachumber Salad Section (Top-right arc)
    drawSaladAndPickle(ctx);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }

  function drawPhulka(ctx, cx, cy, radius, rot) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    // Warm whole-wheat dough gradient
    const grad = ctx.createRadialGradient(0, 0, 20, 0, 0, radius);
    grad.addColorStop(0.0, '#edd1ab');
    grad.addColorStop(0.5, '#e0b583');
    grad.addColorStop(0.85, '#cc9c66');
    grad.addColorStop(1.0, '#b8824f');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    // Soft puff contour shadow
    ctx.strokeStyle = 'rgba(120, 60, 10, 0.25)';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(20, -10, radius * 0.65, 0.3, 2.8);
    ctx.stroke();

    // Caramelized tawa blister spots (authentic tandoor/gas flame marks)
    const spots = [
      [-60, -80, 28], [40, -90, 22], [90, -30, 32], [-110, 20, 26],
      [30, 40, 38], [-40, 80, 30], [80, 90, 24], [0, 0, 34],
      [-80, -30, 18], [110, 40, 20], [-20, -120, 16], [50, 120, 18]
    ];

    spots.forEach(([x, y, r]) => {
      const bGrad = ctx.createRadialGradient(x, y, 2, x, y, r);
      bGrad.addColorStop(0.0, 'rgba(70, 28, 5, 0.85)');
      bGrad.addColorStop(0.6, 'rgba(130, 55, 12, 0.6)');
      bGrad.addColorStop(1.0, 'rgba(180, 90, 25, 0.0)');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Desi Ghee glistening specular sheen
    const gheeGrad = ctx.createRadialGradient(20, -30, 10, 20, -30, 120);
    gheeGrad.addColorStop(0.0, 'rgba(255, 255, 230, 0.45)');
    gheeGrad.addColorStop(0.5, 'rgba(255, 245, 180, 0.2)');
    gheeGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = gheeGrad;
    ctx.beginPath();
    ctx.arc(20, -30, 120, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawSaladAndPickle(ctx) {
    // Cucumber slices (translucent green with visible seed ring)
    const cucumbers = [[280, 220], [330, 170], [390, 210]];
    cucumbers.forEach(([x, y]) => {
      // Dark green skin
      ctx.fillStyle = '#1e5e24';
      ctx.beginPath();
      ctx.arc(x, y, 46, 0, Math.PI * 2);
      ctx.fill();

      // Pale crisp flesh
      ctx.fillStyle = '#d4edda';
      ctx.beginPath();
      ctx.arc(x, y, 40, 0, Math.PI * 2);
      ctx.fill();

      // Translucent watery core
      ctx.fillStyle = '#c3e6cb';
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();

      // Seeds
      ctx.fillStyle = '#8fbf98';
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
        ctx.fillRect(x + Math.cos(a) * 12 - 2, y + Math.sin(a) * 12 - 4, 4, 8);
      }
    });

    // Fresh ripe tomato wedges (vibrant red with golden seeds)
    const tomatoes = [[210, 310], [240, 360]];
    tomatoes.forEach(([x, y]) => {
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(x, y, 44, 0.2, 3.4);
      ctx.fill();

      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(x, y, 32, 0.3, 3.3);
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.fillRect(x - 6, y - 6, 6, 12);
      ctx.fillRect(x + 10, y - 4, 6, 10);
    });

    // Artisan Spicy Mango Pickle (Achar) in small side mound
    ctx.fillStyle = '#7c2d12';
    ctx.beginPath();
    ctx.arc(190, 200, 48, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.arc(185, 195, 38, 0, Math.PI * 2);
    ctx.fill();
    // Mustard/methi seeds in oil
    ctx.fillStyle = '#fef08a';
    for (let i = 0; i < 12; i++) {
      ctx.fillRect(170 + Math.random() * 35, 180 + Math.random() * 35, 3, 5);
    }
  }

  // B. Middle Tier: Shahi Paneer Butter Masala (Left) + Crispy Spiced Aloo Bhindi (Right)
  function createPaneerCurryTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // 1. LEFT HALF: Rich Shahi Paneer Butter Masala
    ctx.save();
    ctx.beginPath();
    ctx.arc(512, 512, 490, Math.PI * 0.5, Math.PI * 1.5);
    ctx.closePath();
    ctx.clip();

    // Deep tomato-cashew makhani gravy gradient
    const makhaniGrad = ctx.createRadialGradient(320, 512, 50, 320, 512, 450);
    makhaniGrad.addColorStop(0.0, '#ea580c');
    makhaniGrad.addColorStop(0.4, '#c2410c');
    makhaniGrad.addColorStop(0.8, '#9a3412');
    makhaniGrad.addColorStop(1.0, '#782208');
    ctx.fillStyle = makhaniGrad;
    ctx.fillRect(0, 0, 512, 1024);

    // Glistening butter-oil roghan ring along perimeter
    ctx.strokeStyle = 'rgba(249, 115, 22, 0.7)';
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.arc(512, 512, 460, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();

    // Cream swirl (thick fresh malai)
    ctx.strokeStyle = 'rgba(255, 255, 240, 0.88)';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(330, 480, 110, 0.4, 3.6);
    ctx.stroke();

    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(330, 480, 65, 1.2, 4.8);
    ctx.stroke();

    // Fresh coriander leaves scattered
    ctx.fillStyle = '#15803d';
    for (let i = 0; i < 45; i++) {
      const x = 160 + Math.random() * 300;
      const y = 200 + Math.random() * 600;
      ctx.fillRect(x, y, 7, 12);
    }
    ctx.restore();

    // 2. RIGHT HALF: Crispy Spiced Aloo Bhindi Masala
    ctx.save();
    ctx.beginPath();
    ctx.arc(512, 512, 490, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.clip();

    // Roasted masala dry base
    const bhindiGrad = ctx.createRadialGradient(700, 512, 50, 700, 512, 450);
    bhindiGrad.addColorStop(0.0, '#b45309');
    bhindiGrad.addColorStop(0.5, '#92400e');
    bhindiGrad.addColorStop(1.0, '#713f12');
    ctx.fillStyle = bhindiGrad;
    ctx.fillRect(512, 0, 512, 1024);

    // Slit green okra pods (Bhindi)
    for (let i = 0; i < 28; i++) {
      const bx = 560 + Math.random() * 360;
      const by = 160 + Math.random() * 700;
      const angle = (Math.random() - 0.5) * 1.5;

      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(angle);

      // Pod
      ctx.fillStyle = '#3f6212';
      ctx.fillRect(-22, -9, 44, 18);
      ctx.fillStyle = '#65a30d';
      ctx.fillRect(-18, -6, 36, 12);

      // White okra seeds
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(-8, 0, 3, 0, Math.PI * 2);
      ctx.arc(4, 0, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    // Roasted golden potato cubes (Aloo)
    for (let i = 0; i < 18; i++) {
      const ax = 560 + Math.random() * 360;
      const ay = 160 + Math.random() * 700;
      ctx.fillStyle = '#eab308';
      ctx.fillRect(ax - 16, ay - 14, 32, 28);
      ctx.fillStyle = '#ca8a04';
      ctx.fillRect(ax - 12, ay - 10, 24, 20);
      // Toasted edge
      ctx.fillStyle = '#78350f';
      ctx.fillRect(ax - 16, ay - 14, 6, 28);
    }

    // Cumin seeds and red chili flakes
    ctx.fillStyle = '#451a03';
    for (let i = 0; i < 60; i++) {
      ctx.fillRect(530 + Math.random() * 400, 100 + Math.random() * 800, 3, 8);
    }
    ctx.restore();

    // 3. Central Stainless Steel Divider Bar
    const divGrad = ctx.createLinearGradient(498, 0, 526, 0);
    divGrad.addColorStop(0.0, '#94a3b8');
    divGrad.addColorStop(0.4, '#f8fafc');
    divGrad.addColorStop(0.7, '#cbd5e1');
    divGrad.addColorStop(1.0, '#64748b');
    ctx.fillStyle = divGrad;
    ctx.fillRect(498, 20, 28, 984);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }

  // C. Bottom Tier: Golden Dal Tadka (Left) + Aged Basmati Jeera Rice (Right)
  function createDalRiceTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');

    // 1. LEFT HALF: Golden Yellow Dal Tadka
    ctx.save();
    ctx.beginPath();
    ctx.arc(512, 512, 490, Math.PI * 0.5, Math.PI * 1.5);
    ctx.closePath();
    ctx.clip();

    // Golden slow-simmered toor dal
    const dalGrad = ctx.createRadialGradient(320, 512, 60, 320, 512, 450);
    dalGrad.addColorStop(0.0, '#facc15');
    dalGrad.addColorStop(0.5, '#eab308');
    dalGrad.addColorStop(0.85, '#ca8a04');
    dalGrad.addColorStop(1.0, '#a16207');
    ctx.fillStyle = dalGrad;
    ctx.fillRect(0, 0, 512, 1024);

    // Sizzling garlic & cumin tadka pool (ghee glaze)
    ctx.fillStyle = 'rgba(180, 83, 9, 0.5)';
    ctx.beginPath();
    ctx.ellipse(310, 480, 160, 110, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Dried Kashmiri Red Chili floating in tadka
    ctx.save();
    ctx.translate(300, 470);
    ctx.rotate(0.35);
    ctx.fillStyle = '#7f1d1d';
    ctx.beginPath();
    ctx.ellipse(0, 0, 75, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#991b1b';
    ctx.beginPath();
    ctx.ellipse(5, -2, 65, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Toasted brown garlic slivers & mustard seeds
    ctx.fillStyle = '#78350f';
    for (let i = 0; i < 40; i++) {
      const gx = 180 + Math.random() * 260;
      const gy = 320 + Math.random() * 360;
      ctx.fillRect(gx, gy, 6, 12);
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.arc(gx + 12, gy, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
    }

    // Fresh coriander
    ctx.fillStyle = '#16a34a';
    for (let i = 0; i < 30; i++) {
      ctx.fillRect(160 + Math.random() * 300, 200 + Math.random() * 600, 6, 10);
    }
    ctx.restore();

    // 2. RIGHT HALF: Fluffy Aged Basmati Jeera Rice
    ctx.save();
    ctx.beginPath();
    ctx.arc(512, 512, 490, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.closePath();
    ctx.clip();

    // Pearly white basmati background
    ctx.fillStyle = '#fafaf9';
    ctx.fillRect(512, 0, 512, 1024);

    // Hundreds of individual slender long-grain rice grains
    for (let i = 0; i < 750; i++) {
      const rx = 520 + Math.random() * 450;
      const ry = 60 + Math.random() * 900;
      const angle = Math.random() * Math.PI;

      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(angle);

      // Grain shadow
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(-12, -3, 24, 7);

      // Grain body
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(-11, -2, 22, 5);

      // Grain translucent tip
      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(8, -1, 4, 3);

      ctx.restore();
    }

    // Roasted brown cumin (Jeera) seeds sprinkled across rice
    for (let i = 0; i < 110; i++) {
      const jx = 530 + Math.random() * 430;
      const jy = 80 + Math.random() * 860;
      const jangle = Math.random() * Math.PI;

      ctx.save();
      ctx.translate(jx, jy);
      ctx.rotate(jangle);
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-7, -2, 14, 4);
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-5, -1, 10, 2);
      ctx.restore();
    }

    // Subtle desi ghee shine
    const riceGhee = ctx.createRadialGradient(720, 500, 30, 720, 500, 300);
    riceGhee.addColorStop(0.0, 'rgba(254, 240, 138, 0.22)');
    riceGhee.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = riceGhee;
    ctx.fillRect(512, 0, 512, 1024);

    ctx.restore();

    // 3. Central Divider Bar
    const divGrad2 = ctx.createLinearGradient(498, 0, 526, 0);
    divGrad2.addColorStop(0.0, '#94a3b8');
    divGrad2.addColorStop(0.4, '#f8fafc');
    divGrad2.addColorStop(0.7, '#cbd5e1');
    divGrad2.addColorStop(1.0, '#64748b');
    ctx.fillStyle = divGrad2;
    ctx.fillRect(498, 20, 28, 984);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }

  // Food Materials with realistic roughness and pure diffuse (metalness 0.0 so NO skybox glare!)
  const foodPhulkasMat = new THREE.MeshStandardMaterial({
    map: createPhulkasSaladTexture(),
    roughness: 0.92,
    metalness: 0.0
  });

  const foodCurryMat = new THREE.MeshStandardMaterial({
    map: createPaneerCurryTexture(),
    roughness: 0.52, // Glossy hot curry gravy without metallic reflection!
    metalness: 0.0
  });

  const foodDalRiceMat = new THREE.MeshStandardMaterial({
    map: createDalRiceTexture(),
    roughness: 0.78,
    metalness: 0.0
  });

  // Load Real High-Definition Food Photography into 3D Dabba Tiers
  const textureLoader = new THREE.TextureLoader();
  textureLoader.load('images/phulkas-tier.jpg', function (tex) {
    tex.encoding = THREE.sRGBEncoding;
    foodPhulkasMat.map = tex;
    foodPhulkasMat.needsUpdate = true;
  });
  textureLoader.load('images/curry-tier.jpg', function (tex) {
    tex.encoding = THREE.sRGBEncoding;
    foodCurryMat.map = tex;
    foodCurryMat.needsUpdate = true;
  });
  textureLoader.load('images/dalrice-tier.jpg', function (tex) {
    tex.encoding = THREE.sRGBEncoding;
    foodDalRiceMat.map = tex;
    foodDalRiceMat.needsUpdate = true;
  });

  // 8. MASTER ASSEMBLY
  const tiffinRoot = new THREE.Group();
  tiffinRoot.position.set(0, -0.2, 0);
  scene.add(tiffinRoot);

  const tierRadius = 1.35;
  const tierHeight = 0.82;

  function buildStainlessTier(tierId, yPos, foodMaterial) {
    const group = new THREE.Group();
    group.position.y = yPos;
    group.userData = { id: tierId, defaultY: yPos };

    // Outer cylindrical container wall
    const wallGeo = new THREE.CylinderGeometry(tierRadius, tierRadius * 0.98, tierHeight, 64, 1, true);
    const wall = new THREE.Mesh(wallGeo, steelMaterial);
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);

    // Bottom plate
    const bottomGeo = new THREE.CylinderGeometry(tierRadius * 0.98, tierRadius * 0.98, 0.04, 64);
    const bottom = new THREE.Mesh(bottomGeo, brushedSteelMaterial);
    bottom.position.y = -tierHeight / 2;
    bottom.receiveShadow = true;
    group.add(bottom);

    // Rolled mirror-finish rim ring at top
    const rimGeo = new THREE.TorusGeometry(tierRadius, 0.04, 16, 64);
    rimGeo.rotateX(Math.PI / 2);
    const rim = new THREE.Mesh(rimGeo, steelMaterial);
    rim.position.y = tierHeight / 2;
    group.add(rim);

    // Interlock stacking foot ring at bottom
    const footGeo = new THREE.TorusGeometry(tierRadius * 0.96, 0.03, 12, 64);
    footGeo.rotateX(Math.PI / 2);
    const foot = new THREE.Mesh(footGeo, steelMaterial);
    foot.position.y = -tierHeight / 2;
    group.add(foot);

    // Brass latch brackets on sides
    [-tierRadius, tierRadius].forEach((x, idx) => {
      const bracketGeo = new THREE.BoxGeometry(0.06, 0.22, 0.14);
      const bracket = new THREE.Mesh(bracketGeo, goldBrassMaterial);
      bracket.position.set(x + (idx === 0 ? -0.02 : 0.02), tierHeight * 0.1, 0);
      group.add(bracket);

      const rivetGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.08, 12);
      const rivet = new THREE.Mesh(rivetGeo, steelMaterial);
      rivet.rotateZ(Math.PI / 2);
      rivet.position.set(x + (idx === 0 ? -0.05 : 0.05), tierHeight * 0.1, 0);
      group.add(rivet);
    });

    // FOOD DISC SURFACE INSIDE THE TIER
    // Using CircleGeometry rotated -PI/2 so top face shows clean photo texture with zero stretched side walls!
    const foodGeo = new THREE.CircleGeometry(tierRadius - 0.04, 64);
    foodGeo.rotateX(-Math.PI / 2);
    const foodMesh = new THREE.Mesh(foodGeo, foodMaterial);
    foodMesh.position.y = tierHeight / 2 - 0.02; // Sits right at brim of container!
    foodMesh.receiveShadow = true;
    group.add(foodMesh);

    return group;
  }

  // TIER 1 (Bottom): Golden Dal Tadka & Aged Basmati Jeera Rice
  const tier1 = buildStainlessTier(1, -0.95, foodDalRiceMat);
  tiffinRoot.add(tier1);

  // TIER 2 (Middle): Shahi Paneer Makhani & Spiced Aloo Bhindi
  const tier2 = buildStainlessTier(2, 0.02, foodCurryMat);

  tiffinRoot.add(tier2);


  // TIER 3 (Top): Hand-rolled Ghee Phulkas & Crisp Salad
  const tier3 = buildStainlessTier(3, 0.99, foodPhulkasMat);
  tiffinRoot.add(tier3);

  // 9. TOP DOMED LID & ARCH CARRYING HANDLE
  const lidGroup = new THREE.Group();
  lidGroup.position.y = 1.54;
  lidGroup.userData = { defaultY: 1.54 };

  const lidDomeGeo = new THREE.CylinderGeometry(tierRadius * 0.88, tierRadius, 0.26, 64);
  const lidDome = new THREE.Mesh(lidDomeGeo, steelMaterial);
  lidDome.castShadow = true;
  lidGroup.add(lidDome);

  const lidLipGeo = new THREE.TorusGeometry(tierRadius, 0.04, 16, 64);
  lidLipGeo.rotateX(Math.PI / 2);
  const lidLip = new THREE.Mesh(lidLipGeo, steelMaterial);
  lidLip.position.y = -0.13;
  lidGroup.add(lidLip);

  // Brass handle arch
  const handleCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(-0.95, 0.25, 0),
    new THREE.Vector3(-0.85, 1.15, 0),
    new THREE.Vector3(0.85, 1.15, 0),
    new THREE.Vector3(0.95, 0.25, 0)
  );
  const handleTube = new THREE.TubeGeometry(handleCurve, 32, 0.055, 12, false);
  const handleMesh = new THREE.Mesh(handleTube, goldBrassMaterial);
  handleMesh.castShadow = true;
  lidGroup.add(handleMesh);

  // Handle center grip
  const gripGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.7, 16);
  const gripMesh = new THREE.Mesh(gripGeo, steelMaterial);
  gripMesh.rotation.z = Math.PI / 2;
  gripMesh.position.set(0, 0.95, 0);
  lidGroup.add(gripMesh);

  // TMKG Crimson Emblem on Lid
  const badgeGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.02, 32);
  const badgeMat = new THREE.MeshStandardMaterial({
    color: 0x9c1c16,
    metalness: 0.4,
    roughness: 0.3
  });
  const badge = new THREE.Mesh(badgeGeo, badgeMat);
  badge.position.y = 0.14;
  lidGroup.add(badge);

  tiffinRoot.add(lidGroup);

  // Side Vertical Clamping Rods
  const clampPillars = new THREE.Group();
  [-tierRadius - 0.06, tierRadius + 0.06].forEach((xPos, idx) => {
    const rodGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.7, 16);
    const rod = new THREE.Mesh(rodGeo, steelMaterial);
    rod.position.set(xPos, 0.15, 0);
    clampPillars.add(rod);

    const hookGeo = new THREE.TorusGeometry(0.1, 0.035, 12, 16, Math.PI);
    hookGeo.rotateZ(idx === 0 ? 0 : Math.PI);
    const hook = new THREE.Mesh(hookGeo, goldBrassMaterial);
    hook.position.set(xPos, -1.2, 0);
    clampPillars.add(hook);
  });
  tiffinRoot.add(clampPillars);

  // 10. REALISTIC CULINARY STEAM PARTICLE SYSTEM
  const steamGroup = new THREE.Group();
  const steamCount = 60;
  const steamParticles = [];

  // Soft round smoke canvas texture
  const smokeCanvas = document.createElement('canvas');
  smokeCanvas.width = 64;
  smokeCanvas.height = 64;
  const sCtx = smokeCanvas.getContext('2d');
  const sGrad = sCtx.createRadialGradient(32, 32, 0, 32, 32, 30);
  sGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.45)');
  sGrad.addColorStop(0.4, 'rgba(255, 250, 240, 0.25)');
  sGrad.addColorStop(0.8, 'rgba(255, 255, 255, 0.08)');
  sGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  sCtx.fillStyle = sGrad;
  sCtx.fillRect(0, 0, 64, 64);
  const smokeTex = new THREE.CanvasTexture(smokeCanvas);

  const steamMat = new THREE.SpriteMaterial({
    map: smokeTex,
    transparent: true,
    opacity: 0.35,
    depthWrite: false
  });

  for (let i = 0; i < steamCount; i++) {
    const sprite = new THREE.Sprite(steamMat.clone());
    const originY = [-0.6, 0.3, 1.3][Math.floor(Math.random() * 3)];
    const angle = Math.random() * Math.PI * 2;
    const r = Math.random() * 0.85;

    sprite.position.set(
      Math.cos(angle) * r,
      originY + Math.random() * 0.4,
      Math.sin(angle) * r
    );

    const scale = 0.45 + Math.random() * 0.5;
    sprite.scale.set(scale, scale, 1);

    sprite.userData = {
      baseY: originY,
      speedY: 0.012 + Math.random() * 0.016,
      speedX: (Math.random() - 0.5) * 0.005,
      speedZ: (Math.random() - 0.5) * 0.005,
      maxHeight: originY + 2.4,
      life: Math.random()
    };

    steamGroup.add(sprite);
    steamParticles.push(sprite);
  }
  tiffinRoot.add(steamGroup);

  // 11. Ground Shadow
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const shCtx = shadowCanvas.getContext('2d');
  const shGrad = shCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
  shGrad.addColorStop(0.0, 'rgba(40, 30, 20, 0.35)');
  shGrad.addColorStop(0.4, 'rgba(70, 50, 35, 0.15)');
  shGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  shCtx.fillStyle = shGrad;
  shCtx.fillRect(0, 0, 256, 256);

  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadowMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(5.5, 5.5),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = -1.45;
  scene.add(shadowMesh);

  // 12. INTERACTION & ANIMATION STATES
  let targetRotY = 0.3;
  let targetRotX = 0.12;
  let explodedAmount = 1.0; // Default starts fully OPEN so real food is instantly visible!
  let targetExploded = 1.0;
  let lidAngle = 1.35;
  let targetLidAngle = 1.35;

  // Orbit controls via mouse drag
  let isDragging = false;
  let prevMouseX = 0;
  let prevMouseY = 0;

  renderer.domElement.addEventListener('mousedown', (e) => {
    isDragging = true;
    prevMouseX = e.clientX;
    prevMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => { isDragging = false; });

  window.addEventListener('mousemove', (e) => {
    if (isDragging) {
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      targetRotY += deltaX * 0.008;
      targetRotX = Math.max(-0.2, Math.min(0.6, targetRotX + deltaY * 0.006));
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    }
  });

  // Touch support for mobile
  renderer.domElement.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      prevMouseX = e.touches[0].clientX;
      prevMouseY = e.touches[0].clientY;
    }
  });

  window.addEventListener('touchend', () => { isDragging = false; });

  window.addEventListener('touchmove', (e) => {
    if (isDragging && e.touches.length === 1) {
      const deltaX = e.touches[0].clientX - prevMouseX;
      const deltaY = e.touches[0].clientY - prevMouseY;
      targetRotY += deltaX * 0.01;
      targetRotX = Math.max(-0.2, Math.min(0.6, targetRotX + deltaY * 0.008));
      prevMouseX = e.touches[0].clientX;
      prevMouseY = e.touches[0].clientY;
    }
  });

  // Public state switcher hook
  window.setTiffinState = function (stateName) {
    if (stateName === 'closed') {
      targetExploded = 0.0;
      targetLidAngle = 0.0;
      clampPillars.visible = true;
    } else if (stateName === 'open_lid') {
      targetExploded = 0.3;
      targetLidAngle = 1.1;
      clampPillars.visible = false;
    } else if (stateName === 'exploded') {
      targetExploded = 1.0;
      targetLidAngle = 1.4;
      clampPillars.visible = false;
    }
  };

  // Resize handler
  window.addEventListener('resize', () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || 520;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Render Loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const delta = clock.getDelta();
    const time = clock.getElapsedTime();

    // Gentle idle rotation when not dragging
    if (!isDragging) {
      targetRotY += 0.0025;
    }

    tiffinRoot.rotation.y += (targetRotY - tiffinRoot.rotation.y) * 0.08;
    tiffinRoot.rotation.x += (targetRotX - tiffinRoot.rotation.x) * 0.08;

    // Breathing motion
    tiffinRoot.position.y = -0.2 + Math.sin(time * 1.5) * 0.04;

    // Smooth tier separation animation
    explodedAmount += (targetExploded - explodedAmount) * 0.08;
    lidAngle += (targetLidAngle - lidAngle) * 0.08;

    // Generous vertical separation so ALL 3 TIERS FOOD ARE COMPLETELY VISIBLE
    tier1.position.y = -0.95 - (explodedAmount * 0.12);
    tier2.position.y = 0.02 + (explodedAmount * 0.38);
    tier3.position.y = 0.99 + (explodedAmount * 0.88);

    // Lid lifts up and tilts backwards
    lidGroup.position.y = 1.54 + (explodedAmount * 1.42);
    lidGroup.rotation.x = -lidAngle;
    lidGroup.position.z = -lidAngle * 0.40;

    // Steam particles rising and fading
    const isSteamActive = explodedAmount > 0.15;
    steamParticles.forEach((p) => {
      if (isSteamActive) {
        p.position.y += p.userData.speedY;
        p.position.x += p.userData.speedX;
        p.position.z += p.userData.speedZ;

        const progress = (p.position.y - p.userData.baseY) / 2.2;
        p.material.opacity = Math.max(0, (1 - progress) * 0.4);

        if (p.position.y > p.userData.maxHeight || p.material.opacity <= 0.01) {
          p.position.y = p.userData.baseY + Math.random() * 0.2;
          const a = Math.random() * Math.PI * 2;
          const r = Math.random() * 0.8;
          p.position.x = Math.cos(a) * r;
          p.position.z = Math.sin(a) * r;
        }
      } else {
        p.material.opacity = Math.max(0, p.material.opacity - 0.02);
      }
    });

    renderer.render(scene, camera);
  }

  animate();
})();
