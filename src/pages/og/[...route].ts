import { OGImageRoute } from "astro-og-canvas";
import { SITE } from "@/constants/site";
import { getPublishedPosts } from "@/lib/posts";

const posts = await getPublishedPosts();

const pages: Record<string, { title: string; description: string }> =
  Object.fromEntries([
    ["default", { title: SITE.name, description: SITE.description }],
    ...posts.map((post) => [
      `blog/${post.id}`,
      { title: post.data.title, description: post.data.description },
    ]),
  ]);

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    padding: 80,
    bgGradient: [
      [12, 12, 12],
      [26, 26, 26],
    ],
    border: { color: [139, 92, 246], width: 24, side: "inline-start" },
    font: {
      title: { color: [247, 247, 247], size: 64 },
      description: { color: [161, 161, 161], size: 30 },
    },
  }),
});
