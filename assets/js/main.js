// Apply saved / system theme before paint to avoid a flash.
(function () {
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var dark = saved ? saved === "dark"
    : window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
})();

document.addEventListener("DOMContentLoaded", function () {
  // Dark-mode toggle
  var themeBtn = document.querySelector(".theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var root = document.documentElement;
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // Mobile menu
  var navBtn = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (navBtn && links) {
    navBtn.addEventListener("click", function () { links.classList.toggle("open"); });
  }

  // BibTeX toggles
  document.querySelectorAll(".bib-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var bib = btn.closest(".pub").querySelector(".bib");
      if (bib) bib.classList.toggle("open");
    });
  });

  // Footer year
  document.querySelectorAll(".year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // GitHub repository cards
  var grid = document.getElementById("repos");
  if (grid) loadRepos(grid);
});

function loadRepos(grid) {
  var user = grid.dataset.user;
  var wanted = (grid.dataset.repos || "").split(",").map(function (s) { return s.trim(); }).filter(Boolean);
  var limit = parseInt(grid.dataset.limit || "8", 10);

  if (!user || user === "YOUR_GITHUB_USERNAME") {
    grid.innerHTML = '<p class="muted">Set <code>data-user</code> in repositories.html to your GitHub username.</p>';
    return;
  }

  fetch("https://api.github.com/users/" + encodeURIComponent(user) + "/repos?per_page=100&type=owner")
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (repos) {
      var list;
      if (wanted.length) {
        list = wanted.map(function (name) {
          return repos.find(function (r) { return r.name.toLowerCase() === name.toLowerCase(); });
        }).filter(Boolean);
      } else {
        list = repos.filter(function (r) { return !r.fork; })
          .sort(function (a, b) { return b.stargazers_count - a.stargazers_count; })
          .slice(0, limit);
      }
      if (!list.length) { grid.innerHTML = '<p class="muted">No public repositories found.</p>'; return; }
      grid.innerHTML = "";
      list.forEach(function (r) { grid.appendChild(repoCard(r)); });
    })
    .catch(function () {
      grid.innerHTML = '<p class="muted">Couldn\'t load repositories right now. See them on <a href="https://github.com/' +
        encodeURIComponent(user) + '">GitHub</a>.</p>';
    });
}

function repoCard(r) {
  var a = document.createElement("a");
  a.className = "repo-card";
  a.href = r.html_url;
  a.target = "_blank";
  a.rel = "noopener";

  var h = document.createElement("h3");
  h.textContent = r.name;
  var p = document.createElement("p");
  p.textContent = r.description || "No description.";

  var meta = document.createElement("div");
  meta.className = "repo-meta";
  if (r.language) meta.appendChild(metaItem("fa-solid fa-code", r.language));
  meta.appendChild(metaItem("fa-regular fa-star", r.stargazers_count));
  meta.appendChild(metaItem("fa-solid fa-code-fork", r.forks_count));

  a.append(h, p, meta);
  return a;
}

function metaItem(icon, text) {
  var span = document.createElement("span");
  var i = document.createElement("i");
  i.className = icon;
  span.append(i, " " + text);
  return span;
}
