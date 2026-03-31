export const getQuery = (key: string, url = window.location.href) => {
  const targetUrl = new URL(url)
  return targetUrl.searchParams.get(key)
}

export const withQuery = (
  url: string,
  params: Record<string, string | number | boolean | undefined>,
) => {
  const targetUrl = new URL(url, window.location.origin)

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) {
      return
    }

    targetUrl.searchParams.set(key, String(value))
  })

  return targetUrl.toString()
}
