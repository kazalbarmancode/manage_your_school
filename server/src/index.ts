import 'dotenv/config';
import app from './app';
import { connectDB } from './config/db';
import { createIndexes } from './config/indexes';
import { env } from './config/env';

const PORT = env.PORT;

async function start(): Promise<void> {
  try {
    await connectDB();
    await createIndexes();
  } catch (error) {
    console.error('Failed to initialize database:', error instanceof Error ? error.message : String(error));
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`EduManage server running on http://localhost:${PORT}`);
    console.log(`Environment: ${env.NODE_ENV}`);
  });

  server.on('error', (error: Error) => {
    console.error('Failed to start EduManage server:', error.message);
    process.exit(1);
  });
}

start();
