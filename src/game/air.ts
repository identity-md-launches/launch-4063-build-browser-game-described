// The air itself: mist that lies in the valley instead of over everything, the
// shafts of light that come in at the window late in the day, and the flames
// in the grate.
import * as THREE from 'three';
import type { Light } from './sky';

/** Haze with distance on a clear day. Anything above this is mist, and mist lies low. */
export const HAZE = 0.00165;

/**
 * Teaches every fogged material that mist has a height. The haze of distance is
 * the same everywhere; what the weather adds to it fills the valley floor and
 * thins out above, so painted peaks and tree tops stand clear of it.
 * Call once, before anything is drawn.
 */
export function layMist(): void {
  THREE.ShaderChunk.fog_pars_vertex = `#ifdef USE_FOG
    varying float vFogDepth;
    varying float vFogRise;
  #endif`;
  THREE.ShaderChunk.fog_vertex = `#ifdef USE_FOG
    vFogDepth = - mvPosition.z;
    vFogRise = dot(viewMatrix[1].xyz, mvPosition.xyz) + cameraPosition.y;
  #endif`;
  THREE.ShaderChunk.fog_pars_fragment = `#ifdef USE_FOG
    uniform vec3 fogColor;
    varying float vFogDepth;
    varying float vFogRise;
    #ifdef FOG_EXP2
      uniform float fogDensity;
    #else
      uniform float fogNear;
      uniform float fogFar;
    #endif
  #endif`;
  THREE.ShaderChunk.fog_fragment = `#ifdef USE_FOG
    #ifdef FOG_EXP2
      float mistOnly = max(0.0, fogDensity - ${HAZE.toFixed(5)});
      float lowness = mix(0.05, 1.0, 1.0 - smoothstep(-5.0, 26.0, vFogRise));
      float thickness = min(fogDensity, ${HAZE.toFixed(5)}) + mistOnly * lowness;
      float fogFactor = 1.0 - exp( - thickness * thickness * vFogDepth * vFogDepth );
    #else
      float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
    #endif
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
  #endif`;
}

const NOISE = `
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }`;

export interface Shafts { update(clock: number, sunDirection: THREE.Vector3, light: Light, gloom: number): void }

/** Sunlight made visible by the dust in the room: thin upright sheets, swept from the window along the sun's rays. */
export function buildShafts(scene: THREE.Scene, window: { x0: number; x1: number; y0: number; y1: number }, sheets: number): Shafts {
  const position = new THREE.BufferAttribute(new Float32Array(sheets * 4 * 3), 3);
  position.setUsage(THREE.DynamicDrawUsage);
  const along = new Float32Array(sheets * 4 * 3);
  const index: number[] = [];
  for (let i = 0; i < sheets; i += 1) {
    const at = i / sheets;
    along.set([0, 0, at, 0, 1, at, 1, 0, at, 1, 1, at], i * 12);
    index.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 1, i * 4 + 3, i * 4 + 2);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', position);
  geometry.setAttribute('along', new THREE.BufferAttribute(along, 3));
  geometry.setIndex(index);
  const uniforms = { uColour: { value: new THREE.Color() }, uStrength: { value: 0 }, uTime: { value: 0 } };
  const mesh = new THREE.Mesh(geometry, new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'attribute vec3 along; varying vec3 vAlong; void main() { vAlong = along; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform vec3 uColour; uniform float uStrength; uniform float uTime; varying vec3 vAlong; ${NOISE}
      void main() {
        float dust = 0.55 + 0.75 * noise(vec2(vAlong.x * 5.0 - uTime * 0.05, vAlong.y * 3.0 + vAlong.z * 23.0 + uTime * 0.03));
        float edge = smoothstep(0.0, 0.12, vAlong.y) * smoothstep(1.0, 0.88, vAlong.y);
        float a = uStrength * dust * edge * pow(1.0 - vAlong.x, 1.4);
        gl_FragColor = vec4(uColour * a, 1.0);
      }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 4;
  scene.add(mesh);
  return {
    update(clock, sunDirection, light, gloom) {
      // Only once the sun has crossed over to the valley side does it look in at the window.
      const facing = Math.min(1, Math.max(0, -sunDirection.z - 0.12) * 2.2);
      const strength = facing * (1 - gloom) * 0.0125;
      mesh.visible = strength > 0.001;
      if (!mesh.visible) return;
      uniforms.uStrength.value = strength;
      uniforms.uColour.value.copy(light.sun);
      uniforms.uTime.value = clock;
      const long = Math.min(6.5, 2.6 / Math.max(0.12, sunDirection.y));
      for (let i = 0; i < sheets; i += 1) {
        const x = window.x0 + 0.1 + ((i + 0.5) / sheets) * (window.x1 - window.x0 - 0.2);
        for (let k = 0; k < 4; k += 1) {
          const far = k > 1 ? long : 0;
          const y = k % 2 === 0 ? window.y0 : window.y1;
          position.setXYZ(i * 4 + k, x - sunDirection.x * far, y - sunDirection.y * far, -3.75 - sunDirection.z * far);
        }
      }
      position.needsUpdate = true;
    },
  };
}

export interface Flames { update(clock: number, strength: number): void }

/** Three sheets of moving flame, one behind the other, over the logs. */
export function buildFlames(scene: THREE.Scene, x: number, y: number, z: number): Flames {
  const uniforms = { uTime: { value: 0 }, uStrength: { value: 1 } };
  const material = new THREE.ShaderMaterial({
    uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vUv; varying float vSheet; void main() { vUv = uv; vSheet = position.z * 40.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uTime; uniform float uStrength; varying vec2 vUv; varying float vSheet; ${NOISE}
      void main() {
        vec2 p = vec2((vUv.x - 0.5) * 2.0, vUv.y);
        float t = uTime * 1.9 + vSheet;
        float curl = noise(vec2(p.x * 3.0 + vSheet, p.y * 2.4 - t)) * 0.65 + noise(vec2(p.x * 7.0 - vSheet, p.y * 5.0 - t * 1.8)) * 0.35;
        // Several tongues side by side, each leaning and stretching on its own.
        float tongues = 0.55 + 0.45 * sin(p.x * 8.0 + vSheet * 2.0 + sin(t * 0.7 + p.y * 3.0) * 0.9);
        float tall = (1.0 - p.x * p.x) * (0.4 + 0.6 * tongues) * (0.75 + 0.5 * curl) * uStrength;
        float body = smoothstep(0.0, 0.42, tall - p.y - (0.5 - curl) * 0.55 * p.y);
        float heat = body * (1.0 - p.y * 0.8);
        vec3 c = mix(vec3(1.3, 0.16, 0.02), vec3(2.6, 1.15, 0.22), smoothstep(0.15, 0.75, heat));
        c = mix(c, vec3(3.0, 2.3, 1.1), smoothstep(0.7, 1.0, heat) * 0.7);
        gl_FragColor = vec4(c * body * smoothstep(0.0, 0.05, p.y) * 0.62, 1.0);
      }`,
  });
  for (let i = 0; i < 3; i += 1) {
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.86 - i * 0.08, 0.72, 1, 1).translate(0, 0.36, (i - 1) * 0.09), material);
    sheet.position.set(x, y, z);
    sheet.renderOrder = 3;
    scene.add(sheet);
  }
  return { update(clock, strength) { uniforms.uTime.value = clock; uniforms.uStrength.value = strength; } };
}
