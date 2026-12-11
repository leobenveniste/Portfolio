import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';

export type LBSealSize = 'sm' | 'md' | 'lg';

interface LBSealProps {
  size?: LBSealSize;
  interactive?: boolean;
  ariaLabel?: string;
  title?: string;
  className?: string;
}

const SIZE_CLASSES: Record<LBSealSize, { wrapper: string; text: string; strokeWidth: number; nodeSize: number }> = {
  sm: {
    wrapper: 'w-10 h-10',
    text: 'text-[14px]',
    strokeWidth: 4,
    nodeSize: 8,
  },
  md: {
    wrapper: 'w-28 h-28',
    text: 'text-[28px]',
    strokeWidth: 3,
    nodeSize: 6,
  },
  lg: {
    wrapper: 'w-48 h-48',
    text: 'text-[44px]',
    strokeWidth: 2.5,
    nodeSize: 6,
  },
};

export const LBSeal: React.FC<LBSealProps> = ({
  size = 'lg',
  interactive = false,
  ariaLabel = 'Sello LB',
  title,
  className = '',
}) => {
  const [pulseCount, setPulseCount] = useState(0);
  const cfg = SIZE_CLASSES[size];

  const innerContent = (
    <>
      <motion.svg
        key={pulseCount}
        initial={{ rotate: 0 }}
        animate={{ rotate: interactive && pulseCount > 0 ? [0, 6, 0] : 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 192 192"
        fill="none"
        aria-hidden="true"
      >
        <polygon
          points="96,8 174,52 174,140 96,184 18,140 18,52"
          className="fill-light-surface-container-low dark:fill-dark-surface-container-low stroke-light-primary dark:stroke-brand-neon transition-colors duration-state-change"
          strokeWidth={cfg.strokeWidth}
        />
        <polygon
          className="hex-inner stroke-light-outline-variant dark:stroke-dark-outline-variant"
          points="96,22 162,59 162,133 96,170 30,133 30,59"
          strokeWidth={size === 'sm' ? 2 : 1.25}
        />
        <rect
          x={96 - cfg.nodeSize / 2}
          y={8 - cfg.nodeSize / 2}
          width={cfg.nodeSize}
          height={cfg.nodeSize}
          className="fill-light-primary dark:fill-brand-neon"
        />
        <rect
          x={96 - cfg.nodeSize / 2}
          y={184 - cfg.nodeSize / 2}
          width={cfg.nodeSize}
          height={cfg.nodeSize}
          className="fill-light-primary dark:fill-brand-neon"
        />
      </motion.svg>

      {PROFILE.avatarUrl && size === 'lg' ? (
        <div className="relative w-40 h-40 clip-hex overflow-hidden">
          <img src={PROFILE.avatarUrl} alt={PROFILE.fullName} className="w-full h-full object-cover" />
        </div>
      ) : (
        <span
          className={`relative font-display ${cfg.text} leading-none font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface select-none`}
        >
          {PROFILE.brand}
          <span className="text-light-primary dark:text-brand-neon">.</span>
        </span>
      )}
    </>
  );

  if (interactive) {
    return (
      <motion.button
        type="button"
        onClick={() => setPulseCount((p) => p + 1)}
        whileTap={{ scale: 0.95 }}
        aria-label={ariaLabel}
        title={title}
        className={`hex-interactive group relative ${cfg.wrapper} flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-neon rounded-full cursor-pointer ${className}`}
      >
        {innerContent}
      </motion.button>
    );
  }

  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={`hex-interactive relative ${cfg.wrapper} inline-flex items-center justify-center shrink-0 ${className}`}
    >
      {innerContent}
    </div>
  );
};
