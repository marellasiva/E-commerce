# Aurora Mobile Hub

A responsive phone store demo built with **React, TypeScript, Zustand and Vite**. Browse eight fictional phones, narrow the selection by budget and brand, and try a shopping bag that remembers quantities after a refresh.

![Desktop catalogue with brand filters, price sorting and illustrated phone cards](screenshots/catalog.png)

## Try the shopping flow

1. Choose **Luma** and set the budget to ₹20,000. One phone matches.
2. Clear the filters and save **Mist 5G** with the heart button.
3. Open **Arc Pro**, add it to the bag and increase the quantity to two.
4. Refresh the page. Check that the saved phone remains and the bag total is ₹93,998.
5. Select **Demo checkout** to clear the bag.

| Mobile catalogue | Phone details | Shopping bag |
| --- | --- | --- |
| ![Two-column mobile catalogue](screenshots/mobile.png) | ![Arc Pro specifications](screenshots/detail.png) | ![Two Arc Pro phones and the subtotal](screenshots/bag.png) |

## How it works

- [Catalogue](src/catalog.ts) supplies sample specifications and prices in Indian rupees.
- [Shopping logic](src/store.ts) handles saved phones and bag state. Zustand stores selections in the current browser's local storage.
- [Interface](src/App.tsx) combines search, filters, sorting, product details and checkout. Try searching by model, brand or finish.
- [Styles](src/styles.css) draw the phone illustrations and adapt the layout to different screen widths.

The demo has no backend, Firebase sign-in, real payment processing or order fulfilment. Clearing browser storage removes saved selections.

## Run locally

Use Node.js 24 and npm. Open a terminal in the folder containing package.json and run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. No API keys or database setup are required.

## Check the project

| Command | Purpose |
| --- | --- |
| `npm test` | Run the [catalogue and cart tests](tests/catalog.test.mjs) |
| `npm run lint` | Check the React and TypeScript source with ESLint |
| `npm run build` | Check types and create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Project background

This AI-assisted rebuild follows the storefront concept in the [original repository](https://github.com/marellasiva/E-commerce). The supplied archive included build configuration but lacked the React source. The original README credited Marella Siva and the HTML metadata credited Donavalli Jayanth. The new interface, sample catalogue and tests were created for this demo.

[GitHub profile of Marella Siva](https://github.com/marellasiva)
