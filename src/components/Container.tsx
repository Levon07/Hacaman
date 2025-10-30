import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '../lib/utils';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export const Container = forwardRef<HTMLDivElement, ContainerProps>(
  ({ className, maxWidth = 'lg', children, ...props }, ref) => {
    const maxWidths = {
      sm: 'max-w-2xl',
      md: 'max-w-4xl',
      lg: 'max-w-6xl',
      xl: 'max-w-7xl',
      full: 'max-w-full',
    };

    return (
      <div
        ref={ref}
        className={cn('mx-auto px-4 sm:px-6 lg:px-8', maxWidths[maxWidth], className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);



Container.displayName = 'Container';
