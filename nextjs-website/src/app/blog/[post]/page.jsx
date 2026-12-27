import PageHero from "@/components/layout/PageHero";
import Section from "@/components/layout/Section";
import Button from "@/components/ui/Button";
import Img from "@/components/ui/Img";
import Reveal from "@/components/ui/Reveal";
import { posts } from "@/data/posts";
import { pageInfo } from "@/lib/metadata";

const findPost = async (params) => {
  const { post: slug } = await params;
  return posts.find((post) => post.slug === slug);
};

// Every post in src/data/posts.js gets its own page. Other addresses show the "not found" page.
export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ post: slug }));

export async function generateMetadata({ params }) {
  const { title, description } = await findPost(params);
  return pageInfo(title, description);
}

export default async function PostPage({ params }) {
  const { category, date, time, title, text, image, imageText, parts } = await findPost(params);
  return (
    <article>
      <PageHero
        align="left"
        bottom="lg:pb-28"
        clear={0.9}
        title={title}
        text={text}
        textClass="type-lead"
        top={
          <div className="flex items-center gap-3 type-small text-frost">
            <span className="rounded-full bg-white px-3 py-1.25 type-mono text-ink frame">{category}</span>
            <span>{date}</span>
            <span>{time}</span>
          </div>
        }
      />
      <Section id="content" space="first" width="max-w-190" className="items-start gap-9 md:gap-10">
        <Img
          src={`/images/${image}`}
          alt={imageText}
          sizes="(min-width: 810px) 760px, 92vw"
          priority
          className="h-55 w-full rounded-[20px] object-cover md:h-100"
        />
        <Reveal y={18} className="flex flex-col gap-5 text-[#666666]">
          {parts.map((part) => (
            <section key={part.title} className="flex flex-col gap-5">
              <h2 className="type-h3">{part.title}</h2>
              {part.paragraphs.map((paragraph) => (
                <p key={paragraph} className="type-lead">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </Reveal>
        <Reveal y={14} delay={0.07}>
          <Button href="/blog">Back to the blog</Button>
        </Reveal>
      </Section>
    </article>
  );
}
