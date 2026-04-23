import User from '../models/user.model.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { generateTokens } from '../utils/jwt.js';

// Ro'yxatdan o'tish
export const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "Bu email bilan allaqachon ro'yxatdan o'tilgan." });

    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ name, email, password: hashedPassword, role });

    res.status(201).json({ message: "Ro'yxatdan muvaffaqiyatli o'tdingiz!" });
  } catch (error) {
    next(error);
  }
};

// Tizimga kirish
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Email yoki parol noto'g'ri." });
    }

    const tokens = generateTokens({ id: user._id, role: user.role });
    
    // Refresh tokenni bazaga saqlaymiz
    user.refreshToken = tokens.refreshToken;
    await user.save();

    res.json({ ...tokens, role: user.role });
  } catch (error) {
    next(error);
  }
};

// Tokenni yangilash (Refresh)
export const refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ message: "Refresh token talab qilinadi." });

    const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    const user = await User.findById(payload.id);

    if (!user || user.refreshToken !== refreshToken) {
      return res.status(403).json({ message: "Refresh token noto'g'ri yoki yaroqsiz." });
    }

    const newTokens = generateTokens({ id: user._id, role: user.role });
    user.refreshToken = newTokens.refreshToken;
    await user.save();

    res.json(newTokens);
  } catch (error) {
    res.status(403).json({ message: "Token muddati tugagan." });
  }
};