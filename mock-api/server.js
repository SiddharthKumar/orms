const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth');
const db = require('./db/db');

const app = express();
const PORT = 8080;

// CORS configuration to allow credentials (cookies) from Next.js frontend
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// Simple middleware to verify Access Token (for protected routes)
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized' });
  }
  
  const token = authHeader.split(' ')[1];
  try {
    const jwt = require('jsonwebtoken');
    const decoded = jwt.verify(token, 'mock-super-secret-key');
    req.user = decoded; // Contains { id, username, role, tenant }
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
}

// ---------------------------------------------------------------------------
// ROUTES
// ---------------------------------------------------------------------------

// Auth
app.use('/api', authRoutes);

// Menu (Tenant specific)
app.get('/api/menu', authenticate, (req, res) => {
  const tenant = req.user.tenant;
  const allMenus = db.readData().menus;
  res.json(allMenus[tenant] || []);
});

// Dashboard Stats & Activity
app.get('/api/dashboard/stats', authenticate, (req, res) => {
  const tenant = req.user.tenant;
  const allStats = db.readData().dashboardStats;
  res.json(allStats[tenant] || {});
});
app.get('/api/dashboard/activity', authenticate, (req, res) => {
  res.json([
    { id: 1, message: 'System updated successfully', time: '10 mins ago' },
    { id: 2, message: 'New user registered', time: '1 hour ago' }
  ]);
});

// VM: Inventory & Dealers
app.get('/api/inventory', authenticate, (req, res) => {
  res.json(db.getAll('inventory'));
});
app.get('/api/dealers', authenticate, (req, res) => {
  res.json([]); // Mock empty dealers
});

// OAMS: Orders & Approvals
app.get('/api/orders', authenticate, (req, res) => {
  res.json(db.getAll('orders'));
});
app.post('/api/orders/:id/cancel', authenticate, (req, res) => {
  const updated = db.update('orders', req.params.id, { status: 'Cancelled' });
  if (!updated) return res.status(404).json({ message: 'Order not found' });
  res.json(updated);
});
app.get('/api/approvals/pending', authenticate, (req, res) => res.json([]));
app.get('/api/approvals/history', authenticate, (req, res) => res.json([]));

// SRMS: Repair & Service Requests
app.get('/api/repair', authenticate, (req, res) => {
  res.json(db.getAll('repair'));
});
app.get('/api/service-requests', authenticate, (req, res) => res.json([]));

// Catch-all
app.use((req, res) => {
  res.status(404).json({ message: 'Mock endpoint not found' });
});

app.listen(PORT, () => {
  console.log(`✅ Mock API Server running on http://localhost:${PORT}`);
});
