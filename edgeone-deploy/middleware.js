const alias = "/products/bq-lq02503";

export const config = {
  matcher: ["^/products/bq-lq02503$"],
};

export function middleware({ request, next }) {
  if (request.method !== "GET" && request.method !== "HEAD") return next();

  const url = new URL(request.url);
  if (url.origin !== "https://www.beiqiang.online" || url.pathname !== alias) return next();

  url.pathname += "/";
  return new Response(null, {
    status: 302,
    headers: { Location: url.href, "Cache-Control": "no-store" },
  });
}
