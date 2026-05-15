const bcrypt = require('bcryptjs');
const { signToken } = require('./lib/auth');
const { ok, err, opt } = require('./lib/response');

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return opt();
  if (event.httpMethod !== 'POST') return err('Method not allowed', 405);

  let body;
  try { body = JSON.parse(event.body || '{}'); } catch { return err('Invalid JSON', 400); }

  const { username, password } = body;
  const validUser = process.env.ADMIN_USERNAME;
  const validHash = process.env.ADMIN_PASSWORD_HASH;

  if (!username || !password || !validUser || !validHash)
    return err('Invalid credentials', 401);

  const userMatch  = username === validUser;
  const passMatch  = await bcrypt.compare(password, validHash);

  if (!userMatch || !passMatch)
    return err('Invalid credentials', 401);

  return ok({ token: signToken({ username, role: 'admin' }) });
};
