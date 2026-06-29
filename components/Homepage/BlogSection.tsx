'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
}

const POSTS: BlogPost[] = [
  {
    slug: 'five-swahili-greetings',
    category: 'Vocabulary',
    title: '5 Swahili Greetings Every Child Should Know',
    excerpt: 'Start every conversation with confidence — the everyday greetings Kenyan kids use with family and friends.',
    date: 'June 2026',
  },
  {
    slug: 'keeping-kids-motivated',
    category: 'Parenting',
    title: 'How To Keep Kids Motivated Between Lessons',
    excerpt: 'Simple, screen-light habits that turn one weekly lesson into daily Swahili practice at home.',
    date: 'May 2026',
  },
  {
    slug: 'celebrating-kenyan-culture',
    category: 'Culture',
    title: 'Celebrating Kenyan Culture At Home',
    excerpt: 'Songs, foods, and small traditions that help diaspora children feel close to Kenya, wherever they live.',
    date: 'May 2026',
  },
];

// Simple variants - NO transition inside
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const BlogSection = () => (
  <section className="bg-white py-24 lg:py-36">
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 lg:mb-16">
        <div className="max-w-2xl">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0 }}
            className="text-[#004AAD] font-semibold text-sm tracking-widest uppercase mb-4"
          >
            Latest news & tips
          </motion.p>
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-[#0F172A] font-extrabold leading-tight tracking-tight"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.25rem)' }}
          >
            DISCOVER OUR LATEST
            <br />
            <span className="text-[#004AAD]">TIPS & STORIES.</span>
          </motion.h2>
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.16 }}
        >
          <Link href="/blog" className="inline-flex items-center gap-2 text-[#004AAD] font-semibold text-base hover:underline underline-offset-4">
            View All Posts
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M8 3l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {POSTS.map((post, index) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: index * 0.1 }}
            className="group rounded-3xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-300"
          >
            <Link href={`/blog/${post.slug}`} className="block">
              <div className="relative aspect-[16/10] bg-[#F8FAFC]">
                <Image
                  src="/coach-poster.jpg"
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-white text-[#004AAD] text-xs font-bold uppercase tracking-wide px-3 py-1.5 rounded-full">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <p className="text-slate-400 text-xs font-medium mb-2">{post.date}</p>
                <h3 className="text-[#0F172A] font-extrabold text-lg leading-snug mb-3 group-hover:text-[#004AAD] transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                <span className="inline-flex items-center gap-2 text-[#004AAD] font-semibold text-sm">
                  Read more
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);