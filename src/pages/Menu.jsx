
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Search,
  Phone,
  Utensils,
  Flame,
  Fish,
  Coffee,
  Leaf,
  ChefHat,
  X,
  Soup,
  Cookie,
} from "lucide-react";
import { restaurant } from "../data/restaurant.js";
import "../styles/menu.css";

const categories = [
  { id: "all", label: "All Items", icon: Utensils },
  { id: "thalis", label: "Thalis", icon: Utensils },
  { id: "fish", label: "Fish Fry & Curry", icon: Fish },
  { id: "chicken", label: "Chicken & Mutton", icon: Flame },
  { id: "egg", label: "Egg", icon: Utensils },
  { id: "rice", label: "Rice", icon: Soup },
  { id: "veg", label: "Veg Starters", icon: Leaf },
  { id: "nonveg", label: "Non-Veg Starters", icon: Fish },
  { id: "breakfast", label: "Breakfast", icon: Coffee },
  { id: "breads", label: "Breads", icon: Utensils },
  { id: "sweets", label: "Sweets", icon: Cookie },
  { id: "drinks", label: "Drinks", icon: Coffee },
];

const thalis = [
  {
    name: "Veg Thali",
    marathi: "शाकाहारी थाळी",
    price: "₹135",
    included: ["1 Bhaji", "Chapati", "Rice", "Dal", "Papad", "Sweet"],
    icon: Leaf,
  },
  {
    name: "Chicken Thali",
    marathi: "चिकन थाळी",
    price: "₹310",
    included: ["Chicken Curry", "Sukha Jawla", "Rice", "Koshimbir", "Solkadhi", "Bhakri / Chapati"],
    icon: Flame,
  },
  {
    name: "Mutton Thali",
    marathi: "मटण थाळी",
    price: "₹510",
    included: ["Mutton Curry", "Sukha Jawla", "Rice", "Koshimbir", "Solkadhi", "Bhakri / Chapati"],
    icon: Flame,
  },
  {
    name: "Prawns Thali",
    marathi: "कोळंबी थाळी",
    price: "₹450",
    included: ["Prawns Curry", "Sukha Jawla", "Rice", "Koshimbir", "Solkadhi", "Bhakri / Chapati"],
    icon: Fish,
  },
  {
    name: "Surmai Thali",
    marathi: "सुरमई थाळी",
    price: "₹480",
    priceNote: "APS",
    included: ["Surmai Fry", "Sukha Jawla", "Rice", "Koshimbir", "Solkadhi", "Bhakri / Chapati"],
    icon: Fish,
  },
  {
    name: "Pomfret Thali",
    marathi: "पापलेट थाळी",
    price: "₹475",
    priceNote: "APS",
    included: ["Fish Curry", "Pomfret Fry", "Sukha Jawla", "Rice", "Koshimbir", "Solkadhi", "Bhakri / Chapati"],
    icon: Fish,
  },
  {
    name: "Bombil Thali",
    marathi: "बोंबील थाळी",
    price: "₹330",
    included: ["Fish Curry", "Bombil Fry", "Sukha Jawla", "Rice", "Koshimbir", "Solkadhi", "Bhakri / Chapati"],
    icon: Fish,
  },
  {
    name: "Rawas Thali",
    marathi: "रावस थाळी",
    price: "₹550",
    priceNote: "APS",
    included: ["Fish Curry", "Rawas Fry", "Sukha Jawla", "Rice", "Koshimbir", "Solkadhi", "Bhakri / Chapati"],
    icon: Fish,
  },
  {
    name: "Egg Thali",
    marathi: "अंडा थाळी",
    price: "₹210",
    included: ["Egg Masala", "Sukha Jawla", "Rice", "Koshimbir", "Bhakri / Chapati"],
    icon: Utensils,
  },
];

