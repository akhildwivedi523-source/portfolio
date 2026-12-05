# Akhil Dwivedi — Personal Developer Portfolio

A responsive, **Emerald Fresh** personal developer portfolio built with **React**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**, featuring a dark-first theme with a light mode toggle, downloadable PDF resume, and a working `/api/contact` backend endpoint.

## Quick Start

```bash
npm install
npm run dev
```

To build for production and serve locally with the Node backend:

```bash
npm run build
npm start
```

## Easy Customization

1. **Personal Info, Skills, Projects, Education, Experience & Links:**
   Edit `src/data/portfolio.js`. Every section reads from this single file.
2. **Profile Photo & Project Screenshots:**
   Replace the files in `public/images/` or update the paths in `src/data/portfolio.js`.
3. **Resume PDF:**
   Replace `public/Akhil_Dwivedi_Resume.pdf` with your finalized PDF resume.
4. **Contact Form Delivery:**
   - In local dev (`npm run dev`), `vite.config.js` handles `POST /api/contact` and saves submissions to `server/messages.jsonl`.
   - In Node production (`npm start`), `server/index.js` serves `dist/` and handles `POST /api/contact`.
   - For Vercel deployments, `api/contact.js` provides the serverless `/api/contact` endpoint. Set `CONTACT_WEBHOOK_URL` in your environment variables if you want submissions forwarded to a webhook.
   - For static-only hosting (e.g., GitHub Pages), set `CONTACT_INFO.formEndpoint` in `src/data/portfolio.js` to a Formspree or Web3Forms endpoint.
