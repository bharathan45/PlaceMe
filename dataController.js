/**
 * Data Controller
 * Returns the full raw dump of all Firebase collections.
 * Useful for debugging and admin exports.
 */

import { dbManager } from '../../database/dbManager.js';

/**
 * GET /api/data
 * Returns all data from all collections as a single JSON object.
 */
export const getAllData = async (req, res) => {
  try {
    const data = await dbManager.getAllData();
    res.json(data);
  } catch (err) {
    console.error('[Data] getAllData error:', err);
    res.status(500).json({ error: 'Failed to fetch all data' });
  }
};
