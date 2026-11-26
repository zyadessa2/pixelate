export function getDriveVideoLinks(value: string) {
  let url: URL
  try {
    url = new URL(value.trim())
  } catch {
    return null
  }

  if (url.origin !== 'https://drive.google.com' || url.username || url.password) return null

  const file = url.pathname.match(/^\/file\/d\/([\w-]+)(?:\/(?:view|preview|edit))?\/?$/)
  const id = file?.[1] ?? (['/open', '/uc'].includes(url.pathname) ? url.searchParams.get('id') : null)
  if (!id || !/^[\w-]+$/.test(id)) return null

  const resourceKey = url.searchParams.get('resourcekey')
  const query = resourceKey ? `?${new URLSearchParams({ resourcekey: resourceKey })}` : ''
  const fileUrl = `https://drive.google.com/file/d/${id}`
  return { view: `${fileUrl}/view${query}`, preview: `${fileUrl}/preview${query}` }
}

export function normalizeDriveVideos(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null

  const videos: string[] = []
  for (const item of value) {
    if (typeof item !== 'string') return null
    if (!item.trim()) continue

    const links = getDriveVideoLinks(item)
    if (!links) return null
    videos.push(links.view)
  }
  return videos
}
