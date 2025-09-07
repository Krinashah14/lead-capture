// Simple Basic Auth Middleware
const basicAuth = (req, res, next) => {
    // Provide sensible dev defaults if env vars are missing
    const auth = {
      login: process.env.ADMIN_USER || 'admin',
      password: process.env.ADMIN_PASS || 'password'
    };
  
    // Parse login & password from Authorization header
    const authHeader = req.headers.authorization || '';
    const b64auth = (authHeader.split(' ')[1] || '').trim();
    const [login, password] = b64auth ? Buffer.from(b64auth, 'base64').toString().split(':') : [];
  
    if (login && password && login === auth.login && password === auth.password) {
      return next();
    }
  
    // Helpful debug (server logs only)
    if (!authHeader) {
      console.warn('[BasicAuth] Missing Authorization header');
    } else {
      console.warn('[BasicAuth] Invalid credentials for user:', login || '(none)');
    }
    res.set('WWW-Authenticate', 'Basic realm="Admin Area"');
    res.status(401).json({ message: 'Authentication required' });
  };
  
  module.exports = basicAuth;
  