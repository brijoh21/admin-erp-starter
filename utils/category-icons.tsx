import { Pizza, Salad, Soup, UtensilsCrossed, Coffee, IceCream, Wine, Clock } from 'lucide-react'

export function getCategoryIcon(category: string) {
  const iconClass = "w-6 h-6 text-gray-700"
  const categoryMap: { [key: string]: JSX.Element } = {
    'Hot Appetizers': <Pizza className={iconClass} />,
    'Salads & Cold Appetizers': <Salad className={iconClass} />,
    'Soups': <Soup className={iconClass} />,
    'Main Courses': <UtensilsCrossed className={iconClass} />,
    'Grill': <Coffee className={iconClass} />,
    'Pies': <Pizza className={iconClass} />,
    'Side Dish': <Salad className={iconClass} />,
    'Rolls': <Pizza className={iconClass} />,
    'Appetizers': <Pizza className={iconClass} />,
    'Desserts': <IceCream className={iconClass} />,
    'Drinks': <Wine className={iconClass} />,
    'Bread': <Pizza className={iconClass} />,
    'Business Lunch': <UtensilsCrossed className={iconClass} />,
    'Kids Lunch': <UtensilsCrossed className={iconClass} />,
    'Pre-Order': <Clock className={iconClass} />
  }
  
  return categoryMap[category] || <UtensilsCrossed className={iconClass} />
} 