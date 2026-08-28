/**
 * Student Controller
 * Handles CRUD operations for student records.
 * All operations are async and backed by Firebase Realtime Database.
 */

import { dbManager } from '../../database/dbManager.js';

/**
 * GET /api/students
 * Returns the full list of students.
 */
export const getStudents = async (req, res) => {
  try {
    const students = await dbManager.getStudents();
    res.json(students);
  } catch (err) {
    console.error('[Students] getStudents error:', err);
    res.status(500).json({ error: 'Failed to fetch students' });
  }
};

/**
 * POST /api/students
 * Body: student fields (name, email, dept, cgpa, etc.)
 * Creates a new student record.
 */
export const createStudent = async (req, res) => {
  try {
    const newStudent = await dbManager.addStudent(req.body);
    res.status(201).json(newStudent);
  } catch (err) {
    console.error('[Students] createStudent error:', err);
    res.status(500).json({ error: 'Failed to create student' });
  }
};

/**
 * PUT /api/students/:id
 * Body: fields to update
 * Updates an existing student by id.
 */
export const updateStudent = async (req, res) => {
  try {
    const updated = await dbManager.updateStudent(req.params.id, req.body);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Student not found' });
    }
  } catch (err) {
    console.error('[Students] updateStudent error:', err);
    res.status(500).json({ error: 'Failed to update student' });
  }
};

/**
 * DELETE /api/students/:id
 * Deletes a student by id.
 */
export const deleteStudent = async (req, res) => {
  try {
    const success = await dbManager.deleteStudent(req.params.id);
    if (success) {
      res.json({ success: true, id: req.params.id });
    } else {
      res.status(404).json({ error: 'Student not found' });
    }
  } catch (err) {
    console.error('[Students] deleteStudent error:', err);
    res.status(500).json({ error: 'Failed to delete student' });
  }
};
