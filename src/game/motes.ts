// Small soft things in the air: chimney smoke, dust in the sunlight, fireflies,
// drops of water and the sparkle where something has just been painted.
import * as THREE from 'three';

export interface Mote { x: number; y: number; z: number; vx?: number; vy?: number; vz?: number; life: number; size: number; grow?: number; r: number; g: number; b: number; alpha?: number; fall?: number; wander?: number }

export class Motes {
  readonly points: THREE.Points;
  private readonly live: Array<Required<Mote> & { age: number }> = [];
  private readonly position: THREE.BufferAttribute;
  private readonly tint: THREE.BufferAttribute;
  private readonly size: THREE.BufferAttribute;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly uniforms = { uScale: { value: 500 } };

  constructor(private readonly most: number) {
    this.position = new THREE.BufferAttribute(new Float32Array(most * 3), 3);
    this.tint = new THREE.BufferAttribute(new Float32Array(most * 4), 4);
    this.size = new THREE.BufferAttribute(new Float32Array(most), 1);
    this.geometry.setAttribute('position', this.position);
    this.geometry.setAttribute('tint', this.tint);
    this.geometry.setAttribute('size', this.size);
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms, transparent: true, depthWrite: false,
      vertexShader: 'attribute vec4 tint; attribute float size; uniform float uScale; varying vec4 vTint; void main() { vTint = tint; vec4 p = modelViewMatrix * vec4(position, 1.0); gl_PointSize = min(220.0, size * uScale / max(0.1, -p.z)); gl_Position = projectionMatrix * p; }',
      fragmentShader: `varying vec4 vTint; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.1, d) * vTint.a; if (a < 0.004) discard; gl_FragColor = vec4(vTint.rgb, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    });
    this.points = new THREE.Points(this.geometry, material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
  }

  add(m: Mote): void {
    if (this.live.length >= this.most) this.live.shift();
    this.live.push({ vx: 0, vy: 0, vz: 0, grow: 0, alpha: 1, fall: 0, wander: 0, ...m, age: 0 });
  }

  clear(): void { this.live.length = 0; }

  update(dt: number, height: number, fov: number): void {
    this.uniforms.uScale.value = height / (2 * Math.tan((fov * Math.PI) / 360));
    let n = 0;
    for (let i = 0; i < this.live.length; i += 1) {
      const m = this.live[i];
      m.age += dt;
      if (m.age >= m.life) continue;
      m.vy -= m.fall * dt;
      if (m.wander > 0) {
        m.vx += (Math.random() - 0.5) * m.wander * dt;
        m.vy += (Math.random() - 0.5) * m.wander * dt;
        m.vz += (Math.random() - 0.5) * m.wander * dt;
      }
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.z += m.vz * dt;
      const t = m.age / m.life;
      const fade = Math.min(1, t * 6) * Math.min(1, (1 - t) * 2.5);
      this.position.setXYZ(n, m.x, m.y, m.z);
      this.tint.setXYZW(n, m.r, m.g, m.b, m.alpha * fade);
      this.size.setX(n, m.size + m.grow * m.age);
      this.live[n] = m;
      n += 1;
    }
    this.live.length = n;
    this.geometry.setDrawRange(0, n);
    this.position.needsUpdate = true;
    this.tint.needsUpdate = true;
    this.size.needsUpdate = true;
  }
}
