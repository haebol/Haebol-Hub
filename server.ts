import 'dotenv/config';
import express, { type Request as ExpressRequest, type Response as ExpressResponse } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { handleCfAdminAuthRequest, type CfAdminAuthEnv } from './shared/cfAdminAuth.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();

  app.use(
    '/api/admin/auth',
    express.text({ type: '*/*', limit: '8kb' }),
    async (req: ExpressRequest, res: ExpressResponse) => {
      const origin = `http://${req.headers.host || `localhost:${PORT}`}`;
      const webUrl = new URL(req.originalUrl, origin).toString();

      const headers = new Headers();
      const authHeader = req.headers.authorization;
      if (typeof authHeader === 'string') {
        headers.set('Authorization', authHeader);
      }
      const contentType = req.headers['content-type'];
      if (typeof contentType === 'string') {
        headers.set('Content-Type', contentType);
      }
      const cfIp = req.headers['cf-connecting-ip'];
      if (typeof cfIp === 'string') {
        headers.set('CF-Connecting-IP', cfIp);
      }
      const forwardedFor = req.headers['x-forwarded-for'];
      if (typeof forwardedFor === 'string') {
        headers.set('X-Forwarded-For', forwardedFor);
      } else if (req.ip) {
        headers.set('X-Forwarded-For', req.ip);
      }

      const method = req.method.toUpperCase();
      const hasBody = method !== 'GET' && method !== 'HEAD';
      const rawBody = typeof req.body === 'string' ? req.body : '';

      const webRequest = new Request(webUrl, {
        method,
        headers,
        body: hasBody ? rawBody : undefined,
      });

      const env: CfAdminAuthEnv = {
        ADMIN_PASSCODE: process.env.ADMIN_PASSCODE,
        ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET,
      };

      const webResponse = await handleCfAdminAuthRequest(webRequest, env);
      res.status(webResponse.status);
      webResponse.headers.forEach((value, key) => {
        res.setHeader(key, value);
      });
      const text = await webResponse.text();
      res.send(text);
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
