# Finexa Capital Markets Website

A full-stack financial services platform built with **Next.js 14+**, **SQLite**, **Prisma**, and **Stripe**. Inspired by ice.com, this project includes complete user authentication, admin dashboard, Stripe subscription payments, and multi-language support for 20 languages.

## 🚀 Features

- ✅ **Next.js 14+ with App Router**
- ✅ **TailwindCSS** for modern, responsive design
- ✅ **SQLite Database** with Prisma ORM
- ✅ **User Authentication** with JWT & bcrypt
- ✅ **Admin Dashboard** with user management
- ✅ **Stripe Payment Integration** (3 subscription plans)
- ✅ **Multi-language Support** (20 languages)
- ✅ **Professional Financial UI/UX**
- ✅ **Secure Role-based Access Control**

## 📋 Tech Stack

- **Frontend**: Next.js 14+ (App Router), React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT, bcrypt
- **Payments**: Stripe Checkout
- **Internationalization**: next-intl
- **Deployment**: Ready for Vercel, Netlify, or any Node.js host

## 📦 Installation

1. **Clone or navigate to the project**:
   ```bash
   cd "d:\8 fresh websites\finexachmtg"
   ```

2. **Install dependencies** (already done):
   ```bash
   npm install
   ```

3. **Setup Environment Variables**:
   The `.env` file is already configured with:
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   STRIPE_SECRET_KEY="sk_test_..."
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
   NEXT_PUBLIC_APP_URL="http://localhost:3000"
   ```

4. **Initialize Database**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Create Admin User**:
   ```bash
   npm run create-admin
   ```
   
   **Admin Credentials**:
   - Email: `admin@finexachmtg.com`
   - Password: `@Abc123456`

6. **Run Development Server**:
   ```bash
   npm run dev
   ```

7. **Open Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Key Pages

### Public Pages
- `/` - Homepage
- `/markets` - Markets overview
- `/products` - Products & services
- `/insights` - Market insights & analysis
- `/pricing` - Subscription plans
- `/contact` - Contact form
- `/login` - User login
- `/signup` - User registration

### Authenticated Pages
- `/dashboard` - User dashboard (subscription status, billing history)

### Admin Pages
- `/admin/login` - Admin login (yellow themed)
- `/admin/dashboard` - Admin dashboard (user management, analytics)

## 💳 Pricing Plans

1. **Starter Plan** - $19/month
   - Basic market insights
   - Limited data access
   - Email support
   - Monthly reports

2. **Professional Plan** - $49/month (Most Popular)
   - Advanced analytics
   - Full data access
   - Email alerts
   - Priority support
   - Weekly reports
   - Custom dashboards

3. **Enterprise Plan** - $99/month
   - All Professional features
   - Priority support
   - Custom reports
   - Dedicated account manager
   - API access
   - White-label options

## 🌍 Supported Languages

English, Spanish, French, German, Italian, Portuguese, Dutch, Russian, Chinese, Japanese, Korean, Arabic, Hindi, Urdu, Turkish, Indonesian, Thai, Vietnamese, Polish, Swedish

## 🔐 Authentication

- **User Registration**: Email & password with bcrypt hashing
- **User Login**: JWT-based authentication with HTTP-only cookies
- **Admin Access**: Role-based access control
- **Protected Routes**: Automatic redirection for unauthorized access

## 👨‍💼 Admin Dashboard Features

- View all registered users
- Track subscriptions
- Monitor payment transactions
- Analytics cards (users, revenue, subscriptions)
- Recent activity logs
- User management

## 💰 Stripe Integration

- Secure Stripe Checkout
- Subscription management
- Payment history tracking
- Multiple pricing tiers
- Test mode enabled (use Stripe test cards)

### Test Cards for Stripe:
- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- Use any future date for expiry and any 3-digit CVC

## 🗄️ Database Schema

### User Table
- id, name, email, password (hashed)
- role (user/admin)
- createdAt, updatedAt

### Subscription Table
- userId, planName, planPrice, status
- stripeCustomerId, stripePriceId
- currentPeriodEnd, createdAt, updatedAt

### Payment Table
- userId, amount, currency, status
- stripePaymentId, stripeCheckoutId
- description, createdAt

### AdminLog Table
- action, details, adminId, createdAt

## 🛠️ Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Generate Prisma client
npx prisma generate

# Push database schema
npx prisma db push

# Open Prisma Studio (database GUI)
npx prisma studio
```

## 📝 Environment Variables

Update `.env` file before deployment:
- Change `JWT_SECRET` to a secure random string
- Update Stripe keys for production
- Set `NEXT_PUBLIC_APP_URL` to your domain

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
- Ensure Node.js 18+ is available
- Set all environment variables
- Run `npm run build` and `npm start`

## 📄 License

This project is created for demonstration purposes.

## 🤝 Support

For questions or issues, contact: support@finexachmtg.com

---

**Built with ❤️ using Next.js, Prisma, SQLite, and Stripe**
