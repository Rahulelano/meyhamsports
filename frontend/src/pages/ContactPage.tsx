import { useState, type FormEvent } from 'react';
import {
  Check,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Send,
  ExternalLink,
  Sparkles,
  Shield,
  CheckCircle2,
} from 'lucide-react';
import type { Page } from '../types';
import { PageLayout } from '../components/PageLayout';
import { faqList, sportsPrograms } from '../data/academyData';
import { MotionFromLeft, MotionFromRight } from '../components/MotionSection';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ContactPageProps {
  onNavigate?: (page: Page) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    programme: 'Karate',
    batch: 'Evening Batch',
    message: '',
  });

  const [whatsappLink, setWhatsappLink] = useState('');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const phoneRaw = '917708538250';
  const displayPhone = '077085 38250';
  const phone2Raw = '918270079117';
  const displayPhone2 = '082700 79117';
  const email = 'meyhamsportsacademy@gmail.com';
  const addressText = 'Laksminagar 1, K. Vadamadurai, Kurudampalayam, Tamil Nadu 641017';
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    'Meyham Sports Academy, Laksminagar 1, K. Vadamadurai, Kurudampalayam, Tamil Nadu 641017'
  )}`;

  const batches = [
    'Morning Batch',
    'Evening Batch',
    'Weekend Intensive',
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();

    // Construct formatted WhatsApp message
    const lines = [
      '🥋 *MEYHAM SPORTS ACADEMY — ADMISSION ENQUIRY*',
      '',
      `👤 *Name:* ${formData.name}`,
      `📱 *Phone:* ${formData.phone}`,
      formData.email ? `📧 *Email:* ${formData.email}` : '',
      `🏆 *Discipline:* ${formData.programme || 'General Inquiry'}`,
      `⏰ *Preferred Batch:* ${formData.batch || 'Flexible'}`,
      formData.message ? `💬 *Student Age / Goals:* ${formData.message}` : '',
      '',
      'Hello Sensei! I would like to schedule a free demo trial class and receive details on batch timings and admission. Thank you!',
    ].filter(Boolean);

    const messageText = encodeURIComponent(lines.join('\n'));
    const url = `https://wa.me/${phoneRaw}?text=${messageText}`;

    setWhatsappLink(url);
    setSent(true);

    // Open WhatsApp in a new tab/window directly
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <PageLayout
      kicker="Contact &amp; Admissions"
      title={
        <>
          Your strongest chapter
          <br />
          <em>starts here.</em>
        </>
      }
      intro="Have questions about training programs, belt syllabi, batch timings, or booking a complimentary trial class? Connect directly with Sensei S. Shabarish Kumar on WhatsApp or visit our Coimbatore dojo."
      accent="contact"
    >
      {/* Top Interactive Quick-Contact Action Strip */}
      <section className="section section-light" style={{ padding: '40px 0 20px' }}>
        <div className="page-container">
          <div className="contact-quick-strip">
            {/* Phone Card 1 */}
            <MotionFromLeft>
              <a href={`tel:${displayPhone}`} className="contact-quick-card">
                <div className="quick-icon-wrap" style={{ background: '#e0f4fc', color: '#0077b6' }}>
                  <Phone size={22} />
                </div>
                <div>
                  <span className="quick-card-tag">Helpline 1</span>
                  <strong className="quick-card-value">{displayPhone}</strong>
                  <small className="quick-card-sub">Tap to call Sensei directly</small>
                </div>
              </a>
            </MotionFromLeft>

            {/* Phone Card 2 */}
            <MotionFromRight delay={0.06}>
              <a href={`tel:${displayPhone2}`} className="contact-quick-card">
                <div className="quick-icon-wrap" style={{ background: '#e0f4fc', color: '#0077b6' }}>
                  <Phone size={22} />
                </div>
                <div>
                  <span className="quick-card-tag">Helpline 2</span>
                  <strong className="quick-card-value">{displayPhone2}</strong>
                  <small className="quick-card-sub">Tap to call admissions</small>
                </div>
              </a>
            </MotionFromRight>

            {/* WhatsApp Card */}
            <MotionFromLeft delay={0.12}>
              <a
                href={`https://wa.me/${phoneRaw}?text=${encodeURIComponent(
                  'Hello Sensei! I would like to enquire about sports training at Meyham Sports Academy.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="contact-quick-card is-whatsapp-card"
              >
                <div className="quick-icon-wrap" style={{ background: '#dcfce7', color: '#16a34a' }}>
                  <WhatsAppIcon size={24} />
                </div>
                <div>
                  <span className="quick-card-tag" style={{ color: '#16a34a' }}>Instant WhatsApp</span>
                  <strong className="quick-card-value">{displayPhone}</strong>
                  <small className="quick-card-sub">Direct chat with admissions</small>
                </div>
              </a>
            </MotionFromLeft>

            {/* Location Card */}
            <MotionFromRight delay={0.18}>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="contact-quick-card"
              >
                <div className="quick-icon-wrap" style={{ background: '#fef3c7', color: '#d97706' }}>
                  <MapPin size={22} />
                </div>
                <div>
                  <span className="quick-card-tag">Our Academy</span>
                  <strong className="quick-card-value" style={{ fontSize: '15px' }}>Kurudampalayam, Coimbatore</strong>
                  <small className="quick-card-sub">Tap for Google Maps directions</small>
                </div>
              </a>
            </MotionFromRight>

            {/* Email Card */}
            <MotionFromLeft delay={0.24}>
              <a href={`mailto:${email}`} className="contact-quick-card">
                <div className="quick-icon-wrap" style={{ background: '#e0f2fe', color: '#0284c7' }}>
                  <Mail size={22} />
                </div>
                <div>
                  <span className="quick-card-tag">Email Admissions</span>
                  <strong className="quick-card-value" style={{ fontSize: '13px' }}>{email}</strong>
                  <small className="quick-card-sub">Tap to send email</small>
                </div>
              </a>
            </MotionFromLeft>

            {/* Hours Card */}
            <MotionFromRight delay={0.3}>
              <div className="contact-quick-card" style={{ cursor: 'default' }}>
                <div className="quick-icon-wrap" style={{ background: '#f3e8ff', color: '#9333ea' }}>
                  <Clock size={22} />
                </div>
                <div>
                  <span className="quick-card-tag">Academy Hours</span>
                  <strong className="quick-card-value" style={{ fontSize: '15px' }}>Mon – Sat: 6 AM – 8:30 PM</strong>
                  <small className="quick-card-sub">Sunday: 7 AM – 12 PM (Special)</small>
                </div>
              </div>
            </MotionFromRight>
          </div>
        </div>
      </section>

      {/* Main Interactive Contact & Form Section */}
      <section className="section section-light contact-section" style={{ paddingTop: '24px' }}>
        <div className="page-container contact-grid">
          {/* Left Column: Academy Info & Why Meyham */}
          <MotionFromLeft className="contact-details">
            <div className="section-kicker">Join the Champions</div>
            <h2 style={{ fontSize: '38px', color: '#071524', marginTop: '6px', marginBottom: '14px' }}>
              Bring your energy.
              <br />
              <em>We will guide the rest.</em>
            </h2>
            <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#3b586f', marginBottom: '28px' }}>
              We welcome complete beginners, aspiring tournament athletes, and families looking for a positive, inspiring place to build fitness, discipline, and authentic martial arts mastery.
            </p>

            {/* Feature Highlights Checklist */}
            <div className="contact-why-box">
              <div className="section-kicker" style={{ color: '#007bb5', marginBottom: '12px' }}>
                Why Join Meyham Academy?
              </div>
              <ul className="contact-why-list">
                <li>
                  <CheckCircle2 size={18} color="#00b4d8" />
                  <span>
                    <strong>Personalized Mentorship:</strong> Direct coaching under Guinness Record holder &amp; Best Coach of the Year Sensei S. Shabarish Kumar.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={18} color="#00b4d8" />
                  <span>
                    <strong>Accredited Pedagogy:</strong> Official World Karate Federation (WKF) &amp; traditional Tamil Silambam syllabus.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={18} color="#00b4d8" />
                  <span>
                    <strong>Safety-First Facility:</strong> High-density Olympic tatami mats and protective gear for all students.
                  </span>
                </li>
                <li>
                  <CheckCircle2 size={18} color="#00b4d8" />
                  <span>
                    <strong>Free Demo Class:</strong> Experience the dojo culture and coach interaction before completing registration.
                  </span>
                </li>
              </ul>
            </div>

            {/* Detailed Location Card */}
            <div className="contact-address-card" style={{ marginTop: '28px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                <div className="address-icon-box">
                  <MapPin size={22} color="#0077b6" />
                </div>
                <div>
                  <small style={{ fontSize: '11.5px', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 800, color: '#0077b6' }}>
                    Academy Address
                  </small>
                  <strong style={{ display: 'block', fontSize: '16px', color: '#071524', marginTop: '4px', lineHeight: 1.5 }}>
                    {addressText}
                  </strong>
                  <div style={{ marginTop: '12px' }}>
                    <a
                      href={googleMapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="contact-map-btn"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </MotionFromLeft>

          {/* Right Column: Interactive WhatsApp Enquiry Form */}
          <MotionFromRight delay={0.1} className="contact-form-card">
            {sent ? (
              <div className="form-success-whatsapp">
                <div className="success-icon-wrap">
                  <Check size={36} color="#16a34a" strokeWidth={3} />
                </div>
                <h2 style={{ fontSize: '28px', color: '#071524', marginTop: '16px', marginBottom: '8px' }}>
                  Enquiry Form Submitted!
                </h2>
                <p style={{ fontSize: '15.5px', color: '#3b586f', lineHeight: 1.65, maxWidth: '440px', margin: '0 auto 24px' }}>
                  Thank you, <strong>{formData.name || 'Champion'}</strong>. Your enquiry details have been forwarded to our WhatsApp chat.
                </p>

                {whatsappLink && (
                  <div style={{ marginBottom: '20px' }}>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-yellow"
                      style={{ background: '#25d366', color: '#ffffff', display: 'inline-flex', alignItems: 'center', gap: '10px', fontSize: '16px' }}
                    >
                      <WhatsAppIcon size={18} />
                      <span>Open WhatsApp Chat Directly</span>
                      <ArrowRight size={16} />
                    </a>
                  </div>
                )}

                <button
                  className="text-button"
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setFormData({
                      name: '',
                      phone: '',
                      email: '',
                      programme: 'Karate',
                      batch: 'Evening Batch',
                      message: '',
                    });
                  }}
                  style={{ fontSize: '14px', color: '#0077b6', cursor: 'pointer' }}
                >
                  Send another enquiry <ArrowRight size={14} />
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
                      Fast-Track Admission Enquiry
                    </div>
                    <h2 style={{ fontSize: '28px', color: '#071524', margin: '4px 0 0' }}>
                      Connect Directly on <em>WhatsApp</em>
                    </h2>
                  </div>
                </div>

                <p style={{ fontSize: '14.5px', color: '#557288', margin: '14px 0 22px' }}>
                  Fill out this quick form and click submit to instantly send your details directly to Sensei on WhatsApp.
                </p>

                {/* Name Field */}
                <div className="form-group">
                  <label htmlFor="contact-name">
                    Student / Parent Full Name <span style={{ color: '#e11d48' }}>*</span>
                  </label>
                  <input
                    id="contact-name"
                    required
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Senthil Kumar"
                    className="interactive-input"
                  />
                </div>

                {/* Phone & Email Row */}
                <div className="form-row-two">
                  <div className="form-group">
                    <label htmlFor="contact-phone">
                      WhatsApp Mobile Number <span style={{ color: '#e11d48' }}>*</span>
                    </label>
                    <input
                      id="contact-phone"
                      required
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 077085 38250"
                      className="interactive-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address (Optional)</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="interactive-input"
                    />
                  </div>
                </div>

                {/* Interactive Sport Selector Chips */}
                <div className="form-group" style={{ marginTop: '16px' }}>
                  <label>
                    Select Sport Discipline <span style={{ color: '#e11d48' }}>*</span>
                  </label>
                  <div className="form-chips-container">
                    {sportsPrograms.map((program) => {
                      const isSelected = formData.programme === program.title;
                      return (
                        <button
                          key={program.id}
                          type="button"
                          className={`form-sport-chip ${isSelected ? 'is-selected' : ''}`}
                          onClick={() => setFormData({ ...formData, programme: program.title })}
                        >
                          <span>{program.title}</span>
                          {isSelected && <Check size={13} color="#0077b6" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Batch Selector Chips */}
                <div className="form-group" style={{ marginTop: '16px' }}>
                  <label>Preferred Training Batch</label>
                  <div className="form-chips-container">
                    {batches.map((batch) => {
                      const isSelected = formData.batch === batch;
                      return (
                        <button
                          key={batch}
                          type="button"
                          className={`form-batch-chip ${isSelected ? 'is-selected' : ''}`}
                          onClick={() => setFormData({ ...formData, batch })}
                        >
                          <span>{batch}</span>
                          {isSelected && <Check size={13} color="#0077b6" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message Field */}
                <div className="form-group" style={{ marginTop: '16px' }}>
                  <label htmlFor="contact-message">
                    Student Age, Prior Experience or Questions
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="e.g. Student is 8 years old, absolute beginner looking for Karate demo class..."
                    className="interactive-input"
                  />
                </div>

                {/* WhatsApp Direct Submit Button */}
                <button
                  className="whatsapp-submit-btn"
                  type="submit"
                >
                  <WhatsAppIcon size={20} />
                  <span>Send Enquiry via WhatsApp</span>
                  <ArrowRight size={18} />
                </button>

                <p className="form-whatsapp-note">
                  🔒 Clicking submit opens WhatsApp with your prefilled details directly to our admissions team (077085 38250).
                </p>
              </form>
            )}
          </MotionFromRight>
        </div>
      </section>

      {/* Frequently Asked Questions Section */}
      <section className="section" style={{ background: '#f5f9fc', padding: '75px 0', borderTop: '1px solid #dce8f2' }}>
        <div className="page-container">
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 40px' }}>
            <MotionFromLeft style={{ display: 'flex', justifyContent: 'center' }}>
              <div className="section-kicker" style={{ justifyContent: 'center' }}>
                <HelpCircle size={15} style={{ marginRight: '5px' }} /> Got Questions?
              </div>
            </MotionFromLeft>
            <MotionFromRight delay={0.08}>
              <h2 style={{ fontSize: '34px', color: '#071c2d', marginTop: '6px' }}>
                Frequently Asked Questions
              </h2>
            </MotionFromRight>
            <MotionFromLeft delay={0.14}>
              <p style={{ color: '#3b586f', fontSize: '15.5px', marginTop: '8px' }}>
                Answers to everything you need to know about joining Meyham Sports Academy.
              </p>
            </MotionFromLeft>
          </div>

          <div style={{ maxWidth: '820px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {faqList.map((faq, index) => {
              const isOpen = expandedFaq === index;
              const MotionCard = index % 2 === 0 ? MotionFromLeft : MotionFromRight;
              return (
                <MotionCard
                  key={index}
                  delay={(index % 4) * 0.08}
                  className={`faq-interactive-card ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedFaq(isOpen ? null : index)}
                    className="faq-toggle-btn"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp size={20} color="#007bb5" /> : <ChevronDown size={20} color="#7793a8" />}
                  </button>
                  {isOpen && (
                    <div className="faq-answer-body">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </MotionCard>
              );
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
