/* global pageAliases */
// The static export prepends the exact set of successfully rendered page paths.
export const config = {
  matcher: [
    "/((?!api/|assets/|catalog/|catalog-web/|catalog-thumbs/|factory/|factory-web/|factory-video-stills/|videos/|downloads/|brand/|fonts/|favicon\\.ico|robots\\.txt|sitemap\\.xml|llms\\.txt|release\\.json).*)",
  ],
};

export function middleware({ request, next }) {
  if (request.method !== "GET" && request.method !== "HEAD") return next();
  const { origin, pathname, search } = new URL(request.url);
  if (pathname.endsWith(".rsc")) {
    return new Response(null, {
      status: 404,
      headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
    });
  }
  if (!pageAliases.has(pathname)) return next();
  return new Response(null, {
    status: 301,
    headers: { Location: origin + pathname + "/" + search },
  });
}
