# Raghad Alshihry – Portfolio

My personal portfolio website: who I am, the projects I've built, my certificates, and a way to get in touch.

## Tech stack

- [React 18](https://react.dev/) with [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/) and [MUI](https://mui.com/)
- [Framer Motion](https://www.framer.com/motion/) and [AOS](https://michalsnik.github.io/aos/) for animations
- [Firebase Firestore](https://firebase.google.com/docs/firestore) for projects, certificates, and comments
- [FormSubmit](https://formsubmit.co/) for the contact form
- Hosted on [Netlify](https://www.netlify.com/)

## Running locally

Requirements: Node.js 18 or newer.

```bash
git clone https://github.com/R9hd/website.git
cd website
npm install --force
npm run dev
```

The site will be available at http://localhost:5173.

### Environment variables

The site reads its Firebase configuration from environment variables. Copy `.env.example` to `.env` in the project root and fill in the values:

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

You can find these values in the Firebase console under **Project settings → General → Your apps**. On Netlify, set the same variables under **Project configuration → Environment variables**.

## Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the local development server   |
| `npm run build`   | Build the production site into `dist` |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Deployment

Netlify builds the site automatically from the `main` branch using the settings in `netlify.toml` (`npm run build`, publishing `dist`).
