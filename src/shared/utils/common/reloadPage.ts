export const reloadWithoutCache = () => {
  const { pathname } = window.location
  window.location.replace(`${pathname}?_=${Date.now()}`)
}
