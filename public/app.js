"use strict";

const WHATSAPP_NUMBER = "919715626864";
const OWNER_PHONE = "919362709000";
const MD_PHONE = "919715626864";

const translations = {
  en: {
    navHome: "Home",
    navProducts: "Products",
    navAbout: "About",
    navCustomers: "Customers",
    navContact: "Contact",
    navQuote: "Request a Quote",

    heroEyebrow: "Trusted Pipes & Electrical Solutions",
    heroTitle: "Pipes, Electricals & More",
    heroTitle2: "for Every Project",
    heroText:
      "Quality plumbing, electrical, lighting, bath fittings, fans, wires, cables, motors and pumps for homes, shops and commercial projects.",
    browseProducts: "Browse Products",
    serviceArea:
      "Serving Rajapalayam and across Virudhunagar District",

    localSupply: "Local Supply",
    localSupplyText:
      "Convenient local supply for plumbing and electrical requirements.",
    wideRange: "Wide Range",
    wideRangeText:
      "Plumbing, electrical, lighting, bath fittings, fans, wires, cables, motors and pumps.",
    serviceReach: "Service Reach",
    serviceReachText:
      "Serving customers in Rajapalayam and across Virudhunagar District.",

    productsEyebrow: "Our Products",
    productsTitle: "Products for Your Requirements",
    productsText:
      "Explore our main product categories and enquire about the items you need.",
    enquire: "Enquire",

    aboutEyebrow: "About Us",
    aboutTitle: "Your Local Pipes & Electrical Partner",
    aboutText:
      "Sri Balaji Pipes & Electricals provides plumbing and electrical products for homes, shops and commercial requirements.",
    aboutText2:
      "We serve customers in Rajapalayam and across Virudhunagar District with a wide range of plumbing, electrical, lighting and related products.",
    aboutText3:
      "Our goal is to make it simple for customers to enquire about the materials they need and connect with us directly.",

    brandsEyebrow: "Brands",
    brandsTitle: "Brands We Work With",

    clientsEyebrow: "Customers & Institutions",
    clientsTitle: "Customers We Have Supplied",
    clientsText:
      "Selected businesses and institutions supplied by Sri Balaji Pipes & Electricals.",

    quoteEyebrow: "Request a Quote",
    quoteTitle: "Tell Us What You Need",
    quoteText:
      "Send your requirement and, if useful, attach a BOQ, quotation or product photo.",
    quotePoint1: "Share your product or material requirement.",
    quotePoint2: "Upload your BOQ, quotation or product photos.",
    quotePoint3: "Tell us your quantity and location.",
    quotePoint4:
      "Receive a response through your preferred contact method.",

    nameLabel: "Name",
    namePlaceholder: "Your name",
    phoneLabel: "Phone",
    shopLabel: "Shop / Company",
    shopPlaceholder: "Shop or company name",
    locationLabel: "Location",
    locationPlaceholder: "Your location",
    categoryLabel: "Category",
    quantityLabel: "Quantity",
    quantityPlaceholder: "Required quantity",
    requirementLabel: "Requirement",
    requirementPlaceholder:
      "Describe the products or materials you need",
    uploadLabel: "Upload BOQ / quotation / product photo",
    uploadHelp:
      "Up to 3 files. PDF, JPG or PNG. Maximum 10 MB each.",
    sendEnquiry: "Send Enquiry",
    sendWhatsApp: "WhatsApp Quote",
    sendSMS: "SMS",

    contactEyebrow: "Contact Us",
    contactTitle: "Talk to Sri Balaji Pipes & Electricals",
    ownerLabel: "Owner",
    mdLabel: "Managing Director",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",

    footerText:
      "Plumbing and electrical products for homes, shops and commercial requirements.",
    footerVisit: "Visit Us",
    footerConnect: "Contact",
    openMaps: "Open in Maps",

    selectCategory: "Select category",
    formSending: "Sending...",
    formSuccess: "Opening WhatsApp...",
    formError: "Something went wrong. Please try again."
  },

  ta: {
    navHome: "முகப்பு",
    navProducts: "பொருட்கள்",
    navAbout: "எங்களை பற்றி",
    navCustomers: "வாடிக்கையாளர்கள்",
    navContact: "தொடர்பு",
    navQuote: "விலைப்பேறு கோரிக்கை",

    heroEyebrow: "நம்பகமான பைப் மற்றும் மின்சாதன தீர்வுகள்",
    heroTitle: "ஒவ்வொரு திட்டத்திற்கும்",
    heroTitle2: "பைப், மின்சாதனங்கள் மற்றும் பல",
    heroText:
      "வீடுகள், கடைகள் மற்றும் வணிகத் திட்டங்களுக்கு பிளம்பிங், மின்சாதனங்கள், விளக்குகள், குளியலறை பொருத்துதல்கள், விசிறிகள், கம்பிகள், கேபிள்கள், மோட்டார்கள் மற்றும் பம்புகள்.",
    browseProducts: "பொருட்களைப் பார்க்க",
    serviceArea:
      "ராஜபாளையம் மற்றும் விருதுநகர் மாவட்டம் முழுவதும் சேவை",

    localSupply: "உள்ளூர் விநியோகம்",
    localSupplyText:
      "பிளம்பிங் மற்றும் மின்சாதன தேவைகளுக்கு வசதியான உள்ளூர் விநியோகம்.",
    wideRange: "பல்வேறு பொருட்கள்",
    wideRangeText:
      "பிளம்பிங், மின்சாதனங்கள், விளக்குகள், குளியலறை பொருத்துதல்கள், விசிறிகள், கம்பிகள், கேபிள்கள், மோட்டார்கள் மற்றும் பம்புகள்.",
    serviceReach: "சேவை பகுதி",
    serviceReachText:
      "ராஜபாளையம் மற்றும் விருதுநகர் மாவட்டம் முழுவதும் வாடிக்கையாளர்களுக்கு சேவை.",

    productsEyebrow: "எங்கள் பொருட்கள்",
    productsTitle: "உங்கள் தேவைக்கான பொருட்கள்",
    productsText:
      "முக்கிய பொருள் வகைகளைப் பார்த்து தேவையான பொருட்களுக்கு விசாரிக்கவும்.",
    enquire: "விசாரிக்க",

    aboutEyebrow: "எங்களை பற்றி",
    aboutTitle: "உங்கள் உள்ளூர் பைப் மற்றும் மின்சாதன கூட்டாளர்",
    aboutText:
      "ஸ்ரீ பாலாஜி பைப்ஸ் & எலக்ட்ரிக்கல்ஸ் வீடுகள், கடைகள் மற்றும் வணிகத் தேவைகளுக்கான பிளம்பிங் மற்றும் மின்சாதன பொருட்களை வழங்குகிறது.",
    aboutText2:
      "ராஜபாளையம் மற்றும் விருதுநகர் மாவட்டம் முழுவதும் பிளம்பிங், மின்சாதனங்கள், விளக்குகள் மற்றும் தொடர்புடைய பொருட்களை வழங்குகிறோம்.",
    aboutText3:
      "வாடிக்கையாளர்கள் தேவையான பொருட்களை எளிதாக விசாரித்து எங்களை நேரடியாக தொடர்பு கொள்ள உதவுவதே எங்கள் நோக்கம்.",

    brandsEyebrow: "பிராண்டுகள்",
    brandsTitle: "நாங்கள் வழங்கும் பிராண்டுகள்",

    clientsEyebrow: "வாடிக்கையாளர்கள் மற்றும் நிறுவனங்கள்",
    clientsTitle: "நாங்கள் பொருட்கள் வழங்கிய நிறுவனங்கள்",
    clientsText:
      "ஸ்ரீ பாலாஜி பைப்ஸ் & எலக்ட்ரிக்கல்ஸ் பொருட்கள் வழங்கிய தேர்ந்தெடுக்கப்பட்ட நிறுவனங்கள்.",

    quoteEyebrow: "விலைப்பேறு கோரிக்கை",
    quoteTitle: "உங்களுக்கு தேவையானதை தெரிவிக்கவும்",
    quoteText:
      "உங்கள் தேவையை அனுப்புங்கள். தேவையானால் BOQ, quotation அல்லது product photo-வை இணைக்கலாம்.",
    quotePoint1:
      "தேவையான பொருட்கள் அல்லது தயாரிப்புகளை தெரிவிக்கவும்.",
    quotePoint2:
      "BOQ, quotation அல்லது product photos-ஐ பதிவேற்றவும்.",
    quotePoint3:
      "தேவையான அளவு மற்றும் இருப்பிடத்தை தெரிவிக்கவும்.",
    quotePoint4:
      "நீங்கள் விரும்பும் தொடர்பு முறையில் பதிலைப் பெறுங்கள்.",

    nameLabel: "பெயர்",
    namePlaceholder: "உங்கள் பெயர்",
    phoneLabel: "தொலைபேசி",
    shopLabel: "கடை / நிறுவனம்",
    shopPlaceholder: "கடை அல்லது நிறுவனத்தின் பெயர்",
    locationLabel: "இருப்பிடம்",
    locationPlaceholder: "உங்கள் இருப்பிடம்",
    categoryLabel: "வகை",
    quantityLabel: "அளவு",
    quantityPlaceholder: "தேவையான அளவு",
    requirementLabel: "தேவை",
    requirementPlaceholder:
      "தேவையான பொருட்கள் அல்லது தயாரிப்புகளை விவரிக்கவும்",
    uploadLabel: "BOQ / quotation / product photo பதிவேற்றவும்",
    uploadHelp:
      "அதிகபட்சம் 3 கோப்புகள். PDF, JPG அல்லது PNG. ஒவ்வொன்றும் அதிகபட்சம் 10 MB.",
    sendEnquiry: "விசாரணையை அனுப்பவும்",
    sendWhatsApp: "WhatsApp விலைப்பேறு",
    sendSMS: "SMS",

    contactEyebrow: "எங்களை தொடர்பு கொள்ளுங்கள்",
    contactTitle: "ஸ்ரீ பாலாஜி பைப்ஸ் & எலக்ட்ரிக்கல்ஸை தொடர்பு கொள்ளுங்கள்",
    ownerLabel: "உரிமையாளர்",
    mdLabel: "நிர்வாக இயக்குநர்",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",

    footerText:
      "வீடுகள், கடைகள் மற்றும் வணிகத் தேவைகளுக்கான பிளம்பிங் மற்றும் மின்சாதன பொருட்கள்.",
    footerVisit: "எங்களை சந்திக்கவும்",
    footerConnect: "தொடர்பு",
    openMaps: "Maps-ல் திறக்கவும்",

    selectCategory: "வகையைத் தேர்ந்தெடுக்கவும்",
    formSending: "அனுப்பப்படுகிறது...",
    formSuccess: "WhatsApp திறக்கப்படுகிறது...",
    formError: "சிக்கல் ஏற்பட்டது. மீண்டும் முயற்சிக்கவும்."
  }
};

