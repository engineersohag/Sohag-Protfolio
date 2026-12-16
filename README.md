# 👋 Sohag Hosen – Full Stack Web Developer | Backend Engineer | AI Integration Specialist

<div align="center">

[![Portfolio](https://img.shields.io/badge/🌐_Portfolio-Visit_Now-0A66C2?style=for-the-badge)](https://sohag-dev.netlify.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Sohag_Hosen-0077B5?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/its-engineer-sohag/)
[![GitHub](https://img.shields.io/badge/GitHub-engineersohag-181717?style=for-the-badge&logo=github)](https://github.com/engineersohag)

</div>

---

## 🌐 Live Demo

- **SohagOps** (business site): **https://sohagops.com/**
- **Founder portfolio**: **https://sohagops.com/bd/**

Pushing to `main` builds both and deploys them to the cPanel docroot. See `docs/API_CONTRACT.md` for the future Laravel API.

---

# 📖 About

This repository contains the source code for my personal portfolio website.

I am **Sohag Hosen**, a passionate Full Stack Web Developer specializing in modern backend development with **PHP**, **Laravel**, **React.js**, **REST APIs**, and **AI-powered applications**.

This portfolio showcases my professional experience, technical skills, projects, achievements, and services in a clean, modern, and responsive interface.

---

# ✨ Features

- Responsive Modern Design
- Smooth Animations
- Interactive Hero Section
- About Me
- Technical Skills
- Featured Projects
- Professional Services
- Achievements & Certifications
- Contact Form
- Social Links
- Mobile Friendly
- SEO Optimized
- Fast Loading
- Clean UI/UX

---

# 🛠 Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript
- React.js
- Bootstrap 5
- Tailwind CSS
- SASS
- jQuery
- AJAX

## Backend

- PHP
- Laravel
- REST API

## Database

- MySQL
- PostgreSQL
- Firebase

## AI & Automation

- OpenAI API
- OCR Integration
- AI Automation
- Linux Cron Jobs

## Tools

- Git
- GitHub
- VS Code
- Postman
- Figma
- Netlify

---

# 💼 Services

### 🚀 Full Stack Web Development

Modern, scalable and secure web applications.

### 🤖 AI Integration

OpenAI API, AI Chatbots, OCR, Intelligent Automation.

### 🔗 REST API Development

Secure API Development & Third-party Integrations.

### ⚙ Laravel Backend Development

High-performance backend architecture with clean code.

### 🗄 Database Design

MySQL & PostgreSQL architecture and optimization.

### ☁ Deployment

Server deployment, hosting configuration and production support.

---

# 🚀 Featured Projects

## 🎓 SG ONLINE TUTOR

AI-powered Tuition Management Platform

**Tech**

- Laravel
- React.js
- OpenAI
- Stripe
- WhatsApp API
- Zoom API

---

## 🏆 ATHLETERATED

Sports Management Platform

**Tech**

- Laravel
- OCR
- Firebase
- Stripe
- PayPal

---

## 🛒 TIJARAH

Enterprise Business Management System

**Tech**

- Laravel
- MySQL
- Firebase
- DataTables

---

## 📺 ELOUISA

Movies & Live TV Streaming Platform

**Tech**

- Laravel
- REST API
- Bootstrap
- MySQL

---

# 🏆 Achievements

- 🥇 NSDA Government Certified Level-3
- 🥈 DUET TechFest Project Award
- 🎤 Best Speaker Award

---

# 📷 Website Preview

> Visit the live website:

## 🌍 https://sohag-dev.netlify.app/

---

# 📞 Contact

**Sohag Hosen**

📍 Dhaka, Bangladesh

📧 sohag.devmail@gmail.com

🌐 Portfolio

https://sohag-dev.netlify.app/

LinkedIn

https://www.linkedin.com/in/its-engineer-sohag/

GitHub

https://github.com/engineersohag

Facebook

https://www.facebook.com/programmer.sohaghosen

WhatsApp

https://wa.me/8801750965595

---

# ⭐ Why Hire Me?

✔ Clean Code

✔ Secure Architecture

✔ Scalable Applications

✔ AI Integrations

✔ REST API Expert

✔ Laravel Expert

✔ Database Optimization

✔ Performance Optimization

✔ Problem Solver

✔ Fast Communication

✔ Long-term Support

---

# 📄 License

This project is open-source and available under the MIT License.

---

<div align="center">

### ⭐ If you like this project, don't forget to star the repository!

Made with ❤️ by **Sohag Hosen**

🌐 https://sohag-dev.netlify.app/

</div>

---

# 🛠️ Development

```bash
npm install
npm run dev          # founder portfolio at http://localhost:5173
npm run dev:landing  # SohagOps landing at http://localhost:5174
npm test
npm run lint
npm run build        # landing → dist/, portfolio → dist/bd/, Apache rules → dist/.htaccess
npm run preview:site # serves both the way cPanel will, at http://127.0.0.1:4173
```

## Project structure (key parts)

| Path | Purpose |
| --- | --- |
| `public/projects.json` | Real production projects (do not edit casually; a test guards it) |
| `src/data/conceptProjects.js` | The 10 concept projects (always labelled as concepts) |
| `src/data/services.js`, `src/data/site.js` | Services, contact details, navigation |
| `src/Components/ConceptVisual/` | Original SVG illustrations for concept projects |
| `netlify/functions/contact.mjs` | Serverless contact endpoint (`POST /api/contact`) |
| `shared/contactValidation.js` | Validation rules shared by the form and the function |

# 📬 Contact form (Gmail SMTP)

Submissions go to `POST /api/contact`, a Netlify Function that validates the
input, applies spam protection (honeypot, minimum fill time, per-client rate
limiting, duplicate detection) and sends a formatted email via SMTP with
nodemailer. The visitor's address is used only as **Reply-To**; the sender is
always your authenticated mailbox. SMTP credentials exist only on the server and
are never included in the browser bundle.

### 1. Create a Gmail App Password (you do this yourself)

1. Sign in to **sohag.devmail@gmail.com** and open <https://myaccount.google.com/security>.
2. Under *How you sign in to Google*, turn on **2-Step Verification** if it is not already on.
3. Open <https://myaccount.google.com/apppasswords> (or search "App passwords" in your Google Account).
4. Enter a name such as `Portfolio contact form` and click **Create**.
5. Copy the 16-character password shown. You will not see it again. Never commit it or paste it into chats or code.

### 2. Add the variables in Netlify

Netlify dashboard → your site → **Site configuration → Environment variables → Add a variable**
(scope: *Functions*, or *All*). Mark `SMTP_PASSWORD` as a secret value.

| Variable | Value |
| --- | --- |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_SECURE` | `true` |
| `SMTP_USERNAME` | `sohag.devmail@gmail.com` |
| `SMTP_PASSWORD` | *your 16-character App Password* |
| `MAIL_FROM_NAME` | `Sohag Hosen` |
| `MAIL_FROM_ADDRESS` | `sohag.devmail@gmail.com` |
| `CONTACT_RECEIVER_EMAIL` | `sohag.devmail@gmail.com` |

Sender (`MAIL_FROM_*` / `SMTP_USERNAME`) and receiver (`CONTACT_RECEIVER_EMAIL`) are configured
independently. Never prefix these with `VITE_`, because Vite would then expose them to the browser.

### 3. Verify safely, then redeploy

Locally, copy `.env.example` to `.env` (git-ignored), add the App Password, and run:

```bash
node scripts/smtp-check.mjs              # logs in to Gmail only, sends nothing
node scripts/smtp-check.mjs --send-test  # sends ONE test email to CONTACT_RECEIVER_EMAIL
```

Then trigger a new Netlify deploy so the function picks up the variables, and submit the live form once.
Until the variables are set, the form fails safely: it shows a "temporarily unavailable" message with
email and WhatsApp alternatives and never a false success.

### Local test mode

Set `CONTACT_MOCK_MODE=true` in `.env` to validate submissions and render the
email **without sending it**. The form then shows a visible "test mode" notice.
Do not set this in production.

# 🎨 Brand assets

Logo sources live in `public/brand/` (`logo-mark.svg`, `logo-horizontal-light.svg`, `logo-horizontal-dark.svg`).
PNG icons, `favicon.ico` and `og-image.jpg` are rendered from them with headless Chrome:

```bash
node scripts/brand/render-brand.mjs   # set CHROME_PATH if Chrome is elsewhere
```
