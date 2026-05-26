# Bikal Baral — Personal Site

JSON-driven personal site built with vanilla HTML, CSS, and JavaScript. All content lives in [`data.json`](data.json) — edit it to update the site.

## Structure

```
.
├── index.html      # markup + section scaffolding
├── style.css       # theme + layout (dark/light)
├── app.js          # fetches data.json and renders sections
├── data.json       # ← edit this to change content
├── assets/
│   ├── profile.jpg # profile photo (add this)
│   └── cv.pdf      # downloadable resume
└── README.md
```

## Run locally

`fetch('data.json')` needs an HTTP server — opening `index.html` directly via `file://` will fail.

```bash
# Python
python -m http.server 8000

# Node (if installed)
npx serve .
```

Then open <http://localhost:8000>.

## Add your photo

Save your profile picture as `assets/profile.jpg` (or update the `profile.photo` path in `data.json`).

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. Repo **Settings → Pages → Source: `main` / root**.
3. Site goes live at `https://<username>.github.io/<repo>/`.

## Edit content

Everything is data-driven from `data.json`:

- `profile` — name, tagline, bio, photo, resume
- `contact` — email, phone, blog, github, linkedin
- `skills` — grouped skill chips
- `projects` — portfolio cards (title, summary, tags)
- `experience` — work history
- `education` — academic timeline
