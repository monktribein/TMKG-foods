/**
 * TMKG Foods UK - 3D Interactive 3-Tier Tiffin Visualizer (Light Studio Edition)
 * Built with Three.js (r128)
 */

class Tiffin3DVisualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      console.error(`Container #${containerId} not found`);
      return;
    }

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.controls = null;
    this.tiffinGroup = null;

    // Component meshes
    this.tiers = [];
    this.lid = null;
    this.handleFrame = null;
    this.steamParticles = null;
    this.foodMeshes = [];

    // State
    this.isUnstacked = false;
    this.isAutoRotating = true;
    this.selectedTierIndex = null;
    this.currentFinish = "steel"; // steel, brass, matte
    this.materials = {};

    this.init();
  }

  init() {
    const width = this.container.clientWidth || 600;
    const height = this.container.clientHeight || 500;

    // 1. Scene
    this.scene = new THREE.Scene();

    // 2. Camera
    this.camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    this.camera.position.set(0, 2.2, 7.5);

    // 3. Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance"
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.container.appendChild(this.renderer.domElement);

    // 4. Orbit Controls
    if (typeof THREE.OrbitControls !== "undefined") {
      this.controls = new THREE.OrbitControls(this.camera, this.renderer.domElement);
      this.controls.enableDamping = true;
      this.controls.dampingFactor = 0.05;
      this.controls.maxDistance = 12;
      this.controls.minDistance = 4;
      this.controls.maxPolarAngle = Math.PI / 2 + 0.05;
      this.controls.minPolarAngle = 0.2;
      this.controls.target.set(0, 0.5, 0);
    }

    // 5. Lighting Setup for Light Studio
    this.setupLighting();

    // 6. Materials
    this.createMaterials();

    // 7. Build 3D Tiffin Model
    this.buildTiffinModel();

    // 8. Culinary Steam Effect
    this.createSteamEffect();

    // 9. Ground contact shadow
    this.createGround();

    // 10. Raycasting for Tier Interaction
    this.setupInteraction();

    // 11. Resize handling
    window.addEventListener("resize", () => this.onWindowResize());

    // 12. Render Loop
    this.clock = new THREE.Clock();
    this.animate();
  }

  setupLighting() {
    // Warm soft ambient
    const ambientLight = new THREE.AmbientLight(0xfffbf5, 1.4);
    this.scene.add(ambientLight);

    // Main Studio Key Light
    const keyLight = new THREE.DirectionalLight(0xfff8ee, 2.0);
    keyLight.position.set(5, 9, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.001;
    this.scene.add(keyLight);

    // Cool fill light for crisp stainless steel reflections
    const fillLight = new THREE.DirectionalLight(0xe2e8f0, 1.2);
    fillLight.position.set(-6, 5, -4);
    this.scene.add(fillLight);

    // Front soft light
    const frontLight = new THREE.DirectionalLight(0xffffff, 0.8);
    frontLight.position.set(0, 3, 7);
    this.scene.add(frontLight);
  }

  createEnvMap() {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");

    // Bright modern culinary kitchen studio reflection
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.2, "#f8fafc");
    grad.addColorStop(0.5, "#e2e8f0");
    grad.addColorStop(0.8, "#cbd5e1");
    grad.addColorStop(1, "#94a3b8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Studio softbox highlights
    ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
    ctx.fillRect(80, 40, 120, 80);
    ctx.fillRect(320, 30, 100, 70);

    // Subtle warm spice reflection
    ctx.fillStyle = "rgba(234, 88, 12, 0.15)";
    ctx.beginPath();
    ctx.arc(250, 140, 60, 0, Math.PI * 2);
    ctx.fill();

    const texture = new THREE.CanvasTexture(canvas);
    texture.mapping = THREE.EquirectangularReflectionMapping;
    return texture;
  }

  createMaterials() {
    const envMap = this.createEnvMap();

    // 1. Classic Food-Grade Stainless Steel
    this.materials.steel = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.95,
      roughness: 0.16,
      envMap: envMap,
      envMapIntensity: 1.3
    });

    // 2. Traditional Heritage Brass
    this.materials.brass = new THREE.MeshStandardMaterial({
      color: 0xdfab35,
      metalness: 0.9,
      roughness: 0.2,
      envMap: envMap,
      envMapIntensity: 1.4
    });

    // 3. Contemporary Matte Terracotta / Cream
    this.materials.matte = new THREE.MeshStandardMaterial({
      color: 0x57534e,
      metalness: 0.2,
      roughness: 0.6,
      envMap: envMap,
      envMapIntensity: 0.6
    });

    // Latches & Clips
    this.materials.latches = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.85,
      roughness: 0.25,
      envMap: envMap,
      envMapIntensity: 1.2
    });

    // Food textures inside tiers
    this.materials.foodBread = this.createFoodMaterial("bread");
    this.materials.foodCurry = this.createFoodMaterial("curry");
    this.materials.foodDalRice = this.createFoodMaterial("dalrice");
  }

  createFoodMaterial(type) {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    if (type === "bread") {
      // Warm golden wholewheat phulkas & crisp salad
      ctx.fillStyle = "#dfa064";
      ctx.beginPath();
      ctx.arc(256, 256, 240, 0, Math.PI * 2);
      ctx.fill();

      // Phulka blister roasting spots
      for (let i = 0; i < 45; i++) {
        const x = 256 + (Math.random() - 0.5) * 320;
        const y = 256 + (Math.random() - 0.5) * 320;
        ctx.fillStyle = Math.random() > 0.5 ? "rgba(120, 53, 15, 0.65)" : "rgba(180, 83, 9, 0.4)";
        ctx.beginPath();
        ctx.arc(x, y, 4 + Math.random() * 10, 0, Math.PI * 2);
        ctx.fill();
      }

      // Fresh sliced cucumber & tomatoes
      ctx.fillStyle = "#22c55e";
      ctx.beginPath();
      ctx.arc(120, 140, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#bbf7d0";
      ctx.beginPath();
      ctx.arc(120, 140, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ef4444";
      ctx.beginPath();
      ctx.arc(380, 160, 32, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === "curry") {
      // Paneer Butter Masala
      const radGrad = ctx.createRadialGradient(256, 256, 40, 256, 256, 240);
      radGrad.addColorStop(0, "#ea580c");
      radGrad.addColorStop(0.6, "#c2410c");
      radGrad.addColorStop(1, "#9a3412");
      ctx.fillStyle = radGrad;
      ctx.beginPath();
      ctx.arc(256, 256, 240, 0, Math.PI * 2);
      ctx.fill();

      // Fresh cream swirl
      ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(256, 256, 95, 0.2, 3.8);
      ctx.stroke();

      // Paneer Cubes
      const paneerCoords = [[200, 210], [280, 190], [220, 290], [310, 270], [180, 330]];
      ctx.fillStyle = "#fef9c3";
      paneerCoords.forEach(([x, y]) => {
        ctx.fillRect(x - 18, y - 14, 36, 28);
      });

      // Fresh coriander garnish
      ctx.fillStyle = "#15803d";
      for (let i = 0; i < 40; i++) {
        const x = 256 + (Math.random() - 0.5) * 300;
        const y = 256 + (Math.random() - 0.5) * 300;
        ctx.fillRect(x, y, 6, 9);
      }
    } else if (type === "dalrice") {
      // Half Basmati Jeera Rice, Half Yellow Dal Tadka
      ctx.fillStyle = "#fafaf9";
      ctx.beginPath();
      ctx.arc(256, 256, 240, 0, Math.PI * 2);
      ctx.fill();

      // Rice grains & jeera
      for (let i = 0; i < 180; i++) {
        const x = 256 + (Math.random() - 0.5) * 300;
        const y = 256 + (Math.random() - 0.5) * 300;
        ctx.fillStyle = Math.random() > 0.8 ? "#78350f" : "#e7e5e4";
        ctx.fillRect(x, y, 2, 7);
      }

      // Yellow Dal Tadka
      ctx.fillStyle = "rgba(234, 179, 8, 0.95)";
      ctx.beginPath();
      ctx.arc(256, 256, 230, Math.PI * 0.1, Math.PI * 1.1);
      ctx.fill();

      // Cumin garlic tadka
      ctx.fillStyle = "#9a3412";
      for (let i = 0; i < 40; i++) {
        const x = 256 + (Math.random() - 0.5) * 200;
        const y = 300 + (Math.random() - 0.3) * 120;
        ctx.fillRect(x, y, 3, 8);
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    return new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.6,
      metalness: 0.05
    });
  }

  buildTiffinModel() {
    this.tiffinGroup = new THREE.Group();
    this.scene.add(this.tiffinGroup);

    const radius = 1.35;
    const tierHeight = 0.95;
    const activeMat = this.materials[this.currentFinish];

    const tierConfig = [
      { id: 3, label: "Bottom Tier (Dal & Rice)", defaultY: -0.95, unstackedY: -1.25, foodMat: this.materials.foodDalRice },
      { id: 2, label: "Middle Tier (Paneer & Sabzi)", defaultY: 0.05, unstackedY: 0.35, foodMat: this.materials.foodCurry },
      { id: 1, label: "Top Tier (Phulkas & Salad)", defaultY: 1.05, unstackedY: 1.95, foodMat: this.materials.foodBread }
    ];

    tierConfig.forEach((cfg, idx) => {
      const tierGroup = new THREE.Group();
      tierGroup.name = `Tier_${cfg.id}`;
      tierGroup.userData = {
        tierId: cfg.id,
        index: idx,
        label: cfg.label,
        defaultY: cfg.defaultY,
        unstackedY: cfg.unstackedY
      };

      // 1. Outer Cylinder Wall & Bottom
      const outerGeo = new THREE.CylinderGeometry(radius, radius, tierHeight, 48, 1, true);
      const outerMesh = new THREE.Mesh(outerGeo, activeMat);
      outerMesh.castShadow = true;
      outerMesh.receiveShadow = true;
      tierGroup.add(outerMesh);

      const bottomGeo = new THREE.CylinderGeometry(radius, radius, 0.04, 48);
      const bottomMesh = new THREE.Mesh(bottomGeo, activeMat);
      bottomMesh.position.y = -tierHeight / 2;
      bottomMesh.castShadow = true;
      bottomMesh.receiveShadow = true;
      tierGroup.add(bottomMesh);

      // 2. Rolled Top Rim
      const rimGeo = new THREE.TorusGeometry(radius, 0.045, 16, 48);
      const rimMesh = new THREE.Mesh(rimGeo, activeMat);
      rimMesh.rotation.x = Math.PI / 2;
      rimMesh.position.y = tierHeight / 2;
      tierGroup.add(rimMesh);

      // 3. Stacking Foot Ring
      const footGeo = new THREE.TorusGeometry(radius * 0.96, 0.035, 12, 48);
      const footMesh = new THREE.Mesh(footGeo, activeMat);
      footMesh.rotation.x = Math.PI / 2;
      footMesh.position.y = -tierHeight / 2;
      tierGroup.add(footMesh);

      // 4. Side Latch Brackets
      [-1, 1].forEach(side => {
        const bracketGeo = new THREE.BoxGeometry(0.08, 0.22, 0.16);
        const bracket = new THREE.Mesh(bracketGeo, this.materials.latches);
        bracket.position.set(side * (radius + 0.03), 0, 0);
        tierGroup.add(bracket);

        const pinGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.08, 12);
        const pin = new THREE.Mesh(pinGeo, activeMat);
        pin.rotation.z = Math.PI / 2;
        pin.position.set(side * (radius + 0.07), 0, 0);
        tierGroup.add(pin);
      });

      // 5. Food Disc inside container
      const foodGeo = new THREE.CylinderGeometry(radius - 0.08, radius - 0.08, 0.05, 36);
      const foodMesh = new THREE.Mesh(foodGeo, cfg.foodMat);
      foodMesh.position.y = tierHeight / 2 - 0.2;
      tierGroup.add(foodMesh);
      this.foodMeshes.push(foodMesh);

      tierGroup.position.y = cfg.defaultY;
      this.tiffinGroup.add(tierGroup);
      this.tiers.push(tierGroup);
    });

    this.buildLid(radius, tierHeight);
    this.buildHandleFrame(radius);
  }

  buildLid(radius, tierHeight) {
    const activeMat = this.materials[this.currentFinish];
    this.lid = new THREE.Group();
    this.lid.name = "TiffinLid";
    this.lid.userData = { defaultY: 1.62, unstackedY: 3.35 };

    const domeGeo = new THREE.CylinderGeometry(radius * 0.88, radius, 0.2, 48);
    const domeMesh = new THREE.Mesh(domeGeo, activeMat);
    domeMesh.castShadow = true;
    this.lid.add(domeMesh);

    const lidLipGeo = new THREE.TorusGeometry(radius, 0.05, 16, 48);
    const lidLip = new THREE.Mesh(lidLipGeo, activeMat);
    lidLip.rotation.x = Math.PI / 2;
    lidLip.position.y = -0.1;
    this.lid.add(lidLip);

    const topPlateGeo = new THREE.CylinderGeometry(0.4, 0.45, 0.08, 24);
    const topPlate = new THREE.Mesh(topPlateGeo, this.materials.latches);
    topPlate.position.y = 0.12;
    this.lid.add(topPlate);

    const ringGeo = new THREE.TorusGeometry(0.65, 0.02, 12, 36);
    const ring = new THREE.Mesh(ringGeo, this.materials.latches);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.1;
    this.lid.add(ring);

    this.lid.position.y = this.lid.userData.defaultY;
    this.tiffinGroup.add(this.lid);
  }

  buildHandleFrame(radius) {
    const activeMat = this.materials.latches;
    this.handleFrame = new THREE.Group();
    this.handleFrame.name = "HandleFrame";

    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(-1.0, 1.7, 0),
      new THREE.Vector3(-0.9, 2.7, 0),
      new THREE.Vector3(0.9, 2.7, 0),
      new THREE.Vector3(1.0, 1.7, 0)
    );
    const handleGeo = new THREE.TubeGeometry(curve, 32, 0.06, 12, false);
    const handleMesh = new THREE.Mesh(handleGeo, activeMat);
    handleMesh.castShadow = true;
    this.handleFrame.add(handleMesh);

    const gripGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.8, 16);
    const gripMesh = new THREE.Mesh(gripGeo, this.materials.steel);
    gripMesh.rotation.z = Math.PI / 2;
    gripMesh.position.set(0, 2.5, 0);
    this.handleFrame.add(gripMesh);

    [-1, 1].forEach(side => {
      const rodGeo = new THREE.CylinderGeometry(0.045, 0.045, 3.2, 16);
      const rodMesh = new THREE.Mesh(rodGeo, activeMat);
      rodMesh.position.set(side * (radius + 0.08), 0.1, 0);
      rodMesh.castShadow = true;
      this.handleFrame.add(rodMesh);

      const hookGeo = new THREE.TorusGeometry(0.12, 0.045, 12, 24, Math.PI);
      const hookMesh = new THREE.Mesh(hookGeo, activeMat);
      hookMesh.rotation.z = side > 0 ? Math.PI : 0;
      hookMesh.position.set(side * (radius + 0.08), -1.5, 0);
      this.handleFrame.add(hookMesh);
    });

    this.tiffinGroup.add(this.handleFrame);
  }

  createSteamEffect() {
    const particleCount = 75;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];
    const lifetimes = [];

    for (let i = 0; i < particleCount; i++) {
      const tierY = [-0.8, 0.4, 2.0][Math.floor(Math.random() * 3)];
      const angle = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.9;

      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = tierY + Math.random() * 0.4;
      positions[i * 3 + 2] = Math.sin(angle) * r;

      velocities.push({
        x: (Math.random() - 0.5) * 0.008,
        y: 0.012 + Math.random() * 0.016,
        z: (Math.random() - 0.5) * 0.008
      });

      lifetimes.push(Math.random());
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    const rad = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
    rad.addColorStop(0, "rgba(234, 88, 12, 0.2)");
    rad.addColorStop(0.3, "rgba(255, 255, 255, 0.6)");
    rad.addColorStop(0.7, "rgba(255, 255, 255, 0.2)");
    rad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: 0.55,
      map: texture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.NormalBlending
    });

    this.steamParticles = new THREE.Points(geometry, material);
    this.steamParticles.userData = { velocities, lifetimes, maxCount: particleCount };
    this.scene.add(this.steamParticles);
  }

  createGround() {
    // Soft studio floor shadow
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createRadialGradient(128, 128, 20, 128, 128, 120);
    grad.addColorStop(0, "rgba(68, 64, 60, 0.25)");
    grad.addColorStop(0.5, "rgba(120, 113, 108, 0.08)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const shadowTex = new THREE.CanvasTexture(canvas);
    const shadowGeo = new THREE.PlaneGeometry(6, 6);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false
    });

    const groundMesh = new THREE.Mesh(shadowGeo, shadowMat);
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.position.y = -1.55;
    this.scene.add(groundMesh);
  }

  setupInteraction() {
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2();

    this.renderer.domElement.addEventListener("click", event => {
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.mouse, this.camera);
      const intersects = this.raycaster.intersectObjects(this.tiffinGroup.children, true);

      if (intersects.length > 0) {
        let current = intersects[0].object;
        while (current.parent && current.parent !== this.tiffinGroup) {
          current = current.parent;
        }

        if (current.userData && current.userData.tierId !== undefined) {
          this.focusTier(current.userData.tierId);
        }
      }
    });
  }

  toggleUnstack(forceState) {
    if (forceState !== undefined) {
      this.isUnstacked = forceState;
    } else {
      this.isUnstacked = !this.isUnstacked;
    }

    this.isAutoRotating = !this.isUnstacked;

    window.dispatchEvent(
      new CustomEvent("tiffin-view-changed", {
        detail: { isUnstacked: this.isUnstacked }
      })
    );
  }

  focusTier(tierNumber) {
    this.selectedTierIndex = tierNumber;

    if (!this.isUnstacked) {
      this.toggleUnstack(true);
    }

    const targetY = tierNumber === 1 ? 1.95 : tierNumber === 2 ? 0.35 : -1.25;
    if (this.controls) {
      this.targetLookY = targetY;
    }

    window.dispatchEvent(
      new CustomEvent("tiffin-tier-selected", {
        detail: { tierNumber: tierNumber }
      })
    );
  }

  setFinish(finishName) {
    if (!this.materials[finishName]) return;
    this.currentFinish = finishName;
    const newMat = this.materials[finishName];

    this.tiers.forEach(tier => {
      tier.children.forEach(child => {
        if (!this.foodMeshes.includes(child) && child.material !== this.materials.latches) {
          child.material = newMat;
        }
      });
    });

    if (this.lid) {
      this.lid.children.forEach(child => {
        if (child.material !== this.materials.latches) {
          child.material = newMat;
        }
      });
    }

    window.dispatchEvent(
      new CustomEvent("tiffin-finish-changed", {
        detail: { finish: finishName }
      })
    );
  }

  onWindowResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    const lerpSpeed = 0.08;

    this.tiers.forEach(tier => {
      const targetY = this.isUnstacked ? tier.userData.unstackedY : tier.userData.defaultY;
      tier.position.y += (targetY - tier.position.y) * lerpSpeed;
    });

    if (this.lid) {
      const targetLidY = this.isUnstacked ? this.lid.userData.unstackedY : this.lid.userData.defaultY;
      this.lid.position.y += (targetLidY - this.lid.position.y) * lerpSpeed;

      const targetLidRotX = this.isUnstacked ? 0.15 : 0;
      this.lid.rotation.x += (targetLidRotX - this.lid.rotation.x) * lerpSpeed;
    }

    if (this.handleFrame) {
      const targetFrameY = this.isUnstacked ? 2.5 : 0;
      const targetFrameScale = this.isUnstacked ? 1.15 : 1.0;
      this.handleFrame.position.y += (targetFrameY - this.handleFrame.position.y) * (lerpSpeed * 0.8);
      this.handleFrame.scale.lerp(new THREE.Vector3(targetFrameScale, targetFrameScale, targetFrameScale), lerpSpeed);
    }

    if (this.steamParticles) {
      const positions = this.steamParticles.geometry.attributes.position.array;
      const velocities = this.steamParticles.userData.velocities;
      const count = this.steamParticles.userData.maxCount;

      const targetOpacity = this.isUnstacked ? 0.75 : 0.0;
      this.steamParticles.material.opacity += (targetOpacity - this.steamParticles.material.opacity) * 0.05;

      if (this.steamParticles.material.opacity > 0.01) {
        for (let i = 0; i < count; i++) {
          positions[i * 3 + 0] += velocities[i].x;
          positions[i * 3 + 1] += velocities[i].y;
          positions[i * 3 + 2] += velocities[i].z;

          if (positions[i * 3 + 1] > 4.5) {
            const tierBaseY = [-1.0, 0.4, 2.0][Math.floor(Math.random() * 3)];
            const angle = Math.random() * Math.PI * 2;
            const r = Math.random() * 0.85;

            positions[i * 3 + 0] = Math.cos(angle) * r;
            positions[i * 3 + 1] = tierBaseY;
            positions[i * 3 + 2] = Math.sin(angle) * r;
          }
        }
        this.steamParticles.geometry.attributes.position.needsUpdate = true;
      }
    }

    if (this.isAutoRotating && this.tiffinGroup) {
      this.tiffinGroup.rotation.y += 0.005;
    }

    if (this.controls) {
      if (this.targetLookY !== undefined) {
        this.controls.target.y += (this.targetLookY - this.controls.target.y) * 0.08;
      }
      this.controls.update();
    }

    this.renderer.render(this.scene, this.camera);
  }
}

if (typeof window !== "undefined") {
  window.Tiffin3DVisualizer = Tiffin3DVisualizer;
}
