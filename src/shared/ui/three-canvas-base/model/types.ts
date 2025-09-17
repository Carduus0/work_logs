import type { Ref } from 'vue'

import {
  Scene,
  PerspectiveCamera,
  OrbitControls,
  WebGLRenderer,
  EffectComposer,
  TextureLoader
} from '@/shared/lib/three'

import {
  Mesh,
  SphereGeometry,
  MeshBasicMaterial,
  Object3DEventMap
} from '@/shared/lib/three'

export type TSphere = Mesh<SphereGeometry, MeshBasicMaterial, Object3DEventMap>

export type ThreeCanvasBaseSetupData = {
  scene: Scene
  camera: PerspectiveCamera
  controls: OrbitControls
  renderer: WebGLRenderer
  composer: EffectComposer
  sphere: TSphere
  container: Ref<HTMLDivElement | undefined>
  textureLoader: TextureLoader
  refresh: () => void
}
