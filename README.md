# BreadBox 🍞

A premium bread subscription service for Armenia. Built with React, TypeScript, and modern web technologies.

## Features

- **Dynamic Pricing Engine**: Real-time calculation of weekly and monthly costs with automatic tiered discounts
- **Flexible Scheduling**: Choose any combination of breads for morning, midday, or evening delivery across the week
- **Three Daily Time Slots**: Morning (08:00-11:00), Midday (12:00-15:00), Evening (18:00-21:00)
- **Armenian Bread Catalog**: Matnaqash, Qari Hac, Hrazdan Hac, Cut Bread, Lavash, Baguette
- **Bilingual Support**: Full English and Armenian (Հայերեն) translations
- **Payment Integration**: Mock integrations for Idram, ArCa, and InecoPay
- **Account Management**: Pause, resume, or cancel subscriptions anytime
- **Persistent State**: LocalStorage-based persistence with versioning
- **Responsive Design**: Mobile-first, app-like experience

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Zustand** for state management
- **React Router v6+** for routing
- **Vitest** for testing

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run unit tests
- `npm run lint` - Lint code
- `npm run typecheck` - Check TypeScript types

## Project Structure

```
src/
├── app/
│   ├── pages/          # Page components
│   └── Router.tsx      # Routing configuration
├── components/         # Reusable UI components
├── features/           # Feature-specific modules
│   ├── schedule/       # Schedule builder
│   ├── pricing/        # Pricing engine
│   ├── checkout/       # Checkout flow
│   └── account/        # Account management
├── lib/                # Utilities
│   ├── types.ts        # TypeScript definitions
│   ├── utils.ts        # Helper functions
│   ├── storage.ts      # LocalStorage utilities
│   └── i18n.ts         # Translations
├── data/               # Static data
│   ├── breads.ts       # Bread catalog
│   └── payments.ts     # Payment methods
└── store/              # Global state
    └── store.ts        # Zustand store
```

## Pricing Logic

The pricing engine implements:
- Per-item pricing based on bread catalog
- Weekly total calculation across all scheduled deliveries
- Monthly total (weekly × 4.3 weeks)
- Automatic discount tiers:
  - 5% off for 30+ items per week
  - 10% off for 60+ items per week

## Design System

- **Colors**: Warm bakery palette (#f8f5f2 background, #d4a373 accent)
- **Typography**: Inter font family
- **Spacing**: 8px base system
- **Corners**: Consistent 1.5rem (24px) border radius
- **Shadows**: Soft, subtle elevation

## Testing

Unit tests are provided for the pricing engine:

```bash
npm test
```

## License

Private project for BreadBox Armenia.
