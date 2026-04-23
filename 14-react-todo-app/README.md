# React TODO Application

This is a simple TODO application built using React and Vite.

## Features

- Add tasks
- Mark tasks as completed
- Delete tasks

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## GitHub Deployment Steps

1. Create a new repository on GitHub.
2. Open this folder in terminal.
3. Run:

```bash
git init
git add .
git commit -m "Add React TODO app"
git branch -M main
git remote add origin <repo-url>
git push -u origin main
```

## GitHub Pages / Vercel

- GitHub Pages: deploy the `dist` folder after `npm run build`
- Vercel: import the repository and use the default Vite settings
