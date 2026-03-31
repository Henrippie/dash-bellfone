export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    // Build query parameters
    const queryParams = new URLSearchParams()
    if (searchParams.has('accountId')) queryParams.append('accountId', searchParams.get('accountId')!)
    if (searchParams.has('status')) queryParams.append('status', searchParams.get('status')!)
    if (searchParams.has('minSpend')) queryParams.append('minSpend', searchParams.get('minSpend')!)
    if (searchParams.has('maxSpend')) queryParams.append('maxSpend', searchParams.get('maxSpend')!)
    if (searchParams.has('sortBy')) queryParams.append('sortBy', searchParams.get('sortBy')!)
    if (searchParams.has('order')) queryParams.append('order', searchParams.get('order')!)

    const backendUrl = `http://localhost:4000/api/integration/meta/campaigns-db${queryParams.toString() ? '?' + queryParams.toString() : ''}`

    const response = await fetch(backendUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error(`Backend error: ${response.status}`)
    }

    const data = await response.json()

    return Response.json(data, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET',
      },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return Response.json(
      { error: message },
      { status: 500 }
    )
  }
}
