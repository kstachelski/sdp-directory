const H = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type,Authorization',
  'Content-Type': 'application/json',
};
const ok  = (b, s=200) => ({ statusCode:s, headers:H, body:JSON.stringify(b) });
const err = (m, s=400) => ({ statusCode:s, headers:H, body:JSON.stringify({error:m}) });
const opt = ()         => ({ statusCode:204, headers:H, body:'' });
module.exports = { ok, err, opt };
