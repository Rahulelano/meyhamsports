import { useState, useMemo } from 'react';
import {
  MapPin,
  Phone,
  MessageSquare,
  Search,
  CheckCircle2,
  Award,
  Trophy,
  Swords,
  Crosshair,
  Zap,
  ArrowRight,
  Sparkles,
  Calendar,
  Compass,
  Building,
} from 'lucide-react';
import type { Page } from '../types';
import { PageLayout } from '../components/PageLayout';
import { branchList, founderInfo, branchMentorsList } from '../data/academyData';
import { MotionFromLeft, MotionFromRight } from '../components/MotionSection';

interface BranchesPageProps {
  onNavigate: (page: Page, sportId?: string) => void;
}

export function BranchesPage({ onNavigate }: BranchesPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSportFilter, setSelectedSportFilter] = useState<string>('all');

  const filteredBranches = useMemo(() => {
    return branchList.filter((branch) => {
      const matchesSearch =
        branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        branch.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (branch.landmark && branch.landmark.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesSport =
        selectedSportFilter === 'all' ||
        branch.sports.some((s) => s.id === selectedSportFilter);

      return matchesSearch && matchesSport;
    });
  }, [searchTerm, selectedSportFilter]);

  const getSportIcon = (sportId: string) => {
    switch (sportId) {
      case 'karate':
        return Swords;
      case 'archery':
        return Crosshair;
      case 'silambam':
        return Zap;
      default:
        return Swords;
    }
  };

  const getSportColor = (sportId: string) => {
    switch (sportId) {
      case 'karate':
        return '#00b4d8';
      case 'archery':
        return '#38bdf8';
      case 'silambam':
        return '#facc15';
      default:
        return '#00b4d8';
    }
  };

  return (
    <PageLayout
      kicker="Training Centers & Locations"
      title={
        <>
          Our Academy
          <br />
          <em>Branches.</em>
        </>
      }
      intro="Train at 8 premier training centers across Coimbatore under the direct guidance of Founder & Chief Instructor S. Shabarish Kumar."
      accent="branches"
    >
      {/* FOUNDER & HEADQUARTERS SPOTLIGHT BANNER */}
      <section className="section section-dark-card" style={{ padding: '0 0 50px 0' }}>
        <div className="page-container">
          <div className="branches-founder-banner">
            <MotionFromLeft className="founder-banner-badge-col">
              <div className="founder-banner-avatar">
                <img
                  src="/images/meyham-logo.jpg"
                  alt="Meyham Sports Academy Logo"
                  className="founder-banner-img"
                />
              </div>
              <span className="founder-banner-status">
                <span className="status-live-pulse" /> 8 Active Centers
              </span>
            </MotionFromLeft>

            <MotionFromRight delay={0.08} className="founder-banner-info-col">
              <div className="founder-banner-eyebrow">
                <Sparkles size={15} color="#38bdf8" />
                <span>{founderInfo.academy}</span>
              </div>
              <h2 className="founder-banner-title" style={{ color: '#ffffff' }}>
                Founder &amp; Chief Instructor: {founderInfo.name}
              </h2>
              <p className="founder-banner-subtitle" style={{ color: '#cbe4f7' }}>
                Guiding champion athletes across Tamil Nadu in traditional martial arts and modern precision sports.
              </p>

              {/* Founder Badges */}
              <div className="founder-credentials-tags">
                <span className="founder-cred-pill highlight-gold">
                  <Award size={16} /> 4th Dan Black Belt in Malaysia
                </span>
                <span className="founder-cred-pill highlight-cyan">
                  <Trophy size={16} /> International Gold Medalist in Malaysia 2026
                </span>
                <span className="founder-cred-pill">
                  <CheckCircle2 size={16} /> Guinness World Record Academy
                </span>
              </div>

              {/* Sports Offered Line */}
              <div className="founder-banner-sports-row">
                <strong>Core Disciplines at Every Branch:</strong>
                <span className="founder-sport-item">🥋 Karate (Ages 4+)</span>
                <span className="founder-sport-divider">·</span>
                <span className="founder-sport-item">🏹 Archery (Ages 4+)</span>
                <span className="founder-sport-divider">·</span>
                <span className="founder-sport-item">⚡ Silambam (Ages 4+)</span>
              </div>
            </MotionFromRight>

            <MotionFromRight delay={0.16} className="founder-banner-action-col">
              <a
                href={`https://wa.me/${founderInfo.phoneRaw}?text=${encodeURIComponent(
                  'Hello Sensei S. Shabarish Kumar! I would like to enquire about Meyham Sports Academy branches and classes.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="button button-yellow"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <MessageSquare size={16} /> WhatsApp Sensei
              </a>
              <a
                href={`tel:${founderInfo.phone}`}
                className="button button-ghost"
                style={{ width: '100%', justifyContent: 'center', borderColor: 'rgba(255,255,255,0.2)' }}
              >
                <Phone size={15} /> Helpline: {founderInfo.phoneDisplay}
              </a>
            </MotionFromRight>
          </div>
        </div>
      </section>

      {/* ACADEMY MENTORS & BLACK BELT INSTRUCTORS SECTION */}
      <section className="section section-light branches-mentors-section" style={{ padding: '40px 0 30px 0', background: '#f8fafc' }}>
        <div className="page-container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 36px auto' }}>
            <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="section-kicker" style={{ justifyContent: 'center' }}>
                <Award size={15} color="#007bb5" />
                <span>Academy Mentors &amp; Instructors</span>
              </div>
            </MotionFromLeft>
            <MotionFromRight delay={0.08}>
              <h2 style={{ fontSize: '32px', color: '#071524', marginTop: '8px', fontWeight: 800 }}>
                Meet Our Certified Black Belt Mentors
              </h2>
            </MotionFromRight>
            <MotionFromLeft delay={0.15}>
              <p style={{ color: '#47657d', fontSize: '15.5px', lineHeight: 1.6, marginTop: '10px' }}>
                Guiding students across all 8 branches with authentic martial art technique, competitive tournament rigor, and Olympic character.
              </p>
            </MotionFromLeft>
          </div>

          <div className="branches-mentors-grid">
            {branchMentorsList.map((mentor, mIdx) => {
              const MotionCard = mIdx % 2 === 0 ? MotionFromLeft : MotionFromRight;
              return (
                <MotionCard key={mentor.id} delay={mIdx * 0.1} className="mentor-card-modern">
                  <div className="mentor-card-photo-box">
                    {mentor.image ? (
                      <img
                        src={mentor.image}
                        alt={`${mentor.name} - ${mentor.credentials}`}
                        className="mentor-card-photo-img"
                      />
                    ) : (
                      <div className="mentor-photo-fallback">
                        <div className="mentor-fallback-emblem">
                          <Award size={36} color="#007bb5" />
                        </div>
                        <span className="mentor-fallback-dan">{mentor.dan}</span>
                      </div>
                    )}
                    {mentor.honorBadge && (
                      <span className={`mentor-photo-badge ${mentor.honorBadge.includes('Bronze') ? 'badge-bronze' : 'badge-black-belt'}`}>
                        {mentor.honorBadge}
                      </span>
                    )}
                  </div>

                  <div className="mentor-card-body">
                    <h3 className="mentor-card-name">{mentor.name}</h3>
                    <div className="mentor-dan-pill">
                      🥋 {mentor.credentials}
                    </div>
                    <p className="mentor-role-text">{mentor.role}</p>

                    <div className="mentor-disciplines-list">
                      {mentor.disciplines.map((disc, idx) => (
                        <span key={idx} className="mentor-discipline-tag">
                          ✓ {disc}
                        </span>
                      ))}
                    </div>
                  </div>
                </MotionCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* BRANCH SEARCH & FILTER SECTION */}
      <section className="section section-light" style={{ padding: '40px 0 20px 0' }}>
        <div className="page-container">
          <div className="branches-toolbar">
            {/* Search Input */}
            <MotionFromLeft className="branches-search-box">
              <Search size={18} className="branches-search-icon" />
              <input
                type="text"
                placeholder="Search by branch name, area or landmark..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="branches-search-input"
                aria-label="Search branches"
              />
              {searchTerm && (
                <button
                  type="button"
                  className="branches-search-clear"
                  onClick={() => setSearchTerm('')}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </MotionFromLeft>

            {/* Sport Filter Chips */}
            <MotionFromRight delay={0.08} className="branches-filter-chips">
              <span className="filter-chips-label">Filter by Sport:</span>
              <button
                type="button"
                className={`branch-filter-chip ${selectedSportFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setSelectedSportFilter('all')}
              >
                All Branches ({branchList.length})
              </button>
              <button
                type="button"
                className={`branch-filter-chip ${selectedSportFilter === 'karate' ? 'is-active' : ''}`}
                onClick={() => setSelectedSportFilter('karate')}
              >
                🥋 Karate
              </button>
              <button
                type="button"
                className={`branch-filter-chip ${selectedSportFilter === 'archery' ? 'is-active' : ''}`}
                onClick={() => setSelectedSportFilter('archery')}
              >
                🏹 Archery
              </button>
              <button
                type="button"
                className={`branch-filter-chip ${selectedSportFilter === 'silambam' ? 'is-active' : ''}`}
                onClick={() => setSelectedSportFilter('silambam')}
              >
                ⚡ Silambam
              </button>
            </MotionFromRight>
          </div>

          <MotionFromLeft delay={0.12} className="branches-count-bar">
            <span>
              Showing <strong>{filteredBranches.length}</strong> of {branchList.length} academy branches in Coimbatore
            </span>
            {(searchTerm || selectedSportFilter !== 'all') && (
              <button
                type="button"
                className="branches-reset-link"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedSportFilter('all');
                }}
              >
                Reset filters
              </button>
            )}
          </MotionFromLeft>
        </div>
      </section>

      {/* BRANCHES CARDS GRID */}
      <section className="section section-light" style={{ padding: '10px 0 70px 0' }}>
        <div className="page-container">
          {filteredBranches.length === 0 ? (
            <div className="branches-empty-state">
              <Building size={48} color="#007bb5" />
              <h3>No branches match your search</h3>
              <p>Try searching for another neighborhood or clear your filters.</p>
              <button
                type="button"
                className="button button-primary"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedSportFilter('all');
                }}
              >
                Show All 8 Branches
              </button>
            </div>
          ) : (
            <div className="branches-cards-grid">
              {filteredBranches.map((branch, index) => {
                const whatsappMsg = `Hello Sensei S. Shabarish Kumar! I would like to enquire about Karate / Archery / Silambam classes at your ${branch.name}.`;
                const whatsappUrl = `https://wa.me/${branch.phoneRaw}?text=${encodeURIComponent(whatsappMsg)}`;
                const MotionCard = index % 2 === 0 ? MotionFromLeft : MotionFromRight;

                return (
                  <MotionCard key={branch.id} delay={(index % 4) * 0.08} className="branch-card-modern">
                    {/* Card Header */}
                    <div className="branch-card-header">
                      <div className="branch-card-index">
                        <span className="branch-index-num">#{String(index + 1).padStart(2, '0')}</span>
                        <span className="branch-area-tag">
                          <MapPin size={13} /> {branch.area}
                        </span>
                      </div>

                      <div className="branch-landmark-pill">
                        <Building size={12} /> {branch.landmark || 'Training Center'}
                      </div>
                    </div>

                    {/* Branch Title */}
                    <h3 className="branch-card-title">{branch.name}</h3>

                    {/* Mentor Attribution */}
                    <div className="branch-card-mentor">
                      <div className="mentor-avatar-dot">
                        <Award size={14} color="#00b4d8" />
                      </div>
                      <div className="mentor-text">
                        <small>Chief Instructor Oversight</small>
                        <strong>{branch.instructor}</strong>
                        <span className="mentor-sub">4th Dan Black Belt (Malaysia) · Malaysia Gold 2026</span>
                      </div>
                    </div>

                    {/* SPORTS OFFERED SECTION */}
                    <div className="branch-card-sports-section">
                      <div className="sports-section-heading">
                        <Swords size={15} color="#007bb5" />
                        <span>Sports Offered at this Branch</span>
                      </div>

                      <div className="branch-sports-pills-list">
                        {branch.sports.map((sport) => {
                          const IconComp = getSportIcon(sport.id);
                          const iconColor = getSportColor(sport.id);
                          return (
                            <div
                              key={sport.id}
                              className="branch-sport-item-box"
                              onClick={() => onNavigate('sports', sport.id)}
                              role="button"
                              tabIndex={0}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') onNavigate('sports', sport.id);
                              }}
                              title={`View ${sport.name} curriculum and details`}
                            >
                              <div className="sport-box-left">
                                <div className="sport-box-icon" style={{ color: iconColor }}>
                                  <IconComp size={16} />
                                </div>
                                <div>
                                  <div className="sport-box-name">{sport.name}</div>
                                  <div className="sport-box-age">{sport.age}</div>
                                </div>
                              </div>
                              <span className="sport-box-view-link">
                                Details <ArrowRight size={12} />
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Branch Schedule & Facilities */}
                    <div className="branch-card-meta-box">
                      <div className="branch-meta-row">
                        <Calendar size={14} color="#007bb5" />
                        <span>{branch.schedule}</span>
                      </div>
                      <div className="branch-highlights-tags">
                        {branch.highlights.map((item, hIdx) => (
                          <span key={hIdx} className="branch-highlight-badge">
                            ✓ {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer: Action Buttons */}
                    <div className="branch-card-footer">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="branch-action-whatsapp"
                        title={`Enquire on WhatsApp for ${branch.name}`}
                      >
                        <MessageSquare size={16} />
                        <span>WhatsApp Enquiry</span>
                      </a>

                      <a
                        href={`tel:${branch.phone}`}
                        className="branch-action-call"
                        title={`Call ${branch.name} coordinator`}
                      >
                        <Phone size={15} />
                        <span>Call</span>
                      </a>
                    </div>
                  </MotionCard>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* WHY JOIN MEYHAM ACADEMY BRANCHES */}
      <section className="section section-light" style={{ padding: '60px 0', background: '#f8fafc' }}>
        <div className="page-container">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 40px' }}>
            <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="section-kicker" style={{ justifyContent: 'center' }}>
                Academy Standards
              </div>
            </MotionFromLeft>
            <MotionFromRight delay={0.08}>
              <h2 style={{ fontSize: '34px', color: '#071524', marginTop: '10px', fontWeight: 800 }}>
                Standard of Excellence across All 8 Centers
              </h2>
            </MotionFromRight>
            <MotionFromLeft delay={0.14}>
              <p style={{ color: '#334e68', fontSize: '16px', lineHeight: 1.7, marginTop: '12px' }}>
                Whether training in Saibaba Colony, Saravanampatti, or Thoppampatti, every student receives the exact same world-class discipline, certified syllabus, and personal mentorship.
              </p>
            </MotionFromLeft>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
            <MotionFromLeft className="facility-pill-box">
              <div className="facility-icon-circle">
                <CheckCircle2 size={24} color="#007bb5" />
              </div>
              <h4 style={{ color: '#071524', fontSize: '18px', fontWeight: 700, margin: '14px 0 8px 0' }}>
                Uniform Belt Syllabi
              </h4>
              <p style={{ color: '#47657d', fontSize: '14px', lineHeight: 1.6 }}>
                Accredited World Karate Federation and state Silambam federation curriculum tested by Sensei S. Shabarish Kumar.
              </p>
            </MotionFromLeft>

            <MotionFromRight delay={0.08} className="facility-pill-box">
              <div className="facility-icon-circle">
                <Trophy size={24} color="#d97706" />
              </div>
              <h4 style={{ color: '#071524', fontSize: '18px', fontWeight: 700, margin: '14px 0 8px 0' }}>
                Tournament Pathways
              </h4>
              <p style={{ color: '#47657d', fontSize: '14px', lineHeight: 1.6 }}>
                Direct access to District, State, National, and International championship teams, producing multi-gold medalists.
              </p>
            </MotionFromRight>

            <MotionFromLeft delay={0.14} className="facility-pill-box">
              <div className="facility-icon-circle">
                <Compass size={24} color="#16a34a" />
              </div>
              <h4 style={{ color: '#071524', fontSize: '18px', fontWeight: 700, margin: '14px 0 8px 0' }}>
                Flexible Schedule Batches
              </h4>
              <p style={{ color: '#47657d', fontSize: '14px', lineHeight: 1.6 }}>
                Early morning, late evening, and weekend batches designed for school students, college athletes, and working professionals.
              </p>
            </MotionFromLeft>
          </div>

          {/* Quick CTA */}
          <div style={{ marginTop: '50px', background: '#f0f7fb', border: '1.5px solid #bee3f8', borderRadius: '16px', padding: '36px', textAlign: 'center' }}>
            <MotionFromLeft>
              <h3 style={{ color: '#071524', fontSize: '24px', fontWeight: 800, marginBottom: '10px' }}>
                Want to visit a branch or reserve a free trial class?
              </h3>
              <p style={{ color: '#334e68', fontSize: '15px', maxWidth: '600px', margin: '0 auto 24px auto', lineHeight: 1.6 }}>
                Reach out directly to Founder &amp; Chief Instructor Sensei S. Shabarish Kumar on WhatsApp or phone to find the nearest batch timing.
              </p>
            </MotionFromLeft>
            <MotionFromRight delay={0.1}>
              <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href={`https://wa.me/${founderInfo.phoneRaw}?text=${encodeURIComponent(
                    'Hello Sensei S. Shabarish Kumar! I would like to book a free trial class at my nearest branch.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-yellow"
                >
                  <MessageSquare size={16} /> Book Free Trial via WhatsApp
                </a>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => onNavigate('contact')}
                >
                  Contact Admissions <ArrowRight size={16} />
                </button>
              </div>
            </MotionFromRight>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
