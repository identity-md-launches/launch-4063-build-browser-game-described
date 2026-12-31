// The empty valley: ground, lake, grass, rocks and a misty line of far woods.
// Everything else out there is painted by the player.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { LAKE, heightAt, lakeAt, smooth } from './lay';
import { spruceCrown } from './shapes';
import type { Light } from './sky';
import { foliageTexture, groundTexture, makeRng, rippleTexture, stoneTexture } from './textures';

/** One clock for everything that sways, shared by every material that uses it. */
export const breeze = { value: 0 };

/** Makes a material lean with the wind, more the higher up the shape it is. thin is for blades and leaves: both faces are lit alike. */
export function sway(material: THREE.MeshStandardMaterial, amount: number, thin = false): THREE.MeshStandardMaterial {
  // Without a key of its own, every material made here would share the first one's program, and its sway.
  material.customProgramCacheKey = () => `sway ${amount} ${thin}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uBreeze = breeze;
    shader.vertexShader = `uniform float uBreeze;\n${shader.vertexShader}`.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        float swayPhase = instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.22;
        float swayUp = position.y * position.y * ${amount.toFixed(4)};
        transformed.x += (sin(uBreeze * 1.3 + swayPhase) + 0.4 * sin(uBreeze * 3.1 + swayPhase * 2.0)) * swayUp;
        transformed.z += cos(uBreeze * 1.1 + swayPhase) * swayUp * 0.5;
      #endif`);
    if (thin) shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n  normal = normalize(vNormal);\n  nonPerturbedNormal = normal;');
  };
  return material;
}

export interface Terrain { update(clock: number, light: Light): void }

