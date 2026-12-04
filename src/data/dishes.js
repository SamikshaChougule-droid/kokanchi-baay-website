
const dishes = [
  {
    id: 1,
    name: "Pomfret Thali",
    nameMr: "पापलेट थाळी",
    category: "Signature Seafood",
    categoryMr: "खास सीफूड",
    description:
      "Fresh pomfret fry served with traditional fish curry, rice, solkadhi and authentic Konkan accompaniments.",
    descriptionMr:
      "ताजे पापलेट फ्राय, पारंपरिक माशांचे कालवण, भात, सोलकढी आणि कोकणी पदार्थ.",
    image: "/images/pomfret-thali.jpg",
    isPopular: true,
    isVeg: false,
  },

  {
    id: 2,
    name: "Mutton Masala",
    nameMr: "मटण मसाला",
    category: "Non-Veg Special",
    categoryMr: "नॉन-व्हेज स्पेशल",
    description:
      "Tender mutton cooked in a rich, aromatic masala with traditional coastal spices.",
    descriptionMr:
      "कोकणी मसाल्यांमध्ये शिजवलेले मऊ आणि चविष्ट मटण.",
    image: "/images/mutton-masala.jpg",
    price: 410,
    isPopular: true,
    isVeg: false,
  },

  {
    id: 3,
    name: "Chicken 65",
    nameMr: "चिकन ६५",
    category: "Non-Veg Starter",
    categoryMr: "नॉन-व्हेज स्टार्टर",
    description:
      "Crispy chicken pieces tossed with aromatic spices for a delicious starter.",
    descriptionMr:
      "खमंग मसाल्यांमध्ये परतलेले कुरकुरीत चिकनचे तुकडे.",
    image: "/images/chicken-65.jpg",
    price: 240,
    isPopular: true,
    isVeg: false,
  },

  {
    id: 4,
    name: "Chicken Vade",
    nameMr: "चिकन वडे",
    category: "Konkan Special",
    categoryMr: "कोकणी स्पेशल",
    description:
      "A traditional coastal combination of flavourful chicken curry and crispy vade.",
    descriptionMr:
      "चविष्ट चिकन रस्सा आणि कुरकुरीत वडे यांची पारंपरिक कोकणी जोडी.",
    image: "/images/chicken-vade.jpg",
    price: 370,
    isPopular: true,
    isVeg: false,
  },

  {
    id: 5,
    name: "Solkadhi",
    nameMr: "सोलकढी",
    category: "Traditional Drink",
    categoryMr: "पारंपरिक पेय",
    description:
      "A refreshing kokum and coconut milk drink, loved across the Konkan coast.",
    descriptionMr:
      "कोकम आणि नारळाच्या दुधापासून बनवलेले ताजेतवाने पारंपरिक पेय.",
    image: "/images/solkadhi.jpg",
    price: 70,
    isPopular: true,
    isVeg: true,
  },

  {
    id: 6,
    name: "Fish Fry",
    nameMr: "फिश फ्राय",
    category: "Seafood Special",
    categoryMr: "सीफूड स्पेशल",
    description:
      "Fresh fish coated in a traditional spiced masala and fried until golden.",
    descriptionMr:
      "पारंपरिक मसाल्यांमध्ये मुरवलेले आणि सोनेरी रंग येईपर्यंत तळलेले मासे.",
    image: "/images/fish-fry.jpg",
    isPopular: false,
    isVeg: false,
  },

  {
    id: 7,
    name: "Chicken Masala",
    nameMr: "चिकन मसाला",
    category: "Non-Veg Special",
    categoryMr: "नॉन-व्हेज स्पेशल",
    description:
      "A delicious chicken curry prepared with a rich blend of spices.",
    descriptionMr:
      "खमंग मसाल्यांच्या मिश्रणात तयार केलेला स्वादिष्ट चिकन मसाला.",
    image: "/images/chicken-thali.jpg",
    price: 230,
    isPopular: false,
    isVeg: false,
  },

  {
    id: 8,
    name: "Kokum Sarbat",
    nameMr: "कोकम सरबत",
    category: "Traditional Drink",
    categoryMr: "पारंपरिक पेय",
    description:
      "A sweet and tangy traditional kokum drink, perfect for a refreshing break.",
    descriptionMr:
      "गोड आणि आंबट चवीचे पारंपरिक कोकम सरबत.",
    image: "/images/konkan-hero.jpg",
    price: 60,
    isPopular: false,
    isVeg: true,
  },
];

export default dishes;
