import { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Shield,
  Clock,
  Users,
  Calendar,
  Sparkles,
  Trophy,
  Award,
  Star,
  CheckCircle2,
  Target,
  ChevronRight,
  Phone,
  MapPin,
  HelpCircle,
  Swords,
  Zap,
  Crosshair,
} from 'lucide-react';
import type { Page } from '../types';
import { PageLayout } from '../components/PageLayout';
import { sportsPrograms, sportDetailsMap } from '../data/academyData';
import { MotionFromLeft, MotionFromRight } from '../components/MotionSection';

interface SportsPageProps {
  onNavigate: (page: Page, sportId?: string) => void;
  selectedSportId?: string | null;
  onSelectSport?: (sportId: string | null) => void;
}

export function SportsPage({ onNavigate, selectedSportId, onSelectSport }: SportsPageProps) {
  // Category filter state for main view
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // FAQ accordion state for detail view
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Active sport detail if selected
  const activeSport = selectedSportId ? sportDetailsMap[selectedSportId] || null : null;

  // Filtered sports list
  const filteredPrograms =
    selectedCategory === 'all'
      ? sportsPrograms
      : sportsPrograms.filter((p) => p.category === selectedCategory);

  const categories = [
    { id: 'all', label: 'All Disciplines', count: sportsPrograms.length },
    { id: 'Martial Arts', label: 'Martial Arts', count: sportsPrograms.filter((p) => p.category === 'Martial Arts').length },
    { id: 'Precision', label: 'Precision & Focus', count: sportsPrograms.filter((p) => p.category === 'Precision').length },
    { id: 'Combat & Fitness', label: 'Defense & Fitness', count: sportsPrograms.filter((p) => p.category === 'Combat & Fitness').length },
  ];

  // Helper to handle selecting a sport
  const handleSportClick = (id: string) => {
    if (onSelectSport) {
      onSelectSport(id);
    } else {
      onNavigate('sports', id);
    }
  };

  // Helper to go back to the main sports view
  const handleBackToAll = () => {
    if (onSelectSport) {
      onSelectSport(null);
    } else {
      onNavigate('sports');
    }
  };

  /* =========================================================================
     DETAIL PAGE VIEW (e.g. Karate Detail Page)
     ========================================================================= */
  if (activeSport) {
    const isKarate = activeSport.id === 'karate';

    return (
      <div className="sport-detail-page">
        {/* Top Sticky Breadcrumb Bar */}
        <div className="sport-detail-nav-bar">
          <div className="page-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px' }}>
            <button
              type="button"
              className="sport-back-button"
              onClick={handleBackToAll}
            >
              <ArrowLeft size={16} />
              <span>Back to all 4 disciplines</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span className="sport-detail-crumb">
                Sports Training / <strong style={{ color: '#00b4d8' }}>{activeSport.title}</strong>
              </span>
              <a
                href="tel:07708538250"
                className="sport-detail-phone-pill"
                title="Call Helpline 1"
              >
                <Phone size={13} />
                <span>077085 38250</span>
              </a>
              <a
                href="tel:08270079117"
                className="sport-detail-phone-pill"
                title="Call Helpline 2"
              >
                <Phone size={13} />
                <span>082700 79117</span>
              </a>
            </div>
          </div>
        </div>

        {/* Sport Hero Section */}
        <section className="sport-detail-hero">
          <div className="page-container">
            <MotionFromLeft style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
              <span className="sport-detail-badge">{activeSport.kicker}</span>
              <span className="sport-detail-category-badge">{activeSport.category}</span>
            </MotionFromLeft>

            <MotionFromRight delay={0.08}>
              <h1 className="sport-detail-title">
                {activeSport.title} <em>Training Programme</em>
              </h1>
            </MotionFromRight>

            <MotionFromLeft delay={0.12}>
              <p className="sport-detail-tagline">
                {activeSport.tagline}
              </p>
            </MotionFromLeft>

            <MotionFromLeft delay={0.16}>
              <p className="sport-detail-overview">
                {activeSport.overview}
              </p>
            </MotionFromLeft>

            {/* Quick Metrics Bar */}
            <div className="sport-detail-metrics-grid">
              <MotionFromLeft className="sport-metric-box">
                <div className="metric-icon-wrap">
                  <Shield size={20} color="#00b4d8" />
                </div>
                <div>
                  <strong>Certified Lineage</strong>
                  <span>WKF / National Standards</span>
                </div>
              </MotionFromLeft>

              <MotionFromRight delay={0.06} className="sport-metric-box">
                <div className="metric-icon-wrap">
                  <Users size={20} color="#0077b6" />
                </div>
                <div>
                  <strong>{activeSport.id === 'self-defense' ? 'Eligible Ages' : 'All Age Groups'}</strong>
                  <span>{activeSport.id === 'self-defense' ? 'Ages 12 & above' : 'Ages 4 to Adults'}</span>
                </div>
              </MotionFromRight>

              <MotionFromLeft delay={0.12} className="sport-metric-box">
                <div className="metric-icon-wrap">
                  <Trophy size={20} color="#169c46" />
                </div>
                <div>
                  <strong>Championship Track</strong>
                  <span>State &amp; National Medalists</span>
                </div>
              </MotionFromLeft>

              <MotionFromRight delay={0.18} className="sport-metric-box">
                <div className="metric-icon-wrap">
                  <Sparkles size={20} color="#00b4d8" />
                </div>
                <div>
                  <strong>Free Demo Class</strong>
                  <span>Beginner Assessment</span>
                </div>
              </MotionFromRight>
            </div>

            {/* Action Bar */}
            <MotionFromRight delay={0.2} style={{ display: 'flex', gap: '14px', marginTop: '32px', flexWrap: 'wrap' }}>
              <button
                className="button button-yellow"
                type="button"
                onClick={() => onNavigate('contact')}
              >
                Book Free {activeSport.title} Demo <ArrowRight size={16} />
              </button>
              <a
                href="https://wa.me/917708538250"
                target="_blank"
                rel="noreferrer"
                className="button button-ghost"
                style={{ color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.3)' }}
              >
                Enquire via WhatsApp
              </a>
            </MotionFromRight>
          </div>
        </section>

        {/* Coach Spotlight Section */}
        <section className="section" style={{ background: '#f5f9fc', padding: '60px 0', borderBottom: '1px solid #dbe8f2' }}>
          <div className="page-container">
            <div className="sport-coach-spotlight-card">
              <div className="sport-coach-content">
                <MotionFromLeft className="section-kicker" style={{ color: '#007bb5' }}>
                  <Award size={16} />
                  <span>Founder &amp; Chief Instructor</span>
                </MotionFromLeft>
                <MotionFromRight delay={0.08}>
                  <h2 style={{ fontSize: '30px', color: '#071524', marginTop: '6px', marginBottom: '8px' }}>
                    Sensei S. Shabarish Kumar
                  </h2>
                </MotionFromRight>
                <MotionFromLeft delay={0.12}>
                  <p style={{ color: '#007bb5', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
                    Founder &amp; Chief Instructor · 4th Dan Black Belt in Malaysia · International Gold Medalist in Malaysia 2026 · Guinness World Record Holder
                  </p>
                </MotionFromLeft>
                <MotionFromRight delay={0.16}>
                  <blockquote className="sport-coach-quote">
                    &ldquo;{activeSport.coachNote}&rdquo;
                  </blockquote>
                </MotionFromRight>

                <MotionFromLeft delay={0.2} className="sport-coach-badges">
                  <span className="coach-pill">✓ 4th Dan Black Belt in Malaysia</span>
                  <span className="coach-pill">✓ International Gold Medalist in Malaysia 2026</span>
                  <span className="coach-pill">✓ Best Coach of the Year 2025</span>
                  <span className="coach-pill">✓ Guinness World Record Holder</span>
                </MotionFromLeft>
              </div>
            </div>
          </div>
        </section>

        {/* Highlights Section */}
        <section className="section section-light" style={{ padding: '60px 0' }}>
          <div className="page-container">
            <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 40px' }}>
              <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
                <div className="section-kicker" style={{ justifyContent: 'center' }}>Key Advantages</div>
              </MotionFromLeft>
              <MotionFromRight delay={0.08}>
                <h2 style={{ fontSize: '32px', color: '#071524', marginTop: '6px' }}>
                  Why Train {activeSport.title} at Meyham?
                </h2>
              </MotionFromRight>
              <MotionFromLeft delay={0.14}>
                <p style={{ color: '#3b586f', fontSize: '15.5px', marginTop: '10px' }}>
                  Our accredited pedagogy pairs authentic technique with physical fitness, sports psychology, and tournament preparation.
                </p>
              </MotionFromLeft>
            </div>

            <div className="sport-highlights-grid">
              {activeSport.highlights.map((highlight, idx) => {
                const MotionItem = idx % 2 === 0 ? MotionFromLeft : MotionFromRight;
                return (
                  <MotionItem key={idx} delay={(idx % 4) * 0.08} className="sport-highlight-item">
                    <div className="highlight-icon-box">
                      <CheckCircle2 size={18} color="#00b4d8" />
                    </div>
                    <span style={{ fontSize: '15px', color: '#16334a', fontWeight: 600, lineHeight: 1.5 }}>
                      {highlight}
                    </span>
                  </MotionItem>
                );
              })}
            </div>
          </div>
        </section>

        {/* Belt Progression Section (Specially for Karate) */}
        {activeSport.beltProgression && activeSport.beltProgression.length > 0 && (
          <section className="section" style={{ background: '#071524', color: 'white', padding: '75px 0' }}>
            <div className="page-container">
              <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
                <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
                  <div className="section-kicker" style={{ justifyContent: 'center', color: '#38bdf8' }}>
                    Grading &amp; Examination Syllabus
                  </div>
                </MotionFromLeft>
                <MotionFromRight delay={0.08}>
                  <h2 style={{ fontSize: '36px', color: 'white', marginTop: '8px' }}>
                    Official Karate Belt Progression
                  </h2>
                </MotionFromRight>
                <MotionFromLeft delay={0.14}>
                  <p style={{ color: '#9dbcd0', fontSize: '15.5px', marginTop: '10px' }}>
                    Step-by-step rank advancement from beginner White Belt to master 3rd Dan Black Belt, certified under World Karate Federation standards.
                  </p>
                </MotionFromLeft>
              </div>

              <div className="sport-belt-grid">
                {activeSport.beltProgression.map((belt, idx) => {
                  const MotionCard = idx % 2 === 0 ? MotionFromLeft : MotionFromRight;
                  return (
                    <MotionCard key={idx} delay={(idx % 4) * 0.08} className="sport-belt-card">
                      <div className="belt-card-header">
                        <div className="belt-color-indicator" style={{ backgroundColor: belt.color }} />
                        <div>
                          <span className="belt-badge">{belt.badge}</span>
                          <h3 className="belt-title">{belt.name}</h3>
                        </div>
                      </div>
                      <p className="belt-syllabus">{belt.syllabus}</p>
                    </MotionCard>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {/* 4 Core Pillars Section */}
        <section className="section section-light" style={{ padding: '70px 0' }}>
          <div className="page-container">
            <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
              <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
                <div className="section-kicker" style={{ justifyContent: 'center' }}>Training Modules</div>
              </MotionFromLeft>
              <MotionFromRight delay={0.08}>
                <h2 style={{ fontSize: '34px', color: '#071524', marginTop: '6px' }}>
                  The 4 Pillars of {activeSport.title} Training
                </h2>
              </MotionFromRight>
              <MotionFromLeft delay={0.14}>
                <p style={{ color: '#3b586f', fontSize: '15.5px', marginTop: '10px' }}>
                  Every class develops foundational mechanics, formal precision, dynamic sparring instincts, and real-world application.
                </p>
              </MotionFromLeft>
            </div>

            <div className="sport-pillars-grid">
              {activeSport.pillars.map((pillar, idx) => {
                const MotionCard = idx % 2 === 0 ? MotionFromLeft : MotionFromRight;
                return (
                  <MotionCard key={idx} delay={(idx % 4) * 0.08} className="sport-pillar-card">
                    <div className="pillar-header">
                      <span className="pillar-index">0{idx + 1}</span>
                      <div>
                        <h3 className="pillar-title">{pillar.title}</h3>
                        {pillar.japaneseOrTamil && (
                          <span className="pillar-sub">{pillar.japaneseOrTamil}</span>
                        )}
                      </div>
                    </div>
                    <p className="pillar-desc">{pillar.desc}</p>
                    <ul className="pillar-points">
                      {pillar.keyPoints.map((point, pIdx) => (
                        <li key={pIdx}>
                          <Check size={14} color="#00b4d8" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </MotionCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* Age Groups & Batches Section */}
        <section className="section" style={{ background: '#f0f6fa', padding: '70px 0', borderTop: '1px solid #dbe8f2' }}>
          <div className="page-container">
            <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 40px' }}>
              <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
                <div className="section-kicker" style={{ justifyContent: 'center' }}>Curriculum by Age</div>
              </MotionFromLeft>
              <MotionFromRight delay={0.08}>
                <h2 style={{ fontSize: '32px', color: '#071524', marginTop: '6px' }}>
                  Tailored Training Tracks
                </h2>
              </MotionFromRight>
              <MotionFromLeft delay={0.14}>
                <p style={{ color: '#3b586f', fontSize: '15px', marginTop: '8px' }}>
                  Students are placed in age-appropriate peer groups to build confidence, safety, and healthy competitive focus.
                </p>
              </MotionFromLeft>
            </div>

            <div className="sport-age-grid">
              {activeSport.ageGroups.map((group, idx) => {
                const MotionCard = idx % 2 === 0 ? MotionFromLeft : MotionFromRight;
                return (
                  <MotionCard key={idx} delay={(idx % 4) * 0.08} className="sport-age-card">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                      <h3 style={{ fontSize: '22px', color: '#071524', margin: 0 }}>{group.title}</h3>
                      <span className="age-pill">{group.age}</span>
                    </div>
                    <p style={{ color: '#3b586f', fontSize: '14.5px', lineHeight: 1.6, margin: 0 }}>
                      {group.desc}
                    </p>
                  </MotionCard>
                );
              })}
            </div>

            {/* Training Tracks */}
            <div style={{ marginTop: '56px' }}>
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
                  <div className="section-kicker" style={{ justifyContent: 'center' }}>Training Focus</div>
                </MotionFromLeft>
                <MotionFromRight delay={0.08}>
                  <h3 style={{ fontSize: '28px', color: '#071524', marginTop: '6px' }}>
                    {activeSport.title} Training Batches
                  </h3>
                </MotionFromRight>
              </div>

              <div className="sport-timetable-grid">
                {activeSport.batches.map((batch, idx) => {
                  const MotionCard = idx % 2 === 0 ? MotionFromLeft : MotionFromRight;
                  return (
                    <MotionCard key={idx} delay={(idx % 4) * 0.08} className="sport-batch-card">
                      <h4 style={{ fontSize: '20px', color: '#071524', marginBottom: '8px' }}>{batch.name}</h4>
                      <p style={{ color: '#557288', fontSize: '13.5px', lineHeight: 1.5, margin: 0 }}>
                        {batch.focus}
                      </p>
                    </MotionCard>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Gear & Inclusions */}
        <section className="section section-light" style={{ padding: '60px 0' }}>
          <div className="page-container">
            <div style={{ background: '#ffffff', borderRadius: '18px', padding: '40px', border: '1px solid #dbe8f2', boxShadow: '0 8px 30px rgba(7, 28, 45, 0.05)' }}>
              <div style={{ maxWidth: '640px', marginBottom: '24px' }}>
                <MotionFromLeft>
                  <div className="section-kicker">Everything You Need</div>
                </MotionFromLeft>
                <MotionFromRight delay={0.08}>
                  <h3 style={{ fontSize: '28px', color: '#071524', marginTop: '6px' }}>
                    Gear, Uniforms &amp; Safety Equipment
                  </h3>
                </MotionFromRight>
                <MotionFromLeft delay={0.14}>
                  <p style={{ color: '#3b586f', fontSize: '15px', marginTop: '6px' }}>
                    We provide authentic training gear and certified safety accessories upon enrolment.
                  </p>
                </MotionFromLeft>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', gap: '16px' }}>
                {activeSport.gearProvided.map((gear, idx) => {
                  const MotionItem = idx % 2 === 0 ? MotionFromLeft : MotionFromRight;
                  return (
                    <MotionItem key={idx} delay={(idx % 4) * 0.06} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', background: '#f5f9fc', padding: '16px', borderRadius: '12px', border: '1px solid #e2edf5' }}>
                      <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(0, 180, 216, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}>
                        <Check size={16} color="#0077b6" />
                      </div>
                      <span style={{ fontSize: '14.5px', color: '#16334a', fontWeight: 600, lineHeight: 1.5 }}>
                        {gear}
                      </span>
                    </MotionItem>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="section" style={{ background: '#f9fcfe', padding: '60px 0', borderTop: '1px solid #dbe8f2' }}>
          <div className="page-container" style={{ maxWidth: '820px' }}>
            <div style={{ textAlign: 'center', marginBottom: '36px' }}>
              <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
                <div className="section-kicker" style={{ justifyContent: 'center' }}>Questions &amp; Answers</div>
              </MotionFromLeft>
              <MotionFromRight delay={0.08}>
                <h2 style={{ fontSize: '30px', color: '#071524', marginTop: '6px' }}>
                  Frequently Asked Questions about {activeSport.title}
                </h2>
              </MotionFromRight>
            </div>

            <div style={{ display: 'grid', gap: '12px' }}>
              {activeSport.faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const MotionFaq = idx % 2 === 0 ? MotionFromLeft : MotionFromRight;
                return (
                  <MotionFaq
                    key={idx}
                    delay={(idx % 4) * 0.06}
                    style={{
                      background: 'white',
                      border: isOpen ? '1px solid #00b4d8' : '1px solid #dbe8f2',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        padding: '18px 22px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: 'transparent',
                        border: 0,
                        cursor: 'pointer',
                        textAlign: 'left',
                        fontFamily: 'inherit',
                      }}
                    >
                      <span style={{ fontSize: '16px', fontWeight: 700, color: '#071524' }}>
                        {faq.question}
                      </span>
                      <ChevronRight
                        size={18}
                        color="#00b4d8"
                        style={{
                          transform: isOpen ? 'rotate(90deg)' : 'none',
                          transition: 'transform 0.2s ease',
                          flexShrink: 0,
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 22px 20px', color: '#3b586f', fontSize: '15px', lineHeight: 1.65, borderTop: '1px solid #f0f6fa', paddingTop: '14px' }}>
                        {faq.answer}
                      </div>
                    )}
                  </MotionFaq>
                );
              })}
            </div>
          </div>
        </section>

        {/* Explore Other Sports Bar */}
        <section className="section section-light" style={{ padding: '60px 0', borderTop: '1px solid #dbe8f2' }}>
          <div className="page-container">
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
                <div className="section-kicker" style={{ justifyContent: 'center' }}>Other Disciplines</div>
              </MotionFromLeft>
              <MotionFromRight delay={0.08}>
                <h3 style={{ fontSize: '26px', color: '#071524', marginTop: '6px' }}>
                  Explore Other Sports at Meyham
                </h3>
              </MotionFromRight>
            </div>

            <MotionFromLeft delay={0.12} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
              {sportsPrograms
                .filter((p) => p.id !== activeSport.id)
                .map((sport) => {
                  const Icon = sport.icon;
                  return (
                    <button
                      key={sport.id}
                      type="button"
                      className="sport-switch-pill"
                      onClick={() => handleSportClick(sport.id)}
                    >
                      <Icon size={16} color="#00b4d8" />
                      <span>{sport.title}</span>
                      <ArrowRight size={14} color="#0077b6" />
                    </button>
                  );
                })}
            </MotionFromLeft>
          </div>
        </section>

        {/* Trial Booking CTA Band */}
        <section className="cta-band">
          <div className="page-container cta-inner">
            <MotionFromLeft>
              <div className="section-kicker light-kicker">Join the Dojo</div>
              <h2>
                Book your complimentary
                <br />
                <em>{activeSport.title} trial class.</em>
              </h2>
              <p style={{ color: '#a9dff1', fontSize: '15px', marginTop: '10px', maxWidth: '520px' }}>
                Experience our professional coaches, welcoming atmosphere, and certified training facility in Coimbatore.
              </p>
            </MotionFromLeft>
            <MotionFromRight delay={0.1}>
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <button
                  className="button button-yellow"
                  type="button"
                  onClick={() => onNavigate('contact')}
                >
                  Enroll in {activeSport.title} <ArrowRight size={18} />
                </button>
                <button
                  className="button button-ghost"
                  type="button"
                  style={{ color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.4)' }}
                  onClick={handleBackToAll}
                >
                  View All Sports
                </button>
              </div>
            </MotionFromRight>
          </div>
        </section>
      </div>
    );
  }

  /* =========================================================================
     MAIN SPORTS TRAINING PAGE (Grid with 7 Separate Cards)
     ========================================================================= */
  return (
    <PageLayout
      kicker="Sports training programmes"
      title={
        <>
          Train with intent.
          <br />
          <em>Move with confidence.</em>
        </>
      }
      intro="Explore certified coaching that strengthens the body, sharpens the mind, and keeps traditional and competitive athletic excellence in motion."
      accent="training"
    >
      {/* Intro & Filter Bar Section */}
      <section className="section section-light training-page-section">
        <div className="page-container">
          <div className="training-intro-row">
            <div>
              <MotionFromLeft>
                <div className="section-kicker">What we teach</div>
              </MotionFromLeft>
              <MotionFromRight delay={0.08}>
                <h2 style={{ fontSize: '36px', color: '#071c2d', marginTop: '6px' }}>
                  4 Disciplines of Excellence
                </h2>
              </MotionFromRight>
            </div>
            <MotionFromLeft delay={0.14}>
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#3b586f', maxWidth: '560px' }}>
                Every programme is designed to meet students where they are, then help them go further with safe, structured coaching, age-appropriate progression, and an infectious energetic atmosphere. Click any sport below to view its full curriculum, belt syllabus, and training tracks.
              </p>
            </MotionFromLeft>
          </div>

          {/* Interactive Category Filter Pills */}
          <MotionFromRight delay={0.1} className="sports-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`sports-filter-pill ${selectedCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="sports-filter-count">{cat.count}</span>
              </button>
            ))}
          </MotionFromRight>

          {/* Dedicated Cards Grid: All Sports as Separate Cards */}
          <div className="sports-card-grid">
            {filteredPrograms.map((program, index) => {
              const Icon = program.icon;
              const isKarate = program.id === 'karate';
              const MotionCard = index % 2 === 0 ? MotionFromLeft : MotionFromRight;

              return (
                <MotionCard
                  key={program.id}
                  delay={(index % 4) * 0.08}
                  className={`sport-feature-card ${isKarate ? 'is-karate-highlight' : ''}`}
                  onClick={() => handleSportClick(program.id)}
                  title={`Click to view ${program.title} detail page & syllabus`}
                >
                  <div>
                    {/* Card Top Row: Number, Category & Status */}
                    <div className="sport-card-top">
                      <div className="sport-card-index">0{index + 1}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span className="sport-card-category-badge">{program.category}</span>
                        {isKarate && (
                          <span className="sport-card-flagship-badge">★ Featured Dojo</span>
                        )}
                      </div>
                    </div>

                    {/* Card Header: Big Glowing Icon, Title & Tag */}
                    <div className="sport-card-header">
                      <div className="sport-card-icon-wrap">
                        <Icon size={32} strokeWidth={1.8} />
                      </div>
                      <div>
                        <span className="sport-card-tag">{program.tag}</span>
                        <h3 className="sport-card-title">{program.title}</h3>
                      </div>
                    </div>

                    {/* Description Paragraph with Larger Readable Font */}
                    <p className="sport-card-desc">
                      {program.detail}
                    </p>

                    {/* Meta Row: Age Group */}
                    <div className="sport-card-meta">
                      <div className="sport-meta-item">
                        <Users size={15} color="#007bb5" />
                        <span>{program.ageGroup}</span>
                      </div>
                    </div>

                    {/* Benefits Checklist */}
                    <ul className="sport-card-benefits">
                      {program.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="sport-benefit-item">
                          <Check size={14} color="#00b4d8" strokeWidth={2.5} />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Card Action Footer */}
                  <div className="sport-card-footer">
                    <button
                      type="button"
                      className="sport-card-cta-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSportClick(program.id);
                      }}
                    >
                      <span>Explore {program.title} &amp; Syllabus</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </MotionCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Weekly Batches Overview Section */}
      <section className="section" style={{ background: '#f0f5fa', padding: '75px 0', borderTop: '1px solid #d9e6f0' }}>
        <div className="page-container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px' }}>
            <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="section-kicker" style={{ justifyContent: 'center' }}>Training Options</div>
            </MotionFromLeft>
            <MotionFromRight delay={0.08}>
              <h2 style={{ fontSize: '34px', color: '#071c2d', marginTop: '6px' }}>Flexible Batch Options</h2>
            </MotionFromRight>
            <MotionFromLeft delay={0.14}>
              <p style={{ color: '#3b586f', fontSize: '15.5px', marginTop: '10px' }}>
                We offer morning, evening, and weekend batches structured for school students, college athletes, and working adults across all branches.
              </p>
            </MotionFromLeft>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '24px' }}>
            <MotionFromLeft className="batch-overview-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#007bb5', fontWeight: 700, fontSize: '16px', marginBottom: '14px' }}>
                <Calendar size={18} /> Morning Batches
              </div>
              <h3 style={{ fontSize: '22px', color: '#071c2d', marginBottom: '8px' }}>Early Conditioning</h3>
              <p style={{ fontSize: '14.5px', color: '#557288', lineHeight: 1.65 }}>
                Ideal for adults, early risers, and competitive athletes focusing on fitness conditioning, Archery, and advanced Karate.
              </p>
              <div style={{ marginTop: '16px', fontSize: '13.5px', fontWeight: 700, color: '#169c46' }}>
                ✓ Available across branches
              </div>
            </MotionFromLeft>

            <MotionFromRight delay={0.08} className="batch-overview-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#0077b6', fontWeight: 700, fontSize: '16px', marginBottom: '14px' }}>
                <Clock size={18} /> Evening Batches
              </div>
              <h3 style={{ fontSize: '22px', color: '#071c2d', marginBottom: '8px' }}>Regular Sessions</h3>
              <p style={{ fontSize: '14.5px', color: '#557288', lineHeight: 1.65 }}>
                After-school batches specifically tailored for kids, juniors, and teens practicing Karate, Silambam, and Girls Self-Defense.
              </p>
              <div style={{ marginTop: '16px', fontSize: '13.5px', fontWeight: 700, color: '#169c46' }}>
                ✓ Age-segregated training groups
              </div>
            </MotionFromRight>

            <MotionFromLeft delay={0.14} className="batch-overview-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#169c46', fontWeight: 700, fontSize: '16px', marginBottom: '14px' }}>
                <Sparkles size={18} /> Weekend Special Batches
              </div>
              <h3 style={{ fontSize: '22px', color: '#071c2d', marginBottom: '8px' }}>Weekend Sessions</h3>
              <p style={{ fontSize: '14.5px', color: '#557288', lineHeight: 1.65 }}>
                Dedicated intensive sessions for self-defense workshops, weapon combat mastery, and advanced tournament sparring drills.
              </p>
              <div style={{ marginTop: '16px', fontSize: '13.5px', fontWeight: 700, color: '#169c46' }}>
                ✓ Free demo trial available
              </div>
            </MotionFromLeft>
          </div>
        </div>
      </section>

      {/* Training Note Section */}
      <section className="section training-note-section">
        <div className="page-container training-note">
          <MotionFromLeft>
            <div className="note-icon">
              <Shield size={32} />
            </div>
            <div>
              <div className="section-kicker">For every body, every beginning</div>
              <h2>
                Come as you are.
                <br />
                <em>Leave stronger.</em>
              </h2>
            </div>
          </MotionFromLeft>
          <MotionFromRight delay={0.1}>
            <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#3b586f' }}>
              Whether you are taking your first step or preparing for your next state or national tournament, our coaches create room for your pace, your goals, and your transformation.
            </p>
          </MotionFromRight>
        </div>
      </section>

      {/* CTA Band */}
      <section className="cta-band">
        <div className="page-container cta-inner">
          <MotionFromLeft>
            <div className="section-kicker light-kicker">Ready to begin?</div>
            <h2>
              Book a complimentary
              <br />
              <em>demo class today.</em>
            </h2>
          </MotionFromLeft>
          <MotionFromRight delay={0.1}>
            <button
              className="button button-yellow"
              type="button"
              onClick={() => onNavigate('contact')}
            >
              Enroll in Sports Training <ArrowRight size={18} />
            </button>
          </MotionFromRight>
        </div>
      </section>
    </PageLayout>
  );
}
