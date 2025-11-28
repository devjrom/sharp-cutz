import { Link, NavLink } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Button from "./ui/Button";
import { useState } from "react";

const navLinks = [
  { text: 'HOME', path: '/' },
  { text: 'ABOUT', path: '/about' },
  { text: 'SERVICES', path: '/services' },
  { text: 'GALLERY', path: '/gallery' },
];

// Dropdown Navlinks array with icons for mobile view
const mobileNavLinks = [
  { text: 'HOME', path: '/', iconName: 'home' },
  { text: 'ABOUT', path: '/about', iconName: 'information-circle' },
  { text: 'SERVICES', path: '/services', iconName: 'server' },
  { text: 'GALLERY', path: '/gallery', iconName: 'images' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  {/* Toggle Hamburger Menu */}
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="py-3 text-sm sticky top-0 shadow-2xs bg-gray-900 z-50">
      <MainLayout>
        <div className="flex justify-between items-center">
          <Link to="/" className="font-bold text-xl text-background">
            SHARP<span className="text-accent">CUTZ</span>
          </Link>

          {/* Mobile Menu Icon */}
          <div className="flex md:hidden text-white text-2xl items-center cursor-pointer"
            onClick={toggleMenu}
          >
            {isOpen ? <ion-icon name="close"></ion-icon> : <ion-icon name="menu"></ion-icon>}
          </div>

          <div className="hidden md:flex gap-22">
            <nav className="flex gap-6 items-center">
              {navLinks.map((link, index) => (
                <p key={index} className="text-text-muted hover:text-accent">
                  <NavLink
                    to={link.path}
                    className={({isActive}) => 
                      isActive
                        ? 'text-accent'
                        : ''
                    }
                  >
                    {link.text}
                  </NavLink>
                </p>
              ))}
            </nav>
            
            <Link to="/book">
              <Button>BOOK APPOINTMENT</Button>
            </Link>
          </div>

          {/* Mobile Menu Dropdown */}
          {isOpen && (
            <div className="absolute flex flex-col top-13 right-0 bg-background py-15 shadow-lg md:hidden gap-6 w-3/4 rounded-bl-lg z-50">
              {mobileNavLinks.map((link, index) => (
                <NavLink
                  key={index}
                  to={link.path}
                  className="px-10 py-2 hover:bg-white hover:text-primary-700 flex items-center gap-2"
                  onClick={toggleMenu}
                >
                  <ion-icon name={link.iconName}></ion-icon>&nbsp;
                  {link.text}
                </NavLink>
              ))}
              <Link to="/book" onClick={toggleMenu} className="text-center mt-4">
                <Button>BOOK APPOINTMENT</Button>
              </Link>
            </div>
          )}
        </div>
      </MainLayout>
    </header>
  );
}
