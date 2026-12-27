import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  Sparkles,
  Tag,
} from 'lucide-react';
import { BLOG_ARTICLES, BLOG_CATEGORIES, BlogArticle } from '../data/blogData';
import { BVG_OWNERSHIP_INFO } from '../data/bvgInfo';

interface BlogViewProps {
  onSelectArticle: (articleId: string) => void;
  onRequestCallback: (courseInterest?: string) => void;
}

export const BlogView: React.FC<BlogViewProps> = ({
  onSelectArticle,
  onRequestCallback,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q) ||
        article.keywords.some((kw) => kw.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const featuredArticle: BlogArticle | undefined =
    selectedCategory === 'All' && !searchQuery.trim()
      ? filteredArticles[0]
      : undefined;

  const gridArticles = featuredArticle
    ? filteredArticles.slice(1)
    : filteredArticles;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10 pb-24">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs font-bold text-white text-video-crisp flex items-center gap-2">
        <span>Home</span>
        <span aria-hidden="true">/</span>
        <span className="text-sky-200">Blog &amp; Career Guides</span>
      </nav>

      {/* Hero Header */}
      <section className="pastel-glass-hero metallic-sheen-card rounded-3xl p-7 sm:p-10 text-center space-y-5">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#BFD6F6] text-[11px] font-extrabold uppercase tracking-widest text-[#2B59B5]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{BLOG_ARTICLES.length} Original SEO Career Guides</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E428E] leading-tight">
          Insights for Builders, Creators &amp; Future Leaders
        </h1>

        <p className="text-sm sm:text-base text-[#456396] max-w-2xl mx-auto leading-relaxed">
          Practical guides across AI automation, software engineering, design, digital
          marketing, GST &amp; finance, entrepreneurship, and interview readiness — curated by
          Hridayam by Belvo.
        </p>

        {/* Search Input */}
        <div className="max-w-xl mx-auto relative">
          <Search className="w-4 h-4 text-[#3869C3] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by topic, skill, or keyword (e.g. AI, SEO, Resume, GST)..."
            aria-label="Search blog articles"
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl pastel-input text-sm font-medium"
          />
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          {BLOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
                  active ? 'metallic-btn-primary' : 'metallic-btn-ice'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Article Hero */}
      {featuredArticle && (
        <section className="pastel-glass-panel metallic-sheen-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0">
          <div className="lg:col-span-6 h-64 sm:h-80 lg:h-auto min-h-[280px] relative bg-[#DCEBFF]">
            <img
              src={featuredArticle.featuredImage}
              alt={featuredArticle.featuredImageAlt}
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#1E428E] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md">
              Featured Article
            </span>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-[#3869C3]">
                <span className="px-2.5 py-1 rounded-full bg-[#E8F1FD] border border-[#BFD6F6] text-[#1E428E]">
                  {featuredArticle.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {featuredArticle.displayDate}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredArticle.readTime}
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E428E] leading-snug">
                {featuredArticle.title}
              </h2>

              <p className="text-sm text-[#456396] leading-relaxed">
                {featuredArticle.excerpt}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {featuredArticle.keywords.slice(0, 4).map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/85 border border-[#D3E5FD] text-[10px] font-bold text-[#2B59B5]"
                  >
                    <Tag className="w-2.5 h-2.5" />
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#D3E5FD]">
              <div className="text-xs">
                <div className="font-extrabold text-[#132C63]">{featuredArticle.author}</div>
                <div className="text-[#5273A8]">{featuredArticle.authorRole}</div>
              </div>
              <button
                type="button"
                onClick={() => onSelectArticle(featuredArticle.id)}
                className="metallic-btn-primary px-6 py-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-2 cursor-pointer"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Results Count */}
      <div className="flex items-center justify-between px-1 text-xs font-bold text-white text-video-crisp">
        <span>
          Showing {filteredArticles.length}{' '}
          {filteredArticles.length === 1 ? 'article' : 'articles'}
          {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
        </span>
        {(selectedCategory !== 'All' || searchQuery.trim()) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="underline hover:text-sky-200 cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Article Grid */}
      {gridArticles.length === 0 && !featuredArticle ? (
        <div className="pastel-glass-panel rounded-3xl p-10 text-center space-y-3">
          <BookOpen className="w-10 h-10 text-[#2B59B5] mx-auto" />
          <h3 className="font-display text-xl font-extrabold text-[#1E428E]">
            No articles match your search
          </h3>
          <p className="text-sm text-[#456396]">
            Try a broader keyword such as &ldquo;AI&rdquo;, &ldquo;Design&rdquo;, &ldquo;SEO&rdquo;, or &ldquo;Resume&rdquo;.
          </p>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridArticles.map((article) => (
            <article
              key={article.id}
              className="pastel-glass-card metallic-sheen-card rounded-3xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="h-48 overflow-hidden relative bg-[#DCEBFF]">
                  <img
                    src={article.featuredImage}
                    alt={article.featuredImageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-[#BFD6F6] text-[10px] font-extrabold text-[#1E428E] shadow-xs">
                    {article.category}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] font-bold text-[#5273A8]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#2B59B5]" />
                      {article.displayDate}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#2B59B5]" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-extrabold text-[#1E428E] leading-snug line-clamp-2">
                    {article.title}
                  </h3>

                  <p className="text-xs text-[#456396] leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#D3E5FD]/80 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-[#5273A8] truncate">
                  {article.author}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectArticle(article.id)}
                  className="text-xs font-extrabold text-[#1E428E] hover:text-[#2B59B5] inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Bottom CTA Banner */}
      <section className="metallic-royal-banner rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-[10px] font-extrabold uppercase tracking-widest text-sky-200">
            {BVG_OWNERSHIP_INFO.ownershipStatement}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Want a personalized roadmap for your target career?
          </h2>
          <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
            Book a free 1-on-1 counseling call to align your background with the right
            practical cohort and portfolio plan.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onRequestCallback('Blog Career Roadmap Guidance')}
          className="px-6 py-3.5 rounded-2xl bg-white text-[#1E428E] hover:bg-[#EEF5FF] font-extrabold text-xs uppercase tracking-wider cursor-pointer shrink-0 shadow-md"
        >
          Talk to Career Advisor
        </button>
      </section>
    </div>
  );
};
