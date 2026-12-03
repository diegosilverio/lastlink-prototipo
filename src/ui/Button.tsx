import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'dark';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: 'sm' | 'md' | 'lg';
  block?: boolean;
  to?: string;
  href?: string;
  target?: string;
  icon?: ReactNode;
  iconRight?: ReactNode;
}

export function Button({ variant = 'primary', size = 'md', block, to, href, target, icon, iconRight, className = '', children, type = 'button', ...rest }: Props) {
  const cls = ['btn', `btn--${variant}`, size !== 'md' && `btn--${size}`, block && 'btn--block', className].filter(Boolean).join(' ');
  const content = (
    <>
      {icon}
      {children}
      {iconRight}
    </>
  );
  if (to) {
    return (
      <Link to={to} className={cls} target={target} rel={target ? 'noreferrer' : undefined}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} target={target} rel={target ? 'noreferrer' : undefined}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} className={cls} {...rest}>
      {content}
    </button>
  );
}
