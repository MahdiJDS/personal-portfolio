# 🌐 Mahdi Jahed | Personal Portfolio

<!-- <p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F172A,50:2563EB,100:06B6D4&height=220&section=header&text=Mahdi%20Jahed&fontSize=55&fontColor=FFFFFF&fontAlignY=38&desc=Frontend%20Developer%20%7C%20React%20%7C%20Next.js%20%7C%20TypeScript&descAlignY=60&descSize=17" alt="Mahdi Jahed Portfolio Banner" width="100%" />
</p> -->

<p align="center">
  <strong>A modern digital space to showcase my work, technical skills, and development journey.</strong>
</p>

<p align="center">
  <a href="https://mahdijds.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Portfolio-Visit%20Website-2563EB?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Portfolio" />
  </a>
  <a href="https://github.com/MahdiJDS">
    <img src="https://img.shields.io/badge/GitHub-MahdiJDS-181717?style=for-the-badge&logo=github" alt="GitHub Profile" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=flat-square&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-Styling-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Framer%20Motion-Animations-EC4899?style=flat-square" />
  <img src="https://img.shields.io/badge/Vercel-Deployment-000000?style=flat-square&logo=vercel&logoColor=white" />
</p>

---

## ✨ Overview

This repository contains my personal portfolio website — a responsive, interactive, and performance-conscious web experience built to present my development skills, selected projects, and professional background.

More than a collection of pages, this project reflects my approach to frontend engineering: building reusable interfaces, creating meaningful interactions, maintaining clean component structures, and considering performance, accessibility, and security throughout development.

**Designed with attention to detail. Built with modern web technologies. Continuously evolving.**

## 🚀 Live Demo

Explore the deployed application:

