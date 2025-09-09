# Sales ERP Admin System

This project has been transformed from a general admin template into a comprehensive Sales ERP (Enterprise Resource Planning) system.

## 🚀 Features

### Core Modules
- **Dashboard** - Overview of business metrics and activities
- **Products** - Complete inventory management with expiry tracking, stock levels, and pricing
- **Inventory** - Stock adjustments and tracking
- **POS Sales** - Point of sale system for retail transactions
- **Purchase Orders** - Procurement management with suppliers
- **Invoices** - Sales invoice generation and management
- **Reports** - Business analytics and reporting
- **Settings** - System configuration and user management

### Product Management Features
- SKU generation and management
- Stock level tracking with low-stock alerts
- Expiry date management with visual warnings
- Cost price vs selling price tracking
- Category and supplier organization
- Product status management (active/inactive)

## 🛢️ Database Schema

The system includes the following tables:

- **users** - User authentication and role management
- **products** - Product catalog with inventory details
- **customers** - Customer information management
- **suppliers** - Supplier contact and details
- **sales** - POS sales transactions
- **sale_items** - Individual items within sales
- **purchase_orders** - Purchase order management
- **purchase_order_items** - Items within purchase orders
- **inventory_adjustments** - Stock level adjustments tracking
- **user_sessions** - Session management for authentication

## 👥 User Roles & Authentication

### Default Users Created:
- **Super Admin**: `super@admin.com` / `admin123`
  - Full system access with all permissions
- **Cashier**: `cashier@user.com` / `cashier123`
  - Limited access to POS, products (read-only), and basic reports

### Permission System:
Each user has granular permissions for each module:
- **Read**: View data
- **Write**: Create and update data
- **Delete**: Remove data

## 🔧 Technical Setup

### Dependencies Added:
- `@supabase/supabase-js` - Database and authentication
- `bcrypt` - Password hashing
- All existing UI components and utilities

### Configuration:
Update `.env.local` with your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

### Development:
```bash
npm install
npm run dev
```

### Build:
```bash
npm run build
```

## 📊 Sample Data

The system includes sample data for testing:
- 6 products across different categories (Electronics, Dairy, Bakery, etc.)
- Suppliers and customers
- Various product types with different expiry scenarios

## 🎨 Design

The interface maintains complete design consistency with the reference envato-market project:
- Modern dashboard header with user profile dropdown
- Sidebar navigation with role-based menu items
- Responsive table components with pagination
- Modern form sidebars for data entry
- Badge components for status indicators
- Avatar components for user display

## 🚧 Future Enhancements

- Multi-language support (structure referenced from bhrms project)
- Advanced reporting with charts and analytics
- Barcode scanning for POS
- Advanced inventory management with reorder points
- Integration with payment gateways
- Mobile responsive POS interface
- Audit logging for all transactions

## 🔐 Security Features

- Bcrypt password hashing
- Session-based authentication with 30-minute timeout
- Role-based access control (RBAC)
- Database indexes for performance
- Input validation and sanitization

## 📱 Mobile & Responsive

The system is built with responsive design principles, ensuring proper functionality across:
- Desktop computers
- Tablets
- Mobile devices
- POS terminals

---

**Note**: Storage bucket for product images needs to be created manually in your Supabase dashboard under Storage section.
