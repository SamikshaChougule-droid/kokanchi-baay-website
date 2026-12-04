
const menu = [
  // =========================================
  // SIGNATURE THALIS
  // =========================================
  {
    id: "pomfret-thali",
    name: "Pomfret Thali",
    nameMr: "पापलेट थाळी",
    category: "Thalis",
    categoryMr: "थाळी",
    description:
      "Fish curry, pomfret fry, sukka jawala, rice, koshimbir, solkadhi and bhakri or chapati.",
    descriptionMr:
      "माशांचे कालवण, पापलेट फ्राय, सुकी जवळा, भात, कोशिंबीर, सोलकढी आणि भाकरी किंवा चपाती.",
    ingredients: [
      "Fish Curry",
      "Pomfret Fry",
      "Sukka Jawala",
      "Rice",
      "Koshimbir",
      "Solkadhi",
      "Bhakri / Chapati",
    ],
    image: "/images/pomfret-thali.jpg",
    price: null,
    isVeg: false,
    isPopular: true,
  },

  {
    id: "veg-thali",
    name: "Veg Thali",
    nameMr: "व्हेज थाळी",
    category: "Thalis",
    categoryMr: "थाळी",
    description:
      "One bhaji, one chapati, rice, dal, papad and one sweet.",
    descriptionMr:
      "एक भाजी, एक चपाती, भात, वरण, पापड आणि एक गोड पदार्थ.",
    ingredients: [
      "1 Bhaji",
      "1 Chapati",
      "Rice",
      "Dal",
      "Papad",
      "1 Sweet",
    ],
    image: "/images/veg-thali.jpg",
    price: null,
    isVeg: true,
    isPopular: true,
  },

  // =========================================
  // CHICKEN AND MUTTON
  // =========================================
  {
    id: "mutton-masala",
    name: "Mutton Masala",
    nameMr: "मटण मसाला",
    category: "Chicken & Mutton",
    categoryMr: "चिकन आणि मटण",
    description: "Traditional spicy mutton masala.",
    descriptionMr: "पारंपरिक मसाल्यातील चविष्ट मटण मसाला.",
    image: "/images/mutton-masala.jpg",
    price: 410,
    isVeg: false,
  },

  {
    id: "chicken-masala",
    name: "Chicken Masala",
    nameMr: "चिकन मसाला",
    category: "Chicken & Mutton",
    categoryMr: "चिकन आणि मटण",
    description: "Flavourful chicken masala.",
    descriptionMr: "चविष्ट चिकन मसाला.",
    image: "/images/chicken-thali.jpg",
    price: 230,
    isVeg: false,
  },

  {
    id: "chicken-vade",
    name: "Chicken Vade",
    nameMr: "चिकन वडे",
    category: "Chicken & Mutton",
    categoryMr: "चिकन आणि मटण",
    description: "Traditional chicken and vade combination.",
    descriptionMr: "पारंपरिक चिकन आणि वडे.",
    image: "/images/chicken-vade.jpg",
    price: 370,
    isVeg: false,
    isPopular: true,
  },

  {
    id: "vajri",
    name: "Vajri",
    nameMr: "वजरी",
    category: "Chicken & Mutton",
    categoryMr: "चिकन आणि मटण",
    description: "Traditional vajri preparation.",
    descriptionMr: "पारंपरिक वजरीचा पदार्थ.",
    image: "/images/mutton-masala.jpg",
    price: 310,
    isVeg: false,
  },

  // =========================================
  // EGG SPECIALS
  // =========================================
  {
    id: "egg-masala",
    name: "Egg Masala",
    nameMr: "अंडा मसाला",
    category: "Egg",
    categoryMr: "अंडी",
    description: "Eggs cooked in a flavourful masala gravy.",
    descriptionMr: "मसालेदार रस्स्यामध्ये तयार केलेला अंडा मसाला.",
    image: "/images/egg-masala.jpg",
    price: 150,
    isVeg: false,
  },

  {
    id: "double-egg-bhurji",
    name: "Double Egg Bhurji",
    nameMr: "डबल अंडा भुर्जी",
    category: "Egg",
    categoryMr: "अंडी",
    description: "Scrambled eggs prepared with spices.",
    descriptionMr: "मसाल्यांमध्ये तयार केलेली डबल अंडा भुर्जी.",
    image: "/images/egg-bhurji.jpg",
    price: 90,
    isVeg: false,
  },

  {
    id: "egg-omelette",
    name: "Egg Omelette",
    nameMr: "अंडा ऑम्लेट",
    category: "Egg",
    categoryMr: "अंडी",
    description: "Freshly prepared egg omelette.",
    descriptionMr: "ताजे तयार केलेले अंड्याचे ऑम्लेट.",
    image: "/images/egg-omelette.jpg",
    price: 50,
    isVeg: false,
  },

  // =========================================
  // RICE
  // =========================================
  {
    id: "steamed-rice",
    name: "Steamed Rice",
    nameMr: "साधा भात",
    category: "Rice",
    categoryMr: "भात",
    description: "Simple and freshly steamed rice.",
    descriptionMr: "ताजा वाफवलेला साधा भात.",
    image: "/images/steamed-rice.jpg",
    price: 70,
    isVeg: true,
  },

  {
    id: "jeera-rice",
    name: "Jeera Rice",
    nameMr: "जिरा राईस",
    category: "Rice",
    categoryMr: "भात",
    description: "Rice tempered with aromatic cumin.",
    descriptionMr: "सुगंधी जिऱ्याची फोडणी दिलेला भात.",
    image: "/images/jeera-rice.jpg",
    price: 110,
    isVeg: true,
  },

  {
    id: "prawns-rice",
    name: "Prawns Rice",
    nameMr: "प्रॉन्स राईस",
    category: "Rice",
    categoryMr: "भात",
    description: "Rice prepared with prawns.",
    descriptionMr: "कोळंबी घालून तयार केलेला भात.",
    image: "/images/prawns-rice.jpg",
    price: 320,
    isVeg: false,
  },

  // =========================================
  // VEGETARIAN STARTERS
  // =========================================
  {
    id: "kothimbir-vadi",
    name: "Kothimbir Vadi",
    nameMr: "कोथिंबीर वडी",
    category: "Veg Starters",
    categoryMr: "व्हेज स्टार्टर",
    description: "Traditional coriander snack.",
    descriptionMr: "पारंपरिक कोथिंबिरीची वडी.",
    image: "/images/kothimbir-vadi.jpg",
    price: 100,
    isVeg: true,
  },

  {
    id: "alu-vadi",
    name: "Alu Vadi",
    nameMr: "अळू वडी",
    category: "Veg Starters",
    categoryMr: "व्हेज स्टार्टर",
    description: "Traditional colocasia leaf rolls.",
    descriptionMr: "पारंपरिक अळूच्या पानांची वडी.",
    image: "/images/alu-vadi.jpg",
    price: 100,
    isVeg: true,
  },

  // =========================================
  // NON-VEGETARIAN STARTERS
  // =========================================
  {
    id: "chicken-65",
    name: "Chicken 65",
    nameMr: "चिकन ६५",
    category: "Non-Veg Starters",
    categoryMr: "नॉन-व्हेज स्टार्टर",
    description: "Spicy chicken starter.",
    descriptionMr: "मसालेदार चिकन स्टार्टर.",
    image: "/images/chicken-65.jpg",
    price: 240,
    isVeg: false,
    isPopular: true,
  },

  {
    id: "fish-fingers",
    name: "Fish Fingers",
    nameMr: "फिश फिंगर्स",
    category: "Non-Veg Starters",
    categoryMr: "नॉन-व्हेज स्टार्टर",
    description: "Crispy fish fingers.",
    descriptionMr: "कुरकुरीत फिश फिंगर्स.",
    image: "/images/fish-fingers.jpg",
    price: 299,
    isVeg: false,
  },

  {
    id: "crab-lollipop",
    name: "Crab Lollipop",
    nameMr: "क्रॅब लॉलीपॉप",
    category: "Non-Veg Starters",
    categoryMr: "नॉन-व्हेज स्टार्टर",
    description: "Crab-based starter.",
    descriptionMr: "खेकड्यापासून तयार केलेला स्टार्टर.",
    image: "/images/crab-lollipop.jpg",
    price: 310,
    isVeg: false,
  },

  // =========================================
  // BREAKFAST
  // =========================================
  {
    id: "tea",
    name: "Tea",
    nameMr: "चहा",
    category: "Breakfast",
    categoryMr: "नाश्ता",
    description: "Hot tea.",
    descriptionMr: "गरम चहा.",
    image: "/images/tea.jpg",
    price: 30,
    isVeg: true,
  },

  {
    id: "coffee",
    name: "Coffee",
    nameMr: "कॉफी",
    category: "Breakfast",
    categoryMr: "नाश्ता",
    description: "Freshly prepared coffee.",
    descriptionMr: "ताजी तयार केलेली कॉफी.",
    image: "/images/coffee.jpg",
    price: 40,
    isVeg: true,
  },

  {
    id: "kanda-poha",
    name: "Kanda Poha",
    nameMr: "कांदा पोहे",
    category: "Breakfast",
    categoryMr: "नाश्ता",
    description: "Traditional Maharashtrian onion poha.",
    descriptionMr: "पारंपरिक महाराष्ट्रीयन कांदा पोहे.",
    image: "/images/kanda-poha.jpg",
    price: 60,
    isVeg: true,
  },

  {
    id: "thalipeeth",
    name: "Thalipeeth (2 pcs)",
    nameMr: "थालीपीठ (२ नग)",
    category: "Breakfast",
    categoryMr: "नाश्ता",
    description: "Two pieces of traditional thalipeeth.",
    descriptionMr: "दोन पारंपरिक थालीपीठ.",
    image: "/images/thalipeeth.jpg",
    price: 70,
    isVeg: true,
  },

  {
    id: "misal-paav",
    name: "Misal Paav",
    nameMr: "मिसळ पाव",
    category: "Breakfast",
    categoryMr: "नाश्ता",
    description: "Spicy misal served with paav.",
    descriptionMr: "पावसोबत दिलेली मसालेदार मिसळ.",
    image: "/images/misal-paav.jpg",
    price: 90,
    isVeg: true,
  },

  {
    id: "ghavne",
    name: "Ghavne (2 pcs)",
    nameMr: "घावणे (२ नग)",
    category: "Breakfast",
    categoryMr: "नाश्ता",
    description: "Two traditional Konkan rice pancakes.",
    descriptionMr: "दोन पारंपरिक कोकणी घावणे.",
    image: "/images/ghavne.jpg",
    price: 60,
    isVeg: true,
  },

  {
    id: "usal-paav",
    name: "Usal Paav",
    nameMr: "उसळ पाव",
    category: "Breakfast",
    categoryMr: "नाश्ता",
    description: "Traditional usal served with paav.",
    descriptionMr: "पावसोबत दिलेली पारंपरिक उसळ.",
    image: "/images/usal-paav.jpg",
    price: 75,
    isVeg: true,
  },

  // =========================================
  // BREADS
  // =========================================
  {
    id: "chapati",
    name: "Chapati",
    nameMr: "चपाती",
    category: "Breads",
    categoryMr: "भाकरी आणि चपाती",
    description: "Fresh chapati.",
    descriptionMr: "ताजी चपाती.",
    image: "/images/chapati.jpg",
    price: 15,
    isVeg: true,
  },

  {
    id: "butter-chapati",
    name: "Butter Chapati",
    nameMr: "बटर चपाती",
    category: "Breads",
    categoryMr: "भाकरी आणि चपाती",
    description: "Chapati with butter.",
    descriptionMr: "लोणी लावलेली चपाती.",
    image: "/images/butter-chapati.jpg",
    price: 25,
    isVeg: true,
  },

  {
    id: "bhakri",
    name: "Bhakri",
    nameMr: "भाकरी",
    category: "Breads",
    categoryMr: "भाकरी आणि चपाती",
    description: "Traditional bhakri.",
    descriptionMr: "पारंपरिक भाकरी.",
    image: "/images/bhakri.jpg",
    price: 35,
    isVeg: true,
  },

  {
    id: "vade",
    name: "Vade (4 pcs)",
    nameMr: "वडे (४ नग)",
    category: "Breads",
    categoryMr: "भाकरी आणि चपाती",
    description: "Four pieces of traditional vade.",
    descriptionMr: "चार पारंपरिक वडे.",
    image: "/images/vade.jpg",
    price: 120,
    isVeg: true,
  },

  // =========================================
  // SWEETS
  // =========================================
  {
    id: "gulab-jamun",
    name: "Gulab Jamun",
    nameMr: "गुलाब जामुन",
    category: "Sweets",
    categoryMr: "गोड पदार्थ",
    description: "Soft and sweet gulab jamun.",
    descriptionMr: "मऊ आणि गोड गुलाब जामुन.",
    image: "/images/gulab-jamun.jpg",
    price: 20,
    isVeg: true,
  },

  {
    id: "modak",
    name: "Modak",
    nameMr: "मोदक",
    category: "Sweets",
    categoryMr: "गोड पदार्थ",
    description: "Traditional sweet modak.",
    descriptionMr: "पारंपरिक गोड मोदक.",
    image: "/images/modak.jpg",
    price: 55,
    isVeg: true,
  },

  // =========================================
  // DRINKS
  // =========================================
  {
    id: "solkadhi",
    name: "Solkadhi",
    nameMr: "सोलकढी",
    category: "Drinks",
    categoryMr: "पेय",
    description: "Traditional kokum and coconut drink.",
    descriptionMr: "कोकम आणि नारळापासून बनवलेले पारंपरिक पेय.",
    image: "/images/solkadhi.jpg",
    price: 70,
    isVeg: true,
  },

  {
    id: "buttermilk",
    name: "Butter Milk",
    nameMr: "ताक",
    category: "Drinks",
    categoryMr: "पेय",
    description: "Refreshing buttermilk.",
    descriptionMr: "ताजेतवाने ताक.",
    image: "/images/buttermilk.jpg",
    price: 50,
    isVeg: true,
  },

  {
    id: "kokum-sarbat",
    name: "Kokum Sarbat",
    nameMr: "कोकम सरबत",
    category: "Drinks",
    categoryMr: "पेय",
    description: "Sweet and tangy kokum drink.",
    descriptionMr: "गोड आणि आंबट कोकम सरबत.",
    image: "/images/kokum-sarbat.jpg",
    price: 60,
    isVeg: true,
  },
];

export default menu;
