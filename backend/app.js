import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import connectToDb from './db/db.js';
import userRoutes from './routes/user.routes.js'; 
import cookieParser from 'cookie-parser';
import captainRoutes from './routes/captain.routes.js';

const app = express();
connectToDb();

const corsOptions = { origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true };
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get('/', (_, res) => {
  res.send('Hello,');
});

// Register user routes
app.use('/api/users', userRoutes);
app.use('/api/captains', captainRoutes);

export default app;