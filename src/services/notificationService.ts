import { Server } from 'socket.io';
import { ErrorHandler } from '../utils/errorHandler';

export class NotificationService {
  private io: Server;

  constructor(server: any) {
    this.io = new Server(server, {
      cors: {
        origin: '*',
        methods: ['GET', 'POST'],
      },
    });
  }

  static sendNotification(userId: string, message: string): void {
    try {
      // Example: Sending a message to a specific user by room ID
      this.io.to(userId).emit('notification', message);
    } catch (error) {
      ErrorHandler.handle(error);
      throw new Error('Could not send notification');
    }
  }

  init(): void {
    this.io.on('connection', (socket) => {
      console.log(`User connected: ${socket.id}`);

      socket.on('join', (userId) => {
        socket.join(userId);
      });

      socket.on('disconnect', () => {
        console.log(`User disconnected: ${socket.id}`);
      });
    });
  }
}