import * as THREE from 'three';
import { gsap, scrollState, reducedMotion, coarsePointer } from '$lib/motion/scroll';
import { shape, type ShapeName } from './shapes';

const vertex = /* glsl */ `
uniform float uTime;
uniform float uMix;
uniform float uChaos;
uniform float uScatter;
uniform float uSize;
uniform float uPixelRatio;
uniform vec3 uPointer;
uniform float uPointerStrength;

attribute vec3 aA;
attribute vec3 aB;
attribute float aAccA;
attribute float aAccB;
attribute float aRand;

varying float vAcc;
varying float vAlpha;

vec3 drift(vec3 p, float t) {
  return vec3(
    sin(p.y * 1.7 + t) + sin(p.z * 2.3 - t * 0.7),
    sin(p.z * 1.9 + t * 0.8) + sin(p.x * 2.1 + t),
    sin(p.x * 1.6 - t * 0.6) + sin(p.y * 2.7 + t * 0.9)
  ) * 0.5;
}

void main() {
  // Each point leaves on its own schedule, so shapes dissolve and re-form instead of sliding.
  float m = clamp((uMix - aRand * 0.35) / 0.65, 0.0, 1.0);
  m = m * m * (3.0 - 2.0 * m);
  vec3 p = mix(aA, aB, m);

  float t = uTime * 0.35 + aRand * 6.2831;
  vec3 n = drift(p * 0.9 + aRand, t);
  float burst = sin(m * 3.14159) * uChaos;
  p += n * (0.035 + burst * 0.85 + uScatter * (0.6 + aRand));

  vec4 world = modelMatrix * vec4(p, 1.0);
  vec2 away = world.xy - uPointer.xy;
  float dist = length(away);
  float push = smoothstep(1.6, 0.0, dist) * uPointerStrength;
  world.xy += normalize(away + 1e-5) * push * 0.55;
  world.z += push * 0.6;

  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;

  float acc = mix(aAccA, aAccB, m);
  gl_PointSize = uSize * uPixelRatio * (0.55 + aRand * 0.9) * (1.0 + acc * 0.45) / -mv.z;

  vAcc = acc;
  vAlpha = (0.35 + 0.65 * fract(aRand * 13.7)) * smoothstep(16.0, 6.0, -mv.z);
}
`;

const fragment = /* glsl */ `
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uOpacity;
varying float vAcc;
varying float vAlpha;

void main() {
  float d = length(gl_PointCoord - 0.5);
  // Crisp ink dots rather than glows: they read better on paper.
  float a = smoothstep(0.5, 0.32, d);
  vec3 col = mix(uColorA, uColorB, vAcc);
  gl_FragColor = vec4(col, a * vAlpha * uOpacity * mix(0.55, 0.95, vAcc));
}
`;

export interface Placement {
	/** Horizontal centre as a fraction of half the viewport width (-1 left edge, 1 right edge). */
	x?: number;
	/** Vertical centre as a fraction of half the viewport height. */
	y?: number;
	scale?: number;
	opacity?: number;
	/** Extra tilt in radians, layered over the idle spin. */
	tilt?: number;
	duration?: number;
}

export class ParticleField {
	private renderer: THREE.WebGLRenderer;
	private scene = new THREE.Scene();
	private camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
	private group = new THREE.Group();
	private material: THREE.ShaderMaterial;
	private geometry = new THREE.BufferGeometry();
	private count: number;
	private rand: Float32Array;
	/** Names of what A and B hold; null when A is a baked in-between state. */
	private keyA: ShapeName | null = 'scatter';
	private keyB: ShapeName = 'scatter';
	private curA: { pos: Float32Array; acc: Float32Array };
	private curB: { pos: Float32Array; acc: Float32Array };
	private mixTween?: gsap.core.Tween;
	private placeTween?: gsap.core.Tween;
	private pointer = new THREE.Vector2(0, 0);
	private pointerWorld = new THREE.Vector3(99, 99, 0);
	private parallax = new THREE.Vector2();
	private visible = { w: 1, h: 1 };
	private spin = 0;
	private reduced = reducedMotion();
	/** Placement in viewport-relative units; resolved to world units on every resize. */
	private place_ = { x: 0, y: 0, scale: 1, tilt: 0 };

