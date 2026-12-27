import React from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { BVG_OWNERSHIP_INFO, BVG_VENTURES } from '../data/bvgInfo';
import { ITV_COURSES } from '../data/itvedantData';
import { AppView } from '../types';

interface AboutViewProps {
  onNavigate: (view: AppView) => void;
  onRequestCallback: (courseInterest?: string) => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onNavigate,
  onRequestCallback,
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 pb-24">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs font-bold text-white text-video-crisp flex items-center gap-2">
        <span>Home</span>
        <span aria-hidden="true">/</span>
        <span className="text-sky-200">About Us</span>
      </nav>

      {/* Hero Section — Preserving Hridayam's Independent Identity */}
      <section className="pastel-glass-hero metallic-sheen-card rounded-3xl p-7 sm:p-11 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#BFD6F6] text-[11px] font-extrabold uppercase tracking-widest text-[#2B59B5]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Hridayam</span>
          </span>

          <a
            href={BVG_OWNERSHIP_INFO.officialWebsiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1E428E] text-white text-[11px] font-extrabold hover:bg-[#132C63] transition-colors"
          >
            <span>A Venture of Belvo Ventures Group (BVG)</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="max-w-3xl space-y-4">
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E428E] leading-tight">
            Practical Career Education Built for Real-World Confidence
          </h1>
          <p className="text-sm sm:text-base text-[#365486] leading-relaxed">
            Hridayam operates with its own focused brand identity dedicated to hands-on
            learning, mentorship, and personal development. Across 6 schools and{' '}
            {ITV_COURSES.length} structured programs, learners gain portfolio-ready craft in
            technology, AI, design, marketing, startups, finance, and career communication.
          </p>
        </div>

        {/* Highlight Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {[
            {
              icon: <GraduationCap className="w-5 h-5 text-[#2B59B5]" />,
              title: `${ITV_COURSES.length} Career Programs`,
              desc: 'Structured across 6 focused schools with capstone deliverables.',
            },
            {
              icon: <ShieldCheck className="w-5 h-5 text-[#2B59B5]" />,
              title: 'Mentor-Guided Labs',
              desc: 'Practical workshops, code/design critiques, and mock interviews.',
            },
            {
              icon: <HeartHandshake className="w-5 h-5 text-[#2B59B5]" />,
              title: 'Student-First Identity',
              desc: 'Independent EdTech experience backed by the BVG ecosystem.',
            },
          ].map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white/85 border border-white rounded-2xl p-5 space-y-2 shadow-sm"
            >
              <div className="w-10 h-10 rounded-xl bg-[#E8F1FD] flex items-center justify-center">
                {pillar.icon}
              </div>
              <h2 className="font-display text-base font-extrabold text-[#132C63]">
                {pillar.title}
              </h2>
              <p className="text-xs text-[#456396] leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Dedicated BVG Ownership Statement Section */}
      <section className="metallic-royal-banner metallic-sheen-card rounded-3xl p-7 sm:p-10 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 border border-white/30 text-[11px] font-extrabold uppercase tracking-widest text-sky-100">
              <Building2 className="w-3.5 h-3.5" />
              <span>Corporate Ownership</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-snug">
              {BVG_OWNERSHIP_INFO.ownershipStatement}
            </h2>

