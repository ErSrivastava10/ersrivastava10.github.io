# Personal academic website

A plain HTML/CSS/JS site for GitHub Pages — no build step, no Jekyll.

```
index.html            About page (bio, photo, social icons, research interests, news)
publications.html     Papers grouped by year, with PDF/Code/Bib buttons
repositories.html     GitHub repo cards, loaded live from the GitHub API
assets/css/style.css  All styling (light + dark theme)
assets/js/main.js     Dark-mode toggle, mobile menu, Bib toggles, repo cards
assets/img/profile.jpg  Your photo (replace; portrait ~464×536 works best)
assets/resume.pdf     Your CV (replace)
.nojekyll             Tells GitHub Pages to serve files as-is
```

## Publish it

1. On GitHub, create a repository named exactly **`<your-username>.github.io`**.
2. Upload the contents of this folder (not the folder itself) to the repo root, or:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set *Source* to **Deploy from a branch**, branch **main**, folder **/ (root)**.
4. After a minute the site is live at `https://<your-username>.github.io`.

## Personalise it

- **Name**: search for `Your Name` across all three HTML files and replace it.
- **About page**: edit the paragraphs, links and the `news` table rows in `index.html`.
  Newest items go at the top: `<tr><th>Date</th><td>What happened</td></tr>`.
- **Social icons**: fill in your email, Google Scholar ID, GitHub username and LinkedIn handle.
  Remove any `<a>` you don't need. More icons: <https://fontawesome.com/icons> and <https://jpswalsh.github.io/academicons/>.
- **Photo / CV**: overwrite `assets/img/profile.jpg` and `assets/resume.pdf` (keep the names).
- **Publications**: copy one `<li class="pub">…</li>` block per paper; add a new
  `<h2 class="year-heading">` + `<ol class="pubs">` per year. The short label (e.g. `CGO`, `TACO`) goes in `<span class="venue">`.
- **Repositories**: in `repositories.html`, set `data-user="your-username"`.
  To pin specific repos in a set order: `data-repos="repo-a,repo-b,repo-c"`.
- **Colors**: change the variables at the top of `assets/css/style.css` (`--nav-bg` is the blue bar).

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```
