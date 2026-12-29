# Modular site structure: plan

Status: plan only, written 27 December 2026 and updated 29 December. Nothing here is built, and the live site does not depend on it.

## Decided so far

- **Google Drive stays the master copy for now.** The content files are the website's working copy of the approved text. If the two disagree, Drive wins, unless the change is still waiting on the editor's [Copy to Drive list](local-editor-plan.md#keeping-google-drive-up-to-date).
- **The "Read full description" boxes are gone.** They were removed on 29 December 2026, and their text is kept in the [description record](project-descriptions.md).

## Goal

Within the website, each project, job, photo and sentence should be stored once, in a small content file. A build command turns those files into the pages you have now. To add a project, you fill in one file and drop in photos. The card, page, skill tags, Next links, sitemap and data files follow from it.

The [local editor](local-editor-plan.md) would be a friendly way to change these same files. You could also edit them by hand.

## What makes the site hard to edit today

- **There is no single source.** The text is in the HTML. `projects.json` holds part of it, in two formats: some projects use `paragraphs`, eight use `sections`, and six have no `route` (page address).
- **Some text exists in one place only.** The short text on the 26 Projects cards is in `projects/index.html`, and `projects.json` has a different `summary`.
- **One edit can mean many files.** The header, footer and page head are copied into all 37 pages. A new project needs a page, a card, a data entry, a sitemap line, a page-list line and a changed Next link on its neighbour.
- **Photo details are split up.** `media.json` lists 125 images, and 76 images that the site uses are missing from it. Captions are in the HTML, and sources are in `media-provenance.json`.
- **The generator is not in this repository.** The README names `recreate_site.py`, kept elsewhere. Pages have since been edited directly, so running it could undo those edits.

## Proposed folders

```text
content/
  site.json                 name, menu, footer links, contact details, shared labels
  order.json                order of projects and jobs, categories, About highlights
  skills.json               skill list and alternate spellings
  home.json  about.json  contact.json  news.json
  media.json                one entry per photo, video or PDF
  projects/
    nest.json               one file per project
    vex-robotics.json
  experience/
    spacex.json             one file per job
templates/
  page.html                 head, header, footer
  project-card.html         used on Projects and About
  experience-card.html
  project-page.html
  sections/                 one small template per section type
tools/
  build.py                  content + templates -> pages
  check.py                  finds mistakes before publishing
  editor/                   the local editor, added later
assets/                     unchanged, so existing links keep working
```

The build writes finished pages to the paths they have today, such as `nest/index.html`. GitHub Pages keeps publishing the same way, and no address changes.

## A project file

This shortened example uses the current NEST text.

```json
{
  "slug": "nest",
  "title": "NEST",
  "category": "Research",
  "status": null,
  "card": {
    "image": "nest-full-robot",
    "text": "Research on cooperative lunar exploration with MiniCOBRA snake robots. I led SolidWorks mechanical development and fabrication, alongside ROS 2 and Gazebo modeling."
  },
  "skills": {
    "featured": ["Locomotion", "CAD", "Dynamixel", "Prototyping", "Leadership"],
    "more": ["3D printing", "Robotics", "Research"]
  },
  "sections": [
    {
      "type": "opening",
      "heading": "What is NEST?",
      "text": ["I initially co-led NEST with fellow student and undergraduate researcher Brandon Petersen, taking responsibility for mechanical development. In October 2026, I became the lead of the project."],
      "photo": "nest-emblem"
    },
    { "type": "gallery", "heading": "Inside the MiniCOBRA build", "columns": 3, "photos": ["nest-bench", "nest-station"] }
  ],
  "archived_description": ["The longer description from the former card box"]
}
```

Rules:

- Text is plain text with bold, italics and links only. It cannot contain raw HTML, so a typing mistake cannot break a page.
- `slug` is the page address. It does not change after publishing unless a redirect is added.
- `status` separates finished, ongoing and proposed work, and is shown only when set.
- Next links come from `order.json`, so no project can be skipped or left without one.

## Reusable parts

The project pages have about 135 sections built from 26 combinations of style names. Most of them are versions of a few layouts. These parts would cover them:

| Part | Used for | Current markup |
| --- | --- | --- |
| Project card | Projects, About | `.project-row` |
| Experience card | Experience | `.experience-row` |
| `opening` | Title, tags, first text and main photo | `.chapter.opening` |
| `text-photo` | Text beside a photo, left or right | `.chapter.paired`, `.left`, `.right` |
| `text` | Text across the page | `.chapter.wide` |
| `gallery` | Two to four columns of photos | `.plates` |
| `video` | YouTube or hosted video with caption | `.film`, `.project-video` |
| `diagram` | Software screens, plots and drawings, never cropped | `.screen`, `.diagram` |
| `steps` | A process shown as steps | `.pipeline` |
| `metrics` | Results with labels | `.metrics` |
| `links` | Repository, report and related-project buttons | `.repository`, `.button` |
| `logos` | Sponsors | `.sponsors` |
| Shared parts | Photo with caption, skill tags, end links, header, footer | `.shot`, `.skill-tags`, `.turn` |

One-off looks, such as the underwater and pool sections of the AUV page, become a `style` option on a normal section. They keep their appearance, and new pages do not have to use them.

## Photos, videos and PDFs

Each item has one entry in `content/media.json`:

```json
"nest-bench": {
  "file": "assets/nest-bench.webp",
  "alt": "MiniCOBRA modules on the assembly bench",
  "caption": "MiniCOBRA modules on the assembly bench",
  "credit": null,
  "source": "Where the original is kept",
  "width": 2400,
  "height": 1351
}
```

When a photo is added, the tool would:

1. Copy it, and leave your original untouched.
2. Remove hidden details such as GPS location.
3. Save a web-sized WebP copy and record its size, which prevents page jumps.
4. Require alt text, and ask for a caption and credit.

Approved captions and credits, including Cambridge University, move across unchanged. The checker reports missing credits, files that are missing, and files that no page uses. It never deletes a file by itself.

## Common tasks afterwards

| Task | What you would do |
| --- | --- |
| Change a sentence | Edit it in one content file. |
| Add a project | Copy a starter file, fill it in, add its name to `order.json`. |
| Add a section | Add a block to `sections` and choose its type. |
| Add a photo | Add it to `media.json`, then use its name in a section. |
| Reorder projects | Move a line in `order.json`. Next links follow. |
| Hide a project | Mark it as a draft. It stays in the files but is not published. |

Then run the build and the checks. The editor would do both for you.

## Checks before publishing

- Every project has a title, category, card text, card image and at least one section.
- Every photo exists and has alt text, and every internal link works.
- Every skill tag is in the skill list, and the card and page use the same tags.
- The sitemap, page list and canonical addresses match the pages.
- Existing metadata and job-matcher tests pass.
- The built pages match the content files, so nobody has edited a page by hand and lost it.

## Technology

Use Python with Jinja templates and JSON files. The existing metadata test is already Python, the build stays small, and there is no framework to keep updated. JSON is less pleasant to type than YAML, but the editor can rewrite it without losing anything, and the site already uses it.

## Moving the site across

Each step is its own pull request and leaves the site working.

1. **Extract.** A script reads the current HTML into content files. The current pages are the starting point, because they are what is published. Differences from the Drive documents are listed for you to settle, and are not changed automatically.
2. **Build and compare.** Build into a separate folder and compare with the current pages: same text, links, photos, captions and order, and matching screenshots on phone, tablet and desktop. Differences are fixed in the templates, not accepted.
3. **Shared parts first.** Switch the header, footer and page heads.
4. **Experience pages.** Six similar pages make a good trial.
5. **Project pages.** Do the 13 newer layouts first, then the 13 older ones, which have more one-off sections.
6. **Home, About, Projects, Experience and Contact.**
7. **Generate the data files.** `projects.json`, `media.json`, `news.json`, `generated-pages.json` and `sitemap.xml` become build outputs in their current formats.
8. **Tidy up.** With your approval, retire the unused `app.js`, `style.css` and `professional.css`, and review the 16 media files and PDFs in `assets/` that no page uses.

To undo any step, revert its pull request.

## Decisions for you

1. **Should the older project pages keep their individual layouts?** Recommended: keep them during the move, then decide page by page.
