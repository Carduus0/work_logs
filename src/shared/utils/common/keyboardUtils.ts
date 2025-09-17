export const createShortcutHandler = (
  keysCombination: string[],
  callback: () => void
) => {
  const keys = new Set<string>()
  const allowedKeys = new Set(keysCombination.map(k => k.toLowerCase()))

  const handleKeyDown = (event: KeyboardEvent) => {
    const key = event.key.toLowerCase()

    if (!allowedKeys.has(key)) return

    keys.add(key)

    if (keysCombination.every(k => keys.has(k.toLowerCase()))) {
      event.preventDefault()
      callback()
      keys.clear()
    }
  }

  const handleKeyUp = (event: KeyboardEvent) => {
    keys.delete(event.key.toLowerCase())
  }

  return { handleKeyDown, handleKeyUp }
}
