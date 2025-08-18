export const readLocal = (key: string) => {
  try {
    const v = localStorage.getItem(key)
    if (!v) return null
    return JSON.parse(v)
  } catch {
    return null
  }
}

export const writeLocal = (key: string, value: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {}
}
