import dotenv from "dotenv";

dotenv.config();

export const PORT = process.env.PORT || 5000;
export const MONGODB_URL = process.env.MONGODB_URL;
export const JWT_SECRET_KEY = process.env.JWT_SECRET_KEY;
export const ADMIN_KEY = process.env.ADMIN_KEY;
