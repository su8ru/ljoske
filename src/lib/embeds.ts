import { defineMdastPlugin } from 'satteri';

type Embed = { html: string; script?: string };

function twitter({ hostname, pathname, searchParams }: URL): Embed | undefined {
  if (hostname !== 'x.com' && hostname !== 'twitter.com') return;
  const match = /^\/(\w+\/status\/\d+)\/?$/.exec(pathname);
  if (!match) return;

  const link = `https://x.com/${match[1]}`;
  const conversation =
    searchParams.get('conversation') === 'none' ? ' data-conversation="none"' : '';
  return {
    script: 'https://platform.twitter.com/widgets.js',
    html: `<blockquote class="twitter-tweet" data-lang="ja" data-align="center" data-dnt="true"${conversation}><a href="${link}">${link}</a></blockquote>`,
  };
}

function youtubeId({ hostname, pathname, searchParams }: URL) {
  if (hostname === 'youtu.be') return pathname.slice(1);
  if (!['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(hostname)) return;
  if (pathname === '/watch') return searchParams.get('v');
  return /^\/(?:shorts|live)\/([^/]+)$/.exec(pathname)?.[1];
}

function youtube(url: URL): Embed | undefined {
  const id = youtubeId(url);
  if (!id || !/^[\w-]{11}$/.test(id)) return;
  return {
    html: `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube 動画" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`,
  };
}

export function embeds() {
  const scripts = new Set<string>();

  return defineMdastPlugin({
    name: 'embeds',
    options: { position: true },
    paragraph(node, ctx) {
      const [link] = node.children;
      if (node.children.length !== 1 || link?.type !== 'link') return;

      // <URL> や [リンク名](URL) では、リンクの開始位置と表示テキストの開始位置がずれる。
      if (link.position?.start.offset !== link.children[0]?.position?.start.offset) return;

      const url = URL.parse(link.url);
      if (!url || url.protocol !== 'https:' || url.username || url.password || url.port) return;
      const embed = twitter(url) ?? youtube(url);
      if (!embed) return;

      if (embed.script) scripts.add(embed.script);
      ctx.replaceNode(node, { type: 'html', value: embed.html });
    },
    after(root, ctx) {
      for (const src of scripts) {
        ctx.appendChild(root, { type: 'html', value: `<script async src="${src}"></script>` });
      }
    },
  });
}
