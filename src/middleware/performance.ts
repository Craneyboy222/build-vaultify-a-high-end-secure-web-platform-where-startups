import { Request, Response, NextFunction } from 'express';
import { performance } from 'perf_hooks';

export const performanceLogger = (req: Request, res: Response, next: NextFunction) => {
  const start = performance.now();
  res.on('finish', () => {
    const duration = performance.now() - start;
    console.log(`Request to ${req.path} took ${duration}ms`);
  });
  next();
};

export const cacheMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const cachedResponse = await getCache(req.originalUrl);
  if (cachedResponse) {
    res.send(JSON.parse(cachedResponse));
  } else {
    res.sendResponse = res.send;
    res.send = (body) => {
      setCache(req.originalUrl, JSON.stringify(body), 60);
      res.sendResponse(body);
    };
    next();
  }
};