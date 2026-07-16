import express from 'express';
import { signup, signin, refresh } from '../controllers/auth.controller.js';
import { authenticate } from '../middleware/auth.middleware.js';
const router = express.Router();

router.post('/signup', signup);
router.post('/signin', signin);
router.post('/refresh', refresh);
export default router;