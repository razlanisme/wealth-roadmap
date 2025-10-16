# Contributing to Wealth Roadmap

Thank you for your interest in contributing to Wealth Roadmap! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR-USERNAME/wealth-roadmap.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Install dependencies: `npm install`
5. Start the development server: `npm run dev`

## Development Workflow

### Before Starting Work

1. Check existing issues and pull requests to avoid duplicating work
2. For major changes, open an issue first to discuss your proposed changes
3. Ensure you're working on the latest `main` branch

### Making Changes

1. Follow the existing code style and conventions
2. Write meaningful commit messages
3. Keep commits atomic and focused on a single concern
4. Test your changes thoroughly

### Code Style

We use ESLint and Prettier to maintain code quality:

```bash
# Run linter
npm run lint

# Format code
npm run format

# Check types
npm run type-check
```

### Commit Messages

Follow the conventional commits specification:

- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding or updating tests
- `chore:` Maintenance tasks

Example: `feat: add milestone filtering to roadmap page`

## Submitting Changes

1. Ensure all tests pass and linting is clean
2. Update documentation if needed
3. Push your changes to your fork
4. Open a pull request with a clear description of the changes

### Pull Request Guidelines

- Provide a clear title and description
- Reference any related issues
- Include screenshots for UI changes
- Ensure all CI checks pass
- Be responsive to feedback

## Project Structure

```
src/
├── app/              # Next.js pages and routes
├── components/       # React components
│   ├── layout/      # Layout components
│   └── ui/          # Reusable UI components
├── lib/             # Utility functions
└── types/           # TypeScript types
```

## Component Guidelines

### Creating New Components

1. Use TypeScript for all components
2. Define proper prop types
3. Export components as default exports
4. Use meaningful component names

Example:

```typescript
interface MyComponentProps {
  title: string;
  children: React.ReactNode;
}

export default function MyComponent({ title, children }: MyComponentProps) {
  return (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  );
}
```

### Styling

- Use Tailwind CSS utility classes
- Follow the existing design system
- Ensure responsive design for all screen sizes
- Use semantic color names from the theme

## Testing

Before submitting your pull request:

1. Test your changes locally
2. Verify responsiveness on different screen sizes
3. Check for TypeScript errors: `npm run type-check`
4. Run the linter: `npm run lint`
5. Format your code: `npm run format`

## Questions?

If you have questions, feel free to:

- Open an issue for discussion
- Comment on existing issues
- Reach out to the maintainers

Thank you for contributing! 🎉
