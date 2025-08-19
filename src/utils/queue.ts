import { Queue, Worker, QueueScheduler } from 'bullmq';

const connection = { host: 'localhost', port: 6379 };

export const createQueue = (name: string) => {
  try {
    const queue = new Queue(name, { connection });
    new QueueScheduler(name, { connection });
    return queue;
  } catch (error) {
    console.error('Queue creation error:', error);
    throw error;
  }
};

export const addToQueue = async (queue: Queue, data: any) => {
  try {
    await queue.add('default', data);
  } catch (error) {
    console.error('Queue add error:', error);
  }
};

export const processQueue = (queue: Queue, processFunction: any) => {
  try {
    new Worker(queue.name, processFunction, { connection });
  } catch (error) {
    console.error('Queue processing error:', error);
  }
};