import { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
  Trophy,
  Award,
  Users,
  Check,
  Flame,
  Target,
  Zap,
} from 'lucide-react';
import type { Page } from '../types';
import { sportsPrograms } from '../data/academyData';
import { RunningWordsRibbon } from '../components/RunningWordsRibbon';
import { MotionFromLeft, MotionFromRight } from '../components/MotionSection';

interface HomePageProps {
  onNavigate: (page: Page, sportId?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  // Interactive Hero Sport Selector
  const [activeHeroSportId, setActiveHeroSportId] = useState<string>('karate');
  const activeHeroSport = sportsPrograms.find((p) => p.id === activeHeroSportId) || sportsPrograms[0];

  // Interactive Program Filter Chip
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'martial' | 'precision' | 'fitness'>('all');

  // Filtered sports for the Move with Purpose section
  const filteredPrograms = sportsPrograms.filter((p) => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'martial') return p.id === 'karate' || p.id === 'silambam';
    if (selectedCategory === 'precision') return p.id === 'archery';
    if (selectedCategory === 'fitness') return p.id === 'self-defense';
    return true;
  });

  // Carousel State & Logic
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const checkScrollButtons = () => {
    if (carouselRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
      const cardWidth = 296; // 280px + 16px gap
      setCurrentSlideIndex(Math.round(scrollLeft / cardWidth));
    }
  };

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const cardWidth = 296;
      const scrollAmount = direction === 'left' ? -cardWidth * 2 : cardWidth * 2;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollToSlide = (index: number) => {
    if (carouselRef.current) {
      const cardWidth = 296;
      carouselRef.current.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const el = carouselRef.current;
    if (el) {
      checkScrollButtons();
      el.addEventListener('scroll', checkScrollButtons);
      return () => el.removeEventListener('scroll', checkScrollButtons);
    }
  }, [filteredPrograms]);

  // Interactive Meyham Way Pillar Tab
  const [activePillar, setActivePillar] = useState<number>(0);
  const pillars = [
    {
      title: 'Mind & Body Discipline',
      subtitle: 'Strong bodies. Sharper minds.',
      quote: '“A champion is built in the small choices made every day.”',
      author: 'S. Shabarish Kumar, Founder & Chief Instructor',
      description:
        'We pair authentic sports coaching with values that stay long after the session ends: courage, focus, respect, and resilience. Every technique begins with still focus and purposeful practice.',
    },
    {
      title: 'Tournament Excellence',
      subtitle: 'From local mats to world stages.',
      quote: '“Success in competition is merely the echo of daily discipline.”',
      author: 'International Coaching Panel',
      description:
        'With structured belt grading, tournament drills, and match simulations, our students consistently earn podium finishes at District, State, National, and International championships.',
    },
    {
      title: 'Traditional Heritage',
      subtitle: 'Rooted in timeless martial arts.',
      quote: '“Preserving traditional art forms empowers our future generations.”',
      author: 'Silambam & Traditional Sports Division',
      description:
        'We honor ancient Tamil traditions like Silambam while leveraging modern sports science and biomechanics to deliver safe, progressive, and highly effective athletic coaching.',
    },
  ];

  const HeroIcon = activeHeroSport.icon;

  return (
    <>
      {/* Redesigned & Animated Hero Section */}
      <section className="hero-section" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="hero-glow-pulse" style={{ top: '-10%', right: '15%' }} />
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />

        <div className="page-container hero-grid" style={{ position: 'relative', zIndex: 2 }}>
          {/* Left Column: Hero Content */}
          <div className="hero-content">
            <MotionFromLeft className="eyebrow">
              <span className="eyebrow-line" /> Est. 2015 · Learn. Train. Excel.
            </MotionFromLeft>

            <MotionFromRight delay={0.08}>
              <h1 style={{ marginTop: '12px' }}>
                Build your
                <br />
                <em>inner champion.</em>
              </h1>
            </MotionFromRight>

            <MotionFromLeft delay={0.16}>
              <p className="hero-intro">
                Where discipline meets movement, and every athlete discovers what they are capable of achieving through world-class training in martial arts and sports.
              </p>
            </MotionFromLeft>

            <MotionFromRight delay={0.24}>
              <div className="hero-actions">
                <button
                  className="button button-yellow"
                  type="button"
                  onClick={() => onNavigate('sports')}
                >
                  Explore sports <ArrowRight size={18} />
                </button>
                <button
                  className="button button-ghost"
                  type="button"
                  onClick={() => onNavigate('branches')}
                >
                  8 Branches <ChevronRight size={17} />
                </button>
                <button
                  className="button button-ghost"
                  type="button"
                  onClick={() => onNavigate('about')}
                >
                  Our story <ChevronRight size={17} />
                </button>
              </div>
            </MotionFromRight>

            <MotionFromLeft delay={0.3}>
              <div className="hero-proof">
                <div className="proof-avatars">
                  <span>SK</span>
                  <span>MA</span>
                  <span>+</span>
                </div>
                <div>
                  <strong>One academy. Many victories.</strong>
                  <small>Training minds, bodies and character across Tamil Nadu.</small>
                </div>
              </div>
            </MotionFromLeft>
          </div>

          {/* Right Column: Interactive Sports Showcase & Arena Visual */}
          <MotionFromRight delay={0.2} className="hero-visual">
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />

            {/* Floating Top Badge */}
            <div className="floating-badge-top">
              <Trophy size={16} color="#38bdf8" />
              <span>Guinness Record Verified</span>
            </div>

            {/* Floating Bottom Badge */}
            <div className="floating-badge-bottom">
              <Sparkles size={16} color="#38bdf8" />
              <span>500+ Champions Coached</span>
            </div>

            {/* Interactive Sports Showcase Card */}
            <div className="hero-interactive-card">
              {/* Interactive Tabs */}
              <div className="hero-tabs-row" role="tablist" aria-label="Select Sport">
                {sportsPrograms.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`hero-tab-btn ${activeHeroSportId === p.id ? 'is-active' : ''}`}
                    onClick={() => setActiveHeroSportId(p.id)}
                  >
                    {p.title}
                  </button>
                ))}
              </div>

              {/* Active Sport Display */}
              <div className="hero-sport-header" style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '16px' }}>
                <div className="hero-sport-icon-box" style={{ width: '56px', height: '56px', borderRadius: '14px', background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(0, 180, 216, 0.08) 100%)', border: '1px solid rgba(56, 189, 248, 0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <HeroIcon size={28} color="#38bdf8" strokeWidth={1.8} />
                </div>
                <div>
                  <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#38bdf8' }}>
                    {activeHeroSport.tag}
                  </span>
                  <h3 className="hero-sport-title" style={{ fontSize: '24px', fontWeight: 800, color: '#ffffff', margin: '2px 0 0', letterSpacing: '0.02em' }}>
                    {activeHeroSport.title} Training
                  </h3>
                </div>
              </div>

              <p style={{ fontSize: '13px', color: '#b5d4e8', lineHeight: 1.6, margin: '0 0 16px' }}>
                {activeHeroSport.detail}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '11px', fontWeight: 600, background: 'rgba(56, 189, 248, 0.12)', color: '#7dd3fc', padding: '4px 10px', borderRadius: '20px', border: '1px solid rgba(56, 189, 248, 0.2)' }}>
                  <Users size={12} color="#38bdf8" /> {activeHeroSport.ageGroup}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '16px' }}>
                <button
                  className="button button-yellow"
                  type="button"
                  style={{ width: '100%', padding: '11px 18px', fontSize: '12px' }}
                  onClick={() => onNavigate('contact')}
                >
                  Book Free {activeHeroSport.title} Demo <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </MotionFromRight>
        </div>
      </section>

      {/* Running Words Ribbon - Activated & Running When Reached */}
      <RunningWordsRibbon
        badge="ACADEMY LIVE"
        theme="dark"
        speedSeconds={32}
      />

      {/* Interactive Quick Stats Section */}
      <section className="quick-stats-section">
        <div className="page-container quick-stats">
          <div className="interactive-stat-card">
            <strong>10+</strong>
            <span>Years of excellence</span>
          </div>
          <div
            className="interactive-stat-card"
            style={{ cursor: 'pointer' }}
            onClick={() => onNavigate('branches')}
            title="View all 8 academy branches"
          >
            <strong>08</strong>
            <span>Training branches</span>
          </div>
          <div className="interactive-stat-card">
            <strong>04</strong>
            <span>Core disciplines</span>
          </div>
          <div className="interactive-stat-card">
            <strong>500+</strong>
            <span>Students coached</span>
          </div>
          <div className="stats-note interactive-stat-card">
            <Sparkles size={18} color="#00b4d8" />
            <span>
              Train for life,
              <br />
              <b>not just medals.</b>
            </span>
          </div>
        </div>
      </section>

      {/* Interactive 01 / The Meyham Way with Tabbed Pillars */}
      <section className="section section-light intro-section">
        <div className="page-container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px', marginBottom: '32px' }}>
            <div>
              <MotionFromLeft>
                <div className="section-kicker">01 / The Meyham way</div>
              </MotionFromLeft>
              <MotionFromRight delay={0.08}>
                <h2 style={{ fontSize: '36px', color: '#071c2d', marginTop: '6px' }}>
                  {pillars[activePillar].subtitle}
                </h2>
              </MotionFromRight>
            </div>

            {/* Interactive Pillar Selector Tabs */}
            <MotionFromRight delay={0.15} style={{ display: 'flex', gap: '8px', background: '#e5eff6', padding: '4px', borderRadius: '12px', flexWrap: 'wrap' }}>
              {pillars.map((pil, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePillar(idx)}
                  style={{
                    border: 0,
                    background: activePillar === idx ? '#071524' : 'transparent',
                    color: activePillar === idx ? '#38bdf8' : '#557288',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {pil.title}
                </button>
              ))}
            </MotionFromRight>
          </div>

          <div className="intro-grid" style={{ alignItems: 'center' }}>
            <MotionFromLeft delay={0.1} className="intro-copy">
              <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#446277' }}>
                {pillars[activePillar].description}
              </p>
              <div style={{ display: 'flex', gap: '14px', marginTop: '24px' }}>
                <button className="button button-primary" type="button" onClick={() => onNavigate('about')}>
                  Discover our story <ArrowRight size={16} />
                </button>
                <button className="text-button" type="button" onClick={() => onNavigate('sports')}>
                  Explore coaching programs <ChevronRight size={16} />
                </button>
              </div>
            </MotionFromLeft>

            <MotionFromRight delay={0.2} className="intro-callout" style={{ borderLeft: '4px solid #00b4d8' }}>
              <Quote size={28} color="#00b4d8" />
              <p>{pillars[activePillar].quote}</p>
              <small>— {pillars[activePillar].author}</small>
            </MotionFromRight>
          </div>
        </div>
      </section>

      {/* 02 / Move with Purpose - Interactive Carousel without paragraphs */}
      <section className="section training-preview-section">
        <div className="page-container">
          <div className="section-heading-row" style={{ flexWrap: 'wrap', gap: '20px', alignItems: 'flex-end' }}>
            <div>
              <MotionFromLeft>
                <div className="section-kicker">02 / Move with purpose</div>
              </MotionFromLeft>
              <MotionFromRight delay={0.08}>
                <h2>
                  Find your <em>discipline.</em>
                </h2>
              </MotionFromRight>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              {/* Category Filter Chips */}
              <MotionFromLeft delay={0.12} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button
                  type="button"
                  className={`filter-chip-btn ${selectedCategory === 'all' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedCategory('all');
                    scrollToSlide(0);
                  }}
                >
                  All 4 Disciplines
                </button>
                <button
                  type="button"
                  className={`filter-chip-btn ${selectedCategory === 'martial' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedCategory('martial');
                    scrollToSlide(0);
                  }}
                >
                  Martial Arts
                </button>
                <button
                  type="button"
                  className={`filter-chip-btn ${selectedCategory === 'precision' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedCategory('precision');
                    scrollToSlide(0);
                  }}
                >
                  Precision
                </button>
                <button
                  type="button"
                  className={`filter-chip-btn ${selectedCategory === 'fitness' ? 'is-active' : ''}`}
                  onClick={() => {
                    setSelectedCategory('fitness');
                    scrollToSlide(0);
                  }}
                >
                  Defense &amp; Fitness
                </button>
              </MotionFromLeft>

              {/* Prev / Next Carousel Arrow Buttons */}
              <MotionFromRight delay={0.12} style={{ display: 'flex', gap: '8px' }}>
                <button
                  className="carousel-nav-btn"
                  type="button"
                  onClick={() => scrollCarousel('left')}
                  disabled={!canScrollLeft}
                  aria-label="Previous sports"
                  title="Previous"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  className="carousel-nav-btn"
                  type="button"
                  onClick={() => scrollCarousel('right')}
                  disabled={!canScrollRight}
                  aria-label="Next sports"
                  title="Next"
                >
                  <ChevronRight size={20} />
                </button>
              </MotionFromRight>
            </div>
          </div>

          {/* Interactive Carousel Track without paragraphs in cards */}
          <MotionFromRight delay={0.18} className="program-carousel-wrapper">
            <div className="program-carousel-track" ref={carouselRef}>
              {filteredPrograms.map((program) => {
                const Icon = program.icon;
                return (
                  <article
                    className="program-carousel-card"
                    key={program.id}
                    onClick={() => onNavigate('sports', program.id)}
                  >
                    <div>
                      <div className="card-icon" style={{ background: '#e0f4fc', color: '#0077b6', width: '50px', height: '50px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '18px' }}>
                        <Icon size={26} strokeWidth={1.8} />
                      </div>
                      <span style={{ color: '#0077b6', textTransform: 'uppercase', letterSpacing: '0.14em', fontSize: '10px', fontWeight: 800 }}>
                        {program.tag}
                      </span>
                      <h3 style={{ fontSize: '26px', fontWeight: 800, color: '#071524', margin: '8px 0 0', letterSpacing: '0.01em' }}>
                        {program.title}
                      </h3>
                    </div>

                    <div style={{ marginTop: '26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #eef5fa', paddingTop: '14px' }}>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: '#557288' }}>
                        {program.ageGroup}
                      </span>
                      <div style={{ color: '#00b4d8', display: 'flex', alignItems: 'center' }}>
                        <ArrowUpRight size={18} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Pagination Dots */}
            {filteredPrograms.length > 3 && (
              <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginTop: '16px' }}>
                {filteredPrograms.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`carousel-dot ${currentSlideIndex === idx ? 'is-active' : ''}`}
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </MotionFromRight>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <button
              className="button button-primary"
              type="button"
              onClick={() => onNavigate('sports')}
            >
              View Full Training Curriculum <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Why Choose Meyham Section */}
      <section className="section section-light" style={{ borderTop: '1px solid #e2edf5', padding: '70px 0' }}>
        <div className="page-container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 48px' }}>
            <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="section-kicker" style={{ justifyContent: 'center' }}>Why Meyham Sports Academy</div>
            </MotionFromLeft>
            <MotionFromRight delay={0.08}>
              <h2 style={{ fontSize: '36px', lineHeight: 1.15, color: '#071c2d', marginTop: '10px' }}>
                Where passion transforms into <em>national achievement.</em>
              </h2>
            </MotionFromRight>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))', gap: '24px' }}>
            <MotionFromLeft delay={0.1} className="interactive-stat-card" style={{ background: 'white', padding: '32px 28px', borderRadius: '16px', border: '1px solid #e1ecf4', boxShadow: '0 8px 24px rgba(7,28,45,.04)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#e0f4fc', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', color: '#0077b6' }}>
                <Trophy size={26} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#071c2d', marginBottom: '10px' }}>
                Guinness World Record Coaching
              </h3>
              <p style={{ fontSize: '14px', color: '#557288', lineHeight: 1.6 }}>
                Train directly under internationally decorated coaches with verified world records and certified master ranks.
              </p>
            </MotionFromLeft>

            <MotionFromRight delay={0.18} className="interactive-stat-card" style={{ background: 'white', padding: '32px 28px', borderRadius: '16px', border: '1px solid #e1ecf4', boxShadow: '0 8px 24px rgba(7,28,45,.04)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#e0f4fc', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', color: '#0077b6' }}>
                <Award size={26} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#071c2d', marginBottom: '10px' }}>
                Structured Belt &amp; Level Grading
              </h3>
              <p style={{ fontSize: '14px', color: '#557288', lineHeight: 1.6 }}>
                Clear milestones and official belt tests from white belt through black belt recognized by national federations.
              </p>
            </MotionFromRight>

            <MotionFromLeft delay={0.26} className="interactive-stat-card" style={{ background: 'white', padding: '32px 28px', borderRadius: '16px', border: '1px solid #e1ecf4', boxShadow: '0 8px 24px rgba(7,28,45,.04)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#edfdf2', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', color: '#169c46' }}>
                <Users size={26} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#071c2d', marginBottom: '10px' }}>
                All Ages &amp; Skill Levels
              </h3>
              <p style={{ fontSize: '14px', color: '#557288', lineHeight: 1.6 }}>
                Tailored age groups from toddlers (age 4+) and school students to working professionals and tournament athletes.
              </p>
            </MotionFromLeft>
          </div>
        </div>
      </section>

      {/* Running Words Motivation Ribbon - Reverse Gliding Ticker */}
      <RunningWordsRibbon
        words={[
          '✦ UNLEASH YOUR INNER CHAMPION',
          '✦ 8 TRAINING CENTERS IN COIMBATORE',
          '✦ KARATE KATA & KUMITE',
          '✦ TRADITIONAL TAMIL SILAMBAM',
          '✦ OLYMPIC TARGET ARCHERY',
          '✦ GIRLS DEFENSE & EMPOWERMENT',
          '✦ FREE TRIAL DEMO CLASS AVAILABLE',
          '✦ ADMISSIONS OPEN: 077085 38250 / 082700 79117',
          '✦ GUINNESS WORLD RECORD HOLDERS',
          '✦ MEYHAM SPORTS ACADEMY',
        ]}
        theme="accent"
        speedSeconds={28}
        direction="right"
        badge="JOIN THE ACADEMY"
      />

      {/* CTA Band */}
      <section className="cta-band">
        <div className="page-container cta-inner">
          <MotionFromLeft>
            <div>
              <div className="section-kicker light-kicker">03 / Your next chapter</div>
              <h2>
                Ready to train
                <br />
                <em>like a champion?</em>
              </h2>
            </div>
          </MotionFromLeft>
          <MotionFromRight delay={0.15}>
            <button
              className="button button-yellow"
              type="button"
              onClick={() => onNavigate('contact')}
            >
              Join Meyham today <ArrowRight size={18} />
            </button>
          </MotionFromRight>
        </div>
      </section>
    </>
  );
}
