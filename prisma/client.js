// prisma/client.js
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
    // Optional: Add logging for better debugging in dev
    // log: ['query', 'info', 'warn', 'error'],
});

export default prisma;