	constructor(private canvas: HTMLCanvasElement) {
		this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
		this.renderer.setClearColor(0x000000, 0);
		this.count = coarsePointer() || innerWidth < 760 ? 9000 : 18000;

		this.rand = new Float32Array(this.count);
		for (let i = 0; i < this.count; i++) this.rand[i] = Math.random();

		const start = shape('scatter', this.count);
		this.curA = start;
		this.curB = start;
		this.geometry.setAttribute('position', new THREE.BufferAttribute(start.pos.slice(), 3));
		this.geometry.setAttribute('aA', new THREE.BufferAttribute(start.pos.slice(), 3));
		this.geometry.setAttribute('aB', new THREE.BufferAttribute(start.pos.slice(), 3));
		this.geometry.setAttribute('aAccA', new THREE.BufferAttribute(start.acc.slice(), 1));
		this.geometry.setAttribute('aAccB', new THREE.BufferAttribute(start.acc.slice(), 1));
		this.geometry.setAttribute('aRand', new THREE.BufferAttribute(this.rand, 1));

		this.material = new THREE.ShaderMaterial({
			vertexShader: vertex,
			fragmentShader: fragment,
			transparent: true,
			depthWrite: false,
			// Dark ink on cream paper: plain alpha blending (additive would wash out to white).
			blending: THREE.NormalBlending,
			uniforms: {
				uTime: { value: 0 },
				uMix: { value: 1 },
				uChaos: { value: 1 },
				uScatter: { value: 0 },
				uSize: { value: 24 },
				uPixelRatio: { value: 1 },
				uPointer: { value: this.pointerWorld },
				uPointerStrength: { value: 0 },
				uOpacity: { value: 0 },
				uColorA: { value: new THREE.Color('#2a1637') },
				uColorB: { value: new THREE.Color('#2e3bff') }
			}
		});

		const points = new THREE.Points(this.geometry, this.material);
		points.frustumCulled = false;
		this.group.add(points);
		this.scene.add(this.group);
		this.camera.position.set(0, 0, 10);

		this.resize();
		addEventListener('resize', this.resize);
		addEventListener('pointermove', this.onPointer, { passive: true });
		gsap.ticker.add(this.tick);
	}

	/** Lowered step by step when the graphics chip can't keep up: softer dots beat a stuttering page. */
	private maxRatio = 1.5;
	private slow = { frames: 0, time: 0 };

	private adapt(delta: number) {
		if (delta > 250 || this.maxRatio <= 0.75) return; // a hidden tab or a one-off pause says nothing
		this.slow.time += delta;
		if (++this.slow.frames < 90) return;
		const average = this.slow.time / this.slow.frames;
		this.slow = { frames: 0, time: 0 };
		if (average < 21) return;
		this.maxRatio = Math.max(0.75, Math.min(this.maxRatio, devicePixelRatio) - 0.25);
		this.resize();
	}

	/** Builds every shape ahead of time, one per idle moment, so no scroll ever waits for one. */
	warm() {
		const names: ShapeName[] = ['orbit', 'bubble', 'knot', 'lock', 'bars', 'phone', 'shelves', 'monogram', 'ring'];
		const next = () => {
			const name = names.shift();
			if (!name) return;
			shape(name, this.count);
			setTimeout(next, 30);
		};
		next();
	}

	private resize = () => {
		const w = innerWidth;
		const h = innerHeight;
		const dpr = Math.min(devicePixelRatio, this.maxRatio);
		this.renderer.setPixelRatio(dpr);
		this.renderer.setSize(w, h, false);
		this.camera.aspect = w / h;
		this.camera.updateProjectionMatrix();
		const vh = 2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * this.camera.position.z;
		this.visible = { w: vh * this.camera.aspect, h: vh };
		this.material.uniforms.uPixelRatio.value = dpr * Math.min(1.25, Math.max(0.75, h / 900));
		this.applyPlacement(0);
	};

	private onPointer = (e: PointerEvent) => {
		this.pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
		if (this.reduced || e.pointerType === 'touch') return;
		this.pointerWorld.set((this.pointer.x * this.visible.w) / 2, (this.pointer.y * this.visible.h) / 2, 0);
		gsap.to(this.material.uniforms.uPointerStrength, { value: 1, duration: 0.4, ease: 'power2.out', overwrite: true });
		gsap.to(this.material.uniforms.uPointerStrength, { value: 0, duration: 1.6, delay: 0.5, ease: 'power2.inOut' });
	};

	private tick = (time: number, delta: number) => {
		const u = this.material.uniforms;
		const dt = Math.min(delta, 50) / 1000;
		u.uTime.value = time;

		if (!this.reduced) {
			this.spin += dt * 0.09 + scrollState.velocity * 0.0009;
			this.parallax.lerp(this.pointer, 0.04);
		}
		this.group.rotation.y = this.spin + this.parallax.x * 0.25;
		this.group.rotation.x = -this.parallax.y * 0.15 + this.place_.tilt;
		if (u.uOpacity.value > 0.001) {
			this.renderer.render(this.scene, this.camera);
			this.adapt(delta);
		}
	};

