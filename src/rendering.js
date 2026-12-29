import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";

/**
 * Visual pipeline: image-based lighting, cinematic tone mapping and restrained bloom.
 * Kept in its own module so the game can grow beyond a single HTML file.
 */
export function createVisualPipeline(renderer, scene, camera) {
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(
    new THREE.Vector2(innerWidth, innerHeight),
    0.28,
    0.42,
    0.86
  );
  composer.addPass(bloom);
  // A restrained cinematic grade: richer neon saturation, cooler shadows and warm highlights.
  const colorGrade = new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      saturation: { value: 1.12 },
      contrast: { value: 1.055 }
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform float saturation;
      uniform float contrast;
      varying vec2 vUv;
      void main() {
        vec3 color = texture2D(tDiffuse, vUv).rgb;
        float luminance = dot(color, vec3(0.2126, 0.7152, 0.0722));
        color = mix(vec3(luminance), color, saturation);
        color = (color - 0.5) * contrast + 0.5;
        vec3 coolShadow = vec3(0.008, 0.014, 0.026) * (1.0 - smoothstep(0.0, 0.72, luminance));
        vec3 warmHighlight = vec3(0.018, 0.008, 0.0) * smoothstep(0.58, 1.0, luminance);
        gl_FragColor = vec4(max(color + coolShadow + warmHighlight, 0.0), 1.0);
      }
    `
  });
  composer.addPass(colorGrade);
  composer.addPass(new OutputPass());

  return {
    render() { composer.render(); },
    resize(width, height, pixelRatio) {
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
      composer.setPixelRatio(pixelRatio);
      composer.setSize(width, height);
      bloom.setSize(width, height);
    },
    dispose() {
      environment.dispose();
      composer.dispose();
    }
  };
}

/** Procedural micro-normal + roughness maps to break up flat arena surfaces. */
export function createGroundSurface(theme = "ruins", resolution = 512) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = resolution;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const image = ctx.createImageData(resolution, resolution);
  const heightField = new Float32Array(resolution * resolution);
  let seed = ({ ruins: 173, island: 291, neon: 411, frost: 527 }[theme] || 173);
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let y = 0; y < resolution; y++) {
    for (let x = 0; x < resolution; x++) {
      const i = y * resolution + x;
      let h = (random() - .5) * (theme === "neon" ? .045 : .13);
      if (theme === "ruins") h += Math.sin(x * .18) * .025 + Math.cos(y * .14) * .02;
      if (theme === "island") h += Math.sin((x + y) * .055) * .045;
      if (theme === "neon") h += (x % 32 < 2 || y % 32 < 2) ? .13 : 0;
      if (theme === "frost") h += Math.sin(x * .045) * Math.cos(y * .05) * .035;
      heightField[i] = h;
      const n = Math.round(118 + random() * 18);
      const p = i * 4;
      image.data[p] = n; image.data[p + 1] = n; image.data[p + 2] = n; image.data[p + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = normalCanvas.height = resolution;
  const nctx = normalCanvas.getContext("2d");
  const normal = nctx.createImageData(resolution, resolution);
  for (let y = 0; y < resolution; y++) for (let x = 0; x < resolution; x++) {
    const at = (xx, yy) => heightField[((yy + resolution) % resolution) * resolution + ((xx + resolution) % resolution)];
    const dx = (at(x + 1, y) - at(x - 1, y)) * 3.2;
    const dy = (at(x, y + 1) - at(x, y - 1)) * 3.2;
    const i = (y * resolution + x) * 4;
    normal.data[i] = Math.round(128 - dx * 127);
    normal.data[i + 1] = Math.round(128 - dy * 127);
    normal.data[i + 2] = 250;
    normal.data[i + 3] = 255;
  }
  nctx.putImageData(normal, 0, 0);
  const normalMap = new THREE.CanvasTexture(normalCanvas);
  normalMap.wrapS = normalMap.wrapT = THREE.RepeatWrapping;
  normalMap.repeat.set(7, 7);
  normalMap.colorSpace = THREE.NoColorSpace;
  normalMap.anisotropy = 4;
  const roughnessMap = new THREE.CanvasTexture(canvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(7, 7);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.anisotropy = 4;
  return { normalMap, roughnessMap };
}

/** Subtle metallic-flake response for painted bodywork; avoids a flat plastic look. */
export function applyAutomotiveFinish(material, accent = 0xffffff) {
  material.metalness = 0.72;
  material.roughness = 0.22;
  material.clearcoat = 1;
  material.clearcoatRoughness = 0.12;
  material.envMapIntensity = 1.35;
  material.onBeforeCompile = shader => {
    shader.uniforms.paintAccent = { value: new THREE.Color(accent) };
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <common>",
      "#include <common>\nuniform vec3 paintAccent;"
    );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <color_fragment>",
      `#include <color_fragment>
      vec2 flakeUV = gl_FragCoord.xy * 0.72;
      float flakeNoise = fract(sin(dot(floor(flakeUV), vec2(127.1, 311.7))) * 43758.5453);
      float flake = smoothstep(0.965, 1.0, flakeNoise) * 0.11;
      diffuseColor.rgb += paintAccent * flake;`
    );
  };
  material.customProgramCacheKey = () => "neon-kart-metallic-flake-v1";
  return material;
}
