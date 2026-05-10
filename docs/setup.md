# EGSOM Platform Setup Guide

## Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

## Local Development Setup

1. **Install Dependencies**
   Run the following command in the project root:
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the root directory based on `.env.example`.
   If `.env.example` is not present, create `.env` and add:
   ```env
   # Database (SQLite for dev, replace with PostgreSQL/MySQL connection string for production)
   DATABASE_URL="file:./dev.db"
   
   # JWT Secret for Authentication
   JWT_SECRET="your-super-secret-key-change-this-in-production"
   
   # SMTP Configuration for Contact Form
   SMTP_HOST="smtp.ethereal.email"
   SMTP_PORT="587"
   SMTP_USER="your-email"
   SMTP_PASS="your-password"
   ```

3. **Database Initialization & Seeding**
   Initialize the Prisma database and seed it with the default admin user:
   ```bash
   npx prisma db push
   npx prisma generate
   npx tsx database/seed.ts
   ```
   *Default Admin Login:*
   - Email: `admin@egsom.org`
   - Password: `admin123`

4. **Run the Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at [http://localhost:3000](http://localhost:3000).

## Testing

Run the automated API test suite using:
```bash
npx tsx tests/api.test.ts
```
*Note: Make sure the local development server is running before executing tests.*

## Deployment

This project is optimized for deployment on Vercel. 
The Vercel deployment configuration is defined in `deploy/vercel.json`. It automatically builds Next.js and runs Prisma migrations (`npx prisma db push`).

**Important Production Notes:**
1. Do NOT use SQLite in production on serverless platforms like Vercel. You must configure a connection string for a persistent database like PostgreSQL, MySQL, or Neon in the `DATABASE_URL` environment variable within your Vercel project settings.
2. Update the `JWT_SECRET` environment variable to a strong, securely generated string.
3. Replace the Ethereal Email credentials with a real SMTP server (e.g., SendGrid, AWS SES, or Gmail) to enable contact form deliveries.
