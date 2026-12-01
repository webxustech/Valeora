import type { ElementType } from 'react';
import { useInViewReveal } from '../../hooks/useInViewReveal';

interface RevealTextProps {
  lines: readonly string[];
  as?: ElementType;
  className?: string;
  staggerMs?: number;
  immediate?: boolean;
}

export function RevealText({
  lines,
  as: Tag = 'h2',
  className = '',
  staggerMs = 45,
  immediate = false,
}: RevealTextProps) {
  const { ref, isVisible } = useInViewReveal<HTMLElement>();
  const shown = immediate || isVisible;

  return (
    <Tag ref={ref} className={className}>
      {lines.map((line, index) => (
        <span key={line} className="v-line-mask">
          <span
            className="v-line-inner"
            data-visible={shown ? 'true' : 'false'}
            style={{ transitionDelay: `${index * staggerMs}ms` }}
          >
            {line}
            {index < lines.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </Tag>
  );
}
