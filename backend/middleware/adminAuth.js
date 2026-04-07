const adminAuth = (req, res, next) => {
  const token = req.headers['x-admin-token'];
  if (token !== 'super-secret-admin-token-123')
    return res.status(401).json({ message: 'Bạn không phải Admin' });
  next();
};

module.exports = { adminAuth };
