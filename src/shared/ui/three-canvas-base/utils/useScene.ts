import { Scene } from '@/shared/lib/three';

export const useScene = () => {
  const scene = new Scene();

  return { scene };
}