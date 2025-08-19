import { S3 } from 'aws-sdk';

const s3 = new S3();

export const uploadFile = async (bucket: string, key: string, body: Buffer) => {
  try {
    const params = { Bucket: bucket, Key: key, Body: body };
    await s3.upload(params).promise();
  } catch (error) {
    console.error('S3 upload error:', error);
    throw error;
  }
};

export const deleteFile = async (bucket: string, key: string) => {
  try {
    const params = { Bucket: bucket, Key: key };
    await s3.deleteObject(params).promise();
  } catch (error) {
    console.error('S3 delete error:', error);
  }
};