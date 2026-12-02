import jwt from 'jsonwebtoken';

export const createToken = ({ _id, role }) => {
    const userPermission = {
        userId: _id,
        role
    };

    const JWT_SECRET = process.env.JWT_SECRET ?? 'secret';

    const token = jwt.sign(userPermission, JWT_SECRET);

    return token;
};