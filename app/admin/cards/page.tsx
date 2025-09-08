'use client'

import { useState } from 'react'
import DashboardHeader from '@/components/admin/DashboardHeader'
import { 
  Heart,
  Share,
  BookmarkSimple,
  DotsThreeVertical,
  Star,
  Eye,
  ChatCircle,
  TrendUp,
  Users,
  ShoppingCart,
  MapPin,
  Phone,
  Envelope,
  Globe,
  X,
  Warning,
  Info,
  CheckCircle,
  XCircle
} from 'phosphor-react'

export default function CardsPage() {
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({})

  const toggleLike = (id: string) => {
    setLiked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleBookmark = (id: string) => {
    setBookmarked(prev => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <DashboardHeader 
          title="Card Components" 
          subtitle="Beautiful and versatile card designs for various use cases"
        />
      </div>
      
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Basic Cards */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Basic Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Simple Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Simple Card</h3>
                <p className="text-gray-600">This is a basic card with minimal styling. Perfect for displaying simple content and information.</p>
              </div>

              {/* Card with Header */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-32"></div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Card with Header</h3>
                  <p className="text-gray-600">This card includes a colorful header section that makes it more visually appealing.</p>
                </div>
              </div>

              {/* Card with Footer */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Card with Footer</h3>
                  <p className="text-gray-600 mb-4">This card has a footer section with action buttons.</p>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <div className="flex justify-end space-x-2">
                    <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors">Cancel</button>
                    <button className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Save</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Cards */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Product Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {['product1', 'product2', 'product3', 'product4'].map((id, index) => (
                <div key={id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="relative">
                    <div className={`h-48 bg-gradient-to-br ${
                      index === 0 ? 'from-pink-400 to-red-500' :
                      index === 1 ? 'from-blue-400 to-indigo-500' :
                      index === 2 ? 'from-green-400 to-teal-500' :
                      'from-purple-400 to-pink-500'
                    }`}></div>
                    <button 
                      onClick={() => toggleLike(id)}
                      className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
                    >
                      <Heart 
                        size={20} 
                        className={liked[id] ? 'text-red-500 fill-current' : 'text-gray-600'} 
                      />
                    </button>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">Product {index + 1}</h3>
                    <p className="text-sm text-gray-600 mb-3">Beautiful product description that explains the key features.</p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900">${(29.99 + index * 10).toFixed(2)}</span>
                      <button className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Statistics Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Revenue Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <TrendUp size={24} className="text-green-600" />
                  </div>
                  <span className="text-sm text-green-600 font-medium">+12.5%</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">$24,500</h3>
                <p className="text-sm text-gray-600">Total Revenue</p>
              </div>

              {/* Users Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Users size={24} className="text-blue-600" />
                  </div>
                  <span className="text-sm text-blue-600 font-medium">+8.2%</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">1,429</h3>
                <p className="text-sm text-gray-600">Active Users</p>
              </div>

              {/* Orders Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <ShoppingCart size={24} className="text-purple-600" />
                  </div>
                  <span className="text-sm text-purple-600 font-medium">+15.3%</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">892</h3>
                <p className="text-sm text-gray-600">Total Orders</p>
              </div>

              {/* Conversion Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Star size={24} className="text-orange-600" />
                  </div>
                  <span className="text-sm text-red-600 font-medium">-2.1%</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">3.2%</h3>
                <p className="text-sm text-gray-600">Conversion Rate</p>
              </div>
            </div>
          </div>

          {/* Profile Cards */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Profile Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Team Member Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-white text-xl font-semibold">JD</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">John Doe</h3>
                <p className="text-sm text-gray-600 mb-4">Senior Developer</p>
                <div className="flex justify-center space-x-2">
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                    <Envelope size={20} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                    <Phone size={20} />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                    <Globe size={20} />
                  </button>
                </div>
              </div>

              {/* Contact Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center mr-3">
                    <span className="text-white font-semibold">SA</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Sarah Anderson</h3>
                    <p className="text-sm text-gray-600">Product Manager</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Envelope size={16} className="mr-2" />
                    sarah@company.com
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Phone size={16} className="mr-2" />
                    +1 (555) 123-4567
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin size={16} className="mr-2" />
                    San Francisco, CA
                  </div>
                </div>
              </div>

              {/* Social Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-red-500 rounded-full flex items-center justify-center mr-3">
                      <span className="text-white text-sm font-semibold">MJ</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Mike Johnson</h3>
                      <p className="text-xs text-gray-600">2 hours ago</p>
                    </div>
                  </div>
                  <button className="p-1 text-gray-400 hover:text-gray-600">
                    <DotsThreeVertical size={20} />
                  </button>
                </div>
                <p className="text-gray-700 mb-4">Just finished working on the new dashboard design. Really excited about the user experience improvements!</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center hover:text-red-500 transition-colors">
                      <Heart size={16} className="mr-1" />
                      24
                    </button>
                    <button className="flex items-center hover:text-blue-500 transition-colors">
                      <ChatCircle size={16} className="mr-1" />
                      8
                    </button>
                    <button className="flex items-center hover:text-green-500 transition-colors">
                      <Share size={16} className="mr-1" />
                      Share
                    </button>
                  </div>
                  <button className="hover:text-blue-500 transition-colors">
                    <BookmarkSimple size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Alert Cards */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Alert Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Success Alert */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <CheckCircle size={20} className="text-green-600" />
                  </div>
                  <div className="ml-3 flex-1">
                    <h3 className="text-sm font-medium text-green-800">Success!</h3>
                    <p className="text-sm text-green-700 mt-1">Your changes have been saved successfully.</p>
                  </div>
                  <button className="flex-shrink-0 ml-4">
                    <X size={16} className="text-green-600 hover:text-green-800" />
                  </button>
                </div>
              </div>

              {/* Error Alert */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <XCircle size={20} className="text-red-600" />
                  </div>
                  <div className="ml-3 flex-1">
                    <h3 className="text-sm font-medium text-red-800">Error!</h3>
                    <p className="text-sm text-red-700 mt-1">There was an error processing your request. Please try again.</p>
                  </div>
                  <button className="flex-shrink-0 ml-4">
                    <X size={16} className="text-red-600 hover:text-red-800" />
                  </button>
                </div>
              </div>

              {/* Warning Alert */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Warning size={20} className="text-yellow-600" />
                  </div>
                  <div className="ml-3 flex-1">
                    <h3 className="text-sm font-medium text-yellow-800">Warning!</h3>
                    <p className="text-sm text-yellow-700 mt-1">Your subscription will expire in 3 days. Please renew to continue using the service.</p>
                  </div>
                  <button className="flex-shrink-0 ml-4">
                    <X size={16} className="text-yellow-600 hover:text-yellow-800" />
                  </button>
                </div>
              </div>

              {/* Info Alert */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <Info size={20} className="text-blue-600" />
                  </div>
                  <div className="ml-3 flex-1">
                    <h3 className="text-sm font-medium text-blue-800">Information</h3>
                    <p className="text-sm text-blue-700 mt-1">New features have been added to your dashboard. Check them out!</p>
                  </div>
                  <button className="flex-shrink-0 ml-4">
                    <X size={16} className="text-blue-600 hover:text-blue-800" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Cards */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">Interactive Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Hover Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg mb-4 flex items-center justify-center">
                  <Eye size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Hover Effect</h3>
                <p className="text-gray-600">This card has a hover effect with scale and shadow animation.</p>
              </div>

              {/* Click Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg active:scale-95 transition-all duration-200 cursor-pointer">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-lg mb-4 flex items-center justify-center">
                  <ChatCircle size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Click Effect</h3>
                <p className="text-gray-600">This card has a click effect with scale animation.</p>
              </div>

              {/* Toggle Card */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                    <Star size={24} className="text-white" />
                  </div>
                  <button 
                    onClick={() => toggleBookmark('toggle-card')}
                    className={`p-2 rounded-lg transition-colors ${
                      bookmarked['toggle-card'] 
                        ? 'bg-blue-100 text-blue-600' 
                        : 'bg-gray-100 text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <BookmarkSimple size={20} className={bookmarked['toggle-card'] ? 'fill-current' : ''} />
                  </button>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Toggle State</h3>
                <p className="text-gray-600">This card has a bookmark toggle functionality.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}