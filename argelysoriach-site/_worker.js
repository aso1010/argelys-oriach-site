const CANONICAL_HOST = 'angelventures.biz';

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

    if (url.pathname === '/schema/biography.json') return Response.redirect('https://argelysoriach.com/schema/biography.json', 301);
    if (url.pathname === '/intake' || url.pathname === '/intake/') {
      return Response.redirect('https://angelventures.biz/' + url.search + '#intake', 301);
    }
    const personal = { '/about': 'bio', '/about/': 'bio' };
    if (personal[url.pathname]) {
      const destination = new URL('https://argelysoriach.com/');
      destination.search = url.search;
      destination.hash = personal[url.pathname];
      return new Response(null, { status: 301, headers: { Location: destination.href } });
    }
    if (url.pathname === '/practice' || url.pathname === '/practice/') {
      return new Response(null, { status: 301, headers: { Location: 'https://angelventures.biz/#portfolio' } });
    }

    if (url.pathname === '/biography' || url.pathname.startsWith('/biography/')) {
      const destination = new URL('https://argelysoriach.com/');
      destination.search = url.search;
      destination.hash = 'bio';
      return new Response(null, { status: 301, headers: { Location: destination.href } });
    }

    const redirectPath = url.pathname === '/beauty-supply'
      ? '/beauty-salon/'
      : url.pathname === '/home' ? '/' : null;

    if (url.protocol !== 'https:' || url.host !== CANONICAL_HOST || redirectPath !== null) {
      url.protocol = 'https:';
      url.host = CANONICAL_HOST;
      if (redirectPath !== null) url.pathname = redirectPath;
      return new Response(null, {
        status: 301,
        headers: { Location: url.href },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
