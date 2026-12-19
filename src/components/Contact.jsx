import { IconMail, IconPhone, IconMapPin, IconDownload, IconArrowRight } from '@tabler/icons-react';
import './Contact.css';

const EMAIL = 'keishalorejo@gmail.com';

const DETAILS = [
  { icon: IconMail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: IconPhone, label: 'Phone', value: '09474878010', href: 'tel:+639474878010' },
  { icon: IconMapPin, label: 'Based in', value: 'Davao City, Philippines' },
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-card">
          <div className="contact-copy">
            <span className="eyebrow">Contact</span>
            <h2>
              Have a process that should <span className="text-gradient">run itself?</span>
            </h2>
            <p>
              Tell me what your team keeps doing by hand. I&apos;ll map the
              workflow and show you what can be automated.
            </p>

            <div className="contact-actions">
              <a href={`mailto:${EMAIL}`} className="btn btn-primary">
                Email me <IconArrowRight size={18} />
              </a>
              <a
                href="/Keisha_Lorejo_Resume.pdf"
                download="Keisha_Lorejo_Resume.pdf"
                className="btn btn-outline"
              >
                <IconDownload size={18} /> Resume
              </a>
            </div>
          </div>

          <ul className="contact-details">
            {DETAILS.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="contact-icon">
                    <Icon size={20} stroke={1.8} />
                  </span>
                  <span className="contact-text">
                    <small>{label}</small>
                    {value}
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} className="contact-item">
                      {content}
                    </a>
                  ) : (
                    <div className="contact-item">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
