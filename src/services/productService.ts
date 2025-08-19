import { PrismaClient } from '@prisma/client';
import { UserRole } from '../types';
import { validateDocumentInput, validateFolderInput } from '../validators';
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

const prisma = new PrismaClient();

export class ProductService {
  async createDocument(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate request body
      const { error } = validateDocumentInput(req.body);
      if (error) return res.status(400).send(error.details[0].message);

      // Verify user role
      const userRole: UserRole = req.user.role;
      if (![UserRole.Owner, UserRole.Editor].includes(userRole)) {
        return res.status(403).send('Access denied.');
      }

      // Create document
      const document = await prisma.document.create({
        data: {
          ...req.body,
          ownerId: req.user.id
        }
      });

      res.status(201).json(document);
    } catch (error) {
      console.error('Error creating document:', error);
      res.status(500).send('Internal Server Error');
    }
  }

  async getDocument(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate JWT and get user id
      const token = req.header('Authorization').replace('Bearer ', '');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find document
      const document = await prisma.document.findUnique({
        where: { id: req.params.id }
      });

      if (!document) return res.status(404).send('Document not found.');

      // Authorization check
      if (document.ownerId !== decoded.id && req.user.role !== UserRole.Auditor) {
        return res.status(403).send('Access denied.');
      }

      res.json(document);
    } catch (error) {
      console.error('Error retrieving document:', error);
      res.status(500).send('Internal Server Error');
    }
  }

  async createFolder(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate request body
      const { error } = validateFolderInput(req.body);
      if (error) return res.status(400).send(error.details[0].message);

      // Verify user role
      const userRole: UserRole = req.user.role;
      if (![UserRole.Owner, UserRole.Editor].includes(userRole)) {
        return res.status(403).send('Access denied.');
      }

      // Create folder
      const folder = await prisma.folder.create({
        data: {
          ...req.body,
          ownerId: req.user.id
        }
      });

      res.status(201).json(folder);
    } catch (error) {
      console.error('Error creating folder:', error);
      res.status(500).send('Internal Server Error');
    }
  }

  async deleteDocument(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate JWT and get user id
      const token = req.header('Authorization').replace('Bearer ', '');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find document
      const document = await prisma.document.findUnique({
        where: { id: req.params.id }
      });

      if (!document) return res.status(404).send('Document not found.');

      // Authorization check
      if (document.ownerId !== decoded.id && req.user.role !== UserRole.Owner) {
        return res.status(403).send('Access denied.');
      }

      // Delete document
      await prisma.document.delete({
        where: { id: req.params.id }
      });

      res.send('Document deleted successfully.');
    } catch (error) {
      console.error('Error deleting document:', error);
      res.status(500).send('Internal Server Error');
    }
  }
}

export default new ProductService();
