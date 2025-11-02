# AI Fitness Assistant (React + Netlify Functions)

## Local Dev (with Netlify CLI)
```bash
npm i -g netlify-cli
npm i
cp .env.example .env # fill values for local if you want (Netlify CLI reads it)
netlify dev
```
Open http://localhost:8888

## Deploy (Netlify)
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`
- Set environment variables in Netlify UI (same as `.env.example`).
