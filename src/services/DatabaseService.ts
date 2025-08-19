import { PrismaClient } from '@prisma/client';

class DatabaseService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  public async createDocument(data: any) {
    try {
      const document = await this.prisma.documents.create({ data });
      return document;
    } catch (error) {
      console.error('Error creating document:', error);
      throw new Error('Could not create document');
    }
  }

  public async getDocumentById(id: string) {
    try {
      const document = await this.prisma.documents.findUnique({ where: { id } });
      return document;
    } catch (error) {
      console.error('Error retrieving document:', error);
      throw new Error('Could not retrieve document');
    }
  }

  // Additional CRUD operations for Users, Folders, etc.
}

export default new DatabaseService();