# The Bond - Event Management Platform

**Live Site:** [https://www.thebond.lu/](https://www.thebond.lu/)

A modern event management platform built with Next.js 15, TypeScript, and Firebase.

## 🚀 Tech Stack

- **Frontend:** Next.js 15 with App Router, TypeScript, Tailwind CSS
- **Backend:** Firebase (Auth, Firestore, Cloud Functions)
- **Payments:** Stripe integration with embedded checkout
- **Email:** SendGrid for transactional communications
- **Testing:** Vitest (unit), Playwright (e2e)
- **Deployment:** Vercel

## ✨ Key Features

- **Event Management:** Create, manage, and register for events
- **Payment Processing:** Integrated Stripe checkout for paid events
- **Membership Applications:** Multi-step application process with admin approval workflow
- **Authentication:** Secure Firebase Auth with role-based access control
- **Email Automation:** Automated notifications and confirmations via SendGrid
- **Responsive Design:** Mobile-first approach with Tailwind CSS
- **Admin Dashboard:** Comprehensive admin interface for event management

## 🏗️ Architecture Highlights

- **Server Components:** Leveraging Next.js 15 App Router for optimal performance
- **Type Safety:** Full TypeScript implementation with Zod schema validation
- **Security:** Firebase security rules and middleware-based route protection
- **Payment Flow:** Dual registration system (free/paid events) with Stripe webhooks
- **Testing:** Comprehensive test coverage with unit and e2e testing
- **Real-time Data:** Firestore integration for live updates

## 🛠️ Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run tests
pnpm test

# Build for production
pnpm build
```

## 📊 Performance & Quality

- **Type-safe:** Full TypeScript coverage
- **Tested:** Unit and e2e test suites
- **Accessible:** WCAG compliance considerations
- **SEO Optimized:** Server-side rendering and metadata management
- **Performance:** Optimized with Next.js best practices

## 🌐 Deployment

The application is deployed on Vercel with automatic CI/CD integration.