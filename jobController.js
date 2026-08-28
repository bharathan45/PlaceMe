/**
 * Job Controller
 * Handles read and create operations for job listings.
 * All operations are async and backed by Firebase Realtime Database.
 */

import { dbManager } from '../../database/dbManager.js';

/**
 * GET /api/jobs
 * Returns all active job listings.
 */
export const getJobs = async (req, res) => {
  try {
    const jobs = await dbManager.getJobs();
    res.json(jobs);
  } catch (err) {
    console.error('[Jobs] getJobs error:', err);
    res.status(500).json({ error: 'Failed to fetch jobs' });
  }
};

/**
 * POST /api/jobs
 * Body: job fields (title, companyId, dept, minCgpa, type, deadline, status, desc)
 * Creates a new job listing.
 */
export const createJob = async (req, res) => {
  try {
    const newJob = await dbManager.addJob(req.body);
    res.status(201).json(newJob);
  } catch (err) {
    console.error('[Jobs] createJob error:', err);
    res.status(500).json({ error: 'Failed to create job' });
  }
};
