// Replace with your actual OpenWeatherMap API key here:
const OPENWEATHER_API_KEY = "cc649fff1df49f2e7d99cbcefb0d3872";

let translations = {
  "en": {
    "app_title": "Smart Farmer Assistant",
    "choose_crop": "Choose Crop",
    "get_tips": "Get Tips",
    "gov_scheme": "Government Schemes",
    "view_schemes": "🔗 View Official Schemes",
    "language": "🌐 Language",
    "soil_ph": "Soil pH",
    "fertilizer": "Fertilizer",
    "pesticide": "Pesticide",
    "location_detecting": "📍 Detecting location...",
    "weather_loading": "🌡️ Loading weather...",
    "location_permission_denied": "Location permission denied.",
    "location_unavailable": "Location unavailable.",
    "location_timeout": "Location request timed out.",
    "location_error": "Error detecting location."
  },
  "hi": {
    "app_title": "स्मार्ट किसान सहायक",
    "choose_crop": "फसल चुनें",
    "get_tips": "टिप्स प्राप्त करें",
    "gov_scheme": "सरकारी योजनाएं",
    "view_schemes": "🔗 आधिकारिक योजनाएं देखें",
    "language": "🌐 भाषा",
    "soil_ph": "मिट्टी का pH",
    "fertilizer": "उर्वरक",
    "pesticide": "कीटनाशक",
    "location_detecting": "स्थान पता लगाया जा रहा है...",
    "weather_loading": "मौसम लोड हो रहा है...",
    "location_permission_denied": "स्थान अनुमति अस्वीकृत।",
    "location_unavailable": "स्थान उपलब्ध नहीं है।",
    "location_timeout": "स्थान अनुरोध का समय समाप्त।",
    "location_error": "स्थान पता लगाने में त्रुटि।"
  },
  "kn": {
    "app_title": "ಸ್ಮಾರ್ಟ್ ರೈತ ಸಹಾಯಕ",
    "choose_crop": "ಬೆಳೆ ಆಯ್ಕೆಮಾಡಿ",
    "get_tips": "ಸಲಹೆ ಪಡೆಯಿರಿ",
    "gov_scheme": "ಸರಕಾರಿ ಯೋಜನೆಗಳು",
    "view_schemes": "🔗 ಅಧಿಕೃತ ಯೋಜನೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
    "language": "🌐 ಭಾಷೆ",
    "soil_ph": "ಮಣ್ಣು pH",
    "fertilizer": "ಸಾರ",
    "pesticide": "ಕೀಟನಾಶಕ",
    "location_detecting": "ಸ್ಥಳ ಪತ್ತೆಹಚ್ಚಲಾಗುತ್ತಿದೆ...",
    "weather_loading": "ಹವಾಮಾನ ಲೋಡ್ ಆಗುತ್ತಿದೆ...",
    "location_permission_denied": "ಸ್ಥಳ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ.",
    "location_unavailable": "ಸ್ಥಳ ಲಭ್ಯವಿಲ್ಲ.",
    "location_timeout": "ಸ್ಥಳ ವಿನಂತಿಯ ಸಮಯೋಚಿತವಾಗಿದೆ.",
    "location_error": "ಸ್ಥಳ ಪತ್ತೆ ಮಾಡಲು ದೋಷ."
  }
};

