import AnimatedBlogPost from './AnimatedBlogPost';
import { blogPosts } from '@/data/blogData';
import { notFound } from 'next/navigation';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = blogPosts.find((p) => p.slug === resolvedParams.slug);
  if (!post) return notFound();

  return (
    <div className="py-16 px-4 md:px-8">
      <AnimatedBlogPost post={post} />
    </div>
  );
}