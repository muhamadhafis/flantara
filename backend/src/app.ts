import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { prisma } from './config/database';
import routes from './routes';
import swaggerRouter from './config/swagger';
import { errorHandler } from './middleware/error.middleware';
import { sendSuccess, sendError } from './utils/apiResponse';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => {
  sendSuccess(res, { status: 'ok', timestamp: new Date().toISOString() }, 'Server is running');
});

app.use('/api-docs', swaggerRouter);
app.use('/api', routes);

app.use('*', (_req, res) => {
  sendError(res, 'Route not found', 404);
});

app.use(errorHandler);

if (process.env.NODE_ENV !== 'test') {
  async function start() {
    try {
      await prisma.$connect();
      console.log('✓ Database connected');

      app.listen(env.PORT, () => {
        console.log(`✓ Server running on http://localhost:${env.PORT}`);
        console.log(`✓ Environment: ${env.NODE_ENV}`);
      });
    } catch (error) {
      console.error('Failed to start server:', error);
      await prisma.$disconnect();
      process.exit(1);
    }
  }

  start();

  process.on('SIGTERM', async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

export default app;
