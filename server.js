const express = require("express");
const path = require("path");
const restaurants = require("./data/restaurants");

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

// Helper to build HTML shell
function shell(title, bodyContent) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — Under The Radar NYC</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="/css/styles.css" />
</head>
<body>
  <header class="site-header">
    <a href="/" class="site-logo">
      <span class="logo-dot"></span>
      Under The Radar
      <span class="logo-city">NYC</span>
    </a>
    <nav class="site-nav">
      <a href="/" class="nav-link">All Spots</a>
      <span class="nav-divider">·</span>
      <a href="#about" class="nav-link">About</a>
    </nav>
  </header>

  <main>
    ${bodyContent}
  </main>

  <footer class="site-footer">
    <p>Under The Radar NYC &mdash; ${restaurants.length} spots and counting.</p>
    <p class="footer-sub">Not sponsored. Never will be.</p>
  </footer>

  <script src="/js/main.js"></script>
</body>
</html>`;
}

// HOME ROUTE
app.get("/", (req, res) => {
  const cards = restaurants.map(r => `
    <article class="restaurant-card" onclick="window.location='/restaurants/${r.id}'">
      <div class="card-img-wrap">
        <img src="${r.image}" alt="${r.name}" loading="lazy" />
        <span class="card-price">${r.price}</span>
        <span class="card-cuisine">${r.cuisine}</span>
      </div>
      <div class="card-body">
        <p class="card-neighborhood">${r.neighborhood}</p>
        <h2 class="card-name">${r.name}</h2>
        <p class="card-desc">${r.description.substring(0, 120)}…</p>
        <div class="card-footer">
          <span class="card-rating">★ ${r.rating}</span>
          <span class="card-cta">See the full scoop →</span>
        </div>
      </div>
    </article>
  `).join("");

  const body = `
    <section class="hero">
      <div class="hero-inner">
        <p class="hero-eyebrow">New York City</p>
        <h1 class="hero-title">The spots<br/>nobody's<br/>Instagramming.</h1>
        <p class="hero-sub">${restaurants.length} restaurants that locals keep to themselves. No hype. Just food that earns its reputation one plate at a time.</p>
        <div class="hero-stats">
          <div class="stat"><span class="stat-num">${restaurants.length}</span><span class="stat-label">Restaurants</span></div>
          <div class="stat"><span class="stat-num">5</span><span class="stat-label">Boroughs</span></div>
          <div class="stat"><span class="stat-num">0</span><span class="stat-label">Sponsored Posts</span></div>
        </div>
      </div>
    </section>

    <section class="list-section">
      <div class="list-header">
        <p class="section-label">The List</p>
        <h2 class="section-title">All ${restaurants.length} Spots</h2>
      </div>
      <div class="restaurant-grid">
        ${cards}
      </div>
    </section>

    <section class="about-section" id="about">
      <div class="about-inner">
        <p class="section-label">About</p>
        <h2 class="about-title">Why this list exists</h2>
        <p>NYC has thousands of restaurant guides. Most of them send you to the same 40 places. This isn't one of those. Every spot here was found by eating, asking people who actually live in the neighborhood, and following the lines — not the press releases.</p>
      </div>
    </section>
  `;

  res.send(shell("Hidden Gems", body));
});

// DETAIL ROUTE
app.get("/restaurants/:id", (req, res) => {
  const restaurant = restaurants.find(r => r.id === req.params.id);

  if (!restaurant) {
    return res.status(404).send(shell("Not Found", `
      <section class="error-page">
        <p class="hero-eyebrow">404</p>
        <h1>That spot doesn't exist.</h1>
        <p>It might've closed. It might've never been here. Either way, <a href="/">head back to the list</a>.</p>
      </section>
    `));
  }

  const tagsHtml = restaurant.tags.map(t => `<span class="tag">${t}</span>`).join("");

  const body = `
    <div class="detail-hero" style="background-image: url('${restaurant.image}')">
      <div class="detail-hero-overlay">
        <a href="/" class="back-link">← Back to all spots</a>
        <div class="detail-hero-text">
          <p class="card-neighborhood">${restaurant.neighborhood}</p>
          <h1 class="detail-name">${restaurant.name}</h1>
          <p class="detail-cuisine">${restaurant.cuisine} &middot; ${restaurant.price} &middot; ★ ${restaurant.rating}</p>
        </div>
      </div>
    </div>

    <div class="detail-body">
      <div class="detail-main">
        <div class="detail-tags">${tagsHtml}</div>
        <p class="detail-description">${restaurant.description}</p>

        <div class="detail-highlight">
          <p class="highlight-label">Must Try</p>
          <p class="highlight-value">${restaurant.mustTry}</p>
        </div>

        <blockquote class="detail-tip">
          <p><strong>Local tip:</strong> ${restaurant.tip}</p>
        </blockquote>

        <p class="detail-known">${restaurant.knownFor}</p>
      </div>

      <aside class="detail-aside">
        <div class="aside-block">
          <p class="aside-label">Hours</p>
          <p class="aside-value">${restaurant.hours}</p>
        </div>
        <div class="aside-block">
          <p class="aside-label">Address</p>
          <p class="aside-value">${restaurant.address}</p>
        </div>
        <div class="aside-block">
          <p class="aside-label">In business since</p>
          <p class="aside-value">${restaurant.founded}</p>
        </div>
        <a
          class="directions-btn"
          href="https://maps.google.com/?q=${encodeURIComponent(restaurant.address)}"
          target="_blank"
          rel="noopener"
        >Get Directions</a>
      </aside>
    </div>
  `;

  res.send(shell(restaurant.name, body));
});

// 404 CATCH-ALL
app.use((req, res) => {
  res.status(404).send(shell("Not Found", `
    <section class="error-page">
      <p class="hero-eyebrow">404</p>
      <h1>Wrong turn.</h1>
      <p>This page doesn't exist. <a href="/">Go back to the list.</a></p>
    </section>
  `));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
