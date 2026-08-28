import express from 'express';
import {
  login,
  sendVerificationOTP,
  verifyOTP,
  adminToggleVerify,
  getVerificationStats
} from '../controllers/authController.js';

const router = express.Router();

router.post('/login', login);
router.post('/send-otp', sendVerificationOTP);
router.post('/verify-otp', verifyOTP);
router.post('/toggle-verify', adminToggleVerify);
router.get('/verification-stats', getVerificationStats);

export default router;
