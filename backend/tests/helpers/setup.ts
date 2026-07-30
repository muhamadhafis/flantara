import { prisma } from '../../src/config/database';
import { execSync } from 'child_process';

beforeAll(async () => {
  execSync('npx prisma db push --force-reset --accept-data-loss', {
    env: { ...process.env, DATABASE_URL: process.env.DATABASE_URL! },
    cwd: process.cwd(),
    stdio: 'pipe',
  });
});

afterAll(async () => {
  await prisma.$disconnect();
});
