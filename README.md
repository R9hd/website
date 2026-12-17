# Raghad Alshihry – Portfolio

My personal portfolio website: my experience, the projects I've built, recognition, certificates, and a way to get in touch.

## Tech stack

- [React 18](https://react.dev/) with [Vite](https://vitejs.dev/)
- Plain CSS with self-hosted fonts (Schibsted Grotesk and Source Serif 4 via Fontsource)
- [FormSubmit](https://formsubmit.co/) for the contact form
- Hosted on [Netlify](https://www.netlify.com/)

## Running locally

Requirements: Node.js 18 or newer.

```bash
git clone https://github.com/R9hd/website.git
cd website
npm install
npm run dev
```

The site will be available at http://localhost:5173.

## Updating the content

Everything on the page (introduction, experience, projects, recognition, skills, certificates and volunteering) lives in [`src/data/profile.js`](src/data/profile.js). Edit that file and push to `main`; Netlify rebuilds the site. Text wrapped in `[[double brackets]]` in the introduction is shown with the highlighter mark.

## Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the local development server   |
| `npm run build`   | Build the production site into `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Deployment

Netlify builds the site automatically from the `main` branch using the settings in `netlify.toml` (`npm run build`, publishing `dist`).
