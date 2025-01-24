export async function handleNewOrder(talabatOrder: any) {
  try {
    // Create order in your system
    const order = await prisma.order.create({
      data: {
        source: 'talabat',
        sourceOrderId: talabatOrder.id,
        status: 'pending',
        items: formatTalabatItems(talabatOrder.items),
        customerDetails: {
          name: talabatOrder.customer.name,
          phone: talabatOrder.customer.phone,
          address: talabatOrder.delivery_address
        },
        payment: {
          method: talabatOrder.payment_method,
          status: talabatOrder.payment_status
        }
      }
    })

    // Send to kitchen display system
    await notifyKDS(order)

    // Send confirmation to customer
    await sendOrderConfirmation(order)

  } catch (error) {
    console.error('Failed to process Talabat order:', error)
  }
} 