import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { config } from '../config/env';

export const helmetMiddleware = helmet({
    contentSecurityPolicy: config.isProd ? undefined : false,
    crossOriginEmbedderPolicy: false,
});

const allowedOrigins = (config.frontendUrl || 'http://localhost:4200')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

if (config.isDev && !allowedOrigins.includes('http://localhost:4200')) {
    allowedOrigins.push('http://localhost:4200');
}

export const corsMiddleware = cors({
    origin: (origin, callback) => {
        // Allow non-browser requests that do not send an Origin header
        if (!origin) return callback(null, true);

        const normalizedOrigin = origin.trim().replace(/\/+$/, '');
        if (allowedOrigins.includes(normalizedOrigin)) {
            return callback(null, true);
        }

        return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
});


export const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: config.isProd ? 100 : 1000,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        error: {
            code: 'RATE_LIMIT_EXCEEDED',
            message: 'Too many requests, please try again later',
        },
    },
});
