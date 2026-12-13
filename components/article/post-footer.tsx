import { Pencil } from "lucide-react";
import Link from "next/link";
import { EntryNo, TagLink } from "@/components/site/post-meta";
import { PostCover } from "@/components/site/post-cover";
import type { PostMeta } from "@/lib/content/posts";
import type { Dictionary, Locale } from "@/lib/i18n";
import { editUrl } from "@/lib/site";

interface Props {
  locale: Locale;
  post: PostMeta;
  newer: PostMeta | null;
  older: PostMeta | null;
  related: PostMeta[];
  t: Dictionary["post"];
}

function Card({ post, locale, label }: { post: PostMeta; locale: Locale; label: string }) {
  return (
    <li>
      <Link
        href={`/${locale}/posts/${post.slug}`}
        // No prefetch down here: each article's payload is 20 KB and up, and six links fetched six of them per page view.
        prefetch={false}
        className="group block h-full overflow-hidden rounded-md border border-border bg-panel transition-[border-color,translate] duration-200 hover:-translate-y-0.5 hover:border-foreground/30"
      >
        <span className="dot-grid grid place-items-center border-b border-border p-4">
          <PostCover slug={post.slug} no={post.no} className="max-w-[11rem] opacity-85 transition-[opacity,translate] duration-500 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </span>
        <span className="block p-4">
          <span className="label flex items-center gap-1.5">
            <EntryNo no={post.no} draft={post.draft} locale={locale} className="text-signal" />
            {label}
          </span>
          <span className="mt-1.5 block font-heading text-base leading-snug font-semibold text-balance decoration-signal decoration-1 underline-offset-4 group-hover:underline">
            {post.title}
          </span>
        </span>
      </Link>
    </li>
  );
}

export function PostFooter({ locale, post, newer, older, related, t }: Props) {
  // One row of three: the older and newer neighbours first, then related articles that are not already there.
  const next: { post: PostMeta; label: string }[] = [];
  if (older) next.push({ post: older, label: t.older });
  if (newer) next.push({ post: newer, label: t.newer });
  for (const p of related) if (next.length < 3 && !next.some((n) => n.post.slug === p.slug)) next.push({ post: p, label: "" });
  return (
    <footer className="mt-20 space-y-12 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <TagLink key={tag} tag={tag} locale={locale} />
          ))}
        </div>
        <a
          href={editUrl(post.slug, post.locale)}
          target="_blank"
          rel="noreferrer"
          className="tap flex min-h-6 items-center gap-1.5 text-sm text-muted-foreground hover:text-signal"
        >
          <Pencil className="size-3.5" aria-hidden />
          {t.edit}
        </a>
      </div>

      {next.length > 0 && (
        <nav aria-labelledby="keep-reading">
          <h2 id="keep-reading" className="label mb-4">
            {t.related}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {next.map(({ post: p, label }) => (
              <Card key={p.slug} post={p} locale={locale} label={label} />
            ))}
          </ul>
        </nav>
      )}
    </footer>
  );
}
