import "./AboutContact.css";
import { config } from "../config.js";

export default function About() {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-visual reveal">
          <div className="about-media">
            <div className="about-video-wrap">
              <video
                className="about-video"
                src="/videos/showcase.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/flower-frame.jpeg"
                aria-label="A glimpse of Art With Teju resin work"
              />
            </div>
            <p className="about-caption">A small glimpse of the making process.</p>
          </div>
        </div>

        <div className="about-copy reveal">
          <span className="section-kicker">About</span>
          <h2 className="section-title" id="about-title">
            Art that holds <span className="accent">your memories</span>
          </h2>
          <p className="about-text">
            Art With Teju is a small handmade brand built around creating beautiful, meaningful things.
            We craft resin art, preservation frames, jewelry, and custom name pieces that keep your
            moments close.
          </p>
          <p className="about-text">
            Each piece is poured, detailed, and finished by hand, so no two are exactly the same.
            Whether it&apos;s a gift or a keepsake for yourself, it&apos;s made with care.
          </p>
          <div className="about-points">
            <div className="about-point"><span className="point-dot" aria-hidden="true" />Custom sizes, colors & names</div>
            <div className="about-point"><span className="point-dot" aria-hidden="true" />Preservation frames for your memories</div>
            <div className="about-point"><span className="point-dot" aria-hidden="true" />Thoughtful handmade gifting</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const waLink = `https://wa.me/${config.WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello Art With Teju! I'd like to know more about your handcrafted resin products.")}`;

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-kicker">Contact</span>
          <h2 className="section-title" id="contact-title">
            Let&apos;s make something <span className="accent">personal</span>
          </h2>
          <p className="section-lead">
            For custom orders, sizes, or price details, message on WhatsApp. That&apos;s the fastest way.
          </p>
        </div>

        <div className="contact-grid reveal">
          <a className="contact-card" href={waLink} target="_blank" rel="noopener noreferrer">
            <span className="contact-card-icon wa"><WhatsAppIcon /></span>
            <div className="contact-card-body">
              <p className="contact-card-label">WhatsApp</p>
              <p className="contact-card-value">Chat for price & orders</p>
              <p className="contact-card-hint">+91 63777 01041</p>
            </div>
            <span className="contact-card-arrow" aria-hidden="true"><ArrowIcon /></span>
          </a>

          <a className="contact-card" href={config.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            <span className="contact-card-icon ig"><InstagramIcon /></span>
            <div className="contact-card-body">
              <p className="contact-card-label">Instagram</p>
              <p className="contact-card-value">{config.INSTAGRAM_HANDLE}</p>
              <p className="contact-card-hint">See recent work</p>
            </div>
            <span className="contact-card-arrow" aria-hidden="true"><ArrowIcon /></span>
          </a>

          <a className="contact-card" href={config.YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
            <span className="contact-card-icon yt"><YouTubeIcon /></span>
            <div className="contact-card-body">
              <p className="contact-card-label">YouTube</p>
              <p className="contact-card-value">{config.YOUTUBE_HANDLE}</p>
              <p className="contact-card-hint">Watch the making process</p>
            </div>
            <span className="contact-card-arrow" aria-hidden="true"><ArrowIcon /></span>
          </a>
        </div>

        <div className="contact-cta reveal">
          <div>
            <p className="contact-cta-title">Have a memory to preserve?</p>
            <p className="contact-cta-text">Send a message and we&apos;ll guide you with options and pricing.</p>
          </div>
          <a className="btn btn-primary" href={waLink} target="_blank" rel="noopener noreferrer">
            Message on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function WhatsAppIcon() {
  return (<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>);
}
function InstagramIcon() {
  return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>);
}
function YouTubeIcon() {
  return (<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z"/></svg>);
}
function MailIcon() {
  return (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m22 6-10 7L2 6"/><rect x="2" y="4" width="20" height="16" rx="2"/></svg>);
}
function ArrowIcon() {
  return (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>);
}