const crops = {
  "Rice": { "en": "Rice", "hi": "चावल", "kn": "ಅಕ್ಕಿ" },
  "Wheat": { "en": "Wheat", "hi": "गेहूं", "kn": "ಗೋಧಿ" },
  "Maize": { "en": "Maize", "hi": "मक्का", "kn": "ಜೋಳ" },
  "Barley": { "en": "Barley", "hi": "जौ", "kn": "ಯವ" },
  "Sorghum": { "en": "Sorghum", "hi": "ज्वार", "kn": "ಜೋಳ" },
  "Sugarcane": { "en": "Sugarcane", "hi": "गन्ना", "kn": "ಶೆಣ್ಣು" },
  "Cotton": { "en": "Cotton", "hi": "कपास", "kn": "ಹತ್ತಿ" },
  "Groundnut": { "en": "Groundnut", "hi": "मूंगफली", "kn": "ಶೇಂಗಾ" },
  "Pulses": { "en": "Pulses", "hi": "दालें", "kn": "ಪಲ್ಸ್" },
  "Soybean": { "en": "Soybean", "hi": "सोयाबीन", "kn": "ಸೊಯಾಬೀನ್" },
  "Sunflower": { "en": "Sunflower", "hi": "सूरजमुखी", "kn": "ಸೂರ್ಯಕಾಂತಿ" },
  "Mustard": { "en": "Mustard", "hi": "सरसों", "kn": "ಸಾಸಿವೆ" },
  "Turmeric": { "en": "Turmeric", "hi": "हल्दी", "kn": "ಅರಿಶಿನ" },
  "Ginger": { "en": "Ginger", "hi": "अदरक", "kn": "ಶುಂಠಿ" },
  "Onion": { "en": "Onion", "hi": "प्याज", "kn": "ಈರುಳ್ಳಿ" },
  "Garlic": { "en": "Garlic", "hi": "लहसुन", "kn": "ಬೆಳ್ಳುಳ್ಳಿ" },
  "Chilli": { "en": "Chilli", "hi": "मिर्च", "kn": "ಮೆಣಸು" },
  "Tomato": { "en": "Tomato", "hi": "टमाटर", "kn": "ಟೊಮೆಟೊ" },
  "Brinjal": { "en": "Brinjal", "hi": "बैंगन", "kn": "ಬದನೆಕಾಯಿ" },
  "Cabbage": { "en": "Cabbage", "hi": "पत्ता गोभी", "kn": "ಎಲೆಕೋಸು" }
};

