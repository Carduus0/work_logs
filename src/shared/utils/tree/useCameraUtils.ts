import { PerspectiveCamera, Vector3, OrbitControls, Spherical } from '@/shared/lib/three'

export const useCameraUtils = () => {
  /**
   * Функция полностью написана через ChatGPT
   */
  const focusOnMarker = (
    { x, y, z }: { x: number; y: number; z: number },
    camera: PerspectiveCamera,
    controls: OrbitControls
  ) => {
    return new Promise(resolve => {
      const targetPos = new Vector3(x, y, z)
      const offset = new Vector3().subVectors(targetPos, camera.position)

      const spherical = new Spherical().setFromVector3(offset)
      let targetTheta = spherical.theta + Math.PI // Исправляем инверсию азимута (... + Math.PI)
      let targetPhi = Math.PI - spherical.phi // Исправляем инверсию полярного угла (Math.PI - ...)

      const startTheta = controls.getAzimuthalAngle()
      const startPhi = controls.getPolarAngle()

      // Выбираем кратчайший путь
      // --- КОРРЕКЦИЯ КРАТЧАЙШЕГО ПУТИ ---
      let deltaTheta = targetTheta - startTheta
      if (deltaTheta > Math.PI) deltaTheta -= 2 * Math.PI
      if (deltaTheta < -Math.PI) deltaTheta += 2 * Math.PI

      targetTheta = startTheta + deltaTheta // Обновляем цель с учётом кратчайшего пути
      targetPhi = Math.max(0.01, Math.min(Math.PI - 0.01, targetPhi)) // Границы

      let startTime = performance.now()
      const duration = 300

      function animate(time) {
        let progress = Math.min((time - startTime) / duration, 1)
        controls.minAzimuthAngle = controls.maxAzimuthAngle =
          startTheta + (targetTheta - startTheta) * progress
        controls.minPolarAngle = controls.maxPolarAngle =
          startPhi + (targetPhi - startPhi) * progress
        controls.update()

        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          // Сбрасываем ограничения
          controls.minAzimuthAngle = -Infinity
          controls.maxAzimuthAngle = Infinity
          controls.minPolarAngle = 0
          controls.maxPolarAngle = Math.PI
          resolve(true)
        }
      }

      requestAnimationFrame(animate)
    })
  }

  return {
    focusOnMarker
  }
}
