import { useState } from 'react';
import {
  ArrowRight,
  Check,
  Award,
  ShieldCheck,
  HeartHandshake,
  Eye,
  Trophy,
  Sparkles,
  Users,
  Compass,
  Target,
} from 'lucide-react';
import type { Page } from '../types';
import { PageLayout } from '../components/PageLayout';
import { MotionFromLeft, MotionFromRight } from '../components/MotionSection';

interface AboutPageProps {
  onNavigate: (page: Page, sportId?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  // Interactive Pillar Selection State
  const [selectedPillar, setSelectedPillar] = useState<number>(0);

  const pillars = [
    {
      id: 0,
      icon: ShieldCheck,
      color: '#007bb5',
      title: 'Discipline First',
      description:
        'We believe true physical prowess is rooted in respectful conduct, punctual habits, and internal self-restraint. Discipline is not a restriction, but the foundation of all athletic freedom.',
      takeaway: 'Develops focus, emotional balance & lifelong self-respect.',
    },
    {
      id: 1,
      icon: Award,
      color: '#007bb5',
      title: 'Authentic Pedagogy',
      description:
        'Traditional forms are taught in their purest lineage alongside modern athletic biomechanics and tournament rules. Every belt test follows rigorous, internationally accredited syllabi.',
      takeaway: 'Preserves martial heritage with world-class tournament training.',
    },
    {
      id: 2,
      icon: HeartHandshake,
      color: '#169c46',
      title: 'Safety & Support',
      description:
        'We maintain strict safety protocols, high-grade mats, and personalized coaching to prevent injuries and nurture confidence for athletes of every beginning and background.',
      takeaway: 'Injury-prevention conditioning with supportive mentorship.',
    },
    {
      id: 3,
      icon: Eye,
      color: '#0ea5e9',
      title: 'Focus & Calm',
      description:
        'Athletes learn mental focus and composure under pressure, helping them excel in school, examinations, and daily life. Stillness of mind creates speed of reaction.',
      takeaway: 'Cultivates mindfulness, stress management & laser clarity.',
    },
  ];

  const sportsTags = [
    'Karate',
    'Silambam',
    'Archery',
    "Girls' self-defense",
  ];

  return (
    <PageLayout
      kicker="About the academy"
      title={
        <>
          The journey behind
          <br />
          <em>the tiger.</em>
        </>
      }
      intro="A dream begins with passion. At Meyham Sports Academy, that passion has grown into an inspiring journey of excellence, martial heritage, and champion spirit."
      accent="about"
    >
      <section className="section section-light about-art-section">
        <div className="page-container">
          {/* Real Photo Showcase Section below the Hero */}
          <div className="coach-photo-showcase">
            <MotionFromLeft className="coach-photo-wrapper">
              <img
                src="/images/coach-award.jpg"
                alt="Sensei S. Shabarish Kumar receiving Best Martial Arts Coach of the Year 2025 Award"
                className="coach-photo-img"
              />
              <div className="coach-photo-badge">
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(56, 189, 248, 0.2)', border: '1px solid #38bdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Trophy size={20} color="#38bdf8" />
                </div>
                <div>
                  <strong style={{ display: 'block', fontSize: '13px', color: '#ffffff', letterSpacing: '0.02em' }}>
                    Best Martial Arts Coach of the Year 2025
                  </strong>
                  <span style={{ fontSize: '11px', color: '#8ec5e8' }}>
                    Elite Awards Edition 7 · Coimbatore
                  </span>
                </div>
              </div>
            </MotionFromLeft>

            <MotionFromRight delay={0.1} style={{ padding: '40px 36px 40px 10px' }}>
              <div className="section-kicker">Master Instructor &amp; Mentor</div>
              <h2 style={{ fontSize: '32px', color: '#071c2d', marginTop: '6px', marginBottom: '8px' }}>
                S. Shabarish Kumar
              </h2>
              <p style={{ color: '#007bb5', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
                Founder &amp; Chief Instructor · Meyham Sports Academy
              </p>
              <h3 style={{ fontSize: '20px', color: '#0c2e47', fontWeight: 700, marginBottom: '14px', lineHeight: 1.3 }}>
                Dedicated to shaping champions of sport and life.
              </h3>
              <p style={{ color: '#4a687d', fontSize: '14px', lineHeight: 1.7, marginBottom: '24px' }}>
                Under the visionary guidance of Sensei S. Shabarish Kumar, Meyham Sports Academy has emerged as a beacon of sportsmanship in Tamil Nadu. Holding a 4th Dan Black Belt in Malaysia, an International Gold Medal in Malaysia 2026, and verified Guinness World Records, he instills a champion mindset in every student who steps onto the academy floor.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(140px, 100%), 1fr))', gap: '12px', marginBottom: '28px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#16334a', background: '#f0f7fb', padding: '10px 14px', borderRadius: '10px' }}>
                  <Award size={18} color="#00b4d8" /> <strong>4th Dan Black Belt (Malaysia)</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#16334a', background: '#f0f7fb', padding: '10px 14px', borderRadius: '10px' }}>
                  <ShieldCheck size={18} color="#007bb5" /> <strong>Guinness World Record</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#16334a', background: '#f0f7fb', padding: '10px 14px', borderRadius: '10px' }}>
                  <Trophy size={18} color="#169c46" /> <strong>Coach of the Year 2025</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#16334a', background: '#f0f7fb', padding: '10px 14px', borderRadius: '10px' }}>
                  <Check size={18} color="#007bb5" /> <strong>Malaysia Gold Medalist 2026</strong>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <button
                  className="button button-yellow"
                  type="button"
                  onClick={() => onNavigate('contact')}
                >
                  Connect with Sensei <ArrowRight size={16} />
                </button>
                <button
                  className="button button-ghost"
                  type="button"
                  style={{ color: '#071524', border: '1px solid #d3e5f0' }}
                  onClick={() => onNavigate('achievements')}
                >
                  View All Achievements <ArrowRight size={16} />
                </button>
              </div>
            </MotionFromRight>
          </div>

          {/* Interactive Milestone Stats Strip */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(160px, 100%), 1fr))', gap: '16px', marginBottom: '56px' }}>
            <MotionFromLeft className="interactive-stat-card" style={{ background: 'white', padding: '24px', borderRadius: '14px', border: '1px solid #e1ecf4', textAlign: 'center' }}>
              <strong style={{ display: 'block', fontSize: '32px', color: '#0077b6', fontFamily: "'Barlow Condensed', sans-serif" }}>10+</strong>
              <span style={{ fontSize: '13px', color: '#557288', fontWeight: 600 }}>Years of Coaching Excellence</span>
            </MotionFromLeft>
            <MotionFromRight delay={0.06} className="interactive-stat-card" style={{ background: 'white', padding: '24px', borderRadius: '14px', border: '1px solid #e1ecf4', textAlign: 'center' }}>
              <strong style={{ display: 'block', fontSize: '32px', color: '#00b4d8', fontFamily: "'Barlow Condensed', sans-serif" }}>04</strong>
              <span style={{ fontSize: '13px', color: '#557288', fontWeight: 600 }}>Core Athletic Disciplines</span>
            </MotionFromRight>
            <MotionFromLeft delay={0.12} className="interactive-stat-card" style={{ background: 'white', padding: '24px', borderRadius: '14px', border: '1px solid #e1ecf4', textAlign: 'center' }}>
              <strong style={{ display: 'block', fontSize: '32px', color: '#169c46', fontFamily: "'Barlow Condensed', sans-serif" }}>500+</strong>
              <span style={{ fontSize: '13px', color: '#557288', fontWeight: 600 }}>Students Mentored</span>
            </MotionFromLeft>
            <MotionFromRight delay={0.18} className="interactive-stat-card" style={{ background: 'white', padding: '24px', borderRadius: '14px', border: '1px solid #e1ecf4', textAlign: 'center' }}>
              <strong style={{ display: 'block', fontSize: '32px', color: '#071524', fontFamily: "'Barlow Condensed', sans-serif" }}>#1</strong>
              <span style={{ fontSize: '13px', color: '#557288', fontWeight: 600 }}>Guinness World Record</span>
            </MotionFromRight>
          </div>

          {/* The Meyham Story Grid */}
          <div className="about-art-heading">
            <div>
              <MotionFromLeft>
                <div className="section-kicker">The Meyham story</div>
              </MotionFromLeft>
              <MotionFromRight delay={0.08}>
                <h2>
                  Learn. Train. <em>Excel.</em>
                </h2>
              </MotionFromRight>
            </div>
            <MotionFromLeft delay={0.15}>
              <p>
                Discover the people, programmes and purpose that make Meyham Sports Academy a dedicated platform for a stronger, healthier and champion generation.
              </p>
            </MotionFromLeft>
          </div>

          <div className="about-art-grid">
            {/* Card 01: The Founder's Journey */}
            <MotionFromLeft className="about-art-card about-art-feature">
              <div className="about-art-copy">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div className="section-kicker">
                    <Award size={15} color="#00b4d8" />
                    <span>A Dream Begins</span>
                  </div>
                  <span className="about-card-badge">Origin</span>
                </div>
                <h3 style={{ fontSize: '24px', color: '#071c2d', marginBottom: '10px' }}>
                  Rooted in Passion &amp; Grit
                </h3>
                <p style={{ fontSize: '15px', color: '#3b586f', lineHeight: 1.65 }}>
                  With a deep passion for martial arts and traditional sports, S. Shabarish Kumar earned prestigious titles and achievements in Karate, Silambam and Archery.
                </p>
                <div className="about-art-copy-divider" />
                <div className="section-kicker" style={{ marginBottom: '8px' }}>
                  <Trophy size={14} color="#0077b6" />
                  <span>A Journey of Excellence</span>
                </div>
                <p style={{ fontSize: '15px', color: '#3b586f', lineHeight: 1.65 }}>
                  From a dedicated student to a National and International Judge, Coach and Guinness World Record Holder, his journey inspires athletes across Tamil Nadu.
                </p>
              </div>
              <div className="about-art-label">
                <span>01</span> The founder&apos;s journey
              </div>
            </MotionFromLeft>

            {/* Card 02: The Disciplines */}
            <MotionFromRight delay={0.08} className="about-art-card">
              <div className="about-art-copy">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div className="section-kicker">
                    <Sparkles size={15} color="#00b4d8" />
                    <span>Our Academy</span>
                  </div>
                  <span className="about-card-badge">4 Disciplines</span>
                </div>
                <h3 style={{ fontSize: '24px', color: '#071c2d', marginBottom: '10px' }}>
                  Multidisciplinary Excellence
                </h3>
                <p style={{ fontSize: '15px', color: '#3b586f', lineHeight: 1.65 }}>
                  Meyham Sports Academy is a dedicated platform to learn, train and excel through authentic coaching in multiple sports disciplines.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
                  {sportsTags.map((sport) => {
                    const slug = sport.toLowerCase().replace(/['\s]/g, '-');
                    const sportId = slug.includes('karate')
                      ? 'karate'
                      : slug.includes('silambam')
                      ? 'silambam'
                      : slug.includes('archery')
                      ? 'archery'
                      : slug.includes('self-defense')
                      ? 'self-defense'
                      : undefined;
                    return (
                      <button
                        key={sport}
                        type="button"
                        className="about-discipline-chip"
                        onClick={() => onNavigate('sports', sportId)}
                        title={`Explore ${sport} training`}
                      >
                        <span>{sport}</span>
                        <ArrowRight size={12} color="#00b4d8" />
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="about-art-label">
                <span>02</span> The disciplines
              </div>
            </MotionFromRight>

            {/* Card 03: Our Mission (Separate Card) */}
            <MotionFromLeft delay={0.12} className="about-art-card">
              <div className="about-art-copy">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div className="section-kicker">
                    <Target size={16} color="#00b4d8" />
                    <span>Purpose &amp; Character</span>
                  </div>
                  <span className="about-card-badge" style={{ background: 'rgba(0, 180, 216, 0.12)', color: '#0077b6' }}>
                    Mission
                  </span>
                </div>
                <h3 style={{ fontSize: '24px', color: '#071c2d', marginBottom: '10px' }}>
                  Our Mission
                </h3>
                <p style={{ fontSize: '15px', color: '#3b586f', lineHeight: 1.65, marginBottom: '16px' }}>
                  To foster physical excellence, mental clarity, and enduring moral character through the study and discipline of sport.
                </p>
                <ul className="about-mission-list">
                  <li className="about-mission-item">
                    <div className="about-mission-icon-wrap">
                      <Check size={15} color="#00b4d8" strokeWidth={2.6} />
                    </div>
                    <span>Provide quality coaching for all ages and skill levels</span>
                  </li>
                  <li className="about-mission-item">
                    <div className="about-mission-icon-wrap">
                      <Check size={15} color="#00b4d8" strokeWidth={2.6} />
                    </div>
                    <span>Promote sportsmanship and active healthy living</span>
                  </li>
                  <li className="about-mission-item">
                    <div className="about-mission-icon-wrap">
                      <Check size={15} color="#00b4d8" strokeWidth={2.6} />
                    </div>
                    <span>Create disciplined, resilient and confident individuals</span>
                  </li>
                </ul>
              </div>
              <div className="about-art-label">
                <span>03</span> Our mission
              </div>
            </MotionFromLeft>

            {/* Card 04: Our Vision (Separate Card) */}
            <MotionFromRight delay={0.16} className="about-art-card">
              <div className="about-art-copy">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <div className="section-kicker">
                    <Trophy size={16} color="#00b4d8" />
                    <span>Aspiration &amp; Legacy</span>
                  </div>
                  <span className="about-card-badge" style={{ background: 'rgba(22, 156, 70, 0.12)', color: '#169c46', borderColor: 'rgba(22, 156, 70, 0.28)' }}>
                    Vision
                  </span>
                </div>
                <h3 style={{ fontSize: '24px', color: '#071c2d', marginBottom: '10px' }}>
                  Our Vision
                </h3>
                <p style={{ fontSize: '15px', color: '#3b586f', lineHeight: 1.65, marginBottom: '16px' }}>
                  To lead grassroots sports transformation and produce internationally celebrated champions of character across India.
                </p>
                <ul className="about-mission-list">
                  <li className="about-mission-item">
                    <div className="about-mission-icon-wrap">
                      <Check size={15} color="#169c46" strokeWidth={2.6} />
                    </div>
                    <span>Build Meyham into India&apos;s leading sports training institution</span>
                  </li>
                  <li className="about-mission-item">
                    <div className="about-mission-icon-wrap">
                      <Check size={15} color="#169c46" strokeWidth={2.6} />
                    </div>
                    <span>Produce state, national and international champions</span>
                  </li>
                  <li className="about-mission-item">
                    <div className="about-mission-icon-wrap">
                      <Check size={15} color="#169c46" strokeWidth={2.6} />
                    </div>
                    <span>Preserve and celebrate traditional sports like Silambam</span>
                  </li>
                </ul>
              </div>
              <div className="about-art-label">
                <span>04</span> Our vision
              </div>
            </MotionFromRight>
          </div>

          {/* Interactive Core Pillars of Meyham */}
          <div style={{ marginTop: '72px' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
                <div className="section-kicker" style={{ justifyContent: 'center' }}>The Core Pillars</div>
              </MotionFromLeft>
              <MotionFromRight delay={0.08}>
                <h2 style={{ fontSize: '32px', color: '#071c2d', marginTop: '6px' }}>Our Teaching Philosophy</h2>
              </MotionFromRight>
              <MotionFromLeft delay={0.14}>
                <p style={{ color: '#557288', fontSize: '14px', maxWidth: '540px', margin: '8px auto 0' }}>
                  Click any pillar to explore how we nurture excellence, character, and mental clarity in every student.
                </p>
              </MotionFromLeft>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))', gap: '20px' }}>
              {pillars.map((pillar, pIdx) => {
                const IconComponent = pillar.icon;
                const isSelected = selectedPillar === pillar.id;
                const MotionCard = pIdx % 2 === 0 ? MotionFromLeft : MotionFromRight;
                return (
                  <MotionCard
                    key={pillar.id}
                    delay={pIdx * 0.08}
                    className={`about-interactive-pillar ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedPillar(pillar.id)}
                    style={{
                      background: isSelected ? '#edf8fd' : '#f5f9fc',
                      padding: '28px',
                      borderRadius: '14px',
                      border: isSelected ? '1px solid #00b4d8' : '1px solid #dbe8f2',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                    }}
                  >
                    <div>
                      <div style={{ color: pillar.color, marginBottom: '14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <IconComponent size={28} />
                        {isSelected && (
                          <span style={{ fontSize: '10px', fontWeight: 800, background: '#00b4d8', color: '#ffffff', padding: '2px 8px', borderRadius: '12px' }}>
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <h4 style={{ fontSize: '19px', color: '#071c2d', marginBottom: '10px', fontWeight: 700 }}>
                        {pillar.title}
                      </h4>
                      <p style={{ fontSize: '13px', color: '#557288', lineHeight: 1.6, marginBottom: '16px' }}>
                        {pillar.description}
                      </p>
                    </div>

                    <div style={{ borderTop: '1px solid rgba(0, 180, 216, 0.2)', paddingTop: '12px', fontSize: '12px', fontWeight: 600, color: '#0077b6' }}>
                      ✓ {pillar.takeaway}
                    </div>
                  </MotionCard>
                );
              })}
            </div>
          </div>

          {/* Footer Callout */}
          <div className="about-art-footer" style={{ marginTop: '56px' }}>
            <MotionFromLeft>
              <div>
                <strong>Together towards a stronger, healthier and champion generation.</strong>
                <span>That is the Meyham promise.</span>
              </div>
            </MotionFromLeft>
            <MotionFromRight delay={0.1}>
              <button className="button button-yellow" type="button" onClick={() => onNavigate('contact')}>
                Connect with us <ArrowRight size={18} />
              </button>
            </MotionFromRight>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
