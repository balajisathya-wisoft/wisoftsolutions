import Link from 'next/link';
import { cn } from '@/lib/utils'; 
import style from './CTA.module.css'; 


type CtaButtonProps = {
  text: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
};

export function CtaButton({
  text,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  icon,
  disabled = false,
}: CtaButtonProps) {
  const baseStyle =
    'inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none disabled:opacity-50';

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const variantClasses = {
    primary: 'bg-[#00AEEF] text-white hover:bg-[#0096ce]',
    secondary: 'bg-gray-700 text-white hover:bg-gray-600',
    outline: 'border border-[#00AEEF] text-[#00AEEF] hover:bg-[#00AEEF]/10',
  };

  const buttonClasses = cn(
    baseStyle,
    sizeClasses[size],
    variantClasses[variant],
    className
  );

  const content = (
    <>
      {icon && <span className="mr-2">{icon}</span>}
      {text}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${buttonClasses} ${style.cta_button_animation}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      className={`${buttonClasses} ${style.cta_button_animation}`}
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      {content}
    </button>
  );
}
