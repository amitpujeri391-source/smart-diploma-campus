# Smart Diploma Campus

A comprehensive full-stack EdTech platform for managing student attendance, marks, assignments, and parent communication.

## Features

### For Students
- View attendance records and analytics
- Track marks and exam results
- Submit assignments
- Access course materials
- Receive notifications
- AI-powered learning assistant

### For Teachers
- Mark attendance
- Record student marks
- Create and manage assignments
- View student analytics
- Send announcements
- Create exams and quizzes

### For Parents
- Monitor child's attendance
- View exam results and marks
- Receive email notifications about:
  - Absence alerts
  - Low attendance warnings
  - Low marks notifications
  - Assignment reminders
  - Exam results
  - College announcements
- View progress reports

### For Administrators
- Manage users (students, teachers, parents, admins)
- Configure colleges and departments
- Manage semesters and branches
- Create subjects
- Generate analytics and reports
- System configuration

## Technology Stack

### Frontend
- React 18 with Vite
- Tailwind CSS for styling
- Framer Motion for animations
- Axios for API calls
- React Router for navigation
- React Query for state management
- React Hot Toast for notifications

### Backend
- Node.js with Express.js
- Prisma ORM
- PostgreSQL
- JWT authentication
- Resend for email delivery
- Express middleware for security

### Database
- PostgreSQL
- Prisma schema with 25+ models
- Automatic migrations

## Installation

