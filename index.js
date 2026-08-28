import express from 'express';
import authRoutes from './authRoutes.js';
import studentRoutes from './studentRoutes.js';
import companyRoutes from './companyRoutes.js';
import jobRoutes from './jobRoutes.js';
import statsRoutes from './statsRoutes.js';
import dataRoutes from './dataRoutes.js';
import interviewRoutes from './interviewRoutes.js';

const router = express.Router();

// Health Check Endpoint
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'PlaceMe Backend API',
    timestamp: new Date().toISOString()
  });
});

// API Routes
router.use('/auth', authRoutes);
router.use('/students', studentRoutes);
router.use('/companies', companyRoutes);
router.use('/jobs', jobRoutes);
router.use('/interviews', interviewRoutes);
router.use('/stats', statsRoutes);
router.use('/data', dataRoutes);

export default router;
