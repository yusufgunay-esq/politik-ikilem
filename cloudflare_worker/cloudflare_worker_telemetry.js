/**
 * Politik Ikilem Laboratuvari v5.1 — Anonymous Community Telemetry Worker (Cloudflare Workers + D1)
 *
 * Privacy-by-design architecture:
 * - Zero IP logging, zero cookies, zero user IDs, zero individual session rows.
 * - Increments aggregate counters ONLY (+1 per choice bucket).
 * - Server-side k-anonymity guard (MIN_GROUP_N = 30): demographic slices with < 30 sessions
 *   are NEVER returned by GET /api/stats to prevent re-identification or noisy small-sample bias.
 *
 * Deploy:
 *   1. wrangler d1 create pil-telemetry
 *   2. wrangler d1 execute pil-telemetry --file=telemetry_schema.sql
 *   3. Bind D1 database as `DB` in wrangler.toml and `wrangler deploy`
 *   4. Paste your Worker URL into `TELEMETRY_API_URL` inside index.html.
 */

const MIN_GROUP_N = 30;
const ALLOWED_COUNTRIES = new Set(['TR', 'US', 'EU', 'UK', 'LATAM', 'MENA', 'OTHER']);
const ALLOWED_GENDERS = new Set(['F', 'M', 'O']);
const ALLOWED_AGES = new Set(['18-24', '25-34', '35-49', '50+']);
const ALLOWED_CULTURES = new Set(['MUSLIM', 'CHRISTIAN', 'SECULAR', 'OTHER']);
const ALLOWED_ROOTS = new Set(['A', 'B', 'C', 'D']);
const ALLOWED_RESILIENCE = new Set([-1, 0, 1]);

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json; charset=utf-8'
};

function jsonRes(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: CORS_HEADERS });
}

function buildSlices(demo) {
  const slices = ['ALL'];
  if (!demo || typeof demo !== 'object') return slices;
  const c = ALLOWED_COUNTRIES.has(demo.country) ? demo.country : null;
  const g = ALLOWED_GENDERS.has(demo.gender) ? demo.gender : null;
  const a = ALLOWED_AGES.has(demo.age) ? demo.age : null;
  const cu = ALLOWED_CULTURES.has(demo.culture) ? demo.culture : null;

  if (c) slices.push(`country:${c}`);
  if (g) slices.push(`gender:${g}`);
  if (a) slices.push(`age:${a}`);
  if (cu) slices.push(`culture:${cu}`);
  if (c && g) slices.push(`combo:${c}_${g}`);
  if (c && g && cu) slices.push(`combo:${c}_${g}_${cu}`);
  return slices;
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);

    // POST /api/submit — increment aggregate counters only
    if (request.method === 'POST' && url.pathname.endsWith('/api/submit')) {
      let body;
      try {
        body = await request.json();
      } catch (e) {
        return jsonRes({ error: 'Invalid JSON' }, 400);
      }

      if (!body || !Array.isArray(body.decisions) || body.decisions.length < 6 || body.decisions.length > 25) {
        return jsonRes({ error: 'Invalid decision payload' }, 400);
      }

      const cleanDecisions = [];
      for (const d of body.decisions) {
        if (!d || typeof d.case_id !== 'string' || !/^vaka_\d{2}$/.test(d.case_id)) continue;
        if (!ALLOWED_ROOTS.has(d.root_choice)) continue;
        if (!ALLOWED_RESILIENCE.has(d.resilience)) continue;
        cleanDecisions.push({
          case_id: d.case_id,
          root_choice: d.root_choice,
          resilience: d.resilience
        });
      }
      if (cleanDecisions.length < 6) {
        return jsonRes({ error: 'Insufficient valid decisions' }, 400);
      }

      const slices = buildSlices(body.demographics);
      const stmts = [];
      for (const slice of slices) {
        stmts.push(
          env.DB.prepare(
            `INSERT INTO slice_totals (slice_key, sessions_count, updated_at)
             VALUES (?, 1, CURRENT_TIMESTAMP)
             ON CONFLICT(slice_key) DO UPDATE SET
               sessions_count = sessions_count + 1,
               updated_at = CURRENT_TIMESTAMP`
          ).bind(slice)
        );
        for (const d of cleanDecisions) {
          stmts.push(
            env.DB.prepare(
              `INSERT INTO case_choice_counts (slice_key, case_id, root_choice, resilience, count)
               VALUES (?, ?, ?, ?, 1)
               ON CONFLICT(slice_key, case_id, root_choice, resilience) DO UPDATE SET
                 count = count + 1`
            ).bind(slice, d.case_id, d.root_choice, d.resilience)
          );
        }
      }

      await env.DB.batch(stmts);
      return jsonRes({ ok: true, slices_updated: slices.length });
    }

    // GET /api/stats?slice=ALL — returns aggregated percentages if n >= MIN_GROUP_N (or ALL)
    if (request.method === 'GET' && url.pathname.endsWith('/api/stats')) {
      const requested = url.searchParams.get('slice') || 'ALL';
      const sliceRow = await env.DB.prepare(
        `SELECT slice_key, sessions_count FROM slice_totals WHERE slice_key = ?`
      ).bind(requested).first();

      const availableRows = await env.DB.prepare(
        `SELECT slice_key, sessions_count FROM slice_totals WHERE sessions_count >= ? OR slice_key = 'ALL' ORDER BY sessions_count DESC`
      ).bind(MIN_GROUP_N).all();

      const totalN = sliceRow ? sliceRow.sessions_count : 0;
      const belowThreshold = requested !== 'ALL' && totalN < MIN_GROUP_N;
      const activeSlice = belowThreshold ? 'ALL' : requested;

      const activeTotalRow = belowThreshold
        ? await env.DB.prepare(`SELECT sessions_count FROM slice_totals WHERE slice_key = 'ALL'`).first()
        : sliceRow;
      const activeN = activeTotalRow ? activeTotalRow.sessions_count : 0;

      const rows = await env.DB.prepare(
        `SELECT case_id, root_choice, resilience, count FROM case_choice_counts WHERE slice_key = ?`
      ).bind(activeSlice).all();

      const cases = {};
      for (const r of (rows.results || [])) {
        if (!cases[r.case_id]) {
          cases[r.case_id] = { total: 0, roots: { A: 0, B: 0, C: 0, D: 0 }, followups: {} };
        }
        const entry = cases[r.case_id];
        entry.total += r.count;
        entry.roots[r.root_choice] = (entry.roots[r.root_choice] || 0) + r.count;
        if (!entry.followups[r.root_choice]) {
          entry.followups[r.root_choice] = { total: 0, hold: 0, mid: 0, retreat: 0 };
        }
        const fu = entry.followups[r.root_choice];
        fu.total += r.count;
        if (r.resilience === 1) fu.hold += r.count;
        else if (r.resilience === 0) fu.mid += r.count;
        else if (r.resilience === -1) fu.retreat += r.count;
      }

      return jsonRes({
        requested_slice: requested,
        active_slice: activeSlice,
        below_threshold: belowThreshold,
        min_group_n: MIN_GROUP_N,
        sessions_count: activeN,
        available_slices: (availableRows.results || []).map((x) => ({
          slice_key: x.slice_key,
          sessions_count: x.sessions_count
        })),
        cases
      });
    }

    return jsonRes({ error: 'Not found' }, 404);
  }
};
