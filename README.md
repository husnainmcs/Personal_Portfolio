# Portfolio Website with Admin Dashboard

A modern, full-stack portfolio website with an admin dashboard for managing projects, skills, and profile content.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Vite
- **Backend**: Express.js, tRPC
- **Database**: MySQL with Drizzle ORM
- **UI Components**: Radix UI, Lucide Icons

## Features

### Public Website
- **Home**: Hero section, stats, featured projects
- **Projects**: Filterable project grid with tech stack tags
- **Skills**: Progress bars organized by category
- **About**: Professional summary, CV download
- **Contact**: Contact form with validation

### Admin Dashboard (`/dashboard`)
- **Profile Settings**: Edit name, title, tagline, summary, social links, CV URL
- **Projects Management**: Add/delete projects with GitHub/Live URLs
- **Skills Management**: Add/delete skills with proficiency levels
- **Messages**: View contact form submissions

### Additional Features
- Dark/Light mode toggle
- Mobile responsive navigation
- Form validation
- Toast notifications

## Setup Instructions

### Prerequisites
- Node.js 18+
- MySQL database (local or cloud like PlanetScale/Railway)
- pnpm package manager

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Configure Environment
Edit the `.env` file with your database credentials:

```env
# MySQL Connection String
DATABASE_URL=mysql://root:password@localhost:3306/portfolio

# JWT Secret (change in production)
JWT_SECRET=your-secret-key

# Server Port
PORT=3000
```

### 3. Setup Database
Run the database migrations:
```bash
pnpm db:push
```

### 4. Seed Demo Data (Optional)
Populate the database with demo projects and skills:
```bash
pnpm db:seed
```

### 5. Run Development Server
```bash
pnpm dev
```

The app will be available at `http://localhost:3000`

## Dashboard Access

Navigate to `/dashboard` and enter the admin password: `admin123`

You can change this password in [Dashboard.tsx:99](client/src/pages/Dashboard.tsx#L99)

## Project Structure

```
portfolio-website/
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── contexts/      # React contexts (Theme)
│   │   └── lib/           # Utilities (tRPC client)
├── server/                 # Backend Express server
│   ├── _core/             # Core server setup
│   ├── db.ts              # Database queries
│   ├── portfolio.router.ts # API routes
│   └── seed.ts            # Seed data script
├── drizzle/               # Database schema
└── .env                   # Environment variables
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server (Windows) |
| `pnpm dev:unix` | Start development server (Mac/Linux) |
| `pnpm build` | Build for production |
| `pnpm start` | Run production build |
| `pnpm db:push` | Run database migrations |
| `pnpm db:seed` | Seed demo data |
| `pnpm check` | TypeScript type check |

## Customization

### Change Theme Colors
Edit `client/src/index.css` to modify the color palette.

### Change Admin Password
Edit the password check in `client/src/pages/Dashboard.tsx` line 99.

### Add More Skill Categories
Edit the `SKILL_CATEGORIES` array in `client/src/pages/Dashboard.tsx`.

---

Built with Manus AI, enhanced for standalone use.
