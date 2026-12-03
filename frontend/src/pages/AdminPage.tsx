import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Film,
  Image as ImageIcon,
  Lock,
  LogOut,
  MapPin,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import type { AcademyEvent, GalleryMediaItem } from '../types';
import {
  clearAdminToken,
  createEventItem,
  createGalleryItem,
  deleteEventItem,
  deleteGalleryItem,
  fetchEvents,
  fetchGalleryItems,
  getAdminToken,
  loginAdmin,
  resolveMediaUrl,
  setAdminToken,
  updateEventItem,
  updateGalleryItem,
  verifyAdminSession,
} from '../api/client';

interface AdminPageProps {
  onExitAdmin: () => void;
}

const EVENT_CATEGORIES = [
  'Karate',
  'Silambam',
  'Archery',
  'Girls Self-Defense',
  'Multi-Sport',
  'Championship',
];

const EVENT_STATUSES: AcademyEvent['status'][] = [
  'Upcoming',
  'Open for Registration',
  'Completed',
];

export function AdminPage({ onExitAdmin }: AdminPageProps) {
  const [checkingSession, setCheckingSession] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');

  // Login form state
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Dashboard navigation & feedback
  const [activeTab, setActiveTab] = useState<'gallery' | 'events'>('gallery');
  const [bannerMsg, setBannerMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Gallery CRUD state
  const [galleryItems, setGalleryItems] = useState<GalleryMediaItem[]>([]);
  const [galleryHeading, setGalleryHeading] = useState('');
  const [galleryFile, setGalleryFile] = useState<File | null>(null);
  const [galleryPreviewUrl, setGalleryPreviewUrl] = useState('');
  const [galleryPreviewType, setGalleryPreviewType] = useState<'image' | 'video'>('image');
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [savingGallery, setSavingGallery] = useState(false);
  const galleryFileInputRef = useRef<HTMLInputElement | null>(null);

  // Events CRUD state
  const [eventsList, setEventsList] = useState<AcademyEvent[]>([]);
  const [eventTitle, setEventTitle] = useState('');
  const [eventCategory, setEventCategory] = useState('Karate');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [eventLocation, setEventLocation] = useState('');
  const [eventStatus, setEventStatus] = useState<AcademyEvent['status']>('Upcoming');
  const [eventDescription, setEventDescription] = useState('');
  const [eventFile, setEventFile] = useState<File | null>(null);
  const [eventPreviewUrl, setEventPreviewUrl] = useState('');
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [savingEvent, setSavingEvent] = useState(false);
  const eventFileInputRef = useRef<HTMLInputElement | null>(null);

  const showNotice = (type: 'success' | 'error', text: string) => {
    setBannerMsg({ type, text });
    window.setTimeout(() => {
      setBannerMsg((prev) => (prev?.text === text ? null : prev));
    }, 5000);
  };

  const loadDashboardData = useCallback(async () => {
    try {
      const [galleryData, eventData] = await Promise.all([fetchGalleryItems(), fetchEvents()]);
      setGalleryItems(galleryData);
      setEventsList(eventData);
    } catch {
      showNotice('error', 'Failed to load data from backend server.');
    }
  }, []);

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      setCheckingSession(false);
      return;
    }

    verifyAdminSession()
      .then((res) => {
        if (res.valid) {
          setIsAuthenticated(true);
          setAdminUsername(res.user?.username || 'Admin');
          loadDashboardData();
        } else {
          clearAdminToken();
        }
      })
      .catch(() => {
        clearAdminToken();
      })
      .finally(() => {
        setCheckingSession(false);
      });
  }, [loadDashboardData]);

  const handleLoginSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      const data = await loginAdmin(username, password);
      setAdminToken(data.token);
      setAdminUsername(data.user.username);
      setIsAuthenticated(true);
      setPassword('');
      await loadDashboardData();
    } catch (err: unknown) {
      const maybeAxios = err as { response?: { data?: { message?: string } } };
      setLoginError(
        maybeAxios?.response?.data?.message ||
          'Unable to sign in. Check credentials and ensure backend server (port 5635) is running.'
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    clearAdminToken();
    setIsAuthenticated(false);
    setAdminUsername('');
  };

  const handleUnauthorizedError = (err: unknown, fallbackMessage: string) => {
    const maybeAxios = err as { response?: { status?: number; data?: { message?: string } } };
    if (maybeAxios?.response?.status === 401) {
      handleLogout();
      setLoginError('Session expired. Please sign in again.');
      return;
    }
    showNotice('error', maybeAxios?.response?.data?.message || fallbackMessage);
  };

  /* -------------------- GALLERY HANDLERS -------------------- */

  const resetGalleryForm = () => {
    setGalleryHeading('');
    setGalleryFile(null);
    setGalleryPreviewUrl('');
    setGalleryPreviewType('image');
    setEditingGalleryId(null);
    if (galleryFileInputRef.current) {
      galleryFileInputRef.current.value = '';
    }
  };

  const handleGalleryFileChange = (file: File | null) => {
    if (!file) return;
    setGalleryFile(file);
    setGalleryPreviewType(file.type.startsWith('video/') ? 'video' : 'image');
    setGalleryPreviewUrl(URL.createObjectURL(file));
  };

  const handleEditGallery = (item: GalleryMediaItem) => {
    setEditingGalleryId(item._id);
    setGalleryHeading(item.heading);
    setGalleryFile(null);
    setGalleryPreviewType(item.mediaType);
    setGalleryPreviewUrl(resolveMediaUrl(item.mediaUrl));
    if (galleryFileInputRef.current) {
      galleryFileInputRef.current.value = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveGallery = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!galleryHeading.trim()) {
      showNotice('error', 'Please enter a photo or video heading.');
      return;
    }
    if (!editingGalleryId && !galleryFile) {
      showNotice('error', 'Please select a photo or video file from your file manager.');
      return;
    }

    const formData = new FormData();
    formData.append('heading', galleryHeading.trim());
    if (galleryFile) {
      formData.append('media', galleryFile);
    }

    setSavingGallery(true);
    try {
      if (editingGalleryId) {
        const updated = await updateGalleryItem(editingGalleryId, formData);
        setGalleryItems((prev) => prev.map((item) => (item._id === updated._id ? updated : item)));
        showNotice('success', 'Gallery item updated successfully.');
      } else {
        const created = await createGalleryItem(formData);
        setGalleryItems((prev) => [created, ...prev]);
        showNotice('success', 'New gallery media uploaded successfully.');
      }
      resetGalleryForm();
    } catch (err) {
      handleUnauthorizedError(err, 'Failed to save gallery media.');
    } finally {
      setSavingGallery(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this gallery item?')) return;
    try {
      await deleteGalleryItem(id);
      setGalleryItems((prev) => prev.filter((item) => item._id !== id));
      if (editingGalleryId === id) {
        resetGalleryForm();
      }
      showNotice('success', 'Gallery item deleted successfully.');
    } catch (err) {
      handleUnauthorizedError(err, 'Failed to delete gallery item.');
    }
  };

  /* -------------------- EVENT HANDLERS -------------------- */

  const resetEventForm = () => {
    setEventTitle('');
    setEventCategory('Karate');
    setEventDate('');
    setEventTime('');
    setEventLocation('');
    setEventStatus('Upcoming');
    setEventDescription('');
    setEventFile(null);
    setEventPreviewUrl('');
    setEditingEventId(null);
    if (eventFileInputRef.current) {
      eventFileInputRef.current.value = '';
    }
  };

  const handleEventFileChange = (file: File | null) => {
    if (!file) return;
    setEventFile(file);
    setEventPreviewUrl(URL.createObjectURL(file));
  };

  const handleEditEvent = (ev: AcademyEvent) => {
    setEditingEventId(ev._id);
    setEventTitle(ev.title);
    setEventCategory(ev.category);
    setEventDate(ev.eventDate);
    setEventTime(ev.eventTime || '');
    setEventLocation(ev.location);
    setEventStatus(ev.status);
    setEventDescription(ev.description);
    setEventFile(null);
    setEventPreviewUrl(resolveMediaUrl(ev.imageUrl));
    if (eventFileInputRef.current) {
      eventFileInputRef.current.value = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveEvent = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!eventTitle.trim() || !eventDate.trim() || !eventLocation.trim() || !eventDescription.trim()) {
      showNotice('error', 'Please fill in all required event fields.');
      return;
    }
    if (!editingEventId && !eventFile) {
      showNotice('error', 'Please choose an event poster image from your file manager.');
      return;
    }

    const formData = new FormData();
    formData.append('title', eventTitle.trim());
    formData.append('category', eventCategory);
    formData.append('eventDate', eventDate.trim());
    formData.append('eventTime', eventTime.trim());
    formData.append('location', eventLocation.trim());
    formData.append('status', eventStatus);
    formData.append('description', eventDescription.trim());
    if (eventFile) {
      formData.append('image', eventFile);
    }

    setSavingEvent(true);
    try {
      if (editingEventId) {
        const updated = await updateEventItem(editingEventId, formData);
        setEventsList((prev) => prev.map((ev) => (ev._id === updated._id ? updated : ev)));
        showNotice('success', 'Event updated successfully.');
      } else {
        const created = await createEventItem(formData);
        setEventsList((prev) => [created, ...prev]);
        showNotice('success', 'New event published successfully.');
      }
      resetEventForm();
    } catch (err) {
      handleUnauthorizedError(err, 'Failed to save event.');
    } finally {
      setSavingEvent(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;
    try {
      await deleteEventItem(id);
      setEventsList((prev) => prev.filter((ev) => ev._id !== id));
      if (editingEventId === id) {
        resetEventForm();
      }
      showNotice('success', 'Event deleted successfully.');
    } catch (err) {
      handleUnauthorizedError(err, 'Failed to delete event.');
    }
  };

  /* -------------------- RENDER LOGIN OR LOADING -------------------- */

  if (checkingSession) {
    return (
      <div className="admin-login-shell">
        <div className="admin-login-card" style={{ textAlign: 'center' }}>
          <ShieldCheck size={38} color="#38bdf8" style={{ margin: '0 auto 12px' }} />
          <h2 style={{ color: '#071524', fontSize: '22px' }}>Verifying Admin Session...</h2>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="admin-login-shell">
        <div className="admin-login-card">
          <div className="admin-login-brand">
            <img src="/images/meyham-logo.jpg" alt="Meyham Sports Academy" className="admin-brand-logo" />
            <div>
              <span className="admin-login-tag">Protected Portal</span>
              <h1>Meyham Admin Panel</h1>
            </div>
          </div>

          <p className="admin-login-sub">
            Sign in with your administrator username and password to manage Gallery photos/videos and Academy Events.
          </p>

          {loginError && <div className="admin-alert is-error">{loginError}</div>}

          <form onSubmit={handleLoginSubmit} className="admin-login-form">
            <div className="form-group">
              <label htmlFor="admin-username">Username</label>
              <div className="admin-input-wrap">
                <User size={17} className="admin-input-icon" />
                <input
                  id="admin-username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter admin username"
                  className="interactive-input admin-input-with-icon"
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '14px' }}>
              <label htmlFor="admin-password">Password</label>
              <div className="admin-input-wrap">
                <Lock size={17} className="admin-input-icon" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="interactive-input admin-input-with-icon"
                  style={{ paddingRight: '42px' }}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="admin-eye-btn"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="button button-primary admin-submit-btn"
              disabled={loginLoading}
            >
              {loginLoading ? 'Signing In...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <button type="button" className="admin-back-link" onClick={onExitAdmin}>
            <ArrowLeft size={15} /> Back to Meyham Website
          </button>
        </div>
      </div>
    );
  }

  /* -------------------- RENDER ADMIN DASHBOARD -------------------- */

  return (
    <div className="admin-dashboard-shell">
      {/* Top Admin Header */}
      <header className="admin-topbar">
        <div className="page-container admin-topbar-inner">
          <div className="admin-topbar-brand">
            <img src="/images/meyham-logo.jpg" alt="Meyham" className="admin-topbar-logo" />
            <div>
              <strong style={{ display: 'block', color: '#ffffff', fontSize: '16px' }}>
                Meyham Admin Dashboard
              </strong>
              <span style={{ fontSize: '12px', color: '#8ec5e8' }}>
                Signed in as {adminUsername}
              </span>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'gallery' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('gallery')}
            >
              <ImageIcon size={16} />
              <span>Gallery ({galleryItems.length})</span>
            </button>
            <button
              type="button"
              className={`admin-tab-btn ${activeTab === 'events' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('events')}
            >
              <Calendar size={16} />
              <span>Events ({eventsList.length})</span>
            </button>

            <button type="button" className="admin-ghost-btn" onClick={onExitAdmin}>
              <ArrowLeft size={15} /> Website
            </button>
            <button type="button" className="admin-logout-btn" onClick={handleLogout}>
              <LogOut size={15} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="page-container admin-main-content">
        {bannerMsg && (
          <div className={`admin-alert ${bannerMsg.type === 'error' ? 'is-error' : 'is-success'}`}>
            {bannerMsg.type === 'success' && <CheckCircle2 size={18} />}
            <span>{bannerMsg.text}</span>
          </div>
        )}

        {/* GALLERY MANAGER TAB */}
        {activeTab === 'gallery' && (
          <div className="admin-workspace-grid">
            {/* Upload / Edit Form */}
            <section className="admin-panel-card">
              <div className="admin-panel-header">
                <h2>{editingGalleryId ? 'Edit Gallery Item' : 'Upload Photo or Video'}</h2>
                <p>Select photos or videos directly from your computer/device file manager.</p>
              </div>

              <form onSubmit={handleSaveGallery} className="admin-crud-form">
                <div className="form-group">
                  <label htmlFor="gallery-heading">
                    Photo / Video Title <span style={{ color: '#e11d48' }}>*</span>
                  </label>
                  <input
                    id="gallery-heading"
                    type="text"
                    required
                    value={galleryHeading}
                    onChange={(e) => setGalleryHeading(e.target.value)}
                    placeholder="e.g. State Karate Championship Gold Medal 2026"
                    className="interactive-input"
                  />
                </div>

                <div className="form-group" style={{ marginTop: '16px' }}>
                  <label htmlFor="gallery-file-input">
                    {editingGalleryId ? 'Replace Photo / Video (Optional)' : 'Choose Photo or Video File *'}
                  </label>
                  <input
                    ref={galleryFileInputRef}
                    id="gallery-file-input"
                    type="file"
                    accept="image/*,video/*"
                    onChange={(e) => handleGalleryFileChange(e.target.files?.[0] || null)}
                    className="admin-hidden-file-input"
                  />
                  <button
                    type="button"
                    className="admin-file-picker-btn"
                    onClick={() => galleryFileInputRef.current?.click()}
                  >
                    <Upload size={20} color="#0077b6" />
                    <div>
                      <strong>
                        {galleryFile
                          ? galleryFile.name
                          : 'Click to open File Manager (Photo or Video)'}
                      </strong>
                      <small>Supports JPG, PNG, WEBP, GIF, MP4, WEBM, MOV</small>
                    </div>
                  </button>
                </div>

                {galleryPreviewUrl && (
                  <div className="admin-media-preview-box">
                    {galleryPreviewType === 'video' ? (
                      <video src={galleryPreviewUrl} controls className="admin-preview-media" />
                    ) : (
                      <img src={galleryPreviewUrl} alt="Gallery preview" className="admin-preview-media" />
                    )}
                  </div>
                )}

                <div className="admin-form-actions">
                  <button type="submit" className="button button-primary" disabled={savingGallery}>
                    <Plus size={16} />
                    <span>
                      {savingGallery
                        ? 'Uploading...'
                        : editingGalleryId
                        ? 'Update Gallery Item'
                        : 'Upload to Gallery'}
                    </span>
                  </button>
                  {editingGalleryId && (
                    <button
                      type="button"
                      className="button button-ghost"
                      style={{ color: '#071524', borderColor: '#cbd5e1' }}
                      onClick={resetGalleryForm}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>
            </section>

            {/* Gallery Items Grid */}
            <section className="admin-panel-card">
              <div className="admin-panel-header">
                <h2>Uploaded Photos &amp; Videos ({galleryItems.length})</h2>
                <p>Edit headings, replace files, or remove items from the public Gallery page.</p>
              </div>

              {galleryItems.length === 0 ? (
                <p className="admin-empty-text">No gallery items yet. Upload your first photo or video on the left.</p>
              ) : (
                <div className="admin-items-grid">
                  {galleryItems.map((item) => {
                    const src = resolveMediaUrl(item.mediaUrl);
                    const isVideo = item.mediaType === 'video';
                    return (
                      <article key={item._id} className="admin-item-card">
                        <div className="admin-item-thumb-wrap">
                          {isVideo ? (
                            <video src={src} className="admin-item-thumb" muted playsInline preload="metadata" />
                          ) : (
                            <img src={src} alt={item.heading} className="admin-item-thumb" />
                          )}
                          <span className={`admin-type-pill ${isVideo ? 'is-video' : 'is-photo'}`}>
                            {isVideo ? <Film size={12} /> : <ImageIcon size={12} />}
                            {isVideo ? 'Video' : 'Photo'}
                          </span>
                        </div>

                        <div className="admin-item-body">
                          <h3 className="admin-item-title">{item.heading}</h3>
                          <div className="admin-item-actions">
                            <button
                              type="button"
                              className="admin-edit-btn"
                              onClick={() => handleEditGallery(item)}
                            >
                              <Edit3 size={14} /> Edit
                            </button>
                            <button
                              type="button"
                              className="admin-delete-btn"
                              onClick={() => handleDeleteGallery(item._id)}
                            >
                              <Trash2 size={14} /> Delete
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}

        {/* EVENTS MANAGER TAB */}
        {activeTab === 'events' && (
          <div className="admin-workspace-grid">
            {/* Add / Edit Event Form */}
            <section className="admin-panel-card">
              <div className="admin-panel-header">
                <h2>{editingEventId ? 'Edit Academy Event' : 'Add New Event'}</h2>
                <p>Upload event banner image from file manager and publish directly to the Events page.</p>
              </div>

              <form onSubmit={handleSaveEvent} className="admin-crud-form">
                <div className="form-group">
                  <label htmlFor="event-title">
                    Event Title <span style={{ color: '#e11d48' }}>*</span>
                  </label>
                  <input
                    id="event-title"
                    type="text"
                    required
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    placeholder="e.g. Coimbatore District Karate Championship 2026"
                    className="interactive-input"
                  />
                </div>

                <div className="form-row-two" style={{ marginTop: '14px' }}>
                  <div className="form-group">
                    <label htmlFor="event-category">Category</label>
                    <select
                      id="event-category"
                      value={eventCategory}
                      onChange={(e) => setEventCategory(e.target.value)}
                      className="interactive-input"
                    >
                      {EVENT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="event-status">Status</label>
                    <select
                      id="event-status"
                      value={eventStatus}
                      onChange={(e) => setEventStatus(e.target.value as AcademyEvent['status'])}
                      className="interactive-input"
                    >
                      {EVENT_STATUSES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row-two" style={{ marginTop: '14px' }}>
                  <div className="form-group">
                    <label htmlFor="event-date">
                      Event Date <span style={{ color: '#e11d48' }}>*</span>
                    </label>
                    <input
                      id="event-date"
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="interactive-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="event-time">Event Time (Optional)</label>
                    <input
                      id="event-time"
                      type="text"
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      placeholder="e.g. 9:00 AM - 5:00 PM"
                      className="interactive-input"
                    />
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '14px' }}>
                  <label htmlFor="event-location">
                    Venue / Location <span style={{ color: '#e11d48' }}>*</span>
                  </label>
                  <input
                    id="event-location"
                    type="text"
                    required
                    value={eventLocation}
                    onChange={(e) => setEventLocation(e.target.value)}
                    placeholder="e.g. Nehru Stadium, Coimbatore"
                    className="interactive-input"
                  />
                </div>

                <div className="form-group" style={{ marginTop: '14px' }}>
                  <label htmlFor="event-description">
                    Event Details / Description <span style={{ color: '#e11d48' }}>*</span>
                  </label>
                  <textarea
                    id="event-description"
                    rows={3}
                    required
                    value={eventDescription}
                    onChange={(e) => setEventDescription(e.target.value)}
                    placeholder="Age groups, weight categories, entry details..."
                    className="interactive-input"
                  />
                </div>

                <div className="form-group" style={{ marginTop: '14px' }}>
                  <label htmlFor="event-file-input">
                    {editingEventId ? 'Replace Event Poster (Optional)' : 'Choose Event Poster Image *'}
                  </label>
                  <input
                    ref={eventFileInputRef}
                    id="event-file-input"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleEventFileChange(e.target.files?.[0] || null)}
                    className="admin-hidden-file-input"
                  />
                  <button
                    type="button"
                    className="admin-file-picker-btn"
                    onClick={() => eventFileInputRef.current?.click()}
                  >
                    <Upload size={20} color="#0077b6" />
                    <div>
                      <strong>
                        {eventFile
                          ? eventFile.name
                          : 'Click to open File Manager (Event Image)'}
                      </strong>
                      <small>Supports JPG, PNG, WEBP, GIF</small>
                    </div>
                  </button>
                </div>

                {eventPreviewUrl && (
                  <div className="admin-media-preview-box">
                    <img src={eventPreviewUrl} alt="Event poster preview" className="admin-preview-media" />
                  </div>
                )}

                <div className="admin-form-actions">
                  <button type="submit" className="button button-primary" disabled={savingEvent}>
                    <Plus size={16} />
                    <span>
                      {savingEvent
                        ? 'Saving...'
                        : editingEventId
                        ? 'Update Event'
                        : 'Publish Event'}
                    </span>
                  </button>
                  {editingEventId && (
                    <button
                      type="button"
                      className="button button-ghost"
                      style={{ color: '#071524', borderColor: '#cbd5e1' }}
                      onClick={resetEventForm}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>
            </section>

            {/* Events List Grid */}
            <section className="admin-panel-card">
              <div className="admin-panel-header">
                <h2>Published Events ({eventsList.length})</h2>
                <p>Manage events shown on the public Events page.</p>
              </div>

              {eventsList.length === 0 ? (
                <p className="admin-empty-text">No events published yet. Add your first event on the left.</p>
              ) : (
                <div className="admin-items-grid">
                  {eventsList.map((ev) => (
                    <article key={ev._id} className="admin-item-card">
                      <div className="admin-item-thumb-wrap">
                        <img
                          src={resolveMediaUrl(ev.imageUrl)}
                          alt={ev.title}
                          className="admin-item-thumb"
                        />
                        <span className="admin-type-pill is-photo">{ev.category}</span>
                      </div>

                      <div className="admin-item-body">
                        <span className="admin-event-status">{ev.status}</span>
                        <h3 className="admin-item-title">{ev.title}</h3>
                        <p className="admin-event-meta">
                          <Calendar size={13} /> {ev.eventDate} {ev.eventTime ? `· ${ev.eventTime}` : ''}
                        </p>
                        <p className="admin-event-meta">
                          <MapPin size={13} /> {ev.location}
                        </p>
                        <div className="admin-item-actions" style={{ marginTop: '12px' }}>
                          <button
                            type="button"
                            className="admin-edit-btn"
                            onClick={() => handleEditEvent(ev)}
                          >
                            <Edit3 size={14} /> Edit
                          </button>
                          <button
                            type="button"
                            className="admin-delete-btn"
                            onClick={() => handleDeleteEvent(ev._id)}
                          >
                            <Trash2 size={14} /> Delete
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
