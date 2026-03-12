import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Seed features
  await prisma.feature.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      title: 'Fast Performance',
      description: 'Lightning-fast solutions that keep your business moving forward without delays.',
      icon: '🚀',
    },
  });

  await prisma.feature.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with 99.9% uptime guarantee for your peace of mind.',
      icon: '🔒',
    },
  });

  await prisma.feature.upsert({
    where: { id: 3 },
    update: {},
    create: {
      id: 3,
      title: 'Smart Solutions',
      description: 'Intelligent automation and data-driven insights to power your decisions.',
      icon: '💡',
    },
  });

  await prisma.feature.upsert({
    where: { id: 4 },
    update: {},
    create: {
      id: 4,
      title: 'Mobile First',
      description: 'Responsive designs that work flawlessly on any device, anywhere, anytime.',
      icon: '📱',
    },
  });

  await prisma.feature.upsert({
    where: { id: 5 },
    update: {},
    create: {
      id: 5,
      title: 'Easy Integration',
      description: 'Seamlessly integrate with your existing systems and workflows.',
      icon: '🔧',
    },
  });

  await prisma.feature.upsert({
    where: { id: 6 },
    update: {},
    create: {
      id: 6,
      title: 'Goal Oriented',
      description: 'Results-focused approach that delivers measurable business outcomes.',
      icon: '🎯',
    },
  });

  // Seed stats
  await prisma.stat.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      label: 'Projects Completed',
      value: '500+',
    },
  });

  await prisma.stat.upsert({
    where: { id: 2 },
    update: {},
    create: {
      id: 2,
      label: 'Happy Clients',
      value: '200+',
    },
  });

  await prisma.stat.upsert({
    where: { id: 3 },
    update: {},
    create: {
      id: 3,
      label: 'Team Members',
      value: '50+',
    },
  });

  await prisma.stat.upsert({
    where: { id: 4 },
    update: {},
    create: {
      id: 4,
      label: 'Years Experience',
      value: '10+',
    },
  });

  console.log('Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });