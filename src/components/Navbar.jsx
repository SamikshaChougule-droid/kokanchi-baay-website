
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";
import { restaurant } from "../data/restaurant.js";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Our Menu", to: "/menu" },
    { label: "About Us", to: "/#about" },
    { label: "Contact", to: "/#contact" },
  ];

  const isCurrentPage = (path) => {
    if (path === "/") return location.pathname === "/";
    if (path === "/menu") return location.pathname === "/menu";
    return false;
  };

  return (
    <header className="kb-navbar">
      <div className="kb-navbar-inner">

        {/* BRAND */}
        <Link
          to="/"
          className="kb-brand"
          onClick={closeMenu}
          aria-label="Kokanchi Baay homepage"
        >
          <span className="kb-brand-mark">KB</span>

          <span className="kb-brand-text">
            <strong>Kokanchi Baay</strong>
            <small>Authentic Konkani Flavours</small>
          </span>
        </Link>

        {/* MOBILE MENU BACKDROP */}
        {menuOpen && (
          <button
            type="button"
            className="kb-menu-backdrop"
            aria-label="Close navigation"
            onClick={closeMenu}
          />
        )}

        {/* NAVIGATION */}
        <nav
          className={`kb-nav-links ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === "/"}
              className={() =>
                `kb-nav-link ${
                  isCurrentPage(link.to) ? "active" : ""
                }`
              }
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}

          <a
            className="kb-nav-call"
            href={`tel:${restaurant.phoneLink}`}
            onClick={closeMenu}
          >
            <Phone size={17} strokeWidth={2} />
            <span>Call Us</span>
            <ArrowUpRight
              className="kb-call-arrow"
              size={14}
            />
          </a>
        </nav>

        {/* MOBILE TOGGLE */}
        <button
          type="button"
          className="kb-menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={25} />
          ) : (
            <Menu size={25} />
          )}
        </button>

      </div>
    </header>
  );
}
