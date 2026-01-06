import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Navbar from './Navbar';

const Header: React.FC = () => {
  const [navOpen, setNavOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const logoRef = useRef<HTMLImageElement | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const contactBtnRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    // Animate header on mount
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: -100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
        }
      );
    }

    // Animate logo
    if (logoRef.current) {
      gsap.fromTo(
        logoRef.current,
        { scale: 0, rotation: -180 },
        {
          scale: 1,
          rotation: 0,
          duration: 0.6,
          ease: 'back.out(1.7)',
          delay: 0.3,
        }
      );
    }

    // Animate contact button
    if (contactBtnRef.current) {
      gsap.fromTo(
        contactBtnRef.current,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          delay: 0.4,
        }
      );
    }
  }, []);

  // Animate menu button rotation
  useEffect(() => {
    if (menuBtnRef.current) {
      const icon = menuBtnRef.current.querySelector('.material-symbols-rounded');
      if (icon) {
        gsap.to(icon, {
          rotation: navOpen ? 180 : 0,
          duration: 0.3,
          ease: 'power2.inOut',
        });
      }
    }
  }, [navOpen]);

  const handleMenuClick = () => {
    setNavOpen((prev) => !prev);
    
    // Add a subtle scale animation to the button
    if (menuBtnRef.current) {
      gsap.fromTo(
        menuBtnRef.current,
        { scale: 0.9 },
        {
          scale: 1,
          duration: 0.2,
          ease: 'back.out(3)',
        }
      );
    }
  };

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full h-20 flex items-center z-40 bg-linear-to-b from-zinc-900 to-zinc-900/0"
    >
      <div className="max-w-7xl w-full mx-auto px-4 flex justify-between items-center md:px-6 md:grid md:grid-cols-[1fr_3fr_1fr]">
        <h1>
          <a href="/" className="logo">
            <img
              ref={logoRef}
              className="rounded-xl"
              src="./images/logo.png"
              width={40}
              height={40}
              alt="Printoy A S"
            />
          </a>
        </h1>

        <div className="relative md:justify-self-center">
          <button
            ref={menuBtnRef}
            className="menu-btn md:hidden"
            onClick={handleMenuClick}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-rounded">
              {navOpen ? 'close' : 'menu'}
            </span>
          </button>

          <Navbar navOpen={navOpen} />
        </div>

        <a
          ref={contactBtnRef}
          href="#contact"
          className="btn btn-secondary max-md:hidden md:justify-self-end"
        >
          Contact Me
        </a>
      </div>
    </header>
  );
};

export default Header;