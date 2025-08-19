import NodeCache from 'node-cache';

const cache = new NodeCache({ stdTTL: 600 });

export const setCache = (key: string, value: any) => {
  try {
    cache.set(key, value);
  } catch (error) {
    console.error('Cache set error:', error);
  }
};

export const getCache = (key: string) => {
  try {
    return cache.get(key);
  } catch (error) {
    console.error('Cache get error:', error);
    return null;
  }
};

export const clearCache = (key: string) => {
  try {
    cache.del(key);
  } catch (error) {
    console.error('Cache clear error:', error);
  }
};

export const flushCache = () => {
  try {
    cache.flushAll();
  } catch (error) {
    console.error('Cache flush error:', error);
  }
};