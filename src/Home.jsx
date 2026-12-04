
import React, { useState } from "react";
import "./Home.css";

const images = {
  hero: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=2200&q=90",
  chicken: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1000&q=85",
  fish: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=85",
  thali: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1000&q=85",
  breakfast: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1000&q=85",
  mutton: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=85",
  kitchen: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
};

const translations = {
  en: {
    home: "Home",
    menu: "Our Menu",
    story: "Our Story",
    visit: "Find Us",
    call: "Call Us",
    kicker: "A TASTE OF THE KONKAN COAST",
    hero1: "Where every",
    hero2: "meal feels",
    hero3: "like home.",
    description:
      "Discover the warmth of authentic Konkani cooking, traditional Maharashtrian flavours and food made with love.",
    explore: "Explore Our Menu",
    heritage: "OUR HERITAGE",
    kitchenTitle: "From our kitchen.",
    kitchenDesc: "A little taste of the food and traditions we love.",
    first: "01 / SIGNATURE SPECIAL",
    firstTitle: "Konkani Chicken Vade",
    second: "02 / COASTAL FAVOURITE",
    secondTitle: "Flavours from the coast.",
    third: "03 / TRADITIONAL THALI",
    thirdTitle: "A meal worth slowing down for.",
    fourth: "04 / LOCAL BREAKFAST",
    fourthTitle: "Start the day the local way.",
    signature: "OUR SPECIALITIES",
    signatureTitle: "Made with tradition.",
    signatureDesc: "Authentic flavours, generous portions and recipes inspired by the Konkan.",
    chicken: "Chicken Vade",
    fish: "Pomfret Thali",
    veg: "Vegetarian Thali",
    mutton: "Mutton Masala",
    discover: "Discover More",
    about: "OUR STORY",
    aboutTitle: "Rooted in the Konkan. Served with love.",
    aboutDesc:
      "Kokanchi Baay celebrates the rich culinary traditions of coastal Maharashtra. From comforting home-style meals to beloved Konkani specialities, every dish brings together familiar flavours and the spirit of our coast.",
    aboutButton: "Explore Our Menu",
    visitTitle: "Come visit us.",
    visitDesc: "Good food tastes even better when shared.",
    location: "OUR LOCATION",
    address: "Shop No. 6, Omkar Signet Tower, Western Express Highway, Shantaram Talao, Malad East, Mumbai.",
    phone: "CALL US",
    hours: "OPENING HOURS",
    hoursDesc: "Please contact us for today's timings.",
    directions: "Get Directions",
    footer: "Good food. Good memories.",
    copyright: "Kokanchi Baay. All rights reserved.",
  },

  mr: {
    home: "मुख्यपृष्ठ",
    menu: "आमचा मेनू",
    story: "आमची गोष्ट",
    visit: "आमचा पत्ता",
    call: "फोन करा",
    kicker: "कोकण किनारपट्टीची अस्सल चव",
    hero1: "प्रत्येक घासात",
    hero2: "घरची चव,",
    hero3: "मनापासून.",
    description:
      "अस्सल कोकणी पदार्थ, पारंपरिक महाराष्ट्रीयन चवी आणि प्रेमाने बनवलेले जेवण.",
    explore: "मेनू पहा",
    heritage: "आमचा वारसा",
    kitchenTitle: "आमच्या स्वयंपाकघरातून.",
    kitchenDesc: "आमच्या आवडीच्या पारंपरिक चवींची एक झलक.",
    first: "०१ / खास पदार्थ",
    firstTitle: "कोकणी चिकन वडे",
    second: "०२ / समुद्रकिनाऱ्याची चव",
    secondTitle: "कोकणातील अस्सल चव.",
    third: "०३ / पारंपरिक थाळी",
    thirdTitle: "मनसोक्त जेवणाचा आनंद.",
    fourth: "०४ / सकाळचा नाश्ता",
    fourthTitle: "दिवसाची सुरुवात पारंपरिक पद्धतीने.",
    signature: "आमचे खास पदार्थ",
    signatureTitle: "परंपरेतून आलेली चव.",
    signatureDesc: "कोकणातील पारंपरिक पाककृती आणि मनापासून बनवलेले पदार्थ.",
    chicken: "चिकन वडे",
    fish: "पापलेट थाळी",
    veg: "शाकाहारी थाळी",
    mutton: "मटण मसाला",
    discover: "अधिक पहा",
    about: "आमची गोष्ट",
    aboutTitle: "कोकणची माती. प्रेमाने वाढलेले जेवण.",
    aboutDesc:
      "कोकांची बाय येथे आम्ही महाराष्ट्राच्या किनारपट्टीवरील खाद्यपरंपरेचा सन्मान करतो. घरगुती चवींपासून अस्सल कोकणी पदार्थांपर्यंत प्रत्येक पदार्थात आपल्या कोकणाचा स्वाद आहे.",
    aboutButton: "मेनू पहा",
    visitTitle: "आम्हाला भेट द्या.",
    visitDesc: "चांगल्या जेवणाचा आनंद आपल्या माणसांसोबत घ्या.",
    location: "आमचा पत्ता",
    address: "शॉप नं. ६, ओंकार सिग्नेट टॉवर, वेस्टर्न एक्सप्रेस हायवे, शांतराम तलाव, मालाड पूर्व, मुंबई.",
    phone: "फोन नंबर",
    hours: "वेळ",
    hoursDesc: "आजच्या वेळेसाठी कृपया फोन करा.",
    directions: "मार्ग पहा",
    footer: "चांगले जेवण. सुंदर आठवणी.",
    copyright: "कोकांची बाय. सर्व हक्क राखीव.",
  },
};

