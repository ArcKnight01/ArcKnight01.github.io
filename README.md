# Aidan Carrier — Robotics Portfolio

A static recreation of aidanrc.com in black and red, with upright rectangular photographs and four page tabs: About, Projects, Experience, and Contact. The name links to Home. Experience presents concise research, engineering, and leadership summaries; the six research and engineering entries link to dedicated detail pages. A separate CV tab is deferred. The original résumé and cover letter remain on About, alongside current information.

Google Drive is the content master. The Website/new annotated Google Docs own the current page copy. The Website/original archive preserves original wording, links, screenshots and layout. The older editorial and project documents remain historical sources. The site publishes a manual snapshot, not a live Drive connection.

- Website folder: https://drive.google.com/drive/folders/1-Qe85g-5R8Hw7f57jlKhct5KyjDfAwDz
- Editorial copy: https://docs.google.com/document/d/1R1VWFlhlfBuxeaFUQt1ecoOJzgFhYnLbXd-fOjZOgQ4/edit
- News presentation reference: https://hojae-io.github.io/

The site has a homepage, four main pages, twenty-six project pages, and six experience detail pages. `content-manifest.json` maps content to its Drive source. Static files publish from the root of main through GitHub Pages. The contact form uses a Formspree HTTPS endpoint to relay submissions to the owner’s verified email address; a direct email link remains a fallback. No email account credentials, API keys or secrets are stored in the site. Configure the public form ID in `contact-us/index.html` and verify the target address in the Formspree dashboard before enabling or deploying it. `contact.js` handles acknowledged, failed, rate-limited and timed-out submissions without automatically retrying or discarding the draft. Native HTML POST remains a fallback when JavaScript is unavailable once the verified endpoint is enabled.

`site.css` and `site.js` implement presentation and browser-local interactions. The `recreate_site.py` generator in the Sites source checkout produces the HTML from the published project snapshot. Refresh copy from Drive before regenerating and publishing. Preserve stable project paths and earlier `#project=` links. The legacy Square homepage route `/home/` forwards to `/` and preserves query/hash parameters when JavaScript is available. The three historical public PDF upload paths under `/uploads/b/b8a31b90-b278-11eb-81d5-8d4f6338253e/` retain byte-identical copies of the existing archived public assets for backward compatibility; do not replace them when updating the current C.V.

Project images combine recovered aidanrc.com media with matched Maker Portfolio originals, NEST prototype photographs, Gazebo simulation, and RViz screenshots. `media-provenance.json` records their Drive sources and match evidence. Image hover effects preserve fixed rectangular frames and respect reduced-motion preferences. Husky Carbon photograph: Silicon Synapse Lab. UniBots competition photography: Cambridge University. Videos remain hosted by their original YouTube channels.

The canonical public domain is `https://www.aidanrc.com/`. Keep each generated page’s absolute canonical link, `robots.txt` sitemap declaration, and `sitemap.xml` URL list synchronized with `generated-pages.json` when changing published routes. The legacy `/home/` redirect points canonically to the root and is intentionally excluded from the sitemap.

### Plans and records

- [Local website editor plan](docs/local-editor-plan.md): click-to-edit on your own computer, then publish. Not built.
- [Modular structure plan](docs/modular-structure-plan.md): one content file per project, with reusable cards and sections. Not built.
- [Longer project descriptions](docs/project-descriptions.md): archived text of every former "Read full description" box and its integration into the project pages.

On Projects, a card with `data-preview` plays a short, silent clip on hover, or when it is centered on a touch screen. Clips are about eight seconds and named `*-preview.mp4`; keep them small, since phones download them while scrolling. Projects without footage use a slow sequence of photos already on their page. `projects/gallery.css` and `projects/previews.js` control the gallery. The red status label under each card's text is edited in `projects/index.html`.

Every project photo shows its caption, and an Enlarge label, in a bar below the image. The last button on each project page follows the order of the cards in `projects/index.html`. When adding, removing or moving a project, update the Next button on the page before it.

