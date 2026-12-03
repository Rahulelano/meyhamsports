import { useState } from 'react';
import {
  Check,
  Trophy,
  Award,
  Medal,
  Star,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Calendar,
  ChevronRight,
  TrendingUp,
  Flame,
  CheckCircle2,
} from 'lucide-react';
import type { Page } from '../types';
import { PageLayout } from '../components/PageLayout';
import { achievementsList } from '../data/academyData';
import { MotionFromLeft, MotionFromRight } from '../components/MotionSection';

interface AchievementsPageProps {
  onNavigate: (page: Page) => void;
}

export function AchievementsPage({ onNavigate }: AchievementsPageProps) {
  // Category filter state
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Interactive timeline selected index
  const [selectedTimelineIndex, setSelectedTimelineIndex] = useState<number>(5);

  const categories = [
    { id: 'all', label: 'All Honors', count: achievementsList.length },
    { id: 'Special Honor', label: 'World Records & Special', count: achievementsList.filter(a => a.category === 'Special Honor').length },
    { id: 'International', label: 'International', count: achievementsList.filter(a => a.category === 'International').length },
    { id: 'National', label: 'National Championships', count: achievementsList.filter(a => a.category === 'National').length },
    { id: 'State', label: 'State & District', count: achievementsList.filter(a => a.category === 'State' || a.category === 'District').length },
  ];

  const filteredAchievements =
    selectedCategory === 'all'
      ? achievementsList
      : selectedCategory === 'State'
        ? achievementsList.filter((item) => item.category === 'State' || item.category === 'District')
        : achievementsList.filter((item) => item.category === selectedCategory);

  const timelineEvents = [
    {
      year: '2015',
      title: 'The Discipline Begins',
      badge: 'Foundation',
      desc: 'Sensei S. Shabarish Kumar dedicated his life to traditional martial arts, training under revered masters across Tamil Nadu.',
    },
    {
      year: '2018',
      title: 'State Championship Podiums',
      badge: 'State Honors',
      desc: 'Secured state-level championship medals in Target Recurve Archery and traditional Silambam staff combat.',
    },
    {
      year: '2021',
      title: 'International Karate Gold',
      badge: 'Malaysia Meet',
      desc: 'Secured 1st Place Gold Medal victory representing India on the international martial arts championship stage in Malaysia.',
    },
    {
      year: '2023',
      title: 'Best Silambam Master Award',
      badge: 'Master Honor',
      desc: 'Conferred with the prestigious Best Silambam Master Award 2023 for traditional weapon mastery and cultural heritage preservation.',
    },
    {
      year: '2024',
      title: 'World Records & International Titles',
      badge: 'World Record',
      desc: 'Guinness World Records in Karate and Silambam, 4 Hours Non-Stop Silambam World Record, and Coimbatore International Championship.',
    },
    {
      year: '2025',
      title: 'Best Martial Arts Coach Award',
      badge: 'Elite Awards',
      desc: 'Honored as Best Martial Arts Coach of the Year at Elite Awards Edition 7 (Coimbatore) for transformative grassroots athletic leadership.',
    },
    {
      year: '2026',
      title: 'SGADF National Tournament in Munnar',
      badge: 'National Title',
      desc: 'Championship winners and podium medal sweep at the prestigious SGADF National Tournament in Munnar.',
    },
  ];

  const tallyMetrics = [
    { count: '10+', label: 'Years of Coaching Mastery', sub: 'Dedicated athletic excellence in Tamil Nadu' },
    { count: '50+', label: 'Championship Medals', sub: 'Across Karate, Silambam & Archery tournaments' },
    { count: '#1', label: 'Guinness World Record', sub: 'Officially verified world endurance benchmark' },
    { count: '100%', label: 'Certified Black Belt Rate', sub: 'Accredited international grading syllabus' },
  ];

  // Helper for category badge styling
  const getCategoryStyle = (category: string) => {
    switch (category) {
      case 'International':
        return { background: 'rgba(22, 156, 70, 0.12)', color: '#169c46', border: '1px solid rgba(22, 156, 70, 0.28)' };
      case 'Special Honor':
        return { background: 'rgba(0, 180, 216, 0.12)', color: '#0077b6', border: '1px solid rgba(0, 180, 216, 0.28)' };
      case 'National':
        return { background: 'rgba(7, 21, 36, 0.08)', color: '#071524', border: '1px solid rgba(7, 21, 36, 0.2)' };
      case 'State':
        return { background: 'rgba(56, 189, 248, 0.15)', color: '#0284c7', border: '1px solid rgba(56, 189, 248, 0.3)' };
      default:
        return { background: '#eef5fa', color: '#007bb5', border: '1px solid #d3e5f0' };
    }
  };

  // Helper for card icons
  const getAchievementIcon = (category: string, title: string) => {
    if (title.includes('Guinness') || title.includes('Coach of the Year')) return Trophy;
    if (category === 'International') return Medal;
    if (category === 'National') return Award;
    if (title.includes('Dan') || title.includes('Judge')) return ShieldCheck;
    return Star;
  };

  return (
    <PageLayout
      kicker="Our achievements &amp; honors"
      title={
        <>
          Proof in the
          <br />
          <em>pursuit.</em>
        </>
      }
      intro="Every medal is a milestone. Every milestone reflects the work, heart, consistency, and champion mindset behind it."
      accent="achievements"
    >
      {/* Top Interactive Metric Counters Strip */}
      <section className="section section-light" style={{ padding: '48px 0 20px' }}>
        <div className="page-container">
          <div className="achievement-metrics-strip">
            {tallyMetrics.map((metric, idx) => {
              const MotionCard = idx % 2 === 0 ? MotionFromLeft : MotionFromRight;
              return (
                <MotionCard key={idx} delay={idx * 0.08} className="achievement-metric-card">
                  <strong className="achievement-metric-count">{metric.count}</strong>
                  <span className="achievement-metric-label">{metric.label}</span>
                  <small className="achievement-metric-sub">{metric.sub}</small>
                </MotionCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Real Coach Photo & Hall of Fame Showcase Section */}
      <section className="section section-light achievements-section" style={{ paddingTop: '20px' }}>
        <div className="page-container">
          <div className="achievement-coach-showcase">
            <MotionFromLeft className="achievement-coach-img-wrapper">
              <img
                src="/images/coach-award.jpg"
                alt="Sensei S. Shabarish Kumar - Best Martial Arts Coach of the Year 2025"
                className="achievement-coach-img"
              />
              <div className="achievement-photo-badge">
                <div className="achievement-badge-icon">
                  <Trophy size={22} color="#38bdf8" />
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '13.5px', color: '#ffffff', letterSpacing: '0.02em' }}>
                    Best Martial Arts Coach of the Year 2025
                  </strong>
                  <span style={{ fontSize: '11px', color: '#8ec5e8' }}>
                    Elite Awards Edition 7 · Coimbatore
                  </span>
                </div>
              </div>
            </MotionFromLeft>

            <MotionFromRight delay={0.1} className="achievement-coach-details">
              <div className="section-kicker">Hall of Fame Master</div>
              <h2 style={{ fontSize: '36px', color: '#071524', marginTop: '6px', marginBottom: '8px' }}>
                Sensei S. Shabarish Kumar
              </h2>
              <p style={{ color: '#007bb5', fontSize: '13.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
                Founder &amp; Chief Instructor · Meyham Sports Academy
              </p>
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#3b586f', marginBottom: '22px' }}>
                Under the leadership of Sensei S. Shabarish Kumar, Meyham Sports Academy has grown from a passionate grassroots vision into one of Tamil Nadu&apos;s most decorated athletic institutions. Holding an internationally certified 4th Dan Black Belt in Malaysia, an International Gold Medal in Malaysia 2026, and verified Guinness World Records, Sensei instills Olympic discipline and champion character into every student.
              </p>

              <div className="achievement-credentials-grid">
                <div className="cred-item">
                  <Trophy size={20} color="#00b4d8" />
                  <div>
                    <strong>Guinness World Record</strong>
                    <small>Official Verified World Record</small>
                  </div>
                </div>
                <div className="cred-item">
                  <Award size={20} color="#169c46" />
                  <div>
                    <strong>Coach of the Year 2025</strong>
                    <small>Elite Awards Edition 7</small>
                  </div>
                </div>
                <div className="cred-item">
                  <Medal size={20} color="#0077b6" />
                  <div>
                    <strong>Malaysia Gold Medalist 2026</strong>
                    <small>International 1st Place</small>
                  </div>
                </div>
                <div className="cred-item">
                  <ShieldCheck size={20} color="#071524" />
                  <div>
                    <strong>4th Dan Black Belt (Malaysia)</strong>
                    <small>International Black Belt Certification</small>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '14px', marginTop: '28px', flexWrap: 'wrap' }}>
                <button
                  className="button button-yellow"
                  type="button"
                  onClick={() => onNavigate('contact')}
                >
                  Train with Sensei <ArrowRight size={16} />
                </button>
                <button
                  className="button button-ghost"
                  type="button"
                  style={{ color: '#071524', borderColor: '#d0e2ee' }}
                  onClick={() => onNavigate('sports')}
                >
                  Explore Coaching Programs
                </button>
              </div>
            </MotionFromRight>
          </div>
        </div>
      </section>

      {/* Interactive Category Filter & Achievements Cards Grid */}
      <section className="section" style={{ background: '#f5f9fc', padding: '75px 0', borderTop: '1px solid #dce8f2' }}>
        <div className="page-container">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 36px' }}>
            <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="section-kicker" style={{ justifyContent: 'center' }}>Official Honors</div>
            </MotionFromLeft>
            <MotionFromRight delay={0.08}>
              <h2 style={{ fontSize: '36px', color: '#071524', marginTop: '6px' }}>
                Recognized Honors &amp; Medals
              </h2>
            </MotionFromRight>
            <MotionFromLeft delay={0.14}>
              <p style={{ color: '#3b586f', fontSize: '15.5px', marginTop: '8px' }}>
                Click any category filter below to explore our verified world records, international medals, national titles, and state recognitions.
              </p>
            </MotionFromLeft>
          </div>

          {/* Interactive Category Filter Pills */}
          <MotionFromLeft delay={0.1} className="achievements-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`achievements-filter-pill ${selectedCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <span>{cat.label}</span>
                <span className="achievements-filter-count">{cat.count}</span>
              </button>
            ))}
          </MotionFromLeft>

          {/* Elevated Interactive Animated Cards Grid */}
          <div className="achievements-interactive-grid">
            {filteredAchievements.map((item, idx) => {
              const IconComponent = getAchievementIcon(item.category, item.title);
              const badgeStyle = getCategoryStyle(item.category);
              const MotionCard = idx % 2 === 0 ? MotionFromLeft : MotionFromRight;

              return (
                <MotionCard key={idx} delay={(idx % 4) * 0.08} className="achievement-card">
                  <div>
                    {/* Top row: Category tag, Discipline & Year / Tier */}
                    <div className="achievement-card-header">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span className="achievement-category-tag" style={badgeStyle}>
                          {item.category}
                        </span>
                        {item.discipline && (
                          <span className="achievement-discipline-tag">
                            {item.discipline}
                          </span>
                        )}
                      </div>
                      {item.year && (
                        <span className="achievement-year-badge">
                          {item.year}
                        </span>
                      )}
                    </div>

                    {/* Card Title & Icon */}
                    <div className="achievement-card-body">
                      <div className="achievement-card-icon-wrap">
                        <IconComponent size={26} color="#0077b6" />
                      </div>
                      <h3 className="achievement-card-title">{item.title}</h3>
                    </div>

                    {/* Readable Description with Larger Typography */}
                    <p className="achievement-card-desc">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Footer: Verified Mark */}
                  <div className="achievement-card-footer">
                    <span className="achievement-verified-tag">
                      <CheckCircle2 size={14} color="#00b4d8" />
                      <span>Verified Academy Honor</span>
                    </span>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#007bb5', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Meyham Dojo
                    </span>
                  </div>
                </MotionCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Milestone Timeline Section */}
      <section className="section section-light" style={{ padding: '75px 0' }}>
        <div className="page-container">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px' }}>
            <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="section-kicker" style={{ justifyContent: 'center' }}>Championship Journey</div>
            </MotionFromLeft>
            <MotionFromRight delay={0.08}>
              <h2 style={{ fontSize: '36px', color: '#071524', marginTop: '6px' }}>
                The Road to Global Distinction
              </h2>
            </MotionFromRight>
            <MotionFromLeft delay={0.14}>
              <p style={{ color: '#3b586f', fontSize: '15.5px', marginTop: '8px' }}>
                From initial rigorous discipline to verified Guinness World Records and international podium finishes, explore our defining milestones.
              </p>
            </MotionFromLeft>
          </div>

          {/* Timeline Steps */}
          <div className="achievement-timeline-grid">
            {timelineEvents.map((event, idx) => {
              const isSelected = selectedTimelineIndex === idx;
              const MotionCard = idx % 2 === 0 ? MotionFromLeft : MotionFromRight;
              return (
                <MotionCard
                  key={idx}
                  delay={(idx % 4) * 0.08}
                  className={`achievement-timeline-card ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedTimelineIndex(idx)}
                >
                  <div className="timeline-card-top">
                    <span className="timeline-year">{event.year}</span>
                    <span className="timeline-badge">{event.badge}</span>
                  </div>
                  <h3 className="timeline-title">{event.title}</h3>
                  <p className="timeline-desc">{event.desc}</p>
                </MotionCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Milestone Motivation Ribbon */}
      <section className="section milestone-section">
        <div className="page-container milestone-grid">
          <MotionFromLeft>
            <div className="section-kicker">The standard we set</div>
            <h2>
              Celebrate the win.
              <br />
              <em>Respect the work.</em>
            </h2>
            <p style={{ color: '#a6cfe8', fontSize: '15.5px', lineHeight: 1.65, marginTop: '12px', maxWidth: '460px' }}>
              Every medal is forged in everyday discipline, humility, and unwavering commitment on the training mat.
            </p>
          </MotionFromLeft>
          <MotionFromRight delay={0.1} className="milestone-stat">
            <strong>100%</strong>
            <span>
              commitment
              <br />
              in every class
            </span>
          </MotionFromRight>
          <MotionFromRight delay={0.16}>
            <button
              className="button button-yellow"
              type="button"
              onClick={() => onNavigate('contact')}
            >
              Start your journey <ArrowRight size={18} />
            </button>
          </MotionFromRight>
        </div>
      </section>
    </PageLayout>
  );
}
