// Send every visitor to https://ruby-james.com.
// Any other hostname (ruby-james.pages.dev, preview links, www) gets a permanent redirect.
const CANONICAL = 'ruby-james.com';

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname !== CANONICAL) {
    url.hostname = CANONICAL;
    url.protocol = 'https:';
    url.port = '';
    return Response.redirect(url.toString(), 301);
  }
  return next();
}
