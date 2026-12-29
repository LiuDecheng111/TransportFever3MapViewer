// Build-time hosting settings, replaced by vite.config.ts `define`.
// The default build (Node / Cloudflare) serves from the site root and has a full API.
declare const __TF3_BASE__: string | undefined;
declare const __TF3_STATIC_HOST__: boolean | undefined;

/** Site base path, always with a trailing slash, e.g. '/' or '/TransportFever3MapViewer/'. */
export const APP_BASE: string = typeof __TF3_BASE__ === 'string' && __TF3_BASE__.startsWith('/')
  ? (__TF3_BASE__.endsWith('/') ? __TF3_BASE__ : __TF3_BASE__ + '/')
  : '/';

/** True for a static-only deployment (GitHub Pages): no /api, so community and publishing are unavailable. */
export const STATIC_HOST: boolean = typeof __TF3_STATIC_HOST__ === 'boolean' && __TF3_STATIC_HOST__;

/** Prefix a site-absolute path ('/assets/x') with the base. Already-prefixed and external URLs pass through. */
export function withBase(path: string): string {
  if (APP_BASE === '/' || !path.startsWith('/') || path.startsWith(APP_BASE)) return path;
  return APP_BASE + path.slice(1);
}

/** Remove the base from a location.pathname, yielding the app route ('/', '/local', '/m/abc', ...). */
export function stripBase(pathname: string): string {
  if (APP_BASE === '/') return pathname || '/';
  const root = APP_BASE.slice(0, -1);
  if (pathname === root || pathname === '') return '/';
  if (pathname.startsWith(APP_BASE)) return pathname.slice(root.length);
  return pathname;
}
