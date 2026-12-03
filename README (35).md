# Workshop Registration Form

An HTML registration form with JavaScript validation.

Files: `index.html` (form), `style.css` (styles), `script.js` (validation and API lookup).

## Requirements

### 1. Accessible HTML form

The form has six fields. Each one has a `<label for="...">` connected to its input's `id`, and each uses an input type that matches its data:

| Field | Element / type | Required |
|---|---|---|
| Full name | `input type="text"` | Yes |
| Email | `input type="email"` | Yes |
| Phone number | `input type="tel"` | No |
| ZIP code | `input type="text"` with `inputmode="numeric"` | Yes |
| Session | `select` | Yes |
| Questions or comments | `textarea` | No |

Related fields are grouped in `<fieldset>` elements with `<legend>` headings, and hints are connected to their inputs with `aria-describedby`.

### 2. Empty field validation

The `submit` event is intercepted with `event.preventDefault()`. Every required field is checked, and if any are empty, an error message appears below the field and in an error summary at the top of the form. No `alert()` is used.

### 3. Format validation

- **Email** must match the pattern `name@example.com`.
- **ZIP code** must be exactly 5 digits.
- **Phone** (if filled in) must contain 10 digits.

Each error message clears automatically as soon as the user starts typing in that field (the `input` event), or picks an option in the Session list (the `change` event).

### 4. Bonus: fetch()

When a 5-digit ZIP code is entered, the form calls the free Zippopotam.us API (`https://api.zippopotam.us/us/ZIP`) and shows the matching city and state below the field.

Error handling:

- If `response.ok` is false (for example, a 404 for a ZIP code that does not exist), the page shows "We could not find that ZIP code."
- If the request fails for any other reason, `.catch()` shows a message saying the lookup is not available, and the user can still register.

## Accessibility

- Invalid fields get `aria-invalid="true"` and are linked to their error message with `aria-describedby`, so screen readers read the error with the field.
- The error summary uses `role="alert"`, receives focus after a failed submit, and links to each field with a problem.
- The ZIP lookup result and success message are in live regions, so screen readers announce them.
- All text colors meet WCAG AA contrast, and every field and button has a visible focus outline.
