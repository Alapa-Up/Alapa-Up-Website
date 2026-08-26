import useInView from '../hooks/useInView';

const projects = [
  {
    title: 'Lumina Studio',
    category: 'Web Design & Development',
    description: 'A full brand refresh and website rebuild for a photography studio. Responsive, fast, and conversion-optimised.',
    tags: ['React', 'Tailwind', 'Figma'],
    year: '2024',
  },
  {
    title: 'GreenCart',
    category: 'E-Commerce',
    description: 'An eco-friendly marketplace connecting local farmers to urban consumers with seamless order tracking.',
    tags: ['Next.js', 'Stripe', 'Node.js'],
    year: '2024',
  },
  {
    title: 'Nexus Analytics',
    category: 'Dashboard & SaaS',
    description: 'A data analytics dashboard helping SMEs visualise their KPIs in real time with clean, actionable reports.',
    tags: ['React', 'Chart.js', 'REST API'],
    year: '2023',
  },
  {
    title: 'Verra Law',
    category: 'Corporate Website',
    description: 'Professional website for a law firm focusing on trust, clarity, and easy client appointment booking.',
    tags: ['Next.js', 'Sanity CMS', 'SEO'],
    year: '2023',
  },
  {
    title: 'PulseGym',
    category: 'Brand & Web',
    description: 'Energetic fitness brand identity paired with a membership-driven web platform and class scheduling.',
    tags: ['React', 'Firebase', 'Branding'],
    year: '2023',
  },
  {
    title: 'Solara Events',
    category: 'Landing Page',
    description: 'High-converting event landing page with countdown timer, RSVP flow, and social sharing integration.',
    tags: ['HTML/CSS', 'JS', 'Mailchimp'],
    year: '2022',
  },
];

const Projects = () => {
  const [headerRef, headerVisible] = useInView();
  const [rowsRef,   rowsVisible]   = useInView();
  const [ctaRef,    ctaVisible]    = useInView();

  return (
    <section
      id="projects"
      className="font-sans px-6 md:px-20 lg:px-40 py-24 md:py-32"
      style={{ backgroundColor: '#0F0F0F' }}
    >
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6"
        >
          <div>
            <span
              className={`anim ${headerVisible ? 'fade-up' : ''} inline-block mb-5 text-xs font-bold tracking-[0.2em] uppercase px-4 py-1.5 rounded-full border`}
              style={{ color: '#F9F8F6', borderColor: '#F9F8F6', backgroundColor: 'transparent' }}
            >
              Our Work
            </span>
            <h2
              className={`anim ${headerVisible ? 'fade-up delay-1' : ''} text-4xl md:text-5xl font-bold tracking-tight leading-tight max-w-xl`}
              style={{ color: '#F9F8F6' }}
            >
              Projects we're proud to have shipped.
            </h2>
          </div>
          <p
            className={`anim ${headerVisible ? 'fade-up delay-2' : ''} text-sm leading-relaxed max-w-sm md:text-right`}
            style={{ color: '#F9F8F6' }}
          >
            A selection of recent work across industries — each one built with care, precision, and purpose.
          </p>
        </div>

        {/* Project rows */}
        <div
          ref={rowsRef}
          className="flex flex-col"
          style={{ borderTop: '1px solid #F9F8F6' }}
        >
          {projects.map(({ title, category, description, tags, year }, i) => (
            <div
              key={title}
              className={`anim ${rowsVisible ? `fade-up delay-${i + 1}` : ''} group grid grid-cols-1 md:grid-cols-[3rem_1fr_auto_4rem] items-start md:items-center gap-4 md:gap-8 py-8 px-4 -mx-4 transition-colors duration-300`}
              style={{ borderBottom: '1px solid #F9F8F620' }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#F9F8F608'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {/* Index */}
              <span
                className="hidden md:block text-sm font-bold transition-colors duration-300 group-hover:text-[#F9F8F6]"
                style={{ color: '#F9F8F660' }}
              >
                {String(i + 1).padStart(2, '0')}
              </span>

              {/* Title + category + description */}
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="text-xl font-bold tracking-tight" style={{ color: '#F9F8F6' }}>
                    {title}
                  </h3>
                  <span
                    className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full border"
                    style={{ color: '#F9F8F6', borderColor: '#F9F8F640', backgroundColor: '#F9F8F610' }}
                  >
                    {category}
                  </span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#F9F8F6B0' }}>{description}</p>

                {/* Tags — mobile */}
                <div className="flex flex-wrap gap-2 mt-3 md:hidden">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full border"
                      style={{ borderColor: '#F9F8F640', color: '#F9F8F6' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tags — desktop */}
              <div className="hidden md:flex flex-wrap gap-2 justify-end shrink-0">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-full border group-hover:text-[#F9F8F6] transition-colors duration-300"
                    style={{ borderColor: '#F9F8F640', color: '#F9F8F6B0' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Year */}
              <span
                className="hidden md:block text-sm font-bold text-right transition-colors duration-300 group-hover:text-[#F9F8F6]"
                style={{ color: '#F9F8F660' }}
              >
                {year}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          ref={ctaRef}
          className={`anim ${ctaVisible ? 'fade-up delay-2' : ''} mt-16 text-center`}
        >
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="hover-scale inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase px-8 py-4 rounded-full transition-colors duration-300"
            style={{ backgroundColor: '#F9F8F6', color: '#0F0F0F', border: '2px solid #F9F8F6' }}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#F9F8F6'; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#F9F8F6'; e.currentTarget.style.color = '#0F0F0F'; }}
          >
            Start Your Project →
          </a>
        </div>

      </div>
    </section>
  );
};

export default Projects;
