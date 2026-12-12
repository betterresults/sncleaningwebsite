/**
 * Runs automatically when a Netlify deploy fails (Netlify invokes it by filename).
 * Records the failure in Supabase deploy_alerts and queues one bot_tasks row for Claude,
 * so a broken build is picked up the same day instead of blocking the site unnoticed.
 */
const { recordAlert } = require('../../lib/deploy-alert');

exports.handler = async (event) => {
  let deploy = {};
  try { deploy = (JSON.parse(event.body || '{}').payload) || {}; } catch (e) { /* keep empty */ }
  const commit = deploy.commit_ref ? String(deploy.commit_ref).slice(0, 7) : 'unknown commit';
  await recordAlert({
    source: 'netlify',
    commitRef: deploy.commit_ref,
    deployId: deploy.id,
    message: `Deploy ${deploy.id || ''} of ${commit} failed: ${deploy.error_message || 'no error message'}`,
    details: { title: deploy.title || null, branch: deploy.branch || null, created_at: deploy.created_at || null },
    queueTask: true
  });
  return { statusCode: 200, body: 'recorded' };
};
