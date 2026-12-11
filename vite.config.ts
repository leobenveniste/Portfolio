import fs from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

function findBrowserExecutable(): string | null {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ];
  return candidates.find((p) => fs.existsSync(p)) ?? null;
}

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function proposalPdfPlugin(): Plugin {
  return {
    name: 'proposal-pdf-exporter',
    configureServer(server) {
      server.middlewares.use('/api/export-proposal-pdf', async (req: IncomingMessage, res: ServerResponse) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end('Method Not Allowed');
          return;
        }

        const executablePath = findBrowserExecutable();
        if (!executablePath) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Chrome or Edge executable not found on this machine.' }));
          return;
        }

        let browser: import('puppeteer-core').Browser | null = null;
        try {
          const body = await readJsonBody(req);
          const url = typeof body.url === 'string' ? body.url : 'http://localhost:5173/#workshop/ai-adoption-devs/presupuesto';
          const storageKey = typeof body.storageKey === 'string' ? body.storageKey : '';
          const draftJson = typeof body.draftJson === 'string' ? body.draftJson : '';
          const lang = body.lang === 'en' ? 'en' : 'es';
          const filename =
            typeof body.filename === 'string' && body.filename.trim()
              ? body.filename.replace(/[^a-zA-Z0-9._-]/g, '_')
              : 'presupuesto-workshop.pdf';

          const puppeteer = await import('puppeteer-core');
          browser = await puppeteer.launch({
            executablePath,
            headless: true,
            args: ['--no-sandbox', '--disable-setuid-sandbox'],
          });

          const page = await browser.newPage();
          await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 2 });

          await page.evaluateOnNewDocument(
            (k: string, v: string, l: string) => {
              const win = globalThis as unknown as {
                localStorage?: { setItem: (key: string, val: string) => void };
              };
              win.localStorage?.setItem('lb_lang', l);
              if (k && v) {
                win.localStorage?.setItem(k, v);
              }
            },
            storageKey,
            draftJson,
            lang
          );

          await page.goto(url, { waitUntil: 'networkidle0', timeout: 30000 });
          await page.evaluate(() => {
            const doc = (
              globalThis as unknown as {
                document?: { fonts?: { ready?: Promise<unknown> } };
              }
            ).document;
            return doc?.fonts?.ready;
          });
          await page.emulateMediaType('print');

          const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
            preferCSSPageSize: true,
          });

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/pdf');
          res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
          res.end(Buffer.from(pdfBuffer));
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              error: err instanceof Error ? err.message : 'Failed to generate PDF',
            })
          );
        } finally {
          if (browser) {
            await browser.close().catch(() => {});
          }
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/Portfolio/' : '/',
  plugins: [react(), proposalPdfPlugin()],
});
