# Kalash Jain — Portfolio

Personal site: experience, selected projects, and a contact form.

**Live:** [kalash-portfolio.vercel.app](https://kalash-portfolio.vercel.app)

## Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Contact form via [Web3Forms](https://web3forms.com), with an optional GitHub-issue backup in `api/contact.js` (Vercel function)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
npm run preview
```

## Editing content

Experience, projects, and the tech list live in `src/constants/index.js`. Project images go in `src/assets/` and are exported from `src/assets/index.js`.

## Contact API env (optional)

| Variable | Purpose |
| --- | --- |
| `WEB3FORMS_ACCESS_KEY` | Inbox delivery from `api/contact.js` |
| `CONTACT_GITHUB_TOKEN` | Opens a GitHub issue per message as a backup |
| `CONTACT_REPO` | Repo for those issues (default `kalashjain1010/kalash_portfolio`) |
