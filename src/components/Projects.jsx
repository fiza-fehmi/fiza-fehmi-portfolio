import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { GitHubIcon } from './SocialIcons';

const PROJECTS = [
  {
    title: 'Vespera Enterprise',
    category: 'Full-Stack',
    description:
      'A modern full-stack e-commerce and B2B portal featuring advanced product filtering, slide-over cart, 4-step Stripe checkout, and instant PDF invoice downloads.',
    image: '/projects/vespera-enterprise.png',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe', 'PostgreSQL'],
    liveLink: 'https://vespera-liart.vercel.app',
    githubLink: 'https://github.com/fiza-fehmi/vespera.git',
    githubLabel: 'Backend Repo',
    gradient: 'from-amber-500 to-yellow-500',
  },
  {
    title: 'BROS GROUP LLC-official portal',
    category: 'Full-Stack',
    description:
      'A modern corporate portal for Bros Group LLC featuring consultation booking, startup pitch submissions, and a careers portal built with Next.js and TypeScript.',
    image: '/projects/bros-group-llc.png',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React'],
    liveLink: 'https://bros-group-llc-8l4u-alpha.vercel.app/',
    githubLink: 'https://github.com/fiza-fehmi/Bros-group-LLC.git',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    title: 'SitePilot.AI – AI-Powered Website Auditing & API Testing Platform',
    category: 'Full-Stack',
    description:
      'Developed a full-stack SaaS platform that automates website audits, accessibility checks, performance analysis, and API testing. Integrates Google Gemini AI for intelligent insights, supports Postman/OpenAPI imports, and generates downloadable PDF reports.',
    image: '/projects/sitepilot-ai.jpg',
    tags: [
      'React.js',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Gemini AI',
      'Playwright',
      'Framer Motion',
      'Recharts',
    ],
    liveLink: null,
    githubLink: null,
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Postage',
    category: 'Full-Stack',
    description:
      'A full-stack social media platform inspired by Instagram. Features include user authentication, create and share posts, image uploads with ImageKit CDN, follow/unfollow users, like and comment on posts, personalized feed, user profiles, and real-time updates. Built with MERN stack.',
    image: '/projects/postage.png',
    tags: ['React', 'MongoDB', 'Node.js', 'Express', 'ImageKit'],
    liveLink: null,
    githubLink: null,
    githubLinks: {
      frontend: 'https://github.com/fiza-fehmi/frontend',
      backend: 'https://github.com/fiza-fehmi/backend',
    },
    gradient: 'from-purple-500 to-violet-600',
  },
  {
    title: 'Spotify Clone',
    category: 'Full-Stack',
    description:
      'A full-featured music streaming platform with comprehensive API integration. Features include album management, playlist creation, music streaming, user authentication with login/register, artist and user role management, and complete CRUD operations for music library management.',
    image: '/projects/spotify-clone.png',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'REST API'],
    liveLink: null,
    githubLink: 'https://github.com/fiza-fehmi/spotify-clone',
    gradient: 'from-green-500 to-emerald-600',
  },
  {
    title: 'ShopSphere',
    category: 'Frontend & UI',
    description:
      'A modern e-commerce platform featuring product catalog, advanced filtering by category, price, size and color, shopping cart functionality, user authentication, and responsive design. Built with React, HTML5, and Tailwind CSS for a seamless shopping experience.',
    image: '/projects/shopsphere.png',
    tags: ['React', 'HTML', 'Tailwind CSS', 'JavaScript'],
    liveLink: 'https://ecommerce-store-1hqv.vercel.app',
    githubLink: 'https://github.com/Fiza-Fehmi/Ecommerce-Store',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    title: 'To-Do List',
    category: 'Frontend & UI',
    description:
      'An elegant task management application with intuitive interface. Features include add, edit, and delete tasks, filter by status (all, pending, completed), task counters, and beautiful purple gradient design with dark theme.',
    image: '/projects/todo-list.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveLink: 'https://to-do-list-seven-nu-51.vercel.app',
    githubLink: 'https://github.com/fiza-fehmi/to-do-list',
    gradient: 'from-purple-600 to-violet-600',
  },
  {
    title: 'Portfolio Website',
    category: 'Frontend & UI',
    description:
      'A premium, fully responsive personal portfolio showcasing projects and skills with smooth animations, custom cursor, glassmorphism effects, and modern design aesthetics. Built with React, Vite, Tailwind CSS v4, and Framer Motion.',
    image: '/projects/portfolio.png',
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    liveLink: 'https://portfolio-website-ochre-omega-73.vercel.app',
    githubLink: 'https://github.com/fiza-fehmi/portfolio_website',
    gradient: 'from-violet-600 to-purple-600',
  },
  {
    title: 'Property Hub',
    category: 'Frontend & UI',
    description:
      'A modern real estate platform for property listings and search. Features a clean interface with property search functionality, responsive design, and user-friendly navigation built with HTML5 and Tailwind CSS.',
    image: '/projects/property-hub.png',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript'],
    liveLink: 'https://property-hub-brown-xi.vercel.app',
    githubLink: 'https://github.com/fiza-fehmi/Property_Hub',
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    title: 'Temperature Converter',
    category: 'Frontend & UI',
    description:
      'An elegant temperature conversion tool that converts between Celsius, Fahrenheit, and Kelvin. Features real-time conversion, clean UI design, and responsive layout for seamless temperature calculations.',
    image: '/projects/temperature-converter.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveLink: 'https://temprature-converter-orcin.vercel.app',
    githubLink: 'https://github.com/fiza-fehmi/Temprature-Converter',
    gradient: 'from-red-500 to-orange-500',
  },
  {
    title: 'Stack Calculator',
    category: 'Frontend & UI',
    description:
      'A functional calculator application with a clean, modern interface. Built using stack-based operations for arithmetic calculations including addition, subtraction, multiplication, and division.',
    image: '/projects/stack-calculator.png',
    tags: ['HTML', 'CSS', 'JavaScript'],
    liveLink: 'https://stack-calculator-three.vercel.app',
    githubLink: 'https://github.com/fiza-fehmi/stack-calculator',
    gradient: 'from-green-500 to-emerald-600',
  },
];

