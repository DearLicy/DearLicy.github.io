const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path: string) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}` || '/';
}

export function siteAsset(path: string) {
  return sitePath(path);
}
