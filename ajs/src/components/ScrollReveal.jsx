import React from 'react';
import { motion } from 'framer-motion';

/**
 * Professional ScrollReveal with multi-directional animations.
 * 
 * @param {string} direction - 'up' | 'down' | 'left' | 'right' | 'zoom' | 'fade'
 * @param {number} delay - seconds before animation starts
 * @param {number} duration - animation duration in seconds
 * @param {number} distance - pixel distance for entrance
 * @param {number} scale - starting scale (1 = no scale)
 * @param {number} rotate - starting rotation in degrees
 * @param {boolean} blur - add blur entrance effect
 * @param {string} className - additional CSS classes
 */
export default function ScrollReveal({ 
  children, 
  delay = 0, 
  duration = 0.9, 
  distance = 60, 
  scale = 1,
  rotate = 0,
  direction = 'up',
  blur = false,
  className = ''
}) {
  const directionMap = {
    up:    { y: distance, x: 0 },
    down:  { y: -distance, x: 0 },
    left:  { y: 0, x: distance },
    right: { y: 0, x: -distance },
    zoom:  { y: 0, x: 0 },
    fade:  { y: 0, x: 0 },
  };

  const { x: initialX, y: initialY } = directionMap[direction] || directionMap.up;
  
  const startScale = direction === 'zoom' ? 0.8 : scale;
  
  const initial = { 
    opacity: 0, 
    y: initialY, 
    x: initialX, 
    scale: startScale, 
    rotate,
    filter: blur ? 'blur(10px)' : 'blur(0px)'
  };
  
  const animate = { 
    opacity: 1, 
    y: 0, 
    x: 0, 
    scale: 1, 
    rotate: 0,
    filter: 'blur(0px)'
  };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ 
        duration, 
        delay, 
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * StaggerContainer - wraps children with staggered scroll animations.
 * Each direct child gets a progressive delay.
 */
export function StaggerReveal({ 
  children, 
  staggerDelay = 0.1, 
  direction = 'up', 
  distance = 40,
  duration = 0.7,
  className = '' 
}) {
  const container = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: 0.1
      }
    }
  };

  const directionMap = {
    up:    { y: distance, x: 0 },
    down:  { y: -distance, x: 0 },
    left:  { y: 0, x: distance },
    right: { y: 0, x: -distance },
  };

  const { x: initialX, y: initialY } = directionMap[direction] || directionMap.up;

  const item = {
    hidden: { opacity: 0, y: initialY, x: initialX, scale: 0.95 },
    visible: { 
      opacity: 1, y: 0, x: 0, scale: 1,
      transition: { duration, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
      className={className}
    >
      {React.Children.map(children, (child) => (
        <motion.div variants={item}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}

/**
 * TextReveal - letter-by-letter or word-by-word text animation
 */
export function TextReveal({ 
  text, 
  as: Component = 'h2', 
  className = '',
  wordDelay = 0.05,
  duration = 0.6
}) {
  const words = text.split(' ');
  
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: wordDelay, delayChildren: 0.1 }
    }
  };

  const wordVariant = {
    hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
    visible: { 
      opacity: 1, y: 0, filter: 'blur(0px)',
      transition: { duration, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-40px" }}
    >
      <Component className={className}>
        {words.map((word, i) => (
          <motion.span 
            key={i} 
            variants={wordVariant}
            style={{ display: 'inline-block', marginRight: '0.3em' }}
          >
            {word}
          </motion.span>
        ))}
      </Component>
    </motion.div>
  );
}

/**
 * ParallaxReveal - subtle parallax effect on scroll
 */
export function ParallaxReveal({ 
  children, 
  speed = 0.15, 
  className = '' 
}) {
  return (
    <motion.div
      initial={{ y: 0 }}
      whileInView={{ y: 0 }}
      viewport={{ once: false, margin: "-100px" }}
      style={{ willChange: 'transform' }}
      className={className}
      transition={{ type: 'spring', stiffness: 50, damping: 30 }}
    >
      {children}
    </motion.div>
  );
}
