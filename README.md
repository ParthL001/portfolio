# Parth Lokhande — Portfolio

A production-quality developer portfolio built with **React 19 + Vite + Tailwind CSS 4 + Framer Motion**.

## Tech Stack

| Layer      | Technology                           |
|------------|--------------------------------------|
| Framework  | React 19                             |
| Bundler    | Vite 6                               |
| Styling    | Tailwind CSS 4                       |
| Animations | Framer Motion 11                     |
| Icons      | React Icons 5                        |
| Email      | EmailJS                              |
| Deployment | Vercel                               |

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

The site will be available at `http://localhost:5173`

---

## ✉️ Setting Up the Contact Form (EmailJS)

1. Create a free account at https://www.emailjs.com
2. **Add an Email Service** (Gmail recommended) and note the **Service ID**
3. **Create an Email Template** with these variables:
   ```
   From: {{from_name}} <{{from_email}}>
   Subject: New message from {{from_name}}
   Body: {{message}}
   To: {{to_name}}
   ```
   Note the **Template ID**
4. Go to **Account → API Keys** and copy your **Public Key**
5. Open `src/components/Contact.jsx` and replace the three placeholders:
   ```js
   const EMAILJS_SERVICE_ID  = 'YOUR_EMAILJS_SERVICE_ID'   // ← paste here
   const EMAILJS_TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID'  // ← paste here
   const EMAILJS_PUBLIC_KEY  = 'YOUR_EMAILJS_PUBLIC_KEY'   // ← paste here
   ```

---

## 📄 Adding Your Resume

Place your resume PDF at `public/resume.pdf`. The Download Resume buttons will then work automatically.

---

## 🔗 Verify Live Demo Links

In `src/data/projects.js`, check the `live` URLs. If a project doesn't have a GitHub Pages deployment, set `live: null` to hide the button.

---

## 🚀 Deploy to Vercel

```bash
# Option 1: Vercel CLI
npm i -g vercel
vercel

# Option 2: Vercel Dashboard
# Push to GitHub → import repo at https://vercel.com/new
# Build command:  npm run build
# Output dir:     dist
```

---

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf        ← Add your resume here
├── src/
│   ├── assets/
│   │   └── parth.jpg     ← Profile photo
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Education.jsx
│   │   ├── Certifications.jsx
│   │   ├── CodingProfiles.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── Background.jsx
│   │   ├── Loader.jsx
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── certificates.js
│   ├── utils/
│   │   └── animations.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

---

## ✏️ Customisation

| What                 | Where                                 |
|----------------------|---------------------------------------|
| Projects             | `src/data/projects.js`                |
| Skills               | `src/data/skills.js`                  |
| Certificates         | `src/data/certificates.js`            |
| Profile photo        | `src/assets/parth.jpg`                |
| Hero typing roles    | `src/components/Hero.jsx` → `ROLES`   |
| About bio text       | `src/components/About.jsx`            |
| Social / email links | Search for `ParthL001` across files   |
| Color theme          | `src/index.css` → `@theme` block      |

---

Made with ❤️ by Parth Lokhande
