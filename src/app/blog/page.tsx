'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { blogPosts } from '@/data/blogData'; // <- your blog data array

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

const BlogPage = () => {
  return (
    <section className="py-20 sm:py-32 border-t border-default bg-surface transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            Insights & Updates
          </p>
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[var(--text-color)] sm:text-5xl">
            Latest Blog Articles
          </h1>
        </motion.div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col overflow-hidden rounded-xl border border-[var(--accent-color)]/20 bg-[var(--card-bg)] shadow-sm hover:shadow-glow transition-all duration-500"
            >
              {/* Blog Image */}
              <div className="relative w-full h-56 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Blog Content */}
              <div className="flex flex-col flex-grow p-6">
                <div className="flex items-center text-sm text-muted mb-3">
                  <CalendarDays className="w-4 h-4 mr-2 text-[var(--accent-color)]" />
                  {post.date}
                </div>

                <h3 className="text-xl font-bold text-[var(--text-color)] mb-2">
                  {post.title}
                </h3>

                <p className="text-muted flex-grow mb-4">
                  {post.excerpt}
                </p>

                {/* Tags */}
                {post.tags && (
                  <div className="mt-auto flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center rounded-full bg-[var(--accent-color)]/10 px-3 py-1 text-xs font-medium text-[var(--accent-color)] border border-[var(--accent-color)]/30"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Read More Button */}
                <div className="flex justify-end mt-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-2 text-[var(--accent-color)] hover:underline font-medium group"
                  >
                    Read More
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPage;
