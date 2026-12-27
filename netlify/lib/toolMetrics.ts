import { connectLambda, getStore } from '@netlify/blobs';
import { randomUUID } from 'node:crypto';
import { toolSlugs } from '../../shared/toolIndex.mjs';
import { SITE_URL } from '../../shared/site.mjs';

export function allowedTool(request: any, slug: unknown): slug is string {
  return request.headers?.origin === SITE_URL && typeof slug === 'string' &&
    Object.values(toolSlugs).includes(slug);
}

export async function writeMetric(request: any, slug: string, event: 'visit' | 'click' | 'lead', id: string) {
  const day = new Date().toLocaleDateString('sv-SE', {timeZone: 'Europe/Istanbul'});
  connectLambda(request);
  await getStore('agens-tools-v1').set([day, slug, event, id].join('/'), '1');
}

// Only call after the studio notification has been accepted by the mail service.
export async function recordLead(request: any, slug: unknown) {
  if (!allowedTool(request, slug)) return;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      writeMetric(request, slug, 'lead', randomUUID()),
      new Promise((_, reject) => { timer = setTimeout(reject, 1800); })
    ]);
  } catch {
    console.warn('Tool lead metric unavailable');
  } finally {
    clearTimeout(timer);
  }
}
