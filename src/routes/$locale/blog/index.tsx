import { createFileRoute, Link } from "@tanstack/react-router";
import { CodeTitle } from "@/components/Typewriter";
import { pageMeta } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { getPosts } from "@/data/blog";
import { Clock, Tags } from "lucide-react";
import { getT, useI18n, normalizeLocale } from "@/i18n";

export const Route = createFileRoute("/$locale/blog/")({
  head: ({ params }) => {
    const locale = normalizeLocale(params.locale);
    return {
      ...pageMeta({
        title: getT(locale).meta.blogTitle,
        description: getT(locale).meta.blogDescription,
        path: "/blog",
        locale,
      }),
    };
  },
  component: BlogIndex,
});

function BlogIndex() {
  const { locale, t } = useI18n();
  const posts = getPosts(locale);

  return (
    <div>
      <CodeTitle fn={t.blogIndex.fn} text={t.blogIndex.title} comment={t.blogIndex.comment} />
      <div className="space-y-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-glow sm:p-8"
          >
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
              <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
              <span className="flex items-center gap-1">
                <Clock size={12} /> {post.readingMinutes} {t.home.min}
              </span>
              <span className="flex items-center gap-1">
                <Tags size={12} /> {post.tags.join(", ")}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-bold leading-snug">
              <Link
                to="/$locale/blog/$slug"
                params={{ locale, slug: post.slug }}
                className="transition-colors group-hover:text-primary"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 max-w-3xl text-muted-foreground">{post.excerpt}</p>
            <Link
              to="/$locale/blog/$slug"
              params={{ locale, slug: post.slug }}
              className="mt-5 inline-block font-mono text-sm font-semibold text-primary"
            >
              {t.blogIndex.readPost}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
