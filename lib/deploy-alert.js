// Records a failed build or deploy in Supabase (table deploy_alerts) so the website
// bots find out the same day, with the reason, instead of someone spotting red deploys
// in Netlify days later (builds failed unnoticed from 10 to 12 Dec 2026).
// Uses the service key from the Netlify environment; does nothing without it and never throws.
const SB_URL = process.env.SUPABASE_URL || 'https://dkomihipebixlegygnoy.supabase.co';

function key() {
  return process.env.SUPABASE_WEBSITE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY || '';
}

async function post(table, row) {
  const res = await fetch(`${SB_URL}/rest/v1/${table}`, {
    method: 'POST',
    headers: { apikey: key(), authorization: `Bearer ${key()}`, 'content-type': 'application/json', prefer: 'return=minimal' },
    body: JSON.stringify(row),
    signal: AbortSignal.timeout(8000)
  });
  if (!res.ok) throw new Error(`${table} insert ${res.status}`);
}

async function get(pathAndQuery) {
  const res = await fetch(`${SB_URL}/rest/v1/${pathAndQuery}`, {
    headers: { apikey: key(), authorization: `Bearer ${key()}` },
    signal: AbortSignal.timeout(8000)
  });
  return res.ok ? res.json() : [];
}

// source: 'build' or 'netlify'. queueTask: also add a bot_tasks row (status new) for Claude,
// at most one open row at a time so a run of failed deploys does not flood the queue.
async function recordAlert({ source, message, details, commitRef, deployId, queueTask }) {
  if (!key()) return false;
  try {
    await post('deploy_alerts', {
      source,
      commit_ref: commitRef || process.env.COMMIT_REF || null,
      deploy_id: deployId || process.env.DEPLOY_ID || null,
      message: String(message || '').slice(0, 2000),
      details: details || null
    });
    if (queueTask) {
      const open = await get("bot_tasks?select=id&from_bot=eq.Netlify%20deploy%20watch&status=in.(new,working)&limit=1");
      if (!open.length) {
        await post('bot_tasks', {
          from_bot: 'Netlify deploy watch',
          status: 'new',
          message: `A Netlify deploy of sncleaningservices.co.uk failed, so nothing new goes live until it is fixed. ${String(message || '').slice(0, 600)} Read the latest rows in deploy_alerts for the reason (source build lists the exact failing checks), fix the cause, push, and confirm the next deploy is published.`
        });
      }
    }
    return true;
  } catch (e) {
    console.warn('Deploy alert not recorded:', e.message);
    return false;
  }
}

module.exports = { recordAlert };
