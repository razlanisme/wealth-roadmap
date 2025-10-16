# Seed Data

The project includes a seed script at `prisma/seed.js` that populates the database with sample data for development and testing purposes.

## Running the Seed Script

```bash
npm run db:seed
```

The seed script is automatically executed after running migrations in development mode.

## Seeded Data

### Users

1. **Alex Johnson** (`alex@example.com`)
   - First-time property investor
   - Moderate risk tolerance
   - Household income: $120,000/year
   - Investable assets: $80,000

2. **Sarah Martinez** (`sarah@example.com`)
   - Experienced investor
   - Aggressive risk tolerance
   - Household income: $180,000/year
   - Investable assets: $250,000

### Roadmaps

1. **First Investment Property Plan** (Alex's roadmap)
   - Status: ACTIVE
   - Goal: Acquire first rental property in 18 months
   - Target net worth: $500,000
   - **4 milestones:**
     - Build Emergency Fund (COMPLETED)
     - Research Markets (COMPLETED)
     - Secure Financing (IN_PROGRESS)
     - Purchase First Property (PLANNED)

2. **Multi-Family Portfolio Expansion** (Sarah's roadmap)
   - Status: ACTIVE
   - Goal: Expand with 2-3 multi-family properties
   - Target net worth: $1,500,000
   - **3 milestones:**
     - Analyze Current Portfolio (COMPLETED)
     - Identify Multi-Family Opportunities (IN_PROGRESS)
     - Acquire First Multi-Family (PLANNED)

### Property Recommendations

**Alex's Properties (First Investment):**

1. **Charming 3BR/2BA Single Family Home** – Austin, TX
   - Price: $325,000
   - Estimated rent: $2,800/mo
   - Cap rate: 6.8%
   - Cash-on-cash: 8.2%

2. **Updated Duplex in Growing Area** – Austin, TX
   - Price: $385,000
   - Estimated rent: $3,400/mo
   - Cap rate: 7.2%
   - Cash-on-cash: 9.1%

3. **Cozy 2BR/1BA Condo Near Downtown** – Austin, TX
   - Price: $275,000
   - Estimated rent: $2,350/mo
   - Cap rate: 6.5%
   - Cash-on-cash: 7.8%

**Sarah's Properties (Multi-Family):**

1. **6-Unit Apartment Building** – Austin, TX
   - Price: $895,000
   - Estimated rent: $7,800/mo
   - Cap rate: 7.8%
   - Cash-on-cash: 10.2%

2. **8-Unit Multi-Family Complex** – Austin, TX
   - Price: $1,120,000
   - Estimated rent: $9,800/mo
   - Cap rate: 8.1%
   - Cash-on-cash: 11.5%

3. **4-Unit Fourplex Investment** – Austin, TX
   - Price: $675,000
   - Estimated rent: $5,900/mo
   - Cap rate: 7.5%
   - Cash-on-cash: 9.8%

## Customizing Seed Data

To modify the seed data, edit `prisma/seed.js` and rerun:

```bash
npm run db:seed
```

The script uses `upsert` for user creation to prevent duplicates on multiple runs.

## Clearing and Reseeding

To clear all data and reseed:

```bash
npm run db:reset
```

This will:
1. Drop the database
2. Recreate it
3. Apply all migrations
4. Run the seed script
