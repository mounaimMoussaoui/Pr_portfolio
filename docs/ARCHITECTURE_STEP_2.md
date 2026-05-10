# Step 2 — Visual System Architecture

This step improves the portfolio UI/UX by adding a reusable visual system.

## New UI components

### Container
Keeps all sections aligned with the same max-width and horizontal padding.

### Section
Wraps every portfolio section with consistent spacing and optional IDs for navigation.

### Reveal
Adds scroll-based entrance animation using Motion. It prevents every component from repeating animation code.

### MetricCard
Small reusable stat card used in the Hero section.

### TechPill
Reusable pill for technologies, tools, and stack keywords.

## CSS system

### page-shell
Global page wrapper for background, text color, and dark mode transition.

### aurora-bg
Modern soft gradient background. It makes the site feel more premium without hurting readability.

### grid-overlay
Subtle technical grid. It gives a developer/engineering feeling.

### glass-card
Reusable card style with border, transparency, blur, and shadow.

### gradient-text
Modern text gradient used for strong titles.

### section-divider
Consistent section separation.

## Why this architecture exists

Instead of styling every section manually, the design is centralized. This makes the portfolio easier to maintain, easier to redesign, and more consistent across all languages and sections.
