import { DataSource } from 'typeorm';
import { User } from '../entities/user.entity';
import dotenv from 'dotenv';
import { Message } from '../entities/message.entity';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD  || 'admin',
  database: process.env.DB_NAME || 'helpdesk',
  synchronize: true,
  logging: true,
  entities: [User, Message],
   ssl: {rejectUnauthorized: false}
  
});

AppDataSource.initialize()
  .then(() => {
    console.log('Database connected successfully');
  })
  .catch((error) => {
    console.log('Database connection failed:', error);
  });
