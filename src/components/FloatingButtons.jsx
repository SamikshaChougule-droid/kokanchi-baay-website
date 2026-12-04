
import { Phone } from "lucide-react";

export default function FloatingButtons() {
  const phone = "+918850190576";

  const whatsappMessage =
    "Hello Kokanchi Baay! I would like to know more about your menu.";

  const whatsappUrl = `https://wa.me/918850190576?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <div className="kb-floating-actions">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="kb-floating-btn kb-whatsapp-btn"
        aria-label="Chat with Kokanchi Baay on WhatsApp"
      >
        <svg
          className="kb-floating-icon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7a8.5 8.5 0 1 1 16.3-3.8Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 8.5c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .6.6 1 1.5 1.8 2.5 2.3.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.5.7c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.4-1.1.6-1.8.5-1-.1-2.3-.6-3.7-1.8-1.1-1-1.9-2.2-2.1-3.1-.2-.9.1-1.7.4-2.1Z"
            fill="currentColor"
          />
        </svg>
        <span>WhatsApp</span>
      </a>

      <a
        href={`tel:${phone}`}
        className="kb-floating-btn kb-call-btn"
        aria-label="Call Kokanchi Baay"
      >
        <Phone className="kb-floating-icon" />
        <span>Call Now</span>
      </a>
    </div>
  );
}
