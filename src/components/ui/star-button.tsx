import { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Star } from 'lucide-react';

interface StarButtonBaseProps {
  children: ReactNode;
  icon?: ReactNode;
  variant?: 'amber' | 'orange' | 'light' | 'ghost';
  size?: 'md' | 'lg';
  className?: string;
}

type StarAnchorProps = StarButtonBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type StarNativeButtonProps = StarButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type StarButtonProps = StarAnchorProps | StarNativeButtonProps;

export function StarButton(props: StarButtonProps) {
  const {
    children,
    icon,
    variant = 'amber',
    size = 'md',
    className = '',
    ...rest
  } = props;

  const classes = `star-btn star-btn--${variant} star-btn--${size} ${className}`.trim();

  const inner = (
    <>
      <span className="star-btn__burst" aria-hidden="true">
        <Star size={20} fill="currentColor" strokeWidth={1.6} />
      </span>
      <span className="star-btn__label">{children}</span>
      <span className="star-btn__icon" aria-hidden="true">
        {icon || <Star size={16} strokeWidth={1.8} />}
      </span>
    </>
  );

  if (typeof (props as StarAnchorProps).href === 'string') {
    const {
      children: _c,
      icon: _i,
      variant: _v,
      size: _s,
      className: _cn,
      ...anchorProps
    } = props as StarAnchorProps;
    return (
      <a className={classes} {...anchorProps}>
        {inner}
      </a>
    );
  }

  const {
    children: _c,
    icon: _i,
    variant: _v,
    size: _s,
    className: _cn,
    type = 'button',
    ...btnProps
  } = props as StarNativeButtonProps & Record<string, unknown>;
  void rest;
  return (
    <button type={type} className={classes} {...btnProps}>
      {inner}
    </button>
  );
}
