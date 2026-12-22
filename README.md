# PRECISE website

Static website for PRECISE (pan-Canadian diagnostic network) including the PRECISE-LEAP biosafety resources.

## Structure
- `index.html`, `our_mission.html`, `aboutus.html`, `news.html`, `contact.html` — main site
- `leap.html`, `leap-goals.html`, `leap-resources.html`, `leap-biosafety.html` — PRECISE-LEAP section
- `leap-<pathogen>.html` — one page per pathogen (h5n1, mpox, candida-auris, mycoplasma, syphilis, measles, enterovirus, poliovirus, sars-cov-2, hantavirus)
- `style.css`, `script.js` — shared styles and behaviour
- `assets/` — logo, logo mark and favicon

## Publish with GitHub Pages
1. Create a repository and upload everything in this folder to the root.
2. Go to Settings → Pages, choose "Deploy from a branch", select `main` and `/ (root)`, and save.
3. For a custom domain such as precisenet.ca, add it under Pages → Custom domain and point your DNS records to GitHub.

Page filenames match the existing site (`our_mission.html`, `aboutus.html`, `news.html`, `contact.html`), so existing links keep working.

## Editing
Each page repeats the header, footer and partner list, so a change to the navigation needs the same edit in every `.html` file.
