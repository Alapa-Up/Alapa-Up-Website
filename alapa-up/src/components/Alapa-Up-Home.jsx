import useInView from '../hooks/useInView';
import homelogo from '../assets/gumana.png';

const stats = [
  { value: '50+',  label: 'Projects Delivered' },
  { value: '30+',  label: 'Happy Clients' },
  { value: '3+',   label: 'Years of Experience' },
  { value: '100%', label: 'Client Satisfaction' },
];

const Home = () => {
  const [h1Ref,     h1Visible]     = useInView();
  const [paraRef,   paraVisible]   = useInView();
  const [btnsRef,   btnsVisible]   = useInView();
  const [statsRef,  statsVisible]  = useInView();

  return (
    <section
      id="home"
      className="font-sans flex flex-col justify-center items-center px-6 md:px-16 lg:px-24 pt-8 pb-20"
      style={{ backgroundColor: '#F9F8F6' }}
    >
      <div className="flex flex-col md:flex-row items-center justify-center w-full max-w-7xl gap-8 md:gap-16 min-h-[calc(100vh-180px)]">

        {/* floating */}
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <img
            src={homelogo}
            alt="Alapa-Up Hero"
            className="w-56 sm:w-64 md:w-80 lg:w-[500px] h-auto object-contain float"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          <div className="max-w-lg flex flex-col gap-0">

            {/* Heading */}
            <h1
              ref={h1Ref}
              className={`anim ${h1Visible ? 'fade-up delay-1' : ''} text-3xl sm:text-4xl md:text-5xl font-bold mb-5 tracking-tight leading-tight`}
              style={{ color: '#0F0F0F' }}
            >
              We Build Digital Experiences That{' '}
              <span className="relative inline-block">
                Move Businesses Forward
               
              </span>
              
            </h1>

            {/* Subtext */}
            <p
              ref={paraRef}
              className={`anim ${paraVisible ? 'fade-up delay-2' : ''} text-base sm:text-lg mb-8 leading-relaxed`}
              style={{ color: '#4A4A4A' }}
            >
              From thoughtful design to seamless development, we craft websites
              that look great, perform smoothly, and are built around your goals.
            </p>

            {/* Buttons */}
            <div
              ref={btnsRef}
              className={`anim ${btnsVisible ? 'fade-up delay-3' : ''} flex flex-wrap justify-center md:justify-start gap-4`}
            >
              <a
                href="#contact"
                onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="hover-scale font-bold py-3 px-8 rounded-full uppercase text-xs tracking-wider border transition-colors duration-300"
                style={{ backgroundColor: '#0F0F0F', borderColor: '#0F0F0F', color: '#fff' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#F9F8F6'; e.currentTarget.style.borderColor = '#0f0f0f'; e.currentTarget.style.color = '#0F0F0F'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#0F0F0F'; e.currentTarget.style.borderColor = '#0F0F0F'; e.currentTarget.style.color = '#F9F8F6'; }}
              >
                Get a Quote
              </a>
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                className="hover-scale font-bold py-3 px-8 rounded-full uppercase text-xs tracking-wider border-2 transition-colors duration-300"
                style={{ backgroundColor: 'transparent', borderColor: '#0F0F0F', color: '#0F0F0F' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0F0F0F'; e.currentTarget.style.color = '#F9F8F6'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#0F0F0F'; }}
              >
                Our Projects
              </a>
            </div>

          </div>
        </div>
      </div>
    <div
    ref={statsRef}
    className={`anim ${ statsVisible ? "fade-up delay-2" : "" } w-full max-w-7xl mt-10`}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map(({ value, label }, i) => (
      <div
        key={label}
        className={`anim ${ statsVisible ? `fade-up delay-${i + 1}` : ""} bg-white rounded-2xl px-6 py-8 text-center shadow-lg hover:shadow-2xl hover:scale-105  transition-all duration-300 ease-out border-2 border-transparent hover:border-black`}
      >
        <h3 className="text-3xl md:text-4xl font-bold text-black">
          {value}
        </h3>
        <p className="mt-2 text-xs font-semibold tracking-widest uppercase text-black">
          {label}
        </p>
      </div>
         ))}
     </div>
   </div>
</section>
  );
};
  
export default Home;
