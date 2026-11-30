# Md. Nahid Islam — Cinematic Portfolio

A responsive, multi-page static portfolio built for GitHub Pages. No build tools or paid services are required.

## Pages
- `index.html` — cinematic home page (uses your first personal portrait)
- `info.html` — personal information (uses your second, separate photograph)
- `projects.html` — project gallery with category filters and an honest empty state
- `project.html` — individual project detail page supporting local video and YouTube embeds
- `contact.html` — contact page

## Your supplied images
The supplied NS logo and both personal photographs are included in `assets/`:
- `ns-brand-logo.webp` — supplied NS brand logo
- `nahid-home.webp` — first personal portrait, used on Home
- `nahid-info.webp` — second personal photograph, used on About

## Before publishing
1. Open `site-config.js` and add your real email address.
2. Add your real work to `projects-data.js` when ready. Do not leave example/demo projects presented as actual work.
3. If adding local project videos, create `assets/projects/` and place the video and thumbnail files there. Use relative paths in `projects-data.js`.

### Add a project
Add an object to the `window.PROJECTS` array in `projects-data.js`:

```js
{
  id: "my-first-edit",
  title: "My First Edit",
  category: "editing",
  year: "2026",
  description: "A short description of the project.",
  software: ["Premiere Pro", "After Effects"],
  thumbnail: "assets/projects/my-first-edit.webp",
  video: "assets/projects/my-first-edit.mp4",
  youtube: "",
  role: "Editing, motion graphics and color"
}
```

Use either `video` for a local MP4 or `youtube` for a YouTube URL. A thumbnail is optional but recommended. Categories: `editing`, `motion`, or `other`.

## Publish with GitHub Pages
1. Create a new repository on GitHub (for example `nahid-portfolio`).
2. Extract this ZIP and upload **all files and folders inside** `nahid-cinematic-portfolio` to the repository root.
3. On GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will appear in the Pages settings.

If you use a repository named `username.github.io`, the site will publish at that root domain. Otherwise it will publish under `https://username.github.io/repository-name/`.

## Notes
- This is a front-end static site. The contact button opens the visitor's email app using the email address in `site-config.js`; it does not send messages to a server.
- Project detail pages use URL query strings and work on GitHub Pages.
- Google Fonts are loaded from Google Fonts; system fallbacks remain available if offline.
- No real editing projects were invented or added.
