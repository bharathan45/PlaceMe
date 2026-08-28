import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { INITIAL_DATA } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, 'data.json');

/**
 * Load database state from data.json or fallback to INITIAL_DATA
 */
export function loadDB() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      if (raw && raw.trim()) {
        return JSON.parse(raw);
      }
    }
  } catch (err) {
    console.error('[Database] Error reading data.json, falling back to seed data:', err);
  }
  saveDB(INITIAL_DATA);
  return JSON.parse(JSON.stringify(INITIAL_DATA));
}

/**
 * Persist database state to data.json
 */
export function saveDB(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('[Database] Error writing to data.json:', err);
  }
}

/**
 * Clean Local Database Manager with full CRUD support
 */
export const dbManager = {
  // Get entire database state
  getAllData: () => loadDB(),

  // Auth
  findUser: (email, password, role) => {
    const db = loadDB();
    if (!db.users) return null;
    return db.users.find(
      (u) =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password &&
        u.role === role
    );
  },

  getUserByEmail: (email) => {
    const db = loadDB();
    if (!db.users) return null;
    return db.users.find((u) => u.email.toLowerCase() === email.toLowerCase()) || null;
  },

  verifyUserEmail: (email, isVerified = true) => {
    const db = loadDB();
    let updatedUser = null;
    if (db.users) {
      const userIndex = db.users.findIndex((u) => u.email.toLowerCase() === email.toLowerCase());
      if (userIndex !== -1) {
        db.users[userIndex].emailVerified = isVerified;
        db.users[userIndex].verifiedAt = isVerified ? new Date().toISOString() : null;
        updatedUser = db.users[userIndex];
      }
    }
    if (db.students) {
      const sIndex = db.students.findIndex((s) => s.email.toLowerCase() === email.toLowerCase());
      if (sIndex !== -1) {
        db.students[sIndex].emailVerified = isVerified;
        db.students[sIndex].verifiedAt = isVerified ? new Date().toISOString() : null;
      }
    }
    if (db.companies) {
      const cIndex = db.companies.findIndex((c) => (c.contact || '').toLowerCase() === email.toLowerCase());
      if (cIndex !== -1) {
        db.companies[cIndex].emailVerified = isVerified;
        db.companies[cIndex].domainVerified = isVerified;
      }
    }
    saveDB(db);
    return updatedUser;
  },

  getUsers: () => loadDB().users || [],

  // Students
  getStudents: () => loadDB().students || [],

  addStudent: (studentData) => {
    const db = loadDB();
    if (!db.students) db.students = [];
    const newStudent = { id: Date.now(), ...studentData };
    db.students.unshift(newStudent);
    saveDB(db);
    return newStudent;
  },

  updateStudent: (id, studentData) => {
    const db = loadDB();
    if (!db.students) db.students = [];
    const numId = parseInt(id, 10);
    const index = db.students.findIndex((s) => s.id === numId);
    if (index !== -1) {
      db.students[index] = { ...db.students[index], ...studentData };
      saveDB(db);
      return db.students[index];
    }
    return null;
  },

  deleteStudent: (id) => {
    const db = loadDB();
    if (!db.students) return false;
    const numId = parseInt(id, 10);
    const initialLen = db.students.length;
    db.students = db.students.filter((s) => s.id !== numId);
    if (db.students.length < initialLen) {
      saveDB(db);
      return true;
    }
    return false;
  },

  // Companies
  getCompanies: () => loadDB().companies || [],

  addCompany: (companyData) => {
    const db = loadDB();
    if (!db.companies) db.companies = [];
    const newCompany = { id: Date.now(), ...companyData };
    db.companies.unshift(newCompany);
    saveDB(db);
    return newCompany;
  },

  // Jobs
  getJobs: () => loadDB().jobs || [],

  addJob: (jobData) => {
    const db = loadDB();
    if (!db.jobs) db.jobs = [];
    const newJob = { id: Date.now(), ...jobData };
    db.jobs.unshift(newJob);
    saveDB(db);
    return newJob;
  },

  // Interviews
  getInterviews: () => loadDB().interviews || [],

  addInterview: (interviewData) => {
    const db = loadDB();
    if (!db.interviews) db.interviews = [];
    const newInterview = { id: Date.now(), status: 'Scheduled', ...interviewData };
    db.interviews.unshift(newInterview);
    saveDB(db);
    return newInterview;
  },

  updateInterview: (id, interviewData) => {
    const db = loadDB();
    if (!db.interviews) db.interviews = [];
    const numId = parseInt(id, 10);
    const index = db.interviews.findIndex((i) => i.id === numId);
    if (index !== -1) {
      db.interviews[index] = { ...db.interviews[index], ...interviewData };
      saveDB(db);
      return db.interviews[index];
    }
    return null;
  },

  deleteInterview: (id) => {
    const db = loadDB();
    if (!db.interviews) return false;
    const numId = parseInt(id, 10);
    const initialLen = db.interviews.length;
    db.interviews = db.interviews.filter((i) => i.id !== numId);
    if (db.interviews.length < initialLen) {
      saveDB(db);
      return true;
    }
    return false;
  },

  // Stats
  getStats: () => {
    const db = loadDB();
    const students = db.students || [];
    const companies = db.companies || [];
    const jobs = db.jobs || [];

    const total = students.length;
    const placed = students.filter((s) => s.status === 'Placed').length;
    const unplaced = total - placed;
    const placementRate = total > 0 ? ((placed / total) * 100).toFixed(1) : 0;

    return {
      totalStudents: total,
      placedStudents: placed,
      unplacedStudents: unplaced,
      placementRate: `${placementRate}%`,
      totalCompanies: companies.length,
      activeJobs: jobs.length,
    };
  },
};
