import express from 'express';
import { body, validationResult } from 'express-validator';
import { registerCaptain, loginCaptain } from '../controllers/captain.controller.js';

const router = express.Router();


router.post(
    '/register',
    [
        body('name').notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email is required'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
        body('vehicle.color').isLength({ min: 3 }).withMessage('Vehicle color is required'),
        body('vehicle.plate').isLength({ min: 3 }).withMessage('Plate is required'),
        body('vehicle.capacity').isInt({ min: 1 }).withMessage('Vehicle capacity must be a positive integer'),
        body('vehicle.type').isIn(['car','bike','auto']).withMessage('Vehicle type is required')
    ],
    registerCaptain
);

router.post(
    '/login', [
        body('email').isEmail().withMessage('Valid email is required'),
        body('password').notEmpty().withMessage('Password is required')
    ],
    loginCaptain
);

export default router;