# EvolveBA website

Source for [evolveba.co.uk](https://evolveba.co.uk): practical, plain-English resources for business analysts.

A static site (HTML, CSS and JavaScript, no build step), hosted on GitHub Pages.

| Page | File |
| --- | --- |
| Home | `index.html` |
| BA templates | `templates.html` (`toolkit.html` redirects here) |
| Training programme | `training.html` |
| AI prompt library | `prompts.html` (prompts live in `js/prompts.js`) |
| BA tools & links | `resources.html` |

The header and footer for every page are in `js/site.js`; shared styles are in `css/site.css`.
The `CNAME` file tells GitHub Pages to serve the site at evolveba.co.uk.

© Evolve BA Limited. Site content is free to use under the terms on [licence.html](licence.html).

## Updating a template or training module

1. Edit the file. For a template, save a PDF copy too (File > Save As > PDF).
2. Give the file exactly the same name as the one it replaces, in `downloads/templates` or
   `downloads/modules` (for example `07-process-modelling.pdf`).
3. On GitHub, open that folder, choose **Add file > Upload files**, drag the files in and commit.

A GitHub Action (`.github/workflows/clean-downloads.yml`) then runs automatically. It replaces the
author details in the files with "EvolveBA", removes any link to a template on your PC, and rebuilds
`downloads/evolveba-ba-templates.zip` and `downloads/evolveba-ba-training-modules.zip`. It shows a
warning on the run if an uploaded file name doesn't match a download link on the Templates or Training page.

## Weekly link check

Every Monday morning a GitHub Action (`.github/workflows/link-check.yml`, script
`.github/scripts/check_links.mjs`) checks every outside link, every link between pages and every
download file. If anything is broken it opens a **Broken links found** issue, which GitHub emails to
you, and adds a fresh report to it each week until the links are fixed. It then closes the issue
itself. To run it now, open the **Actions** tab, choose **Weekly link check** and **Run workflow**.

Sites listed under "Please check by hand" refused the automated check. They usually work fine in a
browser, so there's nothing to do unless they don't.
