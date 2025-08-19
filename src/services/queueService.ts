import Queue from 'bull';

const documentQueue = new Queue('document-processing');

documentQueue.process(async (job) => {
  try {
    // Process job
    console.log(`Processing job ${job.id}`);
    // Add actual job processing logic here
  } catch (error) {
    console.error('Error processing job:', error);
    throw new Error('Failed to process job');
  }
});

export const queueService = {
  async addJob(data: any) {
    try {
      const job = await documentQueue.add(data);
      return job;
    } catch (error) {
      console.error('Error adding job to queue:', error);
      throw new Error('Failed to add job to queue');
    }
  }
};
