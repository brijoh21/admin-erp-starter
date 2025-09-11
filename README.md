# 🚀 Admin ERP Starter

A complete, modern ERP admin dashboard built with Next.js 15, TypeScript, and Supabase. Perfect for businesses looking to manage products, inventory, sales, purchases, and more with a beautiful, responsive interface.

## ✨ Features

### 🏢 Core ERP Modules
- **📊 Dashboard** - Analytics, charts, and key metrics
- **📦 Products** - Complete product management with variants
- **📋 Inventory** - Stock tracking and adjustments
- **🛒 Sales** - Point of Sale (POS) and sales management
- **📥 Purchases** - Purchase orders and supplier management
- **👥 Users** - User management with role-based access
- **🏷️ Categories & Brands** - Product organization
- **🌍 Multi-language** - Full translation support

### 🎨 Modern UI/UX
- **Responsive Design** - Works on all devices
- **Dark/Light Mode** - Customizable themes
- **Beautiful Charts** - Interactive data visualization
- **Real-time Updates** - Live data synchronization
- **Intuitive Navigation** - Easy-to-use interface

### 🔐 Security & Authentication
- **Supabase Auth** - Secure user authentication
- **Role-based Access** - Admin, Cashier, and custom roles
- **Row Level Security** - Database-level security
- **Session Management** - Auto-logout after inactivity

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Supabase account
- Git

### 1. Clone the Repository
```bash
git clone https://github.com/brijoh21/admin-erp-starter.git
cd admin-erp-starter
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Set Up Supabase
1. Create a new Supabase project
2. Get your project URL and service role key
3. Run the automated installation:

```bash
# One command setup!
node install.js https://your-project.supabase.co your-service-role-key your-database-password
```

### 4. Configure Environment
Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 5. Start Development
```bash
npm run dev
```

Visit `http://localhost:3000/admin/login`

## 🔑 Default Login Credentials

After installation, use these credentials:

**Admin Account:**
- Email: `super@admin.com`
- Password: `admin123`

**Cashier Account:**
- Email: `cashier@user.com`
- Password: `cashier123`

## 📁 Project Structure

```
admin-erp-starter/
├── app/                    # Next.js app directory
│   ├── admin/             # Admin pages
│   │   ├── dashboard/     # Dashboard page
│   │   ├── products/      # Product management
│   │   ├── inventory/     # Inventory tracking
│   │   ├── sales/         # Sales & POS
│   │   └── ...           # Other modules
│   └── api/               # API routes
├── components/            # React components
│   ├── admin/            # Admin-specific components
│   ├── ui/               # Reusable UI components
│   └── common/           # Shared components
├── lib/                  # Utilities and configurations
├── types/                # TypeScript type definitions
├── install.js            # Automated database setup
├── complete_database_schema.sql  # Database schema
└── INSTALLATION.md       # Detailed installation guide
```

## 🛠️ Technology Stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Styling:** Tailwind CSS
- **UI Components:** Custom components with Tremor
- **Charts:** Chart.js & Recharts
- **Icons:** Lucide React & Phosphor Icons

## 📊 Database Schema

The system includes 17+ tables with complete relationships:

- **Users & Authentication** - User management and roles
- **Products** - Products, variants, categories, brands
- **Inventory** - Stock tracking and adjustments
- **Sales** - Sales transactions and items
- **Purchases** - Purchase orders and suppliers
- **Languages** - Multi-language support
- **And more...**

## 🔧 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run install-db   # Run database installation
```

## 📖 Documentation

- [Installation Guide](INSTALLATION.md) - Detailed setup instructions
- [API Documentation](docs/api.md) - API endpoints reference
- [Component Library](docs/components.md) - UI components guide

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation:** Check the [Installation Guide](INSTALLATION.md)
- **Issues:** [GitHub Issues](https://github.com/brijoh21/admin-erp-starter/issues)
- **Email:** [Your Email]

## 🎯 Roadmap

- [ ] Mobile app integration
- [ ] Advanced reporting
- [ ] API integrations
- [ ] Multi-tenant support
- [ ] Advanced analytics

---

**Built with ❤️ for modern businesses**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)