
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Utensils,
  Leaf,
  Star,
} from "lucide-react";

import ScrollReveal from "../components/ScrollReveal";
import translations from "../data/translations";

const Hero = ({ language = "en" }) => {
  const t = translations[language] || translations.en;
  const [imageSrc, setImageSrc] = useState("/images/konkan-hero.jpg");
  const [imageFailed, setImageFailed] = useState(false);

  const handleImageError = () => {
    if (imageSrc === "/images/konkan-hero.jpg") {
      setImageSrc("/images/pomfret-thali.jpg");
    } else {
      setImageFailed(true);
    }
  };

  return (
    <section className="kb-hero">
      <div className="kb-hero-decoration kb-hero-decoration-one" />
      <div className="kb-hero-decoration kb-hero-decoration-two" />

      <div className="kb-hero-container">
        {/* LEFT CONTENT */}
        <div className="kb-hero-content">
          <ScrollReveal direction="up" delay={100}>
            <div className="kb-hero-eyebrow">
              <span className="kb-hero-eyebrow-icon">
                <Leaf size={16} />
              </span>
              <span>{t.heroEyebrow}</span>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={200}>
            <h1 className="kb-hero-title">
              {t.heroTitle}
              <span className="kb-hero-title-highlight">
                {t.heroTitleHighlight}
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={300}>
            <p className="kb-hero-description">
              {t.heroDescription}
            </p>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={400}>
            <div className="kb-hero-actions">
              <Link to="/menu" className="kb-hero-primary-button">
                {t.heroPrimaryButton}
                <ArrowRight size={18} />
              </Link>

              <a href="#about" className="kb-hero-secondary-button">
                {t.heroSecondaryButton}
                <ArrowUpRight size={18} />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={500}>
            <div className="kb-hero-highlights">
              <div className="kb-hero-highlight-item">
                <span className="kb-hero-highlight-icon">
                  <Utensils size={18} />
                </span>
                <span>
                  {language === "mr"
                    ? "पारंपरिक पदार्थ"
                    : "Traditional Food"}
                </span>
              </div>

              <span className="kb-hero-highlight-divider" />

              <div className="kb-hero-highlight-item">
                <span className="kb-hero-highlight-icon">
                  <Star size={18} />
                </span>
                <span>
                  {language === "mr"
                    ? "कोकणची अस्सल चव"
                    : "Authentic Konkan Taste"}
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* RIGHT FOOD IMAGE */}
        <div className="kb-hero-visual">
          <ScrollReveal direction="zoom" delay={250}>
            <div className="kb-hero-image-frame">
              {!imageFailed ? (
                <img
                  src={imageSrc}
                  alt="Traditional Konkan food served at Kokanchi Baay"
                  className="kb-hero-image"
                  fetchPriority="high"
                  onError={handleImageError}
                />
              ) : (
                <div className="kb-hero-image-fallback">
                  <Utensils size={45} />
                  <span>Kokanchi Baay</span>
                  <small>
                    Add your food photographs to public/images
                  </small>
                </div>
              )}

              <div className="kb-hero-image-overlay" />

              <div className="kb-hero-image-caption">
                <span className="kb-hero-caption-label">
                  {language === "mr"
                    ? "कोकणची खासियत"
                    : "A KONKAN SPECIALITY"}
                </span>

                <span className="kb-hero-caption-title">
                  {language === "mr"
                    ? "प्रत्येक घासात परंपरा"
                    : "Tradition in Every Bite"}
                </span>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={550}>
            <div className="kb-hero-floating-card">
              <div className="kb-hero-floating-icon">
                <Leaf size={21} />
              </div>

              <div>
                <strong>
                  {language === "mr"
                    ? "अस्सल कोकणी चव"
                    : "Authentic Flavours"}
                </strong>
                <span>
                  {language === "mr"
                    ? "परंपरेतून आलेली"
                    : "Inspired by Tradition"}
                </span>
              </div>
            </div>
          </ScrollReveal>

          <div className="kb-hero-stamp" aria-hidden="true">
            <span>KONKAN</span>
            <Utensils size={19} />
            <span>FOOD</span>
          </div>
        </div>
      </div>

      <a href="#signature-dishes" className="kb-hero-scroll">
        <span>
          {language === "mr" ? "पुढे पहा" : "SCROLL TO EXPLORE"}
        </span>
        <span className="kb-hero-scroll-line" />
      </a>
    </section>
  );
};

export default Hero;
