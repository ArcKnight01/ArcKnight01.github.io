# Aidan Carrier — Robotics and Engineering Portfolio

Responsive static portfolio published with GitHub Pages. The presentation uses crimson, burgundy, charcoal, blush, and cool off-white, with scroll reveals, restrained parallax, and a reduced-motion control.

## Content authority

Google Drive is the source of truth for editorial content. This repository contains the presentation code and a published content snapshot. Drive changes are not read live in a visitor's browser; refresh and republish the snapshot after editing the source documents.

- [Website folder](https://drive.google.com/drive/folders/1-Qe85g-5R8Hw7f57jlKhct5KyjDfAwDz)
- [Homepage and adapted editorial copy](https://docs.google.com/document/d/1R1VWFlhlfBuxeaFUQt1ecoOJzgFhYnLbXd-fOjZOgQ4/edit)
- [Go2 terrain-aware navigation](https://docs.google.com/document/d/1ueNmaHmDGOGfFTrhcG_1HjFRXvnQuxc0yvyb75FR5OE/edit)
- [NMPC-WBC controller](https://docs.google.com/document/d/1n7reXbOtpFC7t9wWFyd8bMAPhbjCHO4UP8tcXw5Pi5M/edit)
- [Silicon Synapse Lab, including G1](https://docs.google.com/document/d/1Hydi4nJ5ROmBkyV66At596hRVuF-OKRnZMT-n9M4_RI/edit)
- [Recovered website media archive](https://drive.google.com/file/d/1dNba-cUjT0cV-6bVQgJiaxdaGMB7Arsf/view)

`content-manifest.json` maps project IDs to their source documents. Source permissions remain controlled in Drive. The public site does not require or expose Google credentials.

## Publishing

The site is buildless: `index.html`, `style.css`, `app.js`, `projects.json`, `media.json`, and `assets/`. Serve the root over HTTP for local review; opening `index.html` as a file does not support its JSON fetches.

Publish the root of `main` with GitHub Pages. `.nojekyll` keeps the output static. Do not add a custom-domain `CNAME` until a domain migration is explicitly intended.

## Content maintenance

1. Edit the relevant Google Drive source document first.
2. Refresh the affected website copy and `projects.json` from that document. Retain project IDs so shared project links keep working.
3. Download any new owner-supplied media into `assets/`, optimize it, and update `media.json`.
4. Review project filters, project links, images, keyboard navigation, and reduced motion before committing.
5. Publish the updated snapshot and verify the GitHub Pages result.

Experience and timeline sections are intentionally deferred. EECE5550/5554 and G1 entries are marked in progress; do not present planned capabilities or component checks as completed robot validation.

## Media credits

Original project media recovered from aidanrc.com. Husky Carbon photograph courtesy of the Silicon Synapse Lab. UniBots competition photography credited to Cambridge University. Videos remain on their original YouTube channels and load when a visitor opens a project or chooses playback.
