import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/business';

export default function WhatsAppFloat() {
  const url = buildWhatsAppUrl(
    'Hello Punyoday Bangles, I would like to discuss a wholesale bangle order.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="WhatsApp Wholesale Desk"
    >
      <MessageCircle size={22} />
      <span>WhatsApp Wholesale</span>
    </a>
  );
}
