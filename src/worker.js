// ruby-james.com: serve the static site from ./public, and send any
// other hostname (e.g. www.ruby-james.com) to https://ruby-james.com.
const CANONICAL = 'ruby-james.com';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname !== CANONICAL) {
      url.hostname = CANONICAL;
      url.protocol = 'https:';
      url.port = '';
      return Response.redirect(url.toString(), 301);
    }
    return env.ASSETS.fetch(request);
  },
};
