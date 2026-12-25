import type { TutorialModuleData } from '../types';

export const cssMultiFlavorModule: TutorialModuleData = {
  id: 'uow-4-1-css',
  uowId: 'UoW-4.1',
  phase: 'Phase 4 · Frontend & Full Stack',
  title: 'CSS3 Standards & Multi-Flavor Styling Lab',
  subtitle:
    'Master the Box Model, Cascade, Flexbox, Grid, and Design Tokens—then compare Vanilla CSS3, SCSS, Tailwind CSS, Bootstrap, and Material UI for real use cases.',
  difficulty: 'Zero → Pro',
  tags: ['CSS3', 'SCSS', 'Tailwind', 'Bootstrap', 'Material UI', 'Design Tokens'],
  stages: [
    {
      key: 'zero',
      label: 'Zero',
      headline: 'Every CSS Flavor Still Compiles Down to Standard CSS',
      summary:
        'Whether you write Tailwind utility classes, SCSS mixins, or Material UI sx props, the browser only renders standard CSS rules against the DOM and Box Model.',
      bullets: [
        'Start every layout with box-sizing: border-box so padding and borders never break column widths.',
        'Use Flexbox for 1D alignment (navbars, toolbars, button rows) and CSS Grid for 2D layouts (dashboards, card grids).',
        'CSS Custom Properties (--color-accent) power dark/light theming and design tokens with zero JavaScript overhead.',
      ],
      callout: {
        tone: 'tip',
        title: 'Rule of Thumb',
        body: 'Learn Flexbox, Grid, Specificity, and Custom Properties once—every CSS framework becomes 10× easier to debug afterward.',
      },
    },
    {
      key: 'core',
      label: 'Core',
      headline: 'Understanding the Cascade & Specificity Without !important',
      summary:
        'When styles clash, the browser resolves winners by Origin → @layer → Specificity (ID > Class > Element) → Source Order.',
      bullets: [
        'Keep specificity flat (single class selectors like .card-title) instead of deep chains (.page .sidebar ul li a).',
        'Use clamp() for fluid typography and min()/max() for responsive spacing without dozens of media queries.',
        'Reserve !important solely for rare third-party overrides or accessibility forced-color utilities.',
      ],
      code: {
        title: 'responsive-tokens.css',
        language: 'css',
        code: `:root {
  --space-md: clamp(1rem, 2vw, 1.5rem);
  --radius-card: 12px;
  --brand: #38bdf8;
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-md);
}`,
      },
    },
    {
      key: 'applied',
      label: 'Applied',
      headline: 'Choosing Between CSS Flavors for Real Projects',
      summary:
        'Use the live CSS Flavor Switcher right below to inspect the same UI card styled in Vanilla CSS3, SCSS, Tailwind CSS, Bootstrap, and Material UI tokens.',
      bullets: [
        'Vanilla CSS3: Zero build step, ideal for design systems, micro-sites, and ultra-lean bundles.',
        'SCSS / Sass: Great for legacy/enterprise Angular & React apps needing nested partials and mixins.',
        'Tailwind CSS: Fastest UI iteration for custom product teams using shared component libraries.',
        'Bootstrap / Material UI: Pre-built accessible controls for internal tools, admin dashboards, and enterprise B2B.',
      ],
    },
    {
      key: 'pro',
      label: 'Pro',
      headline: 'Design Tokens, Accessibility & Layout Stability',
      summary:
        'Production CSS bugs usually show up as mobile horizontal overflow, invisible focus rings, or layout shifts (CLS).',
      bullets: [
        'Always reserve width/height or aspect-ratio on images and embeds to keep Cumulative Layout Shift (CLS) near 0.',
        'Test focus-visible outlines and 4.5:1 text contrast in BOTH light and dark themes.',
        'Map Figma tokens to semantic CSS variables (--bg-surface, --text-primary) rather than raw hex codes (--blue-500).',
      ],
      callout: {
        tone: 'warning',
        title: 'Avoid Mixing Multiple Frameworks Blindly',
        body: 'Loading Bootstrap + Tailwind + Material UI in the same app causes reset collisions, bloated CSS payloads, and inconsistent spacing.',
      },
    },
    {
      key: 'check',
      label: 'Check',
      headline: 'CSS & Responsive UI Review Checklist',
      summary: 'Check every frontend PR before merging.',
      bullets: [
        'No horizontal overflow at 375px mobile or 1440px desktop?',
        'Are colors and spacing pulled from semantic design tokens?',
        'Did you test both Light and Dark mode contrast ratios?',
        'Are keyboard :focus-visible states preserved on buttons and links?',
        'Does the chosen CSS flavor match the team’s existing design system?',
      ],
    },
  ],
};
