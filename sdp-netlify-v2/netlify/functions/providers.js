const { listProviders, saveProvider } = require('./lib/db');
const { getToken, verifyToken } = require('./lib/auth');
const { ok, err, opt } = require('./lib/response');

exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return opt();

  const token   = getToken(event);
  const payload = token ? verifyToken(token) : null;
  const isAdmin = payload && payload.role === 'admin';

  // ── GET all providers ─────────────────────────────
  if (event.httpMethod === 'GET') {
    let providers = await listProviders();
    if (!isAdmin) providers = providers.filter(p => p.status === 'approved');
    return ok(providers);
  }

  // ── POST new provider (public) ────────────────────
  if (event.httpMethod === 'POST') {
    let body;
    try { body = JSON.parse(event.body || '{}'); } catch { return err('Invalid JSON', 400); }

    const { name, company, zip, city, phone, email, website, description, services, categories, rate } = body;
    if (!name || !zip || !city || !phone || !email || !description || !services || !categories?.length)
      return err('Missing required fields', 400);

    const id       = Date.now().toString();
    const initials = name.trim().split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    const provider = {
      id, name: name.trim(),
      company: (company || name).trim(),
      zip: zip.trim(), city: city.trim(),
      phone: phone.trim(), email: email.trim().toLowerCase(),
      website: website?.trim() || '',
      description: description.trim(),
      services: services.trim(),
      categories,
      rate: rate?.trim() || 'Contact for rates',
      initials, status: 'pending',
      created_at: new Date().toISOString(),
    };

    await saveProvider(id, provider);
    return ok(provider, 201);
  }

  return err('Method not allowed', 405);
};
