
import { Instagram, MapPin, Phone, ArrowUpRight, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { restaurant } from "../data/restaurant.js";

export default function Footer() {
  return (
    <footer className="kb-footer">
      <div className="kb-footer-main">
        <div className="kb-footer-brand">
          <Link to="/" className="kb-footer-logo">
            <span className="kb-footer-mark">KB</span>
            <span>
              <strong>Kokanchi Baay</strong>
              <small>Authentic Konkani Flavours</small>
            </span>
          </Link>

          <p>
            Bringing the authentic taste of Konkani cuisine to your table.
            Fresh flavours, traditional recipes and food made with care.
          </p>

          <a
            href="https://www.instagram.com/kokan_chi_baay/"
            target="_blank"
            rel="noreferrer"
            className="kb-footer-social"
          >
            <Instagram size={17} />
            Follow us on Instagram
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="kb-footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/menu">Our Menu</Link>
          <a href="/#about">About Us</a>
          <a href="/#contact">Contact</a>
        </div>

        <div className="kb-footer-contact">
          <h3>Visit Us</h3>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              restaurant.address
            )}`}
            target="_blank"
            rel="noreferrer"
          >
            <MapPin size={17} />
            <span>{restaurant.address}</span>
          </a>

          <a href={`tel:${restaurant.phoneLink}`}>
            <Phone size={17} />
            <span>{restaurant.phone}</span>
          </a>
        </div>
      </div>

      <div className="kb-footer-bottom">
        <span>© {new Date().getFullYear()} Kokanchi Baay. All rights reserved.</span>
        <span>
          Made with <Heart size={13} fill="currentColor" /> and Konkani flavours.
        </span>
      </div>
    </footer>
  );
}
