import { Request, Response, NextFunction } from 'express';
import { getAuth } from '../config/auth';
import type { Role } from './role.middleware';

type Auth = ReturnType<typeof getAuth>;
type Session = Awaited<ReturnType<Auth['api']['getSession']>>;
type AuthSession = NonNullable<Session>;
type BetterAuthUser = AuthSession['user'];

export type User = BetterAuthUser & { role?: Role };

declare module 'express' {
  interface Request {
    user?: User;
    session?: AuthSession;
  }
}

export async function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({
      headers: req.headers,
    });

    if (!session) {
      res.status(401).json({ success: false, message: 'Unauthorized' });
      return;
    }

    req.user = session.user;
    req.session = session;

    next();
  } catch (error) {
    console.error('Authentication error:', error instanceof Error ? error.message : String(error));
    res.status(500).json({ success: false, message: 'Authentication error' });
  }
}
