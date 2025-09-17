type RenderCallback = () => void
const renderCallbacks: RenderCallback[] = []

export const addRenderCallback = (cb: RenderCallback) => {
  renderCallbacks.push(cb)
}
export const removeRenderCallback = (cb: RenderCallback) => {
  const idx = renderCallbacks.indexOf(cb)
  if (idx !== -1) renderCallbacks.splice(idx, 1)
}
export const runRenderCallbacks = () => {
  renderCallbacks.forEach(cb => cb())
}
