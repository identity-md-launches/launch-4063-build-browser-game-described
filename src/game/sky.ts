// The day itself: the sky, the sun that crosses it, and the light on everything
// from a cool morning to a gold and rose sunset seen through the big window.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { HAZE } from './air';

interface Hour { t: number; zenith: THREE.Color; middle: THREE.Color; horizon: THREE.Color; sun: THREE.Color; bright: number; ambient: number; lamp: number }
const hour = (t: number, zenith: number, middle: number, horizon: number, sun: number, bright: number, ambient: number, lamp: number): Hour =>
  ({ t, zenith: new THREE.Color(zenith), middle: new THREE.Color(middle), horizon: new THREE.Color(horizon), sun: new THREE.Color(sun), bright, ambient, lamp });

const HOURS: Hour[] = [
  hour(0, 0x2f7ad4, 0x8cc4ee, 0xfbe3bf, 0xffdca8, 2.9, 1.05, 0.25),
  hour(0.16, 0x1f6fd2, 0x74b8ee, 0xcfe9f6, 0xffeccb, 3.5, 1.2, 0),
  hour(0.5, 0x1763c8, 0x62acea, 0xc2e4f8, 0xfff4e0, 3.7, 1.25, 0),
  hour(0.72, 0x2466bc, 0x8fbbe0, 0xffe0a8, 0xffd48c, 3.6, 1.15, 0.1),
  hour(0.88, 0x3050a4, 0xf0a184, 0xffb352, 0xffa04a, 3.2, 1.05, 0.55),
  hour(1, 0x2b2f7e, 0xd8587c, 0xff8a3c, 0xff7434, 2.4, 0.95, 1),
];

export interface Light { zenith: THREE.Color; horizon: THREE.Color; sun: THREE.Color; bright: number; ambient: number; lamp: number }

/** 0 to 1 each: how grey the rain makes the day, and how thick the morning mist is. */
export interface Weather { gloom: number; mist: number }

const GREY_TOP = new THREE.Color(0x7c8894);
const GREY_LOW = new THREE.Color(0xc4cacd);

export interface Sky {
  readonly light: Light;
  readonly sunDirection: THREE.Vector3;
  /** Set the time of day, 0 morning to 1 sunset, and keep the sky and shadows round the viewer. */
  set(day: number, clock: number, viewer: THREE.Vector3, weather?: Weather): void;
}

