import { Phone } from 'lucide-react';
import { siteContent } from '@/data/siteContent';

/** Direct call using the shared business contact number. */
export default function CallFloat() {
  return (
    <a
      className="call-float"
      href={siteContent.contact.phoneHref}
      aria-label={`Call Earth Been Coffee at ${siteContent.contact.phoneDisplay}`}
      title={`Call ${siteContent.contact.phoneDisplay}`}
    >
      <span className="call-float__hint" aria-hidden="true">Call us</span>
      <span className="call-float__symbol" aria-hidden="true">
        <Phone strokeWidth={2.2} />
      </span>
    </a>
  );
}
