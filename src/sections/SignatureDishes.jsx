
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";
import dishes from "../data/dishes";

export default function SignatureDishes({ language = "en" }) {
  const isMarathi = language === "mr";
  const featuredDishes = dishes.slice(0, 3);

  return (
    <section className="kb-section kb-signature" id="signature-dishes">
      <div className="kb-section-container">
        <ScrollReveal direction="up">
          <div className="kb-section-heading kb-heading-row">
            <div>
              <span className="kb-eyebrow">
                {isMarathi ? "आमचे खास पदार्थ" : "FROM OUR KITCHEN"}
              </span>
              <h2>
                {isMarathi ? "आमच्या खास चवी" : "Flavours Worth Coming Back For"}
              </h2>
              <p>
                {isMarathi
                  ? "कोकणच्या पारंपरिक चवींचा आस्वाद घ्या."
                  : "Discover traditional coastal favourites, prepared with authentic Konkan flavours."}
              </p>
            </div>

            <Link to="/menu" className="kb-text-link">
              {isMarathi ? "संपूर्ण मेनू पहा" : "View Full Menu"}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </ScrollReveal>

        <div className="kb-signature-grid">
          {featuredDishes.map((dish, index) => (
            <ScrollReveal key={dish.id || dish.name} direction="up" delay={index * 120}>
              <article className="kb-signature-card">
                <Link to="/menu" className="kb-signature-image-wrap">
                  <img
                    src={dish.image}
                    alt={isMarathi ? dish.nameMr || dish.name : dish.name}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.visibility = "hidden";
                    }}
                  />

                  {dish.isPopular && (
                    <span className="kb-popular-tag">
                      <Star size={12} fill="currentColor" />
                      {isMarathi ? "लोकप्रिय" : "POPULAR"}
                    </span>
                  )}

                  <span className="kb-signature-image-arrow">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>

                <div className="kb-signature-info">
                  <span className="kb-card-category">
                    {isMarathi
                      ? dish.categoryMr || "कोकणी खासियत"
                      : dish.category || "KONKAN SPECIAL"}
                  </span>

                  <h3>{isMarathi ? dish.nameMr || dish.name : dish.name}</h3>

                  <p>
                    {isMarathi
                      ? dish.descriptionMr || dish.description
                      : dish.description}
                  </p>

                  <div className="kb-signature-bottom">
                    <span className="kb-dish-price">
                      {dish.price
                        ? `₹${dish.price}`
                        : isMarathi
                          ? "किंमत विचारून घ्या"
                          : "Price on Enquiry"}
                    </span>

                    <Link to="/menu" className="kb-card-discover">
                      {isMarathi ? "पहा" : "Discover"}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="kb-signature-mobile-link">
          <Link to="/menu" className="kb-button kb-button-primary">
            {isMarathi ? "संपूर्ण मेनू पहा" : "Explore Full Menu"}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
