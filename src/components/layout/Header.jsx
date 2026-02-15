import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { NAVIGATION } from '../../config/constants';
import { useTheme } from '../../contexts/ThemeContext';
import { FaSun, FaMoon } from 'react-icons/fa';
import styles from './Header.module.css';

const Header = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className={styles.brand}>Adarsh Gupta</div>

        <button
          className={styles.hamburger}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.hamburgerBox} />
        </button>

        <div className={`${styles.links} ${open ? styles.open : ''}`} role="menu">
          {NAVIGATION.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
              onClick={() => setOpen(false)}
              role="menuitem"
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <button
          className={styles.themeToggle}
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <FaMoon size={20} /> : <FaSun size={20} />}
        </button>
      </nav>
    </header>
  );
};

export default Header;
