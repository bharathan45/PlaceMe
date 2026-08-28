/**
 * PlaceMe — Backend Server Entry Point
 */

import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import cors from 'cors';
import routes from './routes/index.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname  = path.dirname(__filename);

// Load .env if present
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const FRONTEND_DIR = path.join(__dirname, '..', 'frontend');

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Backend API Routes ────────────────────────────────────────────────────────
app.use('/api', routes);

// ── Serve Frontend Static Web Application ────────────────────────────────────
app.use(express.static(FRONTEND_DIR));

// ── SPA Fallback ──────────────────────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, 'index.html'));
});

// ── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n=============================================================`);
  console.log(`🚀 PlaceMe Application running on http://localhost:${PORT}`);
  console.log(`🌐 Web App:  http://localhost:${PORT}`);
  console.log(`📡 REST API: http://localhost:${PORT}/api/health`);
  console.log(`💾 Database: Local JSON Database (database/data.json)`);
  console.log(`=============================================================\n`);
});
