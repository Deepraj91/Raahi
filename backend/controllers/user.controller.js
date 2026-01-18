import UserModel from '../models/user.model.js';
import BlacklistToken from '../models/blacklistToken.model.js';
import { validationResult } from 'express-validator';

export const registerUser = async (req, res, next) => {
  const errors = validationResult(req); 
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { username, email, password } = req.body;

  const existing = await UserModel.findOne({ email });
  if (existing) {
    return res.status(409).json({ msg: 'User already exists' });
  }

  const hashPassword = await UserModel.hashPassword(password);

  const user = await UserModel.create({
    username,
    email,
    password: hashPassword
  });

  // Generate token
  const token = user.generateAuthToken();

  res.status(201).json({ token, user: { username: user.username, email: user.email, _id: user._id } });
};

export const loginUser = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  const { email, password } = req.body; 

  const user = await UserModel.findOne({ email }).select('+password');

  if (!user) {
    return res.status(401).json({ msg: 'User not found' });
  }
  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    return res.status(401).json({ msg: 'Invalid credentials' });
  }

  const token = user.generateAuthToken();
  
  res.cookie('token', token);

  res.status(200).json({ token, user: { username: user.username, email: user.email, _id: user._id } });
};

export const getUserProfile = async (req, res, next) => {
    res.status(200).json(req.user);
};

export const logoutUser = async (req, res, next) => {
  res.clearCookie('token');
  const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

  await BlacklistToken.create({ token });

  res.status(200).json({ msg: 'Logged out successfully' });
};