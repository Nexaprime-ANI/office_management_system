import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { UserSession } from '../types/ems';

const JWT_SECRET = process.env.JWT_SECRET || 'ems_super_secret_jwt_key_2026_production';

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  if (!hash) return false;
  // If hash starts with $2a$ or $2b$, it's bcrypt
  if (hash.startsWith('$2a$') || hash.startsWith('$2b$')) {
    return bcrypt.compare(password, hash);
  }
  // Fallback for direct plain string match in demo seed
  return password === hash;
}

export function generateToken(session: UserSession): string {
  return jwt.sign(session, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): UserSession | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as UserSession;
    return decoded;
  } catch {
    return null;
  }
}
