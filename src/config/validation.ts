import { body, param } from 'express-validator';

export const validateSignUp = [
  body('email').isEmail().withMessage('Email is invalid'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters long'),
];

export const validateDocumentId = [
  param('id').isUUID().withMessage('Document ID must be a valid UUID'),
];