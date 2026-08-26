import useInView from '../hooks/useInView';

const services = [
  {
    number: '01',
    title: 'Web Design',
    body: 'Pixel-perfect, responsive interfaces crafted with your brand and your users in mind. We design for clarity, not clutter.',
    tags: ['UI/UX', 'Figma', 'Responsive'],
  },
  {
    number: '02',
    title: 'Web Development',
    body: 'Modern, performant web applications built with current best-practice stacks. Fast loading. Clean code. Built to scale.',
    tags: ['React', 'Next.js', 'Node.js'],
  },
  {
    number: '03',
    title: 'E-Commerce Solutions',
    body: 'End-to-end online stores with smooth checkout experiences, inventory management, and conversion-first design.',
    tags: ['Shopify', 'WooCommerce', 'Custom'],
  },
  {
    number: '04',
    title: 'SEO & Performance',
    body: 'We make sure your site gets found and loads fast. Technical SEO, Core Web Vitals, and ongoing optimisation.',
    tags: ['SEO', 'Core Web Vitals', 'Analytics'],
  },
  {
    number: '05',
    title: 'Brand Identity',
    body: 'Logo, typography, and color systems that give your business a distinctive and consistent voice across every touchpoint.',
    tags: ['Branding', 'Logo Design', 'Style Guide'],
  },
  {
    number: '06',
    title: 'Maintenance & Support',
    body: 'We stay with you after launch. Regular updates, performance monitoring, and quick turnaround on changes.',
    tags: ['Support', 'Hosting', 'Updates'],
  },
];

const Services = () => {
  const [headerRef, headerVisible] = useInView();
  const [cardsRef,  cardsVisible]  = useInView();

  return (
    <section
      id="services"
      className="font-sans px-6 md:px-20 lg:px-40 py-24 md:py-32"
      style={{ backgroundColor: '#F9F8F6' }}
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
              style={{ color: '#0f0f0f', borderColor: '#0f0f0f', backgroundColor: '#F9F8F6' }}
            >
              What We Do
            </span>
            <h2
              className={`anim ${headerVisible ? 'fade-up delay-1' : ''} text-4xl md:text-5xl font-bold tracking-tight leading-tight max-w-xl`}
              style={{ color: '#0F0F0F' }}
            >
              Services built for businesses that mean business.
            </h2>
          </div>
          <p
            className={`anim ${headerVisible ? 'fade-up delay-2' : ''} text-sm leading-relaxed max-w-sm md:text-right font-semibold`}
            style={{ color: '#0f0f0f' }}
          >
            Everything you need to launch, grow, and maintain a powerful online presence — all under one roof.
          </p>
        </div>

{/* Cards */}
<div
  ref={cardsRef}
  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
>
  {services.map(({ number, title, body, tags }, i) => (
    <div
      key={number}
      className={`anim ${
        cardsVisible ? `fade-up delay-${i + 1}` : ""
      } hover-lift group rounded-2xl p-8 flex flex-col gap-4 cursor-default bg-white shadow-[0_0_20px_rgba(0,0,0,0.10)]  hover:scale-105 hover:shadow-xl hover:bg-[#080808] hover:border-[#F9F8F6] transition-all duration-300`}
    >
      <span className="text-2xl font-bold text-[#0F0F0F]  group-hover:text-[#F9F8F6] transition-colors duration-300">
        {number}
      </span>

      <h3 className="text-xl font-bold tracking-tight text-[#0F0F0F] group-hover:text-[#F9F8F6] transition-colors duration-300">
        {title}
      </h3>

      <p className="text-sm leading-relaxed flex-1  text-[#0F0F0F] group-hover:text-[#F9F8F6] transition-colors duration-300">
        {body}
      </p>

      <div className="flex flex-wrap gap-2 mt-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-[11px] font-semibold border border-[#0F0F0F] text-[#0F0F0F] px-3 py-1 rounded-full group-hover:text-[#F9F8F6] group-hover:border-[#F9F8F6] transition-colors duration-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  ))}
</div>

      </div>
    </section>
  );
};

export default Services;
