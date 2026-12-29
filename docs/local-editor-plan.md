# Local website editor: plan

Status: plan only, written 27 December 2026 and updated 29 December. No part of the editor is built.

Decided 29 December 2026: Google Drive stays the master copy for now.

## Goal

You run one command on your computer. Your website opens in the browser exactly as visitors see it, except that you can click on text, photos and cards to change them. When you are happy, you press Publish and the live site updates.

"Console editor" is taken to mean the click-to-edit builder that your previous site used. If you meant a different tool, the features below may need adjusting.

## How it would feel to use

```bash
python3 tools/editor
```

1. The editor gets the latest version from GitHub and opens the site at a local address such as `http://127.0.0.1:8900`.
2. A slim bar at the top shows **Edit / Preview**, the page list, phone, tablet and desktop widths, **Undo**, and **Publish**.
3. Point at something editable and it gets an outline. Click it to edit.
4. Changes are saved on your computer as you go. Nothing goes online yet.
5. **Publish** lists every change as before and after, runs the checks, and sends the update.

| Click on | You can |
| --- | --- |
| Text or a heading | Type in place. Bold, italics and links are available. |
| A photo | Replace it, or edit its caption, alt text and credit. |
| A gallery | Add, remove and drag to reorder photos. |
| A project card | Edit its text, image, category and skill tags. |
| The space between sections | Add a section from the list of reusable types. |
| A section's handle | Move, duplicate or hide it, or change its layout. |
| **New project** | Fill in a short form. The page and card are created as a draft. |

Text that appears in several places is stored once. If you rename a project, the editor lists everything that will change, such as its card and the Next button before it.

## How it works

```text
 browser (127.0.0.1 only)            your computer                      online
 page with click-to-edit layer  -->  small Python server
                                      |-- saves to content/*.json
                                      |-- rebuilds the affected pages
                                      `-- on Publish: checks, commit, push  -->  GitHub  -->  live site
```

- The editor changes **content files**, not finished HTML. That is why it depends on the [modular structure](modular-structure-plan.md).
- In the local view, each editable item carries a hidden label saying where it is stored, for example `projects/nest: section 2, paragraph 1`. Published pages never contain these labels or any editor code.
- The preview uses the same templates as the live site, so they match.

### Recommended tools

| Piece | Choice | Reason |
| --- | --- | --- |
| Server | Python with a small web framework such as Flask | Matches the site builder. Python is already on your computer; Flask would need installing. |
| Editing layer | Plain JavaScript, no framework | The site already works this way. |
| Images | Pillow | Resizes photos and removes hidden details. |
| Publishing | Your existing `git` and `gh` sign-in | The editor never sees or stores a password or token. |

A ready-made system such as Decap CMS or TinaCMS is the main alternative. It would save building the forms, but it brings its own setup and may not fit clicking directly on these pages. Spend a short trial on one before starting phase 2, in case it is good enough.

## Publishing

Two choices appear when you press Publish:

- **Send for review (default).** Creates a branch and a pull request, as this project does now. The site updates when you merge.
- **Publish now.** Sends straight to `main`. It asks you to confirm, and is meant for small text fixes.

In both cases the editor:

1. Gets the latest `main`. If the same text changed online, it stops and shows both versions.
2. Rebuilds the site and runs the checks. A failed check blocks publishing and links to the problem.
3. Shows every change, including added photos and PDFs, since anything published is public.
4. Commits only the files it changed. It never force-pushes, and never includes unrelated work in the folder.
5. After an update to `main`, waits for GitHub Pages and confirms that the live page has the new text.

**Undo a publish** creates a new commit that reverses it, so no history is lost.

## Keeping Google Drive up to date

Drive holds the master text, so an edit made in the editor is not finished until Drive has it too. The editor never opens or changes Drive. It helps you do that step:

1. Each time you publish, it adds your text changes to a **Copy to Drive** list. Each entry has the page, a link to its Google Doc from `content-manifest.json`, the old text and the new text, with a Copy button.
2. You paste the change into the Google Doc and tick it off. The bar at the top shows how many are waiting.
3. When you bring newer text in from Drive, the editor shows each difference and you choose what to accept. It warns you first if the list is not empty, because older Drive text could undo a published edit.

If you make a large change to the wording, start in Drive. The editor suits small fixes, photos and layout.

## Safety

- The server accepts connections from your own computer only. It also checks a one-time key and the page address, so another website open in your browser cannot send it commands.
- It can write only to `content/`, `assets/` and the built pages. File names that point elsewhere are refused.
- Text is cleaned on save. Pasted formatting and scripts are removed.
- Photos lose GPS and camera details before they are saved. Originals are never changed.
- Skill tags come from the existing list. Adding a new skill is a separate, deliberate step.
- The preview does not send the contact form.
- Google Drive, your other repositories and the original archive are never touched.

## Build phases

Each phase is useful by itself and has a clear finish line.

| Phase | What you get | Done when | Size |
| --- | --- | --- | --- |
| 0. Structure | Content files and builder | Built pages match today's pages with no differences | Large |
| 1. Local preview | One command opens the site and refreshes after a file edit | It starts on your computer from the README steps | Small |
| 2. Text editing | Click, type, save, undo | Any sentence on any page can be changed, and only that text changes | Medium |
| 3. Publishing | Review list, checks, pull request, publish now, Copy to Drive list | A test change goes live, appears on the Drive list, and is then undone | Medium |
| 4. Photos | Replace, add, caption, credit, reorder | A gallery photo can be added without touching a file | Medium |
| 5. Cards and sections | New project, new section, reorder, drafts | A complete test project can be made in the browser | Large |

Phase 0 is most of the groundwork. Phases 0 to 3 give you a working text editor. Stop there for a while and use it before deciding on 4 and 5.

**If you want something sooner:** a smaller version could edit text directly in the current HTML files. It would be quicker to build, but repeated text would have to be changed in each place, and adding projects would stay manual. It would mostly be replaced later, so it is not recommended.

## How it would be tested

- Edit one sentence on each kind of page, and confirm that only the expected files change.
- Try awkward text: quotes, `C++`, `A*`, accents, long links, empty fields and pasted Word text.
- Close the browser or stop the server while editing, and confirm that saved work is still there.
- Change the same sentence online and locally, and confirm that the editor stops and shows both.
- Send requests from another website and with unsafe file names, and confirm that they are refused.
- Confirm that published pages contain no editor code.
- Use the editor with the keyboard alone.

## Risks

| Risk | Response |
| --- | --- |
| Older Drive text overwrites a published edit | Keep the Copy to Drive list, and approve each difference when bringing text in from Drive. |
| The old generator overwrites an edit | Do not run `recreate_site.py` once phase 0 is done. The new builder replaces it. |
| The move changes approved wording | Copy text from the current pages by script, and require a comparison with no differences. |
| Something private is published | Show every new file before publishing, and remove hidden photo details. |
| The editor becomes a project of its own | Stop after phase 3 unless you need more. |

## Decisions for you

1. **Default publishing.** Should Publish create a pull request, or go straight to the live site? Recommended: a pull request by default, with "Publish now" available.
2. **First version.** Is text editing and publishing (phases 0 to 3) enough to start with? Recommended: yes.
