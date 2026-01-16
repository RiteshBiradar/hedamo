# Product Registry – Institutional Interface

A calm, premium product listing interface designed for financial regulators, healthcare platforms, and government dashboards.

## Design Philosophy

This interface prioritizes **clarity, trustworthiness, and restraint**:
- Minimal, institutional styling with no decorative elements
- Clear information hierarchy and semantic typography
- Subtle, purposeful interactions (150–250ms transitions)
- Accessible keyboard navigation and focus states
- Responsive grid layout that adapts gracefully

## Project Structure

```
src/
├── components/           # React components
│   ├── ProductList.jsx   # List view with filters
│   ├── ProductCard.jsx   # Individual product card
│   ├── ProductDetail.jsx # Detail/disclosure view
│   ├── Filters.jsx       # Search, filter, and sort controls
│   └── *.css             # Component-scoped styles
├── data/
│   └── mockData.js       # Static product database (8 products)
├── utils/
│   └── helpers.js        # Formatting, search, sort, filter utilities
├── styles/
│   └── global.css        # Design system, typography, spacing scales
├── App.jsx               # Root component with state management
├── App.css               # App-level transitions
└── main.jsx              # React entry point

index.html               # HTML shell
vite.config.js          # Vite configuration
package.json            # Dependencies and scripts
```

## Features

### Product List View
- **Search**: Filter by product name or producer name (instant)
- **Category Filter**: Dropdown filter across 4 categories
- **Status Filter**: Draft / Submitted / Published
- **Sort Options**:
  - Last updated (newest/oldest)
  - Name (A–Z / Z–A)
- **Visual Feedback**: Active filters highlighted, result count displayed
- **Responsive Grid**: 1–3 columns depending on screen size
- **Empty State**: Helpful message when no results match filters

## Running the Project

### Development
```bash
npm install
npm run dev
```
Server runs at `http://localhost:5173/`

### Build for Production
```bash
npm run build
npm run preview
```
