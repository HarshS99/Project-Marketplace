# 🏪 AI Project Marketplace Platform

A full-stack, production-ready marketplace where clients browse AI/software projects, submit requests, and communicate with developers. Features admin dashboard for project & user management.

---

## 🚀 Tech Stack

| Layer      | Technology                              |
|------------|------------------------------------------|
| **Frontend**   | React 19 + Vite, Tailwind CSS, React Router, Axios |
| **Backend**    | Node.js, Express.js                     |
| **Database**   | MongoDB (Atlas)                         |
| **Auth**       | JWT + bcryptjs                          |
| **AI Feature** | OpenAI API (with mock fallback)         |
| **Deployment** | Vercel (FE), Render (BE), MongoDB Atlas |

---

## 📁 Project Structure

```
Project-Marketplace/
├── client/                      # React frontend (Vite)
│   ├── src/
│   │   ├── components/          # Reusable UI (Navbar, Cards, Modals)
│   │   ├── context/             # AuthContext for state management
│   │   ├── pages/               # Public pages + Admin dashboard
│   │   ├── services/            # API service layer (Axios)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── server/                      # Express backend API
    ├── config/                  # Database connection setup
    ├── controllers/             # Business logic for routes
    ├── middleware/              # Auth & authorization
    ├── models/                  # MongoDB schemas
    ├── routes/                  # API endpoints
    ├── server.js                # Express app entry point
    ├── seed.js                  # Database seeding script
    └── package.json
```

---

## ✨ Key Features

- 🔐 **User Authentication** - JWT-based login/register with role-based access (User/Admin)
- 📋 **Project Marketplace** - Browse and filter AI/software projects
- 💬 **Project Requests** - Users submit custom requests, admins manage/respond
- 📧 **Contact System** - Contact form with email notifications
- 🤖 **AI Generator** - Generate project descriptions using OpenAI API
- 👨‍💼 **Admin Dashboard** - Manage projects, users, requests, and contacts
- 🎨 **Responsive Design** - Mobile-first UI with Tailwind CSS
- 🔒 **Protected Routes** - Admin-only and authenticated endpoints

---

## ⚙️ Setup Instructions

### Prerequisites
- **Node.js** v18+ and npm
- **MongoDB Atlas** account (free tier available) or local MongoDB
- **OpenAI API key** (optional, for AI features)

---

### 1️⃣ Clone & Install Dependencies

```bash
git clone <repository-url>
cd Project-Marketplace

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

---

### 2️⃣ Environment Variables

#### Server Setup (`.env` in `/server` folder)
```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key
OPENAI_API_KEY=sk-...
PORT=5000
NODE_ENV=development
```

#### Client Setup (`.env` in `/client` folder)
```env
VITE_API_URL=http://localhost:5000/api
```

---

### 3️⃣ Run Development Servers

#### Terminal 1 - Backend (Server)
```bash
cd server
npm run dev    # Starts on http://localhost:5000
```

#### Terminal 2 - Frontend (Client)
```bash
cd client
npm run dev    # Starts on http://localhost:5173
```

---

### 4️⃣ Seed Database (Optional)
```bash
cd server
npm run seed   # Populates sample projects, users, and contacts
```

---

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/user` | Get current user (protected) |

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/:id` | Get project details |
| POST | `/api/projects` | Create project (admin) |
| PUT | `/api/projects/:id` | Update project (admin) |
| DELETE | `/api/projects/:id` | Delete project (admin) |

### Requests
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/requests` | Get all requests (admin) |
| POST | `/api/requests` | Submit project request |
| PUT | `/api/requests/:id` | Update request (admin) |
| DELETE | `/api/requests/:id` | Delete request |

### Contacts
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/contacts` | Get all contacts (admin) |
| POST | `/api/contacts` | Submit contact form |
| DELETE | `/api/contacts/:id` | Delete contact (admin) |

### AI Features
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/generate` | Generate project description |

---

## 🔐 Authentication & Authorization

- **JWT Tokens** stored in localStorage on client
- **Protected Routes** require valid token in `Authorization: Bearer <token>`
- **Admin Routes** restricted via `adminOnly` middleware
- **Role-based Access Control** (User vs Admin)

---

## 📦 Deployment

### Frontend (Vercel)
```bash
cd client
npm run build   # Creates dist/ folder
```
Then connect your GitHub repo to Vercel dashboard. Add env variables in Vercel settings.

### Backend (Render or Railway)
1. Push code to GitHub
2. Connect repo to Render/Railway
3. Set environment variables
4. Deploy

### Database (MongoDB Atlas)
1. Create free cluster
2. Set connection string in `.env`
3. Whitelist IPs in Network Access

---

