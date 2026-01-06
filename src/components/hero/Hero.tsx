import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ButtonOutline, ButtonPrimary } from '../button/Button';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate hero content
      gsap.fromTo(
        '.hero-content > *',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          delay: 0.3
        }
      );

      // Animate hero image
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 0.8, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: 'back.out(1.4)',
            delay: 0.5
          }
        );
      }

      // Pulse animation for status indicator
      if (statusRef.current) {
        gsap.to(statusRef.current.querySelector('.animate-ping'), {
          scale: 1.5,
          opacity: 0,
          duration: 1.5,
          repeat: -1,
          ease: 'power2.out'
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="pt-28 lg:pt-36"
    >
      <div className="container lg:grid lg:grid-cols-2 items-center lg:gap-10">
        <div className="hero-content">
          <div className="flex items-center gap-3">
            <figure className="img-box w-9 h-9 rounded-lg">
              <img
                src="./images/printoy.png"
                width={40}
                height={40}
                alt="Printoy A S"
                className="img-cover"
              />
            </figure>

            <div
              ref={statusRef}
              className="flex items-center gap-1.5 text-zinc-400 text-sm tracking-wide"
            >
              <span className="relative w-2 h-2 rounded-full bg-emerald-400">
                <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping"></span>
              </span>
              Available for work
            </div>
          </div>

          <h2 className="headline-1 max-w-[15ch] sm:max-w-[20ch] lg:max-w-[15ch] mt-5 mb-8 lg:mb-10">
            Building scalable websites for the future
          </h2>

          <div className="flex items-center gap-3">
            <ButtonPrimary label="Download CV" icon="download" />
            <ButtonOutline href="#about" label="Scroll down" icon="arrow_downward" />
          </div>
        </div>

        <div className="hidden lg:block">
          <figure className="w-full max-w-120 ml-auto bg-linear-to-t from-sky-400 via-25% via-sky-400/40 to-65% rounded-[60px] overflow-hidden">
            <img
              ref={imageRef}
              src="./images/ava.png"
              width={656}
              height={800}
              alt="Printoy A S"
              className="w-full mt-20"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;