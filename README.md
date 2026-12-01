# Maram Dridi — Portfolio

A responsive, multi-page personal portfolio built with HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Run locally

Open `index.html` in a browser, or serve this folder with a static web server. The pages link to each other using relative paths, so keep the folder structure intact.

## Pages

- `index.html` — introduction and links to work
- `about.html` — background, interests, and goals
- `skills.html` — editable skill indicators
- `projects.html` — example project gallery
- `experience.html` — internship placeholders for Tunisie Telecom and CNI
- `education.html` — editable education and certification details
- `contact.html` — contact links and client-side form validation

## Personalize before publishing

- Replace `images/profile.svg` with a personal portrait. Update the image paths and alt text on `index.html` and `about.html` if you use a different filename.
- Replace `files/cv.pdf` with your real CV. The included PDF is an explicitly marked placeholder.
- Update the sample email, GitHub, and LinkedIn links in `index.html`, `contact.html`, and the project cards.
- Replace example project descriptions, repository links, demo links, and preview images with verified information.
- Fill in the bracketed experience, education, and certification details with your own information.
- Edit the skill percentages in `skills.html`. Keep each displayed percentage, progress-bar `--level` value, and `aria-valuenow` in sync.
- The contact form does not send or store messages. Connect it to a backend or a form service before presenting it as a working contact form.

Google Fonts and Font Awesome are loaded from their hosted CDNs and require an internet connection. The rest of the site is static.
