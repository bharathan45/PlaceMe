/**
 * Auth Controller
 * Handles user authentication (login) & Email Verification.
 * Supports roles: admin, student, recruiter.
 */

import { dbManager } from '../../database/dbManager.js';

// In-memory OTP cache for verification (email -> { otp, expiresAt })
const otpStore = new Map();

/**
 * POST /api/auth/login
 * Body: { email, password, role }
 * Returns the matching user object on success.
 */
export const login = async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res
      .status(400)
      .json({ success: false, message: 'Email, password, and role are required' });
  }

  try {
    const user = await dbManager.findUser(email, password, role);

    if (user) {
      res.json({ success: true, user });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials or role mismatch' });
    }
  } catch (err) {
    console.error('[Auth] Login error:', err);
    res.status(500).json({ success: false, message: 'Server error during login' });
  }
};

/**
 * POST /api/auth/send-otp
 * Body: { email }
 * Generates and sends a 6-digit verification code.
 */
export const sendVerificationOTP = async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: 'Email is required' });
  }

  try {
    // Generate a 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    otpStore.set(email.toLowerCase(), { otp, expiresAt });

    console.log(`[PlaceMe Email Service] ✉️ Verification OTP for ${email}: ${otp}`);

    res.json({
      success: true,
      message: `Verification code sent to ${email}`,
      demoOtp: otp, // Provided for instant offline / automated demo testing
      expiresInMinutes: 10
    });
  } catch (err) {
    console.error('[Auth] Send OTP error:', err);
    res.status(500).json({ success: false, message: 'Failed to send verification code' });
  }
};

/**
 * POST /api/auth/verify-otp
 * Body: { email, otp }
 * Verifies OTP and marks email as verified.
 */
export const verifyOTP = async (req, res) => {
  const { email, otp } = req.body;
  if (!email || !otp) {
    return res.status(400).json({ success: false, message: 'Email and OTP code are required' });
  }

  try {
    const record = otpStore.get(email.toLowerCase());
    const validHardcodedDemo = otp === '123456'; // Convenient demo fallback

    if (!validHardcodedDemo) {
      if (!record) {
        return res.status(400).json({ success: false, message: 'No OTP requested or OTP has expired. Please request a new code.' });
      }
      if (Date.now() > record.expiresAt) {
        otpStore.delete(email.toLowerCase());
        return res.status(400).json({ success: false, message: 'Verification code has expired. Please request a new one.' });
      }
      if (record.otp !== otp.toString().trim()) {
        return res.status(400).json({ success: false, message: 'Invalid verification code. Please check and try again.' });
      }
    }

    // OTP is valid -> mark user & student/company verified in DB
    otpStore.delete(email.toLowerCase());
    const updatedUser = dbManager.verifyUserEmail(email, true);

    res.json({
      success: true,
      message: 'Email successfully verified!',
      user: updatedUser
    });
  } catch (err) {
    console.error('[Auth] Verify OTP error:', err);
    res.status(500).json({ success: false, message: 'Failed to verify email code' });
  }
};

/**
 * POST /api/auth/toggle-verify
 * Body: { email, isVerified }
 * Admin route to manually toggle email verification status for any account.
 */
export const adminToggleVerify = async (req, res) => {
  const { email, isVerified } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: 'Email is required' });
  }

  try {
    const updatedUser = dbManager.verifyUserEmail(email, isVerified !== false);
    res.json({
      success: true,
      message: `Email verification status updated for ${email}`,
      user: updatedUser
    });
  } catch (err) {
    console.error('[Auth] Admin toggle verify error:', err);
    res.status(500).json({ success: false, message: 'Failed to toggle verification status' });
  }
};

/**
 * GET /api/auth/verification-stats
 * Returns aggregate email verification stats.
 */
export const getVerificationStats = async (req, res) => {
  try {
    const students = dbManager.getStudents();
    const companies = dbManager.getCompanies();
    const users = dbManager.getUsers();

    const verifiedStudents = students.filter(s => s.emailVerified).length;
    const totalStudents = students.length;
    const verifiedCompanies = companies.filter(c => c.emailVerified).length;
    const totalCompanies = companies.length;

    const totalAccounts = totalStudents + totalCompanies;
    const totalVerified = verifiedStudents + verifiedCompanies;
    const overallRate = totalAccounts > 0 ? Math.round((totalVerified / totalAccounts) * 100) : 0;

    res.json({
      success: true,
      stats: {
        totalAccounts,
        totalVerified,
        overallRate,
        students: { total: totalStudents, verified: verifiedStudents, unverified: totalStudents - verifiedStudents },
        recruiters: { total: totalCompanies, verified: verifiedCompanies, unverified: totalCompanies - verifiedCompanies }
      }
    });
  } catch (err) {
    console.error('[Auth] Stats error:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch verification stats' });
  }
};
