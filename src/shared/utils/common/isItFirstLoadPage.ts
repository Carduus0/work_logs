export const isItFirstLoadPage = () => {
  return window.history.state.back === null
}
