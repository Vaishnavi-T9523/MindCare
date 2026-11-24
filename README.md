# MindCare – Mental Health Awareness & Helpline Directory (India)

**MindCare** is a modern, responsive, and community-focused public service web application designed to connect individuals across India with verified, reliable mental health support contacts, educational awareness resources, evidence-based self-help exercises, and immediate emergency information.

---

## 🌟 Key Features

1. **Verified Indian Helpline Directory**
   - Search across name, categories, languages, and keywords (e.g., *Tele-MANAS, Student Stress, Anxiety, Crisis*).
   - Filter by category, 24/7 availability, and toll-free numbers.
   - Verified official source links and exact audit timestamps (`Last Verified Date`).
   - Click-to-call links (`tel:`) for immediate mobile dialing.

2. **Official Emergency & Crisis Triage**
   - High-visibility emergency section distinguishing between immediate physical emergencies (Police, Ambulance: `112`) and mental health helplines (`14416`, `1800-599-0019`).
   - Step-by-step immediate personal safety plan.

3. **Interactive Self-Help & Relaxation Tools**
   - **Interactive 4-7-8 Breathing Guide**: Pulsing visual timer for Inhale (4s), Hold (7s), and Exhale (8s) cycles.
   - **Interactive 5-4-3-2-1 Sensory Grounding Tool**: Step-by-step sensory checklist to calm acute panic.
   - Guides on Sleep Hygiene, the STOP mindfulness technique, and routine reactivation.

4. **Mental Health Awareness Articles**
   - Psychoeducational articles breaking societal stigma in India.
   - **Interactive Myths vs. Facts** cards debunking mental illness misconceptions.

5. **Community Feedback System**
   - Safe, non-intrusive form for suggesting helpline updates or reporting outdated numbers.
   - Zero sensitive personal psychiatric data requested.

6. **Administrative Content Management System (CMS)**
   - Secure JWT and bcrypt-authenticated admin portal.
   - Add, edit, and delete helpline records with confirmation safety.
   - Periodic verification audit tracker highlighting records older than 90 days.
   - Manage awareness articles, self-help guides, and community feedback status.

---

## 🛠️ Technology Stack

- **Frontend**: React.js 18, React Router v6, Lucide React icons, Vite build tool.
- **Styling**: Modern, calming CSS design system (Soft Blue `#2B6CB0`, Lavender `#805AD5`, White `#FFFFFF`).
- **Backend**: Node.js & Express.js REST API with rate-limiting and Helmet security headers.
- **Database**: MongoDB (via Mongoose ODM) with fallback memory-server support.
- **Authentication**: JSON Web Tokens (JWT) + Bcrypt password hashing (12 salt rounds).

---

## 📋 Directory Structure

```
mindcare/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection & memory fallback
│   ├── controllers/              # Business logic & verification controllers
│   ├── models/                   # Mongoose schemas (Helpline, Article, etc.)
│   ├── routes/                   # REST API routes
│   ├── middleware/               # JWT Admin authentication middleware
│   ├── data/                     # Official Indian helpline seeds & runner
│   ├── .env                      # Local environment variables (gitignored)
│   ├── .env.example              # Template environment configuration
│   ├── package.json
│   └── server.js                 # Express server & static asset host
│
├── frontend/
│   ├── public/                   # Favicon and public assets
│   ├── src/
│   │   ├── components/           # Reusable UI (Navbar, Footer, HelplineCard, etc.)
│   │   ├── pages/                # 9 main pages (Home, Helplines, Admin, etc.)
│   │   ├── context/              # Authentication context provider
│   │   ├── services/             # API communication layer
│   │   ├── styles/               # Global design tokens and responsive CSS
│   │   ├── App.jsx               # Client router
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Installation & Local Setup

### 1. Prerequisites
- **Node.js** (v18+ or v22+)
- **MongoDB** (Local MongoDB Community Server or MongoDB Atlas cluster)

### 2. Clone Repository
```bash
git clone https://github.com/your-username/mindcare.git
cd mindcare
```

### 3. Backend Setup & Database Seeding
```bash
cd backend
npm install

# (Optional) Verify your .env configuration
cp .env.example .env

# Seed verified Indian helplines, articles, and admin account
npm run seed
```

### 4. Frontend Setup & Build
```bash
cd ../frontend
npm install

# Build production bundle for backend serving
npm run build
```

### 5. Running the Application

#### Option A: Unified Production Mode (Single Port 5000)
Run the backend server, which automatically serves the React production build:
```bash
cd ../backend
npm start
```
Open your browser at: **`http://localhost:5000`**

#### Option B: Independent Development Mode
- **Backend**: `cd backend && npm run dev` (Runs on `http://localhost:5000`)
- **Frontend**: `cd frontend && npm run dev` (Runs on `http://localhost:3000` with API proxy)

---

## 🔐 Default Administrator Credentials (Seeded)

- **Portal URL**: `http://localhost:5000/admin/login`
- **Email**: `admin@mindcare.org`
- **Password**: `MindCare@Admin2026!`

*(Note: Change this password immediately in production via the administrative settings or environment variables).*

---

## 🇮🇳 Verified Official Indian Helplines Included

1. **Tele-MANAS** (Ministry of Health & Family Welfare): `14416` / `1800-891-4416` (24/7 Toll-free)
2. **KIRAN Helpline** (DEPwD, Ministry of Social Justice): `1800-599-0019` (24/7 Toll-free)
3. **NIMHANS Psychosocial Helpline**: `080-46110007` (Premier National Institute)
4. **Vandrevala Foundation**: `9999 666 555` (24/7 Crisis Counseling)
5. **AASRA**: `+91-9820466726` (24/7 Suicide Prevention)
6. **Fortis National Mental Health Helpline**: `+91-8376804102` (24/7)
7. **Sneha India Suicide Prevention**: `044-24640050`
8. **iCall (Tata Institute of Social Sciences)**: `9152987821`
9. **National Emergency**: `112`
10. **Women Helpline**: `1091` / `181`
11. **Childline India**: `1098`

---

## 🛡️ Medical Disclaimer

*MindCare is an informational directory and educational platform. MindCare does not provide medical advice, psychiatric diagnosis, or emergency dispatch services. If you or someone you know is in immediate life-threatening physical danger, dial 112 or visit the nearest hospital emergency room.*

---

## 📄 License
This project is open-source under the MIT License for public service and community benefit.
