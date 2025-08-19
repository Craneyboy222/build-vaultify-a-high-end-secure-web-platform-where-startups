import AWS from 'aws-sdk';

const s3 = new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});

export const uploadFile = (file, bucketName) => {
  const params = {
    Bucket: bucketName,
    Key: file.filename,
    Body: file.content
  };

  return s3.upload(params).promise();
};

export const getFileUrl = (bucketName, key) => {
  return s3.getSignedUrl('getObject', {
    Bucket: bucketName,
    Key: key,
    Expires: 60 * 60
  });
};