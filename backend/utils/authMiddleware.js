const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';

module.exports = function(req, res, next){
  const authHeader = req.headers.authorization;
  if (!authHeader) return next(); // allow unauthenticated for public routes
  const parts = authHeader.split(' ');
  if (parts.length !== 2) return res.status(401).json({ error: 'Invalid auth header' });
  const token = parts[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err){
    return res.status(401).json({ error: 'Invalid token' });
  }
};
