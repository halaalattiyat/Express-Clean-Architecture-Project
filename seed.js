// seed.js
import prisma from './prisma/client.js';

async function main() {
  console.log('Start seeding...');
  await prisma.user.createMany({
    data: [
      { name: 'Alice Smith', email: 'alice@example.com' },
      { name: 'Bob Johnson', email: 'bob@example.com' },
      { name: 'Charlie Brown', email: 'charlie@example.com' },
    ],
    skipDuplicates: true,
  });
  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });