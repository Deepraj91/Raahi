import UserModel from '../models/user.model.js';
import CaptainModel from '../models/captain.model.js';
import BlacklistToken from '../models/blacklistToken.model.js';
import jwt from 'jsonwebtoken';

export const authUser = async (req, res, next) => {
    const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ msg: 'No token provided, authorization denied' });
    }

    const isBlacklisted = await BlacklistToken.findOne({ token });
    if (isBlacklisted) {
        return res.status(401).json({ msg: 'Unauthorized' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await UserModel.findById(decoded._id).select('-password');
        if (!req.user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        next();
    } catch (err) {
        console.error(err);
        return res.status(401).json({ msg: 'Token is not valid' });
    }
};

export const authCaptain = async (req, res, next) => {
    const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ msg: 'No token provided, authorization denied' });
    }

    const isBlacklisted = await BlacklistToken.findOne({ token });
    if (isBlacklisted) {
        return res.status(401).json({ msg: 'Unauthorized' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.captain = await CaptainModel.findById(decoded._id).select('-password');
        if (!req.captain) {
            return res.status(404).json({ msg: 'Captain not found' });
        }
        next();
    } catch (err) {
        console.error(err);
        return res.status(401).json({ msg: 'Token is not valid' });
    }
};