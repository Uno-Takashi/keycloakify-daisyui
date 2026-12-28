# Research

## What exists (2026-12-28)

| Library    | npm downloads / month | Reusable Keycloakify theme                                                   |
| ---------- | --------------------- | ---------------------------------------------------------------------------- |
| MUI        | 62.8 M                | a starter on the official list, last changed 2026-07, not packaged           |
| Bootstrap  | 34.2 M                | none                                                                         |
| Ant Design | 23.8 M                | none                                                                         |
| Mantine    | 18.2 M                | none                                                                         |
| Chakra UI  | 9.7 M                 | none current (one for Chakra 1 and Keycloakify 2)                            |
| daisyUI    | 6.7 M                 | none                                                                         |
| shadcn/ui  | —                     | `@oussemasahbeni/keycloakify-login-shadcn`, maintained, on the official list |
| Basecoat   | 0.4 M                 | none                                                                         |

Sources: the "Starter Themes" page of the Keycloakify documentation, GitHub repository and code search, the npm
registry.

## Decisions

- **Classic Keycloakify 11 project, not an extension package.** `npx keycloakify init` can install a theme from
  npm, but that route is built on `@keycloakify/login-ui`, whose README says not to use it yet. A project that
  ejects every page works with the stable API and can be cloned and changed, which is how Keycloakify themes are
  shared today. Reconsider when `login-ui` is announced.
- **A UI contract between pages and library.** 38 pages times six libraries would be 228 pages to keep correct.
  With the contract there are 38 pages and six small adapters (26 components each), and a fix to a page is the same
  file in every theme.
- **daisyUI's classes on native elements.** Keycloak expects the browser to post a plain HTML form. daisyUI
  styles the browser's own `input`, `select`, `textarea`, checkbox and radio, so every control posts by itself,
  radios group by their `name`, and no hidden input or state is needed.
- **Tailwind only in `src/login/ui/`.** The stylesheet (`ui/styles.css`) imports Tailwind with `source(none)` and
  names that folder as its only source: a utility class written in a page produces no CSS.
- **The `hidden` attribute.** Tailwind's reset hides `[hidden]` with `!important`, which the
  `style.display = "block"` of Keycloak's passkey script cannot undo. A rule in a cascade layer declared before
  Tailwind's layers shows such an element again (an important declaration in an earlier layer wins).
- **`data-theme` on `<html>`.** daisyUI's `light` and `dark` themes; `ThemeRoot` sets the attribute, and the
  administrator's colour and radius as daisyUI's variables (`--color-primary`, `--radius-field`, ...) in the
  style of `<html>`. The text colour on a configured primary colour is black or white, whichever contrasts more.
- **Filled alerts.** `alert-soft` and `alert-outline` write the status colour as text on a light background
  (about 2:1 in the `light` theme); the filled alert reaches 5:1 in both themes.
- **Status colours as text are mixed with the text colour.** daisyUI's `error`, `warning`, `success` and `info`
  are background colours; as text on the card they have a contrast of 1.8:1 to 2.9:1 in the `light` theme. Error
  messages and the mark of a required field use the colour mixed half and half with `base-content` (5.7:1 or more
  in both themes).
- **The language menu and the password toggle are React components** on daisyUI's `dropdown`, `menu` and `join`
  markup. daisyUI opens a dropdown with CSS while the focus is inside it; the component opens it itself so that
  `aria-expanded` is right and the keys of a menu work (arrows, Home, End, a letter, Escape).
- **No noise texture on buttons and alerts.** daisyUI gives them a second background image for the texture some
  of its themes use (`--noise`). It is empty in `light` and `dark`, but axe cannot measure the contrast of a text
  in front of any background image; the kit removes it (`bg-none`), and axe then measures every text.
- **Contrast is measured.** With axe on all 138 stories (a script run by hand on 2026-12-28, not part of the
  test suite): no violation in the `light` theme, the frame of Google's reCAPTCHA aside; in the `dark` theme
  only the two pairs of the primary colour described in docs/limits.md. The end-to-end tests repeat this on the
  login and registration pages.
- **Icons from Lucide** (`lucide-react`): daisyUI ships no icons.
- **Brand marks from Simple Icons** (CC0) instead of the Font Awesome classes Keycloak sends, which need the
  default theme's stylesheets. Microsoft and LinkedIn are not in that collection and show their name only.
- **Settings as server environment variables**, the mechanism Keycloakify documents; the names are the same in
  every theme of the family (`LOGIN_THEME_*`).
- **Keycloakify's own stories as test data.** They cover 38 pages in many states and are maintained upstream.
- **Positive `tabIndex` values of the default theme are dropped**: the order of the page is the tab order.

## Open

- Whether the administrator should be able to choose one of daisyUI's other 33 themes (`LOGIN_THEME_...`): it
  would need a setting that the sister themes do not have.
- The primary colour of daisyUI's `dark` theme has too little contrast (docs/limits.md). A later daisyUI may
  change it; the flag in `tests/library.ts` is then switched on.
