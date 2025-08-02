import express from 'express';
import { createBooking, getBookings } from '../controllers/bookingController.js';
import verifyToken from '../middleware/auth.js';

const router = express.Router();

router.post('/', createBooking);
router.get('/', verifyToken, getBookings);

export default router;