            <p className="text-sm text-sky-100 leading-relaxed max-w-2xl">
              {BVG_OWNERSHIP_INFO.ecosystemSummary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
              <div className="bg-white/12 border border-white/25 rounded-xl px-4 py-3">
                <div className="text-sky-200 font-semibold">Founder</div>
                <div className="font-extrabold text-white mt-0.5">
                  {BVG_OWNERSHIP_INFO.founderName}
                </div>
              </div>
              <div className="bg-white/12 border border-white/25 rounded-xl px-4 py-3">
                <div className="text-sky-200 font-semibold">Founded</div>
                <div className="font-extrabold text-white mt-0.5">
                  {BVG_OWNERSHIP_INFO.foundedDate}
                </div>
              </div>
              <div className="bg-white/12 border border-white/25 rounded-xl px-4 py-3">
                <div className="text-sky-200 font-semibold">Headquarters</div>
                <div className="font-extrabold text-white mt-0.5">
                  {BVG_OWNERSHIP_INFO.headquarters}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 bg-white/12 border border-white/25 rounded-2xl p-6 space-y-4 backdrop-blur-md">
            <h3 className="font-display text-lg font-extrabold text-white">
              Official Parent Group Website
            </h3>
            <p className="text-xs text-sky-100 leading-relaxed">
              Explore the complete Belvo Ventures Group (BVG) ecosystem, capabilities, and
              group initiatives on the official website.
            </p>
            <a
              href={BVG_OWNERSHIP_INFO.officialWebsiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 rounded-xl bg-white text-[#1E428E] hover:bg-[#EEF5FF] text-xs font-extrabold inline-flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <span>Visit {BVG_OWNERSHIP_INFO.officialWebsiteLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${BVG_OWNERSHIP_INFO.contactEmail}`}
              className="block text-center text-xs font-semibold text-sky-100 hover:text-white underline underline-offset-4"
            >
              {BVG_OWNERSHIP_INFO.contactEmail}
            </a>
          </div>
        </div>
      </section>

      {/* BVG 10-Venture Ecosystem Overview */}
      <section className="pastel-glass-panel rounded-3xl p-6 sm:p-9 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#3869C3]">
              <Layers className="w-3.5 h-3.5" />
              <span>Part of a 10-Division Ecosystem</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E428E]">
              Belvo Ventures Group (BVG) Divisions
            </h2>
          </div>
          <p className="text-xs text-[#456396] max-w-sm">
            While Hridayam maintains its own dedicated education identity, learners benefit
            from alignment with real-world technology, design, finance, and startup divisions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {BVG_VENTURES.map((venture) => (
            <div
              key={venture.id}
              className={`rounded-2xl p-4 space-y-2 border transition-all ${
                venture.isCurrentBrand
                  ? 'bg-[#1E428E] text-white border-[#1E428E] shadow-lg'
                  : 'bg-white/85 text-[#132C63] border-white shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-extrabold">{venture.name}</h3>
                {venture.isCurrentBrand && (
                  <span className="px-2 py-0.5 rounded-full bg-white text-[#1E428E] text-[9px] font-extrabold uppercase">
                    This Site
                  </span>
                )}
              </div>
              <p
                className={`text-[11px] font-bold ${
                  venture.isCurrentBrand ? 'text-sky-200' : 'text-[#2B59B5]'
                }`}
              >
                {venture.focus}
              </p>
              <p
                className={`text-[11px] leading-relaxed ${
                  venture.isCurrentBrand ? 'text-sky-100' : 'text-[#456396]'
                }`}
              >
                {venture.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Mission & Standards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="pastel-glass-card rounded-3xl p-7 space-y-4">
          <div className="w-11 h-11 rounded-2xl bg-[#1E428E] text-white flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#1E428E]">
            Our Learning Standards
          </h2>
          <ul className="space-y-2.5 text-sm text-[#365486]">
            {[
              'Project-first cohorts that turn theory into deployable portfolios',
              'Clear, accessible curricula welcoming freshers and non-IT graduates',
              'Structured mentorship clinics, ATS resume reviews, and mock interviews',
              'Transparent communication on course scope, fees, and verified outcomes',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#2B59B5] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pastel-glass-card rounded-3xl p-7 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-[#2B59B5] text-white flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h2 className="font-display text-2xl font-extrabold text-[#1E428E]">
              Meet the People Behind Hridayam
            </h2>
            <p className="text-sm text-[#365486] leading-relaxed">
              Get to know our verified leadership, project contributors, and faculty structure,
              or browse our latest career guides on the Hridayam Blog.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('team')}
              className="metallic-btn-primary px-5 py-3 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Meet Our Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="metallic-btn-ice px-5 py-3 rounded-xl text-xs font-extrabold cursor-pointer"
            >
              Read the Blog
            </button>
            <button
              type="button"
              onClick={() => onRequestCallback('About Us Career Guidance')}
              className="metallic-btn-ice px-5 py-3 rounded-xl text-xs font-extrabold cursor-pointer"
            >
              Talk to Counselor
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
