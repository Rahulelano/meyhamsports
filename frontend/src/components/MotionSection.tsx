import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

interface MotionBlockProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  delay?: number;
  duration?: number;
  amount?: number;
}

/**
 * Words/Content animating smoothly from the LEFT when the section is reached.
 */
export function MotionFromLeft({
  children,
  className = '',
  style = {},
  delay = 0,
  duration = 0.85,
  amount = 0.15,
  ...rest
}: MotionBlockProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, x: -70 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Words/Content animating smoothly from the RIGHT when the section is reached.
 */
export function MotionFromRight({
  children,
  className = '',
  style = {},
  delay = 0,
  duration = 0.85,
  amount = 0.15,
  ...rest
}: MotionBlockProps) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, x: 70 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Split Section Heading:
 * - Kicker / Eyebrow comes smoothly from the LEFT
 * - Heading Title comes smoothly from the RIGHT
 */
export function MotionSectionHeading({
  kicker,
  title,
  subtitle,
  centered = false,
  className = '',
}: {
  kicker?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  centered?: boolean;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        textAlign: centered ? 'center' : 'left',
        marginBottom: '28px',
      }}
    >
      {kicker && (
        <MotionFromLeft
          style={{
            display: 'inline-flex',
            justifyContent: centered ? 'center' : 'flex-start',
            width: '100%',
          }}
        >
          {kicker}
        </MotionFromLeft>
      )}

      <MotionFromRight delay={0.08}>
        {title}
      </MotionFromRight>

      {subtitle && (
        <MotionFromLeft delay={0.15}>
          {subtitle}
        </MotionFromLeft>
      )}
    </div>
  );
}
