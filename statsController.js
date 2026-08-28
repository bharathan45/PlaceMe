/**
 * Stats Controller
 * Returns live placement statistics computed from Firebase Realtime Database.
 */

import { dbManager } from '../../database/dbManager.js';

/**
 * GET /api/stats
 * Returns aggregated statistics:
 *   - totalStudents, placedStudents, unplacedStudents
 *   - placementRate (as percentage string)
 *   - totalCompanies, activeJobs
 */
export const getStats = async (req, res) => {
  try {
    const stats = await dbManager.getStats();
    res.json(stats);
  } catch (err) {
    console.error('[Stats] getStats error:', err);
    res.status(500).json({ error: 'Failed to compute stats' });
  }
};
