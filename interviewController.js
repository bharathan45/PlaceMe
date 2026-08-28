/**
 * Interview Controller
 * Handles CRUD operations for interview schedules.
 * All operations are async and backed by Firebase Realtime Database.
 */

import { dbManager } from '../../database/dbManager.js';

/**
 * GET /api/interviews
 * Returns all scheduled interviews.
 */
export const getInterviews = async (req, res) => {
  try {
    const interviews = await dbManager.getInterviews();
    res.json(interviews);
  } catch (err) {
    console.error('[Interviews] getInterviews error:', err);
    res.status(500).json({ error: 'Failed to fetch interviews' });
  }
};

/**
 * POST /api/interviews
 * Body: interview fields (studentId, companyId, jobId, title, date, time, meetUrl, interviewer, notes)
 * Creates a new interview. Default status: 'Scheduled'.
 */
export const createInterview = async (req, res) => {
  try {
    const newInterview = await dbManager.addInterview(req.body);
    res.status(201).json(newInterview);
  } catch (err) {
    console.error('[Interviews] createInterview error:', err);
    res.status(500).json({ error: 'Failed to create interview' });
  }
};

/**
 * PUT /api/interviews/:id
 * Body: fields to update (e.g. status: 'Completed')
 * Updates an existing interview by id.
 */
export const updateInterview = async (req, res) => {
  try {
    const updated = await dbManager.updateInterview(req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Interview not found' });
    }
  } catch (err) {
    console.error('[Interviews] updateInterview error:', err);
    res.status(500).json({ error: 'Failed to update interview' });
  }
};

/**
 * DELETE /api/interviews/:id
 * Deletes an interview by id.
 */
export const deleteInterview = async (req, res) => {
  try {
    const success = await dbManager.deleteInterview(req.params.id);
    if (success) {
      res.json({ success: true, id: req.params.id });
    } else {
      res.status(404).json({ error: 'Interview not found' });
    }
  } catch (err) {
    console.error('[Interviews] deleteInterview error:', err);
    res.status(500).json({ error: 'Failed to delete interview' });
  }
};
