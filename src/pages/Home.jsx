import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import gsap from "gsap";
import UiballLoader from "../components/UiballLoader";
import HomeInfo from "../components/HomeInfo";
import Scene from "../components/Scene";
import { annotations, DEFAULT_CAMERA } from "../constants/annotations";

const Home = () => {
  const controlsRef = useRef(null);
  const cameraRef = useRef(null);
  const modelRef = useRef(null);
  const resumeTimerRef = useRef(null);

  const [selected, setSelected] = useState(null);
  const [autoRotateEnabled, setAutoRotateEnabled] = useState(true);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isHoveringPin, setIsHoveringPin] = useState(false);

  const isAutoRotating =
    autoRotateEnabled && !selected && !isInteracting && !isHoveringPin;

  const focusCamera = useCallback((targetPos, targetLookAt) => {
    const camera = cameraRef.current;
    if (!camera) return;

    const controls = controlsRef.current;
    gsap.killTweensOf(camera.position);
    if (controls) {
      gsap.killTweensOf(controls.target);
      controls.enabled = false;
    }

    const lookAtRef = controls ? controls.target : new THREE.Vector3(0, 0, 0);

    if (controls) {
      gsap.to(controls.target, {
        x: targetLookAt.x,
        y: targetLookAt.y,
        z: targetLookAt.z,
        duration: 1.4,
        ease: "power3.out",
      });
    }

    gsap.to(camera.position, {
      x: targetPos.x,
      y: targetPos.y,
      z: targetPos.z,
      duration: 1.4,
      ease: "power3.out",
      onUpdate: () => {
        camera.lookAt(lookAtRef);
      },
      onComplete: () => {
        if (controls) {
          controls.target.copy(targetLookAt);
          controls.update();
          controls.enabled = true;
        }
      },
    });
  }, []);

  const handleResetView = useCallback(() => {
    clearTimeout(resumeTimerRef.current);
    setIsInteracting(false);
    setSelected(null);

    focusCamera(
      new THREE.Vector3(...DEFAULT_CAMERA.position),
      new THREE.Vector3(...DEFAULT_CAMERA.target)
    );
  }, [focusCamera]);

  const handleAnnotationSelect = useCallback(
    (annotation) => {
      if (selected?.id === annotation.id) {
        handleResetView();
        return;
      }

      clearTimeout(resumeTimerRef.current);
      setIsInteracting(false);
      setSelected(annotation);

      const targetCoords = annotation.focusPosition || annotation.position;
      const localPos = new THREE.Vector3(...targetCoords);
      const offset = new THREE.Vector3(
        ...(annotation.cameraOffset || [-3, 2, 6])
      );
      const worldPos = localPos.clone();

      if (modelRef.current) {
        modelRef.current.updateMatrixWorld(true);
        modelRef.current.localToWorld(worldPos);
        const quat = new THREE.Quaternion();
        modelRef.current.getWorldQuaternion(quat);
        offset.applyQuaternion(quat);
      }

      const cameraTarget = worldPos.clone().add(offset);
      focusCamera(cameraTarget, worldPos);
    },
    [focusCamera, handleResetView, selected]
  );

  const handleInteractStart = useCallback(() => {
    clearTimeout(resumeTimerRef.current);
    setIsInteracting(true);
  }, []);

  const handleInteractEnd = useCallback(() => {
    clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 1500);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && selected) {
        handleResetView();
        return;
      }

      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        if (!modelRef.current) return;
        handleInteractStart();
        modelRef.current.rotation.y += e.key === "ArrowLeft" ? 0.1 : -0.1;
        handleInteractEnd();
      }
    };

    const handleResetEvent = () => handleResetView();

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("portfolio:reset-home", handleResetEvent);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("portfolio:reset-home", handleResetEvent);
    };
  }, [handleInteractEnd, handleInteractStart, handleResetView, selected]);

  useEffect(() => {
    const camera = cameraRef.current;
    const controls = controlsRef.current;

    return () => {
      clearTimeout(resumeTimerRef.current);
      if (camera) gsap.killTweensOf(camera.position);
      if (controls) gsap.killTweensOf(controls.target);
    };
  }, []);

  return (
    <section className="w-full h-screen relative overflow-hidden">
      {/* BOTTOM HUD CONTAINER (NON-OVERLAPPING RESPONSIVE STACK) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-3 sm:bottom-5 z-20 px-3 sm:px-8 flex flex-col gap-2.5 sm:gap-3">
        {/* TOP HUD ROW: INFO/WELCOME + SCENE CONTROLS */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
          {/* SCENE CONTROLS ON MOBILE (ABOVE CARD), RIGHT SIDE ON DESKTOP */}
          <div className="pointer-events-auto flex items-center justify-end gap-2 sm:order-2">
            {selected && (
              <button
                type="button"
                onClick={handleResetView}
                className="h-9 sm:h-10 px-3.5 rounded-full bg-white/85 backdrop-blur-md hover:bg-white text-slate-800 text-xs font-semibold shadow-lg border border-white/70 transition"
              >
                Reset View
              </button>
            )}

            <button
              type="button"
              onClick={() => setAutoRotateEnabled((prev) => !prev)}
              aria-pressed={autoRotateEnabled}
              title={
                autoRotateEnabled
                  ? "Pause island rotation"
                  : "Resume island rotation"
              }
              className="h-9 sm:h-10 px-3.5 rounded-full bg-white/85 backdrop-blur-md hover:bg-white text-slate-800 text-xs font-semibold shadow-lg border border-white/70 transition flex items-center gap-2"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  autoRotateEnabled
                    ? "bg-emerald-500 animate-pulse"
                    : "bg-slate-400"
                }`}
              />
              {autoRotateEnabled ? "Rotating" : "Paused"}
            </button>
          </div>

          {/* INFO CARD OR WELCOME PROMPT */}
          <div className="pointer-events-auto flex justify-center sm:justify-start sm:order-1">
            {selected ? (
              <HomeInfo
                title={selected.title}
                description={selected.description}
                action={selected.action}
                onClose={handleResetView}
              />
            ) : (
              <div className="bg-white/85 backdrop-blur-md text-slate-800 rounded-2xl px-4 py-2.5 sm:py-3 shadow-lg border border-white/70 w-full sm:w-auto sm:max-w-xs">
                <p className="text-xs sm:text-sm font-semibold font-poppins">
                  Gokul&apos;s 3D Island
                </p>
                <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5">
                  Drag to orbit, scroll to zoom, or pick a marker to explore.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* QUICK LANDMARK JUMP BAR */}
        <div className="pointer-events-auto self-center flex items-center gap-1 sm:gap-1.5 bg-white/85 backdrop-blur-md px-1.5 sm:px-2.5 py-1.5 rounded-full shadow-lg border border-white/70 max-w-full overflow-x-auto">
          {annotations.map((item) => {
            const isActive = selected?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleAnnotationSelect(item)}
                className={`px-2 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-medium whitespace-nowrap transition flex items-center gap-1 sm:gap-1.5 ${
                  isActive
                    ? "bg-slate-900 text-white shadow-sm"
                    : "text-slate-700 hover:bg-slate-900/10"
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${
                    isActive
                      ? "bg-white text-slate-900"
                      : "bg-slate-900 text-white"
                  }`}
                >
                  {item.id}
                </span>
                {item.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      <Canvas
        camera={{ position: DEFAULT_CAMERA.position, fov: 50 }}
        onCreated={({ camera }) => (cameraRef.current = camera)}
        gl={{ preserveDrawingBuffer: true }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={<UiballLoader />}>
          <Scene
            controlsRef={controlsRef}
            modelRef={modelRef}
            isAutoRotating={isAutoRotating}
            selectedId={selected?.id ?? null}
            onSelect={handleAnnotationSelect}
            onAnnotationHover={setIsHoveringPin}
            onInteractStart={handleInteractStart}
            onInteractEnd={handleInteractEnd}
          />
        </Suspense>
      </Canvas>
    </section>
  );
};

export default Home;
