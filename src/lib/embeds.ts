import { defineMdastPlugin, type MdastNode, type PluginFactoryContext } from 'satteri';

function parseEmbed(href: string) {
  const url = URL.parse(href);
  if (!url || url.protocol !== 'https:' || url.username || url.password || url.port) return;

  const { hostname, pathname, searchParams } = url;
  if (hostname === 'x.com' || hostname === 'twitter.com') {
    const match = /^\/([A-Za-z0-9_]+\/status\/\d+)\/?$/.exec(pathname);
    if (!match) return;
    const link = `https://x.com/${match[1]}`;
    const conversation =
      searchParams.get('conversation') === 'none' ? ' data-conversation="none"' : '';
    return {
      twitter: true,
      html: `<blockquote class="twitter-tweet" data-lang="ja" data-align="center" data-dnt="true"${conversation}><a href="${link}">${link}</a></blockquote>`,
    };
  }

  let id;
  if (hostname === 'youtu.be') {
    id = pathname.slice(1);
  } else if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(hostname)) {
    id =
      pathname === '/watch'
        ? searchParams.get('v')
        : /^\/(?:shorts|live)\/([^/]+)$/.exec(pathname)?.[1];
  }
  if (!id || !/^[\w-]{11}$/.test(id)) return;
  return {
    twitter: false,
    html: `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube 動画" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`,
  };
}

export function embeds({ source }: PluginFactoryContext) {
  const lines = source.split('\n');
  let hasTweet = false;

  return defineMdastPlugin({
    name: 'embeds',
    options: { position: true },
    paragraph(node, ctx) {
      const blocks: MdastNode[] = [];
      let start = 0;

      // 空行がなければ前後の本文も同じ段落に入る。埋め込みの前後で段落を分ける。
      function addParagraph(end: number) {
        const children = node.children.slice(start, end);
        if (children[0]?.type === 'break') children.shift();
        if (children.at(-1)?.type === 'break') children.pop();
        if (children.some((child) => child.type !== 'text' || child.value.trim())) {
          blocks.push({ type: 'paragraph', children });
        }
      }

      for (const [index, child] of node.children.entries()) {
        if (child.type !== 'link') continue;

        // Markdown リンクや <URL> はリンクのまま残す。
        const line = child.position?.start.line;
        if (!line || lines[line - 1]?.trim() !== child.url) continue;

        const embed = parseEmbed(child.url);
        if (!embed) continue;
        hasTweet ||= embed.twitter;
        addParagraph(index);
        blocks.push({ type: 'html', value: embed.html });
        start = index + 1;
      }
      if (!blocks.length) return;
      addParagraph(node.children.length);
      ctx.replaceNode(node, blocks);
    },
    after(root, ctx) {
      if (hasTweet) {
        ctx.appendChild(root, {
          type: 'html',
          value: '<script async src="https://platform.twitter.com/widgets.js"></script>',
        });
      }
    },
  });
}