## 🛠️ Available Scripts

### Client
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

### Server
```bash
npm run dev      # Start with nodemon (auto-reload)
npm start        # Start production server
npm run seed     # Seed database
```

---

## 📝 Project Details

**Version:** 1.0.0  
**Author:** Your Name  
**License:** ISC

---

## 🤝 Contributing

Feel free to fork, modify, and submit pull requests. Make sure to:
1. Test locally before committing
2. Follow existing code structure
3. Update `.env` with your credentials

---

## ⚡ Troubleshooting

### Port Already in Use?
```bash
# Kill process on port 5000
lsof -i :5000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill process on port 5173
lsof -i :5173 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### MongoDB Connection Failed?
- Check connection string in `.env`
- Verify IP whitelist in MongoDB Atlas
- Ensure database user has correct permissions

### CORS Issues?
- Backend should have CORS enabled in `server.js`
- Check `VITE_API_URL` in client `.env`

---

## 📞 Support

For issues or questions, open a GitHub issue or contact the development team.

Happy coding! 🚀

```bash
git clone <your-repo-url>
cd Project-Marketplace
```

---

### 2. Backend Setup

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/ai-marketplace
JWT_SECRET=your_super_secret_key
OPENAI_API_KEY=sk-...         # Optional — mock fallback used if not set
CLIENT_URL=http://localhost:5173
```

Install dependencies and seed the database:

```bash
npm install
npm run seed     # Creates admin + sample user + 8 projects
npm run dev      # Starts on http://localhost:5000
```

**Demo credentials** (after seeding):
| Role  | Email                    | Password  |
|-------|--------------------------|-----------|
| Admin | admin@marketplace.com    | Admin@123 |
| User  | user@marketplace.com     | User@123  |

---

### 3. Frontend Setup

```bash
cd ../client
cp .env.example .env
```

Edit `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

```bash
npm install
npm run dev      # Starts on http://localhost:5173
```

---

## 🔑 API Endpoints

### Auth
| Method | Endpoint               | Access    |
|--------|------------------------|-----------|
| POST   | `/api/auth/register`   | Public    |
| POST   | `/api/auth/login`      | Public    |
| GET    | `/api/auth/me`         | Protected |
| GET    | `/api/auth/users`      | Admin     |

### Projects
| Method | Endpoint               | Access    |
|--------|------------------------|-----------|
| GET    | `/api/projects`        | Public    |
| GET    | `/api/projects/:id`    | Public    |
| POST   | `/api/projects`        | Admin     |
| PUT    | `/api/projects/:id`    | Admin     |
| DELETE | `/api/projects/:id`    | Admin     |

### Requests
| Method | Endpoint               | Access    |
|--------|------------------------|-----------|
| POST   | `/api/requests`        | Protected |
| GET    | `/api/requests`        | Admin     |
| GET    | `/api/requests/my`     | Protected |
| PUT    | `/api/requests/:id`    | Admin     |

### Contact & AI
| Method | Endpoint                    | Access    |
|--------|-----------------------------|-----------|
| POST   | `/api/contact`              | Public    |
| GET    | `/api/contact`              | Admin     |
| POST   | `/api/ai/generate-idea`     | Protected |

---

## 🌐 Deployment

### Backend → Render

1. Push `server/` code to GitHub
2. Create a new **Web Service** on [render.com](https://render.com)
3. Set **Root Directory** to `server`
4. **Build Command**: `npm install`
5. **Start Command**: `node server.js`
6. Add all environment variables from `server/.env`

### Frontend → Vercel

1. Push `client/` code to GitHub
2. Import repository on [vercel.com](https://vercel.com)
3. Set **Root Directory** to `client`
4. Add environment variable: `VITE_API_URL=https://your-render-app.onrender.com/api`
5. Deploy

### Database → MongoDB Atlas

1. Create a free cluster at [mongodb.com/atlas](https://mongodb.com/atlas)
2. Add your IP to the **Network Access** whitelist (`0.0.0.0/0` for Render)
3. Create a **database user** and copy the connection string to `MONGO_URI`

---

## ✨ Features

- **Authentication** — JWT registration, login, logout, protected routes
- **Role-based access** — User and Admin roles
- **Marketplace** — Browse, search, and filter AI/software projects
- **Project Detail** — Full info page with "Request This Project" CTA
- **Project Requests** — Submit requirements with budget + deadline; track status
- **Admin Dashboard** — Manage projects (CRUD), view requests, users, and messages
- **Contact System** — Public contact form with admin inbox
- **AI Idea Generator** — OpenAI-powered project idea suggestions (with mock fallback)
- **Responsive Design** — Dark, glassmorphism UI with animations

---

## 📄 License

MIT
