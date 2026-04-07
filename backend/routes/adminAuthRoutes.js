const express = require('express');
const router = express.Router();

router.post('/login', (req, res) => {
  if (req.body.username !== 'admin' || req.body.password !== '123456')
    return res.status(400).json({ message: 'Sai admin' });

  res.json({
    username: 'admin',
    token: 'super-secret-admin-token-123',
  });
});

module.exports = router;
