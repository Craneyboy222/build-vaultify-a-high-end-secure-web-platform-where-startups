import express from 'express';
import apiRoutes from './api';
import authRoutes from './auth';

const router = express.Router();

// Main route setup
router.use('/api', apiRoutes);
router.use('/auth', authRoutes);

export default router;