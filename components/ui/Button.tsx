'use client';

import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'whatsapp' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonOwnProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

type ButtonAsButton = ButtonOwnProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps> & {
    as?: 'button';
    href?: never;
  };

type ButtonAsAnchor = ButtonOwnProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps> & {
    as: 'a';
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#FF9F00] text-[#0F172A] hover:bg-amber-500 focus-visible:ring-amber-400 shadow-lg shadow-amber-200/50',
  secondary:
    'bg-[#004AAD] text-white hover:bg-blue-800 focus-visible:ring-blue-400 shadow-lg shadow-blue-200/30',
  ghost:
    'bg-transparent text-[#004AAD] border-2 border-[#004AAD] hover:bg-[#004AAD] hover:text-white focus-visible:ring-blue-400',
  whatsapp:
    'bg-[#25D366] text-white hover:bg-green-500 focus-visible:ring-green-400 shadow-lg shadow-green-200/50',
  danger:
    'bg-red-500 text-white hover:bg-red-600 focus-visible:ring-red-400 shadow-lg shadow-red-200/50',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
  xl: 'px-10 py-5 text-xl gap-3',
};

const Spinner = () => (
  <svg
    className="animate-spin h-4 w-4"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-75"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
    />
  </svg>
);

export const Button = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button(
  {
    variant = 'primary',
    size = 'md',
    isLoading = false,
    leftIcon,
    rightIcon,
    fullWidth = false,
    children,
    className = '',
    ...rest
  },
  ref
) {
  const baseClasses = [
    'inline-flex items-center justify-center',
    'font-semibold rounded-xl',
    'transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none',
    'active:scale-[0.97]',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {isLoading ? (
        <Spinner />
      ) : leftIcon ? (
        <span aria-hidden="true">{leftIcon}</span>
      ) : null}
      <span>{children}</span>
      {!isLoading && rightIcon ? (
        <span aria-hidden="true">{rightIcon}</span>
      ) : null}
    </>
  );

  if (rest.as === 'a') {
    const { as: _as, ...anchorRest } = rest as ButtonAsAnchor;
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className={baseClasses}
        {...(anchorRest as HTMLMotionProps<'a'>)}
      >
        {content}
      </motion.a>
    );
  }

  const { as: _as, href: _href, ...buttonRest } = rest as ButtonAsButton & {
    href?: never;
  };

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={baseClasses}
      disabled={isLoading || (buttonRest as React.ButtonHTMLAttributes<HTMLButtonElement>).disabled}
      {...(buttonRest as HTMLMotionProps<'button'>)}
    >
      {content}
    </motion.button>
  );
});

Button.displayName = 'Button';
