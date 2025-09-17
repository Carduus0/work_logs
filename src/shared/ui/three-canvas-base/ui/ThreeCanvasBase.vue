<template>
  <div ref="container" class="scene-container">
    <slot v-if="slotProps" v-bind="slotProps" name="default" />
  </div>
</template>
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

import { ThreeCanvasBaseSetupData } from '../model'
import { TextureLoader } from '@/shared/lib/three'

import { useScene } from '../utils/useScene'
import { useCamera } from '../utils/useCamera'
import { useRenderer } from '../utils/useRenderer'
import { useSphere } from '../utils/useSphere'
import { useControls } from '../utils/useControls'
import { useComposer } from '../utils/useComposer'
import { runRenderCallbacks } from '@/shared/utils/tree/useRenderLoop'

// ======================= //
//           Page          //
// ======================= //
defineOptions({
  name: 'ThreeCanvasBase'
})

const emit = defineEmits<{
  setup: [value: ThreeCanvasBaseSetupData]
}>()

// ======================= //
//      Template Refs      //
// ======================= //
/** @type {{value: HTMLElement}} Контейнер для canvas */
const container = ref<HTMLDivElement | undefined>()
const slotProps = ref<ThreeCanvasBaseSetupData | null>(null)

let resizeRendererToDisplaySize: () => void
// ======================= //
//        Functions        //
// ======================= //

const setup = (width: number, height: number, top: number, left: number) => {
  // ======================= //
  //        Constants        //
  // ======================= //
  const DEFAULT_FOV = 75
  const ratio = width / height

  /** @type {THREE.TextureLoader} Загрузчик текстур */
  const textureLoader = new TextureLoader()

  const { scene } = useScene()
  const { camera, cameraToDefault } = useCamera(DEFAULT_FOV, ratio, 0.1, 1000)
  const { renderer, pushRenderer } = useRenderer(width, height, { antialias: true })
  const { sphere } = useSphere()
  const { controls } = useControls(camera, renderer, () => {})
  const { composer } = useComposer(scene, renderer, camera)

  const refreshScene = async () => {
    cameraToDefault(camera)
    controls.update()
  }

  const animate = () => {
    runRenderCallbacks() // вызвать всех подписчиков
    // renderer.render(scene, camera)// composer ? composer.render() : renderer.render(scene, camera)
    composer.render()
    requestAnimationFrame(animate)
  }

  resizeRendererToDisplaySize = () => {
    if (container.value) {
      const { clientWidth: width, clientHeight: height } = container.value
      if (width !== 0 && height !== 0) {
        renderer.setSize(width, height)
        if (camera) {
          camera.aspect = width / height
          camera.updateProjectionMatrix()
        }
      }
    }
  }

  if (container.value instanceof HTMLDivElement) {
    // Поместить рендер в контейнер шаблона
    pushRenderer(container.value, renderer)
  }

  // Добавить на сцену сферическое представление
  scene.add(sphere)

  window.addEventListener('resize', resizeRendererToDisplaySize)
  // Начинаем отрисовку
  animate()

  slotProps.value = {
    scene,
    camera,
    controls,
    renderer,
    composer,
    sphere,
    container,
    textureLoader,
    refresh: refreshScene
  }
  // setup
  emit('setup', {
    scene,
    camera,
    controls,
    renderer,
    composer,
    sphere,
    container,
    textureLoader,
    refresh: refreshScene
  })
}

// ======================= //
//         Events          //
// ======================= //

onMounted(() => {
  if (container.value instanceof HTMLDivElement) {
    const { width, height, top, left } = container.value.getBoundingClientRect()
    setup(width, height, top, left)
  }
})

onUnmounted(() => {
  if (resizeRendererToDisplaySize instanceof Function) {
    window.removeEventListener('resize', resizeRendererToDisplaySize)
  }
})
</script>
<style lang="scss" scoped>
@use './styles';
</style>
