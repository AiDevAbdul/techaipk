'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { CalendarDays } from 'lucide-react';
import { Post } from '@/data/blogData';

type Props = {
  post: Post;
};

export default function AnimatedBlogPost({ post }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="group relative rounded-2xl border border-gray-200 dark:border-yellow-500 
                 bg-white dark:bg-[#111] p-6 md:p-8 shadow-sm 
                 hover:shadow-lg hover:shadow-yellow-100/20 dark:hover:shadow-yellow-900/30 
                 transition-all duration-500 max-w-3xl mx-auto"
    >
      {/* Post image */}
      <div className="relative w-full h-64 md:h-80 mb-6 overflow-hidden rounded-xl">
        <Image
          src={post.image}
          alt={post.title}
          fill
          priority
          className="object-cover rounded-xl group-hover:scale-105 transition-transform duration-700"
        />
      </div>

      {/* Post meta */}
      <div className="flex justify-between items-center mb-4 text-sm text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-black dark:text-yellow-400" />
          <span>{post.date}</span>
        </div>
      </div>

      {/* Title */}
      <h1
        className="text-3xl md:text-4xl font-bold mb-4 text-gray-900 dark:text-white 
                   group-hover:text-yellow-500 dark:group-hover:text-yellow-400 transition-colors duration-300"
      >
        {post.title}
      </h1>

      {/* Excerpt / Intro */}
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
        {post.excerpt}
      </p>

      {/* Tags */}
      <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-full bg-yellow-50 text-yellow-700 
                       dark:bg-yellow-900/30 dark:text-yellow-300 
                       px-3 py-1 text-xs font-medium shadow-sm transition-colors duration-300"
          >
            #{tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
