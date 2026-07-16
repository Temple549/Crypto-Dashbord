"use client";

import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

import { NAVIGATION_ITEMS } from "../../constants/app.constants";
import { Logo } from "../common/Logo";
import { JSX } from "react/jsx-runtime";
import { ThemeToggle } from "../theme/ThemeToggle";


export function Header(): JSX.Element {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Logo />

        <div className="site-header__actions">
  <ThemeToggle />

  <button
    className="icon-button site-header__menu-button"
    type="button"
    aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
    aria-expanded={isMenuOpen}
    onClick={() => setIsMenuOpen((current) => !current)}
  >
    {isMenuOpen ? <FiX /> : <FiMenu />}
  </button>
</div>


        <nav
          className={`site-navigation ${
            isMenuOpen ? "site-navigation--open" : ""
          }`}
          aria-label="Main navigation"
        >
          {NAVIGATION_ITEMS.map((item) => (
            <a
              className="site-navigation__link"
              href={item.href}
              key={item.href}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
