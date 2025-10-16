# Wealth Roadmap

This repository contains the persistence layer and domain models for the Wealth Roadmap application. The stack uses [Prisma](https://www.prisma.io/) with SQLite for local development and can be configured to use PostgreSQL or MySQL in production by updating the `DATABASE_URL` environment variable.

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment**
   ```bash
   cp .env.example .env
   # Update DATABASE_URL if you would like to use a different database
   ```

3. **Run database migrations**
   ```bash
   npm run db:migrate
   ```

4. **Seed sample data**
   ```bash
   npm run db:seed
   ```

Once seeding completes, you will have sample user profiles, roadmaps, milestones, and property recommendations available for experimentation.

## Project Structure

```
├── docs/                     # Technical documentation
├── prisma/
│   ├── migrations/           # Generated migration history
│   ├── schema.prisma         # Prisma schema definition
│   └── seed.js               # Seed script with sample domain data
├── src/
│   ├── data-access/          # Documented data-access helpers
│   └── db/prisma.js          # Prisma client singleton
└── package.json
```

## Scripts

| Command                | Description                                         |
|------------------------|-----------------------------------------------------|
| `npm run db:generate`  | Generate the Prisma client                          |
| `npm run db:migrate`   | Create/apply a migration during development         |
| `npm run db:migrate:prod` | Apply pending migrations in production           |
| `npm run db:push`      | Push schema changes directly to the database        |
| `npm run db:seed`      | Seed the database with example data                 |
| `npm run db:studio`    | Launch Prisma Studio to explore the database        |
| `npm run db:reset`     | Reset database, reapply migrations, and re-seed     |

## Domain Models

The persistence layer models the following entities:

- **UserProfile** – user accounts with financial context.
- **Roadmap** – investment roadmaps owned by a user.
- **RoadmapMilestone** – actionable milestones inside a roadmap.
- **PropertyRecommendation** – curated properties associated with a roadmap.

Refer to [`docs/DATABASE.md`](./docs/DATABASE.md) for a detailed description of each model and their relationships.

## Data Access Helpers

All read/write operations should use the documented helpers located in [`src/data-access`](./src/data-access). These helpers wrap Prisma queries and ensure a consistent access pattern across the codebase. See [`docs/DATA_ACCESS.md`](./docs/DATA_ACCESS.md) for the full catalogue of helper functions and usage patterns.

## Seed Data

The seed script provides realistic example data—two users, two roadmaps, seven milestones, and six curated property recommendations. Review [`docs/SEED_DATA.md`](./docs/SEED_DATA.md) for a breakdown of the seeded dataset.

## Production Configuration

To run against PostgreSQL, MySQL, or another provider, update the `DATABASE_URL` variable in your `.env` file before executing migrations. Prisma migrations and the data-access layer will adjust automatically based on the configured datasource.

## Additional Resources

- Prisma documentation: https://www.prisma.io/docs
- SQLite documentation: https://www.sqlite.org/docs.html
