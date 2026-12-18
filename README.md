# BABA N CONSTRUCTION AND INFRA DEVELOPERS website

## Files
- `index.html` — page content and sections
- `styles.css` — responsive styling
- `script.js` — mobile menu and WhatsApp enquiry form
- `assets/` — put your company logo and any local photos here

## Run locally
1. Extract the ZIP.
2. Open the folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Test the navigation, phone link, WhatsApp links and enquiry form.

## Add your logo
Create an `assets` folder in this website folder and save your logo there as `logo.png`:

```text
BABA_N_Construction_Website/
├── assets/
│   └── logo.png
├── index.html
├── script.js
└── styles.css
```

The header and footer already use `assets/logo.png`. If your image has a different name or file type, update the `src="assets/logo.png"` paths in `index.html` to match.

## Before launch
- Replace illustrative images with genuine company photos, or clearly keep them as inspiration images.
- Confirm the exact company spelling, address and phone numbers.
- Test on a phone and desktop.
- The enquiry form opens WhatsApp; it does not store enquiries or email them automatically.
- This starter does not yet include a sitemap, robots.txt, analytics or backend.

## Free publishing with Netlify
1. Create an account at https://www.netlify.com/
2. Open the Netlify dashboard and choose Add new site / deploy manually (wording may vary).
3. Drag the extracted website folder (the folder containing `index.html`) into the manual deploy area.
4. Netlify will publish it at a public `*.netlify.app` address.
5. Open the public URL on a phone using mobile data to confirm it is publicly accessible.

## Google presence after publishing
1. Verify the website in Google Search Console: https://search.google.com/search-console/
2. Create or claim the eligible business listing at https://business.google.com/
3. Use accurate business details and complete the verification process Google offers.
4. Google indexing and Maps placement are not guaranteed or immediate.

## Important
This is a static front-end starter. The Google Maps link opens a search for the supplied address; it does not embed a map. Do not publish fabricated project history, customer reviews, prices, certifications or claims.
