/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import express from 'express';
import * as path from 'path';
import cors from 'cors';
import proxy from 'express-http-proxy';
import morgan from 'morgan';
// import rateLimit from 'express-rate-limit';
import { rateLimit, ipKeyGenerator } from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import axios from 'axios';
import cookieParser from 'cookie-parser';
import { error } from 'console';

const app = express();

// Routes
// 1. Auth Service
app.use('/api/auth', proxy('http://localhost:6001', {
    proxyReqPathResolver: (req) => {
        return `/api${req.url}`; // Forwards /api/auth/login -> /api/login on service
    }
}));

// 2. Product Service (Assuming running on port 6002)
app.use('/api/products', proxy('http://localhost:6002', {
    proxyReqPathResolver: (req) => {
        return `/api${req.url}`;
    }
}));

// Fallback or specific proxy for legacy routes if needed
// app.use('/', proxy('http://localhost:6001'));

app.use(
  cors({
    // Allow both 3000 (User UI) and 3001 (Seller UI)
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    allowedHeaders: ['Authorization', 'Content-Type'],
    credentials: true,
  })
);

app.use(morgan('dev'));
app.use(express.json({limit: '100mb'}));
app.use(express.urlencoded({limit: '100mb', extended: true}));
app.use(cookieParser());
app.set('trust proxy', 1);

// Apply rate limiting to all requests
const limiter = rateLimit({
  windowMs: 15 * 60* 1000,
  max: (req: any) => (req.user ? 1000 : 100),
  message: {error: "Too many requests, please try again later!"},
  standardHeaders: true,
  legacyHeaders: true,
  keyGenerator: (req: any) => ipKeyGenerator(req),
});

app.use(limiter);

app.get('/gateway-health', (req, res) => {
  res.send({ message: 'Welcome to api-gateway!' });
});

app.use('/', proxy('http://localhost:6001'));

const port = process.env.PORT || 8080;
const server = app.listen(port, () => {
  console.log(`Listening at http://localhost:${port}/api`);
});
server.on('error', console.error);