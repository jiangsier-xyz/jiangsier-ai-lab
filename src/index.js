// Sections with pages under public/<section>/ get a trailing-slash 301.
const SECTIONS = [
  'muse',
  'blender',
  'happy',
  'agents-knowledge',
  'voice-call',
  'k8s-desktop',
  'cftunnel',
];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (url.hostname === 'langauto.tech') {
      const destination = new URL('https://lab.langauto.tech');
      destination.pathname = pathname;
      destination.search = url.search;
      return Response.redirect(destination.toString(), 302);
    }

    if (pathname === '/') {
      return env.ASSETS.fetch(new Request(new URL('/portal/', url), request));
    }

    const section = pathname.slice(1);
    if (SECTIONS.includes(section)) {
      url.pathname = `/${section}/`;
      return Response.redirect(url.toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};