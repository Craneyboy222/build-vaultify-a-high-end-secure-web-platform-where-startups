import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Define roles and permissions
type RolePermissions = {
  [role: string]: string[];
};

const rolePermissions: RolePermissions = {
  Owner: ['create', 'read', 'update', 'delete', 'share'],
  Editor: ['create', 'read', 'update', 'share'],
  Viewer: ['read'],
  Auditor: ['read', 'audit']
};

// Middleware for checking permissions
export const rbacMiddleware = (requiredPermission: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        return res.status(401).json({ message: 'Unauthorized' });
      }

      const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);
      const userRoles = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: { roles: { select: { name: true } } }
      });

      const hasPermission = userRoles?.roles.some(role =>
        rolePermissions[role.name]?.includes(requiredPermission)
      );

      if (!hasPermission) {
        return res.status(403).json({ message: 'Forbidden' });
      }

      next();
    } catch (error) {
      res.status(500).json({ message: 'Internal Server Error' });
    }
  };
};