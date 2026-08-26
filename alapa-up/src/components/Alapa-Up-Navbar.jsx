import { useState } from 'react';
import { FaHome } from 'react-icons/fa';
import { CgWebsite } from 'react-icons/cg';
import { GoProjectSymlink } from 'react-icons/go';
import { RiTeamLine } from 'react-icons/ri';
import { IoMdContact } from 'react-icons/io';
import { HiMenu, HiX } from 'react-icons/hi';
import AlapaUpLogo from '../assets/2.png';

const navLinks = [
  { label: 'Home',     href: '#home',     icon: <FaHome /> },
  { label: 'About Us', href: '#about',    icon: <CgWebsite /> },
  { label: 'Services', href: '#services', icon: <RiTeamLine /> },
  { label: 'Projects', href: '#projects', icon: <GoProjectSymlink /> },
  { label: 'Contact',  href: '#contact',  icon: <IoMdContact /> },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="flex flex-col items-center py-4 px-4 mt-5">
      <div className="flex w-[95%] max-w-6xl items-center justify-between bg-white rounded-full px-6 md:px-8 py-3 shadow-md border border-gray-200">

        {/* Logo */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="group transition-transform duration-300 hover:scale-105"
        >
          <img
            src={AlapaUpLogo}
            alt="Alapa-Up Logo"
            className="h-8 md:h-10 w-auto cursor-pointer transition-all duration-300 group-hover:brightness-125"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map(({ label, href, icon }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
              className="flex items-center space-x-2 text-[#08082A] hover:text-black font-medium transition-all"
            >
              {icon} <span>{label}</span>
            </a>
          ))}
        </nav>

        {/* Mobile toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-black text-3xl focus:outline-none transition-transform active:scale-90"
          >
            {isOpen ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="w-[95%] max-w-6xl md:hidden flex flex-col space-y-4 mt-3 bg-white border border-gray-200 rounded-2xl shadow-lg px-6 py-6">
          {navLinks.map(({ label, href, icon }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => { e.preventDefault(); handleNavClick(href); }}
              className="flex items-center space-x-4 text-[#08082A] text-lg hover:text-black border-b border-gray-100 pb-4 last:border-0 last:pb-0"
            >
              {icon} <span>{label}</span>
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
