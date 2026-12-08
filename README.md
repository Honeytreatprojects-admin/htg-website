# Honeytreat Group website

Static multi-page site for honeytreatgrp.com, served by GitHub Pages.

Pages: index, about, services, work, csr, careers, contact, privacy, terms, and 404 (shown for any wrong address).

## Editing
Edit the `.html` files directly. The header and footer are repeated on every page, so a change to either must be made on all ten pages.

Do not run `build.py`. It is out of date: it still has placeholder social links, stock photos and none of the recent footer changes, so running it would overwrite the live pages.

| What | Where |
| --- | --- |
| Styles | `assets/css/styles.css`, `assets/css/enhancements.css` |
| Font (Plus Jakarta Sans, self-hosted) | `assets/fonts/`, declared at the top of `styles.css` |
| Menu, contact form, work gallery | `assets/js/main.js` |
| Careers application form | `assets/js/careers-apply.js` |
| Backup photo when an image fails | `assets/js/image-fallback.js` (uses each image's `data-fallback`) |
| Scroll and image animations | `assets/js/motion.js` |
| Photos | `assets/img/site/` |

`404.html` uses root-relative links (`/assets/...`, `/about`) so it works at any address depth. Keep it that way when editing.

## Forms
Both forms send to Formspree at `https://formspree.io/f/mdezkyly`:
- Contact form: set in `assets/js/main.js` (`FORM_ENDPOINT`). It requires the consent tick box.
- Careers form: set in the form's `action` in `careers.html`. It requires a CV upload (PDF, DOC or DOCX, up to 5 MB).

The Formspree free plan does not accept file uploads, so careers applications with a CV will fail until the plan is upgraded or the CV upload is replaced.

## Footer links
- Social: Instagram and LinkedIn. Facebook is removed until the Group page exists.
- Honeytreat app: "Staff and client sign-in" goes to `https://app.honeytreatgroup.com/login`.

## Open items
1. Decide how to take CVs on the Formspree free plan.
2. Replace the stock photos on the "Our work" page with real project photos, or label them as illustrations.
3. Check the homepage with Lighthouse (mobile). The target is main content in under 2.5 seconds.
4. Confirm the job listings on `careers.html` are current.
5. Delete or update `build.py`.
