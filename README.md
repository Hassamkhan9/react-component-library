# React Component Library

A production-ready UI component library built with React, TypeScript, and CSS Modules — designed around a consistent design token system and documented with Storybook.

---

**[Live Storybook]((https://69d55099e2d7b6f1e9478981-mdhvbvkdoz.chromatic.com/))** &nbsp;·&nbsp; **[Demo App](https://your-demo-url.vercel.app)**

---

## Components

| Component | Description |
|-----------|-------------|
| `Button` | Interactive button with four variants, three sizes, loading state, and full-width support |
| `Input` | Controlled text field supporting text, email, password (with show/hide toggle), and search types |
| `Card` | Flexible content container with optional title, subtitle, footer, and clickable hover state |
| `Badge` | Compact status label with five colour variants, a dot-only mode, and a removable option |
| `Modal` | Accessible dialog with backdrop click and Escape key dismissal, three sizes, and footer slot |
| `Navbar` | Responsive navigation bar that collapses to a hamburger menu below 768px |
| `Dropdown` | Click-triggered menu with outside-click dismissal, icons, and per-item disabled state |
| `Avatar` | User avatar displaying an image or auto-generated initials with optional online/away/offline status |
| `Alert` | Dismissible contextual message with fade-in animation and four severity variants |
| `Spinner` | Loading indicator in three sizes with optional full-page overlay mode |
| `Tooltip` | Hover-triggered label in four positions with configurable show delay |
| `Table` | Data table with sortable columns, skeleton loading rows, empty state, and client-side pagination |

---

## Usage

Install dependencies and import directly from the components barrel:
```tsx
import '../theme.css'; // load design tokens once at your app root

import { Button } from './components/Button';

export default function BookingPage() {
  return (
    <Button
      variant="primary"
      size="md"
      onClick={() => handleBooking()}
    >
      Book Room
    </Button>
  );
}
```

All components are individually importable, so only what you use ends up in your bundle:
```tsx
import { Button }   from './components/Button';
import { Modal }    from './components/Modal';
import { Badge }    from './components/Badge';
import { Spinner }  from './components/Spinner';
```

Every component ships with its TypeScript interface, exported alongside the component:
```tsx
import { Button } from './components/Button';
import type { ButtonProps } from './components/Button';
```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | Component rendering |
| TypeScript | Static typing and prop interfaces |
| CSS Modules | Scoped, zero-runtime component styling |
| Vite | Build tool and local dev server |
| Storybook 7 | Component documentation and visual testing |
| Chromatic | Cloud Storybook hosting and visual regression |

---

## Design Decisions

**TypeScript interfaces for every component prop.**
Every component exports a named props interface alongside the component itself — for example `ButtonProps`, `TableColumn`, `PaginationProps`. This was a deliberate choice rather than inlining types or using generic `React.FC<{ variant: string }>` shorthand. Named interfaces are importable by consumers who build on top of this library, they surface cleanly in editor autocomplete, and they make prop documentation in Storybook's `argTypes` automatic and accurate. The small upfront cost of writing the interface pays off immediately in any codebase larger than a single file.

**CSS Modules over a CSS-in-JS library.**
The styling approach here is intentionally low-dependency. CSS Modules give full scoping without any runtime overhead, no style injection into the JS bundle, and no build-time configuration beyond what Vite already handles out of the box. A CSS-in-JS solution like styled-components or Emotion would add a runtime library, complicate server-side rendering, and make it harder to share this library across projects with different styling setups. All design tokens live in `theme.css` as CSS custom properties, which means they cascade normally, can be overridden with standard CSS specificity rules, and work without any JavaScript at all.

---

## What I Would Add Next

- **Dark mode toggle in Storybook** — add a `@storybook/addon-themes` toggle that switches a `data-theme="dark"` attribute on the root element, then extend `theme.css` with a `[data-theme="dark"]` block that remaps all custom properties to dark-appropriate values. No component code changes required.
- **npm package publishing** — configure the Vite `lib` build mode with a proper `package.json` `exports` map, add a `prepublishOnly` script that runs the TypeScript compiler in `noEmit: false` mode to emit `.d.ts` declaration files, and publish to npm so the library can be installed like any other package rather than copied manually.
- **Animation variants using Framer Motion** — introduce an optional `motion` prop on `Modal`, `Alert`, and `Dropdown` that swaps the current CSS `@keyframes` entrance animations for Framer Motion variants. This would allow spring-physics-based transitions and exit animations, which CSS alone cannot drive cleanly.
