# Jagrati Pal Portfolio

A responsive personal portfolio built with HTML, Tailwind CSS, JavaScript, and
React. Vite is used to run the local development server and create production
builds.

![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Project structure

- `src/components/` contains the portfolio sections and shared UI components.
- `src/data/portfolioData.js` contains navigation, projects, and skills.
- `src/App.css` uses Tailwind CSS utilities for the responsive layout and theme.
- `src/App.jsx` connects the sections and manages navigation and theme state.

The contact form opens a prefilled Gmail draft. The user must be signed in to
Gmail to send the message.