const categoryTranslations = {
  en: {
    Plumbing: "Plumbing",
    Electrical: "Electrical",
    Lighting: "Lighting",
    Fans: "Fans",
    "Bath Fittings": "Bath Fittings",
    "Switches & Accessories": "Switches & Accessories",
    "Wires & Cables": "Wires & Cables",
    "Motors & Pumps": "Motors & Pumps",
    Other: "Other"
  },
  ta: {
    Plumbing: "பிளம்பிங்",
    Electrical: "மின்சாதனங்கள்",
    Lighting: "விளக்குகள்",
    Fans: "விசிறிகள்",
    "Bath Fittings": "குளியலறை பொருத்துதல்கள்",
    "Switches & Accessories": "சுவிட்ச்கள் மற்றும் உபகரணங்கள்",
    "Wires & Cables": "கம்பிகள் மற்றும் கேபிள்கள்",
    "Motors & Pumps": "மோட்டார்கள் மற்றும் பம்புகள்",
    Other: "மற்றவை"
  }
};

let currentLanguage = localStorage.getItem("balajiLanguage") || "en";

function setText(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.textContent = value;
}

function applyLanguage(language) {
  if (!translations[language]) {
    language = "en";
  }

  currentLanguage = language;
  localStorage.setItem("balajiLanguage", language);

  document.documentElement.lang = language === "ta" ? "ta" : "en";

  document.querySelectorAll("[data-language]").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.language === language
    );
  });

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  document.querySelectorAll("[data-category-option]").forEach((option) => {
    const category = option.dataset.categoryOption;
    option.textContent =
      categoryTranslations[language][category] || category;
  });

  if (typeof setupProducts === "function") setupProducts();

  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const key = element.dataset.i18nAlt;
    if (translations[language][key]) {
      element.alt = translations[language][key];
    }
  });
}

