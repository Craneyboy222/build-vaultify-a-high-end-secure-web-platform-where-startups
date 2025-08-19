import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Utility to initialize database connection
export const initDatabase = async () => {
  try {
    await prisma.$connect();
    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection error:', error);
    throw new Error('Failed to connect to the database');
  }
};

// Utility to gracefully disconnect database
export const disconnectDatabase = async () => {
  try {
    await prisma.$disconnect();
    console.log('Database disconnected successfully');
  } catch (error) {
    console.error('Database disconnection error:', error);
    throw new Error('Failed to disconnect the database');
  }
};

// Utility for transaction processing
export const executeTransaction = async (transactionCallback) => {
  return prisma.$transaction(async (prisma) => {
    try {
      return await transactionCallback(prisma);
    } catch (error) {
      console.error('Transaction error:', error);
      throw new Error('Transaction failed');
    }
  });
};