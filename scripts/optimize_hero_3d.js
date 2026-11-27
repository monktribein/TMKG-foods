const fs = require('fs');

let code = fs.readFileSync('js/hero-3d.js', 'utf8');

// 1. Camera adjustments: distance and lookAt
code = code.replace(
  `  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
  camera.position.set(0, 3.8, 5.0);
  camera.lookAt(0, 0.1, 0);`,
  `  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
  camera.position.set(0, 4.2, 6.8);
  camera.lookAt(0, 0.35, 0);`
);

// 2. Exposure adjustment (prevent blown-out white glare)
code = code.replace(
  `  renderer.toneMappingExposure = 1.35;`,
  `  renderer.toneMappingExposure = 1.0;`
);

// 3. Lighting intensity adjustments (balanced studio lighting)
code = code.replace(
  `  const ambientLight = new THREE.AmbientLight(0xfff8ee, 1.6);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
  keyLight.position.set(5, 8, 5);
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
  const bounceLight = new THREE.PointLight(0xf59e0b, 0.8, 8);`,
  `  const ambientLight = new THREE.AmbientLight(0xfff6ea, 0.95);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.3);
  keyLight.position.set(4, 7, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  // Warm food highlight (appetizing warm glow, no harsh hot spots)
  const warmFoodLight = new THREE.DirectionalLight(0xffedd5, 0.65);
  warmFoodLight.position.set(-3, 5, 3);
  scene.add(warmFoodLight);

  // Cool rim light for sparkling chrome edge highlights
  const rimLight = new THREE.DirectionalLight(0xdbeafe, 1.1);
  rimLight.position.set(0, 5, -6);
  scene.add(rimLight);

  // Bottom bounce light
  const bounceLight = new THREE.PointLight(0xf59e0b, 0.4, 8);`
);

// 4. Food materials: 0.0 metalness so no metallic glare on food
code = code.replace(
  `  // Food Materials with realistic roughness and specularity
  const foodPhulkasMat = new THREE.MeshStandardMaterial({
    map: createPhulkasSaladTexture(),
    roughness: 0.65,
    metalness: 0.04
  });

  const foodCurryMat = new THREE.MeshStandardMaterial({
    map: createPaneerCurryTexture(),
    roughness: 0.30, // Glossy hot curry gravy!
    metalness: 0.08
  });

  const foodDalRiceMat = new THREE.MeshStandardMaterial({
    map: createDalRiceTexture(),
    roughness: 0.45,
    metalness: 0.05
  });`,
  `  // Food Materials with realistic roughness and pure diffuse (metalness 0.0 so NO skybox glare!)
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
  });`
);

// 5. Remove the extra 3D paneer cubes (the photo already contains real paneer cubes & bhindi!)
const cubeBlockStart = '  // Add Real 3D Paneer Cubes resting in the curry!';
const cubeBlockEnd = '  tiffinRoot.add(tier2);';
const idxCubeStart = code.indexOf(cubeBlockStart);
const idxCubeEnd = code.indexOf(cubeBlockEnd);

if (idxCubeStart !== -1 && idxCubeEnd !== -1) {
  code = code.substring(0, idxCubeStart) + '  tiffinRoot.add(tier2);\n' + code.substring(idxCubeEnd + cubeBlockEnd.length);
  console.log('Removed duplicate 3D paneer cubes in favor of 4K photo texture!');
}

// 6. Tier vertical separation in animate()
code = code.replace(
  `    // Generous vertical separation so ALL 3 TIERS FOOD ARE COMPLETELY VISIBLE
    tier1.position.y = -0.95 - (explodedAmount * 0.25);
    tier2.position.y = 0.02 + (explodedAmount * 0.55);
    tier3.position.y = 0.99 + (explodedAmount * 1.35);

    // Lid lifts up and tilts backwards
    lidGroup.position.y = 1.54 + (explodedAmount * 2.15);
    lidGroup.rotation.x = -lidAngle;
    lidGroup.position.z = -lidAngle * 0.55;`,
  `    // Generous vertical separation so ALL 3 TIERS FOOD ARE COMPLETELY VISIBLE
    tier1.position.y = -0.95 - (explodedAmount * 0.12);
    tier2.position.y = 0.02 + (explodedAmount * 0.38);
    tier3.position.y = 0.99 + (explodedAmount * 0.88);

    // Lid lifts up and tilts backwards
    lidGroup.position.y = 1.54 + (explodedAmount * 1.42);
    lidGroup.rotation.x = -lidAngle;
    lidGroup.position.z = -lidAngle * 0.40;`
);

fs.writeFileSync('js/hero-3d.js', code, 'utf8');
console.log('Successfully optimized hero-3d.js!');
