# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Github Pages for Component Library Storybook

https://hettlingen.github.io/suus-component-library/

##

## Icons

Import icons by name from `suus-component-library`:

```tsx
import { HomeIcon, IconBadge, IconButton, NotificationIcon, PenIcon } from "suus-component-library";

<HomeIcon />
<IconButton label="Bearbeiten" icon={<PenIcon />} />
<a href="/workplace/notification-center" aria-label="2 ungelesene Nachrichten">
    <IconBadge count={2}><NotificationIcon /></IconBadge>
</a>
```

Icons use `currentColor` and default to `1em` by `1em`. They accept standard SVG
props, including `className`, `width`, and `height`. Icons are decorative by default.
For a standalone icon that conveys meaning, supply `aria-label` or `aria-labelledby`.
For an icon inside an `IconButton`, give the button a `label`.

Import `suus-component-library/styles.css` once in the app. In CSS Modules use
`--icon-size-small`, `--icon-size-default` or `--icon-size-large` for width and height.
Use `--icon-color-inverse` for light icons on dark surfaces.

Use named icons directly in place of the deprecated `Icon` wrapper. Replace
`badgeCount` with `<IconBadge count={count}>…</IconBadge>`. The badge is hidden
for non-positive counts and displays `99+` above 99. Include the actual count in
the translated accessible name of the parent control. The visual count is hidden
from screen readers. Customize its background with `--icon-badge-background`.

For legacy assets use
`UserIcon` for `avatar-white.svg`, `HomeIcon` for `home-white.svg` and
`NotificationIcon` for `notification-white.svg`.

Find the full set in Storybook under **Components / Icon Catalog**. To add an icon, create
a component in `src/components/icons/`, use the internal `SvgIcon` wrapper, keep
the original `viewBox`, and add a named export to that directory's `index.ts`.
For external artwork, record the source and license in `THIRD-PARTY-NOTICES.md`.
