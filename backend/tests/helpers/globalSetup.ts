import { execSync } from 'child_process';

export default async () => {
  execSync('npx prisma db push --force-reset --accept-data-loss', {
    env: { ...process.env, DATABASE_URL: process.env.DATABASE_URL! },
    cwd: process.cwd(),
    stdio: 'pipe',
  });
  console.log('✓ Test database reset completed');
};
