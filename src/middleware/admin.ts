import { Request, Response, NextFunction } from 'express';
import { ForbiddenError } from '../utils/errors'; // or UnauthorizedError if ForbiddenError isn't defined

export const adminMiddleware = (req: Request, _res: Response, next: NextFunction) => {
    const role = (req as any).user?.role?.toLowerCase();

    if (role !== 'admin') {
        throw new ForbiddenError('Admin access required');
    }

    next();
};