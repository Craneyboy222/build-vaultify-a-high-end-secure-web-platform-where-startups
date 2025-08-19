import helmet from 'helmet';
import cors from 'cors';

export const applySecurityMiddlewares = (app) => {
  app.use(helmet());
  app.use(cors({ origin: process.env.ALLOWED_ORIGINS.split(',') }));
  app.use((req, res, next) => {
    res.set('Content-Security-Policy', "default-src 'self'");
    next();
  });
};