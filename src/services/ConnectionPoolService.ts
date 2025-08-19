import { Pool } from 'pg';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000
    });
  }

  public async connect() {
    try {
      const client = await this.pool.connect();
      return client;
    } catch (error) {
      console.error('Error connecting to the database:', error);
      throw new Error('Could not connect to the database');
    }
  }

  public async disconnect() {
    try {
      await this.pool.end();
    } catch (error) {
      console.error('Error disconnecting from the database:', error);
      throw new Error('Could not disconnect from the database');
    }
  }
}

export default new ConnectionPoolService();