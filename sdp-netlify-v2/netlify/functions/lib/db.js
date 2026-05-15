const { getStore } = require('@netlify/blobs');

function getProviderStore() {
  return getStore({ name: 'providers', consistency: 'strong' });
}

async function listProviders() {
  const store = getProviderStore();
  const { blobs } = await store.list();
  const providers = await Promise.all(
    blobs.map(async ({ key }) => {
      const data = await store.get(key, { type: 'json' });
      return data;
    })
  );
  return providers.filter(Boolean).sort((a, b) =>
    new Date(b.created_at) - new Date(a.created_at)
  );
}

async function getProvider(id) {
  const store = getProviderStore();
  return await store.get(id, { type: 'json' });
}

async function saveProvider(id, data) {
  const store = getProviderStore();
  await store.setJSON(id, data);
  return data;
}

async function deleteProvider(id) {
  const store = getProviderStore();
  await store.delete(id);
}

module.exports = { listProviders, getProvider, saveProvider, deleteProvider };
