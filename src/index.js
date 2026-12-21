// Mirrors the nginx routing of research.tongyi.cn for the static sections.
// Add a section here when its pages are placed under public/<section>/.
const SECTIONS = [
  'muse',
  'blender',
  'happy',
  'agents-knowledge',
  'voice-call',
  'qwen-report-202612',
];

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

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