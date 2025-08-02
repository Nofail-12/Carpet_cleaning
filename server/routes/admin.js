// routes/admin.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const admin = require('../config/admin');

const JWT_SECRET = 'supersecretkey'; // store in .env in real apps

const ADMIN_EMAIL = 'admin@carpetcare.com';
const ADMIN_PASSWORD = 'admin123';

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (email !== ADMIN_EMAIL) {
    return res.status(401).json({ message: 'incorrect email' });
  }

  if (password !== ADMIN_PASSWORD) {
    return res.status(401).json({ message: 'incorrect password' });
  }
  

  // const isMatch = await bcrypt.compare(password, admin.password);
  // if (!isMatch) {
  //   return res.status(401).json({ message: 'Invalid password' });
  // }

  const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: '1m' });
  res.json({ token });
});

module.exports = router;
