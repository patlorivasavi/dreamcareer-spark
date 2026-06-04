# AI Career Assistant

**Build Your Dream Career with AI**

An AI-powered career guidance platform for students and freshers — create resumes, analyze skills, prepare for interviews, explore career paths, and receive career guidance.

---

## Features

- **Resume Builder** — Generate a professional, printable resume with live preview
- **Career Roadmap Generator** — Step-by-step skill roadmaps for popular tech roles
- **Skill Gap Analyzer** — Compare your current skills against target careers
- **Interview Question Generator** — Role-specific interview questions with categories (HR, Frontend, Data Science, AI Engineer)
- **Animated Stats Counter** — Scroll-triggered number animations
- **FAQ Accordion** — Expandable frequently asked questions
- **Smooth Scrolling Navigation** — One-page anchor navigation with mobile hamburger menu
- **Scroll-Reveal Animations** — Elements fade in on scroll via IntersectionObserver

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Core UI | HTML5, CSS3, Vanilla JavaScript |
| Fonts | Poppins (Google Fonts) |
| Icons | Font Awesome 6 |
| Hosting Framework | TanStack Start (React 19 + Vite 7) |
| Styling | Custom CSS with CSS variables, glassmorphism, gradients |

---

## Project Structure

```
├── public/
│   ├── site.html          # Main application (single-page)
│   ├── site.css           # All styles (glassmorphism, animations, print)
│   └── site.js            # All interactive logic (resume, roadmap, interview, etc.)
├── src/
│   ├── routes/
│   │   ├── index.tsx      # Redirects / to /site.html
│   │   └── __root.tsx     # Root layout
│   └── styles.css         # Tailwind design tokens (for framework shell)
└── package.json
```

> **Note:** The actual app lives in `public/site.html`, served as a static page. The TanStack Start framework wraps it and handles the redirect from the root route.

---

## Quick Start

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Build for production
bun run build

# Preview production build
bun run preview
```

Open `http://localhost:3000` — it redirects automatically to `/site.html`.

---

## Supported Career Paths

| Role | Roadmap Steps |
|------|---------------|
| Frontend Developer | HTML, CSS, JavaScript, React, Git, Projects, Portfolio, Internship |
| Backend Developer | JS/Python, Node.js/Django, REST APIs, Databases, Auth & Security, Docker, Cloud (AWS), Projects |
| Full Stack Developer | HTML/CSS, JS, React, Node.js, Databases, REST/GraphQL, DevOps Basics, Capstone |
| Data Scientist | Python, Statistics, Pandas & NumPy, Data Viz, ML, SQL, Kaggle, Portfolio |
| AI Engineer | Python, Math & Linear Algebra, ML Foundations, Deep Learning, PyTorch/TensorFlow, MLOps, LLMs & RAG, Research |
| Cyber Security Analyst | Networking, OS, Linux, Security Fundamentals, Ethical Hacking, SIEM Tools, CTF, Certifications |

---

## Interview Categories

- **HR Interview** — Behavioral & situational questions
- **Frontend Interview** — CSS, React, DOM, performance
- **Data Science Interview** — ML theory, statistics, pipeline questions
- **AI Engineer Interview** — Transformers, LLMs, RAG, deployment

---

## Resume Builder

The resume builder generates a clean, professional preview with:
- Contact info header
- Education section
- Skills as styled chips
- Experience with line-break support
- **Print-friendly CSS** — hides UI chrome when printing

---

## Browser Support

- Chrome / Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari / Chrome (iOS & Android)

---

## License

MIT — Built for an Oasis Infobyte Level 1 internship project.

---

## Author

Created as a full-stack frontend demonstration combining HTML, CSS, and JavaScript into a polished career platform.
