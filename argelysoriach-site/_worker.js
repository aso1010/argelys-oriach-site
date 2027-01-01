const migrated = new Map(Object.entries({
  "/mark.svg": "/mark.svg",
  "/schema.json": "/schema.json",
  "/": "/",
  "/index.html": "/",
  "/schema/website.json": "/schema/website.json",
  "/schema/works.json": "/schema/works.json",
  "/schema/person.json": "/schema/person.json",
  "/schema/deployments.json": "/schema/deployments.json",
  "/schema/organizations.json": "/schema/organizations.json",
  "/universe.json": "/universe.json",
  "/universe-node.js": "/universe-node.js",
  "/universe-api/": "/universe-api/",
  "/universe-api/index.html": "/universe-api/",
  "/universe-api": "/universe-api/",
  "/robots.txt": "/robots.txt",
  "/sitemap.xml": "/sitemap.xml",
  "/llms.txt": "/llms.txt",
  "/schema/": "/schema/",
  "/schema/index.html": "/schema/",
  "/schema": "/schema/",
  "/terms/": "/terms/",
  "/terms/index.html": "/terms/",
  "/terms": "/terms/",
  "/privacy/": "/privacy/",
  "/privacy/index.html": "/privacy/",
  "/privacy": "/privacy/",
  "/catalogue-001/": "/catalogue-001/",
  "/catalogue-001/index.html": "/catalogue-001/",
  "/catalogue-001": "/catalogue-001/",
  "/catalogue-002/": "/catalogue-002/",
  "/catalogue-002/index.html": "/catalogue-002/",
  "/catalogue-002": "/catalogue-002/",
  "/home": "/",
  "/intake": "/#intake",
  "/intake/": "/#intake",
  "/practice": "/#systems",
  "/practice/": "/#systems",
  "/schema/biography.json": "https://argelysoriach.com/schema/biography.json"
}));

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.hostname === 'argelysoriach.com' || url.hostname === 'www.argelysoriach.com') {
      if (url.protocol !== 'https:' || url.hostname !== 'argelysoriach.com') {
        url.protocol = 'https:';
        url.host = 'argelysoriach.com';
        return new Response(null, { status: 301, headers: { Location: url.href, 'Cache-Control': 'no-store' } });
      }
      // The existing Pages custom domain serves the personal Worker through a service binding.
      if (!env.PERSONAL_SITE) return new Response('Personal site temporarily unavailable.', { status: 503, headers: { 'Retry-After': '60', 'Cache-Control': 'no-store' } });
      return env.PERSONAL_SITE.fetch(request);
    }

    if (migrated.has(url.pathname)) {
      const to = new URL(migrated.get(url.pathname), 'https://carryingcapacity.net/');
      to.search = url.search;
      return Response.redirect(to.href, 301);
    }

    const personalPages = new Set(["beauty-salon", "cv", "portfolio", "archive", "ethos", "nothing-artist", "matter-and-body-architecture", "mad-matter", "sovereignty", "banana-republic", "community-presentation"]);
    const firstSegment = url.pathname.split('/')[1];
    if (personalPages.has(firstSegment) || firstSegment === 'beauty-supply') {
      const destination = new URL(url.href);
      destination.protocol = 'https:';
      destination.host = 'argelysoriach.com';
      if (firstSegment === 'beauty-supply') destination.pathname = '/beauty-salon/';
      return new Response(null, { status: 301, headers: { Location: destination.href } });
    }
    if (url.pathname.startsWith('/this-is-not-a-love-story-yankees')) {
      return Response.redirect('https://thisisnotalovestory.net/', 301);
    }

    const personal = { '/about': 'bio', '/about/': 'bio' };
    if (personal[url.pathname]) {
      const destination = new URL('https://argelysoriach.com/');
      destination.search = url.search;
      destination.hash = personal[url.pathname];
      return new Response(null, { status: 301, headers: { Location: destination.href } });
    }
    if (url.pathname === '/biography' || url.pathname.startsWith('/biography/')) {
      const destination = new URL('https://argelysoriach.com/');
      destination.search = url.search;
      destination.hash = 'bio';
      return new Response(null, { status: 301, headers: { Location: destination.href } });
    }

    return env.ASSETS.fetch(request);
  },
};