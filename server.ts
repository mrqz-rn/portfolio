// Production server for Render (and any Node host).
// Serves the Vite build from dist/ and runs the same handlers that Vercel
// runs from api/, with the headers and rewrites from vercel.json.
import "dotenv/config";
import express, { type NextFunction, type Request, type Response } from "express";
import path from "path";
import { fileURLToPath } from "url";
import chatHandler from "./api/chat";
import ogHandler from "./api/og";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(__dirname, "dist");
const indexHtml = path.join(distDir, "index.html");
const port = Number(process.env.PORT) || 10000;

const CRAWLER_UA =
  /facebookexternalhit|twitterbot|linkedinbot|slackbot|discordbot|telegrambot|whatsapp/i;
// Paths that should never be rewritten to the OG page (same list as vercel.json).
const NON_PAGE_PATH =
  /^\/(api\/|assets\/|icons\/|tech\/|certs\/|works\/|project\/|resume\/|favicon|robots\.txt|sitemap\.xml)/;
const IMMUTABLE_PATH = /^\/(icons|tech|certs|works|project|resume|assets)\//;

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", true);

// Security headers (from vercel.json).
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});

// Wrap the Vercel-style handlers so a thrown error becomes a 500, not a crash.
const wrap =
  (handler: (req: any, res: any) => unknown) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await handler(req, res);
    } catch (err) {
      next(err);
    }
  };

app.all("/api/chat", express.json({ limit: "1mb" }), wrap(chatHandler));
app.get("/api/og", wrap(ogHandler));

// Social crawlers get a server-rendered page with Open Graph tags.
app.get(/.*/, (req: Request, res: Response, next: NextFunction) => {
  const ua = req.get("user-agent") || "";
  if (!CRAWLER_UA.test(ua) || NON_PAGE_PATH.test(req.path)) return next();
  req.query = { ...req.query, slug: req.path.replace(/^\/+/, "") };
  return wrap(ogHandler)(req, res, next);
});

app.use(
  express.static(distDir, {
    index: false,
    setHeaders(res, filePath) {
      const rel = "/" + path.relative(distDir, filePath).split(path.sep).join("/");
      if (IMMUTABLE_PATH.test(rel)) {
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
      }
    },
  }),
);

// Unknown API routes are 404s; everything else is the single-page app.
app.all(/^\/api\//, (_req: Request, res: Response) => {
  res.status(404).json({ error: "Not found" });
});
app.get(/.*/, (_req: Request, res: Response) => {
  res.setHeader("Cache-Control", "no-cache");
  res.sendFile(indexHtml);
});

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  if (!res.headersSent) res.status(500).json({ error: "Internal server error" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Portfolio listening on port ${port}`);
});
