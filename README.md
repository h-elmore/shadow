# Lab Field Guide

A small static site for mentoring undergraduate researchers. No build tools or dependencies.

## Preview

Open `docs/index.html` in a browser. The page loads all assets from the same folder.

## Update the agenda

Edit `docs/agenda.js`. Each week is a single entry with dates, a title, a status, tasks, reading titles, and video links. Copy an entry to add another week. Use empty lists for unscheduled weeks. Edit `docs/index.html` for the introduction and resource descriptions, and `docs/style.css` for presentation.

On GitHub, open `docs/agenda.js`, select the pencil icon, and commit your changes to the publishing branch. To have Codex make changes, point it at your repository and describe the changes you want.

## Publish on GitHub Pages

1. Put this folder's contents in a dedicated repository such as `lab-mentee-hub`.
2. Under **Settings → Pages**, choose **Deploy from a branch**, then **main** and **/docs**.
3. Save, then use the URL on the Pages settings screen once deployment completes.

The two PDFs are served from `docs/readings/`. Public GitHub Pages deployment will make these copies publicly accessible. YouTube players are embedded with direct watch links as a fallback. The separate action potential primer retains its own access settings.

### Add a resource

- **PDF:** Upload it to `docs/readings/`, then add `{ title: "Paper title", url: "readings/paper.pdf" }` to the week's `readings` array. Use a lowercase filename with hyphens to keep links easy to type. Visitors can open or download the file.
- **Journal article:** Add `{ title: "Article title", url: "https://doi.org/…"}` to that same array. Prefer an open-access link for mentees without library access.
- **YouTube video:** Add `{ title: "Video title", url: "https://youtu.be/VIDEO_ID" }` to that week's `videos` array. A standard YouTube watch link also works. The site shows both an embedded player and a watch link.

- **Podcast:** Add a `podcasts` array to the week, for example `podcasts: [{ title: "Episode title", url: "https://example.com/episode" }]`. Link to the publisher’s episode page so mentees can listen there. Podcasts appear in the week and in the resource shelf.

Only place files you’re comfortable sharing publicly in this public repository.
