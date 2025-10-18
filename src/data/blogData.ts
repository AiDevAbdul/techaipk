// src/data/blogData.ts

import { LucideIcon } from 'lucide-react';

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  iconName: string;
  tags: string[];
  image: string;
};

export const iconMap: Record<string, LucideIcon> = {
  // Example:
  // lineChart: LineChart,
  // code: Code,
};

export const blogPosts: Post[] = [
  {
    slug: 'ai-marketing-automation',
    title: 'AI Marketing Automation',
    excerpt:
      'How AI tools are transforming content strategy, campaign personalization, and analytics.',
    date: 'October 10, 2025',
    iconName: 'code',
    tags: ['AI', 'Automation', 'Marketing'],
    image:
      'https://images.unsplash.com/photo-1526378722484-cc2b217ad3a6?auto=format&fit=crop&w=800&q=80',
  },
  {
    slug: 'n8n-chatgpt-integration',
    title: 'n8n + ChatGPT Integration',
    excerpt:
      'Learn how to build automated workflows that combine ChatGPT and n8n for smarter task management.',
    date: 'October 5, 2025',
    iconName: 'lineChart',
    tags: ['n8n', 'ChatGPT', 'Integration'],
    image:
      'https://images.unsplash.com/photo-1581090700227-1e37b190418e?auto=format&fit=crop&w=800&q=80',
  },
];
