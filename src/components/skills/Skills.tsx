import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Skillcard from '../skillcard/Skillcard';

gsap.registerPlugin(ScrollTrigger);

interface SkillItem {
  imgSrc: string;
  label: string;
  desc: string;
}

const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const skillItem: SkillItem[] = [
    {
      imgSrc: './images/css3.svg',
      label: 'CSS',
      desc: 'User Interface'
    },
    {
      imgSrc: './images/django.svg',
      label: 'Django',
      desc: 'Python Framework'
    },
    {
      imgSrc: './images/javascript.svg',
      label: 'JavaScript',
      desc: 'Interaction'
    },
    {
      imgSrc: './images/react.svg',
      label: 'React',
      desc: 'Framework'
    },
    {
      imgSrc: './images/tailwindcss.svg',
      label: 'TailwindCSS',
      desc: 'User Interface'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading and description
      gsap.fromTo(
        '.reveal-up',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section">
      <div className="container">
        <h2 className="headline-2 reveal-up">Essential tools I use</h2>

        <p className="text-zinc-400 mt-3 mb-8 max-w-[50ch] reveal-up">
          Discover the powerful tools and technologies I use to create exceptional,
          high-performing websites & applications.
        </p>

        <div className="grid gap-3 grid-cols-[repeat(auto-fill,minmax(250px,1fr))]">
          {skillItem.map(({ imgSrc, label, desc }, key) => (
            <Skillcard
              key={key}
              imgSrc={imgSrc}
              label={label}
              desc={desc}
              classes="reveal-up"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;