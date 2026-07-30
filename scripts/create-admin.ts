import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function createSuperAdminUser() {
  const email = 'superadmin@menuar.com';
  const password = 'superadmin123';
  const restaurantId = '19d73658-e8cd-4594-9878-a3818ae6284e'; // The Beer Cafe ID from seed (any restaurant works for super admin)

  // Hash the password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Create the super admin user
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      name: 'Super Admin',
      password: hashedPassword,
      role: 'SUPER_ADMIN',
      restaurantId,
    },
  });

  console.log('Super admin user created:', user);
  console.log(`Email: ${email}`);
  console.log(`Password: ${password}`);
  console.log(`Role: SUPER_ADMIN`);
}

createSuperAdminUser()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
