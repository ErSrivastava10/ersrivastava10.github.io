# Sakshi Srivastava — personal website

Plain HTML + CSS for GitHub Pages. No build step, no JavaScript, no Jekyll.

```
index.html            About: bio, education, research interests, news, selected publications
publications.html     All papers (under review + peer-reviewed), with BibTeX links
projects.html         Current and past projects
cv.html               HTML version of the CV (links to assets/resume.pdf)
assets/css/style.css  All styling; colours are the variables at the top
assets/img/profile.jpg  Your photo — replace with a square image (e.g. 400×400)
assets/resume.pdf     PDF CV
bib/hipcw25.bib       BibTeX for the HiPCW 2025 paper
.nojekyll             Tells GitHub Pages to serve files as-is
```

## Publish

1. Create a GitHub repository named exactly `<your-username>.github.io`.
2. Upload the *contents* of this folder to the repository root.
3. Settings → Pages → Source: **Deploy from a branch**, branch **main**, folder **/ (root)**.
4. The site appears at `https://<your-username>.github.io` within a minute or two.

## Still to fill in

Search the HTML files for `TODO`:

- **Photo**: overwrite `assets/img/profile.jpg` (keep the name).
- **Google Scholar / GitHub**: the sidebar block is repeated at the top of all four pages;
  fill in the links and uncomment those two lines in each.
- **Co-authors**: replace "et al." in `index.html`, `publications.html`, `cv.html` and `bib/hipcw25.bib`.
- **Paper links**: add a PDF or DOI link next to BibTeX in `publications.html`.

## Editing tips

- News items: `<li><span class="date">Mon YYYY</span><span>What happened</span></li>` in `index.html`, newest first.
- Publication badges: `<span class="badge">` (blue), `badge alt` (grey), `badge review` (outlined, for under review).
- Update the "Updated November 2026" footer line when you change things.
- Preview locally: `python3 -m http.server 8000`, then open http://localhost:8000
