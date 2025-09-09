'use client'

import { useState } from 'react'
import { Eye, Edit, Trash2 } from 'lucide-react'
import Table from '@/components/common/Table'
import { Badge } from '@/components/ui/Badge'
// Avatar component is already included in the Table component

// Generate 25 realistic sales data entries
const salesData = [
  {
    id: 'SR-001',
    product: 'MacBook Pro 16"',
    customer: { name: 'John Smith', email: 'john.smith@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20businessman%20portrait%20headshot&image_size=square' },
    amount: 2499.99,
    vat: 374.99,
    paymentMethod: 'Credit Card',
    status: 'Paid',
    date: '2024-01-15',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-002',
    product: 'iPhone 15 Pro',
    customer: { name: 'Sarah Johnson', email: 'sarah.j@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20businesswoman%20portrait%20headshot&image_size=square' },
    amount: 1199.99,
    vat: 179.99,
    paymentMethod: 'PayPal',
    status: 'Paid',
    date: '2024-01-16',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-003',
    product: 'Dell XPS 13',
    customer: { name: 'Mike Wilson', email: 'mike.wilson@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=young%20professional%20man%20portrait%20headshot&image_size=square' },
    amount: 1299.99,
    vat: 194.99,
    paymentMethod: 'Bank Transfer',
    status: 'Pending',
    date: '2024-01-17',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-004',
    product: 'iPad Air',
    customer: { name: 'Emily Davis', email: 'emily.davis@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20woman%20portrait%20headshot&image_size=square' },
    amount: 599.99,
    vat: 89.99,
    paymentMethod: 'Credit Card',
    status: 'Paid',
    date: '2024-01-18',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-005',
    product: 'Samsung Galaxy S24',
    customer: { name: 'David Brown', email: 'david.brown@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=business%20executive%20man%20portrait%20headshot&image_size=square' },
    amount: 899.99,
    vat: 134.99,
    paymentMethod: 'Stripe',
    status: 'Overdue',
    date: '2024-01-19',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-006',
    product: 'Microsoft Surface Pro',
    customer: { name: 'Lisa Anderson', email: 'lisa.anderson@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20businesswoman%20portrait%20headshot&image_size=square' },
    amount: 1099.99,
    vat: 164.99,
    paymentMethod: 'PayPal',
    status: 'Paid',
    date: '2024-01-20',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-007',
    product: 'AirPods Pro',
    customer: { name: 'Robert Taylor', email: 'robert.taylor@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=middle%20aged%20businessman%20portrait%20headshot&image_size=square' },
    amount: 249.99,
    vat: 37.49,
    paymentMethod: 'Credit Card',
    status: 'Paid',
    date: '2024-01-21',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-008',
    product: 'HP Spectre x360',
    customer: { name: 'Jennifer White', email: 'jennifer.white@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20woman%20executive%20portrait%20headshot&image_size=square' },
    amount: 1399.99,
    vat: 209.99,
    paymentMethod: 'Bank Transfer',
    status: 'Pending',
    date: '2024-01-22',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-009',
    product: 'Google Pixel 8',
    customer: { name: 'Christopher Lee', email: 'chris.lee@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=young%20professional%20man%20portrait%20headshot&image_size=square' },
    amount: 699.99,
    vat: 104.99,
    paymentMethod: 'Stripe',
    status: 'Paid',
    date: '2024-01-23',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-010',
    product: 'MacBook Air M2',
    customer: { name: 'Amanda Garcia', email: 'amanda.garcia@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20businesswoman%20portrait%20headshot&image_size=square' },
    amount: 1199.99,
    vat: 179.99,
    paymentMethod: 'Credit Card',
    status: 'Paid',
    date: '2024-01-24',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-011',
    product: 'Sony WH-1000XM5',
    customer: { name: 'Daniel Martinez', email: 'daniel.martinez@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=business%20professional%20man%20portrait%20headshot&image_size=square' },
    amount: 399.99,
    vat: 59.99,
    paymentMethod: 'PayPal',
    status: 'Overdue',
    date: '2024-01-25',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-012',
    product: 'Nintendo Switch OLED',
    customer: { name: 'Michelle Rodriguez', email: 'michelle.rodriguez@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20woman%20portrait%20headshot&image_size=square' },
    amount: 349.99,
    vat: 52.49,
    paymentMethod: 'Credit Card',
    status: 'Paid',
    date: '2024-01-26',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-013',
    product: 'Lenovo ThinkPad X1',
    customer: { name: 'Kevin Thompson', email: 'kevin.thompson@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=business%20executive%20man%20portrait%20headshot&image_size=square' },
    amount: 1599.99,
    vat: 239.99,
    paymentMethod: 'Bank Transfer',
    status: 'Pending',
    date: '2024-01-27',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-014',
    product: 'Apple Watch Series 9',
    customer: { name: 'Rachel Clark', email: 'rachel.clark@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20businesswoman%20portrait%20headshot&image_size=square' },
    amount: 429.99,
    vat: 64.49,
    paymentMethod: 'Stripe',
    status: 'Paid',
    date: '2024-01-28',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-015',
    product: 'Surface Laptop 5',
    customer: { name: 'Brian Lewis', email: 'brian.lewis@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=young%20professional%20man%20portrait%20headshot&image_size=square' },
    amount: 1299.99,
    vat: 194.99,
    paymentMethod: 'Credit Card',
    status: 'Paid',
    date: '2024-01-29',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-016',
    product: 'OnePlus 12',
    customer: { name: 'Nicole Walker', email: 'nicole.walker@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20woman%20portrait%20headshot&image_size=square' },
    amount: 799.99,
    vat: 119.99,
    paymentMethod: 'PayPal',
    status: 'Overdue',
    date: '2024-01-30',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-017',
    product: 'Asus ROG Zephyrus',
    customer: { name: 'Steven Hall', email: 'steven.hall@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=business%20professional%20man%20portrait%20headshot&image_size=square' },
    amount: 1899.99,
    vat: 284.99,
    paymentMethod: 'Bank Transfer',
    status: 'Pending',
    date: '2024-01-31',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-018',
    product: 'iPad Pro 12.9"',
    customer: { name: 'Karen Allen', email: 'karen.allen@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20businesswoman%20portrait%20headshot&image_size=square' },
    amount: 1099.99,
    vat: 164.99,
    paymentMethod: 'Credit Card',
    status: 'Paid',
    date: '2024-02-01',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-019',
    product: 'Bose QuietComfort',
    customer: { name: 'Mark Young', email: 'mark.young@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=middle%20aged%20businessman%20portrait%20headshot&image_size=square' },
    amount: 329.99,
    vat: 49.49,
    paymentMethod: 'Stripe',
    status: 'Paid',
    date: '2024-02-02',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-020',
    product: 'Alienware Aurora',
    customer: { name: 'Laura King', email: 'laura.king@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20woman%20executive%20portrait%20headshot&image_size=square' },
    amount: 2299.99,
    vat: 344.99,
    paymentMethod: 'PayPal',
    status: 'Pending',
    date: '2024-02-03',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-021',
    product: 'Tesla Model Y',
    customer: { name: 'James Wright', email: 'james.wright@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=business%20executive%20man%20portrait%20headshot&image_size=square' },
    amount: 52999.99,
    vat: 7949.99,
    paymentMethod: 'Bank Transfer',
    status: 'Paid',
    date: '2024-02-04',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-022',
    product: 'Canon EOS R5',
    customer: { name: 'Patricia Lopez', email: 'patricia.lopez@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20businesswoman%20portrait%20headshot&image_size=square' },
    amount: 3899.99,
    vat: 584.99,
    paymentMethod: 'Credit Card',
    status: 'Overdue',
    date: '2024-02-05',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-023',
    product: 'DJI Mavic 3',
    customer: { name: 'Thomas Hill', email: 'thomas.hill@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=young%20professional%20man%20portrait%20headshot&image_size=square' },
    amount: 2199.99,
    vat: 329.99,
    paymentMethod: 'Stripe',
    status: 'Paid',
    date: '2024-02-06',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-024',
    product: 'Meta Quest 3',
    customer: { name: 'Barbara Scott', email: 'barbara.scott@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20woman%20portrait%20headshot&image_size=square' },
    amount: 499.99,
    vat: 74.99,
    paymentMethod: 'PayPal',
    status: 'Paid',
    date: '2024-02-07',
    actions: ['view', 'edit', 'delete']
  },
  {
    id: 'SR-025',
    product: 'Steam Deck OLED',
    customer: { name: 'William Green', email: 'william.green@email.com', avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=business%20professional%20man%20portrait%20headshot&image_size=square' },
    amount: 649.99,
    vat: 97.49,
    paymentMethod: 'Credit Card',
    status: 'Pending',
    date: '2024-02-08',
    actions: ['view', 'edit', 'delete']
  }
]

// Define payment method variants for Badge component
const getPaymentMethodVariant = (method: string) => {
  switch (method.toLowerCase()) {
    case 'credit card':
      return 'default'
    case 'paypal':
      return 'secondary'
    case 'stripe':
      return 'outline'
    case 'bank transfer':
      return 'destructive'
    default:
      return 'default'
  }
}

// Define status variants for Badge component
const getStatusVariant = (status: string) => {
  switch (status.toLowerCase()) {
    case 'paid':
      return 'paid'
    case 'pending':
      return 'pending'
    case 'overdue':
      return 'unpaid'
    default:
      return 'default'
  }
}

// Define columns for the sales report table
const salesColumns = [
  {
    key: 'id',
    label: 'Sale ID',
    sortable: true
  },
  {
    key: 'product',
    label: 'Product',
    sortable: true
  },
  {
    key: 'customer',
    label: 'Customer',
    sortable: true,
    render: (customer: any) => (
      <div className="flex items-center gap-3">
        <Avatar className="h-8 w-8">
          <AvatarImage src={customer.avatar} alt={customer.name} />
          <AvatarFallback className="text-xs">
            {customer.name.split(' ').map((n: string) => n[0]).join('')}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <span className="font-medium text-sm">{customer.name}</span>
          <span className="text-xs text-gray-500">{customer.email}</span>
        </div>
      </div>
    )
  },
  {
    key: 'amount',
    label: 'Amount',
    sortable: true,
    render: (amount: number) => (
      <span className="font-semibold">${amount.toLocaleString()}</span>
    )
  },
  {
    key: 'vat',
    label: 'VAT',
    sortable: true,
    render: (vat: number) => (
      <span className="text-gray-600">${vat.toLocaleString()}</span>
    )
  },
  {
    key: 'paymentMethod',
    label: 'Payment Method',
    sortable: true,
    render: (method: string) => (
      <Badge variant={getPaymentMethodVariant(method)}>
        {method}
      </Badge>
    )
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    render: (status: string) => (
      <Badge variant={getStatusVariant(status)}>
        {status}
      </Badge>
    )
  },
  {
    key: 'date',
    label: 'Date',
    sortable: true,
    render: (date: string) => (
      <span className="text-sm text-gray-600">
        {new Date(date).toLocaleDateString()}
      </span>
    )
  },
  {
    key: 'actions',
    label: 'Actions',
    sortable: false,
    render: () => (
      <div className="flex items-center gap-2">
        <button className="p-1 hover:bg-gray-100 rounded transition-colors">
          <Eye size={16} className="text-gray-600" />
        </button>
        <button className="p-1 hover:bg-gray-100 rounded transition-colors">
          <Edit size={16} className="text-gray-600" />
        </button>
        <button className="p-1 hover:bg-red-100 rounded transition-colors">
          <Trash2 size={16} className="text-red-600" />
        </button>
      </div>
    )
  }
]

export default function SalesReportPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Sales Report</h1>
        <p className="text-gray-600">Comprehensive overview of all sales transactions and customer data.</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900 mb-1">Sales Data</h2>
          <p className="text-sm text-gray-600">Manage and track all sales transactions with advanced filtering and export capabilities.</p>
        </div>
        
        <div className="p-6">
          <Table
            data={salesData}
            columns={salesColumns}
            searchable={true}
            filterable={true}
            exportable={true}
            pagination={true}
            itemsPerPage={10}
          />
        </div>
      </div>
    </div>
  )
}