import { defineMdastPlugin, type MdastNode, type PluginFactoryContext } from 'satteri';

function youtubeId({ hostname, pathname, searchParams }: URL) {
  if (hostname === 'youtu.be') return pathname.slice(1);
  if (!['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(hostname)) return;
  if (pathname === '/watch') return searchParams.get('v');
  return /^\/(?:shorts|live)\/([^/]+)$/.exec(pathname)?.[1];
}

function parseEmbed(href: string) {
  const url = URL.parse(href);
  if (!url || url.protocol !== 'https:' || url.username || url.password || url.port) return;

  if (url.hostname === 'x.com' || url.hostname === 'twitter.com') {
    const match = /^\/(\w+\/status\/\d+)\/?$/.exec(url.pathname);
    if (!match) return;
    const link = `https://x.com/${match[1]}`;
    const conversation =
      url.searchParams.get('conversation') === 'none' ? ' data-conversation="none"' : '';
    return {
      script: 'https://platform.twitter.com/widgets.js',
      html: `<blockquote class="twitter-tweet" data-lang="ja" data-align="center" data-dnt="true"${conversation}><a href="${link}">${link}</a></blockquote>`,
    };
  }

  const id = youtubeId(url);
  if (!id || !/^[\w-]{11}$/.test(id)) return;
  return {
    html: `<iframe src="https://www.youtube-nocookie.com/embed/${id}" title="YouTube 動画" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`,
  };
}

type Paragraph = Extract<MdastNode, { type: 'paragraph' }>;

// 埋め込みに隣接する改行を除き、本文がある場合だけ段落を作る。
function textBetween(nodes: Paragraph['children'], start: number, end = nodes.length): Paragraph[] {
  const from = nodes[start]?.type === 'break' ? start + 1 : start;
  const to = nodes[end - 1]?.type === 'break' ? end - 1 : end;
  const children = nodes.slice(from, to);
  if (children.every((child) => child.type === 'text' && !child.value.trim())) return [];
  return [{ type: 'paragraph', children }];
}

export function embeds({ source }: PluginFactoryContext) {
  const lines = source.split('\n');
  const scripts = new Set<string>();

  return defineMdastPlugin({
    name: 'embeds',
    options: { position: true },
    paragraph(node, ctx) {
      const { children } = node;
      const matches = children.flatMap((child, index) => {
        if (child.type !== 'link') return [];
        // Markdown リンクや <URL> はリンクのまま残す。
        const line = child.position?.start.line;
        if (!line || lines[line - 1]?.trim() !== child.url) return [];
        const embed = parseEmbed(child.url);
        return embed ? [{ index, ...embed }] : [];
      });

      const [first] = matches;
      if (!first) return;
      const blocks: MdastNode[] = textBetween(children, 0, first.index);
      for (const [i, embed] of matches.entries()) {
        if (embed.script) scripts.add(embed.script);
        blocks.push({ type: 'html', value: embed.html });
        blocks.push(...textBetween(children, embed.index + 1, matches[i + 1]?.index));
      }
      ctx.replaceNode(node, blocks);
    },
    after(root, ctx) {
      for (const src of scripts) {
        ctx.appendChild(root, { type: 'html', value: `<script async src="${src}"></script>` });
      }
    },
  });
}
