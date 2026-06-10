# Under The Radar NYC

## Overview

A listicle web app featuring 7 of NYC's best hidden gem restaurants — the spots that locals actually eat at. No sponsorships, no hype.

**Live demo GIF:** *(record with LICEcap or Kap)*

## Features

### Required Features

- [x] The web app uses only HTML, CSS, and JavaScript without a frontend framework
- [x] Front page of web app is functional and appropriately styled
  - [x] The web app displays a title
  - [x] Website displays at least five unique list items (7 restaurants)
  - [x] Each list item includes at least three displayed attributes (name, neighborhood, cuisine, price, rating, description, image)
- [x] Each list item has a corresponding page
  - [x] The user can click on each item in the list to see a detailed view, including all database fields
  - [x] The web app serves an appropriate 404 page when no matching route is defined
- [x] The webpage is styled with Picocss

### Stretch Features

- [x] List items are displayed in a unique card format with hover interactions and scroll-based fade-in animations

## How to Run

```bash
npm install
node server.js
# Visit http://localhost:3000
```

## Tech Stack

- **Backend:** Node.js + Express
- **Frontend:** Vanilla HTML, CSS, JavaScript
- **Styling:** Picocss + custom CSS (dark theme, Playfair Display + Inter)
- **Data:** In-memory JS array (7 NYC restaurants)

## Routes

| Route | Description |
|-------|-------------|
| `GET /` | Home page — full list of restaurants |
| `GET /restaurants/:id` | Detail page for a specific restaurant |
| `*` | 404 catch-all page |
