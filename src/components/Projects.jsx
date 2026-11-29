import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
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

// Cooldown (ms) covering enter/exit animation + trackpad inertial tail damping
const TRANSITION_LOCK_MS = 520;
const WHEEL_THRESHOLD = 22;

const card3DVariants = {
  enter: (direction) => ({
    opacity: 0,
    y: direction >= 0 ? 22 : -22,
    scale: 0.97,
    rotateX: direction >= 0 ? 4 : -4,
  }),
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 0.34,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: (direction) => ({
    opacity: 0,
    y: direction >= 0 ? -20 : 20,
    scale: 0.97,
    rotateX: direction >= 0 ? -4 : 4,
    transition: {
      duration: 0.16,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

const reducedMotionVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

const detailsVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.06 },
  },
};

const detailChildVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  },
};

const ProjectActions = ({ project, onInspect, inModal = false }) => {
  if (project.liveLink && project.githubLink) {
    return (
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full">
        <motion.a
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="group/btn h-10 xl:h-11 px-3 sm:px-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 sm:gap-2 shadow-lg shadow-purple-950/50 hover:shadow-purple-500/40 transition-all duration-300 truncate"
        >
          <ExternalLink
            size={15}
            className="shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          />
          <span className="truncate">Live Demo</span>
        </motion.a>
        <motion.a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="h-10 xl:h-11 px-3 sm:px-4 glass rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 sm:gap-2 hover:border-primary/50 hover:bg-white/10 transition-all duration-300 truncate"
        >
          <GitHubIcon className="w-4 h-4 shrink-0" />
          <span className="truncate">{project.githubLabel || 'GitHub'}</span>
        </motion.a>
      </div>
    );
  }

  if (project.liveLink) {
    return (
      <motion.a
        href={project.liveLink}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
        className="group/btn w-full h-10 xl:h-11 px-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-2 shadow-lg shadow-purple-950/50 hover:shadow-purple-500/40 transition-all duration-300"
      >
        <ExternalLink
          size={15}
          className="shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
        />
        <span>Live Demo</span>
      </motion.a>
    );
  }

  if (project.githubLinks) {
    return (
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 w-full">
        <motion.a
          href={project.githubLinks.frontend}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="h-10 xl:h-11 px-3 sm:px-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 sm:gap-2 shadow-lg shadow-purple-950/50 hover:shadow-purple-500/40 transition-all duration-300 truncate"
        >
          <GitHubIcon className="w-4 h-4 shrink-0" />
          <span className="truncate">Frontend Repo</span>
        </motion.a>
        <motion.a
          href={project.githubLinks.backend}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="h-10 xl:h-11 px-3 sm:px-4 glass rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 sm:gap-2 hover:border-primary/50 hover:bg-white/10 transition-all duration-300 truncate"
        >
          <GitHubIcon className="w-4 h-4 shrink-0" />
          <span className="truncate">Backend Repo</span>
        </motion.a>
      </div>
    );
  }

  if (project.githubLink) {
    return (
      <motion.a
        href={project.githubLink}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.98 }}
        className="w-full h-10 xl:h-11 px-4 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-2 shadow-lg shadow-purple-950/50 hover:shadow-purple-500/40 transition-all duration-300"
      >
        <GitHubIcon className="w-4 h-4 shrink-0" />
        <span>View Repository</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onInspect}
      whileHover={{ scale: 1.02, y: -1 }}
      whileTap={{ scale: 0.98 }}
      className="w-full h-10 xl:h-11 px-4 glass rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center gap-2 text-gray-200 hover:border-primary/50 hover:bg-white/10 transition-all duration-300 cursor-pointer"
    >
      {inModal ? (
        <>
          <X size={15} className="text-primary shrink-0" />
          <span>Close Preview</span>
        </>
      ) : (
        <>
          <Maximize2 size={15} className="text-primary shrink-0" />
          <span>Inspect Full Preview</span>
        </>
      )}
    </motion.button>
  );
};

/**
 * Reusable fixed-dimension project showcase card ensuring identical sizing and zero overflow across all projects.
 */
