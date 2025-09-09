# 🚀 Complete ERP Installation Guide

This guide will help you install the complete ERP system in your Supabase project with **zero manual steps**!

## 📋 Prerequisites

- Node.js 16+ installed
- A fresh Supabase project
- Your Supabase credentials

## 🔑 Getting Your Credentials

1. **Go to your Supabase project dashboard**
2. **Settings → API → Project API keys**
   - Copy the **service_role** key (⚠️ not the anon key)
3. **Settings → Database**
   - Copy the **database password**

## 🚀 Quick Installation

```bash
# Install dependencies (if not already installed)
npm install

# Run installation
node install.js https://your-project.supabase.co your-service-role-key your-database-password

# Or use npm script
npm run install-db https://your-project.supabase.co your-service-role-key your-database-password
```

## ✅ What Gets Created Automatically

- **📊 17 Database Tables** - Complete ERP structure
- **👤 2 Auth Users** - Ready to login
- **👥 2 Public Users** - With proper roles
- **🗄️ 4 Storage Buckets** - For file uploads
- **🔒 33 RLS Policies** - Complete security
- **⚡ 36 Indexes** - Performance optimized
- **🔄 13 Triggers** - Auto-updating timestamps
- **👁️ 2 Views** - Business intelligence
- **🌍 4 Languages** - Multi-language support
- **🎭 5 User Roles** - Permission system
- **📝 15 Translations** - UI translations

## 🔑 Default Login Credentials

After installation, you can login with:

**Super Admin:**
- Email: `super@admin.com`
- Password: `admin123`

**Cashier:**
- Email: `cashier@user.com`
- Password: `cashier123`

## 🎯 Installation Process

The script automatically:

1. **Creates all database tables** with relationships
2. **Sets up Row Level Security** policies
3. **Creates storage buckets** for file uploads
4. **Creates auth users** programmatically
5. **Populates initial data** (languages, roles, translations)
6. **Sets up triggers and functions**
7. **Verifies everything** was created successfully

## 🔧 Troubleshooting

### Common Issues

**"password authentication failed"**
- Make sure you're using the correct database password
- Check that your Supabase project is active

**"relation already exists"**
- This is normal if you've run the script before
- The script handles duplicates gracefully

**"storage policies failed"**
- This is expected - storage policies have Supabase limitations
- Buckets are created and ready for use
- You can create policies manually in Supabase Dashboard if needed

### Getting Help

If you encounter issues:

1. **Check your credentials** are correct
2. **Ensure your Supabase project** is fresh/empty
3. **Verify Node.js version** is 16+
4. **Check the console output** for specific error messages

## 🎉 Success!

Once the installation completes, you'll see:

```
🎉 INSTALLATION COMPLETE!

✅ What was created:
   📊 17 database tables
   👤 2 auth users (super@admin.com, cashier@user.com)
   👥 2 public users with roles
   🗄️  4 storage buckets for file uploads
   🔒 33 RLS security policies

🚀 Your ERP system is ready to use!
```

## 📁 Essential Files

- `complete_database_schema.sql` - The main SQL schema
- `install.js` - Complete installation script
- `INSTALLATION.md` - This installation guide

## 🔄 Re-running Installation

The scripts are **idempotent** - you can run them multiple times safely. They will:
- Skip existing objects
- Update data as needed
- Never break your existing setup

## 🎯 Next Steps

After installation:

1. **Update your .env.local** with the new database credentials
2. **Start your application** - everything is ready!
3. **Login with the default credentials** to test
4. **Create additional users** as needed
5. **Upload files** to the storage buckets

---

**🎉 Congratulations! Your ERP system is now fully installed and ready to use!**
