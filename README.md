# MobileShop KW - Demo Website

A modern, responsive demo website for a mobile phone accessories shop in Kuwait.

## Features

- 🎨 Modern, clean UI design
- 📱 Fully responsive (mobile, tablet, desktop)
- 🛍️ Product categories showcase
- 🎯 Featured products section
- ⚡ Fast and lightweight
- 🎭 Beautiful animations and transitions

## Product Categories

- Screen Protectors
- Phone Cases
- Chargers & Cables
- Lens Protectors
- Phone Stands
- Wireless Chargers
- Earbuds & Headphones
- Power Banks

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **React Router** - Navigation (ready for future use)

## Project Structure

```
MobileShopKW/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Categories.jsx
│   │   ├── FeaturedProducts.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Customization

- Update product information in `FeaturedProducts.jsx`
- Modify categories in `Categories.jsx`
- Change colors in `tailwind.config.js`
- Update contact information in `Footer.jsx`

## License

This is a demo project for client presentation.

