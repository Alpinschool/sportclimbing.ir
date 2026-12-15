# Contact form

The unit contact form posts through **FormSubmit** (no server secrets in the static site).

- Endpoint: `https://formsubmit.co/ajax/me@kavehrs.com`
- Recipient: `me@kavehrs.com`
- Client code: `src/lib/contact.ts`, `src/components/ContactForm.astro`

## Behaviour

- Client-side validation for name, email, and message
- Honeypot field `_honey` (hidden; filled bots are not submitted)
- `fetch` POST with JSON (`Accept: application/json`)
- Loading, success, error, and retry UI states (fetch aborts after 20s and shows error)
- Honeypot is clipped in-flow (no off-screen `left: -10000px`, which broke RTL layout width)
- `_subject`: `sportclimbing.ir contact`
- `_template`: `table`
- `_captcha`: `false`

## First activation

FormSubmit sends a one-time activation email to `me@kavehrs.com` on the first submission. Confirm that email before deliveries succeed.
