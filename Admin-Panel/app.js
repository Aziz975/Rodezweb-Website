
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import env from './config/env.js';
import { apiLimiter } from './middleware/rateLimiters.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

import authRoutes from './routes/authRoutes.js';
import blogRoutes from './routes/blogRoutes.js';
import adminBlogRoutes from './routes/adminBlogRoutes.js';
import heroRoutes from './routes/hero.js';
import homeContentRoutes from './routes/homeContentRoutes.js';
import careerRoutes from './routes/careerRoutes.js';
import adminCareerRoutes from './routes/adminCareerRoutes.js';
import { contactRoutes, adminMessageRoutes } from './routes/contactRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();

// Needed behind Nginx / Render / Railway etc.
if (env.isProd) app.set('trust proxy', 1);

// Security
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);


// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// CORS
// Production: only the origins listed in CLIENT_ORIGIN.
// Development: also any localhost / 127.0.0.1 port, because Vite moves to
// 5174, 5175, ... when 5173 is busy and that silently broke every request.
const LOCALHOST_ORIGIN = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

app.use(
  cors({
    origin(origin, cb) {
      if (
        !origin ||
        env.clientOrigins.includes(origin) ||
        (!env.isProd && LOCALHOST_ORIGIN.test(origin))
      ) {
        return cb(null, true);
      }

      const err = new Error(`Origin ${origin} is not allowed. Add it to CLIENT_ORIGIN in .env.`);
      err.status = 403;
      return cb(err);
    },
    credentials: true,
    // lets the dashboard read the file name of Excel / résumé downloads
    exposedHeaders: ['Content-Disposition'],
  })
);

app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

if (!env.isProd) app.use(morgan('dev'));

// Health check
app.get('/api/health', (req, res) =>
  res.json({ status: 'ok' })
);

// API rate limiter
app.use('/api', apiLimiter);

// Existing routes
app.use('/api/auth', authRoutes);
app.use('/api/blogs', blogRoutes);
app.use('/api/admin/blogs', adminBlogRoutes);

// NEW HERO ROUTE - MUST BE BEFORE notFound
app.use('/api/hero', heroRoutes);
app.use('/api/home-content', homeContentRoutes);
app.use('/api/careers', careerRoutes);
app.use('/api/admin/careers', adminCareerRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/admin/messages', adminMessageRoutes);

// 404 and error handlers MUST REMAIN LAST
app.use(notFound);
app.use(errorHandler);

export default app;
