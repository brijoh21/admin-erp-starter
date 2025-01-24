interface TalabatMenuItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  modifiers: any[]
  // ... other fields
}

export async function syncMenuToTalabat() {
  try {
    // Get menu items from your database
    const menuItems = await prisma.menuItem.findMany({
      include: {
        category: true,
        modifiers: true
      }
    })

    // Format for Talabat
    const talabatMenu = menuItems.map(formatMenuItem)

    // Send to Talabat API
    await updateTalabatMenu(talabatMenu)
  } catch (error) {
    console.error('Menu sync failed:', error)
  }
} 