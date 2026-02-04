import express from 'express';
import {  UserRegister, UserLogin } from '../controllers/authController.js';



const router = express.Router();

router.post('/register', UserRegister);
router.post('/login', UserLogin);

// Protected route example (can be extended later)
// router.get('/me', protect, (req, res) => {
//   res.status(200).json({
//     success: true,
//     user: req.user,
//   });
// });

export default router;