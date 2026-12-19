// Jaleo wall: a Cloudflare Worker with one KV namespace bound as WALL.
// GET  /wall   -> { total, cards: [{ shout, palo, streak, bpm, t }] }
// POST /jaleo  -> adds one card. Anonymous: no IP, no identifiers are stored.

const ORIGINS = ['https://sofiaodeh.github.io'];
const SHOUTS = ['¡Olé!', '¡Eso es!', '¡Así!', '¡Vamos!', '¡Toma que toma!', '¡Arsa!', '¡Bien!'];
const PALOS = ['Tangos', 'Soleá', 'Alegrías', 'Bulerías', 'Seguiriyas', 'Sevillanas', 'Rumba'];
const KEEP = 120;

function cors(req) {
  const o = req.headers.get('Origin');
  return {
    'Access-Control-Allow-Origin': ORIGINS.includes(o) ? o : ORIGINS[0],
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type',
    'Vary': 'Origin'
  };
}

export default {
  async fetch(req, env) {
    const h = cors(req);
    if (req.method === 'OPTIONS') return new Response(null, { headers: h });
    const url = new URL(req.url);

    if (url.pathname === '/wall' && req.method === 'GET') {
      const data = (await env.WALL.get('wall', { type: 'json' })) || { total: 0, cards: [] };
      return Response.json(data, { headers: { ...h, 'Cache-Control': 'max-age=20' } });
    }

    if (url.pathname === '/jaleo' && req.method === 'POST') {
      let b;
      try { b = await req.json(); } catch { return new Response('Bad request', { status: 400, headers: h }); }
      const streak = Math.round(Number(b.streak)), bpm = Math.round(Number(b.bpm));
      if (!SHOUTS.includes(b.shout) || !PALOS.includes(b.palo) ||
          !(streak >= 4 && streak <= 10000) || !(bpm >= 40 && bpm <= 300)) {
        return new Response('Bad request', { status: 400, headers: h });
      }
      const data = (await env.WALL.get('wall', { type: 'json' })) || { total: 0, cards: [] };
      data.total += 1;
      data.cards.unshift({ shout: b.shout, palo: b.palo, streak, bpm, t: Date.now() });
      data.cards = data.cards.slice(0, KEEP);
      await env.WALL.put('wall', JSON.stringify(data));
      return Response.json({ ok: true, total: data.total }, { headers: h });
    }

    return new Response('Not found', { status: 404, headers: h });
  }
};
