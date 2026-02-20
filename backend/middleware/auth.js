const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization; // better practice

  if (!authHeader) {
    return res.status(401).json({ message: 'Access Denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1]; // ✅ TAKE ONLY TOKEN

  if (!token) {
    return res.status(401).json({ message: 'Access Denied. Invalid token format.' });
  }

  try {
    const verified = jwt.verify(
      token,
      process.env.JWT_SECRET || 'supersecretkey'
    );
    req.user = verified;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token.' });
  }
};