# Limits

What the theme does not do, and what was decided on purpose.

## Colour contrast of daisyUI's dark theme

The colours are those of daisyUI's `light` and `dark` themes. In the `light` theme every text has the contrast
WCAG 2 level AA asks for (4.5:1): axe reports no violation, and this is tested.

In the `dark` theme the primary colour (`oklch(58% 0.233 277.117)`, about `#605dff`) does not. axe measures
4.1:1 for the text on the primary button, and 3.4:1 for a link, which is written in the primary colour on the
card. The theme keeps daisyUI's palette so that the login page looks like a daisyUI application; the dark pages
are tested with axe for everything but contrast. Every other colour of the theme passes in both themes.

`LOGIN_THEME_PRIMARY_COLOR` replaces the primary colour in both schemes. The text on a button of that colour is
black or white, whichever is easier to read, so it always has enough contrast. A link is the colour itself, and
no colour reaches 4.5:1 on both the white and the dark card: a colour that is dark enough for the white card,
for example `#0f766e` (5.5:1, which is tested), is too dark for the dark one (2.9:1). When level AA is required,
choose the colour for one scheme and fix that scheme with `LOGIN_THEME_COLOR_SCHEME`.

## Decided on purpose

- **Only the `light` and `dark` themes of daisyUI.** Its other themes cannot be chosen with a setting.
- **`LOGIN_THEME_RADIUS` is the radius of buttons and fields** (`--radius-field`). As in daisyUI's `light` and `dark`
  themes, boxes (the card, alerts, the language menu) get twice the value, at most 32 px; checkboxes get at most
  8 px so that they stay different from radio buttons.
- **Alerts are filled.** daisyUI's soft and outlined alerts write the status colour as text on a light
  background, which is too faint in the `light` theme (about 2:1).
- **Error texts are darker than daisyUI's `error` colour** (lighter in the `dark` theme): the colour is mixed
  half and half with the text colour, because daisyUI's status colours are made for backgrounds.
- **A long text wraps inside a button**; daisyUI's buttons have a fixed height.
- **No noise texture.** daisyUI can lay a texture over buttons and alerts (`--noise`). The `light` and `dark`
  themes do not use it, and the theme removes the empty background image, because axe cannot measure the
  contrast of a text in front of one.

## Not included

- The account console, the admin console and e-mails. They keep Keycloak's own look.
- Marks of identity providers that are not in Simple Icons (Microsoft, LinkedIn) or that the theme does not know:
  the button shows the provider's name only.
- Custom pages added by Keycloak extensions. See "Styling a custom page" in Keycloakify's documentation.

## Differences from Keycloakify's default pages

- Positive `tabindex` values are gone: the tab order is the order on the page.
- The consent page shows the links to the client's terms and privacy policy, as Keycloak's own template does
  (Keycloakify's page prints the policy's address as text instead).
- The screen-reader text "Warning alert:" on the recovery codes page, an English text that is not one of
  Keycloak's messages, is not shown; the alert is announced by its role.
- Element ids that only held PatternFly's layout together are gone: `kc-header`, `kc-content-wrapper`,
  `kc-form-wrapper`, `kc-locale-wrapper`, `kc-locale-dropdown`, `language-switch1`, `kc-registration-container`
  and `kc-form-options` on pages where it was empty.

## Not tried

A real phone, real Safari (WebKit is tested through Playwright), a screen reader, Windows contrast themes,
Keycloak versions other than the ones in [compatibility.md](compatibility.md), reCAPTCHA with a real key, a real
passkey.
