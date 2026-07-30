import { prisma } from '../../src/config/database';

export default async () => {
  await prisma.$disconnect();
};
