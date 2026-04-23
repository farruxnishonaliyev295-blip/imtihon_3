import jwt from 'jsonwebtoken';

export const generateTokens = (payload) => {
  // Access Token - 15 daqiqa amal qiladi
  const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '15m' });
  
  // Refresh Token - 7 kun amal qiladi
  const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
  
  return { accessToken, refreshToken };
};