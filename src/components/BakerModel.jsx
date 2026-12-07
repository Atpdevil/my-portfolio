import { forwardRef, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations, Html } from "@react-three/drei";
import * as THREE from "three";
import { annotations } from "../constants/annotations";

const PLAY_THESE = [
  "attackminiguns",
  "hello",
  "walkingstop",
  "Take 01",
];

const BakerModel = forwardRef(
  (
    {
      isAutoRotating = true,
      rotationSpeed = 0.14,
      selectedId = null,
      onSelect,
      onAnnotationHover,
      ...props
    },
    ref
  ) => {
    const groupRef = useRef(null);
    useImperativeHandle(ref, () => groupRef.current, []);

    const { scene, animations } = useGLTF("/models/baker.glb");
    const { actions } = useAnimations(animations, scene);

    useEffect(() => {
      if (!actions) return;

      // Stop all clips before starting only the intended island animations
      Object.values(actions).forEach((a) => a.stop());

      PLAY_THESE.forEach((name) => {
        const action = actions[name];
        if (!action) {
          console.warn(`Animation not found: ${name}`);
          return;
        }

        action.reset();
        action.setLoop(THREE.LoopRepeat, Infinity);
        action.clampWhenFinished = false;
        action.fadeIn(0.2);
        action.play();
      });

      return () => {
        Object.values(actions).forEach((a) => a.stop());
      };
    }, [actions]);

    useFrame((_, delta) => {
      if (!groupRef.current || !isAutoRotating) return;
      // Clamp delta so tab-switching never causes a large rotation jump
      const dt = Math.min(delta, 0.05);
      groupRef.current.rotation.y += dt * rotationSpeed;
    });

    const resolvedAnnotations = useMemo(() => {
      const meshes = {};
      scene.traverse((c) => {
        if (c.isMesh) meshes[c.name] = c;
      });

      return annotations
        .map((cfg) => meshes[cfg.meshName] && { ...cfg, mesh: meshes[cfg.meshName] })
        .filter(Boolean);
    }, [scene]);

    return (
      <group ref={groupRef} {...props}>
        <primitive object={scene} />

        {resolvedAnnotations.map((a) => {
          const isActive = selectedId === a.id;
          return (
            <Html key={a.id} position={a.position} center zIndexRange={[5, 0]}>
              <div className="annotation-wrapper">
                <button
                  type="button"
                  aria-label={`${a.id}: ${a.title}`}
                  className={`annotation-dot ${isActive ? "annotation-dot--active" : ""}`}
                  onMouseEnter={() => onAnnotationHover?.(true)}
                  onMouseLeave={() => onAnnotationHover?.(false)}
                  onClick={(e) => {
                    e.stopPropagation();
                    e.currentTarget.blur();
                    onAnnotationHover?.(false);
                    onSelect?.(a, a.mesh);
                  }}
                >
                  {a.id}
                </button>
                <span className="annotation-tooltip">{a.shortLabel}</span>
              </div>
            </Html>
          );
        })}
      </group>
    );
  }
);

BakerModel.displayName = "BakerModel";

export default BakerModel;
useGLTF.preload("/models/baker.glb");
