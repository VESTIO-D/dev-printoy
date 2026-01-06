import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ButtonPrimary } from '../button/Button';

gsap.registerPlugin(ScrollTrigger);

interface LinkItem {
  label: string;
  href: string;
}

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  const sitemap: LinkItem[] = [
    {
      label: 'Home',
      href: '#home'
    },
    {
      label: 'About',
      href: '#about'
    },
    {
      label: 'Contact me',
      href: '#contact'
    }
  ];

  const socials: LinkItem[] = [
    {
      label: 'GitHub',
      href: 'https://github.com/VESTIO-D'
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/printoy/'
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/v_estio_d/'
    },
    {
      label: 'CodePen',
      href: 'https://codepen.io/V_ESTIO-_D'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate footer elements on scroll
      gsap.fromTo(
        '.footer-content > *',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Animate social links
      gsap.fromTo(
        '.social-link',
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.socials-container',
            start: 'top 90%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} id="footer" className="section">
      <div className="container">
        <div className="lg:grid lg:grid-cols-2 footer-content">
          <div className="mb-10">
            <h2 className="headline-1 mb-8 lg:max-w-[12ch]">
              Let&apos;s work together today!
            </h2>

            <ButtonPrimary
              href="mailto:printoysibi0@gmail.com"
              label="Start project"
              icon="chevron_right"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 lg:pl-20">
            <div>
              <p className="mb-2">Sitemap</p>

              <ul>
                {sitemap.map(({ label, href }, key) => (
                  <li key={key}>
                    <a
                      href={href}
                      className="block text-sm text-zinc-400 py-1 transition-colors hover:text-zinc-200"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="socials-container">
              <p className="mb-2">Socials</p>

              <ul>
                {socials.map(({ label, href }, key) => (
                  <li key={key} className="social-link">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-sm text-zinc-400 py-1 transition-colors hover:text-zinc-200"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-10 mb-8">
          <a href="/" className="">
            <img
              src="./images/logo.png"
              width={40}
              height={40}
              alt="logo"
              className="rounded-xl"
            />
          </a>

          <p className="text-zinc-500 text-sm">
            &copy; 2024 <span className="text-zinc-200">vestio</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;