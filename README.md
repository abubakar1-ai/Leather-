# Premium Leather Fashion E-commerce

A high-end, fully responsive e-commerce website for a premium leather fashion brand built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Luxury Design**: Minimal, clean UI with leather aesthetic (black + dark brown + light brown gradients)
- **Smooth Animations**: GSAP-style transitions using Framer Motion
- **Responsive**: Desktop, tablet, and mobile optimized
- **Header**: Auto-sliding announcement bar, sticky navbar with search and cart
- **Hero Section**: Full-width image slider with promotional content
- **Product Grid**: Equal-sized cards with image sliders, pricing, and add to cart
- **SEO Optimized**: Fast performance with lazy loading

## Tech Stack

- **Frontend**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Language**: TypeScript
- **Backend**: Optional (Node.js / Firebase)

## Getting Started

1. **Install Node.js** (if not already installed):
   - Download from [nodejs.org](https://nodejs.org/) or use a package manager like winget:
     ```bash
     winget install OpenJS.NodeJS
     ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   └── ProductSection.tsx
├── public/
│   └── (add your images here)
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## Customization

- Add your product images to the `public/` folder
- Update product data in `components/ProductSection.tsx`
- Customize colors in `tailwind.config.js`
- Add more pages for product details, cart, etc.

## Deployment

Build for production:
```bash
npm run build
npm start
```

Deploy to Vercel, Netlify, or your preferred platform.