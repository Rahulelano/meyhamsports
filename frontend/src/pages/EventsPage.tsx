import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  Sparkles,
  Trophy,
  UserCheck,
} from 'lucide-react';
import type { AcademyEvent, Page } from '../types';
import { PageLayout } from '../components/PageLayout';
import { MotionFromLeft, MotionFromRight } from '../components/MotionSection';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { fetchEvents, resolveMediaUrl } from '../api/client';
import { founderInfo } from '../data/academyData';

interface EventsPageProps {
  onNavigate?: (page: Page) => void;
}

const SPORT_CATEGORIES = [
  'Sports Karate',
  'Silambam',
  'Archery',
  'Girls Self-Defense',
] as const;

function calculateAgeFromDob(dobString: string): string {
  if (!dobString) return '';
  const dob = new Date(dobString);
  if (Number.isNaN(dob.getTime())) return '';
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1;
  }
  return age >= 0 ? String(age) : '';
}

export function EventsPage(_props: EventsPageProps) {
  const [events, setEvents] = useState<AcademyEvent[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [selectedEventTitle, setSelectedEventTitle] = useState('');

  // Student Registration / Enquiry Form State (direct to WhatsApp, no DB CRUD)
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [category, setCategory] = useState<string>('Sports Karate');
  const [dob, setDob] = useState('');
  const [age, setAge] = useState('');
  const [contactNo, setContactNo] = useState('');
  const [sent, setSent] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  useEffect(() => {
    let active = true;
    fetchEvents()
      .then((data) => {
        if (active && Array.isArray(data)) {
          setEvents(data);
        }
      })
      .catch(() => {
        // Leave empty list if backend is offline
      })
      .finally(() => {
        if (active) setLoadingEvents(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleDobChange = (nextDob: string) => {
    setDob(nextDob);
    const computedAge = calculateAgeFromDob(nextDob);
    if (computedAge !== '') {
      setAge(computedAge);
    }
  };

  const handleEnquireForEvent = (event: AcademyEvent) => {
    setSelectedEventTitle(event.title);
    const matchedCat = SPORT_CATEGORIES.find((cat) =>
      event.category.toLowerCase().includes(cat.toLowerCase().replace('sports ', ''))
    );
    if (matchedCat) {
      setCategory(matchedCat);
    }
    const formEl = document.getElementById('event-enquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const lines = [
      '🏆 *MEYHAM SPORTS ACADEMY — EVENT ENQUIRY*',
      '',
      selectedEventTitle ? `📌 *Event:* ${selectedEventTitle}` : '',
      `👤 *Student Name:* ${studentName}`,
      `👨‍👩‍👧 *Parent Name:* ${parentName}`,
      `🥋 *Sport Category:* ${category}`,
      `🎂 *Date of Birth:* ${dob}`,
      `🔢 *Age:* ${age} years`,
      `📱 *Contact No:* ${contactNo}`,
      '',
      'Hello Sensei! We would like to enquire and register for the upcoming academy event / training.',
    ].filter(Boolean);

    const url = `https://wa.me/${founderInfo.phoneRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
    setWhatsappUrl(url);
    setSent(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const getStatusBadgeStyle = (status: AcademyEvent['status']) => {
    switch (status) {
      case 'Open for Registration':
        return { background: '#dcfce7', color: '#15803d', border: '1px solid #86efac' };
      case 'Completed':
        return { background: '#f1f5f9', color: '#475569', border: '1px solid #cbd5e1' };
      default:
        return { background: '#e0f4fc', color: '#0369a1', border: '1px solid #bae6fd' };
    }
  };

  return (
    <PageLayout
      kicker="Tournaments &amp; Academy Events"
      title={
        <>
          Upcoming Events &amp;
          <br />
          <em>Championships.</em>
        </>
      }
      intro="Stay updated on Meyham Sports Academy tournaments, belt grading examinations, seminars, and championship camps across Tamil Nadu."
      accent="gallery"
    >
      {/* EVENTS SHOWCASE SECTION */}
      <section className="section section-light" style={{ padding: '60px 0 40px', background: '#f8fafc' }}>
        <div className="page-container">
          <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 42px' }}>
            <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="section-kicker" style={{ justifyContent: 'center' }}>
                <Trophy size={15} color="#007bb5" />
                <span>Event Calendar</span>
              </div>
            </MotionFromLeft>
            <MotionFromRight delay={0.08}>
              <h2 style={{ fontSize: '34px', color: '#071524', marginTop: '8px', fontWeight: 800 }}>
                Academy Events &amp; Championships
              </h2>
            </MotionFromRight>
            <MotionFromLeft delay={0.14}>
              <p style={{ color: '#47657d', fontSize: '15.5px', lineHeight: 1.6, marginTop: '10px' }}>
                Explore official competitions, grading camps, and training showcases hosted and attended by Meyham Sports Academy.
              </p>
            </MotionFromLeft>
          </div>

          {loadingEvents ? (
            <div className="events-empty-card">
              <p style={{ color: '#3b586f', fontWeight: 600 }}>Loading upcoming academy events...</p>
            </div>
          ) : events.length === 0 ? (
            <MotionFromLeft className="events-empty-card">
              <Calendar size={42} color="#007bb5" />
              <h3>Upcoming Events Will Appear Here</h3>
              <p>
                New tournaments, grading tests, and camps are announced regularly. Fill out the student enquiry form below to reserve your spot or receive updates on WhatsApp.
              </p>
            </MotionFromLeft>
          ) : (
            <div className="events-cards-grid">
              {events.map((event, index) => {
                const MotionCard = index % 2 === 0 ? MotionFromLeft : MotionFromRight;
                return (
                  <MotionCard key={event._id} delay={(index % 4) * 0.08} className="event-showcase-card">
                    <div className="event-poster-wrap">
                      <img
                        src={resolveMediaUrl(event.imageUrl)}
                        alt={event.title}
                        className="event-poster-img"
                      />
                      <span className="event-status-badge" style={getStatusBadgeStyle(event.status)}>
                        {event.status}
                      </span>
                    </div>

                    <div className="event-card-body">
                      <div className="event-category-pill">{event.category}</div>
                      <h3 className="event-card-title">{event.title}</h3>

                      <div className="event-meta-list">
                        <div className="event-meta-row">
                          <Calendar size={15} color="#0077b6" />
                          <span>{event.eventDate}</span>
                        </div>
                        {event.eventTime && (
                          <div className="event-meta-row">
                            <Clock size={15} color="#0077b6" />
                            <span>{event.eventTime}</span>
                          </div>
                        )}
                        <div className="event-meta-row">
                          <MapPin size={15} color="#0077b6" />
                          <span>{event.location}</span>
                        </div>
                      </div>

                      <p className="event-card-desc">{event.description}</p>

                      <button
                        type="button"
                        className="event-enquire-btn"
                        onClick={() => handleEnquireForEvent(event)}
                      >
                        <WhatsAppIcon size={17} />
                        <span>Enquire for Event</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </MotionCard>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* BELOW EVENTS: DIRECT WHATSAPP ENQUIRY FORM (NO DB CRUD) */}
      <section
        id="event-enquiry-form"
        className="section section-light"
        style={{ padding: '40px 0 85px', background: '#ffffff', borderTop: '1px solid #dbe8f2' }}
      >
        <div className="page-container">
          <div className="event-enquiry-wrapper">
            <MotionFromLeft className="event-enquiry-info">
              <div className="section-kicker">
                <UserCheck size={15} color="#007bb5" />
                <span>Direct WhatsApp Enquiry</span>
              </div>
              <h2 style={{ fontSize: '34px', color: '#071524', marginTop: '8px', marginBottom: '12px' }}>
                Student Event
                <br />
                <em>Registration Form.</em>
              </h2>
              <p style={{ fontSize: '15.5px', lineHeight: 1.7, color: '#3b586f', marginBottom: '22px' }}>
                Interested in participating in an upcoming event or joining one of our sports batches? Fill in the student details to send your enquiry straight to Sensei S. Shabarish Kumar on WhatsApp.
              </p>

              <div className="contact-why-box">
                <div className="section-kicker" style={{ color: '#007bb5', marginBottom: '10px' }}>
                  Available Sport Categories
                </div>
                <ul className="contact-why-list">
                  <li>
                    <Check size={17} color="#00b4d8" />
                    <span><strong>Sports Karate:</strong> Kata, Kumite &amp; Belt Progression</span>
                  </li>
                  <li>
                    <Check size={17} color="#00b4d8" />
                    <span><strong>Silambam:</strong> Traditional Tamil Staff Martial Art</span>
                  </li>
                  <li>
                    <Check size={17} color="#00b4d8" />
                    <span><strong>Archery:</strong> Precision Focus &amp; Target Shooting</span>
                  </li>
                  <li>
                    <Check size={17} color="#00b4d8" />
                    <span><strong>Girls Self-Defense:</strong> Practical Confidence &amp; Safety</span>
                  </li>
                </ul>
              </div>
            </MotionFromLeft>

            <MotionFromRight delay={0.1} className="contact-form-card">
              {sent ? (
                <div className="form-success-whatsapp">
                  <div className="success-icon-wrap">
                    <Check size={36} color="#16a34a" strokeWidth={3} />
                  </div>
                  <h2 style={{ fontSize: '28px', color: '#071524', marginTop: '16px', marginBottom: '8px' }}>
                    Enquiry Ready on WhatsApp!
                  </h2>
                  <p style={{ fontSize: '15.5px', color: '#3b586f', lineHeight: 1.65, maxWidth: '440px', margin: '0 auto 24px' }}>
                    Thank you, <strong>{studentName || 'Champion'}</strong>. Click below if WhatsApp did not open automatically.
                  </p>

                  {whatsappUrl && (
                    <div style={{ marginBottom: '20px' }}>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="button button-yellow"
                        style={{ background: '#25d366', color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '16px' }}
                      >
                        <WhatsAppIcon size={19} />
                        <span>Open WhatsApp Chat</span>
                        <ArrowRight size={16} />
                      </a>
                    </div>
                  )}

                  <button
                    className="text-button"
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setStudentName('');
                      setParentName('');
                      setCategory('Sports Karate');
                      setDob('');
                      setAge('');
                      setContactNo('');
                      setSelectedEventTitle('');
                    }}
                    style={{ fontSize: '14px', color: '#0077b6', cursor: 'pointer' }}
                  >
                    Submit another student enquiry <ArrowRight size={14} />
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-interactive-form">
                  <div className="form-heading">
                    <div className="form-heading-badge">
                      <Sparkles size={18} color="#00b4d8" />
                    </div>
                    <div>
                      <div className="section-kicker" style={{ color: '#007bb5' }}>
                        Instant Event &amp; Batch Enquiry
                      </div>
                      <h2 style={{ fontSize: '26px', color: '#071524', margin: '4px 0 0' }}>
                        Enquire Directly on <em>WhatsApp</em>
                      </h2>
                    </div>
                  </div>

                  {events.length > 0 && (
                    <div className="form-group" style={{ marginTop: '18px' }}>
                      <label htmlFor="event-select">Event (Optional)</label>
                      <select
                        id="event-select"
                        value={selectedEventTitle}
                        onChange={(e) => setSelectedEventTitle(e.target.value)}
                        className="interactive-input"
                      >
                        <option value="">General Event / Sports Enquiry</option>
                        {events.map((ev) => (
                          <option key={ev._id} value={ev.title}>
                            {ev.title} ({ev.eventDate})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="form-row-two" style={{ marginTop: '16px' }}>
                    <div className="form-group">
                      <label htmlFor="ev-student-name">
                        Student Name <span style={{ color: '#e11d48' }}>*</span>
                      </label>
                      <input
                        id="ev-student-name"
                        type="text"
                        required
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="Enter student full name"
                        className="interactive-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="ev-parent-name">
                        Parent Name <span style={{ color: '#e11d48' }}>*</span>
                      </label>
                      <input
                        id="ev-parent-name"
                        type="text"
                        required
                        value={parentName}
                        onChange={(e) => setParentName(e.target.value)}
                        placeholder="Enter parent / guardian name"
                        className="interactive-input"
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginTop: '16px' }}>
                    <label>
                      Category (Sports) <span style={{ color: '#e11d48' }}>*</span>
                    </label>
                    <div className="form-chips-container">
                      {SPORT_CATEGORIES.map((item) => {
                        const isSelected = category === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            className={`form-sport-chip ${isSelected ? 'is-selected' : ''}`}
                            onClick={() => setCategory(item)}
                          >
                            <span>{item}</span>
                            {isSelected && <Check size={13} color="#0077b6" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="form-row-two" style={{ marginTop: '16px' }}>
                    <div className="form-group">
                      <label htmlFor="ev-dob">
                        Date of Birth (DOB) <span style={{ color: '#e11d48' }}>*</span>
                      </label>
                      <input
                        id="ev-dob"
                        type="date"
                        required
                        value={dob}
                        onChange={(e) => handleDobChange(e.target.value)}
                        className="interactive-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="ev-age">
                        Age <span style={{ color: '#e11d48' }}>*</span>
                      </label>
                      <input
                        id="ev-age"
                        type="number"
                        min={3}
                        max={80}
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="e.g. 10"
                        className="interactive-input"
                      />
                    </div>
                  </div>

                  <div className="form-group" style={{ marginTop: '16px' }}>
                    <label htmlFor="ev-contact-no">
                      Contact No <span style={{ color: '#e11d48' }}>*</span>
                    </label>
                    <input
                      id="ev-contact-no"
                      type="tel"
                      required
                      value={contactNo}
                      onChange={(e) => setContactNo(e.target.value)}
                      placeholder="e.g. 98765 43210"
                      className="interactive-input"
                    />
                  </div>

                  <button type="submit" className="whatsapp-submit-btn">
                    <WhatsAppIcon size={20} />
                    <span>Enquiry Directly to WhatsApp</span>
                    <ArrowRight size={18} />
                  </button>

                  <p className="form-whatsapp-note">
                    Submitting opens WhatsApp directly with your prefilled student event enquiry to {founderInfo.phone}.
                  </p>
                </form>
              )}
            </MotionFromRight>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
