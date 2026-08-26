import useInView from '../hooks/useInView';

const Footer = () => {
  
  const [copyRef,  copyVisible]  = useInView();

  return (
    <footer style={{ backgroundColor: '#0F0F0F', color: '#FFFFFF' }} className="font-sans">

     
      {/* Copyright bar */}
      <div
        ref={copyRef}
        className={`anim ${copyVisible ? 'fade-in' : ''} max-w-7xl mx-auto px-6 md:px-20 lg:px-40 py-6 flex flex-col sm:flex-row items-center justify-between gap-3`}
      >
        <p className="text-xs tracking-wide" style={{ color: '#ffffff' }}>
          © {new Date().getFullYear()} Alapa-Up. All rights reserved.
        </p>
        <p className="text-xs tracking-wide text-center sm:text-right" style={{ color: '#ffffff' }}>
          Built with care in the Philippines · Serving clients worldwide.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