const cropTips = {
  "Rice": {
    "en": { "soilPH": "6.0 to 7.5", "fertilizer": "Urea, Potash, Super Phosphate", "pesticide": "Validamycin, Bavistin" },
    "hi": { "soilPH": "6.0 से 7.5", "fertilizer": "यूरिया, पोटाश, सुपर फॉस्फेट", "pesticide": "वैलिडामाइसिन, बविस्टिन" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.5", "fertilizer": "ಯೂರಿಯಾ, ಪೊಟಾಶ್, ಸೂಪರ್ ಫಾಸ್ಫೇಟ್", "pesticide": "ವ್ಯಾಲಿಡಾಮೈಸಿನ್, ಬವಿಸ್ಟಿನ್" }
  },
  "Wheat": {
    "en": { "soilPH": "6.0 to 7.0", "fertilizer": "DAP, Urea", "pesticide": "Malathion" },
    "hi": { "soilPH": "6.0 से 7.0", "fertilizer": "डीएपी, यूरिया", "pesticide": "मेलाथियॉन" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.0", "fertilizer": "ಡಿಎಪಿ, ಯೂರಿಯಾ", "pesticide": "ಮಲಾಥಿಯನ್" }
  },
  "Maize": {
    "en": { "soilPH": "5.5 to 7.0", "fertilizer": "NPK, Urea", "pesticide": "Carbaryl, Malathion" },
    "hi": { "soilPH": "5.5 से 7.0", "fertilizer": "एनपीके, यूरिया", "pesticide": "कार्बारिल, मेलाथियॉन" },
    "kn": { "soilPH": "5.5 ರಿಂದ 7.0", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಕಾರ್ಬರಿಲ್, ಮಲಾಥಿಯನ್" }
  },
  "Barley": {
    "en": { "soilPH": "6.0 to 7.5", "fertilizer": "DAP, Urea", "pesticide": "2,4-D, MCPA" },
    "hi": { "soilPH": "6.0 से 7.5", "fertilizer": "डीएपी, यूरिया", "pesticide": "2,4-डी, एमसीपीए" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.5", "fertilizer": "ಡಿಎಪಿ, ಯೂರಿಯಾ", "pesticide": "2,4-ಡಿ, ಎಂಪಿಸಿ ಎ" }
  },
  "Sorghum": {
    "en": { "soilPH": "5.5 to 7.0", "fertilizer": "DAP, MOP, Urea", "pesticide": "Malathion, Chlorpyrifos" },
    "hi": { "soilPH": "5.5 से 7.0", "fertilizer": "डीएपी, एमओपी, यूरिया", "pesticide": "मेलाथियॉन, क्लोरपाइरिफॉस" },
    "kn": { "soilPH": "5.5 ರಿಂದ 7.0", "fertilizer": "ಡಿಎಪಿ, ಎಂಪಿಒಪಿ, ಯೂರಿಯಾ", "pesticide": "ಮಲಾಥಿಯನ್, ಕ್ಲೋರಪೈರಿಫೋಸ್" }
  },
  "Sugarcane": {
    "en": { "soilPH": "6.0 to 7.5", "fertilizer": "NPK, Urea", "pesticide": "Mancozeb, Carbaryl" },
    "hi": { "soilPH": "6.0 से 7.5", "fertilizer": "एनपीके, यूरिया", "pesticide": "मांकोजेब, कार्बारिल" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.5", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಮಾಂಕೋಜೆಬ್, ಕಾರ್ಬರಿಲ್" }
  },
  "Cotton": {
    "en": { "soilPH": "5.5 to 7.5", "fertilizer": "NPK, Urea", "pesticide": "Endosulfan, Malathion" },
    "hi": { "soilPH": "5.5 से 7.5", "fertilizer": "एनपीके, यूरिया", "pesticide": "एंडोसुल्फान, मेलाथियॉन" },
    "kn": { "soilPH": "5.5 ರಿಂದ 7.5", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಎಂಡೋಸುಲ್ಫಾನ್, ಮಲಾಥಿಯನ್" }
  },
  "Groundnut": {
    "en": { "soilPH": "5.5 to 6.5", "fertilizer": "DAP, MOP", "pesticide": "Quinalphos, Chlorpyrifos" },
    "hi": { "soilPH": "5.5 से 6.5", "fertilizer": "डीएपी, एमओपी", "pesticide": "क्विनाल्फ़ोस, क्लोरपाइरिफॉस" },
    "kn": { "soilPH": "5.5 ರಿಂದ 6.5", "fertilizer": "ಡಿಎಪಿ, ಎಂಪಿಒಪಿ", "pesticide": "ಕ್ವಿನಾಲ್ಫೋಸ್, ಕ್ಲೋರಪೈರಿಫೋಸ್" }
  },
  "Pulses": {
    "en": { "soilPH": "6.0 to 7.5", "fertilizer": "DAP, Urea", "pesticide": "Carbaryl, Malathion" },
    "hi": { "soilPH": "6.0 से 7.5", "fertilizer": "डीएपी, यूरिया", "pesticide": "कार्बारिल, मेलाथियॉन" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.5", "fertilizer": "ಡಿಎಪಿ, ಯೂರಿಯಾ", "pesticide": "ಕಾರ್ಬರಿಲ್, ಮಲಾಥಿಯನ್" }
  },
  "Soybean": {
    "en": { "soilPH": "6.0 to 7.0", "fertilizer": "DAP, Urea", "pesticide": "Phorate, Chlorpyrifos" },
    "hi": { "soilPH": "6.0 से 7.0", "fertilizer": "डीएपी, यूरिया", "pesticide": "फोरेट, क्लोरपाइरिफॉस" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.0", "fertilizer": "ಡಿಎಪಿ, ಯೂರಿಯಾ", "pesticide": "ಫೊರೇಟ್, ಕ್ಲೋರಪೈರಿಫೋಸ್" }
  },
  "Sunflower": {
    "en": { "soilPH": "6.0 to 7.5", "fertilizer": "NPK, Urea", "pesticide": "Carbaryl, Malathion" },
    "hi": { "soilPH": "6.0 से 7.5", "fertilizer": "एनपीके, यूरिया", "pesticide": "कार्बारिल, मेलाथियॉन" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.5", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಕಾರ್ಬರಿಲ್, ಮಲಾಥಿಯನ್" }
  },
  "Mustard": {
    "en": { "soilPH": "6.0 to 7.5", "fertilizer": "DAP, Urea", "pesticide": "Malathion, Carbaryl" },
    "hi": { "soilPH": "6.0 से 7.5", "fertilizer": "डीएपी, यूरिया", "pesticide": "मेलाथियॉन, कार्बारिल" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.5", "fertilizer": "ಡಿಎಪಿ, ಯೂರಿಯಾ", "pesticide": "ಮಲಾಥಿಯನ್, ಕಾರ್ಬರಿಲ್" }
  },
  "Turmeric": {
    "en": { "soilPH": "4.5 to 7.5", "fertilizer": "NPK, MOP", "pesticide": "Quinalphos, Chlorpyrifos" },
    "hi": { "soilPH": "4.5 से 7.5", "fertilizer": "एनपीके, एमओपी", "pesticide": "क्विनाल्फ़ोस, क्लोरपाइरिफॉस" },
    "kn": { "soilPH": "4.5 ರಿಂದ 7.5", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಎಂಪಿಒಪಿ", "pesticide": "ಕ್ವಿನಾಲ್ಫೋಸ್, ಕ್ಲೋರಪೈರಿಫೋಸ್" }
  },
  "Ginger": {
    "en": { "soilPH": "5.5 to 6.5", "fertilizer": "NPK, Urea", "pesticide": "Carbaryl, Malathion" },
    "hi": { "soilPH": "5.5 से 6.5", "fertilizer": "एनपीके, यूरिया", "pesticide": "कार्बारिल, मेलाथियॉन" },
    "kn": { "soilPH": "5.5 ರಿಂದ 6.5", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಕಾರ್ಬರಿಲ್, ಮಲಾಥಿಯನ್" }
  },
  "Onion": {
    "en": { "soilPH": "6.0 to 7.0", "fertilizer": "NPK, Urea", "pesticide": "Malathion, Chlorpyrifos" },
    "hi": { "soilPH": "6.0 से 7.0", "fertilizer": "एनपीके, यूरिया", "pesticide": "मेलाथियॉन, क्लोरपाइरिफॉस" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.0", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಮಲಾಥಿಯನ್, ಕ್ಲೋರಪೈರಿಫೋಸ್" }
  },
  "Garlic": {
    "en": { "soilPH": "6.0 to 7.0", "fertilizer": "NPK, Urea", "pesticide": "Malathion, Carbaryl" },
    "hi": { "soilPH": "6.0 से 7.0", "fertilizer": "एनपीके, यूरिया", "pesticide": "मेलाथियॉन, कार्बारिल" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.0", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಮಲಾಥಿಯನ್, ಕಾರ್ಬರಿಲ್" }
  },
  "Chilli": {
    "en": { "soilPH": "6.0 to 7.0", "fertilizer": "NPK, Urea", "pesticide": "Malathion, Carbaryl" },
    "hi": { "soilPH": "6.0 से 7.0", "fertilizer": "एनपीके, यूरिया", "pesticide": "मेलाथियॉन, कार्बारिल" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.0", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಮಲಾಥಿಯನ್, ಕಾರ್ಬರಿಲ್" }
  },
  "Tomato": {
    "en": { "soilPH": "6.0 to 7.0", "fertilizer": "NPK, Urea", "pesticide": "Chlorothalonil, Mancozeb" },
    "hi": { "soilPH": "6.0 से 7.0", "fertilizer": "एनपीके, यूरिया", "pesticide": "क्लोरोथालोनिल, मांकोजेब" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.0", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಕ್ಲೋರೊಥ್ಯಾಲೊನಿಲ್, ಮಾಂಕೋಜೆಬ್" }
  },
  "Brinjal": {
    "en": { "soilPH": "5.5 to 6.5", "fertilizer": "NPK, Urea", "pesticide": "Quinalphos, Carbaryl" },
    "hi": { "soilPH": "5.5 से 6.5", "fertilizer": "एनपीके, यूरिया", "pesticide": "क्विनाल्फ़ोस, कार्बारिल" },
    "kn": { "soilPH": "5.5 ರಿಂದ 6.5", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಕ್ವಿನಾಲ್ಫೋಸ್, ಕಾರ್ಬರಿಲ್" }
  },
  "Cabbage": {
    "en": { "soilPH": "6.0 to 7.5", "fertilizer": "NPK, Urea", "pesticide": "Malathion, Carbaryl" },
    "hi": { "soilPH": "6.0 से 7.5", "fertilizer": "एनपीके, यूरिया", "pesticide": "मेलाथियॉन, कार्बारिल" },
    "kn": { "soilPH": "6.0 ರಿಂದ 7.5", "fertilizer": "ಎನ್.ಪಿ.ಕೆ, ಯೂರಿಯಾ", "pesticide": "ಮಲಾಥಿಯನ್, ಕಾರ್ಬರಿಲ್" }
  }
};


let currentLang = 'en';
let currentTranslations = translations[currentLang];

function setLanguage(lang) {
  currentLang = lang;
  currentTranslations = translations[lang] || translations['en'];

  // Update all data-i18n texts
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (currentTranslations[key]) {
      el.textContent = currentTranslations[key];
    }
  });

  loadCrops();
  clearTips();
  showLocationAndWeather();
}

function loadCrops() {
  const select = document.getElementById("cropSelect");
  select.innerHTML = `<option value="">-- ${currentTranslations["choose_crop"] || "Choose Crop"} --</option>`;
  Object.keys(crops).forEach(cropKey => {
    const opt = document.createElement("option");
    opt.value = cropKey;
    opt.textContent = crops[cropKey][currentLang] || cropKey;
    select.appendChild(opt);
  });
}

function clearTips() {
  document.getElementById("cropTips").innerHTML = "";
}

function getCropTips() {
  const crop = document.getElementById("cropSelect").value;
  if (!crop) {
    alert(currentTranslations["choose_crop"] + " " + (currentLang === 'hi' ? "जरूरी है।" : currentLang === 'kn' ? "ಆವಶ್ಯಕತೆ ಇದೆ." : "required."));
    return;
  }

  const tip = cropTips[crop]?.[currentLang];
  if (!tip) {
    alert(currentLang === 'hi' ? "चयनित भाषा में टिप्स उपलब्ध नहीं हैं।" : currentLang === 'kn' ? "ಆಯ್ದ ಭಾಷೆಯಲ್ಲಿ ಸಲಹೆಗಳು ಲಭ್ಯವಿಲ್ಲ." : "Tips not found in selected language.");
    return;
  }

  const tipsDiv = document.getElementById("cropTips");
  tipsDiv.innerHTML = `
    <p><strong>${currentTranslations["soil_ph"] || "Soil pH"}:</strong> ${tip.soilPH}</p>
    <p><strong>${currentTranslations["fertilizer"] || "Fertilizer"}:</strong> ${tip.fertilizer}</p>
    <p><strong>${currentTranslations["pesticide"] || "Pesticide"}:</strong> ${tip.pesticide}</p>
  `;
}

function showLocationAndWeather() {
  const locationEl = document.getElementById("location");
  const weatherEl = document.getElementById("weather");

  if (!navigator.geolocation) {
    locationEl.textContent = currentTranslations["location_error"];
    weatherEl.textContent = "";
    return;
  }

  locationEl.textContent = currentTranslations["location_detecting"];
  weatherEl.textContent = currentTranslations["weather_loading"];

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}&lang=${currentLang}`;

      try {
        const response = await fetch(weatherUrl);
        if (!response.ok) throw new Error("Weather data not available");

        const data = await response.json();
        const city = data.name || "";
        const temp = data.main.temp;
        const desc = data.weather[0].description;

        let locationText = city ? `${(currentLang === 'hi' ? "स्थान" : currentLang === 'kn' ? "ಸ್ಥಳ" : "📍 Location")}: ${city}` : "";
        let weatherText = `${currentLang === 'hi' ? "मौसम" : currentLang === 'kn' ? "ಹವಾಮಾನ" : "🌡️ Weather"}: ${desc}, ${temp}°C`;

        locationEl.textContent = locationText || locationEl.textContent;
        weatherEl.textContent = weatherText;

      } catch (err) {
        weatherEl.textContent = currentLang === 'hi' ? "मौसम डेटा उपलब्ध नहीं है।" : currentLang === 'kn' ? "ಹವಾಮಾನ ಡೇಟಾ ಲಭ್ಯವಿಲ್ಲ." : "Weather data not available.";
      }
    },
    (error) => {
      switch(error.code) {
        case error.PERMISSION_DENIED:
          locationEl.textContent = currentTranslations["location_permission_denied"];
          break;
        case error.POSITION_UNAVAILABLE:
          locationEl.textContent = currentTranslations["location_unavailable"];
          break;
        case error.TIMEOUT:
          locationEl.textContent = currentTranslations["location_timeout"];
          break;
        default:
          locationEl.textContent = currentTranslations["location_error"];
          break;
      }
      weatherEl.textContent = "";
    }
  );
}

window.onload = () => {
  setLanguage('en'); // default to English
  document.getElementById("btnGetTips").addEventListener("click", getCropTips);
};
