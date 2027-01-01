# Hamza Elyoubi - Portfolio

**[View the live site](https://helyoubi.github.io/portfolio_HE/)**

My professional portfolio as a Senior Java Software Engineer and Tech Lead. It covers my experience, my personal projects and the way I use AI in software engineering: professionally with SovBox, Capgemini's sovereign agentic AI, and on personal projects with Codex, Claude Code, Cursor and GitHub Copilot.

## Table of Contents

- [About](#about)
- [Pages](#pages)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Setup](#setup)
- [Updating the Site](#updating-the-site)
- [Contact](#contact)

## About

I am Hamza Elyoubi, a Tech Lead based in Nantes, France, with over 9 years of experience in software development since October 2017, apprenticeships included. I specialize in Java ecosystems, technical leadership and AI-assisted engineering, and I am a certified Scrum Master (PSM I). At Capgemini, I support a team of 6 developers while staying hands-on in design, development and code reviews.

## Pages

| Page | Content |
|---|---|
| `index.html` | Profile, current role, experience, skills, education, featured projects and contact |
| `projects.html` | Personal projects, each with a case study: Nass Nass, Jebna, GitHub Showcase, Hamza El Tech, Fakerni, RiftSword and Relève |
| `ai.html` | Generative AI expertise: tools, delivery workflow and engineering guardrails |
| `trainings.html` | Courses and certifications, most recent first |
| `howto.html` | How I use AI assistants in the development lifecycle |
| `veille.html` | Technology watch |

## Features

- **French and English**: every page switches language without reloading, and the choice is remembered.
- **Dark and light themes**: dark by default, with the preference saved.
- **Project case studies**: need, solution, technical choices, key facts and an image gallery with full-screen view.
- **Mobile-first navigation**: compact top bar, plus a hamburger menu on smaller screens.
- **Direct contact**: email link, copy-address button, LinkedIn, GitHub and résumé in both languages.
- **Offline support**: a service worker caches the pages, and the site can be installed as an app.
- **Accessibility**: keyboard navigation, skip link, visible focus and reduced-motion support.

## Technologies Used

- **HTML, CSS and JavaScript** (ES modules), with no framework or bundler
- **Font Awesome** and **Google Fonts** (Inter), loaded from a CDN
- **Jest** with jsdom for tests
- **GitHub Actions** for checks and **GitHub Pages** for hosting

## Project Structure

- `data/portfolioData.json`: all the content, in French and English
- `data/projects/`: project images
- `scripts/`: data loading, rendering, navigation, themes, languages and project modal
- `styles/`: components (`main.css`), theme variables (`themes.css`) and layout (`layout.css`)
- `assets/`: icons, badges, certificates and résumés
- `tests/`: Jest tests
- `tools/cv/`: script that builds both résumé PDFs
- `sw.js`, `manifest.json`: offline support and installation
- `update-cache-version.js`: refreshes file versions and the pre-rendered HTML
- `docs/`: development guides by topic (in French)
- `AGENTS.md`: shared instructions for AI coding assistants

## Setup

The site needs an HTTP server, because browsers do not load ES modules from `file://`.

```bash
git clone https://github.com/helyoubi/portfolio_HE.git
cd portfolio_HE
npx serve . -l 8000
```

Then open <http://localhost:8000>. On Windows, `start-server.bat` does the same.

To run the tests:

```bash
npm install
npm test
```

## Updating the Site

1. Edit the content in `data/portfolioData.json`, in both languages, or the code in `scripts/` and `styles/`.
2. Run `npm run update-cache` to refresh file versions and the pre-rendered HTML.
3. Run `npm test`.
4. Push to `main`: GitHub Pages publishes the site.

## Contact

Email and résumé are in the [contact section of the site](https://helyoubi.github.io/portfolio_HE/#contact), or reach me on [LinkedIn](https://www.linkedin.com/in/hamza-elyoubi/).