/**
 * Shortest circular offset from activeIndex for seamless infinite looping.
 */
const getCircularOffset = (index, activeIndex, total) => {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
};

/**
 * Wide horizontal carousel positioning: active center card at 100%, side previews subtle at 12%.
 */
const getCarouselTransform = (offset, isCompact) => {
  if (offset === 0) {
    return {
      x: '0%',
      scale: 1,
      rotateY: 0,
      opacity: 1,
      zIndex: 30,
    };
  }

  const sign = offset > 0 ? 1 : -1;
  const abs = Math.abs(offset);

  if (abs === 1) {
    return {
      x: `${sign * (isCompact ? 106 : 96)}%`,
      scale: isCompact ? 0.94 : 0.88,
      rotateY: sign * (isCompact ? 0 : -4),
      opacity: isCompact ? 0 : 0.12,
      zIndex: 20,
    };
  }

  return {
    x: `${sign * (isCompact ? 145 : 152)}%`,
    scale: 0.82,
    rotateY: sign * -6,
    opacity: 0,
    zIndex: 10,
  };
};

const ProjectActions = ({ project, onInspect, inModal = false }) => {
  if (project.liveLink && project.githubLink) {
    return (
      <div className="grid grid-cols-2 gap-2.5 w-full">
        <a
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group/btn h-9 px-3 sm:px-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 shadow-md shadow-purple-950/40 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 truncate"
        >
          <ExternalLink
            size={14}
            className="shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          />
          <span className="truncate">Live Demo</span>
        </a>
        <a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="h-9 px-3 sm:px-4 bg-white/[0.05] border border-white/15 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 hover:border-primary/50 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200 truncate"
        >
          <GitHubIcon className="w-4 h-4 shrink-0" />
          <span className="truncate">{project.githubLabel || 'GitHub'}</span>
        </a>
      </div>
    );
  }

  if (project.liveLink) {
    return (
      <a
        href={project.liveLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group/btn w-full h-9 px-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 shadow-md shadow-purple-950/40 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200"
      >
        <ExternalLink
          size={14}
          className="shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
        <span>Live Demo</span>
      </a>
    );
  }

  if (project.githubLinks) {
    return (
      <div className="grid grid-cols-2 gap-2.5 w-full">
        <a
          href={project.githubLinks.frontend}
          target="_blank"
          rel="noopener noreferrer"
          className="h-9 px-3 sm:px-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 shadow-md shadow-purple-950/40 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200 truncate"
        >
          <GitHubIcon className="w-4 h-4 shrink-0" />
          <span className="truncate">Frontend Repo</span>
        </a>
        <a
          href={project.githubLinks.backend}
          target="_blank"
          rel="noopener noreferrer"
          className="h-9 px-3 sm:px-4 bg-white/[0.05] border border-white/15 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 hover:border-primary/50 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200 truncate"
        >
          <GitHubIcon className="w-4 h-4 shrink-0" />
          <span className="truncate">Backend Repo</span>
        </a>
      </div>
    );
  }

  if (project.githubLink) {
    return (
      <a
        href={project.githubLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-9 px-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 shadow-md shadow-purple-950/40 hover:brightness-110 hover:-translate-y-0.5 transition-all duration-200"
      >
        <GitHubIcon className="w-4 h-4 shrink-0" />
        <span>View Repository</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onInspect}
      className="w-full h-9 px-4 bg-white/[0.05] border border-white/15 rounded-lg text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 text-gray-200 hover:border-primary/50 hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
    >
      {inModal ? (
        <>
          <X size={14} className="text-primary shrink-0" />
          <span>Close Preview</span>
        </>
      ) : (
        <>
          <Maximize2 size={14} className="text-primary shrink-0" />
          <span>Inspect Full Preview</span>
        </>
      )}
    </button>
  );
};

const HorizontalProjectCard = ({
  project,
  offset,
  isCompact,
  prefersReducedMotion,
  onSelectSide,
  onInspect,
}) => {
  const isActive = offset === 0;
  const isAdjacent = Math.abs(offset) === 1;
  const transform = getCarouselTransform(offset, isCompact);

  return (
    <motion.article
      initial={{
        x: transform.x,
        scale: transform.scale,
        rotateY: prefersReducedMotion ? 0 : transform.rotateY,
        opacity: 0,
      }}
      animate={{
        x: transform.x,
        scale: transform.scale,
        rotateY: prefersReducedMotion ? 0 : transform.rotateY,
        opacity: transform.opacity,
      }}
      exit={{ opacity: 0, scale: 0.84 }}
      transition={
        prefersReducedMotion
          ? { duration: 0.25 }
          : { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
      }
      style={{
        zIndex: transform.zIndex,
        transformStyle: 'preserve-3d',
        pointerEvents: isActive || (isAdjacent && !isCompact) ? 'auto' : 'none',
      }}
      onClick={() => {
        if (isAdjacent && !isCompact) onSelectSide();
      }}
      aria-hidden={!isActive && (!isAdjacent || isCompact)}
      className={`group absolute w-[calc(100%-0.5rem)] max-w-[390px] sm:max-w-[460px] md:w-[620px] md:max-w-[620px] lg:w-[740px] lg:max-w-[740px] ${
        isAdjacent && !isCompact ? 'cursor-pointer' : ''
      }`}
    >
      {/* Wide Horizontal Split Card — Wider Than Tall on Desktop, Clean Vertical on Mobile */}
      <div
        className={`relative w-full h-[430px] sm:h-[445px] md:h-[320px] lg:h-[340px] rounded-2xl sm:rounded-3xl overflow-hidden border transition-colors duration-500 bg-[#0b0914] grid grid-rows-[175px_1fr] sm:grid-rows-[190px_1fr] md:grid-rows-1 md:grid-cols-12 ${
          isActive
            ? 'border-primary/45 shadow-[0_18px_50px_rgba(0,0,0,0.85),0_0_28px_rgba(139,92,246,0.18)]'
            : 'border-white/10 shadow-none'
        }`}
      >
        {/* LEFT / TOP: Preview Container */}
        <div
          onClick={(e) => {
            if (!isActive) return;
            e.stopPropagation();
            onInspect(project);
          }}
          role={isActive ? 'button' : undefined}
          tabIndex={isActive ? 0 : -1}
          onKeyDown={(e) => {
            if (isActive && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              onInspect(project);
            }
          }}
          aria-label={isActive ? `Open full preview of ${project.title}` : undefined}
          className={`md:col-span-6 h-full min-h-0 relative flex flex-col bg-[#08070d] border-b md:border-b-0 md:border-r border-white/10 overflow-hidden ${
            isActive ? 'cursor-pointer' : ''
          }`}
        >
          {/* Mini Browser Header */}
          <div className="shrink-0 h-7 flex items-center justify-between px-3.5 border-b border-white/5 bg-black/50">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400/75" />
              <span className="w-2 h-2 rounded-full bg-amber-400/75" />
              <span className="w-2 h-2 rounded-full bg-emerald-400/75" />
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
              {project.category}
            </span>
          </div>

          {/* Sharp Image Preview */}
          <div className="relative flex-1 min-h-0 p-2.5 sm:p-3 lg:p-4 flex items-center justify-center overflow-hidden">
            <img
              src={project.image}
              alt={project.title}
              draggable={false}
              className={`w-full h-full object-contain rounded-lg transition-transform duration-500 ${
                isActive ? 'group-hover:scale-[1.03]' : ''
              }`}
            />

            {isActive && (
              <div className="hidden sm:block absolute bottom-2.5 right-2.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/85 border border-white/15 text-[11px] font-medium text-white shadow-md">
                  <Maximize2 size={11} className="text-primary" />
                  Enlarge
                </span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT / BOTTOM: Project Details (Kept in Same Position Across All Cards) */}
        <div
          className={`md:col-span-6 h-full min-h-0 p-3.5 sm:p-4 lg:p-5 flex flex-col justify-between overflow-hidden ${
            !isActive ? 'pointer-events-none select-none' : ''
          }`}
        >
          <div className="min-h-0 flex flex-col">
            {/* Accent Row */}
            <div className="h-4 flex items-center justify-between gap-2 mb-1.5 shrink-0">
              <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-primary">
                {project.category}
              </span>
              <span
                className={`h-1 w-12 rounded-full bg-gradient-to-r ${project.gradient} opacity-85`}
              />
            </div>

            {/* Fixed 2-Line Title */}
            <h3
              title={project.title}
              className="h-[2.45rem] md:h-[2.6rem] lg:h-[2.85rem] text-sm sm:text-base lg:text-lg font-bold mb-1.5 text-gradient leading-[1.25] line-clamp-2 overflow-hidden shrink-0"
            >
              {project.title}
            </h3>

            {/* Fixed 3-Line Description */}
            <p className="h-[3.1rem] md:h-[3.3rem] lg:h-[3.55rem] text-gray-300/90 text-[11.5px] lg:text-xs leading-[1.45] mb-2 line-clamp-3 overflow-hidden shrink-0">
              {project.description}
            </p>

            {/* Fixed-Height Tech Badges */}
            <div className="h-[3.15rem] md:h-[3.4rem] lg:h-[3.75rem] overflow-hidden shrink-0">
              <div className="flex flex-wrap content-start gap-1.5">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 text-[10px] lg:text-[11px] rounded-full bg-white/[0.06] border border-white/10 text-gray-200 font-medium whitespace-nowrap"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="shrink-0 pt-2.5 border-t border-white/10 flex items-center">
            <ProjectActions project={project} onInspect={() => onInspect(project)} />
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const ProjectPreviewModal = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 12 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full rounded-3xl overflow-hidden border border-white/15 bg-zinc-950 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/80 border border-white/15 flex items-center justify-center text-gray-300 hover:text-white hover:border-primary/50 transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <div className="bg-black/60 p-4 sm:p-6 border-b border-white/10 max-h-[55vh] flex items-center justify-center overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="max-h-[48vh] w-auto object-contain rounded-xl"
          />
        </div>

        <div className="p-6 sm:p-8">
          <span
            className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${project.gradient} text-white mb-3`}
          >
            {project.category}
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-gradient mb-3">{project.title}</h3>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-5">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10 text-gray-200 font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
          <ProjectActions project={project} onInspect={onClose} inModal />
        </div>
      </motion.div>
    </motion.div>
  );
};

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCompact, setIsCompact] = useState(false);
  const [modalProject, setModalProject] = useState(null);
  const touchStartXRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const total = PROJECTS.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    const checkViewport = () => setIsCompact(window.innerWidth < 768);
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (modalProject) return;
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goPrev, goNext, modalProject]);

  const handleTouchStart = (e) => {
    if (e.touches.length === 1) {
      touchStartXRef.current = e.touches[0].clientX;
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null || e.changedTouches.length === 0) return;
    const deltaX = touchStartXRef.current - e.changedTouches[0].clientX;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) >= 45) {
      if (deltaX > 0) goNext();
      else goPrev();
    }
  };

  return (
    <section id="projects" className="py-12 lg:py-16 relative overflow-hidden">
      {/* Subtle Ambient Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-2 sm:px-4 lg:px-8 relative z-10 max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8 lg:mb-10"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-3">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-violet-600 to-purple-600 mx-auto mb-4 rounded-full" />
          <p className="text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
            A collection of projects showcasing my expertise in full-stack development and modern
            web technologies
          </p>
        </motion.div>

        {/* Horizontal Carousel Wrapper — Arrows Outside Cropped Viewport */}
        <div className="relative max-w-[1140px] mx-auto md:px-14">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full max-w-[420px] sm:max-w-[480px] md:max-w-[780px] lg:max-w-[1000px] mx-auto h-[450px] sm:h-[465px] md:h-[350px] lg:h-[370px] flex items-center justify-center select-none overflow-hidden"
            style={{ perspective: '1400px' }}
          >
            <AnimatePresence initial={false}>
              {PROJECTS.map((project, index) => {
                const offset = getCircularOffset(index, activeIndex, total);
                if (Math.abs(offset) > 2) return null;

                return (
                  <HorizontalProjectCard
                    key={project.title}
                    project={project}
                    offset={offset}
                    isCompact={isCompact}
                    prefersReducedMotion={prefersReducedMotion}
                    onSelectSide={() => setActiveIndex(index)}
                    onInspect={setModalProject}
                  />
                );
              })}
            </AnimatePresence>
          </div>

          {/* Circular Previous / Next Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-zinc-900/95 border border-white/20 items-center justify-center text-gray-200 hover:border-primary/70 hover:text-white hover:bg-zinc-800 hover:scale-105 active:scale-95 transition-all cursor-pointer z-50 shadow-xl"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-zinc-900/95 border border-white/20 items-center justify-center text-gray-200 hover:border-primary/70 hover:text-white hover:bg-zinc-800 hover:scale-105 active:scale-95 transition-all cursor-pointer z-50 shadow-xl"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Mobile Arrows + Pagination Dots */}
        <div className="mt-5 sm:mt-6 flex items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="md:hidden w-10 h-10 rounded-full bg-zinc-900/95 border border-white/20 flex items-center justify-center text-gray-200 hover:border-primary/70 hover:text-white active:scale-95 transition-all cursor-pointer shrink-0 z-40"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${project.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-8 bg-gradient-to-r from-violet-600 to-purple-600'
                      : 'w-2.5 bg-white/20 hover:bg-white/45'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="md:hidden w-10 h-10 rounded-full bg-zinc-900/95 border border-white/20 flex items-center justify-center text-gray-200 hover:border-primary/70 hover:text-white active:scale-95 transition-all cursor-pointer shrink-0 z-40"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Quick-View Enlarged Preview Modal */}
      <AnimatePresence>
        {modalProject && (
          <ProjectPreviewModal project={modalProject} onClose={() => setModalProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
