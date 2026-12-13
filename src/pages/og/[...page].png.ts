import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from 'astro';

import { getPosts } from '@/lib/content';
import { renderOgp } from '@/lib/ogp';

export const getStaticPaths = (async () => {
  const posts = await getPosts();
  return [
    { params: { page: 'site' }, props: { title: undefined } },
    ...posts.map(({ id, data }) => ({
      params: { page: `posts/${id}` },
      props: { title: data.title },
    })),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = async ({ props }) =>
  new Response(await renderOgp(props.title), { headers: { 'Content-Type': 'image/png' } });
