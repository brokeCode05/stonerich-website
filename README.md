# Stonerich Granite Construction and Supply

A premium, production-ready website for Stonerich Granite Construction and Supply — a Philippine-based stone and construction materials company. Built with Next.js 16, TypeScript, and Tailwind CSS v4.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat&logo=tailwind-css)

## Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 16** | React framework with App Router, SSG, and SEO |
| **TypeScript** | Type safety and developer experience |
| **Tailwind CSS v4** | Utility-first styling with `@theme inline` design tokens |
| **Framer Motion** | Animation library (ready for future use) |
| **Lucide React** | Lightweight, consistent icon set |

## Features

### Design System
- **Premium stone & construction aesthetic** — Deep red (#B71C1C), dark charcoal, white, with stone beige accents
- **Playfair Display** headings + **Inter** body text — professional typography pairing
- **Consistent component library** — Reusable Button, Section, Container, PageHeader components

### Pages (28 static pages)
| Page | Route | Description |
|---|---|---|
| Home | `/` | Hero with CTAs, featured products, services, stone categories, process, FAQ |
| About | `/about` | Company overview, mission/vision/values, services, location |
| Products | `/products` | 9 product categories with detail pages |
| Services | `/services` | 8 service categories with detail pages |
| Projects | `/projects` | Portfolio placeholders by category |
| Gallery | `/gallery` | Masonry layout with category filters and lightbox |
| FAQ | `/faq` | 6 categorized accordion sections with 28 questions |
| Contact | `/contact` | Contact form with info strip and Google Maps |
| Request a Quote | `/request-a-quote` | Full quotation form with validation |
| 404 | Custom | Branded error page with quick links |

### Key Functionality
- **Sticky navbar** — Transparent on hero, solid on scroll, with dropdown menus
- **Mobile responsive** — Hamburger menu, adaptive grids at all breakpoints
- **Google Maps** — Embedded interactive maps on Contact and About pages
- **Floating CTAs** — WhatsApp chat + Call Now buttons + Back to Top
- **Image gallery** — CSS columns masonry layout with lightbox modal
- **Form validation** — Client-side with error states and success feedback
- **SEO optimized** — `generateMetadata` on all dynamic pages, sitemap.xml, robots.txt
- **Accessibility** — Skip-to-content, ARIA labels, keyboard navigation, reduced motion support
- **SSG** — All pages prerendered as static HTML for fast loading

## Getting Started

### Prerequisites
- Node.js 20.9+ (recommended: 22 LTS)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/stonerich-website.git
cd stonerich-website

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/              # About page
│   ├── contact/            # Contact page
│   ├── faq/                # FAQ page
│   ├── gallery/            # Gallery page
│   ├── products/           # Products overview + [slug] detail
│   ├── projects/           # Projects page
│   ├── request-a-quote/    # Quote form page
│   ├── services/           # Services overview + [slug] detail
│   ├── layout.tsx          # Root layout (Navbar, Footer, Floating buttons)
│   ├── page.tsx            # Homepage
│   ├── not-found.tsx       # Custom 404
│   ├── sitemap.ts          # Dynamic sitemap generation
│   └── robots.ts           # robots.txt generation
├── components/
│   ├── layout/             # Navbar, Footer, PageHeader, FloatingButtons
│   ├── ui/                 # Button, Section, Container, GoogleMap
│   ├── home/               # Homepage sections
│   ├── contact/            # ContactForm
│   ├── quote/              # QuoteForm
│   └── gallery/            # GalleryLightbox
├── data/                   # Static content (navigation, products, services, FAQ, gallery, projects)
└── lib/                    # Constants (company info, site metadata)
```

## Content Management

The site uses static data files in `src/data/` for all content. Update these files to modify:

| File | Content |
|---|---|
| `src/lib/constants.ts` | Company name, address, phone, email, site URL |
| `src/data/navigation.ts` | Navbar menu structure and links |
| `src/data/products.ts` | Product categories (9 types) |
| `src/data/services.ts` | Service categories (8 types) |
| `src/data/projects.ts` | Project portfolio placeholders |
| `src/data/gallery.ts` | Gallery images and categories |
| `src/data/faq.ts` | FAQ categories and questions |

## Deployment

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Import repo to [Vercel](https://vercel.com/new)
3. No environment variables needed — fully static
4. Deploy

### Update Domain

In `src/lib/constants.ts`:
```ts
export const SITE = {
  url: 'https://your-domain.com',  // ← Change this
};
```

## Customization

### Colors
Edit the `@theme inline` block in `src/app/globals.css`:
```css
@theme inline {
  --color-deep-red: #B71C1C;
  --color-dark-charcoal: #1E1E1E;
  /* ... */
}
```

### Typography
Fonts are loaded via `next/font` in `src/app/layout.tsx`. Change `Playfair_Display` and `Inter` to your preferred fonts.

## License

All rights reserved. This project is proprietary software owned by Stonerich Granite Construction and Supply.
