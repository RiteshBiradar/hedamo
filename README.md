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

### Product Card
- Product name (primary)
- Producer name (secondary)
- Status badge (color-coded)
- Category and last updated date
- Hover state with subtle lift effect
- Keyboard accessible (Tab, Enter)

### Product Detail View
- **Back Navigation**: Return to list with Escape key or button
- **Disclosure Summary**: Producer, status, declared date, evidence count
- **Version History**: Clean vertical timeline showing all versions with dates and status
- **Disclaimer**: Prominent but tasteful disclaimer banner
- **Sidebar**: Quick reference info (category, last updated, product ID)
- **Smooth Transitions**: 150–200ms fade-in animations

### Interaction States
- ✅ Loading states (subtle opacity change)
- ✅ Empty state when filters return no results
- ✅ Hover/focus states on all interactive elements
- ✅ Keyboard navigation (Tab, Enter, Escape)
- ✅ Smooth transitions between views

## Design System

### Spacing Scale
- 4px, 8px, 16px, 24px, 32px, 48px, 64px

### Typography
- **Page Title**: 2rem, weight 600
- **Section Headers**: 1.25rem, weight 600
- **Body Text**: 1rem, weight 400
- **Secondary/Meta**: 0.875rem, color #999999

### Color Palette
- **Base**: Off-white (#fafaf8), white (#ffffff), text (#2c2c2c)
- **Accent**: Muted blue-grey (#4a7c8c) for interactions
- **Status Badges**:
  - Draft: Muted grey (#b0b0ac)
  - Submitted: Muted amber (#b8860b)
  - Published: Calm green (#6b8e6f)
- **Borders**: Light (#e5e5e3) and medium (#d0d0cd)

### Shadows
- Extremely subtle or none
- Used minimally for depth (0–8px blur, 4–8% opacity)

### Transitions
- Standard: 200ms ease-out
- Fast: 150ms ease-out
- Applied to border, background, transform properties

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

## Code Quality

### Component Boundaries
- **ProductList**: Manages list view and state orchestration
- **ProductCard**: Reusable product display component
- **Filters**: Search, category, status, and sort controls
- **ProductDetail**: Disclosure summary, version history, sidebar
- **App**: Root component and view switching

### Naming Conventions
- BEM-style CSS class names (e.g., `.product-card__title`)
- Semantic HTML with ARIA labels
- Descriptive function names (e.g., `searchProducts`, `formatDate`)

### Minimal Comments
Comments used only where logic isn't immediately clear; code is self-documenting through clear naming.

## Data

### Mock Products
8 product examples across 4 categories:
- Financial Instruments (3 products)
- Healthcare (2 products)
- Environmental (2 products)
- Food & Agriculture (1 product)

Each product includes:
- Name, category, producer, status
- Last updated timestamp
- Version history (2–3 versions each)
- Evidence count
- Disclosure summary fields

### Data Structure
```javascript
{
  id: '1',
  name: 'Product Name',
  category: 'Category',
  producer: 'Producer Name',
  status: 'Draft|Submitted|Published',
  lastUpdated: ISO8601 timestamp,
  declaredOn: ISO8601 timestamp,
  evidenceCount: number,
  versions: [
    { date, status, description }
  ]
}
```

## Accessibility

- ✅ Semantic HTML (buttons, labels, links)
- ✅ ARIA labels on inputs and buttons
- ✅ Keyboard navigation (Tab, Enter, Escape)
- ✅ Focus states on all interactive elements
- ✅ Color + text to distinguish status badges
- ✅ Screen reader friendly (skip links, alt text potential)

## Browser Support

Modern browsers with ES6 support:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## License

This is a demonstration project for institutional frontend design.
