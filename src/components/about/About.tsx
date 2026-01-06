import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AboutItem {
  label: string;
  number: number;
}

const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const numbersRef = useRef<HTMLSpanElement[]>([]);

  const aboutItems: AboutItem[] = [
    {
      label: 'Project done',
      number: 3
    },
    {
      label: 'Years of experience',
      number: 1
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the card on scroll
      gsap.fromTo(
        '.reveal-up',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Animate numbers counting up
      numbersRef.current.forEach((numElement, index) => {
        if (numElement) {
          const target = aboutItems[index].number;
          gsap.fromTo(
            numElement,
            { innerText: 0 },
            {
              innerText: target,
              duration: 2,
              ease: 'power2.out',
              snap: { innerText: 1 },
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 70%',
                toggleActions: 'play none none none'
              },
              onUpdate: function() {
                numElement.innerText = Math.ceil(this.targets()[0].innerText).toString();
              }
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section" id="about">
      <div className="container">
        <div className="bg-zinc-800/50 p-7 rounded-2xl md:p-12 reveal-up">
          <p className="text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[60ch]">
            Welcome! I'm Printoy A S, a professional Python Django React developer with a passion
            for building dynamic, user-friendly, and efficient web applications. Combining
            creativity and technical expertise, I bring ideas to life with seamless
            functionality and sleek design.
          </p>

          <div className="flex flex-wrap items-center gap-4 md:gap-7">
            {aboutItems.map(({ label, number }, key) => (
              <div key={key}>
                <div className="flex items-center md:mb-2">
                  <span
                    ref={(el) => {
                      if (el) numbersRef.current[key] = el;
                    }}
                    className="text-2xl font-semibold md:text-4xl"
                  >
                    {number}
                  </span>
                  <span className="text-sky-400 font-semibold md:text-3xl">+</span>
                </div>

                <p className="text-sm text-zinc-400">{label}</p>
              </div>
            ))}

            <img
              src="./images/logo.png"
              alt="Logo"
              className="rounded-xl ml-auto md:w-[40px] md:h-[40px]"
              width={30}
              height={30}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;