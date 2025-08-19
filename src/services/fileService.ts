import AWS from 'aws-sdk';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

export const fileService = {
  async uploadFile(bucket: string, key: string, body: Buffer) {
    try {
      const params = {
        Bucket: bucket,
        Key: key,
        Body: body
      };
      const data = await s3.upload(params).promise();
      return data;
    } catch (error) {
      console.error('Error uploading file:', error);
      throw new Error('Failed to upload file');
    }
  },

  async deleteFile(bucket: string, key: string) {
    try {
      const params = {
        Bucket: bucket,
        Key: key
      };
      await s3.deleteObject(params).promise();
    } catch (error) {
      console.error('Error deleting file:', error);
      throw new Error('Failed to delete file');
    }
  }
};