const sections = [
  {
    id: "fish",
    title: "Fish Fry / Masala Curry",
    marathi: "फिश फ्राय / मसाला करी",
    subtitle: "Traditional coastal seafood favourites",
    icon: Fish,
    items: [
      { name: "Surmai Fry", marathi: "सुरमई फ्राय", price: "₹335 / APS", note: "Regular / Big" },
      { name: "Pomfret Fry", marathi: "पापलेट फ्राय", price: "₹360 / APS", note: "Regular / Big" },
      { name: "Bangda Fry", marathi: "बांगडा फ्राय", price: "₹260 / APS", note: "Regular / Big" },
      { name: "Rawas Fry", marathi: "रावस फ्राय", price: "₹390 / APS", note: "Regular / Big" },
      { name: "Bombil Fry", marathi: "बोंबील फ्राय", price: "₹245", note: "3 pieces" },
      { name: "Prawns Fry", marathi: "कोळंबी फ्राय", price: "₹310", note: "6–7 pieces" },
      { name: "Mushi Fry", marathi: "मुशी फ्राय", price: "₹299", note: "6–7 pieces" },
      { name: "Sukha Jawla", marathi: "सुका जवळा", price: "₹90", note: "150 gm" },
      { name: "Prawns Curry", marathi: "कोळंबी करी", price: "₹290" },
    ],
  },
  {
    id: "chicken",
    title: "Chicken & Mutton",
    marathi: "चिकन / मटन",
    subtitle: "Traditional favourites",
    icon: Flame,
    items: [
      { name: "Mutton Masala", marathi: "मटन मसाला", price: "₹410" },
      { name: "Chicken Masala", marathi: "चिकन मसाला", price: "₹230" },
      { name: "Chicken Vade", marathi: "चिकन वडे", price: "₹370" },
      { name: "Vajri", marathi: "वजरी", price: "₹310" },
    ],
  },
  {
    id: "egg",
    title: "Egg Specialities",
    marathi: "अंडा पदार्थ",
    subtitle: "Simple and delicious",
    icon: Utensils,
    items: [
      { name: "Egg Masala", marathi: "अंडा मसाला", price: "₹150" },
      { name: "Double Egg Bhurji", marathi: "डबल अंडा भुर्जी", price: "₹90" },
      { name: "Egg Omelette", marathi: "अंडा ऑम्लेट", price: "₹50" },
    ],
  },
  {
    id: "rice",
    title: "Rice",
    marathi: "भात",
    subtitle: "Rice preparations",
    icon: Soup,
    items: [
      { name: "Steamed Rice", marathi: "उकडलेला भात", price: "₹70" },
      { name: "Jeera Rice", marathi: "जिरा भात", price: "₹110" },
      { name: "Prawns Rice", marathi: "कोळंबी भात", price: "₹320" },
    ],
  },
  {
    id: "veg",
    title: "Vegetarian Starters",
    marathi: "व्हेज स्टार्टर",
    subtitle: "Vegetarian favourites",
    icon: Leaf,
    items: [
      { name: "Kothimbir Vadi", marathi: "कोथिंबीर वडी", price: "₹100" },
      { name: "Alu Vadi", marathi: "अळू वडी", price: "₹100" },
    ],
  },
  {
    id: "nonveg",
    title: "Non-Vegetarian Starters",
    marathi: "नॉन व्हेज स्टार्टर",
    subtitle: "Chicken and seafood starters",
    icon: Fish,
    items: [
      { name: "Chicken 65", marathi: "चिकन ६५", price: "₹240" },
      { name: "Fish Fingers", marathi: "फिश फिंगर्स", price: "₹299" },
      { name: "Crab Lolipop", marathi: "क्रॅब लॉलीपॉप", price: "₹310" },
    ],
  },
  {
    id: "breakfast",
    title: "Morning Breakfast",
    marathi: "सकाळचा नाश्ता",
    subtitle: "Start your day deliciously",
    icon: Coffee,
    items: [
      { name: "Tea", marathi: "चहा", price: "₹30" },
      { name: "Coffee", marathi: "कॉफी", price: "₹40" },
      { name: "Kanda Poha", marathi: "कांदे पोहे", price: "₹60" },
      { name: "Thalipeeth", marathi: "थालीपीठ", price: "₹70", note: "2 pieces" },
      { name: "Misal Pav", marathi: "मिसळ पाव", price: "₹90" },
      { name: "Ghavne", marathi: "घावणे", price: "₹60", note: "2 pieces" },
      { name: "Usal Pav", marathi: "उसळ पाव", price: "₹75" },
    ],
  },
  {
    id: "breads",
    title: "Breads",
    marathi: "चपाती / भाकरी",
    subtitle: "Perfect with every curry",
    icon: Utensils,
    items: [
      { name: "Chapati", marathi: "चपाती", price: "₹15" },
      { name: "Butter Chapati", marathi: "बटर चपाती", price: "₹25" },
      { name: "Bhakri", marathi: "भाकरी", price: "₹35" },
      { name: "Vade", marathi: "वडे", price: "₹120", note: "4 pieces" },
    ],
  },
  {
    id: "sweets",
    title: "Sweets",
    marathi: "गोड पदार्थ",
    subtitle: "A sweet ending",
    icon: Cookie,
    items: [
      { name: "Gulab Jamun", marathi: "गुलाबजाम", price: "₹20" },
      { name: "Modak", marathi: "मोदक", price: "₹55" },
    ],
  },
  {
    id: "drinks",
    title: "Drinks",
    marathi: "पेये",
    subtitle: "Refreshing beverages",
    icon: Coffee,
    items: [
      { name: "Solkadhi", marathi: "सोलकडी", price: "₹70" },
      { name: "Butter Milk", marathi: "ताक", price: "₹50" },
      { name: "Kokum Sarbat", marathi: "कोकम सरबत", price: "₹60" },
    ],
  },
];

