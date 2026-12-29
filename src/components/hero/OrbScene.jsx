import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import OrbFallback from './OrbFallback.jsx';

const vertexShader = `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 color;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSparkleSpeed;
  uniform float uWaveSpeed;
  uniform float uWaveAmplitude;
  uniform float uWavePhase;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec3 animatedPosition = position;
    float broadWave = sin(position.x * 0.38 + position.z * 0.24 + uTime * uWaveSpeed * 0.38 + uWavePhase) * 0.46;
    float primaryWave = sin(position.x * 0.82 + position.z * 0.74 - uTime * uWaveSpeed + uWavePhase) * uWaveAmplitude;
    float secondaryWave = cos(position.x * 1.34 - position.z * 0.61 + uTime * uWaveSpeed * 0.72 + uWavePhase * 1.3) * uWaveAmplitude * 0.27;
    animatedPosition.y += broadWave + primaryWave + secondaryWave;
    animatedPosition.z += sin(position.x * 0.32 + uTime * uWaveSpeed * 0.52 + uWavePhase) * 0.16;
    vec4 viewPosition = modelViewMatrix * vec4(animatedPosition, 1.0);
    float sparkle = pow(max(0.0, sin(animatedPosition.x * 1.8 - uTime * uSparkleSpeed + aPhase)), 22.0);
    vColor = color * (0.92 + sparkle * 3.2);
    vAlpha = 0.74 + sparkle * 0.26;
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = aSize * uPixelRatio * (82.0 / max(1.0, -viewPosition.z));
  }
`;

const fragmentShader = `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float distanceFromCenter = length(gl_PointCoord - vec2(0.5));
    float core = 1.0 - smoothstep(0.06, 0.28, distanceFromCenter);
    float halo = exp(-distanceFromCenter * 7.5) * 0.42;
    float alpha = (core * 0.88 + halo) * vAlpha;
    gl_FragColor = vec4(vColor, alpha);
    #include <colorspace_fragment>
  }
`;

const desktopLayers = [
  { columns: 144, rows: 52, baseY: -1.42, depth: -2.05, amplitude: 0.62, speed: 0.66, phase: 0.4, sparkleSpeed: 2.7, colors: ['#04dafa', '#1670ff'] },
  { columns: 144, rows: 52, baseY: -1.68, depth: -0.75, amplitude: 0.78, speed: 0.43, phase: 2.2, sparkleSpeed: 3.5, colors: ['#146bff', '#a345ff'] },
  { columns: 144, rows: 52, baseY: -1.24, depth: 0.62, amplitude: 0.72, speed: 0.57, phase: 4.1, sparkleSpeed: 4.1, colors: ['#b239ff', '#08d5fb'] },
  { columns: 144, rows: 52, baseY: -1.7, depth: 1.9, amplitude: 0.56, speed: 0.34, phase: 5.7, sparkleSpeed: 3.1, colors: ['#1478ff', '#ed42d4'] }
];

const compactLayers = [
  { columns: 84, rows: 32, baseY: -1.15, depth: -1.5, amplitude: 0.58, speed: 0.58, phase: 0.5, sparkleSpeed: 2.7, colors: ['#04dafa', '#1670ff'] },
  { columns: 84, rows: 32, baseY: -1.5, depth: 0, amplitude: 0.68, speed: 0.4, phase: 2.4, sparkleSpeed: 3.4, colors: ['#286dff', '#aa45ff'] },
  { columns: 84, rows: 32, baseY: -1.18, depth: 1.5, amplitude: 0.52, speed: 0.32, phase: 4.8, sparkleSpeed: 3.8, colors: ['#c23bfa', '#11d7f6'] }
];

function fract(value) {
  return value - Math.floor(value);
}

