import { allowedTool, writeMetric } from '../lib/toolMetrics';

const reply = (statusCode: number) => ({ statusCode, headers: { 'Cache-Control': 'no-store' }, body: '' });
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

export async function handler(request: any) {
  if (request.httpMethod !== 'POST') return reply(405);
  if (!request.headers?.['content-type']?.startsWith('application/json') ||
      !request.body || request.body.length > 256) return reply(400);
  let data;
  try { data = JSON.parse(request.body); } catch { return reply(400); }
  const { slug, event, id } = data || {};
  if (!allowedTool(request, slug) || !['visit', 'click'].includes(event) ||
      typeof id !== 'string' || !uuid.test(id) || Object.keys(data).length !== 3) return reply(400);
  try {
    await writeMetric(request, slug, event, id);
    return reply(204);
  } catch {
    return reply(503);
  }
}