const ProjectShowcaseCard = ({
  project,
  prefersReducedMotion,
  onInspect,
}) => {
  return (
    <div className="group relative w-full max-w-5xl mx-auto rounded-3xl">
      {/* Subtle Outer Accent Glow */}
      <div
        className={`pointer-events-none absolute -inset-0.5 rounded-3xl bg-gradient-to-br ${project.gradient} opacity-15 blur-xl group-hover:opacity-30 transition-opacity duration-500`}
      />

      {/* Uniform Fixed Dimensions — Large Vertical Showcase on Mobile, Unchanged on Desktop */}
      <div className="relative w-full h-[528px] sm:h-[560px] lg:h-[400px] xl:h-[430px] glass rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 group-hover:border-primary/40 transition-colors duration-500 shadow-2xl shadow-black/80 bg-zinc-950/90 grid grid-rows-[235px_1fr] sm:grid-rows-[265px_1fr] lg:grid-rows-1 lg:grid-cols-12">
        {/* LEFT / TOP: Fixed-Size Preview Container */}
        <div
          onClick={() => onInspect(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onInspect(project);
            }
          }}
          aria-label={`Open full preview of ${project.title}`}
          className="lg:col-span-6 h-full min-h-0 relative flex flex-col bg-gradient-to-br from-white/[0.04] via-black/50 to-purple-950/20 border-b lg:border-b-0 lg:border-r border-white/10 cursor-pointer overflow-hidden"
        >
          {/* Mini Browser Frame Header */}
          <div className="shrink-0 h-7 sm:h-8 lg:h-9 flex items-center justify-between px-3.5 sm:px-4 lg:px-5 border-b border-white/5 bg-black/50 backdrop-blur-sm">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-wider text-gray-400">
              {project.category}
            </span>
          </div>

          {/* Fixed Preview Viewport */}
          <div className="relative flex-1 min-h-0 p-1.5 sm:p-3 lg:p-5 flex items-center justify-center overflow-hidden">
            <div
              className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-[0.07] group-hover:opacity-[0.14] transition-opacity duration-500`}
            />
            <motion.img
              src={project.image}
              alt={project.title}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full h-full object-contain rounded-lg sm:rounded-xl drop-shadow-2xl transition-transform duration-500 group-hover:scale-[1.04]"
            />

            <div className="hidden sm:block absolute bottom-3 right-3 z-20 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-xs font-medium text-white shadow-lg">
                <Maximize2 size={12} className="text-primary" />
                Enlarge
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT / BOTTOM: Balanced Information Column */}
        <motion.div
          variants={detailsVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate="visible"
          className="lg:col-span-6 h-full min-h-0 p-3.5 sm:p-5 lg:p-6 xl:p-7 flex flex-col justify-between overflow-hidden"
        >
          <div className="min-h-0 flex flex-col">
            {/* Accent Row */}
            <motion.div
              variants={detailChildVariants}
              className="h-5 sm:h-6 flex items-center justify-between gap-3 mb-1.5 sm:mb-2.5 shrink-0"
            >
              <span className="text-[11px] font-medium uppercase tracking-wider text-primary">
                {project.category}
              </span>
              <span
                className={`h-1.5 w-14 rounded-full bg-gradient-to-r ${project.gradient} opacity-80`}
              />
            </motion.div>

            {/* Fixed 2-Line Title Slot */}
            <motion.h3
              variants={detailChildVariants}
              title={project.title}
              className="h-[2.85rem] sm:h-[3.25rem] xl:h-[3.9rem] text-lg sm:text-xl xl:text-2xl font-bold mb-1.5 sm:mb-2 text-gradient leading-[1.25] lg:leading-[1.3] line-clamp-2 overflow-hidden shrink-0"
            >
              {project.title}
            </motion.h3>

            {/* Fixed 3-Line Description Slot */}
            <motion.p
              variants={detailChildVariants}
              className="h-[3.6rem] sm:h-[3.75rem] xl:h-[4.1rem] text-gray-300/90 text-[13px] lg:text-xs xl:text-sm leading-[1.45] xl:leading-[1.55] mb-2 sm:mb-3 line-clamp-3 overflow-hidden shrink-0"
            >
              {project.description}
            </motion.p>

            {/* Fixed-Height Tech Stack Container */}
            <motion.div
              variants={detailChildVariants}
              className="h-[3.85rem] sm:h-[4.25rem] xl:h-[4.75rem] overflow-hidden shrink-0"
            >
              <div className="flex flex-wrap content-start gap-1.5">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 sm:py-1 text-[11px] lg:text-[10px] xl:text-xs rounded-full bg-white/[0.05] border border-white/10 text-gray-200 font-medium whitespace-nowrap"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Action Footer Pinned Cleanly to Bottom Inside Card */}
          <motion.div
            variants={detailChildVariants}
            className="shrink-0 pt-2.5 sm:pt-3 border-t border-white/10 flex items-center"
          >
            <ProjectActions project={project} onInspect={() => onInspect(project)} />
          </motion.div>
        </motion.div>
      </div>
    </div>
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
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-4xl w-full glass rounded-3xl overflow-hidden border border-white/15 bg-zinc-950/95 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project preview"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 border border-white/15 flex items-center justify-center text-gray-300 hover:text-white hover:border-primary/50 transition-colors cursor-pointer"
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
  const runwayRef = useRef(null);
  const activeIndexRef = useRef(0);
  const pinStateRef = useRef('before');
  const isLockedRef = useRef(false);
  const lockTimerRef = useRef(null);
  const wheelAccumRef = useRef(0);
  const lastWheelTimeRef = useRef(0);
  const lastAbsDeltaRef = useRef(0);
  const touchStartYRef = useRef(null);
  const touchHandledRef = useRef(false);
  const modalOpenRef = useRef(false);

  const prefersReducedMotion = useReducedMotion();

  const [pinState, setPinState] = useState('before'); // 'before' | 'pinned' | 'after'
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [modalProject, setModalProject] = useState(null);

  const total = PROJECTS.length;
  const activeProject = PROJECTS[activeIndex];

  useEffect(() => {
    modalOpenRef.current = Boolean(modalProject);
  }, [modalProject]);

  const setPin = useCallback((nextPin) => {
    pinStateRef.current = nextPin;
    setPinState(nextPin);
  }, []);

  const engageLock = useCallback(() => {
    isLockedRef.current = true;
    wheelAccumRef.current = 0;
    if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      isLockedRef.current = false;
      wheelAccumRef.current = 0;
    }, TRANSITION_LOCK_MS);
  }, []);

  const stepByOne = useCallback(
    (step) => {
      if (isLockedRef.current) return false;
      const current = activeIndexRef.current;
      const next = current + step;
      if (next < 0 || next >= total) return false;

      setDirection(step > 0 ? 1 : -1);
      activeIndexRef.current = next;
      setActiveIndex(next);
      engageLock();
      return true;
    },
    [total, engageLock]
  );

  // Sync pin state with page scroll (Navbar smooth scroll / scrollbar drag)
  useEffect(() => {
    const syncPinWithScroll = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;

      if (rect.top > 1) {
        if (pinStateRef.current !== 'before') {
          setPin('before');
          activeIndexRef.current = 0;
          setActiveIndex(0);
        }
      } else if (rect.bottom < vh - 1) {
        if (pinStateRef.current !== 'after') {
          setPin('after');
          activeIndexRef.current = total - 1;
          setActiveIndex(total - 1);
        }
      } else if (pinStateRef.current !== 'pinned') {
        const comingFromBottom = pinStateRef.current === 'after';
        const startIdx = comingFromBottom ? total - 1 : 0;
        activeIndexRef.current = startIdx;
        setActiveIndex(startIdx);
        setPin('pinned');
        engageLock();
      }
    };

    syncPinWithScroll();
    window.addEventListener('scroll', syncPinWithScroll, { passive: true });
    window.addEventListener('resize', syncPinWithScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncPinWithScroll);
      window.removeEventListener('resize', syncPinWithScroll);
    };
  }, [total, setPin, engageLock]);

  // Discrete single-step wheel handler (prevents skipping multiple projects)
  useEffect(() => {
    const handleWheel = (e) => {
      if (modalOpenRef.current) return;
      const el = runwayRef.current;
      if (!el) return;

      const deltaY = e.deltaY;
      if (Math.abs(deltaY) < 1) return;

      const now = performance.now();
      const timeSinceLast = now - lastWheelTimeRef.current;
      const absDelta = Math.abs(deltaY);
      const prevAbsDelta = lastAbsDeltaRef.current;

      lastWheelTimeRef.current = now;
      lastAbsDeltaRef.current = absDelta;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const runwayTop = window.scrollY + rect.top;
      const scrollable = Math.max(1, el.offsetHeight - vh);
      const state = pinStateRef.current;

      // Catch fast scroll entry from above so first project isn't skipped
      if (state === 'before' && deltaY > 0 && rect.top > 0 && rect.top <= absDelta + 48) {
        e.preventDefault();
        window.scrollTo({ top: runwayTop + 4, behavior: 'instant' });
        activeIndexRef.current = 0;
        setActiveIndex(0);
        setPin('pinned');
        engageLock();
        return;
      }

      // Catch fast scroll re-entry from below so final project isn't skipped
      if (state === 'after' && deltaY < 0 && rect.bottom < vh && vh - rect.bottom <= absDelta + 48) {
        e.preventDefault();
        window.scrollTo({ top: runwayTop + scrollable - 4, behavior: 'instant' });
        activeIndexRef.current = total - 1;
        setActiveIndex(total - 1);
        setPin('pinned');
        engageLock();
        return;
      }

      if (state !== 'pinned') return;

      const currentIdx = activeIndexRef.current;
      const scrollingDown = deltaY > 0;
      const scrollingUp = deltaY < 0;

      // Release naturally at boundaries once transition lock clears
      if (scrollingDown && currentIdx === total - 1) {
        if (isLockedRef.current) {
          e.preventDefault();
          return;
        }
        if (rect.bottom > vh + 2) {
          window.scrollTo({ top: runwayTop + scrollable, behavior: 'instant' });
        }
        return;
      }
      if (scrollingUp && currentIdx === 0) {
        if (isLockedRef.current) {
          e.preventDefault();
          return;
        }
        if (rect.top < -2) {
          window.scrollTo({ top: runwayTop, behavior: 'instant' });
        }
        return;
      }

      e.preventDefault();

      if (isLockedRef.current) {
        wheelAccumRef.current = 0;
        return;
      }

      const isDecayingInertialTail =
        timeSinceLast < 70 && absDelta <= prevAbsDelta && absDelta < 35;
      if (isDecayingInertialTail) {
        return;
      }

      if (
        timeSinceLast > 120 ||
        (wheelAccumRef.current > 0 && deltaY < 0) ||
        (wheelAccumRef.current < 0 && deltaY > 0)
      ) {
        wheelAccumRef.current = 0;
      }

      wheelAccumRef.current += deltaY;

      if (Math.abs(wheelAccumRef.current) >= WHEEL_THRESHOLD) {
        const step = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        stepByOne(step);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [total, setPin, engageLock, stepByOne]);

  // Touch swipe handler (1 swipe = 1 project on mobile/tablet)
  useEffect(() => {
    const handleTouchStart = (e) => {
      if (modalOpenRef.current || e.touches.length !== 1) return;
      touchStartYRef.current = e.touches[0].clientY;
      touchHandledRef.current = false;
    };

    const handleTouchMove = (e) => {
      if (modalOpenRef.current || touchStartYRef.current === null) return;
      if (pinStateRef.current !== 'pinned') return;

      const currentY = e.touches[0].clientY;
      const deltaY = touchStartYRef.current - currentY;
      const currentIdx = activeIndexRef.current;

      if ((deltaY > 0 && currentIdx === total - 1) || (deltaY < 0 && currentIdx === 0)) {
        if (isLockedRef.current) e.preventDefault();
        return;
      }

      e.preventDefault();
      if (touchHandledRef.current || isLockedRef.current) return;

      if (Math.abs(deltaY) >= 36) {
        touchHandledRef.current = true;
        stepByOne(deltaY > 0 ? 1 : -1);
      }
    };

    const handleTouchEnd = () => {
      touchStartYRef.current = null;
      touchHandledRef.current = false;
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [total, stepByOne]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    };
  }, []);

  const stagePositionClass =
    pinState === 'pinned'
      ? 'fixed inset-x-0 top-0 h-[100dvh] lg:h-screen z-30'
      : pinState === 'after'
        ? 'absolute inset-x-0 bottom-0 h-[100dvh] lg:h-screen z-10'
        : 'absolute inset-x-0 top-0 h-[100dvh] lg:h-screen z-10';

  return (
    <section id="projects" className="relative">
      {/* Compact Sticky Scroll Runway */}
      <div ref={runwayRef} className="relative h-[135vh]">
        {/* Pinned Single-Screen Viewport */}
        <div
          className={`${stagePositionClass} flex flex-col pt-16 sm:pt-20 pb-2.5 sm:pb-5 lg:pb-6 overflow-hidden`}
        >
          {/* Ambient Background Glows */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute top-1/4 -left-24 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
          </div>

          <div className="container mx-auto px-2.5 sm:px-4 lg:px-8 relative z-10 max-w-5xl flex-1 min-h-0 flex flex-col justify-between">
            {/* Clean Featured Projects Heading — Always 100% Visible Above Card */}
            <header className="relative z-30 shrink-0 text-center mb-2 sm:mb-4 lg:mb-5 opacity-100">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-2 sm:mb-3">
                Featured <span className="text-gradient">Projects</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-violet-600 to-purple-600 mx-auto rounded-full" />
            </header>

            {/* Center Stage — Only One Fixed-Size Project Card Visible */}
            <div
              className="relative z-10 flex-1 min-h-0 flex items-center justify-center"
              style={{ perspective: 1400 }}
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.article
                  key={activeProject.title}
                  custom={direction}
                  variants={prefersReducedMotion ? reducedMotionVariants : card3DVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  style={{ transformStyle: 'preserve-3d' }}
                  className="w-full"
                >
                  <ProjectShowcaseCard
                    project={activeProject}
                    prefersReducedMotion={prefersReducedMotion}
                    onInspect={setModalProject}
                  />
                </motion.article>
              </AnimatePresence>
            </div>
          </div>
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