function formToObject(form) {
  const data = new FormData(form);

  return {
    name: String(data.get("name") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    shop: String(data.get("shop") || "").trim(),
    location: String(data.get("location") || "").trim(),
    category: String(data.get("category") || "").trim(),
    quantity: String(data.get("quantity") || "").trim(),
    requirement: String(data.get("requirement") || "").trim()
  };
}

function buildQuoteMessage(data, files) {
  const lines = [
    "SRI BALAJI PIPES & ELECTRICALS",
    "",
    "QUOTE / ENQUIRY",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`
  ];

  if (data.shop) lines.push(`Shop / Company: ${data.shop}`);
  if (data.location) lines.push(`Location: ${data.location}`);
  if (data.category) lines.push(`Category: ${data.category}`);
  if (data.quantity) lines.push(`Quantity: ${data.quantity}`);

  lines.push("");
  lines.push(`Requirement: ${data.requirement}`);

  if (files.length) {
    lines.push("");
    lines.push("Attached files:");

    files.forEach((file) => {
      lines.push(`${file.name}: ${file.url}`);
    });
  }

  lines.push("");
  lines.push("Please provide the quotation and availability.");

  return lines.join("\n");
}

async function uploadFiles(form) {
  const fileInput = document.querySelector("#quoteFiles");

  if (!fileInput || !fileInput.files.length) {
    return [];
  }

  const files = Array.from(fileInput.files);

  if (files.length > 3) {
    throw new Error("Maximum 3 files allowed.");
  }

  for (const file of files) {
    if (file.size > 10 * 1024 * 1024) {
      throw new Error(`${file.name} is larger than 10 MB.`);
    }
  }

  const formData = new FormData(form);

  const response = await fetch("/api/enquiry", {
    method: "POST",
    body: formData
  });

  let result;

  try {
    result = await response.json();
  } catch {
    throw new Error("The server returned an invalid response.");
  }

  if (!response.ok) {
    throw new Error(result.message || "Upload failed.");
  }

  if (!Array.isArray(result.files)) {
    throw new Error("Uploaded files were not returned by the server.");
  }

  return result.files;
}

async function openWhatsAppQuote() {
  const form = document.querySelector("#quoteForm");
  const status = document.querySelector("#formStatus");

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const data = formToObject(form);

  try {
    status.textContent =
      currentLanguage === "ta"
        ? "கோப்புகள் பதிவேற்றப்படுகின்றன..."
        : "Uploading files...";

    const files = await uploadFiles(form);

    const message = buildQuoteMessage(data, files);

    const url =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(message);

    status.textContent = translations[currentLanguage].formSuccess;

    window.location.href = url;
  } catch (error) {
    status.textContent =
      error.message || translations[currentLanguage].formError;
  }
}

async function sendNormalEnquiry(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const status = document.querySelector("#formStatus");

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  status.textContent = translations[currentLanguage].formSending;

  try {
    const formData = new FormData(form);

    const response = await fetch("/api/enquiry", {
      method: "POST",
      body: formData
    });

    let result;

    try {
      result = await response.json();
    } catch {
      throw new Error("Invalid server response.");
    }

    if (!response.ok || !result.ok) {
      throw new Error(
        result.message || translations[currentLanguage].formError
      );
    }

    status.textContent =
      currentLanguage === "ta"
        ? "உங்கள் விசாரணை வெற்றிகரமாக அனுப்பப்பட்டது."
        : "Your enquiry was sent successfully.";

    form.reset();
  } catch (error) {
    status.textContent =
      error.message || translations[currentLanguage].formError;
  }
}

function openSMSQuote() {
  const form = document.querySelector("#quoteForm");

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const data = formToObject(form);
  const message = buildQuoteMessage(data, []);

  const smsUrl =
    `sms:${MD_PHONE}?body=` + encodeURIComponent(message);

  window.location.href = smsUrl;
}

function setupProductLinks() {
  document.querySelectorAll("[data-category]").forEach((link) => {
    link.addEventListener("click", () => {
      const category = link.dataset.category;
      const select = document.querySelector('select[name="category"]');

      if (select) {
        select.value = category;
      }
    });
  });
}

function setupLanguage() {
  const button = document.getElementById("languageToggle");

  if (!button) return;

  button.onclick = () => {
    const next = currentLanguage === "en" ? "ta" : "en";
    applyLanguage(next);

    button.innerHTML =
      next === "en"
        ? "EN / \u0ba4\u0bae\u0bbf\u0bb4\u0bcd"
        : "\u0ba4\u0bae\u0bbf\u0bb4\u0bcd / EN";
  };

  applyLanguage(currentLanguage);

  button.innerHTML =
    currentLanguage === "en"
      ? "EN / \u0ba4\u0bae\u0bbf\u0bb4\u0bcd"
      : "\u0ba4\u0bae\u0bbf\u0bb4\u0bcd / EN";
}

function setupQuoteForm() {
  const form = document.querySelector("#quoteForm");

  if (!form) return;

  form.addEventListener("submit", sendNormalEnquiry);

  const whatsappButton = document.querySelector("#whatsappQuote");
  if (whatsappButton) {
    whatsappButton.addEventListener("click", openWhatsAppQuote);
  }

  const smsButton = document.querySelector("#smsQuote");
  if (smsButton) {
    smsButton.addEventListener("click", openSMSQuote);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setupLanguage();
  setupProductLinks();
  setupQuoteForm();
});
// ============================================================
// QUICK ENQUIRY — WhatsApp / SMS / Email
// Keeps the original Smart Quote system intact
// ============================================================

function getQuickEnquiryData() {
  const form = document.querySelector("#quickEnquiryForm");
  if (!form) return null;

  const data = new FormData(form);

  return {
    form,
    name: String(data.get("name") || "").trim(),
    phone: String(data.get("phone") || "").trim(),
    category: String(data.get("category") || "").trim(),
    product: String(data.get("product") || "").trim(),
    message: String(data.get("message") || "").trim()
  };
}

function validateQuickEnquiry(data) {
  if (!data) return false;

  if (!data.name || !data.phone || !data.message) {
    const status = data.form.querySelector(".form-status");
    if (status) {
      status.textContent = "Please enter your name, phone number and message.";
    }
    return false;
  }

  return true;
}

function buildQuickEnquiryMessage(data) {
  const lines = [
    "QUICK ENQUIRY",
    "",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`
  ];

  if (data.category) {
    lines.push(`Category: ${data.category}`);
  }

  if (data.product) {
    lines.push(`Product: ${data.product}`);
  }

  lines.push(
    "",
    `Message: ${data.message}`,
    "",
    "Sri Balaji Pipes & Electricals",
    "Rajapalayam"
  );

  return lines.join("\n");
}

function openQuickEnquiryWhatsApp() {
  const data = getQuickEnquiryData();
  if (!validateQuickEnquiry(data)) return;

  const message = buildQuickEnquiryMessage(data);

  const url =
    "https://wa.me/919715626864?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank", "noopener,noreferrer");
}

