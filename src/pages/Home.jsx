
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Utensils,
} from "lucide-react";
import { restaurant } from "../data/restaurant.js";
import "../styles/home.css";

const dishes = [
  {
    name: "Chicken Thali",
    category: "CHICKEN SPECIAL",
    image: "/images/chicken-thali.png",
    description: "A satisfying meal with delicious traditional flavours.",
  },
  {
    name: "Mutton Masala",
    category: "MUTTON SPECIAL",
    image: "/images/Mutton%20Masala.png",
    description: "Rich, flavourful mutton masala prepared with traditional spices.",
  },
  {
    name: "Pomfret Thali",
    category: "SEAFOOD SPECIAL",
    image: "/images/pomfret-thali.png",
    description: "A coastal favourite for seafood lovers.",
  },
  {
    name: "Vade Thali",
    category: "KONKANI FAVOURITE",
    image: "/images/vade-thali.png",
    description: "A traditional combination full of flavour.",
  },
];

function DishCard({ dish }) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="kb-dish-card">
      <div className="kb-dish-image">
        {!imageError ? (
          <img
            src={dish.image}
            alt={dish.name}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="kb-image-fallback">
            <Utensils size={34} />
            <span>{dish.name}</span>
          </div>
        )}

        <span className="kb-dish-category">
          {dish.category}
        </span>
      </div>

      <div className="kb-dish-details">
        <h3>{dish.name}</h3>
        <p>{dish.description}</p>

        <Link to="/menu">
          Explore dish
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}

export default function Home() {
  const [seatingError, setSeatingError] = useState(false);

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    restaurant.address
  )}`;

  return (
    <main className="kb-home">

      {/* HERO */}
      <section className="kb-hero">
        <img
          className="kb-hero-image"
          src="/images/konkan-hero.png"
          alt="Traditional Konkani food"
        />

        <div className="kb-hero-shade" />

        <div className="kb-hero-inner">
          <div className="kb-hero-copy">
            <span className="kb-eyebrow">
              <span />
              AUTHENTIC KONKANI CUISINE
            </span>

            <h1>
              A Culinary
              <br />
              Journey of
              <br />
              <em>Konkan Flavours.</em>
            </h1>

            <p>
              From delicious chicken thalis to traditional Konkani
              meals and seafood favourites, discover the authentic
              taste of coastal Maharashtra at Kokanchi Baay.
            </p>

            <div className="kb-hero-actions">
              <Link
                to="/menu"
                className="kb-button kb-button-gold"
              >
                Explore Our Menu
                <ArrowRight size={18} />
              </Link>

              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="kb-button kb-button-outline"
              >
                <MapPin size={17} />
                Find Us
              </a>
            </div>

            <div className="kb-rating">
              <span className="kb-stars">★★★★★</span>
              <strong>5.0/5</strong>
              <span>33 reviews</span>
            </div>
          </div>
        </div>

        <div className="kb-hero-ribbon">
          <span>FRESH FLAVOURS</span>
          <i>✦</i>
          <span>TRADITIONAL RECIPES</span>
          <i>✦</i>
          <span>KONKANI HOSPITALITY</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="kb-intro">
        <div>
          <span className="kb-label">
            WELCOME TO KOKANCHI BAAY
          </span>
          <h2>Good food brings everyone together.</h2>
        </div>

        <p>
          Traditional Konkani flavours, delicious thalis and
          a welcoming place to enjoy a memorable meal.
        </p>
      </section>

      {/* FOOD COLLECTION */}
      <section className="kb-menu-preview" id="specialities">
        <div className="kb-section-title">
          <div>
            <span className="kb-label">
              MADE TO MAKE YOU HUNGRY
            </span>

            <h2>
              Our Delicious <em>Specialities</em>
            </h2>

            <p>Explore a selection of our food favourites.</p>
          </div>

          <Link to="/menu" className="kb-view-all">
            View Full Menu
            <ArrowRight size={17} />
          </Link>
        </div>

        <div className="kb-dish-grid">
          {dishes.map((dish) => (
            <DishCard key={dish.name} dish={dish} />
          ))}
        </div>
      </section>

      {/* RESTAURANT SEATING */}
      <section className="kb-restaurant" id="about">
        <div className="kb-restaurant-photo">
          {!seatingError ? (
            <img
              src="/images/Seating.png"
              alt="Kokanchi Baay restaurant seating"
              loading="lazy"
              onError={() => setSeatingError(true)}
            />
          ) : (
            <div className="kb-image-fallback">
              <Utensils size={40} />
              <span>Our Restaurant</span>
              <small>Check Seating.png filename</small>
            </div>
          )}
        </div>

        <div className="kb-restaurant-copy">
          <span className="kb-label">
            MORE THAN JUST FOOD
          </span>

          <h2>
            A place to
            <br />
            <em>eat, relax & enjoy.</em>
          </h2>

          <p>
            Enjoy traditional Konkani flavours in a welcoming
            restaurant atmosphere. Bring your family and friends
            and make every meal a memorable experience.
          </p>

          <div className="kb-feature-list">
            <span>♡ &nbsp; Welcoming atmosphere</span>
            <span>✦ &nbsp; Traditional food</span>
          </div>

          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="kb-button kb-button-green"
          >
            Visit Our Restaurant
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="kb-experience">
        <div className="kb-experience-heading">
          <span className="kb-label">
            THE KOKANCHI BAAY EXPERIENCE
          </span>

          <h2>
            Good food. <em>Beautiful memories.</em>
          </h2>
        </div>

        <div className="kb-experience-grid">
          <article>
            <span>✦</span>
            <h3>Authentic Flavours</h3>
            <p>
              Enjoy the familiar taste of traditional Konkani cuisine.
            </p>
          </article>

          <article>
            <span>♡</span>
            <h3>Something for Everyone</h3>
            <p>
              Explore chicken, traditional thalis and seafood favourites.
            </p>
          </article>

          <article>
            <span>✺</span>
            <h3>Good Memories</h3>
            <p>
              Share delicious meals with family and friends.
            </p>
          </article>
        </div>
      </section>

      {/* VISIT US */}
      <section className="kb-visit" id="contact">
        <div>
          <span className="kb-label">COME VISIT US</span>

          <h2>
            Your table at
            <br />
            <em>Kokanchi Baay</em> awaits.
          </h2>

          <p>{restaurant.address}</p>

          <div className="kb-hero-actions">
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="kb-button kb-button-gold"
            >
              <MapPin size={18} />
              Get Directions
            </a>

            <a
              href={`tel:${restaurant.phoneLink}`}
              className="kb-button kb-button-outline"
            >
              <Phone size={17} />
              Call Restaurant
            </a>
          </div>
        </div>

        <div className="kb-visit-art">
          <Utensils size={75} strokeWidth={1} />
          <strong>खाऊया!</strong>
          <small>LET'S EAT</small>
        </div>
      </section>
    </main>
  );
}
