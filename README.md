# 🚀 Zaid Ahmad Khan — Portfolio Website

A modern, premium, highly interactive Full Stack Developer Portfolio built with **Next.js 15**, **Tailwind CSS**, and cutting-edge animations.

## ✨ Features

- 🎨 Dark modern gradient theme with glassmorphism
- ⚡ Animated hero with typing effect & floating code card
- 📊 Animated skill bars & counters
- 🗂️ Project showcase with live links
- 💬 Testimonials carousel
- 📬 Contact form (EmailJS ready)
- 📱 WhatsApp floating button
- 🔝 Scroll-to-top button
- 🚀 Page loading animation
- 📍 Sticky transparent navbar
- 🎯 Section reveal animations
- 📱 Mobile-first responsive design
- 🔍 Full SEO optimization with Schema markup

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **Animations**: CSS Keyframes + Intersection Observer
- **Icons**: Lucide React
- **Fonts**: Space Grotesk + Inter + Fira Code
- **Deployment**: Vercel

## 📁 Folder Structure

```
zaid-portfolio/
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx
│   │   └── Footer.jsx
│   ├── sections/
│   │   ├── HeroSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── ServicesSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   ├── WhyHireMeSection.jsx
│   │   ├── TestimonialsSection.jsx
│   │   └── ContactSection.jsx
│   └── ui/
│       ├── SectionHeader.jsx
│       ├── AnimatedCounter.jsx
│       ├── TypingAnimation.jsx
│       └── LoadingScreen.jsx
├── data/
│   └── index.js
├── hooks/
│   ├── useScrollReveal.js
│   └── useActiveSection.js
└── utils/
    └── cn.js
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🌐 Deploy to Vercel

1. Push code to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Click Deploy — done! ✅

Or use Vercel CLI:
```bash
npm i -g vercel
vercel
```

## 📧 Contact Form Setup (EmailJS)

1. Create account at [emailjs.com](https://emailjs.com)
2. Create a service and template
3. Add to `components/sections/ContactSection.jsx`:

```js
import emailjs from 'emailjs-com';

emailjs.send('SERVICE_ID', 'TEMPLATE_ID', formData, 'USER_ID');
```

## 🔧 Customization

All portfolio content is in **`data/index.js`** — update:
- `personalInfo` — name, email, phone, links
- `skills` — technologies & proficiency levels
- `projects` — your project list
- `services` — services you offer
- `testimonials` — client reviews

## 📄 License

MIT License — Free for personal use.

---

**Designed & Developed by Zaid Ahmad Khan** 💜
# my-portfolio
