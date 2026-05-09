# Next.js PDF Viewer (Minimal)

This is a minimal Next.js App Router app that shows a PDF with search, zoom, page navigation, scrolling, and download. It's client-side only and ready for Vercel.

Folder structure

- app/
  - layout.jsx
  - page.jsx
- public/
  - document.pdf   (place your PDF here)
- styles/
  - globals.css
- package.json
- tailwind.config.js
- postcss.config.js

Install

1. From the project root run:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

Usage

- Put your PDF at `public/document.pdf` (the app expects that filename). The app will automatically open it.
- The viewer shows a toolbar with search, zoom, navigation, and download.

Build & Deploy

1. Build locally:

```bash
npm run build
```

2. Deploy to Vercel: In the Vercel dashboard, import this repository (or use `vercel` CLI). Vercel detects Next.js and will deploy automatically.

Notes
- The viewer uses `@react-pdf-viewer/default-layout` which provides built-in search that searches text inside the PDF.
- Client-side only: the page is a client component (`use client`) and uses the pdf.js worker via CDN.
