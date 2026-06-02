# Dayachand Prajapat — Portfolio

Personal portfolio website built with **React + Vite**. Deployable to Vercel in minutes.

## Tech Stack
- React 18
- Vite 5
- CSS Modules
- Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Deploy to Vercel

### Option 1: Vercel CLI (fastest)
```bash
npm install -g vercel
vercel
```

### Option 2: GitHub + Vercel Dashboard
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Vercel auto-detects Vite — click **Deploy**
5. Your site is live! 🚀

### Option 3: Drag & Drop
1. Run `npm run build` — this creates a `dist/` folder
2. Go to [vercel.com/new](https://vercel.com/new)
3. Drag and drop the `dist/` folder

## Build for Production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Project Structure

```
src/
  components/
    Navbar.jsx / .module.css
    Footer.jsx / .module.css
  sections/
    Hero.jsx / .module.css
    About.jsx / .module.css
    Skills.jsx / .module.css
    Projects.jsx / .module.css
    Contact.jsx / .module.css
  App.jsx
  main.jsx
  index.css
```
