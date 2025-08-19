import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import { Request, Response, NextFunction } from 'express';
import { validateSignup, validateLogin } from '../validators/authValidators';

const prisma = new PrismaClient();
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

interface User {
  id: string;
  email: string;
  password?: string;
  role: string;
}

class UserService {
  public async signUp(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validateSignup(req.body);
      if (error) return res.status(400).json({ message: error.details[0].message });

      const { email, password } = req.body;
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) return res.status(400).json({ message: 'User already exists' });

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await prisma.user.create({
        data: { email, password: hashedPassword, role: 'Viewer' },
      });

      const token = this.generateToken(user);
      return res.status(201).json({ user: { id: user.id, email: user.email, role: user.role }, token });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async login(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validateLogin(req.body);
      if (error) return res.status(400).json({ message: error.details[0].message });

      const { email, password } = req.body;
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user || !user.password) return res.status(400).json({ message: 'Invalid credentials' });

      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) return res.status(400).json({ message: 'Invalid credentials' });

      const token = this.generateToken(user);
      return res.status(200).json({ user: { id: user.id, email: user.email, role: user.role }, token });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  public async googleOAuth(req: Request, res: Response, next: NextFunction) {
    try {
      const { tokenId } = req.body;
      const ticket = await googleClient.verifyIdToken({
        idToken: tokenId,
        audience: process.env.GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();
      if (!payload) return res.status(400).json({ message: 'Invalid Google token' });

      const { email } = payload;
      let user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        user = await prisma.user.create({
          data: { email, role: 'Viewer' },
        });
      }

      const token = this.generateToken(user);
      return res.status(200).json({ user: { id: user.id, email: user.email, role: user.role }, token });
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: 'Internal server error' });
    }
  }

  private generateToken(user: User) {
    return jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET as string, {
      expiresIn: '1h',
    });
  }
}

export default new UserService();
