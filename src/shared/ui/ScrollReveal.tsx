import { createElement } from 'react'
import type { ReactNode, ElementType } from 'react'
import { useScrollReveal } from '@/shared/hooks/useScrollReveal'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  as?: ElementType
}

export const ScrollReveal = ({
  children,
  className = '',
  as: Component = 'div',
}: ScrollRevealProps) => {
  const ref = useScrollReveal();

  return createElement(
    Component,
    {
      ref,
      className: `opacity-0 translate-y-4 transition-all duration-700 ${className}`,
    },
    children
  );
};
