'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { CalendarDays, ArrowRight } from 'lucide-react';
import { Post } from '@/data/blogData';

type BlogCardProps = {
  post: Post;
  index: number;
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const BlogCard = ({ post, index }: BlogCardProps) => {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group rounded-xl border border-[var(--border-color)] overflow-hidden bg-[var(--card-bg)] 
                 shadow-sm hover:shadow-lg transition-all duration-300"
    >
      {/* ✅ Blog Thumbnail */}
      <div className="relative w-full h-56 overflow-hidden">
        <Image
          src={post.image || 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f'}
          alt={post.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* ✅ Blog Content */}
      <div className="p-6 flex flex-col justify-between h-full">
        <div>
          <div className="flex items-center text-sm text-muted mb-2">
            <CalendarDays className="w-4 h-4 mr-1 text-[var(--accent-color)]" />
            {post.date}
          </div>

          <h3 className="text-xl font-semibold mb-2 text-[var(--text-color)] group-hover:text-[var(--accent-color)] transition-colors">
            {post.title}
          </h3>

          <p className="text-muted text-sm line-clamp-3">{post.excerpt}</p>
        </div>

        <div className="mt-4">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center text-[var(--accent-color)] font-medium text-sm hover:underline"
          >
            Read More
            <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default BlogCard;
