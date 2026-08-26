import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import useInView from '../hooks/useInView';

const EMAILJS_SERVICE_ID  = 'service_qjyn2mq';
const EMAILJS_TEMPLATE_ID = 'template_xy1vqtg';
const EMAILJS_PUBLIC_KEY  = 'A95TFpbltXKDXpwuq';

const contactInfo = [
  { label: 'Email',    value: 'devteam1025@gmail.com' },
  { label: 'Phone',    value: '+63 xxx xxxx xxxx'},
  { label: 'Location', value: 'Philippines · Worldwide', href: null },
];

const socialLinks = [
  { label: 'LinkedIn',  href: '#' },
  { label: 'Facebook',  href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'GitHub',    href: '#' },
];

const Contact = () => {
  const [form, setForm]       = useState({ name: '', email: '', message: '' });
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const formEl                = useRef(null);

  const [headerRef, headerVisible] = useInView();
  const [leftRef,   leftVisible]   = useInView();
  const [formRef,   formVisible]   = useInView();

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formEl.current, EMAILJS_PUBLIC_KEY)
      .then(() => {
        setSent(true);
        setLoading(false);
      })
      .catch(() => {
        setError('Something went wrong. Please try again or email us directly.');
        setLoading(false);
      });
  };

  return (
    <section
      id="contact"
      className="font-sans px-6 md:px-20 lg:px-40 py-24 md:py-32"
      style={{ backgroundColor: '#F9F8F6' }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <span
            className={`anim ${headerVisible ? 'fade-up' : ''} inline-block mb-5 text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full border`}
            style={{ color: '#0F0F0F', borderColor: '#0F0F0F', backgroundColor: 'transparent' }}
          >
            Contact
          </span>
          <h2
            className={`anim ${headerVisible ? 'fade-up delay-1' : ''} text-4xl md:text-5xl font-bold tracking-tight leading-tight max-w-2xl`}
            style={{ color: '#0F0F0F' }}
          >
            Let's build something great together.
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          {/* Left — info */}
          <div ref={leftRef} className="flex flex-col gap-10">
            <p
              className={`anim ${leftVisible ? 'fade-up' : ''} text-base leading-relaxed max-w-sm`}
              style={{ color: '#0F0F0F' }}
            >
              Ready to start a project, or just want to say hello? Drop us a message and we'll get back to you within one business day.
            </p>

            <div className="flex flex-col gap-7">
              {contactInfo.map(({ label, value, href }, i) => (
                <div key={label} className={`anim ${leftVisible ? `fade-up delay-${i + 1}` : ''}`}>
                  <span className="text-[11px] font-bold tracking-widest uppercase block mb-1" style={{ color: '#0F0F0F80' }}>
                    {label}
                  </span>
                  {href ? (
                    <a href={href} className="text-base font-semibold hover:underline underline-offset-4" style={{ color: '#0F0F0F' }}>
                      {value}
                    </a>
                  ) : (
                    <span className="text-base font-semibold" style={{ color: '#0F0F0F' }}>{value}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Social pills */}
            <div className={`anim ${leftVisible ? 'fade-up delay-4' : ''}`}>
              <span className="text-[11px] font-bold tracking-widest uppercase block mb-4" style={{ color: '#0F0F0F80' }}>
                Follow Us
              </span>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map(({ label, href }) => (
                  <a
                    key={label}
                    href={href}
                    className="hover-scale text-xs font-bold tracking-widest uppercase px-4 py-2.5 rounded-full border transition-colors duration-300"
                    style={{ borderColor: '#0F0F0F', color: '#0F0F0F', backgroundColor: 'transparent' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0F0F0F'; e.currentTarget.style.color = '#F9F8F6'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#0F0F0F'; }}
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div ref={formRef} className={`anim ${formVisible ? 'fade-right' : ''}`}>
            {sent ? (
              <div
                className="h-full flex flex-col items-center justify-center text-center rounded-2xl p-12 gap-4 border"
                style={{ borderColor: '#0F0F0F', backgroundColor: '#F9F8F6', animation: 'popIn 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards' }}
              >
                <span className="text-5xl" style={{ color: '#0F0F0F' }}>✓</span>
                <h3 className="text-xl font-bold" style={{ color: '#0F0F0F' }}>Message Sent!</h3>
                <p className="text-sm" style={{ color: '#0F0F0F' }}>
                  Thanks for reaching out. We'll be in touch within one business day.
                </p>
              </div>
            ) : (
              <form
                ref={formEl}
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 rounded-2xl p-8 border"
                style={{ backgroundColor: '#F9F8F6', borderColor: '#0F0F0F' }}
              >
                {[
                  { id: 'name',  label: 'Full Name',     type: 'text',  placeholder: 'Jeremy Dimasacat' },
                  { id: 'email', label: 'Email Address', type: 'email', placeholder: 'alapaup@gmail.com' },
                ].map(({ id, label, type, placeholder }) => (
                  <div key={id} className="flex flex-col gap-2">
                    <label htmlFor={id} className="text-[11px] font-bold tracking-widest uppercase" style={{ color: '#0F0F0F' }}>
                      {label}
                    </label>
                    <input
                      id={id}
                      name={id}
                      type={type}
                      required
                      value={form[id]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      className="w-full rounded-xl px-5 py-3.5 text-sm focus:outline-none transition-colors duration-200"
                      style={{ border: '1px solid #0F0F0F', color: '#0F0F0F', backgroundColor: '#F9F8F6' }}
                      onFocus={(e) => (e.target.style.borderWidth = '2px')}
                      onBlur={(e) => (e.target.style.borderWidth = '1px')}
                    />
                  </div>
                ))}

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-[11px] font-bold tracking-widest uppercase" style={{ color: '#0F0F0F' }}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className="w-full rounded-xl px-5 py-3.5 text-sm focus:outline-none transition-colors duration-200 resize-none"
                    style={{ border: '1px solid #0F0F0F', color: '#0F0F0F', backgroundColor: '#F9F8F6' }}
                    onFocus={(e) => (e.target.style.borderWidth = '2px')}
                    onBlur={(e) => (e.target.style.borderWidth = '1px')}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="hover-scale mt-2 text-xs font-bold tracking-widest uppercase px-8 py-4 rounded-full border self-start transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: '#0F0F0F', color: '#F9F8F6', borderColor: '#0F0F0F' }}
                  onMouseEnter={(e) => { if (!loading) { e.currentTarget.style.backgroundColor = '#F9F8F6'; e.currentTarget.style.color = '#0F0F0F'; } }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#0F0F0F'; e.currentTarget.style.color = '#F9F8F6'; }}
                >
                  {loading ? 'Sending…' : 'Send Message →'}
                </button>

                {error && (
                  <p className="text-xs font-semibold mt-1" style={{ color: '#c0392b' }}>
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
