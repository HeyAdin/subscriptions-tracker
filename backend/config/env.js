import { config } from 'dotenv';
config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });
export const { ARCJET_KEY,ARCJET_ENV,PORT, DB_URI, NODE_ENV,JWT_SECRET,JWT_EXPIRES } = process.env;
