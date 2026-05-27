# OmahKopi ☕

**A warm, elegant, mobile-first coffee shop website built for ambience-driven branding.**

OmahKopi is a modern coffee shop website designed to communicate a cozy atmosphere, affordable premium menu, scenic views, and a polished customer experience. The project combines visual storytelling, lightweight motion, responsive layouts, and clean content structure to create a portfolio-level hospitality website.

---

## Project Preview

> Replace this placeholder with production screenshots before publishing the portfolio.

![OmahKopi Website Preview](./public/preview/omahkopi-preview.png)

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| **ReactJS** | Component-based UI architecture for the website experience. |
| **Tailwind CSS v4** | Utility-first styling system with custom brand tokens. |
| **Framer Motion** | Smooth page transitions, reveal animations, and subtle interactions. |
| **React Router DOM** | Client-side routing for the homepage and full menu page. |
| **Vercel** | Recommended deployment platform for fast static hosting. |

---

## Features

- **Responsive design** optimized across mobile, tablet, and desktop screens.
- **Mobile-first layout** with readable spacing, clear hierarchy, and touch-friendly interactions.
- **Elegant animations** using lightweight fade-up, stagger reveal, and page transitions.
- **Signature menu showcase** on the homepage for quick discovery.
- **Full menu page** with category filtering for Coffee, Non Coffee, Snack, and Main Course.
- **Gallery experience** built around ambience, workspace, community, and scenic view visuals.
- **WhatsApp integration** for reservation and menu recommendation calls to action.
- **Google Maps integration** for location discovery.
- **Smooth scrolling** for homepage anchor navigation.
- **Modern UI/UX** with warm colors, soft contrast, and refined component spacing.

---

## Design Direction

OmahKopi follows a **warm minimal** visual system: cream surfaces, coffee brown accents, olive details, and soft whitespace. The interface is intentionally calm and clean, avoiding a crowded menu-board look while still showing enough content for customers to make decisions quickly.

The experience is shaped around four visual principles:

- **Cozy ambience**: warm backgrounds, relaxed spacing, and approachable copy.
- **Simple elegance**: refined typography, restrained borders, and subtle shadows.
- **Visual-heavy storytelling**: hero, gallery, and menu imagery reinforce the brand mood.
- **Cinematic coffee shop feel**: smooth motion and immersive sections create a premium impression without heavy effects.

---

## Folder Structure

```text
OmahKopi/
├── public/
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── gallery/
│   │       └── menu/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx
│   │   │   ├── Container.jsx
│   │   │   ├── Reveal.jsx
│   │   │   └── SectionTitle.jsx
│   │   ├── AboutSection.jsx
│   │   ├── CTASection.jsx
│   │   ├── CommunitySection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── Footer.jsx
│   │   ├── GallerySection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── LocationSection.jsx
│   │   ├── MenuCard.jsx
│   │   ├── MenuSection.jsx
│   │   └── Navbar.jsx
│   ├── data/
│   │   ├── brand.js
│   │   ├── experiences.js
│   │   ├── gallery.js
│   │   └── menu.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── MenuPage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/omahkopi-website.git
```

Move into the project directory:

```bash
cd omahkopi-website
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The local development server runs on:

```text
http://localhost:5173
```

---

## Environment Setup

This project does not require backend services or environment variables to run locally.

Brand details such as WhatsApp, Instagram, Google Maps, address, and operating hours are managed in:

```text
src/data/brand.js
```

---

## Routing

| Route | Description |
| --- | --- |
| `/` | Main homepage with hero, experience, signature menu, gallery, location, and CTA sections. |
| `/menu` | Full menu page with category filtering, recommended items, and WhatsApp CTA. |

---

## Component Architecture

The project uses reusable components to keep the UI consistent and maintainable:

- **Navbar**: fixed responsive navigation with homepage anchors and menu route support.
- **Button**: shared button/link component with brand variants.
- **SectionTitle**: consistent section heading, eyebrow, and description layout.
- **MenuCard**: reusable menu item card with image, category, price, and recommended badge.
- **Container**: shared max-width layout wrapper.
- **Footer**: consistent closing section with navigation and contact links.

---

## Animation System

Framer Motion is used selectively to keep the experience smooth, polished, and performant:

- **Fade up** for hero and section content.
- **Stagger reveal** for menu cards and repeated content.
- **Hover interaction** for cards and buttons on larger screens.
- **Page transition** between homepage and full menu page.

Animations are intentionally lightweight so the website still feels fast on mobile devices.

---

## Responsive Strategy

OmahKopi is designed with a mobile-first approach:

- Single-column content on mobile for readability.
- Horizontal category filter on small screens.
- Two-column layouts on tablet where useful.
- Three or four-column grids on desktop for richer browsing.
- Touch-friendly buttons, spacing, and navigation.

The goal is to make the mobile experience feel like the primary product, not a compressed desktop layout.

---

## Performance Optimization

- Optimized `.webp` image assets for visual sections and menu cards.
- Lazy-loaded menu and gallery images where appropriate.
- Lightweight Framer Motion transitions without heavy continuous effects.
- Clean component structure to keep UI logic readable and easy to maintain.
- Static Vite build output for fast hosting on modern deployment platforms.

---

## Deployment

The recommended deployment flow uses **GitHub** and **Vercel**:

1. Push the project repository to GitHub.
2. Open Vercel and import the GitHub repository.
3. Select the **Vite** framework preset.
4. Use the default build command:

```bash
npm run build
```

5. Use the default output directory:

```text
dist
```

6. Deploy the project and connect a custom domain if needed.

Before production deployment, update the final brand contact data in `src/data/brand.js`.

---

## Future Improvements

- Dark mode with a refined evening coffee shop mood.
- CMS integration for dynamic menu and gallery updates.
- Online reservation flow with form validation.
- Event management for community gatherings and workshops.
- Menu availability status for seasonal items.
- Basic SEO metadata and Open Graph preview assets.

---

## Credits

Designed and developed as a modern portfolio-level coffee shop website for **OmahKopi**.

Built with ReactJS, Tailwind CSS v4, Framer Motion, React Router DOM, and Vite.

---