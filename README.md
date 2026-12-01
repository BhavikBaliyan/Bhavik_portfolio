# Bhavik — Personal Portfolio Website

A modern, responsive, multipage portfolio website built with **semantic HTML5**, **modular CSS3**, and **vanilla JavaScript (ES6+)**—no frameworks, no build step, and no npm dependencies.

## Features

- **14 Dedicated Pages**: Landing (`index.html`), About (`about.html`), Education (`education.html`), Experience (`experience.html`), Projects (`projects.html`), Project Detail (`project-detail.html`), Achievements (`achievements.html`), Certifications (`certifications.html`), Skills (`skills.html`), Resume (`resume.html`), Testimonials (`testimonials.html`), Contact (`contact.html`), Learning Journal (`blog.html`), and 404 (`404.html`).
- **Works Directly or via Server**: Uses regular deferred scripts with `window.PortfolioData` so you can open `index.html` by double-clicking it **or** serve it with a static server (`python -m http.server`, Live Server, etc.).
- **Dark & Light Themes**: Dark mode by default with persistent theme toggle (`localStorage` + `prefers-color-scheme` detection).
- **Distinct Page Animations**: Particle network canvas, typing roles, clip-path reveal, circular progress rings, self-drawing timeline, FLIP project filtering, 3D tilt cards, confetti burst, drag/swipe credential carousel, floating-label contact validation with SVG checkmark stroke draw, and `prefers-reduced-motion` support.
- **Single-Source Content**: All personal details, projects, skills, and placeholders (`[REPLACE ME]`) live in `js/data.js`.

## Project Structure

```text
portfolio/
├── index.html, about.html, education.html, experience.html,
│   projects.html, project-detail.html, achievements.html,
│   certifications.html, skills.html, resume.html,
│   testimonials.html, contact.html, blog.html, 404.html
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── components.css
│   ├── animations.css
│   ├── pages.css
│   └── responsive.css
├── js/
│   ├── data.js
│   ├── main.js
│   ├── animations.js
│   ├── render.js
│   ├── projects.js
│   ├── contact.js
│   └── particles.js
├── assets/
│   ├── favicon.svg
│   ├── resume.pdf
│   └── images/
├── robots.txt
├── sitemap.xml
└── README.md
```

## Customization Guide

1. **Update Your Details**: Open `js/data.js` and search for `[REPLACE ME]`, `YOUR_EMAIL`, `YOUR_GITHUB`, and `YOUR_LINKEDIN`. Replace them with your real email, links, grades, internships, and certificates.
2. **Replace the Starter Resume PDF**: A starter PDF (`assets/resume.pdf`) generated from your profile data is included so the Resume page works immediately. Replace `assets/resume.pdf` with your final exported PDF resume whenever ready.
3. **Add Project Screenshots**: Swap `assets/images/project-jarvis.svg` and `assets/images/project-nexmode.svg` with real screenshots if desired, and update `image` paths in `js/data.js`.
4. **Connect Contact Form Backend (Optional)**: By default, submitting the contact form validates fields and opens a pre-filled `mailto:` draft. To submit via Formspree, set `FORMSPREE_ENDPOINT` at the top of `js/contact.js`.

## Local Preview

- **Direct File Open**: Double-click `index.html` in File Explorer.
- **Local Static Server**:
  ```bash
  python -m http.server 8080
  ```
  Then open `http://localhost:8080` in your browser.

## Deployment

- **GitHub Pages**: Push this folder to a GitHub repository, go to **Settings → Pages**, and select your branch and root folder (`/`).
- **Netlify**: Drag and drop the folder into Netlify Drop or connect your Git repository.
- **Vercel**: Import the repository with Framework Preset set to **Other**.