function createLayerGeometry(layer, width) {
  const count = layer.columns * layer.rows;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const firstColor = new THREE.Color(layer.colors[0]);
  const secondColor = new THREE.Color(layer.colors[1]);
  const magenta = new THREE.Color('#ff61df');
  const color = new THREE.Color();
  const depth = 1.16;
  const spacingX = width / (layer.columns - 1);

  for (let row = 0; row < layer.rows; row += 1) {
    for (let column = 0; column < layer.columns; column += 1) {
      const index = row * layer.columns + column;
      const offset = index * 3;
      const xProgress = column / (layer.columns - 1);
      const rowProgress = row / (layer.rows - 1);
      const seed = fract(Math.sin(index * 127.1 + layer.phase * 311.7) * 43758.5453);
      const x = (xProgress - 0.5) * width + (seed - 0.5) * spacingX * 0.42;
      const z = layer.depth + (rowProgress - 0.5) * depth + (fract(seed * 19.17) - 0.5) * 0.035;
      const blend = Math.min(1, Math.max(0, xProgress * 0.78 + (seed - 0.5) * 0.18));

      positions[offset] = x;
      positions[offset + 1] = layer.baseY;
      positions[offset + 2] = z;

      color.copy(firstColor).lerp(secondColor, blend);
      if (seed > 0.982) color.lerp(magenta, 0.78);
      colors[offset] = color.r;
      colors[offset + 1] = color.g;
      colors[offset + 2] = color.b;
      sizes[index] = 0.28 + seed * 0.68;
      phases[index] = seed * Math.PI * 2;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  return geometry;
}

function WaveParticleLayer({ layer, width, pixelRatio, motionEnabled }) {
  const materialRef = useRef(null);
  const geometry = useMemo(
    () => createLayerGeometry(layer, width),
    [layer, width]
  );
  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uPixelRatio: { value: pixelRatio },
    uSparkleSpeed: { value: layer.sparkleSpeed },
    uWaveSpeed: { value: layer.speed },
    uWaveAmplitude: { value: layer.amplitude },
    uWavePhase: { value: layer.phase }
  }), [layer.amplitude, layer.phase, layer.sparkleSpeed, layer.speed, pixelRatio]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(({ clock }) => {
    if (!motionEnabled || !materialRef.current) return;

    materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    materialRef.current.uniforms.uPixelRatio.value = pixelRatio;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </points>
  );
}

function WaveField({ compact, motionEnabled }) {
  const pointerGroupRef = useRef(null);
  const { viewport, gl } = useThree();
  const pixelRatio = gl.getPixelRatio();
  const width = Math.max(compact ? 4.8 : 13.5, viewport.width * 1.28);
  const layers = compact ? compactLayers : desktopLayers;

  useFrame((state, delta) => {
    if (!motionEnabled || !pointerGroupRef.current) return;

    const frameDelta = Math.min(delta, 0.05);
    const targetX = compact ? 0 : state.pointer.y * 0.045;
    const targetY = compact ? 0 : -state.pointer.x * 0.07;
    const easing = 1 - Math.exp(-2.2 * frameDelta);

    pointerGroupRef.current.rotation.x += (targetX - pointerGroupRef.current.rotation.x) * easing;
    pointerGroupRef.current.rotation.y += (targetY - pointerGroupRef.current.rotation.y) * easing;
  });

  return (
    <group ref={pointerGroupRef} rotation={[0.035, 0, 0]}>
      {layers.map((layer, index) => (
        <WaveParticleLayer
          key={index}
          layer={layer}
          width={width}
          pixelRatio={pixelRatio}
          motionEnabled={motionEnabled}
        />
      ))}
    </group>
  );
}

export default function OrbScene({ compact, motionEnabled }) {
  return (
    <Canvas
      fallback={<OrbFallback />}
      camera={{ position: [0, 0, compact ? 10 : 10.5], fov: 44 }}
      dpr={compact ? 1 : [1, 1.4]}
      frameloop={motionEnabled ? 'always' : 'demand'}
      gl={{ alpha: true, antialias: !compact, powerPreference: 'low-power' }}
    >
      <WaveField compact={compact} motionEnabled={motionEnabled} />
    </Canvas>
  );
}
