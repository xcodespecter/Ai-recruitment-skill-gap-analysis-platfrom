# HireSense AI – AI Recruitment & Skill-Gap Analysis Platform

An AI-powered recruitment platform designed to help candidates understand their skills, identify skill gaps, and discover suitable job opportunities. The platform aims to make recruitment more efficient by connecting candidate skills with job requirements.

---

## 📌 About the Project

**HireSense AI** is a B.Tech Computer Science and Engineering final-year project.

The main goal is to develop an intelligent recruitment platform that analyses candidate resumes, evaluates their skills, identifies missing skills, and provides job recommendations based on their profiles.

The platform is intended for two types of users:

- **Candidates:** Create accounts, upload resumes, analyse skills, view skill gaps and explore suitable job opportunities.
- **Recruiters:** Review candidate profiles and identify candidates whose skills match job requirements.

## 🎯 Project Objectives

- Develop a user-friendly recruitment platform.
- Provide candidate registration and login.
- Allow candidates to upload resumes.
- Extract relevant skills from resumes.
- Analyse candidate skills using AI techniques.
- Identify missing skills according to job requirements.
- Calculate job and skill matching scores.
- Recommend suitable job opportunities.
- Help candidates improve their employability.

## ✨ Planned Features

| Feature | Description |
|---|---|
| User Authentication | Candidate registration and login |
| Resume Upload | Upload candidate resumes |
| Resume Analysis | Extract information and skills |
| Skill-Gap Analysis | Identify missing skills |
| AI Matching | Compare candidate skills with job requirements |
| Job Recommendations | Suggest suitable jobs |
| Candidate Dashboard | Display profile and analysis results |
| Recruiter Dashboard | View and evaluate candidate profiles |

*Note: These are the planned project features. Features will be implemented progressively.*

## 🛠️ Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 / Tailwind CSS | User interface styling |
| JavaScript | Frontend functionality |
| Node.js | Backend development |
| Express.js | Backend API |
| MySQL | Database |
| Python | AI and resume analysis |
| Git & GitHub | Version control and teamwork |

## 📂 Project Structure

### Current repository structure

```text
Ai-recruitment-skill-gap-analysis-platform/
│
├── README.md
├── index.html
├── login.html
├── register.html
├── style.css
└── script.js
```

### Planned project structure

As development progresses, we will organise the project into separate frontend and backend folders.

```text
Ai-recruitment-skill-gap-analysis-platform/
│
├── README.md
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── style.css
│   ├── script.js
│   │
│   └── js/
│       ├── auth.js
│       └── dashboard.js
│
├── backend/
│   ├── server.js
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── resumeRoutes.js
│   │   └── jobRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── uploads/
│
├── ai-engine/
│   ├── resume_parser.py
│   ├── skill_extractor.py
│   └── skill_matcher.py
│
└── database/
    └── schema.sql
```

The planned structure is a development target, not a claim that all these files currently exist.

## ⚙️ How to Run the Project

### 1. Clone the repository

Open your terminal and run:

```bash
git clone https://github.com/xcodespecter/Ai-recruitment-skill-gap-analysis-platform.git
```

### 2. Open the project

```bash
cd Ai-recruitment-skill-gap-analysis-platform
```

Open the folder in VS Code:

```bash
code .
```

### 3. Run the frontend

1. Open `index.html` in VS Code.
2. Install the Live Server extension if you haven't already.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

The frontend will open in your browser.

**Important:** The current frontend prototype may contain demonstration data. Real login, resume analysis, database storage and AI recommendations require the corresponding backend and AI modules to be implemented and connected.

## 👥 Team Responsibilities

This project is being developed by a team of four members.

| Member | Responsibility |
|---|---|
| Member A | Frontend development and UI/UX |
| Member B | Backend development, APIs and authentication |
| Member C | AI development and resume/skill extraction |
| Member D | Database, job matching, testing and documentation |

All members should communicate regularly and coordinate before integrating their code.

## 🔰 Git & GitHub Collaboration Guide

GitHub allows all team members to contribute to the same project without directly overwriting each other's work.

### Step 1: Install Git

Check whether Git is installed:

```bash
git --version
```

If it is not installed on Ubuntu:

```bash
sudo apt update
sudo apt install git
```

### Step 2: Configure Git

Run these commands once on your computer:

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Use the email associated with your GitHub account.

### Step 3: Clone the repository

Every team member should clone the same repository:

```bash
git clone https://github.com/xcodespecter/Ai-recruitment-skill-gap-analysis-platform.git
```

### Step 4: Create your own branch

Do not directly make changes to the `main` branch.

For example, Member A can create:

```bash
git checkout -b feature/frontend
```

Other examples:

```bash
git checkout -b feature/backend
```

```bash
git checkout -b feature/ai-resume-analysis
```

```bash
git checkout -b feature/database
```

Each member should use a separate branch for their work.

### Step 5: Add your work

After editing or creating your files, check the changes:

```bash
git status
```

Add your changes:

```bash
git add .
```

Save your work with a meaningful commit message:

```bash
git commit -m "Add candidate registration page"
```

Other examples:

```bash
git commit -m "Create login functionality"
```

```bash
git commit -m "Add resume analysis module"
```

```bash
git commit -m "Create MySQL database schema"
```

### Step 6: Push your changes to GitHub

```bash
git push -u origin feature/frontend
```

Replace `feature/frontend` with your own branch name.

### Step 7: Create a Pull Request

1. Open the GitHub repository.
2. Select **Pull requests**.
3. Click **New pull request**.
4. Select your branch as the source.
5. Select `main` as the destination.
6. Review the changed files.
7. Create the Pull Request.
8. Inform the team leader for review and approval.

After approval, the changes can be merged into `main`.

### Step 8: Get the latest project updates

Before starting new work, update your local main branch:

```bash
git checkout main
git pull origin main
```

Then update your feature branch:

```bash
git checkout feature/frontend
git merge main
```

Resolve any merge conflicts before pushing your updated work.

## 📋 Important Team Rules

1. Never directly push unfinished work to `main`.
2. Always create your own feature branch.
3. Pull the latest changes before starting new work.
4. Write meaningful commit messages.
5. Do not edit another member's module without informing them.
6. Test your code before creating a Pull Request.
7. Do not upload passwords, API keys, database credentials or `.env` files to GitHub.
8. Inform the team before making major changes to the project structure.
9. Review Pull Requests before merging.
10. Keep the README updated as features are completed.

## 🔄 Development Workflow

```text
Create Feature Branch
        |
        v
Write Your Code
        |
        v
Test Your Changes
        |
        v
Git Add & Commit
        |
        v
Push to GitHub
        |
        v
Create Pull Request
        |
        v
Team Review
        |
        v
Merge into Main
```

## 📈 Future Improvements

- Advanced AI-based resume analysis.
- More accurate skill extraction.
- Improved job recommendation algorithms.
- Recruiter and candidate dashboards.
- Skill improvement recommendations.
- Interview preparation suggestions.
- Admin panel and platform analytics.

## 🎓 Academic Project Information

**Project Title:** AI Recruitment & Skill-Gap Analysis Platform  
**Project Name:** HireSense AI  
**Project Type:** B.Tech CSE Final-Year Project  
**Team Size:** 4 Members  
**Development Duration:** 2 Months  

## 🤝 Contributions

Contributions from all team members are welcome.

Please follow the GitHub collaboration workflow described above before submitting your changes.

Every member's contribution should be reviewed and integrated into the main branch.

---

## 📄 License

This project is developed for academic and educational purposes.

---

**Built with teamwork, technology and innovation.**  
**HireSense AI – Connecting Skills with Opportunities.**
