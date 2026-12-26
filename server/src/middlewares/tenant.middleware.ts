import { Request, Response, NextFunction } from 'express';
import type { User } from './auth.middleware';

type SchoolUser = User & { schoolId?: string };

function hasSchoolId(user: User): user is SchoolUser {
  return 'schoolId' in user;
}

declare module 'express' {
  interface Request {
    schoolId?: string;
  }
}

export function requireSchool(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  if (!req.user) {
    res.status(401).json({ success: false, message: 'Unauthorized' });
    return;
  }

  const user = req.user;

  if (user.role === 'super_admin') {
    req.schoolId = hasSchoolId(user) ? user.schoolId : undefined;
    next();
    return;
  }

  if (!hasSchoolId(user)) {
    res.status(403).json({ success: false, message: 'Forbidden' });
    return;
  }

  req.schoolId = user.schoolId;
  next();
}