function openQuickEnquirySMS() {
  const data = getQuickEnquiryData();
  if (!validateQuickEnquiry(data)) return;

  const message = buildQuickEnquiryMessage(data);

  window.location.href =
    "sms:+919715626864?body=" +
    encodeURIComponent(message);
}

async function sendQuickEnquiryEmail() {
  const data = getQuickEnquiryData();
  if (!validateQuickEnquiry(data)) return;

  const status = data.form.querySelector(".form-status");

  if (status) {
    status.textContent = "Sending enquiry...";
  }

  const formData = new FormData();

  formData.set("name", data.name);
  formData.set("phone", data.phone);
  formData.set("category", data.category);
  formData.set("product", data.product);

  // Backend expects "requirement".
  formData.set("requirement", data.message);

  formData.set("source", "Website Quick Enquiry");
  formData.set("contactMethod", "Email");

  try {
    const response = await fetch("/api/enquiry", {
      method: "POST",
      body: formData
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message ||
        "Unable to send the enquiry."
      );
    }

    if (status) {
      status.textContent =
        result.message ||
        "Your enquiry was sent successfully.";
    }

    data.form.reset();

  } catch (error) {
    console.error(error);

    if (status) {
      status.textContent =
        error.message ||
        "Unable to send the enquiry. Please try again.";
    }
  }
}

