const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('../db/db');

const router = express.Router();
const JWT_SECRET = 'mock-super-secret-key';
const REFRESH_SECRET = 'mock-refresh-secret-key';

// Mock POST /login
router.post('/login', (req, res) => {
  const { username, password, source } = req.body;

  // In a real app we'd check password hash. Here we just find user.
  const users = db.getAll('users');
  const user = users.find((u) => u.username === username && u.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // Tenant validation (e.g. `vm`, `oams`, `srms`) is typically 'source'
  const tenant = source ? source.toLowerCase() : '';

  // Create tokens
  const accessToken = jwt.sign({ id: user.id, username: user.username, role: user.role, tenant }, JWT_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ id: user.id, username: user.username, tenant }, REFRESH_SECRET, { expiresIn: '7d' });

  // Set HttpOnly cookie based on tenant
  const cookieName = `${tenant}_refreshToken`;
  res.cookie(cookieName, refreshToken, {
    httpOnly: true,
    secure: false, // Set to true in prod with HTTPS
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });

  res.json({
    accessToken,
    user: { id: user.id, username: user.username, name: user.name, role: user.role },
    permissions: user.permissions
  });
});

// Mock POST /refresh
router.post('/refresh', (req, res) => {
  const { tenant } = req.body;
  if (!tenant) return res.status(400).json({ message: 'Tenant required' });

  const cookieName = `${tenant}_refreshToken`;
  const refreshToken = req.cookies[cookieName];

  if (!refreshToken) {
    return res.status(401).json({ message: 'Refresh token not found' });
  }

  try {
    const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
    
    // Ensure the token belongs to this tenant
    if (decoded.tenant !== tenant) {
      return res.status(403).json({ message: 'Invalid tenant context for this token' });
    }

    const accessToken = jwt.sign(
      { id: decoded.id, username: decoded.username, tenant },
      JWT_SECRET,
      { expiresIn: '15m' }
    );

    res.json({ accessToken });
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired refresh token' });
  }
});

// Mock POST /logout
router.post('/logout', (req, res) => {
  const { tenant } = req.body;
  if (tenant) {
    const cookieName = `${tenant}_refreshToken`;
    res.clearCookie(cookieName, { path: '/' });
  }
  res.json({ success: true });
});

module.exports = router;
