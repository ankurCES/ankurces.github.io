# ankurCES.github.io

Personal portfolio site for **Ankur Nair** — Senior Solutions Architect at [CES Limited](https://cesltd.com).

Live: _coming soon at https://ankurces.github.io_

## Sections

- **About** — bio, top skills, and certifications
- **CES Highlighted Projects** — flagship work from [github.com/CES-Ltd](https://github.com/CES-Ltd) (TitanX, TitanClip, Paperclip, THEMIS, …)
- **Personal Projects** — filterable catalogue of side projects from [github.com/ankurCES](https://github.com/ankurCES)
- **Experience** — career timeline (CES, Sphata Systems, Accenture)
- **Contact** — email, LinkedIn, GitHub

## Tech

Vanilla HTML / CSS / JS — no build step. Deploys directly to GitHub Pages.

## Run locally

Any static server works. Pick one:

```bash
# Python 3
python3 -m http.server 8000

# Node
npx serve -l 8000

# Bun
bunx serve -l 8000
```

Then open http://localhost:8000

## Deploy to GitHub Pages

1. Create a repo named `ankurces.github.io` on GitHub.
2. Push the contents of this folder to `main`.
3. Enable Pages in repo settings → Source: `main` / root.

```bash
git init -b main
git add .
git commit -m "Initial portfolio site"
git remote add origin git@github.com:ankurCES/ankurces.github.io.git
git push -u origin main
```

## Update project data

Edit `data.js` — `CES_PROJECTS` and `PERSONAL_PROJECTS` arrays.
