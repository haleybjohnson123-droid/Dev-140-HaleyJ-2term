# Portfolio - Capstone Draft

## Draft Checklist

- **Two complete pages with real content:** Home (`index.html`) and Projects (`projects.html`).
- **CSS styling:** one shared stylesheet, responsive at 320px, 768px, and 1200px.
- **WAVE:** all three pages checked, zero errors (see Accessibility Fixes below).
- **JavaScript:** mobile menu, project filter, contact form validation, and GitHub profile card.
- **Live site:** https://haleybjohnson123-droid.github.io/Dev-140-HaleyJ-2term/

## Repository Layout

The top level of this repository is the current portfolio (Capstone Draft), which GitHub Pages serves as the live site. Each earlier assignment is kept in its own folder so its pages load their own CSS and JavaScript:

| Folder | Assignment |
|---|---|
| `homework-1/` | Homework 1: Semantic HTML page |
| `homework-2/` | Homework 2: CSS styling |
| `homework-3/` | Homework 3: Flexbox and Grid layout |
| `milestone-1/` | Milestone 1: Wireframe and HTML skeleton |
| `milestone-2/` | Milestone 2: CSS and responsive design |
| `milestone-3/` | Milestone 3: Accessibility and accessible form |
| `milestone-4/` | Milestone 4: JavaScript interactions |
| `week-5-form/` | Week 5: Form validation and fetch |

## Project Overview

Personal portfolio site with three pages: Home (`index.html`), Projects (`projects.html`), and About & Contact (`about.html`). All pages share one stylesheet (`style.css`).

## JavaScript Interactions (Milestone 4)

| File | Page | What it does |
|---|---|---|
| `nav.js` | All pages | Mobile menu toggle |
| `filter.js` | Projects | Filters project cards by language |
| `form.js` | About & Contact | Contact form validation |
| `github.js` | Home | Fetches and displays my GitHub profile |

### 1. DOM Interaction

- **Mobile menu toggle (`nav.js`):** On screens under 768px, the nav links are hidden behind a "Menu" button. `querySelector` selects the button and nav, and `addEventListener("click")` opens and closes the menu by adding or removing the `is-open` class. The button's `aria-expanded` value is updated so screen readers know if the menu is open. If JavaScript is turned off, the nav links stay visible.
- **Project filter (`filter.js`):** On the Projects page, the All, HTML, CSS, and JavaScript buttons show only the matching project cards, without reloading the page. Each card has a `data-category` attribute. The active button is marked with `aria-pressed="true"`, and a `role="status"` message announces how many projects are showing.

### 2. Form Validation (`form.js`)

- The form's `submit` event is intercepted with `event.preventDefault()`, and the form is not submitted if any required field is empty or the email is not in a valid format.
- Error messages are written into the page next to each field (no `alert()`). Each invalid field gets `aria-invalid="true"` and is linked to its message with `aria-describedby`. An error summary with `role="alert"` lists every error and receives focus.
- Each error clears as soon as the user corrects the field: text fields update while typing, and the radio group updates when an option is chosen.

### 3. API Fetch (`github.js`)

- The Home page uses `fetch()` to request my public profile from the GitHub REST API (`https://api.github.com/users/haleybjohnson123-droid`) and shows my avatar, name, number of public repositories, followers, and a profile link.
- Error handling: if `response.ok` is false, an error is thrown, and `.catch()` replaces the card with a message and a direct link to my GitHub profile. The card is an `aria-live="polite"` region, so the loaded result or error is announced.

### Keyboard Accessibility

- Every interaction uses a real `<button>` element, so it can be reached with Tab and activated with Enter or Space.
- Pressing Escape closes the mobile menu and returns focus to the Menu button.
- All buttons and links have a visible focus outline.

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
