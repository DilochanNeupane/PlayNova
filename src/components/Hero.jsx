import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import heroBg from '../assets/himalayan-mountains.jpg';
import nepalFlag from '../assets/nepal-flag.svg';
import '../App.css';

/* Photo: "Ama Dablam, Khumbu Himal, Nepal" by Lerian — public domain,
   via Wikimedia Commons. */
/* Flag: official construction per the Constitution of Nepal,
   Schedule 1 (double pennant), via Wikimedia Commons. */

const EASE = [0.22, 1, 0.36, 1];

const contentVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.2 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
};

const headingVariant = {
  hidden: { opacity: 0, y: 34 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

const actionsVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export default function Hero() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '8%']);

  const introState = prefersReducedMotion ? false : 'hidden';

  return (
    <section ref={heroRef} className="hero" aria-labelledby="hero-heading">
      <div className="hero__bg">
        <motion.img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="hero__bg-image"
          fetchPriority="high"
          decoding="async"
          draggable="false"
          style={
            prefersReducedMotion
              ? { scale: 1.02 }
              : { y: bgY, scale: 1.14 }
          }
        />
      </div>

      <motion.div
        className="hero__atmosphere"
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 1, x: ['-2.5%', '2.5%', '-2.5%'] }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : {
                opacity: { duration: 1.8, delay: 0.2, ease: 'easeOut' },
                x: { duration: 30, repeat: Infinity, ease: 'easeInOut' },
              }
        }
      />

      <div className="hero__overlay" aria-hidden="true" />

      <motion.div
        className="hero__flag-rig"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.9, ease: EASE }}
      >
        <span className="hero__flag-pole" aria-hidden="true" />
        <motion.img
          src={nepalFlag}
          alt="Flag of Nepal"
          className="hero__flag"
          draggable="false"
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: [-1.8, 1.4, -1, 1.8, -1.8] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
          }
        />
      </motion.div>

      <div className="hero__container container">
        <motion.div
          className="hero__content"
          variants={contentVariants}
          initial={introState}
          animate="visible"
        >
          <motion.span className="hero__label" variants={fadeUp}>
            THE HOME OF FREE ONLINE GAMES
          </motion.span>
          <motion.h1
            id="hero-heading"
            className="hero__title display-lg"
            variants={headingVariant}
          >
            Adventure starts here.<br />
            <span className="hero__title-accent">Your next game awaits.</span>
          </motion.h1>
          <motion.p className="hero__description lead" variants={fadeUp}>
            Discover your next favourite game. Explore a universe of free online
            adventures from the Himalayas to the world.
          </motion.p>
          <motion.div className="hero__actions" variants={actionsVariants}>
            <motion.div variants={fadeUp}>
              <a href="/explore" className="btn btn--primary btn--lg">
                Explore Games
              </a>
            </motion.div>
            <motion.div variants={fadeUp}>
              <a href="/explore?category=all" className="btn btn--ghost btn--lg">
                Discover What's New
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__scroll-wrap"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1, ease: EASE }}
        >
          <div className="hero__scroll" aria-hidden="true">
            <span className="hero__scroll-text">Scroll to explore</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 19V5M5 12l7 7 7-7" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
