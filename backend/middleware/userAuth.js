const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = 'super-user-secret-123';

const userAuth = async (req, res, next) => {
  try {
    const tokenHeader = req.headers['authorization'];
    if (!tokenHeader) return res.status(401).json({ message: 'Bạn chưa login' });

    const token = tokenHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = await User.findById(decoded.id);

    next();
  } catch {
    return res.status(401).json({ message: 'Token không đúng' });
  }
};

module.exports = { userAuth, JWT_SECRET };
