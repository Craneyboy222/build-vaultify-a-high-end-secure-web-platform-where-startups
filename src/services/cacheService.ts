import Redis from 'ioredis';

const redis = new Redis();

export const cacheService = {
  async setCache(key: string, value: string, ttl: number) {
    try {
      await redis.set(key, value, 'EX', ttl);
    } catch (error) {
      console.error('Error setting cache:', error);
      throw new Error('Failed to set cache');
    }
  },

  async getCache(key: string) {
    try {
      const value = await redis.get(key);
      return value;
    } catch (error) {
      console.error('Error getting cache:', error);
      throw new Error('Failed to get cache');
    }
  }
};
