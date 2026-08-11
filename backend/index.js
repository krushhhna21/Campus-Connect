import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import { PrismaClient } from '@prisma/client';

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Basic health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'CampusConnect API is running' });
});

// Mock Authentication Route
app.post('/api/v1/auth/login', async (req, res) => {
  const { email, password } = req.body;
  // In a real app, this would verify passwords and return a JWT.
  // This is a placeholder since the frontend uses mock data.
  res.json({ token: 'mock-jwt-token', user: { email, role: 'student' } });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;
