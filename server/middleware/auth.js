import jwt from 'jsonwebtoken';

export function getJwtSecret() {
  return process.env.JWT_SECRET || 'aditi-dental-dev-jwt-secret-change-in-prod';
}

export function signAdminToken(admin) {
  return jwt.sign(
    {
      id: admin._id || admin.id,
      email: admin.email,
      name: admin.name,
      role: admin.role || 'doctor-admin'
    },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
}

export function requireAdminAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication required. Please log in.' });
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret());
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: 'Session expired or invalid token. Please log in again.' });
  }
}
