# Portfolio Website TODO

## Database & Schema
- [x] Create Drizzle schema with Profile, Project, Skill, Contact tables
- [x] Set up MySQL/TiDB database connection
- [x] Run migrations and seed initial data

## Public Pages
- [x] Home page with hero section, tagline, CTA buttons
- [x] About page with professional summary, CV download
- [x] Projects page with grid layout, filter by category, project cards
- [x] Skills page with categorized skills (Frontend, Backend, Databases, DevOps, AI)
- [x] Contact page with form validation and success message

## Admin Dashboard
- [x] Dashboard authentication (Manus OAuth + password-based admin gate)
- [x] Profile Settings section (name, title, tagline, summary, social links)
- [x] Manage Skills section (add/edit/delete with categorization)
- [x] Manage Projects section (CRUD operations)
- [x] Responsive admin interface

## API Routes (tRPC)
- [x] portfolio.profile.get - fetch profile data
- [x] portfolio.profile.update - update profile data
- [x] portfolio.projects.list - fetch all projects
- [x] portfolio.projects.get - fetch single project
- [x] portfolio.projects.create - create project
- [x] portfolio.projects.update - update project
- [x] portfolio.projects.delete - delete project
- [x] portfolio.skills.list - fetch all skills
- [x] portfolio.skills.byCategory - fetch skills by category
- [x] portfolio.skills.create - create skill
- [x] portfolio.skills.update - update skill
- [x] portfolio.skills.delete - delete skill
- [x] portfolio.contact.submit - submit contact form
- [x] portfolio.contact.list - fetch contact messages (admin)
- [x] portfolio.contact.markAsRead - mark message as read (admin)

## Features
- [x] Email notifications on contact form submission (via Manus notifyOwner)
- [x] Responsive design (mobile + desktop)
- [x] SEO-friendly meta tags and titles
- [x] Form validation and error handling
- [x] Database persistence with Drizzle ORM
- [x] tRPC type-safe API

## Components
- [x] Navbar with navigation
- [x] Footer with social links
- [x] ProjectCard component
- [x] SkillBadge component
- [x] ContactForm component
- [x] Dashboard admin interface

## Testing & Deployment
- [x] Write vitest tests for API routes
- [x] Test contact form validation
- [x] All tests passing (5 tests)
- [x] Create checkpoint
- [x] Provide setup instructions
