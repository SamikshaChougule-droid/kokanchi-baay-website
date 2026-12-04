
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import FoodCard from "./DishCard";

const FoodCarousel = ({
  dishes = [],
  language = "en",
  interval = 3500,
  visibleItems = 3,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = dishes.length;

  useEffect(() => {
    setActiveIndex(0);
  }, [total]);

  useEffect(() => {
    if (total <= 1 || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total);
    }, Math.max(interval, 1500));

    return () => window.clearInterval(timer);
  }, [total, interval, isPaused]);

  if (!total) {
    return (
      <div className="kb-carousel-empty">
        {language === "mr"
          ? "पदार्थ लवकरच उपलब्ध होतील."
          : "Our delicious dishes will be displayed here soon."}
      </div>
    );
  }

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + total) % total);
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % total);
  };

  const getVisibleDishes = () => {
    const count = Math.min(Math.max(1, visibleItems), total);

    return Array.from({ length: count }, (_, index) => {
      const dishIndex = (activeIndex + index) % total;
      return {
        dish: dishes[dishIndex],
        key: dishes[dishIndex].id || dishes[dishIndex].name || dishIndex,
        index: dishIndex,
      };
    });
  };

  return (
    <section
      className="kb-food-carousel"
      aria-label={language === "mr" ? "विशेष पदार्थ" : "Featured dishes"}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
    >
      <div className="kb-carousel-track">
        {getVisibleDishes().map(({ dish, key, index }) => (
          <div className="kb-carousel-slide" key={`${key}-${index}`}>
            <FoodCard
              dish={dish}
              language={language}
              featured={index === activeIndex}
            />
          </div>
        ))}
      </div>

      <div className="kb-carousel-controls">
        <div className="kb-carousel-indicators">
          {dishes.map((dish, index) => (
            <button
              key={dish.id || dish.name || index}
              type="button"
              className={`kb-carousel-indicator ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show dish ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
            />
          ))}
        </div>

        <div className="kb-carousel-buttons">
          <button
            type="button"
            className="kb-carousel-control"
            onClick={goToPrevious}
            aria-label="Previous dish"
          >
            <ChevronLeft size={21} />
          </button>

          <button
            type="button"
            className="kb-carousel-control kb-carousel-play"
            onClick={() => setIsPaused((previous) => !previous)}
            aria-label={isPaused ? "Play carousel" : "Pause carousel"}
          >
            {isPaused ? <Play size={17} /> : <Pause size={17} />}
          </button>

          <button
            type="button"
            className="kb-carousel-control"
            onClick={goToNext}
            aria-label="Next dish"
          >
            <ChevronRight size={21} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FoodCarousel;
