# Portfolio - Milestone 3

Personal portfolio site with three pages: Home (`index.html`), Projects (`projects.html`), and About & Contact (`about.html`). All pages share one stylesheet (`style.css`). The contact form uses `form.js` for validation.

## Accessibility Fixes

I checked all three pages with WAVE and checked every text and background color pair with the WebAIM Contrast Checker.

1. I changed the color of the active nav link from amber `#D98E04` to light amber `#F0A92B`, which raises its contrast on the navy header from 4.28:1 (fails) to 5.70:1 (passes AA).
2. I removed amber link text on hover, which only had 2.50:1 contrast on the off-white background, and used a thicker navy underline as the hover state instead.
3. I added an underline to the active nav link and `aria-current="page"`, so the current page is not shown by color alone and is announced by screen readers.
4. I added a "Skip to main content" link at the top of every page, so keyboard users can jump past the navigation.
5. I added `aria-label="Main"` to the `<nav>` so screen readers announce it as the main navigation.
6. I replaced the placeholder `href="#"` links on the Projects page with real links that have descriptive text, and removed the links for projects that do not exist yet.
7. I darkened the form input borders from `#DDDDDD` to `#767676`, so the fields have at least 3:1 contrast against the white background (4.54:1).
8. I added a visible 3px focus outline to every link, button, and form field for keyboard users.

## Color Contrast (WCAG AA)

| Text | Background | Ratio | Result |
|---|---|---|---|
| Charcoal `#2B2B2B` | Off-white `#F7F7F5` | 13.20:1 | Pass |
| Charcoal `#2B2B2B` | White `#FFFFFF` | 14.16:1 | Pass |
| Navy `#1F3A5F` | Off-white `#F7F7F5` | 10.71:1 | Pass |
| Navy `#1F3A5F` | White `#FFFFFF` | 11.48:1 | Pass |
| Off-white `#F7F7F5` | Navy `#1F3A5F` | 10.71:1 | Pass |
| Light amber `#F0A92B` | Navy `#1F3A5F` | 5.70:1 | Pass |
| Charcoal `#2B2B2B` | Amber `#D98E04` (button) | 5.27:1 | Pass |
| Gray hint `#555555` | White `#FFFFFF` | 7.46:1 | Pass |
| Error red `#B00020` | White `#FFFFFF` | 7.33:1 | Pass |
| Error red `#B00020` | Light red `#FDECEE` | 6.42:1 | Pass |
| Success green `#1E6B34` | White `#FFFFFF` | 6.55:1 | Pass |

## Gestalt Principles

- **Proximity:** I used proximity to group my project cards. Items inside a card are 16px apart, while sections are 32px apart, so each card and section reads as one group.
- **Similarity:** I used similarity to show which items are the same kind of thing. All project cards share the same white background, amber top border, and heading style, and all skill tags share the same navy style.
- **Common region:** I used common region on the About & Contact page. The About Me and Contact content each sit inside their own bordered panel, and the form fields are grouped inside bordered fieldsets.

## Color Palette

The same palette is used on all three pages through CSS custom properties in `style.css`:

- Navy `#1F3A5F`: header, footer, headings
- Off-white `#F7F7F5`: page background
- Amber `#D98E04`: buttons, borders, accents
- Light amber `#F0A92B`: text on navy (active and hover nav links)
- Charcoal `#2B2B2B`: body text

## Accessible Contact Form

The contact form on `about.html` includes:

- A `<label>` for every input, connected with `for` and `id`.
- Two `<fieldset>` groups with `<legend>` elements: "Your details" (name and email) and "Reason for contacting" (radio buttons).
- Required fields marked with "(required)" in the label text, not only with color or an asterisk.
- Accessible error states. When the form is submitted with errors:
  - each invalid field gets `aria-invalid="true"` and a red border,
  - an error message appears below the field and is connected to it with `aria-describedby`,
  - an error summary with `role="alert"` lists every error, links to each field, and receives focus.
- A success message in a `role="status"` region after a valid submission.
