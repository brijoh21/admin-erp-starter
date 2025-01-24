export async function getNextOrderNumber(source: 'POS' | 'WEB' | 'ACC'): Promise<string> {
  try {
    const response = await fetch('/api/orders/next-number', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ source })
    })

    const data = await response.json()
    if (!data.success) {
      throw new Error(data.error || 'Failed to generate order number')
    }

    return data.orderNumber
  } catch (error) {
    console.error('Error generating order number:', error)
    throw error
  }
} 