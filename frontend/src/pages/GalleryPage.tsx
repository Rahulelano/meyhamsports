import { useEffect, useMemo, useState } from 'react';
import { Film, Image as ImageIcon, Play, X, ZoomIn } from 'lucide-react';
import type { GalleryMediaItem, Page } from '../types';
import { PageLayout } from '../components/PageLayout';
import { MotionFromLeft, MotionFromRight } from '../components/MotionSection';
import { fetchGalleryItems, resolveMediaUrl } from '../api/client';

interface GalleryPageProps {
  onNavigate?: (page: Page) => void;
}

const FALLBACK_GALLERY_ITEMS: GalleryMediaItem[] = [
  {
    _id: 'silambam-world-record',
    mediaUrl: '/images/gallery/silambam-world-record.jpg',
    mediaType: 'image',
    heading: 'Silambam 4hours non stop World record',
    alt: 'Silambam 4hours non stop World record - Meyham Sports Academy',
  },
  {
    _id: 'coimbatore-district-silambam',
    mediaUrl: '/images/gallery/coimbatore-district-silambam-championship.jpg',
    mediaType: 'image',
    heading: 'Coimbatore district level Silambam championship',
    alt: 'Coimbatore district level Silambam championship - Meyham Sports Academy',
  },
  {
    _id: 'silambam-4hours-magazine',
    mediaUrl: '/images/gallery/silambam-4hours-magazine.jpg',
    mediaType: 'image',
    heading: '4hours non stop Silambam magazine Pic',
    alt: '4hours non stop Silambam magazine Pic - Meyham Sports Academy',
  },
  {
    _id: 'karate-silambam-district-meet',
    mediaUrl: '/images/gallery/karate-silambam-district-meet-winners.jpg',
    mediaType: 'image',
    heading: 'KARATE and Silambam district meet winners',
    alt: 'KARATE and Silambam district meet winners - Meyham Sports Academy',
  },
  {
    _id: 'best-silambam-master-award-2023',
    mediaUrl: '/images/gallery/best-silambam-master-award-2023.jpg',
    mediaType: 'image',
    heading: 'Best Silambam master award 2023',
    alt: 'Best Silambam master award 2023 - Meyham Sports Academy',
  },
  {
    _id: 'team-participate-4hours-silambam-world-record',
    mediaUrl: '/images/gallery/team-participate-4hours-silambam-world-record.jpg',
    mediaType: 'image',
    heading: 'Our team participate in 4hours non stop Silambam World record event',
    alt: 'Our team participate in 4hours non stop Silambam World record event - Meyham Sports Academy',
  },
  {
    _id: 'coimbatore-international-silambam-2024',
    mediaUrl: '/images/gallery/coimbatore-international-silambam-championship-2024.jpg',
    mediaType: 'image',
    heading: 'Coimbatore international Silambam championship 2024',
    alt: 'Coimbatore international Silambam championship 2024 - Meyham Sports Academy',
  },
  {
    _id: 'newspaper-cutting',
    mediaUrl: '/images/gallery/newspaper-cutting.jpg',
    mediaType: 'image',
    heading: 'News Paper cutting',
    alt: 'News Paper cutting - Meyham Sports Academy',
  },
  {
    _id: 'special-meet-rs-1-ruppy-idli-patti',
    mediaUrl: '/images/gallery/special-meet-rs-1-ruppy-idli-patti.jpg',
    mediaType: 'image',
    heading: 'Special meet with rs 1 ruppy idli patti',
    alt: 'Special meet with rs 1 ruppy idli patti - Meyham Sports Academy',
  },
  {
    _id: 'best-silambam-master-award',
    mediaUrl: '/images/gallery/best-silambam-master-award.jpg',
    mediaType: 'image',
    heading: 'Best Silambam master award',
    alt: 'Best Silambam master award - Meyham Sports Academy',
  },
  {
    _id: 'guinness-world-record-karate',
    mediaUrl: '/images/gallery/guinness-world-record-in-karate.jpg',
    mediaType: 'image',
    heading: 'Guinness World record in Karate',
    alt: 'Guinness World record in Karate - Meyham Sports Academy',
  },
  {
    _id: 'sgadf-state-championships',
    mediaUrl: '/images/gallery/sgadf-state-championships.jpg',
    mediaType: 'image',
    heading: 'SGADF State championships',
    alt: 'SGADF State championships - Meyham Sports Academy',
  },
  {
    _id: '3rd-national-silambam-championship-2025',
    mediaUrl: '/images/gallery/3rd-national-silambam-championship-2025.jpg',
    mediaType: 'image',
    heading: '3rd National Silambam championship-2025',
    alt: '3rd National Silambam championship-2025 - Meyham Sports Academy',
  },
  {
    _id: 'guinness-world-record-silambam-1',
    mediaUrl: '/images/gallery/guinness-world-record-silambam-1.jpg',
    mediaType: 'image',
    heading: 'Guinness World record Silambam',
    alt: 'Guinness World record Silambam - Meyham Sports Academy',
  },
  {
    _id: 'guinness-world-record-silambam-2',
    mediaUrl: '/images/gallery/guinness-world-record-silambam-2.jpg',
    mediaType: 'image',
    heading: 'Guinness World record Silambam',
    alt: 'Guinness World record Silambam - Meyham Sports Academy',
  },
  {
    _id: 'guinness-world-record-silambam-3',
    mediaUrl: '/images/gallery/guinness-world-record-silambam-3.jpg',
    mediaType: 'image',
    heading: 'Guinness World record Silambam',
    alt: 'Guinness World record Silambam - Meyham Sports Academy',
  },
  {
    _id: 'guinness-world-record-silambam-4',
    mediaUrl: '/images/gallery/guinness-world-record-silambam-4.jpg',
    mediaType: 'image',
    heading: 'Guinness World record Silambam',
    alt: 'Guinness World record Silambam - Meyham Sports Academy',
  },
  {
    _id: 'silambam-open-national-championship',
    mediaUrl: '/images/gallery/silambam-open-national-championship.jpg',
    mediaType: 'image',
    heading: 'Silambam open National championship',
    alt: 'Silambam open National championship - Meyham Sports Academy',
  },
  {
    _id: '2025-international-merit-championship-malaysia',
    mediaUrl: '/images/gallery/2025-international-merit-championship-malaysia.jpg',
    mediaType: 'image',
    heading: '2025 international merit Championship Malaysia',
    alt: '2025 international merit Championship Malaysia - Meyham Sports Academy',
  },
  {
    _id: 'sgadf-welcoming-shivam-thakur',
    mediaUrl: '/images/gallery/sgadf-welcoming-shivam-thakur.jpg',
    mediaType: 'image',
    heading: 'SGADF founder coimbatore welcoming Shivam Thakur country pistol shooter',
    alt: 'SGADF founder coimbatore welcoming Shivam Thakur country pistol shooter - Meyham Sports Academy',
  },
  {
    _id: 'sgadf-state-championships-2',
    mediaUrl: '/images/gallery/sgadf-state-championships-2.jpg',
    mediaType: 'image',
    heading: 'SGADF State championships',
    alt: 'SGADF State championships - Meyham Sports Academy',
  },
  {
    _id: 'sgadf-state-championships-3',
    mediaUrl: '/images/gallery/sgadf-state-championships-3.jpg',
    mediaType: 'image',
    heading: 'SGADF State championships',
    alt: 'SGADF State championships - Meyham Sports Academy',
  },
  {
    _id: 'sgadf-state-championships-4',
    mediaUrl: '/images/gallery/sgadf-state-championships-4.jpg',
    mediaType: 'image',
    heading: 'SGADF State championships',
    alt: 'SGADF State championships - Meyham Sports Academy',
  },
  {
    _id: 'state-championships-karate',
    mediaUrl: '/images/gallery/state-championships-karate.jpg',
    mediaType: 'image',
    heading: 'State championships karate',
    alt: 'State championships karate - Meyham Sports Academy',
  },
  {
    _id: 'payak-yuva-kendra-silambam-championship',
    mediaUrl: '/images/gallery/payak-yuva-kendra-silambam-championship.jpg',
    mediaType: 'image',
    heading: 'Payak Yuva Kendra Silambam Championship',
    alt: 'Payak Yuva Kendra Silambam Championship - Meyham Sports Academy',
  },
  {
    _id: 'best-martial-arts-coach-2025-award',
    mediaUrl: '/images/gallery/best-martial-arts-coach-2025-award.jpg',
    mediaType: 'image',
    heading: 'Best martial arts coach 2025 award',
    alt: 'Best martial arts coach 2025 award - Meyham Sports Academy',
  },
  {
    _id: 'sgadf-national-tournament-munnar-2026',
    mediaUrl: '/images/gallery/sgadf-national-tournament-munnar-2026.jpg',
    mediaType: 'image',
    heading: 'SGADF national tournament in munnar 2026 - KARATE archery Silambam',
    alt: 'SGADF national tournament in munnar 2026 - KARATE archery Silambam - Meyham Sports Academy',
  },
];

