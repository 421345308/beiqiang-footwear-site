/* global pageAliases */
// The static export prepends the exact set of successfully rendered page paths.
export function middleware({ request, next }) {
  if (request.method !== "GET" && request.method !== "HEAD") return next();
  const { origin, pathname, search } = new URL(request.url);
  if (!pageAliases.has(pathname)) return next();
  return new Response(null, {
    status: 301,
    headers: { Location: origin + pathname + "/" + search },
  });
}
