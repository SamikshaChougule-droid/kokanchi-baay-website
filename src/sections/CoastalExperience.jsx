
import { ArrowUpRight, Fish, CookingPot, GlassWater } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";

const experiences = [
  {
    number: "01",
    title: "Fresh Seafood",
    titleMr: "ताजे सीफूड",
    description: "Enjoy seafood favourites prepared with traditional coastal spices.",
    descriptionMr: "पारंपरिक कोकणी मसाल्यांसह तयार केलेल्या सीफूडचा आस्वाद घ्या.",
    image: "/images/fish-fry.jpg",
    icon: Fish,
    colour: "green",
  },
  {
    number: "02",
    title: "Traditional Recipes",
    titleMr: "पारंपरिक पाककृती",
    description: "Discover recipes inspired by the food culture of coastal Maharashtra.",
    descriptionMr: "महाराष्ट्राच्या किनारपट्टीवरील खाद्यसंस्कृतीतून प्रेरित पाककृती.",
    image: "/images/mutton-masala.jpg",
    icon: CookingPot,
    colour: "terracotta",
  },
  {
    number: "03",
    title: "Refreshing Drinks",
    titleMr: "ताजेतवाने पेये",
    description: "Refresh yourself with favourites like solkadhi and kokum sarbat.",
    descriptionMr: "सोलकढी आणि कोकम सरबत यांसारख्या पारंपरिक पेयांचा आनंद घ्या.",
    image: "/images/solkadhi.jpg",
    icon: GlassWater,
    colour: "orange",
  },
];

export default function CoastalExperience({ language = "en" }) {
  const isMarathi = language === "mr";

  return (
    <section className="kb-section kb-experience">
      <div className="kb-section-container">
        <ScrollReveal direction="up">
          <div className="kb-section-heading kb-heading-centered">
            <span className="kb-eyebrow">
              {isMarathi ? "कोकणचा अनुभव" : "THE KONKAN EXPERIENCE"}
            </span>
            <h2>
              {isMarathi ? "फक्त जेवण नाही, एक अनुभव" : "More Than Just A Meal"}
            </h2>
            <p>
              {isMarathi
                ? "पारंपरिक कोकणी खाद्यपदार्थांपासून ताज्या पेयांपर्यंत."
                : "Enjoy the comforting flavours of traditional Konkan food, from seafood to refreshing kokum drinks."}
            </p>
          </div>
        </ScrollReveal>

        <div className="kb-experience-grid">
          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <ScrollReveal key={item.number} direction="up" delay={index * 120}>
                <article className={`kb-experience-card kb-experience-${item.colour}`}>
                  <div className="kb-experience-image">
                    <img
                      src={item.image}
                      alt={isMarathi ? item.titleMr : item.title}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.visibility = "hidden";
                      }}
                    />
                    <span className="kb-experience-number">{item.number}</span>
                  </div>

                  <div className="kb-experience-content">
                    <span className="kb-experience-icon">
                      <Icon size={20} />
                    </span>

                    <h3>{isMarathi ? item.titleMr : item.title}</h3>
                    <p>{isMarathi ? item.descriptionMr : item.description}</p>

                    <Link to="/menu" className="kb-text-link">
                      {isMarathi ? "पदार्थ पहा" : "Explore Dishes"}
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
