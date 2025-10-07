# Results Summary Mini App

A small, responsive React app that displays a results summary card with category scores. Built with Vite, React, and Tailwind CSS. Inspired by the Frontend Mentor "Results summary component" challenge.

## Features

- Responsive layout (mobile-first) with Tailwind CSS
- Results card with gradient background and score circle
- Summary list with per-category icons and color accents
- Data-driven from `public/data.json`

## Tech Stack

- React + Vite
- Tailwind CSS

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
src/
  App.jsx
  index.css
  main.jsx
  assets/
    images/
      icon-reaction.svg
      icon-memory.svg
      icon-verbal.svg
      icon-visual.svg
  components/
    ResultsSummary.jsx
    ResultCard.jsx
    SummaryList.jsx
    SummaryItem.jsx
  pages/
    ResultsSummary.jsx (not used directly; main is under components/)
public/
  data.json (category, score per item)
```

## How Icons Are Wired

Icons are colocated under `src/assets/images`. In `src/components/SummaryList.jsx`, a simple category-to-icon map selects the correct icon for each item based on the `category` coming from `public/data.json`, and passes it to `SummaryItem` as the `icon` prop.

If you change category names in `data.json`, update the `categoryToIcon` keys accordingly.

## Responsiveness

Mobile-first Tailwind classes are applied across components:

- `ResultsSummary.jsx`: stacks column on small screens, row on `md+`; constrained by `max-w-[48rem]`
- `ResultCard.jsx`: full width on mobile; responsive padding, circle, and text sizes
- `SummaryList.jsx`: full width on mobile; button becomes full width on mobile
- `SummaryItem.jsx`: rows expand to full width and adjust padding on mobile
- `App.jsx`: uses `min-h-screen` with mobile padding; centers on desktop

You can tweak breakpoints or spacing by editing Tailwind classes in each component.

## Customization

- Update colors: Tailwind utility classes in components (e.g., `bg-*`, `text-*`)
- Adjust breakpoints: change `md:` prefixes or add more (e.g., `lg:`)
- Replace icons: drop new assets into `src/assets/images` and update the mapping
- Modify data: edit `public/data.json` (expects an array of `{ category, score }` and optionally `icon` if you decide to inline paths)

## Scripts

- `dev`: start Vite dev server
- `build`: production build
- `preview`: preview the build locally

## Acknowledgements

- Challenge inspiration: Frontend Mentor
- Built with React, Vite, and Tailwind CSS
