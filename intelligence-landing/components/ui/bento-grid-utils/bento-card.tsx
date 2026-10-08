import { cn } from '@/lib/utils';
import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface BentoCardProps {
  id?: string;
  title: string;
  description: string;
  icon?: ReactNode;
  badge?: ReactNode;
  colSpan?: 1 | 2;
  className?: string;
  children?: ReactNode;
}

export function BentoCard({ id, title, description, icon, badge, colSpan = 1, className, children }: BentoCardProps) {
  const reducedMotion = useReducedMotion();
  return <motion.article
    id={id}
    initial={false}
    variants={{ hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } }}
    transition={{ duration: reducedMotion ? 0 : 0.35 }}
    className={cn('asc-bento-card', colSpan === 2 && 'md:col-span-2', className)}
  >
    <div className="asc-bento-card-top"><span className="asc-bento-icon" aria-hidden="true">{icon}</span>{badge}</div>
    <h3>{title}</h3>
    <p className="asc-bento-rationale">{description}</p>
    {children}
  </motion.article>;
}
