import { AppError } from "../utils/AppError.js";
import User from '../models/user.model.js';
import { createToken } from "../utils/jwt.js";

export const register = async (req, res) => {
    // שמירה של סיסמא מוצפנת בדטהבייס
    const u = new User(req.body);
    await u.save();

    const token = createToken(u);
    res.json({ username: u.username, token });
};

export const login = async (req, res) => {
    const { username, password } = req.body;

    // חיפוש לפי ערך ייחודי
    const user = await User.findOne({ username: username });

    if (!user) {
        // לא מגלים איזה פריט שגוי - כדי להקשות על פריצה
        throw new AppError('invalid username or password', 'auth', 401);
    }

    // השוואה של הסיסמא שהמשתמש הכניס מול הסיסמא המוצפנת בדטהבייס
    if (await user.checkPasswords(password)) {
        const token = createToken(user);
        res.json({ username: u.username, token });
    } else {
        throw new AppError('invalid username or password', 'auth', 401);
    }
};

// updatePassword
// updateDetails