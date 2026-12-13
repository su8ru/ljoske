function serviceName(hostname: string) {
  if (hostname === 'github.com') return 'GitHub';
  if (hostname === 'store.steampowered.com') return 'Steam';
  return 'Website';
}

export function getWorkLinks(urls: string[]) {
  const links = urls.map((href) => {
    const url = new URL(href);
    return { href, url, service: serviceName(url.hostname) };
  });
  return links.map(({ href, url, service }) => {
    const others = links.filter((link) => link.service === service && link.href !== href);
    if (!others.length) return { href, label: service };

    const sameHost = others.some((link) => link.url.hostname === url.hostname);
    const destination = sameHost ? url.pathname.split('/').filter(Boolean).at(-1) : url.hostname;
    return { href, label: `${service} (${destination ?? url.hostname})` };
  });
}
