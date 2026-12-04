
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CookingPot,
  Heart,
  Leaf,
  Utensils,
} from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

export default function AboutSection({ language = "en" }) {
  const isMarathi = language === "mr";

  return (
    <section className="kb-section kb-about" id="about">
      <div className="kb-about-container">
        <ScrollReveal direction="left">
          <div className="kb-about-visual">
            <img
              src="/images/konkan-story.jpg"
              alt="Traditional Konkan cuisine and coastal food"
              loading="lazy"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = "/images/konkan-hero.jpg";
              }}
            />

            <div className="kb-about-image-label">
              <span>{isMarathi ? "कोकणची परंपरा" : "OUR HERITAGE"}</span>
              <strong>
                {isMarathi ? "प्रत्येक घासात प्रेम" : "A Little Konkan in Every Bite"}
              </strong>
            </div>

            <div className="kb-about-round-mark">
              <Leaf size={22} />
              <span>{isMarathi ? "अस्सल" : "AUTHENTIC"}</span>
              <span>{isMarathi ? "कोकण" : "KONKAN"}</span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={150}>
          <div className="kb-about-content">
            <span className="kb-eyebrow">
              {isMarathi ? "आमची गोष्ट" : "OUR STORY"}
            </span>

            <h2>
              {isMarathi ? (
                <>
                  प्रेमाने वाढलेली
                  <span> कोकणची परंपरा</span>
                </>
              ) : (
                <>
                  Tradition Served
                  <span> With Love</span>
                </>
              )}
            </h2>

            <p>
              {isMarathi
                ? "कोकांची बाय येथे कोकण किनारपट्टीवरील खाद्यसंस्कृती, पारंपरिक पाककृती आणि अस्सल चवींचा अनुभव मिळतो."
                : "Kokanchi Baay celebrates the food, flavours and traditions of the Konkan coast. Every dish brings a little taste of coastal Maharashtra to your table."}
            </p>

            <div className="kb-about-features">
              <div className="kb-about-feature">
                <span><CookingPot size={19} /></span>
                <div>
                  <strong>{isMarathi ? "पारंपरिक पाककृती" : "Traditional Recipes"}</strong>
                  <small>{isMarathi ? "कोकणच्या खाद्यसंस्कृतीतून" : "Inspired by coastal heritage"}</small>
                </div>
              </div>

              <div className="kb-about-feature">
                <span><Leaf size={19} /></span>
                <div>
                  <strong>{isMarathi ? "अस्सल चव" : "Authentic Flavours"}</strong>
                  <small>{isMarathi ? "कोकणची खासियत" : "A taste of coastal Konkan"}</small>
                </div>
              </div>

              <div className="kb-about-feature">
                <span><Heart size={19} /></span>
                <div>
                  <strong>{isMarathi ? "प्रेमाने बनवलेले" : "Made with Care"}</strong>
                  <small>{isMarathi ? "प्रत्येक पदार्थात आपुलकी" : "A little taste of home"}</small>
                </div>
              </div>

              <div className="kb-about-feature">
                <span><Utensils size={19} /></span>
                <div>
                  <strong>{isMarathi ? "कोकणी खाद्यसंस्कृती" : "Konkan Food Culture"}</strong>
                  <small>{isMarathi ? "परंपरेचा स्वाद" : "Tradition on every plate"}</small>
                </div>
              </div>
            </div>

            <Link to="/menu" className="kb-button kb-button-green">
              {isMarathi ? "मेनू पहा" : "Discover Our Menu"}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
