export function extractIdFromUrl(url: string) {
  if (!url) return

  const match = url.match(/\/id\/(\d+)/)

  return match ? match[1] : null
}
