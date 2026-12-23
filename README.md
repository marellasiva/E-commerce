<h1 align="center">📱 Aurora Mobile Hub</h1>

<h3 align="center">Responsive E-Commerce Web Application</h3>

<p align="center">
  A modern smartphone shopping experience built with React, TypeScript and Zustand.
</p>

<p align="center">
  <a href="https://aurora-mobile-hub.vercel.app/">
    <img src="https://img.shields.io/badge/Live_Demo-Visit_Website-6C47FF?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo"/>
  </a>
  <a href="https://github.com/marellasiva/E-commerce">
    <img src="https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github&logoColor=white" alt="Source Code"/>
  </a>
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=react,typescript,vite,html,css,git,github,vercel" alt="Technology Stack"/>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Zustand-State_Management-FF9800?style=flat-square" alt="Zustand"/>
  <img src="https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite"/>
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel"/>
</p>

---

## 📌 Project Overview

**Aurora Mobile Hub** is a responsive e-commerce frontend application that demonstrates a complete smartphone shopping workflow.

Users can explore products, search for smartphones, filter by brand and budget, view product specifications, manage a wishlist and experience a simulated checkout process.

The project demonstrates component-based frontend development, state management, browser storage, responsive web design and automated testing.

### 🌐 Live Demo

**[Explore Aurora Mobile Hub](https://aurora-mobile-hub.vercel.app/)**

No registration or installation is required.

---

## 🖥️ Application Preview

![Aurora Mobile Hub Homepage](screenshots/catalog.png)

---

## ✨ Key Features

### 🔍 Product Discovery

- Browse a catalogue of eight sample smartphones.
- Search products by model, brand or finish.
- Filter products by brand and budget.
- Sort products by price.
- Reset filters when no matching products are found.

### 📱 Product Details

- View individual product specifications.
- Explore RAM, storage, colour and pricing.
- View custom CSS-based smartphone illustrations.
- Add products directly from the product details window.

### 🛒 Shopping Cart

- Add and remove products.
- Increase and decrease product quantities.
- Calculate total prices dynamically.
- Preserve cart contents after refreshing the browser.
- Complete a simulated checkout.

### ❤️ Wishlist

- Save favourite products.
- Remove saved products.
- View saved products separately.
- Retain wishlist selections using local storage.

### 🎨 Responsive User Interface

- Desktop, tablet and mobile layouts.
- Responsive product cards.
- Interactive buttons and product dialogs.
- Consistent typography and colour scheme.
- Indian rupee currency formatting.

---

## 📸 Application Screenshots

### Mobile View

<p align="center">
  <img src="screenshots/mobile.png" width="320" alt="Mobile shopping interface"/>
</p>

### Product Details

![Product Details](screenshots/detail.png)

### Shopping Cart

![Shopping Cart](screenshots/bag.png)

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 18 |
| Programming Language | TypeScript |
| Styling | HTML5, CSS3 |
| State Management | Zustand |
| Build Tool | Vite |
| Icons | Lucide React |
| Data Persistence | Browser Local Storage |
| Testing | Node.js Test Runner |
| Code Quality | ESLint |
| Package Management | npm |
| Version Control | Git, GitHub |
| Deployment | Vercel |

---

## 🏗️ Application Architecture

The application separates product data, shopping logic, user interface and persistent state.

```mermaid
flowchart TD
    A[User Interaction] --> B[React Interface]
    B --> C[Search and Filters]
    B --> D[Product Details]
    B --> E[Shopping Cart]
    B --> F[Wishlist]
    C --> G[Product Catalogue]
    D --> G
    E --> H[Zustand Store]
    F --> H
    H <--> I[Browser Local Storage]
```

### Core Components

| Component | Responsibility |
|---|---|
| [App.tsx](src/App.tsx) | User interface, product display and interactions |
| [catalog.ts](src/catalog.ts) | Product information and specifications |
| [store.ts](src/store.ts) | Shopping cart and wishlist state management |
| [styles.css](src/styles.css) | Responsive layouts and product illustrations |
| [main.tsx](src/main.tsx) | React application entry point |
| [catalog.test.mjs](tests/catalog.test.mjs) | Automated catalogue and shopping cart tests |

---

## 📂 Project Structure

```text
E-commerce/
│
├── screenshots/
│   ├── catalog.png
│   ├── mobile.png
│   ├── detail.png
│   └── bag.png
│
├── src/
│   ├── App.tsx
│   ├── catalog.ts
│   ├── main.tsx
│   ├── store.ts
│   └── styles.css
│
├── tests/
│   └── catalog.test.mjs
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Install the following tools before running the application.

- [Node.js 24](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)
- A modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/marellasiva/E-commerce.git
```

### 2. Navigate to the Project Directory

```bash
cd E-commerce
```

### 3. Install Dependencies

```bash
npm ci
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Application

Open the local URL displayed in your terminal.

The default development address is usually:

```text
http://localhost:5173
```

No database configuration or API keys are required.

---

## 🧪 Testing and Code Quality

The project includes automated tests covering product filtering, searching, sorting and shopping cart calculations.

### Run Automated Tests

```bash
npm test
```

### Run ESLint

```bash
npm run lint
```

### Create a Production Build

```bash
npm run build
```

### Preview the Production Build

```bash
npm run preview
```

### Automated Test Coverage

| Test Scenario | Result |
|---|---|
| Case-insensitive product search | ✅ Passed |
| Brand and budget filtering | ✅ Passed |
| Ascending price sorting | ✅ Passed |
| Shopping cart total calculation | ✅ Passed |
| Product removal when quantity reaches zero | ✅ Passed |

**Latest verified test run — 5 out of 5 tests passed.**

---

## 🛍️ Try the Shopping Experience

Visit the [Live Application](https://aurora-mobile-hub.vercel.app/) and follow these steps.

1. Select the **Luma** brand.
2. Set the maximum budget to ₹20,000.
3. Clear the filters and save **Mist 5G** to your wishlist.
4. Open the **Arc Pro** product details.
5. Add the product to your shopping cart.
6. Increase the quantity to two.
7. Verify that the total becomes ₹93,998.
8. Refresh the page to check data persistence.
9. Select **Demo checkout** to complete the simulated order.

---

## 💡 Technical Highlights

### State Management

Zustand manages shared shopping cart and wishlist state across the application.

### Data Persistence

Browser local storage preserves shopping cart quantities and saved products between page refreshes.

### Product Filtering

The application combines search queries, brand selections and budget restrictions to display matching products.

### Dynamic Price Calculation

Shopping cart totals are recalculated whenever product quantities change.

### Responsive Design

CSS layouts adapt the storefront to different screen sizes, providing a consistent shopping experience across devices.

---

## ☁️ Deployment

The application is deployed on **Vercel** using GitHub integration.

| Configuration | Value |
|---|---|
| Hosting Platform | Vercel |
| Framework | Vite |
| Production Branch | main |
| Root Directory | ./ |
| Build Command | npm run build |
| Output Directory | dist |

### Production Website

https://aurora-mobile-hub.vercel.app/

---

## 📚 Concepts Demonstrated

- Component-based architecture
- React Hooks
- TypeScript programming
- State management with Zustand
- Browser local storage
- Event handling
- Conditional rendering
- Array filtering and sorting
- Responsive web design
- Shopping cart business logic
- Automated testing
- Git version control
- Cloud deployment using Vercel

---

## 🔮 Future Enhancements

- [ ] Spring Boot REST API integration
- [ ] MySQL database integration
- [ ] User registration and authentication
- [ ] JWT-based authorization
- [ ] Product reviews and ratings
- [ ] Order history management
- [ ] Product comparison
- [ ] Admin dashboard
- [ ] Dark mode
- [ ] Continuous integration using GitHub Actions

---

## 📋 Project Scope

Aurora Mobile Hub is a frontend portfolio demonstration that uses fictional smartphone products and sample prices.

The current version provides a simulated shopping experience without real payment processing, backend authentication or order fulfilment.

Shopping cart and wishlist data are stored locally in the browser.

---

## 📝 Project Background

This AI-assisted rebuild follows the storefront concept from the original project archive, which contained build configuration but lacked the React source files.

The original README credited Marella Siva, while the original HTML metadata credited Donavalli Jayanth.

The current demonstration includes a newly implemented interface, sample product catalogue, shopping cart logic and automated tests.

---

## 👨‍💻 Maintainer

### Marella Siva

MCA Student | Java Full Stack Developer | Aspiring Software Engineer

Interested in backend development, full-stack applications, problem-solving and cloud technologies.

<p align="left">
  <a href="https://github.com/marellasiva">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"/>
  </a>
  <a href="https://www.linkedin.com/in/marellasiva/">
    <img src="https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"/>
  </a>
  <a href="https://marellasiva.github.io/">
    <img src="https://img.shields.io/badge/Portfolio-121011?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Portfolio"/>
  </a>
</p>

---

<p align="center">
  <b>Built with React, TypeScript and Zustand • Deployed on Vercel</b>
</p>
