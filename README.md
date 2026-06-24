# Whistle — Page Sections

Three sections from the Whistle aligners landing page (Figma), rebuilt as React
functional components for the Unbundl frontend assessment. Includes a live API
section with full loading/error handling and three interactions taken from the
design.

## Tech

- React 18 + Vite
- Plain CSS (one stylesheet per component, shared tokens in `index.css`)
- No UI libraries
- Fonts: Poppins (display) + Inter (body) via Google Fonts

## Setup

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal (usually http://localhost:5173).

## Sections built (Task A)

1. **Why Whistle?** — four feature cards (image + title + description).
2. **What sets Whistle apart?** — a Whistle vs. Other Brands comparison table.
3. **Got Questions?** — an FAQ accordion.

## Data (Task B)

- The **FAQ** section is wired to a live public API:
  `https://jsonplaceholder.typicode.com/posts?_limit=6`. Each post is mapped to
  a question (`title`) and answer (`body`). The fetch uses `useEffect` /
  `useState` and renders a skeleton while loading and a friendly message on
  error.
- The **Why Whistle?** and **comparison table** content (dental copy) does not
  map to any of the suggested public APIs, so per the brief these use local mock
  data in `src/data/`. Card images use `picsum.photos` placeholders.

## Interactions (Task C)

All three are present in the Figma:

- **FAQ accordion** — expand/collapse, one open at a time (first open by default).
- **Comparison rows** — expand/collapse to reveal a detail line (the row chevrons).
- **Feature cards** — hover lift, consistent with the design's soft visual style.

## Approach

Each section is a small, self-contained component with its own stylesheet, and
all colours/typography come from CSS variables in `index.css` so the theme stays
consistent. The FAQ demonstrates the full fetch lifecycle against a live API,
while the two content-specific sections render from local data to stay faithful
to the Figma copy. Layout is responsive down to mobile, and interactive elements
have visible focus states.

## Project structure

```
src/
  App.jsx
  index.css              # tokens + base styles
  api/
    faq.js               # live FAQ fetch (JSONPlaceholder)
  data/
    whyWhistle.js        # local mock data
    comparison.js        # local mock data
  components/
    WhyWhistle.jsx + .css
    Comparison.jsx + .css
    Faq.jsx + .css
```
