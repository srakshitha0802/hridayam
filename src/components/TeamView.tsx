import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Linkedin,
  MapPin,
  ShieldCheck,
  Sparkles,
  UserRound,
  Users,
} from 'lucide-react';
import { TEAM_MEMBERS, TeamMember } from '../data/teamData';
import { BVG_OWNERSHIP_INFO } from '../data/bvgInfo';
import { AppView } from '../types';

interface TeamViewProps {
  onNavigate: (view: AppView) => void;
  onRequestCallback: (courseInterest?: string) => void;
}

const VerificationBadge: React.FC<{ status: TeamMember['verificationStatus'] }> = ({
  status,
}) => {
  if (status === 'verified') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold">
        <CheckCircle2 className="w-3 h-3" />
        Verified
      </span>
    );
  }
  if (status === 'partial') {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-extrabold">
        <AlertCircle className="w-3 h-3" />
        Partial — Details Pending
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-300 text-slate-700 text-[10px] font-extrabold">
      <AlertCircle className="w-3 h-3" />
      Placeholder Slot
    </span>
  );
};

const MemberCard: React.FC<{ member: TeamMember; featured?: boolean }> = ({
  member,
  featured = false,
}) => {
  return (
    <article
      className={`pastel-glass-card metallic-sheen-card rounded-3xl p-6 flex flex-col justify-between gap-4 ${
        featured ? 'border-2 border-white shadow-lg' : ''
      }`}
    >
      <div className="space-y-4">
        {/* Portrait or Transparent Placeholder Frame */}
        <div className="flex items-start justify-between gap-3">
          <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white bg-gradient-to-br from-[#DCEBFF] to-[#EDE9FE] flex flex-col items-center justify-center shrink-0 shadow-sm text-[#1E428E]">
            {member.photoUrl ? (
              <img
                src={member.photoUrl}
                alt={member.name}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <>
                <UserRound className="w-8 h-8 text-[#2B59B5]" />
                <span className="text-[8px] font-extrabold uppercase tracking-wider text-[#3869C3] mt-0.5">
                  Photo Pending
                </span>
              </>
            )}
          </div>
          <VerificationBadge status={member.verificationStatus} />
        </div>

        <div className="space-y-1">
          <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#3869C3]">
            {member.department}
          </div>
          <h3 className="font-display text-lg font-extrabold text-[#1E428E] leading-snug">
            {member.name}
          </h3>
          <p className="text-xs font-bold text-[#2B59B5]">{member.designation}</p>
          {member.location && (
            <p className="text-[11px] font-semibold text-[#5273A8] inline-flex items-center gap-1 pt-0.5">
              <MapPin className="w-3 h-3" />
              {member.location}
            </p>
          )}
        </div>

        {member.bio && (
          <p className="text-xs text-[#365486] leading-relaxed">{member.bio}</p>
        )}

        {member.highlights && member.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {member.highlights.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-white/85 border border-[#D3E5FD] text-[10px] font-bold text-[#1E428E]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-2.5 pt-3 border-t border-[#D3E5FD]/80">
        {member.linkedinUrl ? (
          <a
            href={member.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-xl metallic-btn-ice text-xs font-extrabold inline-flex items-center justify-center gap-1.5"
          >
            <Linkedin className="w-3.5 h-3.5 text-[#0A66C2]" />
            <span>LinkedIn Profile</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <div className="w-full py-2 rounded-xl bg-white/60 border border-dashed border-[#BFD6F6] text-[11px] font-bold text-[#5273A8] text-center">
            LinkedIn URL Pending Verification
          </div>
        )}

        {member.missingFieldsNote && (
          <p className="text-[10px] text-[#5273A8] bg-[#EEF5FF]/80 border border-[#D3E5FD] rounded-xl px-3 py-2 leading-snug">
            <strong>Asset / Info Note:</strong> {member.missingFieldsNote}
          </p>
        )}
      </div>
    </article>
  );
};

export const TeamView: React.FC<TeamViewProps> = ({
  onNavigate,
  onRequestCallback,
}) => {
  const leadershipMembers = TEAM_MEMBERS.filter((m) => m.isLeadership);
  const coreTeamMembers = TEAM_MEMBERS.filter((m) => !m.isLeadership);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 pb-24">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs font-bold text-white text-video-crisp flex items-center gap-2">
        <span>Home</span>
        <span aria-hidden="true">/</span>
        <span className="text-sky-200">Our Team</span>
      </nav>

      {/* Hero Header */}
      <section className="pastel-glass-hero metallic-sheen-card rounded-3xl p-7 sm:p-10 text-center space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#BFD6F6] text-[11px] font-extrabold uppercase tracking-widest text-[#2B59B5]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Team &amp; Leadership</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-[#1E428E] leading-tight">
          The People Building Hridayam
        </h1>

        <p className="text-sm sm:text-base text-[#456396] max-w-2xl mx-auto leading-relaxed">
          {BVG_OWNERSHIP_INFO.ownershipStatement} Meet our verified leadership, project
          contributors, and faculty structure.
        </p>

        {/* Data Honesty Banner */}
        <div className="max-w-3xl mx-auto bg-amber-50/90 border border-amber-200 rounded-2xl p-4 text-left flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-900 leading-relaxed">
            <strong>Transparency Notice:</strong> No employee identities have been invented.
            Only verified names and roles are marked <strong>Verified</strong>. Slots awaiting
            official HR details (headshots, full names, bios, or LinkedIn URLs) are clearly
            labelled as placeholders for review before public launch.
          </p>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="space-y-5">
        <div className="pastel-glass-panel rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#2B59B5]" />
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E428E]">
              Leadership
            </h2>
          </div>
          <span className="text-xs font-bold text-[#5273A8]">
            Parent Group &amp; Academic Governance
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadershipMembers.map((member) => (
            <MemberCard key={member.id} member={member} featured />
          ))}
        </div>
      </section>

      {/* Core Team, LMS & Faculty Section */}
      <section className="space-y-5">
        <div className="pastel-glass-panel rounded-2xl px-6 py-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Users className="w-5 h-5 text-[#2B59B5]" />
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E428E]">
              Product, Content, QA &amp; Academic Departments
            </h2>
          </div>
          <span className="text-xs font-bold text-[#5273A8]">
            Compatible with ongoing LMS &amp; UI/UX workflows
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreTeamMembers.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="metallic-royal-banner rounded-3xl p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            Want to learn more about Hridayam &amp; Belvo Ventures Group (BVG)?
          </h2>
          <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
            Explore our mission, ownership overview, and 10-division ecosystem, or connect
            with our counseling desk directly.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="px-5 py-3 rounded-xl bg-white text-[#1E428E] hover:bg-[#EEF5FF] text-xs font-extrabold cursor-pointer"
          >
            About Hridayam &amp; BVG
          </button>
          <button
            type="button"
            onClick={() => onRequestCallback('Team Page Inquiry')}
            className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 border border-white/40 text-white text-xs font-extrabold cursor-pointer"
          >
            Contact Team
          </button>
        </div>
      </section>
    </div>
  );
};