### Prerequisites
- Node.js 18+ (https://nodejs.org/)
- PostgreSQL 14+ (https://www.postgresql.org/)
- npm or yarn

### Step 1: Clone Repository
```bash
git clone https://github.com/amitpujeri391-source/smart-diploma-campus.git
cd smart-diploma-campus
```

### Step 2: Setup Backend
```bash
cd backend
npm install
cd ..
```

### Step 3: Setup Frontend
```bash
cd frontend
npm install
cd ..
```

### Step 4: PostgreSQL Setup

**Windows:**
1. Download PostgreSQL from https://www.postgresql.org/download/windows/
2. Install with default settings (remember the password you set for 'postgres' user)
3. Open pgAdmin or Command Prompt
4. Create database:
```sql
CREATE DATABASE smart_diploma_campus;
```

**Alternative (using Docker):**
```bash
docker run --name postgres-sdc -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres:14
```

### Step 5: Environment Configuration

1. Copy `.env.example` to `.env` in the `backend` folder:
```bash
cd backend
copy .env.example .env
```

2. Edit `backend/.env` with your settings:
```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://postgres:password@localhost:5432/smart_diploma_campus
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_EXPIRE=7d
RESEND_API_KEY=your_resend_api_key_here
EMAIL_FROM=noreply@smartdiploma.com
```

3. Frontend `.env` (already configured):
```bash
cd ..
cd frontend
copy .env.example .env
```

### Step 6: Database Setup

```bash
cd backend

# Run Prisma migrations
npx prisma migrate dev --name init

# Seed database with demo data
node scripts/seed.js
```

### Step 7: Resend Configuration (Optional but Recommended)

1. Sign up at https://resend.com
2. Get your API key from dashboard
3. Add to `backend/.env`:
```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
EMAIL_FROM=your-email@yourdomain.com
```

### Step 8: Start Backend

```bash
cd backend
npm run dev
```

Backend will start at `http://localhost:5000`

### Step 9: Start Frontend (in new terminal)

```bash
cd frontend
npm run dev
```

Frontend will start at `http://localhost:5173`

## Demo Accounts

After seeding the database, use these credentials:

### Student
- Email: `student@demo.com`
- Password: `Student@123`

### Teacher
- Email: `teacher@demo.com`
- Password: `Teacher@123`

### Parent
- Email: `parent@demo.com`
- Password: `Parent@123`

### Admin
- Email: `admin@demo.com`
- Password: `Admin@123`

⚠️ **IMPORTANT:** Change these passwords immediately in production!

## API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/logout` - Logout user

### Users
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users` - List users (admin only)
- `POST /api/users` - Create user (admin only)
- `PUT /api/users/:id` - Update user (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

### Attendance
- `POST /api/attendance` - Mark attendance (teacher only)
- `GET /api/attendance` - Get attendance records
- `PUT /api/attendance/:id` - Edit attendance (teacher only)
- `GET /api/attendance/student/:studentId` - Get student attendance
- `GET /api/attendance/analytics` - Get attendance analytics

### Marks
- `POST /api/marks` - Record marks (teacher only)
- `GET /api/marks` - Get marks
- `PUT /api/marks/:id` - Update marks (teacher only)
- `GET /api/marks/student/:studentId` - Get student marks

### Assignments
- `POST /api/assignments` - Create assignment (teacher only)
- `GET /api/assignments` - Get assignments
- `PUT /api/assignments/:id` - Update assignment (teacher only)
- `DELETE /api/assignments/:id` - Delete assignment (teacher only)
- `POST /api/submissions` - Submit assignment (student only)
- `GET /api/submissions` - Get submissions
- `PUT /api/submissions/:id/grade` - Grade submission (teacher only)

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark notification as read

### Emails
- `GET /api/emails` - Get email logs (admin only)
- `GET /api/emails/stats` - Get email statistics (admin only)

## Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
**Solution:** Ensure PostgreSQL is running:
- Windows: Check Services or use pgAdmin
- Docker: `docker ps` to verify container is running

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:**
```bash
# Kill process using port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Prisma Migration Error
```bash
# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

### Dependencies Issues
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Frontend not connecting to backend
- Check `VITE_API_BASE_URL` in `frontend/.env`
- Ensure backend is running on `http://localhost:5000`
- Check browser console for errors

## Project Structure

```
smart-diploma-campus/
├── backend/
│   ├── src/
│   │   ├── controllers/        # API endpoint handlers
│   │   ├── routes/             # API route definitions
│   │   ├── middleware/         # Custom middleware
│   │   ├── services/           # Business logic
│   │   ├── validators/         # Request validation
│   │   ├── utils/              # Utility functions
│   │   ├── config/             # Configuration
│   │   └── index.js            # Entry point
│   ├── prisma/
│   │   ├── schema.prisma       # Database schema
│   │   └── migrations/         # Database migrations
│   ├── scripts/
│   │   └── seed.js             # Database seeding
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/              # Page components
│   │   ├── services/           # API services
│   │   ├── hooks/              # Custom hooks
│   │   ├── context/            # React context
│   │   ├── utils/              # Utility functions
│   │   ├── styles/             # Global styles
│   │   ├── App.jsx             # Main app component
│   │   └── main.jsx            # Entry point
│   ├── .env.example
│   └── package.json
├── prisma/
│   └── schema.prisma           # Main schema (reference)
├── .gitignore
├── .env.example
└── README.md
```

## Email Integration (Resend)

The application automatically sends emails for:
- Student absence (to parents)
- Low attendance warning
- Low marks notification
- Assignment reminders
- Exam results
- College announcements
- Achievement notifications

All emails are logged in the `EmailLog` database table for auditing and resend capability.

## Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Role-based access control (RBAC)
- ✅ CORS protection
- ✅ Request validation and sanitization
- ✅ Rate limiting on auth endpoints
- ✅ Secure headers (helmet.js)
- ✅ Environment variable protection
- ✅ No secrets in frontend

## Performance

- Optimized database queries with Prisma
- Connection pooling
- Caching strategies
- Lazy loading components
- Image optimization
- Bundle size optimization

## Production Deployment

### Backend (Heroku/Railway/Render)
```bash
# Set environment variables in hosting dashboard
# Deploy
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
# Set environment variables
# Deploy
npm run build
# Upload dist folder to hosting
```

### Database (AWS RDS/Supabase)
- Use managed PostgreSQL service
- Update `DATABASE_URL` in backend
- Run migrations on production database

## Support & Issues

For issues and feature requests, please visit:
https://github.com/amitpujeri391-source/smart-diploma-campus/issues

## License

MIT License - see LICENSE file for details

## Contributing

Contributions welcome! Please fork and create a pull request.

---

**Last Updated:** August 2026
**Version:** 1.0.0
