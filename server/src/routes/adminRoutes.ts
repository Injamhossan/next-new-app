import express from 'express';
import { getUsers, getAnalytics } from '../controllers/adminController';
import { protect, admin } from '../middlewares/authMiddleware';

const router = express.Router();

router.use(protect); // All routes protected
router.use(admin);   // All routes admin only

router.get('/users', getUsers);
router.get('/analytics', getAnalytics);

export default router;
