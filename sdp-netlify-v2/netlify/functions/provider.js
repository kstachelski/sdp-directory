const { getProvider, saveProvider, deleteProvider } = require('./lib/db');
const { requireAdmin } = require('./lib/auth');
const { ok, err, opt } = require('./lib/response');

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return opt();

  const id = event.queryStringParameters?.id || event.path.split('/').pop();
  if (!id || id === 'provider') return err('Missing provider id', 400);

  if (event.httpMethod === 'GET') {
    const p = await getProvider(id);
    if (!p) return err('Not found', 404);
    return ok(p);
  }

  if (event.httpMethod === 'PATCH') {
    if (!requireAdmin(event)) return err('Unauthorized', 401);
    let body;
    try { body = JSON.parse(event.body || '{}'); } catch { return err('Invalid JSON', 400); }

    const { status } = body;
    if (!['approved', 'rejected', 'pending'].includes(status))
      return err('Invalid status', 400);

    const p = await getProvider(id);
    if (!p) return err('Not found', 404);

    p.status     = status;
    p.updated_at = new Date().toISOString();
    await saveProvider(id, p);
    return ok(p);
  }

  if (event.httpMethod === 'DELETE') {
    if (!requireAdmin(event)) return err('Unauthorized', 401);
    await deleteProvider(id);
    return ok({ success: true });
  }

  return err('Method not allowed', 405);
};
