/**
 * Company Controller
 * Handles read and create operations for company/recruiter records.
 * All operations are async and backed by Firebase Realtime Database.
 */

import { dbManager } from '../../database/dbManager.js';

/**
 * GET /api/companies
 * Returns the full list of registered companies.
 */
export const getCompanies = async (req, res) => {
  try {
    const companies = await dbManager.getCompanies();
    res.json(companies);
  } catch (err) {
    console.error('[Companies] getCompanies error:', err);
    res.status(500).json({ error: 'Failed to fetch companies' });
  }
};

/**
 * POST /api/companies
 * Body: company fields (name, industry, website, pkg, contact, visitDate, status)
 * Creates a new company record.
 */
export const createCompany = async (req, res) => {
  try {
    const newCompany = await dbManager.addCompany(req.body);
    res.status(201).json(newCompany);
  } catch (err) {
    console.error('[Companies] createCompany error:', err);
    res.status(500).json({ error: 'Failed to create company' });
  }
};
