# Explorra

A tour and travel website built with React — browse popular destinations, explore recent trips, and plan your next journey.

<!-- Optional: add a live demo link and hero screenshot once deployed -->
**[Live Demo](https://explorra.vercel.app/)**

![Explorra homepage](./Explorra-homepage.PNG) 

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
├── assets/           
├── components/       
│   ├── Navbar.jsx / NavbarStyles.css
│   ├── MenuItems.js
│   ├── Hero.jsx / HeroStyles.css
│   ├── Destination.jsx / DestinationData.jsx / DestinationStyles.css
│   ├── Trip.jsx / TripData.jsx / TripStyles.css
│   ├── AboutUs.jsx / AboutUsStyles.css
│   ├── ContactForm.jsx / ContactFormStyles.css
│   ├── SignUpForm.jsx / SignUpStyles.css
│   └── Footer.jsx / FooterStyles.css
├── routes/          
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Service.jsx
│   ├── Contact.jsx
│   └── SignUp.jsx
├── App.jsx           
├── App.css           
└── main.jsx           
```

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/MahaAbdulMukhtar/Explorra.git
cd explorra

# Install dependencies
npm install

# Start the dev server
npm run dev
```

### Build for production

```bash
npm run build
```

## Routes

| Path        | Page                          |
|-------------|--------------------------------|
| `/`         | Home — hero, destinations, recent trips |
| `/about`    | About — company history, mission, vision |
| `/service`  | Service — recent trips listing |
| `/contact`  | Contact — message form |
| `/signup`   | Sign Up — account creation form |

## License

MIT © Maha Abdul Mukhtar