# Explorra

A tour and travel website built with React — browse popular destinations, explore recent trips, and plan your next journey.

<!-- Optional: add a live demo link and hero screenshot once deployed -->
<!-- **[Live Demo](your-deploy-link-here)** -->
<!-- ![Explorra homepage](./screenshot.png) -->

## Features

- Responsive multi-page layout (Home, About, Service, Contact, Sign Up)
- Client-side routing with React Router
- Reusable, prop-driven components (Hero, Destination, Trip cards)
- Sign up and contact forms
- Custom design system — Fraunces (display) + Work Sans (body), teal & clay color palette
- Mobile-friendly navbar with animated hamburger menu

## Tech Stack

- **React** (Vite)
- **React Router** for client-side routing
- **Font Awesome** for icons
- **Google Fonts** — Fraunces, Work Sans
- Plain CSS (component-scoped stylesheets, no CSS framework)

## Project Structure

```
src/
├── assets/           # images used across pages
├── components/       # reusable UI pieces
│   ├── Navbar.jsx / NavbarStyles.css
│   ├── MenuItems.js
│   ├── Hero.jsx / HeroStyles.css
│   ├── Destination.jsx / DestinationData.jsx / DestinationStyles.css
│   ├── Trip.jsx / TripData.jsx / TripStyles.css
│   ├── AboutUs.jsx / AboutUsStyles.css
│   ├── ContactForm.jsx / ContactFormStyles.css
│   ├── SignUpForm.jsx / SignUpStyles.css
│   └── Footer.jsx / FooterStyles.css
├── routes/           # top-level pages, one per route
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Service.jsx
│   ├── Contact.jsx
│   └── SignUp.jsx
├── App.jsx           # route definitions
├── App.css           # global styles & design tokens
└── main.jsx           # app entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/explorra.git
cd explorra

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The app will be available at `http://localhost:5173` by default.

### Build for production

```bash
npm run build
```

Output is generated in the `dist/` folder.

## Routes

| Path        | Page                          |
|-------------|--------------------------------|
| `/`         | Home — hero, destinations, recent trips |
| `/about`    | About — company history, mission, vision |
| `/service`  | Service — recent trips listing |
| `/contact`  | Contact — message form |
| `/signup`   | Sign Up — account creation form |

## Design System

| Token           | Value              | Use                        |
|-----------------|--------------------| ----------------------------|
| `--teal-deep`   | `#0d3b3e`          | Primary brand color, headings |
| `--clay`        | `#d9713c`          | Accent / call-to-action     |
| `--paper`       | `#faf6ef`          | Background                  |
| `--font-display`| Fraunces (italic)  | Headings, logo               |
| `--font-body`   | Work Sans          | Body text                   |

## Roadmap

<!-- Fill in with whatever's actually planned -->
- [ ] Wire up sign up / contact form submission
- [ ] Add favicon and app icons
- [ ] Deploy to production

## License

<!-- Add your license of choice, e.g. MIT -->