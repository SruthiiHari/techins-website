# TECHINS — local development

## Requirements
- Node.js LTS
- npm

## Run
```bash
npm install
npm run dev
```

Then open the local URL printed by Vite (usually `http://localhost:5173`).

## Checks
```bash
npm run typecheck
npm run lint
npm run build
```

## GitHub
After creating a new private GitHub repository:
```bash
git init
git add .
git commit -m "TECHINS experience upgrade"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/techins-website.git
git push -u origin main
```

Do not commit `.env` files or API keys.
