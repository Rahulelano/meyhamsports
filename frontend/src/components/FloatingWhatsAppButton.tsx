import { founderInfo } from '../data/academyData';
import { WhatsAppIcon } from './WhatsAppIcon';

/**
 * Persistent floating WhatsApp chat button anchored to the bottom-right viewport.
 */
export function FloatingWhatsAppButton() {
  const whatsappUrl = `https://wa.me/${founderInfo.phoneRaw}?text=${encodeURIComponent(
    'Hello Sensei! I would like to enquire about sports training at Meyham Sports Academy.'
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="floating-whatsapp-btn"
      aria-label="Chat with Meyham Sports Academy on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <span className="floating-whatsapp-pulse" aria-hidden="true" />
      <WhatsAppIcon size={28} />
      <span className="floating-whatsapp-tooltip">Chat on WhatsApp</span>
    </a>
  );
}
