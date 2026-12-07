import { useEffect, useMemo } from "react";
import { Environment, OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";
import BakerModel from "./BakerModel";
import { DEFAULT_CAMERA } from "../constants/annotations";

const BACKGROUND_VERTEX_SHADER = /* glsl */ `
  varying vec3 vWorldDirection;
  void main() {
    vWorldDirection = position;
    vec3 rotatedPos = mat3(viewMatrix) * position;
    gl_Position = projectionMatrix * vec4(rotatedPos, 1.0);
  }
`;

const BACKGROUND_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D tEquirect;
  varying vec3 vWorldDirection;
  #include <common>
  void main() {
    vec3 direction = normalize(vWorldDirection);
    vec2 sampleUV = equirectUv(direction);
    gl_FragColor = texture2D(tEquirect, sampleUV);
    #include <colorspace_fragment>
  }
`;

const ForestBackground = () => {
  const texture = useTexture("/hdris/forest-bg.jpg");

  const material = useMemo(() => {
    const bgTex = texture.clone();
    bgTex.colorSpace = THREE.SRGBColorSpace;
    bgTex.generateMipmaps = false;
    bgTex.minFilter = THREE.LinearFilter;
    bgTex.magFilter = THREE.LinearFilter;
    bgTex.wrapS = THREE.RepeatWrapping;
    bgTex.wrapT = THREE.ClampToEdgeWrapping;
    bgTex.needsUpdate = true;

    return new THREE.ShaderMaterial({
      uniforms: {
        tEquirect: { value: bgTex },
      },
      vertexShader: BACKGROUND_VERTEX_SHADER,
      fragmentShader: BACKGROUND_FRAGMENT_SHADER,
      side: THREE.BackSide,
      depthTest: false,
      depthWrite: false,
      toneMapped: false,
    });
  }, [texture]);

  useEffect(() => {
    const bgTex = material.uniforms.tEquirect.value;
    return () => {
      bgTex.dispose();
      material.dispose();
    };
  }, [material]);

  return (
    <mesh renderOrder={-100} frustumCulled={false} material={material}>
      <boxGeometry args={[10, 10, 10]} />
    </mesh>
  );
};

useTexture.preload("/hdris/forest-bg.jpg");

const Scene = ({
  controlsRef,
  modelRef,
  isAutoRotating,
  selectedId,
  onSelect,
  onAnnotationHover,
  onInteractStart,
  onInteractEnd,
}) => {
  return (
    <>
      <ForestBackground />
      <Environment files="/hdris/forest.exr" />

      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 15, 10]} intensity={1.1} />

      <BakerModel
        ref={modelRef}
        position={[0, 0, 0]}
        isAutoRotating={isAutoRotating}
        selectedId={selectedId}
        onSelect={onSelect}
        onAnnotationHover={onAnnotationHover}
      />

      <OrbitControls
        ref={controlsRef}
        target={DEFAULT_CAMERA.target}
        enablePan
        enableZoom
        enableRotate
        enableDamping
        dampingFactor={0.05}
        minDistance={2.5}
        maxDistance={60}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 1.85}
        onStart={onInteractStart}
        onEnd={onInteractEnd}
      />
    </>
  );
};

export default Scene;
