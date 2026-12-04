# Contributing

Thanks for helping improve this portfolio! Suggestions, fixes and design ideas are all welcome.

## Where things live

| File | What to edit there |
| --- | --- |
| `index.html` | All text and sections (hero, projects, case studies, thesis, about, experience, education, toolkit, contact) |
| `styles.css` | Colours, fonts, spacing and layout (colours are variables at the top under `:root`) |
| `script.js` | Menu, scroll animations, nav colour that follows each section |
| `assets/` | CV |

## How to suggest a change

**Small text fix (no setup needed):**
1. Open the file on GitHub and click the pencil icon.
2. Make your change and choose **Propose changes**.
3. Open a pull request with a short description.

**Bigger changes:**
1. Fork the repository and clone your fork.
2. Create a branch: `git checkout -b my-change`.
3. Preview locally with `python -m http.server 5173` and open http://localhost:5173.
4. Commit, push to your fork and open a pull request against `main`.

## Guidelines

- Keep it a plain static site: no frameworks or build step.
- Only use facts from the CV. Don't add made-up numbers or projects.
- Check the page on a narrow (mobile) screen before submitting.

Not sure about something? Open an issue to discuss it first.
