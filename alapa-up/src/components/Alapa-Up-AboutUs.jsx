import useInView from '../hooks/useInView';
import teamPhoto from '../assets/team.jpg';

const pillars = [
  {
    title: 'Our Mission',
    body: 'We help businesses transform ideas into fast, modern, and impactful digital experiences that drive real-world results.',
  },
  {
    title: 'Our Vision',
    body: 'A world where every ambitious business — no matter the size — has access to world-class digital tools and design.',
  },
  {
    title: 'Who We Are',
    body: 'A lean, focused team of developers and designers who care deeply about craft, quality, and the clients we work with.',
  },
];

const values = [
  { number: '01', title: 'Transparency', body: 'We communicate openly at every stage of the project.' },
  { number: '02', title: 'Quality First', body: 'We ship work we are genuinely proud of — no shortcuts.' },
  { number: '03', title: 'Client Focus',  body: 'Your goals define our process, not the other way around.' },
  { number: '04', title: 'Innovation',    body: 'We stay current so your product always feels modern.' },
];

const AboutUs = () => {
  const [badgeRef,   badgeVisible]   = useInView();
  const [headRef,    headVisible]    = useInView();
  const [pillarsRef, pillarsVisible] = useInView();
  const [valuesRef,  valuesVisible]  = useInView();
  const [photoRef,   photoVisible]   = useInView();

  return (
    <section
      id="about"
      className="font-sans px-6 md:px-20 lg:px-40 py-24 md:py-32"
      style={{ backgroundColor: '#0f0f0f', color: '#F9F8F6' }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Badge */}
        <span
          ref={badgeRef}
          className={`anim ${badgeVisible ? 'fade-up' : ''} inline-block mb-5 text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full border`}
          style={{ color: '#131212', borderColor: '#4d4c4c', backgroundColor: '#ffffffff' }}
        >
          About Us
        </span>

        {/* Heading */}
        <h2
          ref={headRef}
          className={`anim ${headVisible ? 'fade-up delay-1' : ''} text-4xl md:text-5xl font-bold tracking-tight leading-tight max-w-3xl mb-16`}
          style={{ color: '#FFFFFF' }}
        >
          Behind every young mind is an idea waiting for a chance to take flight.
        </h2>

        {/* Pillar cards */}
        <div
          ref={pillarsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 "
        >
          {pillars.map(({ title, body }, i) => (
            <div
              key={title}
              className={`anim ${pillarsVisible ? `fade-up delay-${i + 1}` : ''} hover-lift rounded-2xl p-8 flex flex-col gap-3`}
              style={{ backgroundColor: '#161616', border: '1px solid #2A2A2A' }}
            >
              <span className="block w-8 h-0.5 rounded-full mb-1" style={{ backgroundColor: '#ffffff' }} />
              <h3 className="text-lg font-bold tracking-wide" style={{ color: '#FFFFFF' }}>{title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#ffffff' }}>{body}</p>
            </div>
          ))}
        </div>

        {/* Values */}
        <div
          ref={valuesRef}
          className="pt-16 mb-20"
          style={{ borderTop: '1px solid #ffffff' }}
        >
          <h3
            className={`anim ${valuesVisible ? 'fade-up' : ''} text-xs font-bold tracking-[0.2em] uppercase mb-10`}
            style={{ color: '#F9F8F6' }}
          >
            What We Stand For
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ number, title, body }, i) => (
              <div
                key={number}
                className={`anim ${valuesVisible ? `fade-up delay-${i + 1}` : ''} hover-x flex flex-col gap-3`}
              >
                <span className="text-5xl font-bold leading-none select-none" style={{ color: '#F9F8F6' }}>
                  {number}
                </span>
                <h4 className="text-base font-bold tracking-wide" style={{ color: '#F9F8F6' }}>{title}</h4>
                <p className="text-sm leading-relaxed" style={{ color: '#F9F8F6' }}>{body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team photo */}
        <div
          ref={photoRef}
          className={`anim ${photoVisible ? 'pop-in' : ''} flex justify-center`}
        >
          <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl">
            <img
              src={teamPhoto}
              alt="Our Team"
              className="img-zoom w-full object-cover shadow-2xl rounded-2xl"
            />
            <div
              className="absolute inset-0 rounded-2xl pointer-events-none"
              style={{ boxShadow: 'inset 0 0 0 1px #2A2A2A' }}
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutUs;
