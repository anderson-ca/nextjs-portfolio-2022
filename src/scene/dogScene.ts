import {
  type BufferGeometry, type Material, Mesh, type Object3D, PerspectiveCamera, PointLight,
  Scene, Texture, WebGLRenderer,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { reducedMotionQuery } from "../browser/motion";

function disposeModel(model: Object3D) {
  const geometries = new Set<BufferGeometry>();
  const materials = new Set<Material>();
  const textures = new Set<Texture>();

  model.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    geometries.add(object.geometry);
    for (const material of [object.material].flat()) materials.add(material);
  });

  for (const geometry of geometries) geometry.dispose();
  for (const material of materials) {
    for (const value of Object.values(material)) {
      if (value instanceof Texture) textures.add(value);
    }
    material.dispose();
  }
  for (const texture of textures) texture.dispose();
}

export function mountDogScene(
  container: HTMLDivElement,
  onReady: () => void,
  onUnavailable: (error: unknown) => void,
) {
  const renderer = new WebGLRenderer({ alpha: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(100, 1, 0.1, 100);
  const reducedMotion = window.matchMedia(reducedMotionQuery);
  const light = new PointLight(0xffffff, 1.2);
  let dog: Object3D | undefined;
  let disposed = false;
  let inViewport = false;
  let lastFrameTime: number | undefined;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);
  camera.position.set(-2, 8, 5);
  camera.lookAt(0, 0, 0);
  light.position.set(-20, 20, 20);
  light.decay = 0;
  scene.add(light);

  function resize() {
    if (disposed) return;
    const { clientWidth, clientHeight } = container;
    renderer.setSize(clientWidth, clientHeight);
    camera.aspect = clientWidth / Math.max(1, clientHeight);
    camera.updateProjectionMatrix();
    if (dog) renderer.render(scene, camera);
  }

  function renderFrame(time: number) {
    // Keep the original rate of 0.001 radians per frame at 60 Hz.
    const elapsed = lastFrameTime === undefined ? 0 : Math.min(time - lastFrameTime, 50);
    lastFrameTime = time;
    if (dog) {
      dog.rotation.y += (elapsed / 1000) * 0.06;
      renderer.render(scene, camera);
    }
  }

  function updateMotion() {
    if (disposed) return;
    lastFrameTime = undefined;
    const shouldAnimate = dog && inViewport && !document.hidden && !reducedMotion.matches;
    renderer.setAnimationLoop(shouldAnimate ? renderFrame : null);
  }

  function dispose() {
    if (disposed) return;
    disposed = true;
    resizeObserver.disconnect();
    viewportObserver.disconnect();
    document.removeEventListener("visibilitychange", updateMotion);
    reducedMotion.removeEventListener("change", updateMotion);
    renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
    renderer.setAnimationLoop(null);
    if (dog) disposeModel(dog);
    renderer.dispose();
    renderer.domElement.remove();
  }

  function fail(error: unknown) {
    if (disposed) return;
    dispose();
    onUnavailable(error);
  }

  function handleContextLost() {
    fail(new Error("WebGL context lost"));
  }

  const resizeObserver = new ResizeObserver(resize);
  const viewportObserver = new IntersectionObserver(([entry]) => {
    inViewport = entry.isIntersecting;
    updateMotion();
  });

  renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
  resizeObserver.observe(container);
  viewportObserver.observe(container);
  document.addEventListener("visibilitychange", updateMotion);
  reducedMotion.addEventListener("change", updateMotion);
  resize();

  new GLTFLoader().load(
    "/dog2.glb",
    ({ scene: model }) => {
      if (disposed) {
        disposeModel(model);
        return;
      }
      dog = model;
      scene.add(model);
      renderer.render(scene, camera);
      onReady();
      updateMotion();
    },
    undefined,
    fail,
  );

  return dispose;
}
