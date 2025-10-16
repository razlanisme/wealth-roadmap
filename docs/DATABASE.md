# Database Documentation

## Overview

This project uses Prisma ORM with SQLite for local development. The database can be easily configured for production environments like PostgreSQL or MySQL by updating the `DATABASE_URL` environment variable.

## Schema

The application defines four primary models:

### UserProfile

Represents a user account within the wealth roadmap system.

| Field                   | Type     | Description                                    |
|------------------------|----------|------------------------------------------------|
| id                     | String   | Unique identifier (CUID)                       |
| createdAt              | DateTime | Timestamp of creation                          |
| updatedAt              | DateTime | Timestamp of last update                       |
| email                  | String   | User's email address (unique)                  |
| displayName            | String?  | User's display name                            |
| avatarUrl              | String?  | URL to user's avatar image                     |
| headline               | String?  | Short headline or tagline                      |
| bio                    | String?  | User biography                                 |
| riskTolerance          | String?  | Investment risk tolerance level                |
| householdIncomeCents   | Int?     | Annual household income in cents               |
| investableAssetsCents  | Int?     | Available investable assets in cents           |

**Relationships:**
- One-to-many with `Roadmap`

---

### Roadmap

Represents an investment roadmap created by a user.

| Field                | Type           | Description                                    |
|---------------------|----------------|------------------------------------------------|
| id                  | String         | Unique identifier (CUID)                       |
| createdAt           | DateTime       | Timestamp of creation                          |
| updatedAt           | DateTime       | Timestamp of last update                       |
| title               | String         | Roadmap title                                  |
| description         | String?        | Detailed description of the roadmap            |
| status              | RoadmapStatus  | Current status (DRAFT, ACTIVE, COMPLETED, ARCHIVED) |
| targetNetWorthCents | Int?           | Target net worth goal in cents                 |
| riskTolerance       | String?        | Risk tolerance for this roadmap                |
| horizonMonths       | Int?           | Investment horizon in months                   |
| userProfileId       | String         | Reference to the owning user                   |

**Relationships:**
- Many-to-one with `UserProfile`
- One-to-many with `RoadmapMilestone`
- One-to-many with `PropertyRecommendation`

---

### RoadmapMilestone

Represents a milestone or goal within a roadmap.

| Field              | Type             | Description                                    |
|-------------------|------------------|------------------------------------------------|
| id                | String           | Unique identifier (CUID)                       |
| createdAt         | DateTime         | Timestamp of creation                          |
| updatedAt         | DateTime         | Timestamp of last update                       |
| title             | String           | Milestone title                                |
| description       | String?          | Detailed description                           |
| sequence          | Int              | Order within the roadmap (default: 0)          |
| status            | MilestoneStatus  | Current status (PLANNED, IN_PROGRESS, COMPLETED, DEFERRED) |
| targetAmountCents | Int?             | Target amount in cents                         |
| targetDate        | DateTime?        | Target completion date                         |
| roadmapId         | String           | Reference to parent roadmap                    |

**Relationships:**
- Many-to-one with `Roadmap`

---

### PropertyRecommendation

Represents a property listing recommendation for a roadmap.

| Field                     | Type     | Description                                    |
|--------------------------|----------|------------------------------------------------|
| id                       | String   | Unique identifier (CUID)                       |
| createdAt                | DateTime | Timestamp of creation                          |
| updatedAt                | DateTime | Timestamp of last update                       |
| headline                 | String   | Property listing headline                      |
| addressLine1             | String   | First line of address                          |
| addressLine2             | String?  | Second line of address (optional)              |
| city                     | String   | City name                                      |
| state                    | String   | State/province                                 |
| postalCode               | String   | Postal/ZIP code                                |
| country                  | String   | Country (default: USA)                         |
| priceCents               | Int      | Property price in cents                        |
| monthlyRentEstimateCents | Int?     | Estimated monthly rent in cents                |
| capRate                  | Float?   | Capitalization rate                            |
| cashOnCashReturn         | Float?   | Cash-on-cash return percentage                 |
| notes                    | String?  | Additional notes                               |
| roadmapId                | String   | Reference to parent roadmap                    |

**Relationships:**
- Many-to-one with `Roadmap`

---

## Environment Configuration

### Local Development (SQLite)

```env
DATABASE_URL="file:./dev.db"
```

### Production (PostgreSQL Example)

```env
DATABASE_URL="postgresql://user:password@localhost:5432/wealth_roadmap?schema=public"
```

### Production (MySQL Example)

```env
DATABASE_URL="mysql://user:password@localhost:3306/wealth_roadmap"
```

---

## Prisma Commands

### Generate Prisma Client

```bash
npm run db:generate
```

### Create and Apply Migration

```bash
npm run db:migrate
```

### Apply Existing Migrations (Production)

```bash
npm run db:migrate:prod
```

### Seed Database

```bash
npm run db:seed
```

### Open Prisma Studio (Database GUI)

```bash
npm run db:studio
```

### Reset Database

```bash
npm run db:reset
```

---

## Data Access Patterns

All database operations should go through the data-access helpers located in `src/data-access/`. These helpers provide a clean, documented API for interacting with the database.

Example:

```javascript
const { getUserProfileByEmail, createRoadmap } = require('./src/data-access');

const user = await getUserProfileByEmail('alex@example.com');
const roadmap = await createRoadmap({
  title: 'My First Roadmap',
  userProfile: { connect: { id: user.id } },
});
```

See [DATA_ACCESS.md](./DATA_ACCESS.md) for complete documentation.

---

## Migration Strategy

1. Modify `prisma/schema.prisma` as needed
2. Run `npm run db:migrate` to create and apply migration
3. Update data-access helpers if schema changes affect the API
4. Update tests and documentation

---

## Best Practices

- **Never** manipulate database directly; use data-access helpers
- **Store monetary values in cents** to avoid floating-point precision issues
- **Use transactions** for operations that modify multiple related records
- **Index foreign keys** for performance (already configured in schema)
- **Use cascade deletes** for parent-child relationships (already configured)

---

## Troubleshooting

### Migration Conflicts

If you encounter migration conflicts, you may need to reset:

```bash
npm run db:reset
```

This will delete all data and reapply migrations.

### Connection Issues

Ensure your `DATABASE_URL` environment variable is correctly set in `.env`.

### Prisma Client Out of Sync

If you modify the schema manually, regenerate the client:

```bash
npm run db:generate
```
