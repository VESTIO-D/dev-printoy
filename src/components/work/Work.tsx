import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProjectCard from '../project/Projectcard';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  imgSrc: string;
  projectName: string;
  tags: string[];
  links?: string;
}

const Work: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const projects: Project[] = [
    {
      imgSrc: './images/libraryproject.png',
      projectName: 'Library Project',
      tags: ['MVC', 'Development', 'Django'],
      links: 'https://github.com/VESTIO-D/LibraryProject'
    },
    {
      imgSrc: './images/e-commerce.png',
      projectName: 'E-Commerce',
      tags: ['MVC', 'Development', 'E-Commerce'],
      links: 'https://github.com/VESTIO-D/E-commerce.git'
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading
      gsap.fromTo(
        '.work-heading',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Animate project cards
      gsap.fromTo(
        '.project-card',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.project-grid',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section" id="work">
      <div className="container">
        <h2 className="headline-2 mb-8 work-heading">My project highlights</h2>

        <div className="project-grid grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
          {projects.map(({ imgSrc, projectName, tags, links }, key) => (
            <ProjectCard
              key={key}
              imgSrc={imgSrc}
              projectName={projectName}
              tags={tags}
              links={links}
              classes="project-card"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;