import { useState } from 'react';
import { FaHome } from 'react-icons/fa';
import { CgWebsite } from 'react-icons/cg';
import { GoProjectSymlink } from 'react-icons/go';
import { RiTeamLine } from 'react-icons/ri';
import { IoMdContact } from 'react-icons/io';
import { HiMenu, HiX } from 'react-icons/hi'; 
import AlapaUpLogo from '../assets/2.png';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="flex flex-col items-center py-4 px-4 mt-5"> 
            
            <div className="flex w-[95%] max-w-6xl items-center justify-between bg-white rounded-full px-6 md:px-8 py-3 shadow-md border border-gray-200">
                <div className="flex items-center">
                    <a href="/" className="group transition-transform duration-300 hover:scale-105">
                        <img 
                            src={AlapaUpLogo} 
                            alt="Alapa-Up Logo" 
                            className="h-8 md:h-10 w-auto cursor-pointer transition-all duration-300 group-hover:brightness-125" 
                        />
                    </a>
                </div>

                <nav className="hidden md:flex items-center space-x-8">
                    <a href="#" className="flex items-center space-x-2 text-[#08082A] hover:text-blue-500 font-medium transition-all">
                        <FaHome /> <span>Home</span>
                    </a>
                    <a href="#" className="flex items-center space-x-2 text-[#08082A] hover:text-blue-500 font-medium transition-all">
                        <CgWebsite /> <span>About Us</span>
                    </a>
                    <a href="#" className="flex items-center space-x-2 text-[#08082A] hover:text-blue-500 font-medium transition-all">
                        <GoProjectSymlink /> <span>Projects</span>
                    </a>
                    <a href="#" className="flex items-center space-x-2 text-[#08082A] hover:text-blue-500 font-medium transition-all">
                        <RiTeamLine /> <span>Services</span>
                    </a>
                    <a href="#" className="flex items-center space-x-2 text-[#08082A] hover:text-blue-500 font-medium transition-all">
                        <IoMdContact /> <span>Contact</span>
                    </a>
                </nav>

            
                <div className="md:hidden flex items-center">
                    <button 
                        onClick={() => setIsOpen(!isOpen)} 
                        className="text-black text-3xl focus:outline-none transition-transform active:scale-90"
                    >
                        {isOpen ? <HiX /> : <HiMenu />}
                        
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="w-full md:hidden flex flex-col space-y-4 mt-6 pt-6 border-t border-white/10 animate-fade-in">
                    <a href="#" className="flex items-center space-x-4 text-[#08082A] text-lg hover:text-blue-500" onClick={() => setIsOpen(false)}>
                        <FaHome /> <span>Home</span>
                    </a>
                    <a href="#" className="flex items-center space-x-4 text-[#08082A] text-lg hover:text-blue-500" onClick={() => setIsOpen(false)}>
                        <CgWebsite /> <span>About Us</span>
                    </a>
                    <a href="#" className="flex items-center space-x-4 text-[#08082A] text-lg hover:text-blue-500" onClick={() => setIsOpen(false)}>
                        <GoProjectSymlink /> <span>Projects</span>
                    </a>
                    <a href="#" className="flex items-center space-x-4 text-[#08082A] text-lg hover:text-blue-500" onClick={() => setIsOpen(false)}>
                        <RiTeamLine /> <span>Services</span>
                    </a>
                    <a href="#" className="flex items-center space-x-4 text-[#08082A] text-lg hover:text-blue-500" onClick={() => setIsOpen(false)}>
                        <IoMdContact /> <span>Contact</span>
                    </a>
                </div>
            )}
        </header>
    );
};

export default Header;