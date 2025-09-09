'use client'

import React, { useState } from 'react'
import { ShoppingCart, Plus, Minus, Trash2, CreditCard, DollarSign, Receipt, Search, X, Calculator, Percent } from 'lucide-react'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  stock: number
  barcode?: string
}

interface POSCartPanelProps {
  cartItems: CartItem[]
  onUpdateQuantity: (id: string, quantity: number) => void
  onRemoveItem: (id: string) => void
  onClearCart: () => void
  subtotal: number
  tax: number
  total: number
}

export default function POSCartPanel({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  subtotal,
  tax,
  total
}: POSCartPanelProps) {
  const [cartSearchQuery, setCartSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [discount, setDiscount] = useState(0)
  const [serviceCharge, setServiceCharge] = useState(0)

  const handleProcessSale = () => {
    if (cartItems.length === 0) return

    // Here you would integrate with your sales API
    alert(`Sale processed successfully!\nTotal: $${total.toFixed(2)}`)
    
    // Clear cart after sale
    onClearCart()
  }


  // Filter cart items based on search query
  const filteredCartItems = cartItems.filter(item =>
    item.name.toLowerCase().includes(cartSearchQuery.toLowerCase())
  )

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Compact Cart Header */}
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Cart</h2>
            <div className="text-sm text-gray-500">
              Total items: <span className="font-bold text-gray-900">{cartItems.length}</span>
            </div>
          </div>
          
          {/* Action Icons */}
          {cartItems.length > 0 && (
            <div className="flex items-center gap-2">
              {/* Search Toggle */}
              <button
                onClick={() => setShowSearch(!showSearch)}
                className={`p-2 rounded-lg transition-colors ${
                  showSearch 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'bg-gray-100 text-gray-600 hover:text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Search size={18} />
              </button>
              
              {/* Discount */}
              <button
                className="p-2 rounded-lg transition-colors bg-gray-100 text-gray-600 hover:text-gray-700 hover:bg-gray-200"
                title="Apply Discount"
              >
                <Percent size={18} />
              </button>
            </div>
          )}
        </div>

        {/* Collapsible Search Bar */}
        {showSearch && cartItems.length > 0 && (
          <div className="relative mt-3">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <Search size={16} />
            </div>
            <input
              type="text"
              placeholder="Search cart items..."
              value={cartSearchQuery}
              onChange={(e) => setCartSearchQuery(e.target.value)}
              className="w-full h-9 pl-10 pr-3 bg-gray-50 border border-gray-200 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400
                text-sm text-gray-900 placeholder-gray-500"
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto">
        {cartItems.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <div className="text-gray-500 font-medium">Cart is empty</div>
              <div className="text-sm text-gray-400 mt-1">Add products to start a sale</div>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {filteredCartItems.map((item) => (
              <div key={item.id} className="px-4 py-2">
                {/* Line 1: Quantity + Product Name + Unit Price */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-sm font-bold text-gray-900">
                      {item.quantity}x
                    </span>
                    <span className="font-medium text-gray-900 text-sm truncate">
                      {item.name.split(' ').slice(0, 3).join(' ')}{item.name.split(' ').length > 3 ? '...' : ''}
                    </span>
                  </div>
                  <span className="text-sm text-gray-600 font-medium ml-2">
                    ${item.price.toFixed(2)}
                  </span>
                </div>

                {/* Line 2: Quantity Controls + Total + Delete */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded flex items-center justify-center
                        transition-colors"
                    >
                      <Minus size={12} />
                    </button>
                    <span className="w-8 text-center text-sm font-medium text-gray-900">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      disabled={item.quantity >= item.stock}
                      className="w-7 h-7 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded flex items-center justify-center
                        transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus size={12} />
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-base font-semibold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-red-600 hover:text-red-700 bg-red-50 hover:bg-red-100 p-1.5 rounded-lg transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Stock Warning (if needed) */}
                {item.quantity >= item.stock && (
                  <div className="text-xs text-amber-600 mt-1">
                    Maximum stock reached
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Checkout Section */}
      {cartItems.length > 0 && (
        <div className="border-t border-gray-200 bg-gray-50">
          {/* Totals */}
          <div className="p-3 space-y-1.5">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Discount:</span>
              <span className="font-medium text-gray-900">-${discount.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Service Charge:</span>
              <span className="font-medium text-gray-900">${serviceCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">VAT (5%):</span>
              <span className="font-medium text-gray-900">${((subtotal - discount + serviceCharge) * 0.05).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-bold border-t border-gray-200 pt-1.5">
              <span className="text-gray-900">Total:</span>
              <span className="text-gray-900">${(subtotal - discount + serviceCharge + ((subtotal - discount + serviceCharge) * 0.05)).toFixed(2)}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-3 flex items-center gap-2">
            {/* Clear Button */}
            <button
              onClick={onClearCart}
              className="p-2.5 text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
              title="Clear Cart"
            >
              <X size={18} />
            </button>
            
            {/* Calculator Button */}
            <button
              className="p-2.5 text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              title="Calculator (Coming Soon)"
            >
              <Calculator size={18} />
            </button>
            
            {/* Process Sale Button */}
            <button
              onClick={handleProcessSale}
              className="flex-1 h-10 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors text-sm ml-2"
            >
              <div className="flex items-center justify-center gap-2">
                <Receipt size={16} />
                Process Sale
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
