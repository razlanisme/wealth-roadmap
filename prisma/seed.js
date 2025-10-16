require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const user1 = await prisma.userProfile.upsert({
    where: { email: 'alex@example.com' },
    update: {},
    create: {
      email: 'alex@example.com',
      displayName: 'Alex Johnson',
      headline: 'First-time property investor looking to build wealth',
      bio: 'Software engineer interested in building passive income through real estate investment.',
      riskTolerance: 'MODERATE',
      householdIncomeCents: 12000000,
      investableAssetsCents: 8000000,
    },
  });

  console.log('✅ Created user:', user1.email);

  const user2 = await prisma.userProfile.upsert({
    where: { email: 'sarah@example.com' },
    update: {},
    create: {
      email: 'sarah@example.com',
      displayName: 'Sarah Martinez',
      headline: 'Building a real estate portfolio',
      bio: 'Experienced investor with a focus on cash-flowing properties.',
      riskTolerance: 'AGGRESSIVE',
      householdIncomeCents: 18000000,
      investableAssetsCents: 25000000,
    },
  });

  console.log('✅ Created user:', user2.email);

  const roadmap1 = await prisma.roadmap.create({
    data: {
      title: 'First Investment Property Plan',
      description: 'A roadmap to acquire my first rental property in the next 18 months',
      status: 'ACTIVE',
      targetNetWorthCents: 50000000,
      riskTolerance: 'MODERATE',
      horizonMonths: 18,
      userProfileId: user1.id,
      milestones: {
        create: [
          {
            title: 'Build Emergency Fund',
            description: 'Save $10,000 for emergency fund before investing',
            sequence: 1,
            status: 'COMPLETED',
            targetAmountCents: 1000000,
            targetDate: new Date('2024-06-30'),
          },
          {
            title: 'Research Markets',
            description: 'Identify 3-5 target markets with strong rental demand',
            sequence: 2,
            status: 'COMPLETED',
            targetDate: new Date('2024-08-15'),
          },
          {
            title: 'Secure Financing',
            description: 'Get pre-approved for investment property mortgage',
            sequence: 3,
            status: 'IN_PROGRESS',
            targetAmountCents: 15000000,
            targetDate: new Date('2024-12-31'),
          },
          {
            title: 'Purchase First Property',
            description: 'Close on first rental property',
            sequence: 4,
            status: 'PLANNED',
            targetAmountCents: 30000000,
            targetDate: new Date('2025-06-30'),
          },
        ],
      },
    },
  });

  console.log('✅ Created roadmap:', roadmap1.title);

  const roadmap2 = await prisma.roadmap.create({
    data: {
      title: 'Multi-Family Portfolio Expansion',
      description: 'Expand portfolio with 2-3 multi-family properties over 24 months',
      status: 'ACTIVE',
      targetNetWorthCents: 150000000,
      riskTolerance: 'AGGRESSIVE',
      horizonMonths: 24,
      userProfileId: user2.id,
      milestones: {
        create: [
          {
            title: 'Analyze Current Portfolio',
            description: 'Review existing properties and identify opportunities',
            sequence: 1,
            status: 'COMPLETED',
            targetDate: new Date('2024-07-01'),
          },
          {
            title: 'Identify Multi-Family Opportunities',
            description: 'Scout 5-10 potential multi-family properties',
            sequence: 2,
            status: 'IN_PROGRESS',
            targetDate: new Date('2024-12-31'),
          },
          {
            title: 'Acquire First Multi-Family',
            description: 'Purchase first 4-8 unit property',
            sequence: 3,
            status: 'PLANNED',
            targetAmountCents: 60000000,
            targetDate: new Date('2025-06-30'),
          },
        ],
      },
    },
  });

  console.log('✅ Created roadmap:', roadmap2.title);

  await prisma.propertyRecommendation.createMany({
    data: [
      {
        headline: 'Charming 3BR/2BA Single Family Home',
        addressLine1: '742 Maple Street',
        city: 'Austin',
        state: 'TX',
        postalCode: '78701',
        country: 'USA',
        priceCents: 32500000,
        monthlyRentEstimateCents: 280000,
        capRate: 6.8,
        cashOnCashReturn: 8.2,
        notes: 'Great starter property in up-and-coming neighborhood. Recent renovations.',
        roadmapId: roadmap1.id,
      },
      {
        headline: 'Updated Duplex in Growing Area',
        addressLine1: '1523 Oak Avenue',
        city: 'Austin',
        state: 'TX',
        postalCode: '78704',
        country: 'USA',
        priceCents: 38500000,
        monthlyRentEstimateCents: 340000,
        capRate: 7.2,
        cashOnCashReturn: 9.1,
        notes: 'Both units recently updated. Strong rental demand in area.',
        roadmapId: roadmap1.id,
      },
      {
        headline: 'Cozy 2BR/1BA Condo Near Downtown',
        addressLine1: '95 Congress Avenue',
        addressLine2: 'Unit 304',
        city: 'Austin',
        state: 'TX',
        postalCode: '78701',
        country: 'USA',
        priceCents: 27500000,
        monthlyRentEstimateCents: 235000,
        capRate: 6.5,
        cashOnCashReturn: 7.8,
        notes: 'Low maintenance option. HOA covers most utilities.',
        roadmapId: roadmap1.id,
      },
      {
        headline: '6-Unit Apartment Building',
        addressLine1: '2401 South Lamar Boulevard',
        city: 'Austin',
        state: 'TX',
        postalCode: '78704',
        country: 'USA',
        priceCents: 89500000,
        monthlyRentEstimateCents: 780000,
        capRate: 7.8,
        cashOnCashReturn: 10.2,
        notes: 'Excellent cash flow opportunity. All units occupied with long-term tenants.',
        roadmapId: roadmap2.id,
      },
      {
        headline: '8-Unit Multi-Family Complex',
        addressLine1: '3312 Manor Road',
        city: 'Austin',
        state: 'TX',
        postalCode: '78723',
        country: 'USA',
        priceCents: 112000000,
        monthlyRentEstimateCents: 980000,
        capRate: 8.1,
        cashOnCashReturn: 11.5,
        notes: 'Strong performing asset in high-growth area. Room for value-add improvements.',
        roadmapId: roadmap2.id,
      },
      {
        headline: '4-Unit Fourplex Investment',
        addressLine1: '1847 East Riverside Drive',
        city: 'Austin',
        state: 'TX',
        postalCode: '78741',
        country: 'USA',
        priceCents: 67500000,
        monthlyRentEstimateCents: 590000,
        capRate: 7.5,
        cashOnCashReturn: 9.8,
        notes: 'Well-maintained property with stable tenants. Near public transit.',
        roadmapId: roadmap2.id,
      },
    ],
  });

  console.log('✅ Created property recommendations');

  const propertyCount = await prisma.propertyRecommendation.count();
  const milestoneCount = await prisma.roadmapMilestone.count();
  const roadmapCount = await prisma.roadmap.count();
  const userCount = await prisma.userProfile.count();

  console.log('\n📊 Seed Summary:');
  console.log(`   Users: ${userCount}`);
  console.log(`   Roadmaps: ${roadmapCount}`);
  console.log(`   Milestones: ${milestoneCount}`);
  console.log(`   Property Recommendations: ${propertyCount}`);
  console.log('\n✨ Seeding completed successfully!\n');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error('❌ Error seeding database:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