### Project gallery and icon sources

- NU-Tron assembly and MiniCOBRA workshop photos come from the project folders in Google Drive. The NU-Tron vision examples come from [NURobotics-London-Robot](https://github.com/ArcKnight01/NURobotics-London-Robot), and the two buoy frames come from [Sinkers](https://github.com/22BobbyW/Sinkers).
- Go2 estimation and control diagrams come from [NMPC-WBC-legged-controller](https://github.com/ArcKnight01/NMPC-WBC-legged-controller). The elevation and roughness comparisons come from the EECE555x_Project_Diagrams final report plots on GitLab.
- The [Silicon Synapse Lab](https://siliconsynapse.sites.northeastern.edu/) lists eight lab sponsors. These credits apply to the lab as a whole.
- Card previews reuse media already published for each project. Most footage comes from the ArcKnight01 YouTube channel; the VEX and ARM-adillo clips come from the original website. The Robotics Mechanics & Control image and clip are cropped from the Project 2 video, and the clip plays at 2× speed. The Go2 navigation clip comes from its project page video (`5mx9Ti4M_Jk`) and plays at 4× speed. CubeSat, RoboSail, Arcturus, NUWave, TileMap, Garbage Can, Quadruped Leg, GraphSimulator, DriverJolt, Robot Dog and URSULA use photo sequences.
- GitHub buttons reuse the original NU-Tron mark. Other button icons come from [Bootstrap Icons](https://icons.getbootstrap.com/) under the [MIT license](assets/icons/LICENSE.txt).

- Mass-Adjustable RC Race Car: original Capstone Day (April 14, 2026) and prototype photographs, driving footage from Drive, plus design review figures and engineering details from the [public capstone repository](https://github.com/ArcKnight01/Capstone-II-Mass-Adjustable-RC-Car-Project).

### Portfolio documents and public link handling

- The RC final internal design review (25 pages) and technical document (61 pages) are image-optimized, text-preserving PDF copies of the public capstone repository at commit `bdfa19e57a48e7320bce7308dc545761116506e0`. The project page links to the original full-resolution documents as well.
- The existing February 2025 résumé and NEST grant proposal are exact copies from their previous public `aidanrc.com` URLs; local hosting avoids a dependency on the previous website.
- Restricted repositories are explicitly labelled; the original Sinkers presentation link is preserved with an access warning. The replacement backup is not publicly shared.

### News

`news.json` records the dated, source-backed milestones displayed in the About page’s compact News list below My Journey. Keep the static HTML list in sync when updating the published snapshot.

### Experience details

The work-experience cards link to static pages under `experience/<role>/`. Public descriptions are based on the owner-approved résumé information; restricted work is summarized without implementation details. The two AutonomUS internships are separate pages, and the project pages for Silicon Synapse and BWSI remain linked.

### Skills and filtering

Projects and Experience share the same skill vocabulary and clickable static tags. The listing filters support searching and selecting multiple exact skill labels in one keyboard-accessible combobox. A card must match all selected skills (AND), and Projects can combine this with the category buttons. Selected skills are displayed as removable chips. Repeated URL parameters (e.g. `?skill=Python&skill=ROS+2`) preserve selections for sharing and browser back/forward navigation. Earlier single-skill URLs remain valid. Add or update the matching tags in the listing and detail pages together; project skills are also recorded in `projects.json`. The flat master vocabulary in `skills.js` is synchronized with Resume Information and contains the union of C.V. skills, existing portfolio tags and evidence-supported project skills. Both filters list the complete vocabulary in the searchable combobox, even when a C.V. skill has no documented project or experience association. Card matches remain based solely on explicitly assigned tags; an unassigned skill produces an informative empty state rather than a false match. The aliases in `skills.js` support alternate spellings without creating duplicate skill claims. Preview cards show the five owner-relevant skills first (or all when fewer than five are defined). All other existing skill links remain in the DOM for filtering and are disclosed with an accessible +N button. Individual project and experience pages use the same curated first five tags and an accessible +N disclosure; all other tags remain available in the complete list, with JavaScript-free access preserved. The `preview_skills` field in `projects.json` records the curated project preview order; preserve the complete `skills` array and keep the static listing in sync.

The skill vocabulary is aligned with the owner’s current CV; domain-specific control, navigation, estimation, kinematics and fabrication methods are represented as individual, evidence-backed tags rather than grouped categories. The ME5250 project page includes the two approved final reports and their original unlisted demonstration links. The Husky waypoint and keyboard-control simulation recordings are owner-approved, silent browser-compatible copies of the originals. The RMC source repository is intentionally omitted pending the owner's separation of the code.

### Original-site preservation

The source snapshot in `original-site-content.json` contains the original published copy and linked control destinations of all 19 aidanrc.com pages. The public pages integrate substantive original information into current copy, without duplicate historical wording sections or placeholder “dud” descriptions. All 26 Projects cards and four About highlights retain their short previews and link to the full project pages. The former expanded Projects descriptions are retained in `projects.json` as archival `preview_description` paragraphs with a source note; use exact original project-listing text when still accurate, change only outdated status, conflicting facts, or placeholder text, and use the current detailed page for newer projects. The original wording is preserved verbatim in the Drive original archive and red comparison text next to current black text in the new source-of-truth documents. Keep all existing links and media; retain obsolete or conflicting claims only in the historical comparison rather than presenting them as current. The 2025 cover letter remains accessible from About.

- Current editable source: https://drive.google.com/drive/folders/1vLVT0kc3M7XAY_2uknKsQGdQEvKPjvtn
- Original immutable archive: https://drive.google.com/drive/folders/1GABbfBhz_T6fZcrpAsKHCJV1HWodMzGI

- Silicon Synapse project split: `/silicon-synapse-lab/` retains Husky Carbon content and demonstration files; `/unitree-g1-motion-retargeting/` contains the ongoing G1 project. The former `#g1-behavior-cloning` anchor links to the new page. The G1 project uses the owner-provided motion-retargeting visualization as its cover and detail image. It does not represent a trained policy demonstration; a video may be added later. G1-specific skills are separate from Husky's, and Python IK is correctly identified.

- Project Arcturus and Cornerstone split: the 2019 Arduino/OpenMV project remains at /project-arcturus-personal-robot/ and links to its recovered public source repository. The 2023 Cornerstone Surveillance Robot is at /cornerstone-surveillance-robot/, with its own source link, former V2 image, five owner-provided album photographs and links to related Arcturus and NU-Tron projects. The original archive is unchanged.

### Match a job description

Both the Projects and Experience catalogs offer an optional job-description match button that opens a modal. It detects explicit whole words/phrases against the shared canonical skill vocabulary (`skills.js`), normalizes case and punctuation, and resolves known aliases and common technical plurals. Review the selected tags and rank all matching projects and experiences by the number of unique selected skills; ties retain Projects order followed by Experience order. This feature is independent of the normal multi-skill AND filter. It never sends, logs, stores, or includes the pasted text in a URL; only the other published catalog page is fetched on demand. Keyword overlap is not proof of qualification.

Run the matcher unit tests with `node --test tests/job-match.test.cjs`. With Playwright/Chromium available, run `node tests/job-match.browser.cjs` to exercise both catalog routes in desktop and mobile viewports. Set `CHROMIUM_PATH` to an installed Chrome/Chromium binary if required and `SCREENSHOT_DIR` to an existing output folder for screenshots.

- ME4550 Compressing Garbage Can and ME4508 Quadruped Leg Structural Analysis & Design Optimization: figure crops from original team/coursework reports; the reports themselves are not published. Descriptions distinguish analysis and design work from physical validation. EZ-Shop now links to the public Grocify MIT Blueprint prototype.
