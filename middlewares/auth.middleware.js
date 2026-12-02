import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';

export const auth = (req, res, next) => {
    try {
        // ברר+טוקן
        const { authorization } = req.headers;
        const [, token] = authorization.split(' ');

        const JWT_SECRET = process.env.JWT_SECRET ?? 'secret';
        const userData = jwt.verify(token, JWT_SECRET);

        // כדי לשלוח דברים ממידלוואר אחד לשני - מוסיפים אותם לאוביקט הבקשה
        req.user = userData;

        next();
    } catch (error) {
        throw new AppError('invalid token!', 'auth', 401);
    }
};

export const authAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        throw new AppError('you must be admin!', 'auth', 403);
    } else {
        next();
    }
};