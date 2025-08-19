/* Configuration */

import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();

export const prisma = new PrismaClient();

export const config = {
  databaseUrl: process.env.DATABASE_URL || 'postgresql://localhost:5432/mydb',
  port: process.env.PORT || 3000,
  environment: process.env.NODE_ENV || 'development',
  s3BucketName: process.env.S3_BUCKET_NAME || 'my-app-bucket',
  s3AccessKeyId: process.env.S3_ACCESS_KEY_ID || '',
  s3SecretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
};

export function getEnvVariable(key: string, defaultValue: string = ''): string {
  return process.env[key] || defaultValue;
}
