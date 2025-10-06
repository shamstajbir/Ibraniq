# ibraniq.com — Static Site

This repository contains a static site with a root `index.html`. It is configured for deployment on Netlify from Git via `netlify.toml`.

## Structure
- `index.html` — main entry point
- `netlify.toml` — Netlify configuration (publish the repo root)
- `.gitignore` — ignores OS/editor files and common noise
- Other folders contain assets exported with the site

## Deploying to Netlify
Netlify will serve files directly from the repo without a build step.

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. In Netlify, choose "Add new site" → "Import an existing project" → pick your Git repository.
3. On the build settings screen:
   - Build command: (leave empty)
   - Publish directory: `.`
4. Deploy.

This is equivalent to the `netlify.toml` in the repo:

```toml
[build]
  publish = "."
```

## Local development
You can open `index.html` directly in a browser. If you want a local server, you can use any static server, e.g. Python:

```bash
python3 -m http.server 8080
```

## Notes
- If you later convert this to a framework (React, Next.js, etc.), update `netlify.toml` with the correct build command and publish directory (e.g., `build/` or `dist/`).
- For single-page apps with client-side routing, add a `/_redirects` file or a `200.html` to route all paths to `index.html`.
