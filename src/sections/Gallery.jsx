
import { useEffect, useState } from "react";
import { X, ArrowUpRight, Camera } from "lucide-react";
import ScrollReveal from "../components/ScrollReveal";

const galleryImages = [
  {
    src: "/images/pomfret-thali.jpg",
    title: "Signature Pomfret Thali",
    titleMr: "खास पापलेट थाळी",
    className: "kb-gallery-large",
  },
  {
    src: "/images/mutton-masala.jpg",
    title: "Mutton Masala",
    titleMr: "मटण मसाला",
  },
  {
    src: "/images/chicken-vade.jpg",
    title: "Chicken Vade",
    titleMr: "चिकन वडे",
  },
  {
    src: "/images/solkadhi.jpg",
    title: "Traditional Solkadhi",
    titleMr: "पारंपरिक सोलकढी",
  },
  {
    src: "/images/fish-fry.jpg",
    title: "Coastal Fish Fry",
    titleMr: "माशांची फ्राय",
  },
  {
    src: "/images/chicken-65.jpg",
    title: "Chicken 65",
    titleMr: "चिकन ६५",
  },
];

export default function Gallery({ language = "en" }) {
  const isMarathi = language === "mr";
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedImage(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  return (
    <section className="kb-section kb-gallery" id="gallery">
      <div className="kb-section-container">
        <ScrollReveal direction="up">
          <div className="kb-section-heading kb-heading-centered">
            <span className="kb-eyebrow">
              <Camera size={14} />
              {isMarathi ? "चवींची झलक" : "A FEAST FOR YOUR EYES"}
            </span>
            <h2>
              {isMarathi ? "आमच्या चवींची झलक" : "A Glimpse of Our Flavours"}
            </h2>
            <p>
              {isMarathi
                ? "कोकांची बायमधील पदार्थ आणि खास क्षण."
                : "Explore the dishes and moments that make Kokanchi Baay special."}
            </p>
          </div>
        </ScrollReveal>

        <div className="kb-gallery-grid">
          {galleryImages.map((item, index) => (
            <ScrollReveal key={item.src} direction="up" delay={index * 70}>
              <button
                type="button"
                className={`kb-gallery-item ${item.className || ""}`}
                onClick={() => setSelectedImage(item)}
                aria-label={`View ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={isMarathi ? item.titleMr : item.title}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.visibility = "hidden";
                  }}
                />
                <span className="kb-gallery-item-caption">
                  {isMarathi ? item.titleMr : item.title}
                  <ArrowUpRight size={17} />
                </span>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="kb-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={isMarathi ? "फोटो पहा" : "Image preview"}
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="kb-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image"
          >
            <X size={24} />
          </button>

          <img
            src={selectedImage.src}
            alt={isMarathi ? selectedImage.titleMr : selectedImage.title}
            onClick={(event) => event.stopPropagation()}
          />

          <p>{isMarathi ? selectedImage.titleMr : selectedImage.title}</p>
        </div>
      )}
    </section>
  );
}
