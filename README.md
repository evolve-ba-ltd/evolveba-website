# EvolveBA website

Source for [evolveba.co.uk](https://evolveba.co.uk): practical, plain-English resources for business analysts.

A static site (HTML, CSS and JavaScript, no build step), hosted on GitHub Pages.

| Page | File |
| --- | --- |
| Home | `index.html` |
| BA toolkit | `toolkit.html` |
| Training programme | `training.html` |
| AI prompt library | `prompts.html` (prompts live in `js/prompts.js`) |
| BA tools & links | `resources.html` |

The header and footer for every page are in `js/site.js`; shared styles are in `css/site.css`.
The `CNAME` file tells GitHub Pages to serve the site at evolveba.co.uk.

© Evolve BA Limited. All rights reserved.

## Updating a template

1. Edit the file in Word or Excel and save a PDF copy (File > Save As > PDF).
2. Give both files exactly the same name as the ones in `downloads/templates`.
3. On GitHub, open `downloads/templates`, choose **Add file > Upload files**, drag the files in and commit.

A GitHub Action (`.github/workflows/clean-templates.yml`) then runs automatically. It replaces the
author details in the files with "EvolveBA", removes any link to a template on your PC, and rebuilds
`downloads/evolveba-ba-toolkit.zip`. It shows a warning on the run if an uploaded file name doesn't
match a download button on the Toolkit page.
