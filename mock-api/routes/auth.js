const express = require('express');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const db = require('../db/db');

const router = express.Router();
const JWT_SECRET = 'mock-super-secret-key';
const REFRESH_SECRET = 'mock-refresh-secret-key';

// Memory store for session salts (App Tokens)
const activeSalts = new Map();

// Helper to hash using SHA-256 (returns hex)
function sha256(str) {
  return crypto.createHash('sha256').update(str).digest('hex');
}

// ---------------------------------------------------------------------------
// 1. App Token Endpoint (Page Load)
// ---------------------------------------------------------------------------
router.post('/app-token', (req, res) => {
  const { username, password, source } = req.body;
  
  const validAppUsers = {
    'VM': { username: 'VM_User', password: 'vm_password' },
    'OAMS': { username: 'OAMS_User', password: 'oams_password' },
    'SRMS': { username: 'SRMS_User', password: 'srms_password' },
  };

  const tenantUpper = source ? source.toUpperCase() : '';
  const tenantLower = source ? source.toLowerCase() : '';
  const expected = validAppUsers[tenantUpper];

  if (!expected || expected.username !== username || expected.password !== password) {
    return res.status(401).json({ message: 'Invalid App Credentials' });
  }

  // Generate a random salt for this session (Nonce)
  const saltkey = crypto.randomBytes(16).toString('hex');
  
  // Save saltkey for this tenant
  activeSalts.set(tenantLower, saltkey);

  const accessToken = jwt.sign({ role: 'APP_USER', tenant: tenantLower }, JWT_SECRET, { expiresIn: '5m' });
  const refreshToken = jwt.sign({ role: 'APP_USER', tenant: tenantLower }, REFRESH_SECRET, { expiresIn: '15m' });

  res.json({
    accessToken,
    refreshToken,
    saltkey
  });
});

// ---------------------------------------------------------------------------
// 2. User Login Endpoint (Double Hash Verification)
// ---------------------------------------------------------------------------
router.post('/login', (req, res) => {
  const { username, password, source } = req.body; // 'password' here is Hash2 from frontend
  const tenant = source ? source.toLowerCase() : '';
  
  const users = db.getAll('users');
  const user = users.find((u) => u.username === username);

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const saltkey = activeSalts.get(tenant) || '';
  const dbHash1 = user.password; // Stored password in DB should be Hash1
  
  // Calculate expected Hash2: sha256(Hash1 + saltkey)
  const expectedHash2 = sha256(dbHash1 + saltkey);

  // Compare incoming password with expected Hash2
  if (password !== expectedHash2) {
    // Fallback logic for existing unhashed testing users (e.g., admin / password)
    // If dbHash1 is plain 'password', allow fallback just so old logins work during dev
    if (password !== user.password) {
      // Also check if they sent a single hash but no salt was issued
      if (password !== sha256(user.password + saltkey)) {
         return res.status(401).json({ message: 'Invalid credentials' });
      }
    }
  }

  // Clear the saltkey after successful verification (Nonce behavior)
  activeSalts.delete(tenant);

  // Issue REAL user tokens
  const accessToken = jwt.sign({ id: user.id, username: user.username, role: user.role, tenant }, JWT_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ id: user.id, username: user.username, tenant }, REFRESH_SECRET, { expiresIn: '7d' });

  // Set HttpOnly cookie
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

// ---------------------------------------------------------------------------
// 3. User Registration Endpoint
// ---------------------------------------------------------------------------
router.post('/register', (req, res) => {
  const { username, name, password, source } = req.body; // 'password' is Hash1
  
  if (!username || !password || !name) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const users = db.getAll('users');
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: 'Username already exists' });
  }

  const newUser = {
    id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1,
    username,
    name,
    password, // Store Hash1 directly
    role: 'User',
    permissions: ['VIEW_DASHBOARD', 'VIEW_INVENTORY'] // Basic defaults
  };

  db.create('users', newUser);
  res.json({ success: true, message: 'User registered successfully' });
});

// ---------------------------------------------------------------------------
// 4. Token Refresh & Logout
// ---------------------------------------------------------------------------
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

router.post('/logout', (req, res) => {
  const { tenant } = req.body;
  if (tenant) {
    const cookieName = `${tenant}_refreshToken`;
    res.clearCookie(cookieName, { path: '/' });
  }
  res.json({ success: true });
});

module.exports = router;
