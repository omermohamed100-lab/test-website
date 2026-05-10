import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  await prisma.user.upsert({
    where: { email: 'admin@egsom.org' },
    update: {},
    create: {
      email: 'admin@egsom.org',
      name: 'Admin User',
      password: hashedPassword,
      role: 'admin',
    },
  });

  await prisma.siteSettings.upsert({
    where: { id: 'global' },
    update: {},
    create: {
      id: 'global',
      email: 'no-reply@example.com',
      phone: '+20 123 456 7890',
      address: 'Cairo, Egypt',
    },
  });

  console.log('Database seeded successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
