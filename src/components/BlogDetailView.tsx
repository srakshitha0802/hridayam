import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Link2,
  Tag,
  User,
} from 'lucide-react';
import { BLOG_ARTICLES } from '../data/blogData';
import { BVG_OWNERSHIP_INFO } from '../data/bvgInfo';
import { AppView } from '../types';

interface BlogDetailViewProps {
  articleId: string;
  onBack: () => void;
  onSelectArticle: (articleId: string) => void;
  onNavigate: (view: AppView) => void;
  onSelectCourse: (courseId: string) => void;
}

export const BlogDetailView: React.FC<BlogDetailViewProps> = ({
  articleId,
  onBack,
  onSelectArticle,
  onNavigate,
  onSelectCourse,
}) => {
  const [copied, setCopied] = useState(false);

  const article = useMemo(
    () => BLOG_ARTICLES.find((a) => a.id === articleId) || BLOG_ARTICLES[0],
    [articleId]
  );

  const relatedArticles = useMemo(() => {
    const sameCategory = BLOG_ARTICLES.filter(
      (a) => a.id !== article.id && a.category === article.category
    );
    const others = BLOG_ARTICLES.filter(
      (a) => a.id !== article.id && a.category !== article.category
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [article]);

  const handleCopyShareLink = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?view=blog-detail&article=${encodeURIComponent(article.slug)}`;
    navigator.clipboard?.writeText(shareUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 pb-24">
      {/* Top Navigation & Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="metallic-btn-ice px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Articles</span>
        </button>

        <button
          type="button"
          onClick={handleCopyShareLink}
          className="metallic-btn-ice px-4 py-2 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Link2 className="w-3.5 h-3.5 text-[#2B59B5]" />
              <span>Copy Share Link</span>
            </>
          )}
        </button>
      </div>

      {/* Main Article Container */}
      <article className="pastel-glass-panel rounded-3xl overflow-hidden shadow-xl">
        {/* Featured Hero Image */}
        <div className="h-64 sm:h-80 lg:h-[380px] relative bg-[#DCEBFF]">
          <img
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1B3D]/70 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-white text-[#1E428E] text-[11px] font-extrabold shadow-sm">
              {article.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#1E428E]/90 text-white text-[11px] font-bold inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {article.readTime}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          {/* Article Header */}
          <header className="space-y-4 border-b border-[#D3E5FD] pb-6">
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E428E] leading-tight">
              {article.title}
            </h1>

            <p className="text-sm sm:text-base text-[#365486] leading-relaxed font-medium">
              {article.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#5273A8] pt-1">
              <span className="inline-flex items-center gap-1.5 text-[#132C63]">
                <User className="w-3.5 h-3.5 text-[#2B59B5]" />
                {article.author} ({article.authorRole})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#2B59B5]" />
                Published {article.displayDate}
              </span>
            </div>
          </header>

          {/* Table of Contents */}
          <nav
            aria-label="Article table of contents"
            className="bg-white/80 border border-[#D3E5FD] rounded-2xl p-5 space-y-2"
          >
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#3869C3]">
              In This Guide
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm font-bold text-[#1E428E]">
              {article.sections.map((section, idx) => (
                <li key={section.heading}>
                  <a
                    href={`#section-${idx}`}
                    className="hover:text-[#2B59B5] hover:underline transition-colors"
                  >
                    {idx + 1}. {section.heading}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Body Sections */}
          <div className="space-y-8">
            {article.sections.map((section, idx) => (
              <section key={section.heading} id={`section-${idx}`} className="space-y-3 scroll-mt-24">
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E428E]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-sm sm:text-[15px] text-[#233961] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pt-1 pl-1">
                    {section.bullets.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#1E3563] leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#2B59B5] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.callout && (
                  <div className="p-4 rounded-2xl bg-[#EEF5FF] border-l-4 border-[#2B59B5] text-xs sm:text-sm font-semibold text-[#1E428E]">
                    {section.callout}
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Key Takeaways */}
          <section className="p-6 rounded-2xl bg-gradient-to-br from-[#EEF5FF] to-[#F4F0FF] border border-[#BFD6F6] space-y-3">
            <h2 className="font-display text-lg font-extrabold text-[#1E428E]">
              Key Takeaways
            </h2>
            <ul className="space-y-2">
              {article.keyTakeaways.map((takeaway) => (
                <li
                  key={takeaway}
                  className="flex items-start gap-2.5 text-sm font-semibold text-[#132C63]"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{takeaway}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Relevant Internal Links */}
          <section className="space-y-3 pt-2">
            <h2 className="font-display text-lg font-extrabold text-[#1E428E]">
              Continue Exploring on Hridayam
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {article.internalLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    if (link.courseId) {
                      onSelectCourse(link.courseId);
                    } else {
                      onNavigate(link.view);
                    }
                  }}
                  className="metallic-btn-ice px-4 py-2.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </section>

          {/* SEO Keywords & Ownership Footnote */}
          <footer className="pt-5 border-t border-[#D3E5FD] space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold text-[#5273A8] inline-flex items-center gap-1">
                <Tag className="w-3 h-3" /> Topics:
              </span>
              {article.keywords.map((kw) => (
                <span
                  key={kw}
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#D3E5FD] text-[11px] font-bold text-[#2B59B5]"
                >
                  {kw}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-[#5273A8]">
              {BVG_OWNERSHIP_INFO.ownershipStatement} Visit{' '}
              <a
                href={BVG_OWNERSHIP_INFO.officialWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#1E428E] underline hover:text-[#2B59B5]"
              >
                {BVG_OWNERSHIP_INFO.officialWebsiteLabel}
              </a>
              .
            </p>
          </footer>
        </div>
      </article>

      {/* Related Articles */}
      <section className="space-y-4">
        <h2 className="font-display text-2xl font-extrabold text-white text-video-crisp">
          Related Articles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {relatedArticles.map((related) => (
            <button
              key={related.id}
              type="button"
              onClick={() => onSelectArticle(related.id)}
              className="pastel-glass-card rounded-2xl p-5 text-left flex flex-col justify-between gap-3 cursor-pointer"
            >
              <div className="space-y-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#2B59B5]">
                  {related.category} · {related.readTime}
                </span>
                <h3 className="font-display text-base font-extrabold text-[#1E428E] leading-snug line-clamp-2">
                  {related.title}
                </h3>
              </div>
              <span className="text-xs font-extrabold text-[#2B59B5] inline-flex items-center gap-1">
                <span>Read Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
