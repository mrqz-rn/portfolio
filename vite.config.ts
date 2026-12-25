import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv, type Plugin } from 'vite';

function syncServerEnv(env: Record<string, string>) {
  const keys = [
    'GROQ_API_KEY',
    'GROQ_MODEL',
    'GEMINI_API_KEY',
    'GEMINI_MODEL',
    'ANTHROPIC_API_KEY',
    'CLAUDE_API_KEY',
    'CLAUDE_MODEL',
  ];
  for (const key of keys) {
    if (env[key]) {
      process.env[key] = env[key];
    }
  }
}

function chatDevServerPlugin(mode: string): Plugin {
  return {
    name: 'chat-dev-server-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/chat' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', async () => {
            try {
              // Reload .env on each dev chat request so key/model updates work without restarting Vite.
              const freshEnv = loadEnv(mode, '.', '');
              syncServerEnv(freshEnv);

              const parsedBody = JSON.parse(body || '{}');
              const { default: handler } = await server.ssrLoadModule('/api/chat.ts');
              
              const mockReq = { 
                method: 'POST', 
                body: parsedBody,
                socket: req.socket,
                headers: {
                  ...req.headers,
                  'x-forwarded-for': req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '127.0.0.1',
                  ...(freshEnv.GROQ_API_KEY || process.env.GROQ_API_KEY
                    ? { 'x-groq-key': freshEnv.GROQ_API_KEY || process.env.GROQ_API_KEY }
                    : {}),
                  ...(freshEnv.GEMINI_API_KEY || process.env.GEMINI_API_KEY
                    ? { 'x-gemini-key': freshEnv.GEMINI_API_KEY || process.env.GEMINI_API_KEY }
                    : {}),
                  ...(freshEnv.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY
                    ? { 'x-api-key': freshEnv.ANTHROPIC_API_KEY || process.env.ANTHROPIC_API_KEY }
                    : {}),
                }
              };
              const mockRes = {
                setHeader: (k: string, v: string) => res.setHeader(k, v),
                status: (code: number) => ({
                  json: (data: any) => {
                    res.statusCode = code;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify(data));
                  },
                  end: () => res.end()
                })
              };
              await handler(mockReq, mockRes);
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err.message || 'Internal server error' }));
            }
          });
        } else {
          next();
        }
      });
    }
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  syncServerEnv(env);

  return {
    plugins: [react(), tailwindcss(), chatDevServerPlugin(mode)],
    // API keys stay server-side: never `define` them into the client bundle.
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    optimizeDeps: {
      include: ['mermaid'],
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
