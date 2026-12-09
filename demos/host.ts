import { SITE_DOMAIN } from '../shared/site.mjs';

const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1']);
const RESERVED_SUBDOMAINS = new Set(['www', 'validate']);

export const getDemoSlugFromHost = (hostname: string): string | null => {
  const normalized = hostname.trim().toLowerCase();
  if (LOCAL_HOSTNAMES.has(normalized)) {
    return null;
  }

  if (!normalized.endsWith(`.${SITE_DOMAIN}`)) {
    return null;
  }

  const subdomain = normalized.slice(0, -(SITE_DOMAIN.length + 1));
  if (subdomain.includes('.')) return null;
  if (RESERVED_SUBDOMAINS.has(subdomain)) {
    return null;
  }

  return subdomain || null;
};
