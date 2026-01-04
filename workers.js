export default {
  async fetch(request) {
    const host = request.headers.get("host") || ""

    // Skip proxying if request includes a port (e.g. host:2096)
    if (host.includes(":")) {
      return fetch(request) // Let request go to origin server unmodified
    }

    const url = new URL(request.url)
    const target = `https://name/${url.pathname}${url.search}`

    const modifiedRequest = new Request(target, {
      method: request.method,
      headers: request.headers,
      body: request.body,
      redirect: "follow"
    })

    return fetch(modifiedRequest)
  }
}