[**mahdijds.vercel.app**](https://mahdijds.vercel.app/)

## 🎯 Key Features

- **Responsive Interface** — Adaptable layouts and components across desktop, tablet, and mobile devices.
- **Reusable Architecture** — Modular React components with clear responsibilities and separation of concerns.
- **Motion & Interactions** — Smooth animations and interactive experiences powered by Framer Motion.
- **Technical Skills Showcase** — Dedicated sections presenting technical capabilities and development experience.
- **Project Showcase** — A structured presentation of selected development projects.
- **Contact Integration** — Server-side contact form processing with EmailJS.
- **Input Validation** — Client-side and server-side validation to handle user input safely.
- **Spam Protection** — Multiple protection mechanisms for contact form submissions.
- **SEO Optimization** — Search-engine-friendly metadata, structured data, and indexing configuration.
- **Performance Awareness** — Optimized assets, modern image formats, and attention to Core Web Vitals.
- **Deployment** — Hosted and deployed through Vercel.

## 🛡️ Contact API & Spam Protection

The contact form uses a serverless architecture instead of exposing email-sending logic directly in the browser.

### Architecture

```text
React Contact Form
        |
        | POST /api/contact
        v
Vercel Serverless Function
        |
        +------ Request Validation (Zod)
        |
        +------ Honeypot Protection
        |
        +------ IP-based Rate Limiting
        |              |
        |              v
        |         Upstash Redis
        |
        +------ Duplicate Submission Detection
        |              |
        |              v
        |         Upstash Redis
        |
        +------ Email Delivery
                       |
                       v
                    EmailJS
```

### Security Measures

| Mechanism                  | Implementation                 | Purpose                                               |
| -------------------------- | ------------------------------ | ----------------------------------------------------- |
| Input Validation           | Zod                            | Validate and constrain incoming data                  |
| Request Size Limit         | 10 KB                          | Reject oversized request bodies                       |
| HTTP Method Restriction    | POST only                      | Limit supported API operations                        |
| Honeypot                   | Hidden form field              | Filter automated submissions                          |
| Rate Limiting              | 5 requests / 10 minutes per IP | Reduce excessive requests                             |
| Duplicate Detection        | SHA-256 + Redis                | Prevent repeated submissions                          |
| Temporary Reservation      | Redis TTL                      | Manage duplicate submission windows                   |
| Server-side Email Delivery | EmailJS Node.js SDK            | Keep email credentials outside the browser            |
| Environment Variables      | Vercel Environment Variables   | Keep configuration and credentials out of source code |

The duplicate detection mechanism uses a 120-second expiration window. Redis also allows a failed email submission to release its reservation so that legitimate users can retry.

## 🧰 Tech Stack

| Technology           | Role                                  |
| -------------------- | ------------------------------------- |
| React                | Component-based frontend development  |
| Vite                 | Development server and build tooling  |
| JavaScript           | Application logic                     |
| Tailwind CSS         | Utility-first styling                 |
| Framer Motion        | UI animations and transitions         |
| React Hook Form      | Form state and submission management  |
| Yup                  | Client-side form validation           |
| Zod                  | Server-side request validation        |
| EmailJS              | Contact email delivery                |
| `@emailjs/nodejs`    | Server-side EmailJS integration       |
| Upstash Redis        | Rate limiting and duplicate detection |
| `@upstash/ratelimit` | Request rate limiting                 |
| React Icons          | Icon components                       |
| Vercel               | Hosting and serverless API deployment |

## 📁 Project Structure

```text
personal-portfolio/
│
├── api/
│   ├── contact.js
│   │
│   └── lib/
│       ├── redis.js
│       └── spam-protection.js
│
├── public/
│   └── img/
│
├── src/
│   ├── Components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   │
│   ├── assets/
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/MahdiJDS/personal-portfolio.git
cd personal-portfolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
# EmailJS
EMAILJS_SERVICE_ID=your_service_id
EMAILJS_TEMPLATE_ID=your_template_id
EMAILJS_PUBLIC_KEY=your_public_key
EMAILJS_PRIVATE_KEY=your_private_key

# Upstash Redis
UPSTASH_REDIS_REST_URL=your_redis_rest_url
UPSTASH_REDIS_REST_TOKEN=your_redis_rest_token
```

**Important:** Keep private credentials out of your frontend code and version control. Do not commit `.env.local` to GitHub.

### 4. Run the development environment

```bash
vercel dev
```

The application and serverless API will be available at:

```text
http://localhost:3000
```

> Note: Use `vercel dev` to run the Vercel API functions locally alongside the Vite application. Running `npm run dev` alone does not serve the `/api` endpoints.

### 5. Build for production

```bash
npm run build
```

### 6. Preview the production build

```bash
npm run preview
```

## 🌍 Deployment

The application is deployed on **Vercel**.

To deploy your own instance:

1. Import the repository into Vercel.
2. Configure the required EmailJS and Upstash environment variables.
3. Ensure the EmailJS account permits the required server-side API access.
4. Deploy the application.

Environment variables must be configured separately in Vercel Project Settings for the relevant deployment environments.

## 📈 Development Focus

This project is an ongoing effort to improve and demonstrate practical frontend engineering skills, including:

- Component design and maintainable React architecture.
- Form handling and robust input validation.
- API integration and serverless backend functionality.
- Application security and spam prevention.
- SEO, accessibility, and performance optimization.
- Deployment workflows and environment configuration.

## 🤝 Connect

I'm always interested in meaningful collaborations, engineering discussions, and opportunities to build useful products.

<p align="center">
  <a href="https://github.com/MahdiJDS">
    <img src="https://img.shields.io/badge/GitHub-MahdiJDS-181717?style=for-the-badge&logo=github" alt="GitHub" />
  </a>
  <a href="https://mahdijds.vercel.app/">
    <img src="https://img.shields.io/badge/Portfolio-Visit%20Website-2563EB?style=for-the-badge&logo=vercel&logoColor=white" alt="Portfolio" />
  </a>
</p>
<p align="center">
&#x20; <sub>Built with curiosity, attention to detail, and a passion for engineering.</sub>
</p>

---

<p align="center">
&#x20; <strong>© Mahdi Jahed — Personal Portfolio</strong>
</p>

