/**
 * Framer Motion animation variants for the Nexus application.
 * Provides consistent, reusable animation patterns across the app.
 */

/** Fade in from opacity 0 to 1 */
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.4, ease: "easeOut" },
};

/** Slide up and fade in */
export const slideUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as any },
};

/** Slide down and fade in */
export const slideDown = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" },
};

/** Slide in from left */
export const slideLeft = {
  initial: { opacity: 0, x: -30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as any },
};

/** Slide in from right */
export const slideRight = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as any },
};

/** Scale up from slightly smaller */
export const scaleUp = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as any },
};

/** Container for staggered children animations */
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

/** Fast stagger for grids */
export const staggerFast = {
  animate: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.05,
    },
  },
};

/** Child element for stagger containers */
export const staggerItem = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as any },
  },
};

/** Page transition variant */
export const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as any },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

/** Card hover effect */
export const cardHover = {
  rest: {
    scale: 1,
    boxShadow: "0 2px 20px rgba(0,0,0,0.04)",
    transition: { duration: 0.3, ease: "easeOut" },
  },
  hover: {
    scale: 1.02,
    boxShadow: "0 8px 30px rgba(244,143,177,0.15)",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

/** Button press effect */
export const buttonPress = {
  tap: { scale: 0.97 },
  transition: { duration: 0.1 },
};

/** Floating animation for the mascot */
export const floating = {
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 3,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
};

/** Gentle pulse glow */
export const pulseGlow = {
  animate: {
    boxShadow: [
      "0 0 0 0 rgba(244,143,177,0)",
      "0 0 20px 5px rgba(244,143,177,0.2)",
      "0 0 0 0 rgba(244,143,177,0)",
    ],
    transition: {
      duration: 2.5,
      ease: "easeInOut",
      repeat: Infinity,
    },
  },
};

/** Typing dots animation */
export const typingDot = (delay: number) => ({
  animate: {
    y: [0, -6, 0],
    transition: {
      duration: 0.6,
      ease: "easeInOut",
      repeat: Infinity,
      delay,
    },
  },
});

/** Scroll-triggered reveal (for use with whileInView) */
export const scrollReveal = {
  initial: { opacity: 0, y: 40 },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as any },
  },
  viewport: { once: true, margin: "-50px" },
};

/** Sidebar expand/collapse */
export const sidebarAnimation = {
  expanded: { width: 260 },
  collapsed: { width: 72 },
  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as any },
};

/** Modal backdrop */
export const backdrop = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.2 },
};

/** Modal content */
export const modalContent = {
  initial: { opacity: 0, scale: 0.96, y: 10 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as any },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 10,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

