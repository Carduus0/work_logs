import { EffectComposer, RenderPass, ShaderPass } from '@/shared/lib/three'
import { Scene, WebGLRenderer, PerspectiveCamera } from '@/shared/lib/three';

export const useComposer = (scene: Scene, renderer: WebGLRenderer, camera: PerspectiveCamera) => {
  const composer = new EffectComposer(renderer)
  const renderPass = new RenderPass(scene, camera)
  composer.addPass(renderPass)
  // Adding ShaderPass for sharpening
  const sharpenShader = {
    uniforms: {
      tDiffuse: {value: null},
      amount: {value: 0.5} // You can reduce 1.5 to 0.3-0.5 to avoid artifacts.
    },
    vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
    fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float amount;
        varying vec2 vUv;

        void main() {
          vec4 color = texture2D(tDiffuse, vUv);
          vec4 sharp = texture2D(tDiffuse, vUv + vec2(amount / 1000.0));
          gl_FragColor = mix(color, sharp, amount);
        }
      `
  }
  const sharpenPass = new ShaderPass(sharpenShader)
  composer.addPass(sharpenPass)

  return { composer }
}
