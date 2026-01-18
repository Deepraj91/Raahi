import CaptainModel from '../models/captain.model.js';
import { validationResult } from 'express-validator';

export const registerCaptain = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, password, vehicle } = req.body;

    const isCaptainAlreadyExist = await CaptainModel.findOne({ email });
    if (isCaptainAlreadyExist) {
        return res.status(409).json({ message: 'Captain already exists' });
    }

    const hashedPassword = await CaptainModel.hashPassword(password);

    const newCaptain = await CaptainModel.create({
        name,
        email,
        password: hashedPassword,
        vehicle
    });

    const token = newCaptain.generateAuthToken();

    res.status(201).json({ token, captain: newCaptain });
};

export const loginCaptain = async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const captain = await CaptainModel.findOne({ email }).select('+password');
    if (!captain) {
        return res.status(401).json({ message: 'Captain not found' });
    }

    const isMatch = await captain.comparePassword(password);
    if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = captain.generateAuthToken();

    res.cookie('token', token);
    res.status(200).json({ token, captain });
};