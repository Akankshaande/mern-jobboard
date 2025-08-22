# Advanced Job Board Application (Seeded)

This version includes seeded sample jobs and user accounts so visitors immediately see jobs (like Naukri-style portals).

## Features
- Seeded sample jobs and accounts (seed script)
- User authentication (register/login) with roles: user, company, admin
- Companies can post jobs; users can search and apply with resume upload
- Multer-based resume uploads stored in backend /uploads
- Admin panel to manage jobs and view applications (raw endpoint)
- Filters: search, type, location, tags
- Frontend shows featured jobs on the homepage and job snippets

## Quick start

```bash
unzip job-board-advanced-seeded.zip
cd job-board-advanced-seeded/backend
cp .env.example .env
npm install
npm run seed   # creates sample accounts and jobs
npm run dev

# In new terminal:
cd ../frontend
npm install
npm run dev
```

Seeded accounts:
- Admin: admin@demo.com / admin123
- Company: hr@acme.com / company123
- User: john@demo.com / user123

Open http://localhost:3000 to view the portal with seeded jobs.
