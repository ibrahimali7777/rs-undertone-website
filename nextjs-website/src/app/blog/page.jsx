import PostCard from "@/components/blog/PostCard";
import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import Reveal from "@/components/ui/Reveal";
import { posts } from "@/data/posts";
import { pageInfo } from "@/lib/metadata";

export const metadata = pageInfo(
  "Blog | Guides and ideas on meeting notes from RS",
  "Guides, product thinking and opinions on meeting notes, recording consent and working with AI, written by people who sit in a lot of meetings.",
);

export default function BlogPage() {
  const [latest, ...others] = posts;
  return (
    <>
      <PageHero
        label="Blog"
        title="Notes on meetings, from people who sit in many."
        text="Guides, product thinking and the occasional opinion, from the people who build RS."
      />
      <Section id="content" space="first" className="gap-9 md:gap-8">
        <PostCard post={latest} size="large" />
        <div className="flex flex-col gap-1.5 pt-4 md:flex-row md:items-end md:justify-between">
          <Reveal as="h2" y={18} delay={0.07} className="type-h3">
            More from the blog
          </Reveal>
          <Reveal as="p" y={18} delay={0.16} className="type-small text-balance text-body">
            Notes on meetings, privacy and how we build.
          </Reveal>
        </div>
        <div className="flex flex-col gap-5">
          <div className="grid auto-rows-fr gap-5 md:grid-cols-2">
            {others.slice(0, 2).map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="grid auto-rows-fr gap-5 lg:grid-cols-3">
            {others.slice(2).map((post) => (
              <PostCard key={post.slug} post={post} size="small" />
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