function DishCard({ item, Icon }) {
  return (
    <article className="kb-food-card">
      <div className="kb-dish-icon">
        <Icon size={23} strokeWidth={1.6} />
      </div>

      <div className="kb-food-content">
        <div className="kb-food-title-row">
          <div>
            <h4>{item.name}</h4>
            <span className="kb-food-marathi">{item.marathi}</span>
          </div>
          <span className="kb-food-price">{item.price}</span>
        </div>

        {item.note && <span className="kb-food-note">{item.note}</span>}
      </div>
    </article>
  );
}

function ThaliCard({ item }) {
  const Icon = item.icon;

  return (
    <article className="kb-food-card kb-thali-food-card">
      <div className="kb-dish-icon kb-thali-icon">
        <Icon size={24} strokeWidth={1.6} />
      </div>

      <div className="kb-food-content">
        <div className="kb-food-title-row">
          <div>
            <h4>{item.name}</h4>
            <span className="kb-food-marathi">{item.marathi}</span>
          </div>

          <div className="kb-thali-price-wrap">
            <span className="kb-food-price">{item.price}</span>
            {item.priceNote && <small>{item.priceNote}</small>}
          </div>
        </div>

        <div className="kb-thali-includes">
          <strong>Thali includes</strong>
          <div className="kb-thali-tags">
            {item.included.map((food) => (
              <span key={food}>{food}</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const query = search.trim().toLowerCase();

  const visibleThalis = useMemo(() => {
    if (activeCategory !== "all" && activeCategory !== "thalis") return [];

    return thalis.filter((item) =>
      !query ||
      [item.name, item.marathi, ...item.included]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [activeCategory, query]);

  const visibleSections = useMemo(() => {
    return sections
      .filter((section) =>
        activeCategory === "all" || activeCategory === section.id
      )
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          !query ||
          [item.name, item.marathi, item.note || ""]
            .join(" ")
            .toLowerCase()
            .includes(query)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [activeCategory, query]);

  const noResults =
    visibleThalis.length === 0 && visibleSections.length === 0;

  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    restaurant.address
  )}`;

  return (
    <main className="kb-menu-page">
      <section className="kb-menu-top">
        <div className="kb-menu-top-inner">
          <Link to="/" className="kb-menu-back">
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <span className="kb-menu-eyebrow">
            <Utensils size={15} />
            KOKANCHI BAAY · AUTHENTIC KONKANI CUISINE
          </span>

          <h1>
            Discover Our <em>Menu.</em>
          </h1>

          <p>
            From traditional thalis and coastal seafood to
            delicious everyday favourites, explore our menu.
          </p>

          <div className="kb-menu-top-actions">
            <span className="kb-menu-rating">
              <span>★★★★★</span> 5.0/5 · 33 reviews
            </span>

            <a href={`tel:${restaurant.phoneLink}`}>
              <Phone size={15} /> Call Restaurant
            </a>
          </div>
        </div>
      </section>

      <section className="kb-menu-main">
        <div className="kb-menu-heading">
          <span className="kb-menu-kicker">STRAIGHT FROM OUR KITCHEN</span>
          <h2>Our Food <em>Menu</em></h2>
          <p>Explore every dish and find your favourite.</p>
        </div>

        <div className="kb-menu-search">
          <Search size={19} />
          <input
            type="search"
            placeholder="Search dishes in English or Marathi..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="kb-menu-filters">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.id}
                type="button"
                className={activeCategory === category.id ? "active" : ""}
                onClick={() => setActiveCategory(category.id)}
              >
                <Icon size={15} />
                {category.label}
              </button>
            );
          })}
        </div>

        {visibleThalis.length > 0 && (
          <section className="kb-menu-group">
            <div className="kb-menu-group-heading">
              <div className="kb-menu-group-title">
                <span className="kb-menu-group-icon">
                  <Utensils size={21} />
                </span>
                <div>
                  <span>थाळी · TRADITIONAL MEALS</span>
                  <h3>Special <em>Thalis</em></h3>
                  <p>Traditional meals with coastal flavours</p>
                </div>
              </div>

              <span className="kb-menu-count">
                {visibleThalis.length} items
              </span>
            </div>

            <div className="kb-food-grid">
              {visibleThalis.map((item) => (
                <ThaliCard key={item.name} item={item} />
              ))}
            </div>
          </section>
        )}

        {visibleSections.map((section) => {
          const Icon = section.icon;

          return (
            <section className="kb-menu-group" key={section.id}>
              <div className="kb-menu-group-heading">
                <div className="kb-menu-group-title">
                  <span className="kb-menu-group-icon">
                    <Icon size={21} />
                  </span>
                  <div>
                    <span>{section.marathi}</span>
                    <h3>{section.title}</h3>
                    <p>{section.subtitle}</p>
                  </div>
                </div>

                <span className="kb-menu-count">
                  {section.items.length} items
                </span>
              </div>

              <div className="kb-food-grid">
                {section.items.map((item) => (
                  <DishCard
                    key={item.name}
                    item={item}
                    Icon={Icon}
                  />
                ))}
              </div>
            </section>
          );
        })}

        {noResults && (
          <div className="kb-menu-empty">
            <Search size={35} />
            <h3>No dishes found</h3>
            <p>Try another search or select a different category.</p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
            >
              Show All Items
            </button>
          </div>
        )}
      </section>

      <section className="kb-menu-bottom">
        <div>
          <span>COME HUNGRY, LEAVE HAPPY</span>
          <h2>
            A little love.
            <br />
            <em>A lot of flavour.</em>
          </h2>
          <p>{restaurant.address}</p>
        </div>

        <div className="kb-menu-bottom-actions">
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="kb-menu-directions"
          >
            Get Directions <ArrowRight size={17} />
          </a>

          <a
            href={`tel:${restaurant.phoneLink}`}
            className="kb-menu-call"
          >
            <Phone size={16} /> Call Restaurant
          </a>
        </div>
      </section>
    </main>
  );
}
