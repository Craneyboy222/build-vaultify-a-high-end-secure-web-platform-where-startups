import { Request, Response } from 'express';
import { prisma } from '../prisma';
import { User } from '@prisma/client';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

export const getUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const user: User | null = await prisma.user.findUnique({
      where: { id: userId }
    });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    logger.error(`Error fetching user: ${error.message}`);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { email, name, role } = req.body;
    const newUser: User = await prisma.user.create({
      data: {
        email,
        name,
        role
      }
    });
    res.status(201).json(newUser);
  } catch (error) {
    logger.error(`Error creating user: ${error.message}`);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const userId = req.params.id;
    const { email, name, role } = req.body;
    const updatedUser: User | null = await prisma.user.update({
      where: { id: userId },
      data: {
        email,
        name,
        role
      }
    });
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(updatedUser);
  } catch (error) {
    logger.error(`Error updating user: ${error.message}`);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    await prisma.user.delete({
      where: { id: userId }
    });
    res.status(204).send();
  } catch (error) {
    logger.error(`Error deleting user: ${error.message}`);
    res.status(500).json({ message: 'Internal server error' });
  }
};