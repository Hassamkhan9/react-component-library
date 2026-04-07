import React from 'react';
import styles from './Card.module.css';

export interface CardProps {
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  padding?: 'sm' | 'md' | 'lg';
  isClickable?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  footer,
  padding = 'md',
  isClickable = false,
  onClick,
  children,
  className = '',
}) => {
  const Tag = isClickable ? 'button' : 'div';

  return (
    <Tag
      className={[
        styles.card,
        styles[`pad_${padding}`],
        isClickable ? styles.clickable : '',
        className,
      ].filter(Boolean).join(' ')}
      onClick={isClickable ? onClick : undefined}
      type={isClickable ? 'button' : undefined}
    >
      {(title || subtitle) && (
        <div className={styles.header}>
          {title && <h3 className={styles.title}>{title}</h3>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
      )}

      {children && (
        <div className={styles.body}>{children}</div>
      )}

      {footer && (
        <div className={styles.footer}>{footer}</div>
      )}
    </Tag>
  );
};