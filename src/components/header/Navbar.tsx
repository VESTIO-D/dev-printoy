import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface NavItem {
  label: string;
  link: string;
  className: string;
}

interface NavbarProps {
  navOpen: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ navOpen }) => {
  const lastActiveLinkRef = useRef<HTMLAnchorElement | null>(null);
  const activeBoxRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const navLinksRef = useRef<HTMLAnchorElement[]>([]);

  const navItems: NavItem[] = [
    {
      label: 'Home',
      link: '#home',
      className: 'nav-link active',
    },
    {
      label: 'About',
      link: '#about',
      className: 'nav-link',
    },
    {
      label: 'Work',
      link: '#work',
      className: 'nav-link',
    },
    {
      label: 'Contact',
      link: '#contact',
      className: 'nav-link md:hidden',
    },
  ];

  const initActiveBox = () => {
    if (lastActiveLinkRef.current && activeBoxRef.current) {
      gsap.set(activeBoxRef.current, {
        top: lastActiveLinkRef.current.offsetTop,
        left: lastActiveLinkRef.current.offsetLeft,
        width: lastActiveLinkRef.current.offsetWidth,
        height: lastActiveLinkRef.current.offsetHeight,
      });
    }
  };

  useEffect(() => {
    // Set the first link as active by default
    if (navLinksRef.current[0]) {
      lastActiveLinkRef.current = navLinksRef.current[0];
    }
    
    initActiveBox();

    // Animate nav links on mount
    gsap.fromTo(
      navLinksRef.current,
      { opacity: 0, y: -10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        delay: 0.2,
      }
    );

    const handleResize = () => initActiveBox();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Animate navbar open/close on mobile
  useEffect(() => {
    if (navRef.current) {
      if (navOpen) {
        gsap.to(navRef.current, {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.3,
          ease: 'power2.out',
        });
      } else {
        // Only animate on mobile
        if (window.innerWidth < 768) {
          gsap.to(navRef.current, {
            opacity: 0,
            scale: 0.9,
            filter: 'blur(4px)',
            duration: 0.3,
            ease: 'power2.in',
          });
        }
      }
    }
  }, [navOpen]);

  const activeCurrentLink = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = event.currentTarget;

    if (lastActiveLinkRef.current) {
      lastActiveLinkRef.current.classList.remove('active');
    }

    target.classList.add('active');
    lastActiveLinkRef.current = target;

    if (activeBoxRef.current) {
      gsap.to(activeBoxRef.current, {
        top: target.offsetTop,
        left: target.offsetLeft,
        width: target.offsetWidth,
        height: target.offsetHeight,
        duration: 0.5,
        ease: 'power3.out',
      });
    }
  };

  return (
    <nav
      ref={navRef}
      className={`navbar ${navOpen ? 'active' : ''}`}
    >
      {navItems.map((item, index) => (
        <a
          href={item.link}
          key={index}
          className={item.className}
          ref={(el) => {
            if (el) navLinksRef.current[index] = el;
            if (index === 0 && el) lastActiveLinkRef.current = el;
          }}
          onClick={activeCurrentLink}
        >
          {item.label}
        </a>
      ))}
      <div className="active-box" ref={activeBoxRef}></div>
    </nav>
  );
};

export default Navbar;