export function buildTerrain(kit: Kit, scene: THREE.Scene): Terrain {
  const quality = kit.quality;
  const rand = makeRng(2024);

  // Ground: a grid that is fine near the cabin and coarse far away.
  const across = quality === 'low' ? 90 : 150;
  const deep = quality === 'low' ? 110 : 180;
  const geometry = new THREE.PlaneGeometry(1, 1, across, deep);
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  const colours = new Float32Array(position.count * 3);
  const fresh = new THREE.Color(0x86ab3e);
  const dry = new THREE.Color(0xb3a656);
  const deepGreen = new THREE.Color(0x4f8240);
  const far = new THREE.Color(0x55795a);
  const sand = new THREE.Color(0xb9a57c);
  const c = new THREE.Color();
  for (let i = 0; i < position.count; i += 1) {
    const s = position.getX(i) * 2;
    const q = 0.5 + position.getY(i);
    const x = s * 60 + s * s * s * 330;
    const z = 32 - q * 118 - q * q * q * 400;
    position.setXYZ(i, x, heightAt(x, z), z);
    uv.setXY(i, x / 13 + z * 0.012, z / 13 - x * 0.009);
    const patch = 0.5 + 0.28 * Math.sin(x * 0.09 + z * 0.05) + 0.25 * Math.sin(z * 0.13 - x * 0.06 + 2);
    c.copy(fresh).lerp(dry, smooth(0.45, 1, patch) * 0.6).lerp(deepGreen, smooth(0.45, 0, patch) * 0.6);
    c.lerp(far, smooth(90, 260, -z) * 0.75);
    c.lerp(sand, smooth(1.16, 1.0, lakeAt(x, z)) * 0.8);
    colours[i * 3] = c.r;
    colours[i * 3 + 1] = c.g;
    colours[i * 3 + 2] = c.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  geometry.computeVertexNormals();
  const soil = groundTexture(kit, 12);
  const turf = new THREE.MeshStandardMaterial({ map: soil, bumpMap: soil, bumpScale: 0.6, vertexColors: true, roughness: 0.96, envMapIntensity: 0.35 });
  // Close by, the same texture again at a seventh of the size, so the ground underfoot has grain to it.
  turf.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
      #ifdef USE_FOG
        diffuseColor.rgb *= mix(vec3(1.0), texture2D(map, vMapUv * 7.3).rgb * 1.9, 1.0 - smoothstep(5.0, 48.0, vFogDepth));
      #endif`);
  };
  const ground = new THREE.Mesh(geometry, turf);
  ground.receiveShadow = true;
  scene.add(ground);

  // The lake.
  const ripples = rippleTexture(kit, 5);
  ripples.repeat.set(7, 5);
  const water = new THREE.MeshStandardMaterial({ color: 0x1f78ad, roughness: 0.1, metalness: 0.15, normalMap: ripples, envMapIntensity: 1.3 });
  water.normalScale.set(0.55, 0.55);
  const lake = new THREE.Mesh(new THREE.CircleGeometry(1, 64).rotateX(-Math.PI / 2), water);
  lake.scale.set(LAKE.rx * 1.2, 1, LAKE.rd * 1.2);
  lake.position.set(LAKE.x, LAKE.level, -LAKE.d);
  lake.receiveShadow = true;
  scene.add(lake);

  // Grass.
  const blades: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 8; i += 1) {
    const blade = new THREE.PlaneGeometry(0.05, 1, 1, 2).translate(0, 0.5, 0);
    const p = blade.attributes.position;
    for (let k = 0; k < p.count; k += 1) {
      const y = p.getY(k);
      p.setX(k, p.getX(k) * (1 - y * y * 0.9));
      p.setZ(k, y * y * (0.22 + (i % 3) * 0.13));
    }
    blade.scale(1, 0.6 + rand() * 0.5, 1).rotateY(i * 2.1).translate(Math.cos(i * 2.4) * 0.06 * Math.sqrt(i), 0, Math.sin(i * 2.4) * 0.06 * Math.sqrt(i));
    blades.push(blade);
  }
  const tuft = mergeGeometries(blades);
  // Every blade is lit as the open ground is, so neither side of one is ever lit from below.
  const up = tuft.attributes.normal;
  for (let i = 0; i < up.count; i += 1) up.setXYZ(i, 0, 1, 0);
  // Dark at the root and bright at the tip, so the meadow has depth.
  const rise = tuft.attributes.position;
  const shade = new Float32Array(rise.count * 3);
  for (let i = 0; i < rise.count; i += 1) shade.fill(0.42 + 0.78 * Math.min(1, rise.getY(i)), i * 3, i * 3 + 3);
  tuft.setAttribute('color', new THREE.BufferAttribute(shade, 3));
  const leaf = foliageTexture(kit, 8);
  const count = quality === 'high' ? 6500 : quality === 'medium' ? 3600 : 1100;
  const grass = new THREE.InstancedMesh(tuft, sway(new THREE.MeshStandardMaterial({ map: leaf, vertexColors: true, side: THREE.DoubleSide, roughness: 0.9, envMapIntensity: 0.3 }), 0.09, true), count);
  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const Y = new THREE.Vector3(0, 1, 0);
  let made = 0;
  for (let tries = 0; tries < count * 3 && made < count; tries += 1) {
    const d = 6.6 + Math.pow(rand(), 1.6) * 62;
    const x = (rand() - 0.5) * (26 + d * 1.35);
    if (lakeAt(x, -d) < 1.08) continue;
    const tall = (0.24 + rand() * 0.3) * (1 + d * 0.012);
    matrix.compose(new THREE.Vector3(x, heightAt(x, -d) - 0.03, -d), turn.setFromAxisAngle(Y, rand() * 6.28), new THREE.Vector3(1, tall, 1));
    grass.setMatrixAt(made, matrix);
    c.copy(fresh).lerp(rand() > 0.5 ? dry : deepGreen, rand() * 0.7).multiplyScalar(1.35);
    grass.setColorAt(made, c);
    made += 1;
  }
  grass.count = made;
  grass.receiveShadow = true;
  scene.add(grass);

  // Rocks by the path and the shore.
  const rockShape = new THREE.IcosahedronGeometry(1, 3);
  const rp = rockShape.attributes.position;
  for (let i = 0; i < rp.count; i += 1) {
    const x = rp.getX(i);
    const y = rp.getY(i);
    const z = rp.getZ(i);
    const k = 1 + 0.16 * Math.sin(x * 4 + 1) * Math.cos(z * 3.4) + 0.12 * Math.sin(y * 5 + x * 3);
    rp.setXYZ(i, x * k, y * k * 0.66, z * k);
  }
  rockShape.computeVertexNormals();
  const stone = stoneTexture(kit, 77);
  const rocks = new THREE.InstancedMesh(rockShape, new THREE.MeshStandardMaterial({ map: groundTexture(kit, 60), bumpMap: stone, bumpScale: 0.6, color: 0x9d968a, roughness: 0.9 }), 46);
  for (let i = 0; i < 46; i += 1) {
    let x = 0;
    let z = 0;
    if (i < 26) {
      const a = (i / 26) * Math.PI * 2;
      x = LAKE.x + Math.cos(a) * LAKE.rx * (1.05 + rand() * 0.16);
      z = -LAKE.d + Math.sin(a) * LAKE.rd * (1.05 + rand() * 0.2);
    } else {
      x = (rand() > 0.5 ? 1 : -1) * (6 + rand() * 26);
      z = -10 - rand() * 50;
    }
    const s = 0.35 + rand() * 1.0;
    matrix.compose(new THREE.Vector3(x, heightAt(x, z) + s * 0.1, z), turn.setFromAxisAngle(Y, rand() * 6.28), new THREE.Vector3(s, s * (0.7 + rand() * 0.5), s));
    rocks.setMatrixAt(i, matrix);
  }
  rocks.castShadow = true;
  rocks.receiveShadow = true;
  scene.add(rocks);

  // The far woods that were always there, soft with distance, at the edges of the view.
  const wood = (near: boolean, total: number): void => {
    const woods = new THREE.InstancedMesh(near ? spruceCrown(8, 13, 2) : spruceCrown(5, 9, 1), new THREE.MeshStandardMaterial({ map: leaf, color: near ? 0x4f7a48 : 0x54785a, vertexColors: true, side: THREE.DoubleSide, roughness: 1, envMapIntensity: 0.3 }), total);
    for (let i = 0; i < total; i += 1) {
      const d = near ? -14 - rand() * 18 : 150 + rand() * 180;
      const x = (rand() > 0.5 ? 1 : -1) * (near ? rand() * 62 : 40 + d * 0.16 + Math.pow(rand(), 0.8) * d * 0.75);
      const s = near ? 8 + rand() * 6 : 9 + rand() * 9;
      matrix.compose(new THREE.Vector3(x, heightAt(x, -d) - 0.4, -d), turn.setFromAxisAngle(Y, rand() * 6.28), new THREE.Vector3(s * 0.9, s * (0.95 + rand() * 0.4), s * 0.9));
      woods.setMatrixAt(i, matrix);
    }
    scene.add(woods);
  };
  wood(true, quality === 'low' ? 40 : 90);
  wood(false, quality === 'low' ? 200 : 430);

  const blue = new THREE.Color(0x1f78ad);
  return {
    update(clock, light) {
      breeze.value = clock;
      ripples.offset.set(clock * 0.006, clock * 0.011);
      water.color.copy(blue).lerp(light.horizon, 0.16);
    },
  };
}
