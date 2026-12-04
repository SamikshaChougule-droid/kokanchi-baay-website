
import { useState } from "react";
import { ArrowUpRight, Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function DishCard({
  name,
  description,
  image,
  featured = false,
}) {
  const [imageError, setImageError] = useState(false);
  const [liked, setLiked] = useState(false);

  return (
    <article className={`kb-dish-card kb-dish-card-new ${featured ? "is-featured" : ""}`}>
      <div className="kb-dish-image kb-dish-image-new">
        {!imageError && image ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="kb-dish-image-placeholder">
            <span>🍽️</span>
            <strong>{name}</strong>
            <small>Add your food photograph</small>
          </div>
        )}

        <button
          type="button"
          className={`kb-dish-like ${liked ? "is-liked" : ""}`}
          onClick={() => setLiked((value) => !value)}
          aria-label={liked ? "Unlike this dish" : "Like this dish"}
          aria-pressed={liked}
        >
          <Heart size={19} fill={liked ? "currentColor" : "none"} />
        </button>

        {featured && (
          <span className="kb-dish-badge">
            ✨ Customer Favourite
          </span>
        )}
      </div>

      <div className="kb-dish-content kb-dish-content-new">
        <span className="kb-dish-category">KONKANI SPECIAL</span>

        <div className="kb-dish-heading">
          <h3>{name}</h3>
        </div>

        <p>{description}</p>

        <Link
          to="/menu"
          className="kb-dish-link"
          aria-label={`Explore the menu for ${name}`}
        >
          Explore Menu <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  );
}
