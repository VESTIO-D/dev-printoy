import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

interface ProjectCardProps {
  imgSrc: string;
  projectName: string;
  tags: string[];
  links?: string;
  classes?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  imgSrc,
  projectName,
  tags,
  links,
  classes = ''
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!cardRef.current || !iconRef.current || !followerRef.current) return;

    const card = cardRef.current;
    const icon = iconRef.current;
    const follower = followerRef.current;

    // Smooth follower
    const moveX = gsap.quickTo(follower, 'x', { duration: 0.4, ease: 'power3.out' });
    const moveY = gsap.quickTo(follower, 'y', { duration: 0.4, ease: 'power3.out' });

    // Magnetic icon
    const iconX = gsap.quickTo(icon, 'x', { duration: 0.4, ease: 'power3.out' });
    const iconY = gsap.quickTo(icon, 'y', { duration: 0.4, ease: 'power3.out' });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;

      const centerX = relX - rect.width / 2;
      const centerY = relY - rect.height / 2;

      // Spotlight
      moveX(centerX);
      moveY(centerY);

      // Magnetic pull
      iconX(centerX * 0.15);
      iconY(centerY * 0.15);

      // 3D tilt
      gsap.to(card, {
        rotateX: (-centerY / rect.height) * 8,
        rotateY: (centerX / rect.width) * 8,
        transformPerspective: 800,
        duration: 0.4,
        ease: 'power3.out'
      });
    };

    const handleMouseEnter = () => {
      gsap.to(card, {
        y: -10,
        duration: 0.3,
        ease: 'power2.out'
      });

      gsap.to(icon, {
        scale: 0.85,
        rotation: 45,
        duration: 0.3,
        ease: 'back.out(2)'
      });

      gsap.to(follower, {
        opacity: 1,
        scale: 1,
        duration: 0.3
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        y: 0,
        rotateX: 0,
        rotateY: 0,
        duration: 0.4,
        ease: 'power3.out'
      });

      gsap.to(icon, {
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        duration: 0.4,
        ease: 'power3.out'
      });

      gsap.to(follower, {
        opacity: 0,
        scale: 0.5,
        duration: 0.3
      });
    };

    card.addEventListener('mousemove', handleMouseMove);
    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mousemove', handleMouseMove);
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden p-4 rounded-2xl bg-zinc-800 hover:bg-zinc-700/5 active:bg-zinc-700/60 ring-inset ring-1 ring-zinc-50/5 transition-colors ${classes}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Cursor spotlight */}<div
  ref={followerRef}
  className="
    pointer-events-none
    absolute
    left-1/2
    top-1/2
    w-20
    h-20
    rounded-full
    -translate-x-1/2
    -translate-y-1/2

    bg-[linear-gradient(135deg,rgba(255,255,255,0.2)_0%,rgba(255,255,255,0.08)_50%,rgba(255,255,255,0.03)_100%)]

    backdrop-blur-xl
    border
    border-white/30
  "
/>



      <figure className="img-box aspect-auto rounded-lg mb-4 relative z-10">
        <img
          src={imgSrc}
          alt={projectName}
          loading="lazy"
          className="img-cover"
        />
      </figure>

      <div className="flex items-center justify-between gap-4 relative z-10">
        <div>
          <h3 className="title-1 mb-3">{projectName}</h3>

          <div className="flex flex-wrap items-center gap-2">
            {tags.map((label, key) => (
              <span
                key={key}
                className="h-8 text-zinc-400 bg-zinc-50/5 grid items-center px-3 rounded-lg"
              >
                {label}
              </span>
            ))}
          </div>
        </div>

        <div
          ref={iconRef}
          className="w-11 h-11 rounded-lg grid place-items-center bg-sky-400 text-zinc-950 shrink-0"
        >
          <span className="material-symbols-rounded" aria-hidden="true">
            arrow_outward
          </span>
        </div>
      </div>

      {links && (
        <a
          href={links}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 z-20"
        >
          <span className="sr-only">View {projectName}</span>
        </a>
      )}
    </div>
  );
};

export default ProjectCard;
