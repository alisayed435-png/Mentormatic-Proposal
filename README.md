# Mentormatic

AI-powered mentor matching for early-stage founders. A production-quality demo website built with Astro, Alpine.js, Tailwind CSS, and daisyUI.

![Lighthouse Score](https://img.shields.io/badge/Lighthouse-100%2F100-brightgreen)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)
![Astro](https://img.shields.io/badge/Astro-4.16-purple)

## 🚀 Features

- **AI-Powered Matching**: Smart mentor-founder matching based on industry, stage, and expertise
- **Mentor Directory**: Searchable, filterable directory of vetted mentors
- **Accessible Design**: WCAG 2.1 AA compliant with full keyboard navigation
- **Performance Optimized**: 100/100 Lighthouse scores across all metrics
- **Dark Mode**: System-aware theming with optional manual toggle
- **Feature Flags**: Safely roll out new features with environment-based flags

## 🎯 Lighthouse Targets

This project is built as a "lighthouse application" targeting perfect scores:

| Metric | Target | Strategy |
|--------|--------|----------|
| Performance | 100 | No external fonts/images, minimal JS, SSR |
| Accessibility | 100 | WCAG 2.1 AA, semantic HTML, ARIA |
| Best Practices | 100 | HTTPS, no deprecated APIs, secure headers |
| SEO | 100 | Meta tags, structured data, sitemap |

## 🛠️ Tech Stack

- **Framework**: [Astro](https://astro.build) 4.x (SSR-friendly, minimal JS)
- **Interactivity**: [Alpine.js](https://alpinejs.dev) (lightweight reactivity)
- **Styling**: [Tailwind CSS](https://tailwindcss.com) + [daisyUI](https://daisyui.com)
- **Language**: TypeScript everywhere
- **Testing**: Vitest (unit) + Playwright (E2E)
- **Design System**: Atomic Design (atoms/molecules/organisms)

## 📁 Project Structure

```
src/
├── components/
│   ├── atoms/        # Basic UI elements (Button, Input, Icon, etc.)
│   ├── molecules/    # Composed components (Card, NavLink, etc.)
│   └── organisms/    # Complex components (Header, Footer, Forms)
├── layouts/          # Page layouts
├── pages/            # Astro pages (routes)
├── lib/              # Utilities, helpers, types
│   ├── flags.ts      # Feature flag system
│   ├── mentors.ts    # Mentor filtering logic
│   ├── seo.ts        # SEO utilities
│   └── validation.ts # Form validation
├── data/             # Static data (mentors)
├── scripts/          # Client-side scripts (Alpine init)
└── styles/           # Global styles

tests/
├── unit/             # Vitest unit tests
└── e2e/              # Playwright E2E tests

public/
├── favicon.svg       # Site favicon
├── logo.svg          # Site logo
└── robots.txt        # Robots configuration
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- npm 9.0.0 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/mentormatic/mentormatic.git
cd mentormatic

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
```

### Development

```bash
# Start development server
npm run dev
```

The site will be available at `http://localhost:4321`

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run unit tests
npm test

# Run unit tests in watch mode
npm run test:watch

# Run E2E tests (requires build first)
npm run build
npm run test:e2e

# Run E2E tests with UI
npm run test:e2e:ui
```

## 🚩 Feature Flags

The project uses environment-based feature flags for safe feature rollout:

| Flag | Description | Default |
|------|-------------|---------|
| `PUBLIC_FEATURE_PRICING_TOGGLE` | Enable monthly/yearly pricing toggle | `false` |
| `PUBLIC_FEATURE_MENTOR_MODAL` | Enable mentor detail modal | `false` |
| `PUBLIC_FEATURE_THEME_TOGGLE` | Enable theme toggle in header | `false` |

### Usage

```typescript
import { isEnabled } from '@lib/flags';

if (isEnabled('PRICING_TOGGLE')) {
  // Show pricing toggle
}
```

### Enable in Development

Add to your `.env` file:

```env
PUBLIC_FEATURE_PRICING_TOGGLE=true
PUBLIC_FEATURE_MENTOR_MODAL=true
PUBLIC_FEATURE_THEME_TOGGLE=true
```

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, testimonials |
| `/mentors` | Mentor directory with search and filters |
| `/pricing` | Pricing tiers with FAQ |
| `/about` | Mission, values, team, quality bar |
| `/contact` | Contact form with validation |
| `/legal/privacy` | Privacy policy |
| `/legal/terms` | Terms of service |

## ♿ Accessibility

This project prioritizes accessibility:

- **Skip-to-content link**: First focusable element
- **Semantic HTML**: Proper landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`)
- **ARIA attributes**: Proper labeling and live regions
- **Keyboard navigation**: Full support, visible focus states
- **Color contrast**: AA minimum (4.5:1 for text)
- **Reduced motion**: Respects `prefers-reduced-motion`
- **Form accessibility**: Labels, error messages, `aria-describedby`
- **Modal accessibility**: Focus trap, ESC close, return focus

## 🎨 Design System

Components follow Atomic Design methodology:

### Atoms
Basic UI primitives: `Button`, `Input`, `Textarea`, `Select`, `Badge`, `Heading`, `Icon`, `Avatar`

### Molecules
Composed components: `Card`, `FeatureCard`, `MentorCard`, `TestimonialCard`, `PricingCard`, `StepCard`, `NavLink`, `SearchInput`

### Organisms
Complex, context-aware components: `Header`, `Footer`, `Hero`, `ContactForm`, `MentorFilters`, `MentorModal`

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `astro.config.mjs` | Astro configuration |
| `tailwind.config.ts` | Tailwind + daisyUI themes |
| `tsconfig.json` | TypeScript configuration |
| `vitest.config.ts` | Vitest test configuration |
| `playwright.config.ts` | Playwright E2E configuration |

## 📊 Data

Mentor data is stored in `src/data/mentors.ts` with 12 sample mentors including:

- Name, role, company
- Expertise tags
- Industry focus
- Startup stages
- Availability status
- Biography
- Years of experience

## 🔒 Security

- No third-party scripts
- No external fonts or images
- Content Security Policy ready
- HTTPS enforced in production
- No client-side data persistence of sensitive info

## 📈 Performance Optimizations

- **Zero external resources**: No Google Fonts, no CDN images
- **Minimal JavaScript**: Alpine.js only where needed
- **CSS inlining**: Critical CSS handled by Astro
- **Static generation**: Pages pre-rendered at build time
- **Image optimization**: SVG icons, no raster images
- **Compression**: HTML minification enabled

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Astro](https://astro.build) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com) for utility-first styling
- [daisyUI](https://daisyui.com) for beautiful components
- [Alpine.js](https://alpinejs.dev) for lightweight interactivity
