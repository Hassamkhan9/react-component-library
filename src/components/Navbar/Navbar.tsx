import React, { useState } from 'react';
import styles from './Navbar.module.css';

export interface NavLink {
  label: string;
  href: string;
}

export interface NavbarProps {
  logo?: React.ReactNode;
  links?: NavLink[];
  rightContent?: React.ReactNode;
}

export const Navbar: React.FC<NavbarProps> = ({
  logo,
  links = [],
  rightContent,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        {logo && <div className={styles.logo}>{logo}</div>}

        {/* Desktop links */}
        <ul className={styles.links}>
          {links.map(link => (
            <li key={link.href}>
              <a href={link.href} className={styles.link}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className={styles.rightContent}>
          {rightContent}
        </div>

        {/* Hamburger */}
        <button
          type="button"
          className={styles.hamburger}
          onClick={() => setIsOpen(o => !o)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className={[styles.bar, isOpen ? styles.barOpen1 : ''].join(' ')} />
          <span className={[styles.bar, isOpen ? styles.barOpen2 : ''].join(' ')} />
          <span className={[styles.bar, isOpen ? styles.barOpen3 : ''].join(' ')} />
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className={styles.mobileMenu}>
          <ul className={styles.mobileLinks}>
            {links.map(link => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={styles.mobileLink}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {rightContent && (
            <div className={styles.mobileRight}>{rightContent}</div>
          )}
        </div>
      )}
    </nav>
  );
};