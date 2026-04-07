import React from 'react';
import styles from './Avatar.module.css';

export interface AvatarProps {
  src?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'away';
}

const getInitials = (name: string) => {
  const parts = name.trim().split(' ');
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return parts[0].slice(0, 2).toUpperCase();
};

const getColorFromName = (name: string) => {
  const colors = ['#534AB7', '#0F6E56', '#854F0B', '#185FA5', '#A32D2D'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
};

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name = '',
  size = 'md',
  status,
}) => {
  return (
    <div className={[styles.wrapper, styles[size]].join(' ')}>
      {src ? (
        <img src={src} alt={name || 'avatar'} className={styles.img} />
      ) : (
        <div
          className={styles.initials}
          style={{ background: getColorFromName(name) }}
          aria-label={name}
        >
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span className={[styles.status, styles[`status_${status}`]].join(' ')} />
      )}
    </div>
  );
};