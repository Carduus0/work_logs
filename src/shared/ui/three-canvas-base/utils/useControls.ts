import { OrbitControls } from '@/shared/lib/three/examples'
import type { PerspectiveCamera, WebGLRenderer  } from '@/shared/lib/three';

export const useControls = (camera: PerspectiveCamera, renderer: WebGLRenderer, callback: () => void = () => {}) => {
  const controls = new OrbitControls(camera, renderer.domElement);

  /**
   * Чувствительность вращения 
   */
  controls.rotateSpeed = -0.1;
  controls.dampingFactor = 0.5;
  controls.enableDamping = true;

  const startControlsChangeListener = () => {
    controls.addEventListener('change', callback);
  }

  return { controls, startControlsChangeListener };
}