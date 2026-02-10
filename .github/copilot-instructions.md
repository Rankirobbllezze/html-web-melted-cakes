# MeltedCakes Project - AI Agent Instructions

## Project Overview
This is a static HTML/CSS website project for "MeltedCakes". The project uses a simple folder structure with HTML at the root and stylesheets organized in the `css/` directory.

## Project Structure
- `index.html` - Main entry point; currently a template with linked stylesheet
- `css/` - Stylesheet directory (currently empty, add `Style.css` here)
- `Assets/` - Directory for images, fonts, and other static resources (currently empty)

## Key Patterns & Conventions

### HTML Organization
- Use semantic HTML5 tags (`<header>`, `<main>`, `<section>`, `<footer>`, etc.)
- All CSS is linked via `<link>` tags in the `<head>`
- The stylesheet is referenced as `css/Style.css` - maintain this relative path

### CSS Structure
- Central stylesheet: `css/Style.css` (referenced in `index.html`)
- Use class-based selectors for styling components
- Organize styles by component/section with clear comments

### Asset Management
- Place images and fonts in `Assets/` directory
- Reference assets with paths like `Assets/image-name.png`
- Keep asset names lowercase with hyphens (e.g., `hero-banner.jpg`, not `HeroBanner.jpg`)

## Development Notes
- This is a static HTML project (no build step required)
- View changes by opening `index.html` directly in a browser
- No JavaScript framework or build tools currently configured
- Keep the project simple - maintain plain HTML/CSS until complexity warrants additional tooling

## Common Tasks
- **Adding new pages**: Create new `.html` files at the root level, link from navigation
- **Styling**: Edit `css/Style.css` or create component-specific stylesheets in `css/`
- **Adding images**: Place in `Assets/` and reference with relative paths
