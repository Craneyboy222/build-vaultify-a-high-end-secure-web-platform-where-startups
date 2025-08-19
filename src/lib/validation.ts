import * as Joi from 'joi';

export const documentSchema = Joi.object({
  title: Joi.string().required(),
  content: Joi.string().required(),
  ownerId: Joi.string().required()
});

export const userSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required()
});

// More validation schemas can be added here.