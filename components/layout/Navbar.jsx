"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Container from "../ui/Container";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Girls", href: "/girls" },
  { label: "Boys", href: "/boys" },
  { label: "Archive", href: "/archive" },
  { label: "Credits", href: "/credits" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="site-header">
      <Container>
        <div className="navbar-inner">
          {/* Brand */}
          <Link href="/" className="brand" onClick={closeMenu}>
            <span className="brand-mark">1A</span>

            <span className="brand-text">
              <span className="brand-name">TI 1A</span>
              <span className="brand-caption">
                Our class, our stories
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="nav-links" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${
                  link.label === "Credits"
                    ? "nav-link-accent"
                    : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="mobile-menu-button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`nav-link ${
                  link.label === "Credits"
                    ? "nav-link-accent"
                    : ""
                }`}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </Container>
    </header>
  );
}