export function buildSky(kit: Kit, scene: THREE.Scene): Sky {
  const uniforms = {
    uZenith: { value: new THREE.Color() }, uMiddle: { value: new THREE.Color() }, uHorizon: { value: new THREE.Color() }, uSun: { value: new THREE.Color() },
    uDirection: { value: new THREE.Vector3(0, 1, 0) }, uTime: { value: 0 }, uLate: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vDir; void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `
      uniform vec3 uZenith; uniform vec3 uMiddle; uniform vec3 uHorizon; uniform vec3 uSun; uniform vec3 uDirection; uniform float uTime; uniform float uLate;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
      float fbm(vec2 p) { float v = 0.0; float a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.1 + 3.7; a *= 0.5; } return v; }
      void main() {
        vec3 d = normalize(vDir);
        float up = clamp(d.y, 0.0, 1.0);
        vec3 c = mix(mix(uHorizon, uMiddle, smoothstep(0.0, 0.2, up)), uZenith, smoothstep(0.12, 0.8, up)) * 1.3;
        float toSun = max(0.0, dot(d, uDirection));
        c += uSun * (pow(toSun, 6.0) * 0.16 + pow(toSun, 48.0) * 0.3);
        // High thin streaks that take the colour of the sun late in the day.
        vec2 p = d.xz / (d.y + 0.22);
        float streak = smoothstep(0.5, 0.85, fbm(vec2(p.x * 0.9 + uTime * 0.004, p.y * 3.2)));
        c = mix(c, mix(vec3(1.0), uSun * 1.25, 0.25 + uLate * 0.75), streak * smoothstep(0.02, 0.2, d.y) * (0.22 + uLate * 0.42));
        c += uSun * smoothstep(0.99915, 0.9995, toSun) * 5.0;
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1000, 40, 24), material);
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  scene.add(dome);

  const fog = new THREE.FogExp2(0xffffff, HAZE);
  scene.fog = fog;
  const sun = new THREE.DirectionalLight(0xffffff, 3);
  sun.castShadow = true;
  const size = kit.quality === 'high' ? 4096 : 2048;
  sun.shadow.mapSize.set(size, size);
  sun.shadow.camera.left = -34;
  sun.shadow.camera.right = 34;
  sun.shadow.camera.top = 34;
  sun.shadow.camera.bottom = -34;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 170;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.035;
  // Drawn afresh every other frame: nothing out there moves fast enough for it to show.
  sun.shadow.autoUpdate = false;
  sun.shadow.needsUpdate = true;
  let frame = 0;
  scene.add(sun, sun.target);
  const ambient = new THREE.HemisphereLight(0xffffff, 0x6d6040, 1);
  scene.add(ambient);

  const light: Light = { zenith: new THREE.Color(), horizon: new THREE.Color(), sun: new THREE.Color(), bright: 1, ambient: 1, lamp: 0 };
  const direction = new THREE.Vector3();
  const centre = new THREE.Vector3();
  return {
    light, sunDirection: direction,
    set(day, clock, viewer, weather = { gloom: 0, mist: 0 }) {
      let i = 0;
      while (i < HOURS.length - 2 && day > HOURS[i + 1].t) i += 1;
      const a = HOURS[i];
      const b = HOURS[i + 1];
      const f = Math.min(1, Math.max(0, (day - a.t) / (b.t - a.t)));
      light.zenith.copy(a.zenith).lerp(b.zenith, f);
      light.horizon.copy(a.horizon).lerp(b.horizon, f);
      light.sun.copy(a.sun).lerp(b.sun, f);
      light.bright = a.bright + (b.bright - a.bright) * f;
      light.ambient = a.ambient + (b.ambient - a.ambient) * f;
      light.lamp = a.lamp + (b.lamp - a.lamp) * f;
      // A shower greys the sky and takes the shadows' edge off; the lamps come up a little.
      const g = weather.gloom;
      light.zenith.lerp(GREY_TOP, g * 0.75);
      light.horizon.lerp(GREY_LOW, g * 0.6);
      light.sun.lerp(GREY_LOW, g * 0.5);
      light.bright *= 1 - g * 0.6;
      light.ambient *= 1 - g * 0.15;
      light.lamp = Math.min(1, light.lamp + g * 0.35);
      // Up behind the cabin in the morning, over the roof at noon, down beyond the valley at night.
      const angle = ((38 + day * 136.5) * Math.PI) / 180;
      direction.set(0.5 - day * 0.34, Math.sin(angle), Math.cos(angle)).normalize();
      uniforms.uZenith.value.copy(light.zenith);
      uniforms.uMiddle.value.copy(a.middle).lerp(b.middle, f).lerp(GREY_LOW, weather.gloom * 0.7);
      uniforms.uHorizon.value.copy(light.horizon);
      uniforms.uSun.value.copy(light.sun);
      uniforms.uDirection.value.copy(direction);
      uniforms.uTime.value = clock;
      uniforms.uLate.value = Math.max(0, (day - 0.68) / 0.32);
      dome.position.copy(viewer);
      fog.color.copy(light.horizon).lerp(uniforms.uMiddle.value, 0.45);
      fog.density = HAZE * (1 + weather.gloom * 5 + weather.mist * 6);
      sun.color.copy(light.sun);
      sun.intensity = light.bright;
      ambient.color.copy(light.zenith).lerp(light.horizon, 0.5);
      ambient.intensity = light.ambient;
      // The shadow area moves in whole steps, so its edges do not crawl.
      centre.set(Math.round(viewer.x / 8) * 8, -1, Math.min(-10, Math.round((viewer.z - 12) / 8) * 8));
      sun.target.position.copy(centre);
      sun.position.copy(centre).addScaledVector(direction, 90);
      frame += 1;
      if (frame % 2 === 0) sun.shadow.needsUpdate = true;
    },
  };
}
