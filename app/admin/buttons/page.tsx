'use client'

import { useState } from 'react'
import DashboardHeader from '@/components/admin/DashboardHeader'
import { 
  Play, 
  Pause, 
  Heart, 
  Download, 
  Share, 
  Plus, 
  Trash, 
  PencilSimple, 
  Check,
  X,
  ArrowRight,
  Star
} from 'phosphor-react'

interface ButtonVariant {
  name: string
  className: string
  description: string
}

const buttonVariants: ButtonVariant[] = [
  {
    name: 'Primary',
    className: 'bg-blue-600 hover:bg-blue-700 text-white',
    description: 'Main action button'
  },
  {
    name: 'Secondary',
    className: 'bg-gray-200 hover:bg-gray-300 text-gray-800',
    description: 'Secondary actions'
  },
  {
    name: 'Success',
    className: 'bg-green-600 hover:bg-green-700 text-white',
    description: 'Success states'
  },
  {
    name: 'Danger',
    className: 'bg-red-600 hover:bg-red-700 text-white',
    description: 'Destructive actions'
  },
  {
    name: 'Warning',
    className: 'bg-yellow-500 hover:bg-yellow-600 text-white',
    description: 'Warning states'
  },
  {
    name: 'Outline',
    className: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white bg-transparent',
    description: 'Outlined style'
  }
]

const buttonSizes = [
  { name: 'Small', className: 'px-3 py-1.5 text-sm' },
  { name: 'Medium', className: 'px-4 py-2 text-base' },
  { name: 'Large', className: 'px-6 py-3 text-lg' }
]

export default function ButtonsPage() {
  const [loading, setLoading] = useState(false)
  const [liked, setLiked] = useState(false)

  const handleAsyncAction = async () => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <DashboardHeader 
          title="Button Components" 
          subtitle="Interactive button elements with various styles and states"
        />
      </div>
      
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Basic Button Variants */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Button Variants</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {buttonVariants.map((variant) => (
                <div key={variant.name} className="space-y-3">
                  <div className="flex flex-col space-y-2">
                    <h3 className="font-medium text-gray-700">{variant.name}</h3>
                    <p className="text-sm text-gray-500">{variant.description}</p>
                  </div>
                  <button
                    className={`${variant.className} px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md`}
                  >
                    {variant.name} Button
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Button Sizes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Button Sizes</h2>
            <div className="flex flex-wrap items-center gap-4">
              {buttonSizes.map((size) => (
                <button
                  key={size.name}
                  className={`${size.className} bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md`}
                >
                  {size.name}
                </button>
              ))}
            </div>
          </div>

          {/* Icon Buttons */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Icon Buttons</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              <button className="flex items-center justify-center w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all duration-200 transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md">
                <Play size={20} weight="fill" />
              </button>
              <button className="flex items-center justify-center w-12 h-12 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-all duration-200 transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md">
                <Pause size={20} weight="fill" />
              </button>
              <button 
                onClick={() => setLiked(!liked)}
                className={`flex items-center justify-center w-12 h-12 ${liked ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-200 hover:bg-gray-300'} text-white rounded-lg transition-all duration-200 transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md`}
              >
                <Heart size={20} weight={liked ? 'fill' : 'regular'} className={liked ? 'text-white' : 'text-gray-600'} />
              </button>
              <button className="flex items-center justify-center w-12 h-12 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all duration-200 transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md">
                <Download size={20} weight="bold" />
              </button>
              <button className="flex items-center justify-center w-12 h-12 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all duration-200 transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md">
                <Share size={20} weight="bold" />
              </button>
              <button className="flex items-center justify-center w-12 h-12 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-all duration-200 transform hover:scale-110 active:scale-95 shadow-sm hover:shadow-md">
                <Plus size={20} weight="bold" />
              </button>
            </div>
          </div>

          {/* Button with Icons and Text */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Buttons with Icons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md">
                <Plus size={18} weight="bold" />
                Add Item
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md">
                <Trash size={18} weight="bold" />
                Delete
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md">
                <PencilSimple size={18} weight="bold" />
                Edit
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md">
                <Check size={18} weight="bold" />
                Confirm
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md">
                <X size={18} weight="bold" />
                Cancel
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md">
                Continue
                <ArrowRight size={18} weight="bold" />
              </button>
            </div>
          </div>

          {/* Button States */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Button States</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <h3 className="font-medium text-gray-700">Normal</h3>
                <button className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md">
                  Normal Button
                </button>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium text-gray-700">Loading</h3>
                <button 
                  onClick={handleAsyncAction}
                  disabled={loading}
                  className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg font-medium transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-sm hover:shadow-md disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Loading...
                    </>
                  ) : (
                    'Click Me'
                  )}
                </button>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium text-gray-700">Disabled</h3>
                <button 
                  disabled
                  className="w-full px-4 py-2 bg-gray-300 text-gray-500 rounded-lg font-medium cursor-not-allowed"
                >
                  Disabled Button
                </button>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium text-gray-700">Active</h3>
                <button className="w-full px-4 py-2 bg-blue-700 text-white rounded-lg font-medium shadow-inner">
                  Active Button
                </button>
              </div>
            </div>
          </div>

          {/* Floating Action Buttons */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Floating Action Buttons</h2>
            <div className="flex flex-wrap gap-4">
              <button className="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 active:scale-95 flex items-center justify-center">
                <Plus size={24} weight="bold" />
              </button>
              <button className="w-14 h-14 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 active:scale-95 flex items-center justify-center">
                <Heart size={24} weight="bold" />
              </button>
              <button className="w-14 h-14 bg-green-600 hover:bg-green-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 active:scale-95 flex items-center justify-center">
                <Star size={24} weight="bold" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}