const dishes = [
  { key: "chicken", image: images.chicken, number: "01", tag: "KONKANI SPECIAL" },
  { key: "fish", image: images.fish, number: "02", tag: "COASTAL FAVOURITE" },
  { key: "veg", image: images.thali, number: "03", tag: "TRADITIONAL" },
  { key: "mutton", image: images.mutton, number: "04", tag: "HOUSE SPECIAL" },
];

function Ornament({ light = false }) {
  return (
    <div className={`ornament-line ${light ? "light" : ""}`}>
      <span />
      ✳
      <span />
    </div>
  );
}

function Header({ language, setLanguage, t }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="kb-header">
      <a href="#home" className="kb-brand">
        <span className="kb-logo">को</span>
        <span className="kb-brand-copy">
          <strong>Kokanchi Baay</strong>
          <small>कोकणची बाय · KONKAN COASTAL KITCHEN</small>
        </span>
      </a>

      <nav className={`kb-nav ${open ? "show" : ""}`}>
        <a href="#home" onClick={() => setOpen(false)}>{t.home}</a>
        <a href="#menu" onClick={() => setOpen(false)}>{t.menu}</a>
        <a href="#story" onClick={() => setOpen(false)}>{t.story}</a>
        <a href="#visit" onClick={() => setOpen(false)}>{t.visit}</a>
      </nav>

      <div className="kb-actions">
        <button
          className="kb-language"
          onClick={() => setLanguage(language === "en" ? "mr" : "en")}
        >
          {language === "en" ? "मराठी" : "English"} <span>⌄</span>
        </button>

        <a className="kb-call" href="tel:08850190576">
          <span>↗</span> {t.call}
        </a>

        <button
          className="kb-hamburger"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

function Hero({ t }) {
  return (
    <section className="kb-hero" id="home">
      <img className="kb-hero-image" src={images.hero} alt="Konkani coastal chicken curry" />
      <div className="kb-hero-overlay" />
      <div className="kb-hero-pattern" />

      <div className="kb-hero-content">
        <p className="kb-eyebrow">
          <span /> {t.kicker} <span />
        </p>

        <h1>
          {t.hero1}
          <br />
          {t.hero2}
          <br />
          {t.hero3}
        </h1>

        <Ornament light />

        <p className="kb-hero-description">{t.description}</p>

        <div className="kb-hero-buttons">
          <a href="#menu" className="kb-primary-button">
            {t.explore} <span>↗</span>
          </a>
          <a href="#story" className="kb-secondary-button">
            {t.story} ↓
          </a>
        </div>
      </div>

      <div className="kb-round-stamp">
        <span>✳</span>
        <strong>कोकण</strong>
        <b>KONKAN</b>
        <small>FOOD & HOSPITALITY</small>
      </div>

      <div className="kb-hero-bottom">
        <span>19°11' N · MALAD EAST, MUMBAI</span>
        <span>SCROLL TO DISCOVER ↓</span>
      </div>
    </section>
  );
}

function Kitchen({ t }) {
  const kitchenItems = [
    { label: t.first, title: t.firstTitle, image: images.chicken, large: true },
    { label: t.second, title: t.secondTitle, image: images.fish },
    { label: t.third, title: t.thirdTitle, image: images.thali },
  ];

  return (
    <section className="kb-kitchen" id="kitchen">
      <div className="kb-section-heading">
        <div>
          <p className="kb-section-eyebrow">{t.heritage}</p>
          <h2>{t.kitchenTitle}<span>.</span></h2>
          <p className="kb-section-description">{t.kitchenDesc}</p>
        </div>
        <a href="#menu" className="kb-outline-button">
          {t.explore} ↗
        </a>
      </div>

      <div className="kb-kitchen-grid">
        {kitchenItems.map((item, index) => (
          <a
            href="#menu"
            className={`kb-kitchen-card ${item.large ? "large" : ""}`}
            key={index}
          >
            <img src={item.image} alt={item.title} loading="lazy" />
            <div className="kb-image-shade" />
            <div className="kb-kitchen-caption">
              <span>{item.label}</span>
              <h3>{item.title}</h3>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Specialities({ t }) {
  return (
    <section className="kb-specialities">
      <div className="kb-section-heading centered">
        <div>
          <p className="kb-section-eyebrow">{t.signature}</p>
          <h2>{t.signatureTitle}<span>.</span></h2>
          <p className="kb-section-description">{t.signatureDesc}</p>
        </div>
      </div>

      <div className="kb-special-grid">
        {dishes.map((dish) => (
          <a className="kb-special-card" href="#menu" key={dish.key}>
            <div className="kb-special-image">
              <img src={dish.image} alt={t[dish.key]} loading="lazy" />
              <span>{dish.number}</span>
            </div>
            <div className="kb-special-info">
              <small>{dish.tag}</small>
              <h3>{t[dish.key]}</h3>
              <span className="kb-discover">{t.discover} ↗</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

function Story({ t }) {
  return (
    <section className="kb-story" id="story">
      <div className="kb-story-image">
        <img src={images.kitchen} alt="Traditional Indian cooking ingredients" loading="lazy" />
        <span className="kb-story-photo-label">A LITTLE TASTE OF THE KONKAN</span>
      </div>

      <div className="kb-story-content">
        <p className="kb-section-eyebrow">{t.about}</p>
        <h2>{t.aboutTitle}</h2>
        <Ornament light />
        <p>{t.aboutDesc}</p>
        <a href="#menu" className="kb-story-button">{t.aboutButton} ↗</a>
      </div>
    </section>
  );
}

function Visit({ t }) {
  return (
    <section className="kb-visit" id="visit">
      <div className="kb-section-heading centered">
        <div>
          <p className="kb-section-eyebrow">{t.visit}</p>
          <h2>{t.visitTitle}<span>.</span></h2>
          <p className="kb-section-description">{t.visitDesc}</p>
        </div>
      </div>

      <div className="kb-visit-grid">
        <div className="kb-visit-card">
          <span className="kb-visit-icon">⌖</span>
          <div>
            <small>{t.location}</small>
            <p>{t.address}</p>
          </div>
        </div>

        <a className="kb-visit-card" href="tel:08850190576">
          <span className="kb-visit-icon">☎</span>
          <div>
            <small>{t.phone}</small>
            <p>088501 90576</p>
          </div>
          <span className="kb-visit-arrow">↗</span>
        </a>

        <div className="kb-visit-card">
          <span className="kb-visit-icon">◷</span>
          <div>
            <small>{t.hours}</small>
            <p>{t.hoursDesc}</p>
          </div>
        </div>

        <a
          className="kb-visit-card"
          href="https://www.google.com/maps/search/?api=1&query=Kokanchi+Baay+Omkar+Signet+Malad+East+Mumbai"
          target="_blank"
          rel="noreferrer"
        >
          <span className="kb-visit-icon">↗</span>
          <div>
            <small>{t.directions}</small>
            <p>Malad East, Mumbai</p>
          </div>
          <span className="kb-visit-arrow">↗</span>
        </a>
      </div>
    </section>
  );
}

function Footer({ t }) {
  return (
    <footer className="kb-footer">
      <a href="#home" className="kb-brand kb-footer-brand">
        <span className="kb-logo">को</span>
        <span className="kb-brand-copy">
          <strong>Kokanchi Baay</strong>
          <small>KONKAN COASTAL KITCHEN</small>
        </span>
      </a>

      <p>{t.footer}</p>

      <div className="kb-footer-bottom">
        <span>© {new Date().getFullYear()} {t.copyright}</span>
        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

export default function Home() {
  const [language, setLanguage] = useState("en");
  const t = translations[language];

  return (
    <div className={`kokanchi-home ${language === "mr" ? "kb-marathi" : ""}`}>
      <Header language={language} setLanguage={setLanguage} t={t} />
      <Hero t={t} />
      <div className="kb-intro-strip">
        <Ornament />
        <p>Traditional flavours. Coastal soul. A taste of home.</p>
      </div>
      <Kitchen t={t} />
      <Specialities t={t} />
      <Story t={t} />
      <Visit t={t} />
      <Footer t={t} />
    </div>
  );
}