	private applyPlacement(duration: number) {
		const base = Math.min(this.visible.w, this.visible.h * 1.15) / 6.4;
		const target = {
			x: (this.place_.x * this.visible.w) / 2,
			y: (this.place_.y * this.visible.h) / 2,
			s: base * this.place_.scale
		};
		this.placeTween?.kill();
		if (duration === 0) {
			this.group.position.set(target.x, target.y, 0);
			this.group.scale.setScalar(target.s);
			return;
		}
		const state = { x: this.group.position.x, y: this.group.position.y, s: this.group.scale.x };
		this.placeTween = gsap.to(state, {
			...target,
			duration,
			ease: 'expo.inOut',
			onUpdate: () => {
				this.group.position.set(state.x, state.y, 0);
				this.group.scale.setScalar(state.s);
			}
		});
	}

	/** Moves, scales and fades the whole field. */
	place(p: Placement) {
		const duration = this.reduced ? 0 : (p.duration ?? 1.6);
		this.place_ = { x: p.x ?? this.place_.x, y: p.y ?? this.place_.y, scale: p.scale ?? this.place_.scale, tilt: p.tilt ?? this.place_.tilt };
		this.applyPlacement(duration);
		if (p.opacity !== undefined) gsap.to(this.material.uniforms.uOpacity, { value: p.opacity, duration: Math.max(duration, 0.01), ease: 'power2.inOut', overwrite: true });
	}

	private setAttr(name: string, data: Float32Array) {
		const attr = this.geometry.getAttribute(name) as THREE.BufferAttribute;
		(attr.array as Float32Array).set(data);
		attr.needsUpdate = true;
	}

	private setA(s: { pos: Float32Array; acc: Float32Array }) {
		this.curA = s;
		this.setAttr('aA', s.pos);
		this.setAttr('aAccA', s.acc);
	}

	private setB(s: { pos: Float32Array; acc: Float32Array }) {
		this.curB = s;
		this.setAttr('aB', s.pos);
		this.setAttr('aAccB', s.acc);
	}

	/** Bakes the in-between state, so a new morph can start from wherever the points are now. */
	private snapshot() {
		const mix = this.material.uniforms.uMix.value as number;
		const a = this.curA;
		const b = this.curB;
		if (mix >= 1) return b;
		if (mix <= 0) return a;
		const pos = new Float32Array(this.count * 3);
		const acc = new Float32Array(this.count);
		for (let i = 0; i < this.count; i++) {
			let m = Math.min(1, Math.max(0, (mix - this.rand[i] * 0.35) / 0.65));
			m = m * m * (3 - 2 * m);
			for (let k = 0; k < 3; k++) pos[i * 3 + k] = a.pos[i * 3 + k] + (b.pos[i * 3 + k] - a.pos[i * 3 + k]) * m;
			acc[i] = a.acc[i] + (b.acc[i] - a.acc[i]) * m;
		}
		return { pos, acc };
	}

	/** Animated morph to a shape, from whatever is on screen now. */
	setShape(name: ShapeName, duration = 2.2, chaos = 1) {
		const u = this.material.uniforms;
		let remaining = 1;
		if (name === this.keyB) {
			if (this.keyA === name || this.mixTween?.isActive()) return;
			// A scrub already carried us most of the way: finish quietly instead of bursting again.
			remaining = 1 - (u.uMix.value as number);
			if (remaining <= 0.001) {
				this.setA(this.curB);
				this.keyA = name;
				return;
			}
			chaos *= remaining;
			duration *= Math.max(0.35, remaining);
		}
		this.mixTween?.kill();
		this.setA(this.snapshot());
		this.setB(shape(name, this.count));
		this.keyA = null;
		this.keyB = name;
		u.uMix.value = 0;
		u.uChaos.value = this.reduced ? 0 : chaos;
		this.mixTween = gsap.to(u.uMix, {
			value: 1,
			duration: this.reduced ? 0.01 : duration,
			ease: 'power2.inOut',
			onComplete: () => {
				this.setA(this.curB);
				this.keyA = name;
			}
		});
	}

	/** Scroll-driven morph: t in [0, 1] between two named shapes. */
	scrub(from: ShapeName, to: ShapeName, t: number, chaos = 0.7) {
		const u = this.material.uniforms;
		if (this.mixTween?.isActive()) this.mixTween.kill();
		if (from !== this.keyA || to !== this.keyB) {
			this.setA(shape(from, this.count));
			this.setB(shape(to, this.count));
			this.keyA = from;
			this.keyB = to;
		}
		u.uChaos.value = this.reduced ? 0 : chaos;
		u.uMix.value = Math.min(1, Math.max(0, t));
	}

	/** Blows the points apart (> 0) or lets them settle (0). Used by page transitions. */
	scatter(amount: number, duration = 0.9) {
		gsap.to(this.material.uniforms.uScatter, { value: this.reduced ? 0 : amount, duration, ease: 'power3.inOut', overwrite: true });
	}

	destroy() {
		gsap.ticker.remove(this.tick);
		removeEventListener('resize', this.resize);
		removeEventListener('pointermove', this.onPointer);
		this.geometry.dispose();
		this.material.dispose();
		this.renderer.dispose();
	}
}