function setupQuickEnquiry() {
  const form = document.querySelector("#quickEnquiryForm");

  if (!form) return;

  const whatsappButton =
    document.querySelector("#quickEnquiryWhatsApp");

  if (whatsappButton) {
    whatsappButton.addEventListener(
      "click",
      openQuickEnquiryWhatsApp
    );
  }

  const smsButton =
    document.querySelector("#quickEnquirySMS");

  if (smsButton) {
    smsButton.addEventListener(
      "click",
      openQuickEnquirySMS
    );
  }

  const emailButton =
    document.querySelector("#quickEnquiryEmail");

  if (emailButton) {
    emailButton.addEventListener(
      "click",
      sendQuickEnquiryEmail
    );
  }
}

document.addEventListener(
  "DOMContentLoaded",
  setupQuickEnquiry
);
function setupProducts() {
  const productGrid = document.querySelector("#productGrid");
  const emptyState = document.querySelector("#emptyState");

  if (!productGrid || !window.BALAJI_CONTENT || !Array.isArray(window.BALAJI_CONTENT.products)) {
    return;
  }

  const products = window.BALAJI_CONTENT.products;

  productGrid.innerHTML = products.map((product) => {
    const name =
      currentLanguage() === "ta"
        ? (product.ta || product.name)
        : product.name;

    return `
      <article class="product-card">
        ${
          product.image
            ? `<img src="${product.image}" alt="${name}" loading="lazy">`
            : ""
        }
        <div class="product-card-content">
          <h3>${name}</h3>
          ${
            product.description
              ? `<p>${product.description}</p>`
              : ""
          }
        </div>
      </article>
    `;
  }).join("");

  if (emptyState) {
    emptyState.hidden = products.length > 0;
  }
}

document.addEventListener("DOMContentLoaded", function(){ setTimeout(setupProducts, 100); });




/* FINAL LANGUAGE BUTTON FIX */
document.addEventListener("DOMContentLoaded", () => {
  const languageButton = document.getElementById("languageToggle");

  if (!languageButton) return;

  languageButton.onclick = () => {
    const nextLanguage =
      currentLanguage === "en" ? "ta" : "en";

    applyLanguage(nextLanguage);

    window.dispatchEvent(
      new CustomEvent("balaji-language-changed", {
        detail: { language: nextLanguage }
      })
    );
  };

  applyLanguage(currentLanguage);
});
/* MOBILE MENU FIX */
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.getElementById("menuButton");
  const mobileMenu = document.getElementById("mobileMenu");

  if (!menuButton || !mobileMenu) return;

  menuButton.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      mobileMenu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });
});



