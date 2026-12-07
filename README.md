# Grounded — Second Homepage Concept

Second homepage concept for Grounded, a fictional Norwegian mindfulness coaching practice. An alternative visual direction with a warmer palette, new imagery, typography, animations, layout and button styles.

Developed as a frontend case assignment for a prospective employer, the homepage introduces individual coaching and workshops for businesses. The design and implementation are custom-built with React, CSS and GSAP.

## Design and interactions

The visual direction combines a light ivory background gradient, muted green accents, warm brown text and PP Mori typography. Photography, rounded image windows and minimal text links connect the sections visually.

- **Hero:** a full-screen photograph with dark green gradient overlays for text contrast. The heading, description and booking link appear together with a subtle upward movement and fade.
- **Intro:** two text blocks introduce the transition from a busy working day to a pause. Each block appears once as it enters the viewport.
- **Services:** three service descriptions scroll beside a shared sticky image window on desktop. Photos crossfade as the active service changes; mobile layouts show each photo with its corresponding card.
- **For businesses:** a rounded photo expands to fill the viewport while its description appears. The section stays pinned during the timed reveal, then releases automatically without requiring extra scrolling to finish the animation.
- **About and CTA:** a portrait introduces the coach, followed by a compact invitation to book a conversation. Both sections use the same text reveal as the rest of the page.
- **Links:** SVG arrows extend on hover, alongside subtle colour changes. Service and About photos zoom within their windows on hover.
- **Footer:** a horizontal layout places the logo, navigation and email address between green dividers, with copyright and legal links below. The layout stacks on smaller screens.

The mobile navigation uses a hamburger menu with an expandable link list. Text reveals respect reduced-motion preferences and remain visible when scrolling back after their first appearance.

## Built with

- **React and JavaScript** — components and page composition.
- **Vite** — local development and production builds.
- **GSAP and ScrollTrigger** — text reveals, photo transitions and the business section's temporary pin.
- **@gsap/react** — React integration and animation cleanup through `useGSAP`.
- **CSS** — Grid, Flexbox, responsive layouts, shared typography values and gradients.
- **SVG** — link arrows, the intro scroll indicator and menu icons.

Images are stored locally as WebP files, and the fonts are self-hosted.

## Run locally

Use Node.js **22.13+ (22.x)** or **24+**, and npm.

```bash
git clone https://github.com/lulu630/grounded-website-2.git
cd grounded-website-2
npm install
npm run dev
```

Open the local address printed by Vite in the terminal.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Preview the production build after running the build command. |
| `npm run lint` | Check the code with ESLint. |

## Project structure

```text
src/
├── Components/    # Navbar, Hero, Intro, Services, Bedrifter, About, Cta, Footer
├── assets/        # Self-hosted fonts and WebP images
├── App.jsx        # Homepage composition
├── App.css        # Shared component styles and section layouts
├── index.css      # Font declarations, reset and global design values
└── main.jsx       # React entry point
```

## Current scope

The project implements the homepage as a sequence of teasers for service, business, about and contact pages. Standalone pages, routing, a backend and a working booking flow are not implemented. Several navigation, booking and legal links are placeholders.

## Credits

- Photography: [Unsplash+](https://unsplash.com/plus).
- Typeface: PP Mori, sourced from [befonts.com](https://befonts.com/).

## Author

[lulu630](https://github.com/lulu630)
