import nodemailer from 'nodemailer';
import { ErrorHandler } from '../utils/errorHandler';

export class EmailService {
  private static transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  static async sendEmail(to: string, subject: string, text: string): Promise<void> {
    try {
      await EmailService.transporter.sendMail({
        from: process.env.SMTP_FROM,
        to,
        subject,
        text,
      });
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Email sending failed');
    }
  }
}