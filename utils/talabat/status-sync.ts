export async function syncOrderStatus(orderId: string, status: string) {
  try {
    // Update local order
    await prisma.order.update({
      where: { id: orderId },
      data: { status }
    })

    // Sync with Talabat
    await updateTalabatOrderStatus(orderId, mapStatusToTalabat(status))

  } catch (error) {
    console.error('Status sync failed:', error)
  }
} 