export function GalleryPage(_props: GalleryPageProps) {
  const [galleryItems, setGalleryItems] = useState<GalleryMediaItem[]>(FALLBACK_GALLERY_ITEMS);
  const [selectedItem, setSelectedItem] = useState<GalleryMediaItem | null>(null);
  const [mediaFilter, setMediaFilter] = useState<'all' | 'image' | 'video'>('all');

  useEffect(() => {
    let active = true;
    fetchGalleryItems()
      .then((items) => {
        if (active && Array.isArray(items) && items.length > 0) {
          setGalleryItems(items);
        } else if (active && Array.isArray(items) && items.length === 0) {
          setGalleryItems([]);
        }
      })
      .catch(() => {
        // Keep static showcase fallback if backend is offline
      });
    return () => {
      active = false;
    };
  }, []);

  const photoCount = useMemo(
    () => galleryItems.filter((item) => item.mediaType !== 'video').length,
    [galleryItems]
  );
  const videoCount = useMemo(
    () => galleryItems.filter((item) => item.mediaType === 'video').length,
    [galleryItems]
  );

  const visibleItems = useMemo(() => {
    if (mediaFilter === 'all') return galleryItems;
    return galleryItems.filter((item) =>
      mediaFilter === 'video' ? item.mediaType === 'video' : item.mediaType !== 'video'
    );
  }, [galleryItems, mediaFilter]);

  return (
    <PageLayout
      kicker="Academy Gallery"
      title={
        <>
          Moments &amp;
          <br />
          <em>World Records.</em>
        </>
      }
      intro="Showcasing historic milestones, record achievements, and glorious moments of Meyham Sports Academy."
      accent="gallery"
    >
      {/* CARD SECTION: PHOTOS & VIDEOS WITH HEADINGS */}
      <section className="section section-light" style={{ padding: '48px 0 90px 0', background: '#f8fafc' }}>
        <div className="page-container">
          {videoCount > 0 && (
            <div className="gallery-filter-bar">
              <button
                type="button"
                className={`sports-filter-pill ${mediaFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setMediaFilter('all')}
              >
                <span>All Media</span>
                <span className="sports-filter-count">{galleryItems.length}</span>
              </button>
              <button
                type="button"
                className={`sports-filter-pill ${mediaFilter === 'image' ? 'is-active' : ''}`}
                onClick={() => setMediaFilter('image')}
              >
                <ImageIcon size={14} />
                <span>Photos</span>
                <span className="sports-filter-count">{photoCount}</span>
              </button>
              <button
                type="button"
                className={`sports-filter-pill ${mediaFilter === 'video' ? 'is-active' : ''}`}
                onClick={() => setMediaFilter('video')}
              >
                <Film size={14} />
                <span>Videos</span>
                <span className="sports-filter-count">{videoCount}</span>
              </button>
            </div>
          )}

          <div className="gallery-grid-container">
            {visibleItems.map((item, index) => {
              const MotionCard = index % 2 === 0 ? MotionFromLeft : MotionFromRight;
              const isVideo = item.mediaType === 'video';
              const src = resolveMediaUrl(item.mediaUrl);

              return (
                <MotionCard key={item._id} delay={(index % 4) * 0.08} className="gallery-single-card">
                  <div
                    className="gallery-image-wrapper"
                    onClick={() => setSelectedItem(item)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setSelectedItem(item);
                    }}
                    title={isVideo ? 'Click to play video' : 'Click to view full image'}
                  >
                    {isVideo ? (
                      <video
                        src={src}
                        className="gallery-card-img"
                        muted
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <img
                        src={src}
                        alt={item.alt || item.heading}
                        className="gallery-card-img"
                      />
                    )}
                    <div className="gallery-image-hover-overlay">
                      <span className="gallery-zoom-pill">
                        {isVideo ? (
                          <>
                            <Play size={16} /> Play Video
                          </>
                        ) : (
                          <>
                            <ZoomIn size={16} /> View Full Photo
                          </>
                        )}
                      </span>
                    </div>
                  </div>

                  <div className="gallery-card-content">
                    <h2 className="gallery-card-heading">
                      {item.heading}
                    </h2>
                  </div>
                </MotionCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* FULLSCREEN IMAGE / VIDEO LIGHTBOX MODAL */}
      {selectedItem && (
        <div
          className="gallery-lightbox-backdrop"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="gallery-lightbox-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-lightbox-close"
              onClick={() => setSelectedItem(null)}
              aria-label="Close media preview"
            >
              <X size={24} />
            </button>
            {selectedItem.mediaType === 'video' ? (
              <video
                src={resolveMediaUrl(selectedItem.mediaUrl)}
                controls
                autoPlay
                playsInline
                className="gallery-lightbox-img"
              />
            ) : (
              <img
                src={resolveMediaUrl(selectedItem.mediaUrl)}
                alt={selectedItem.alt || selectedItem.heading}
                className="gallery-lightbox-img"
              />
            )}
            <div className="gallery-lightbox-caption">
              <h3>{selectedItem.heading}</h3>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
