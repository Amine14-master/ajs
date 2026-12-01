import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'meta-capi-local-dev',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url && req.url.startsWith('/api/meta-capi')) {
            try {
              const { default: handler } = await import('./api/meta-capi.js');
              let body = '';
              req.on('data', (chunk) => { body += chunk; });
              req.on('end', async () => {
                try {
                  req.body = body ? JSON.parse(body) : {};
                } catch {
                  req.body = {};
                }
                res.status = (code) => {
                  res.statusCode = code;
                  return res;
                };
                res.json = (data) => {
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify(data));
                  return res;
                };
                await handler(req, res);
              });
            } catch (err) {
              console.error('[Vite Local Dev] Meta CAPI handler error:', err);
              next();
            }
            return;
          }
          if (req.url && req.url.startsWith('/api/register-lead')) {
            try {
              const { default: handler } = await import('./api/register-lead.js');
              let body = '';
              req.on('data', (chunk) => { body += chunk; });
              req.on('end', async () => {
                try {
                  req.body = body ? JSON.parse(body) : {};
                } catch {
                  req.body = {};
                }
                res.status = (code) => {
                  res.statusCode = code;
                  return res;
                };
                res.json = (data) => {
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify(data));
                  return res;
                };
                await handler(req, res);
              });
            } catch (err) {
              console.error('[Vite Local Dev] Register Lead handler error:', err);
              next();
            }
            return;
          }
          next();
        });
      }
    },
    {
      // Vercel n'exécute pas PHP. Si public/api/send_email.php est copié dans
      // dist/, Vercel le sert comme fichier statique :
      //   - un POST renvoie 405 Method Not Allowed => aucun email envoyé
      //   - un GET renvoie le code source => mots de passe SMTP exposés
      // On supprime donc tout .php du build. Le seul fichier PHP réellement
      // exécuté est public_html/api/send_email.php, hébergé sur o2switch.
      name: 'strip-php-from-dist',
      apply: 'build',
      closeBundle() {
        const apiDir = path.resolve(process.cwd(), 'dist/api')
        if (!fs.existsSync(apiDir)) return
        for (const file of fs.readdirSync(apiDir)) {
          if (file.endsWith('.php')) {
            fs.rmSync(path.join(apiDir, file), { force: true })
          }
        }
      }
    }
  ],
  define: {
    'process.env.META_PIXEL_ID': JSON.stringify(process.env.META_PIXEL_ID || '2218440338719998'),
    'import.meta.env.VITE_META_PIXEL_ID': JSON.stringify(process.env.META_PIXEL_ID || process.env.VITE_META_PIXEL_ID || '2218440338719998')
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://api.algeriajobsummit.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        bypass: (req) => {
          if (req.url && (
            req.url.startsWith('/api/meta-capi') ||
            req.url.startsWith('/api/register-lead') ||
            req.url.startsWith('/api/meta-leadgen-webhook')
          )) {
            return req.url;
          }
        },
        configure: (proxy) => {
          proxy.on('proxyReq', (proxyReq) => {
            // Strip browser fingerprint so Tiger Protect doesn't challenge
            proxyReq.setHeader('User-Agent', 'AJS-Server/1.0');
            proxyReq.removeHeader('referer');
            proxyReq.removeHeader('origin');
            proxyReq.removeHeader('sec-fetch-site');
            proxyReq.removeHeader('sec-fetch-mode');
            proxyReq.removeHeader('sec-fetch-dest');
            proxyReq.removeHeader('sec-ch-ua');
            proxyReq.removeHeader('sec-ch-ua-mobile');
            proxyReq.removeHeader('sec-ch-ua-platform');
          });
        },
      },
    },
  },
})
