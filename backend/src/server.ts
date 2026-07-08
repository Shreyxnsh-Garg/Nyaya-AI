import { createServer } from 'node:http';
import { app } from './app';
import { env } from './config';

const server = createServer(app);

server.listen(env.port, () => {
  console.log(`Backend listening on port ${env.port}`);
});