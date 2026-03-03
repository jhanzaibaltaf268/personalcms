# Personal CMS

A modern, WordPress-like content management system built with **Next.js 14**, **Supabase**, and **Vanilla CSS**.

## Features

- 🎨 **Premium Dark Admin Dashboard** — Stats, sidebar navigation, responsive design
- ✏️ **Post Management** — Rich text editor, categories, SEO fields, draft/publish workflow
- 📄 **Page Management** — Static pages with custom sort order
- 📁 **Categories** — Create, edit, delete with slugs
- 🖼️ **Media Library** — Drag-and-drop upload, image grid, copy URL
- ⚙️ **Site Settings** — Title, description, social links
- 🌐 **Public Blog** — Homepage, blog listing with pagination, single post pages
- 🔐 **Authentication** — Supabase Auth with protected admin routes
- 📱 **Responsive** — Mobile-first design with hamburger menu
- 🔍 **SEO** — Dynamic meta tags, Open Graph, semantic HTML

## Quick Start

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd CMS
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to **SQL Editor** and paste the contents of `supabase-schema.sql` — click **Run**
4. Go to **Authentication > Users** and create a new user (this will be your admin account)
5. Go to **Settings > API** and copy your **Project URL** and **anon public key**

### 3. Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run Locally

```bash
npm run dev
```

- Public site: [http://localhost:3000](http://localhost:3000)
- Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin)

## Deploy to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial CMS setup"
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **Import Project** and select your GitHub repo
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Click **Deploy**

### 3. Add Collaborators

On GitHub, go to **Settings > Collaborators** and invite team members. Every PR will get a preview deployment URL on Vercel.

## Project Structure

```
src/
├── app/
│   ├── layout.js            # Root layout
│   ├── page.js              # Public homepage
│   ├── blog/
│   │   ├── page.js          # Blog listing
│   │   └── [slug]/page.js   # Single post
│   ├── [slug]/page.js       # Dynamic pages
│   ├── admin/
│   │   ├── layout.js        # Admin layout + sidebar
│   │   ├── page.js          # Dashboard
│   │   ├── login/page.js    # Login
│   │   ├── posts/           # Posts CRUD
│   │   ├── pages/           # Pages CRUD
│   │   ├── categories/      # Categories
│   │   ├── media/           # Media library
│   │   └── settings/        # Site settings
│   ├── api/                 # API routes
│   └── globals.css          # Design system
├── lib/supabase/            # Supabase client
└── middleware.js             # Auth middleware
```

## Tech Stack

- **Next.js 14** — React framework with App Router
- **Supabase** — PostgreSQL database, auth, file storage
- **Vanilla CSS** — Custom design system with CSS variables
- **Vercel** — Hosting with auto-deploy

## License

MIT
