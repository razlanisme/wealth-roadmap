# Wealth Roadmap

A comprehensive financial planning and wealth management application built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🎯 **Visual Financial Planning**: Create and track financial milestones with an intuitive interface
- 📊 **Progress Tracking**: Monitor your progress towards financial goals in real-time
- 🎨 **Modern Design System**: Beautiful, accessible UI components built with Tailwind CSS
- 📱 **Responsive Layout**: Works seamlessly across desktop, tablet, and mobile devices
- ⚡ **Fast Performance**: Built on Next.js 14 with App Router for optimal performance
- 🔒 **Type-Safe**: Full TypeScript support for reliable code

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Code Quality**: ESLint + Prettier
- **UI Components**: Custom design system with reusable components

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:

```bash
git clone https://github.com/razlanisme/wealth-roadmap.git
cd wealth-roadmap
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your configuration values.

### Development

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

### Building for Production

Build the application:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

Start the production server:

```bash
npm run start
# or
yarn start
# or
pnpm start
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run start` - Start the production server
- `npm run lint` - Run ESLint to check code quality
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check if code is formatted correctly
- `npm run type-check` - Run TypeScript type checking

## Project Structure

```
wealth-roadmap/
├── src/
│   ├── app/                 # Next.js 14 App Router pages
│   │   ├── roadmap/         # Wealth Roadmap page
│   │   ├── layout.tsx       # Root layout with header/footer
│   │   ├── page.tsx         # Home page
│   │   └── globals.css      # Global styles and Tailwind directives
│   ├── components/          # React components
│   │   ├── layout/          # Layout components (Header, Footer)
│   │   └── ui/              # Reusable UI components
│   ├── lib/                 # Utility functions and helpers
│   │   └── env.ts           # Environment variable configuration
│   └── types/               # TypeScript type definitions
├── public/                  # Static assets
├── .env.example             # Example environment variables
├── .env.local               # Local environment variables (git-ignored)
├── .eslintrc.json           # ESLint configuration
├── .prettierrc              # Prettier configuration
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies and scripts
```

## Design System

The application includes a cohesive design system with:

### Color Palette

- **Primary**: Blue shades for main actions and branding
- **Secondary**: Purple shades for secondary actions
- **Success**: Green shades for positive feedback
- **Warning**: Yellow/Orange shades for warnings
- **Error**: Red shades for errors and destructive actions

### Components

- **Button**: Multiple variants (primary, secondary, ghost, danger)
- **Card**: Flexible card component with header, content, and footer
- **Input**: Form input with label and error states
- **Layout**: Responsive header with navigation and footer

### Utilities

All components follow Tailwind CSS best practices and are fully responsive.

## Environment Variables

The application uses the following environment variables:

- `NEXT_PUBLIC_APP_NAME`: Application name (default: "Wealth Roadmap")
- `NEXT_PUBLIC_APP_URL`: Application URL (default: "http://localhost:3000")
- `NEXT_PUBLIC_API_URL`: API endpoint URL (optional)

See `.env.example` for a complete list of available environment variables.

## Code Quality

The project maintains high code quality standards:

- **TypeScript**: Strict mode enabled for type safety
- **ESLint**: Next.js recommended rules for code quality
- **Prettier**: Consistent code formatting with Tailwind CSS plugin
- **Type Checking**: Run `npm run type-check` before committing

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Run `npm run lint` and `npm run type-check` to ensure code quality
4. Format your code with `npm run format`
5. Submit a pull request

## License

ISC

## Support

For questions or issues, please open an issue on [GitHub](https://github.com/razlanisme/wealth-roadmap/issues).
