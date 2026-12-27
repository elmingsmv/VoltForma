# VoltForma | Electronics storefront

VoltForma is an Azerbaijani-language React portfolio project. A shopper can discover products, compare prices, inspect specifications and keep a cart between visits. A read-only dashboard demonstrates a second view of the same catalog. All data is local.

## Try it

- Browse 12 products in five categories. Search for **Orbita**, sort by price, then open a product to see its specifications.
- Use the heart to save a favorite. Use **+** to add one item or select a quantity in the product dialog. Open the bag to edit quantities and check the total in Azerbaijani manat.
- Use the profile icon and choose **Admin panelinə bax** to inspect sample activity, inventory and roles. Open the profile again and choose **Çıxış** to leave that role.
- Switch between light and dark themes. On narrow screens, swipe the category row to see more filters.

## Implementation

React 19 manages the catalog, filters, dialogs and cart. A small JavaScript data module drives the product list and admin inventory. CSS Grid and media queries adapt the layout. Native dialogs support keyboard dismissal. The product art, interface icons, banner artwork, avatar, decorative card and wordmark are drawn with inline SVG and CSS or the local SVG mark. The app uses system fonts.

## Run locally

Tested on Windows with Node.js 24, npm 11 and Chrome. From this directory run

~~~sh
npm ci
npm run dev
~~~

Open the loopback URL printed by Vite. No backend, environment file, account or key is required. Installation and advisory checks require access to the package registry. The built app uses local resources.

## Verify

After installation, build the production assets and run the browser checks.

~~~sh
npm run build
npx playwright install chromium
npm test
npm audit
~~~

To use an existing Chrome installation, skip the browser download and set `CHROME_PATH` to its executable. For example, in PowerShell after building

~~~powershell
$env:CHROME_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'
npm test
~~~

The [test suite](tests/store.mjs) starts a temporary local Vite preview on port 4187. Leave that port free. Rebuild before testing source changes. The suite checks six viewport widths from 320 to 1440 pixels, search, sorting, categories, product details, favorites, cart totals, persistence, invalid storage, role switching and logout. It blocks unexpected requests and checks for browser errors. Screenshots go to the ignored `.qa/` directory. Use `npm run preview` for a manual walkthrough.

## Demo boundaries

All names, specifications, prices and sales figures are illustrative. Product names are fictional labels for this demo. Choosing a role only changes the interface. No accounts, credentials, server permissions, payment processing, real orders, email or uploads are implemented.

Only catalog IDs and quantities from 1 to 99 persist in `voltforma.demo.cart` in browser local storage. Removing the final item clears that key. With storage disabled, the cart stays in memory. Reloading resets favorites, filters, theme and role. Do not use the role selector to secure real data.

## Development and credits

**AI-assisted development** was used for the interface, original SVG illustrations, React implementation, tests and documentation. This independent implementation retains the shopping goals of an earlier project. It uses third-party open-source software.

[Third-party notices](public/notices.txt) include the installed license texts for React, React DOM and Scheduler, plus core notices for Rolldown and Vite. They are copied into the production build. Vite and Playwright are development tools installed via npm. Playwright is Apache-2.0 licensed. No browser binary, dependency directory, third-party icon set, external font file or stock photography is included in the source snapshot.

After a dependency change, review the locked versions and upstream license files, run `npm run notices`, inspect the result, rebuild and run the suite. The notice check compares the source and built notices with installed packages. No project-wide license is implied by third-party notices.
