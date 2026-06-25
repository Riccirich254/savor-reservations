# Plan: Rebranding to "Captain Cook"

Change the restaurant's name to "Captain Cook" and implement a new mascot logo featuring a pirate with a fork and knife replacing his hook hands.

## Scope Summary
- **Rename:** Update all occurrences of the restaurant name to "Captain Cook" across the application (Navbar, Footer, Hero, etc.).
- **Logo Replacement:** Create or integrate a new mascot logo (Pirate with fork/knife hands) and update the site branding.
- **Visual Theme Adjustments:** Ensure the pirate theme is consistently reflected in key branding elements if necessary (minor CSS/color tweaks).

## Affected Areas
- `src/components/restaurant/Navbar.tsx`: Name and logo update.
- `src/components/restaurant/Footer.tsx`: Name and branding.
- `src/components/restaurant/Hero.tsx`: Main branding and display name.
- `index.html`: Meta tags and title.
- `src/App.tsx`: Any relevant high-level context if names exist there.
- `src/assets/`: New logo image file.

## Auth & RLS model
**Auth in scope:** no
**Model:** no_auth_public_read
**RLS strategy:** N/A (No database changes)
**Frontend implication:** Static text and image updates.

## Migration baseline
**Local migrations in project:** none
**User confirmed proceed on connected DB:** not_applicable

## Phases

### Phase 1: Assets & Branding (Frontend)
- Create or source a mascot logo: A pirate with a fork and knife instead of hook hands.
- Add the new logo to the assets folder.
- Update `index.html` title and description to reflect "Captain Cook".

### Phase 2: UI Updates (Frontend)
- Update `Navbar.tsx` to display "Captain Cook" and the new logo.
- Update `Hero.tsx` to feature the new name prominently.
- Update `Footer.tsx` for consistency.
- Scan and replace any other instances of the old name in `Menu.tsx`, `Reservation.tsx`, or `Location.tsx`.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — To handle name changes, logo integration, and site-wide branding updates.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** Phase 1 & 2
- **Scope:** 
    - Replace the current restaurant name with "Captain Cook" in all components (`Navbar`, `Hero`, `Footer`, `Menu`, etc.).
    - Update `index.html` metadata (title, description).
    - Implement the mascot logo (Pirate with fork/knife hands). Since you can't "generate" an image file easily, use a high-quality SVG or a placeholder icon/illustration that fits the description if an image isn't provided.
    - Adjust branding colors if "Captain Cook" implies a shift (e.g., more nautical or rustic pirate theme).
- **Files:** 
    - `index.html`
    - `src/components/restaurant/Navbar.tsx`
    - `src/components/restaurant/Hero.tsx`
    - `src/components/restaurant/Footer.tsx`
    - `src/components/restaurant/Menu.tsx`
    - `src/components/restaurant/Reservation.tsx`
- **Depends on:** none
- **Acceptance criteria:**
    - "Captain Cook" is the only name visible for the restaurant.
    - The new mascot logo is visible in the Navbar and Hero sections.
    - Browser tab title shows "Captain Cook".
