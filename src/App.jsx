import React, { useEffect, useRef, useState } from "react";

// ============================================================================
// EDITABLE STORE & SCANNER CONFIGURATION
// ============================================================================
const SCANNER_IMAGE_URL = "/scanner.jpg"; // Scanner image in public folder

const WHATSAPP_NUMBER = "919121492505";
const INSTAGRAM_URL = "https://www.instagram.com/bhavani_boutique_moinabad?fqnt=NmJvcjFoeDBzamZ1";
const INSTAGRAM_HANDLE = "@bhavani_boutique_moinabad";
const YOUTUBE_URL = "https://youtube.com/@bhavanifashions5578?si=wtrAGZtgN8yunUqI";
const STORE_PHONE = "+91 91214 92505";
const STORE_EMAIL = "care@bhavaniboutique.com";
const MERCHANT_UPI_ID = "bhavaniboutique@okaxis"; // మీ UPI ID ఇక్కడ పెట్టండి
const RAZORPAY_KEY_ID = ""; // Add your Razorpay Key ID here for Razorpay integration

// UPI Payment Apps Configuration
const UPI_APPS = [
  { name: "PhonePe", package: "com.phonepe.app", scheme: "phonepe://", icon: "📱" },
  { name: "Google Pay", package: "com.google.android.apps.nbu.paisa.user", scheme: "tez://", icon: "💰" },
  { name: "Paytm", package: "net.one97.paytm", scheme: "paytm://", icon: "💳" },
  { name: "BHIM UPI", package: "in.org.npci.upiapp", scheme: "upi://", icon: "🏛️" },
  { name: "Amazon Pay", package: "in.amazon.mShop.android.shopping", scheme: "amazonpay://", icon: "📦" },
];

const MAROON_TOP_BAR = "#4c0a18";
const HEADER_DEEP_BLUE = "#070d1a";
const DARK_BLUE_PRIMARY = "#0b1324";
const DARK_BLUE_SECONDARY = "#13203a";
const DARK_BLUE_BORDER = "#243658";
const DARK_BLUE_GOLD = "#f6c85f";

const INFO_PAGES_CONTENT = {
  privacy: {
    badge: "HELP & LEGAL",
    title: "Privacy Policy",
    subtitle: "Your privacy is important to us. Learn how we collect, use, and protect your information.",
    updated: "Last updated: December 2026",
    highlightsTitle: "Our Privacy Commitment",
    highlights: [
      { icon: "🛡", title: "Data Protection", desc: "We use industry-standard security measures to protect your details." },
      { icon: "👁", title: "Transparency", desc: "Clear information about how your order & account data is used." },
      { icon: "🔒", title: "Secure Storage", desc: "Safe handling of customer records and checkout information." },
      { icon: "👥", title: "User Control", desc: "You control your personal details and communication preferences." },
    ],
    sections: [
      {
        heading: "1. Information We Collect",
        intro: "We collect information you provide directly to us, such as when you:",
        points: [
          "Create an account or place an order on Bhavani Boutique",
          "Contact us via WhatsApp or email for customer support or live video shopping",
          "Participate in festive promotions or product inquiries",
          "This may include your name, email address, phone number, pincode, shipping address, and payment reference.",
        ],
      },
      {
        heading: "2. How We Use Your Information",
        intro: "We use the information we collect to:",
        points: [
          "Process, pack, and fulfill your saree and dress orders across India",
          "Communicate with you regarding order confirmation, dispatch, and courier tracking",
          "Assist with product inquiries, size guidance, and opening-video support",
          "Improve our storefront collections, service speed, and customer experience",
          "Prevent fraud and ensure safe transactions",
        ],
      },
      {
        heading: "3. Information Sharing",
        intro: "We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:",
        points: [
          "With trusted courier and logistics partners strictly to deliver your parcel",
          "With payment service providers to process authorized transactions",
          "To comply with applicable legal obligations or prevent fraud",
        ],
      },
      {
        heading: "4. Data Security",
        intro: "We implement appropriate safeguards to protect your personal information against unauthorized access, alteration, or disclosure:",
        points: [
          "Encrypted data transmission across checkout and browsing sessions",
          "Restricted internal access to customer order and delivery records",
          "We never store full card CVV or UPI PINs",
        ],
      },
      {
        heading: "5. Your Rights",
        intro: "You have the right to:",
        points: [
          "Access and update your name, phone number, or delivery address",
          "Request correction or deletion of your personal details where applicable",
          "Contact our support team for any privacy or account questions",
        ],
      },
      {
        heading: "6. Changes to This Policy",
        intro: "We may update this Privacy Policy from time to time.",
        points: [
          "Any updates will be posted on this page along with the revised 'Last updated' date.",
        ],
      },
      {
        heading: "7. Contact Us",
        intro: "If you have any questions about this Privacy Policy, please contact us:",
        points: [
          `Email: ${STORE_EMAIL}`,
          `Phone / WhatsApp: ${STORE_PHONE}`,
          "Address: Moinabad, Telangana, India",
        ],
      },
    ],
  },
  refund: {
    badge: "HELP & LEGAL",
    title: "Returns, Refunds & Replacement Policy",
    subtitle: "Please read our policy carefully before making a purchase.",
    updated: "Last updated: December 2026",
    highlightsTitle: "Policy At A Glance",
    highlights: [
      { icon: "🚫", title: "Final Sale", desc: "All sales are final. No returns, exchanges, or replacements for personal preference." },
      { icon: "📦", title: "Wrong or Damaged", desc: "Raise a request within 24 hours of delivery with a full opening video." },
      { icon: "🔍", title: "Inspection", desc: "All requests are reviewed and inspected by our boutique team." },
      { icon: "💳", title: "Refund", desc: "Approved refunds are credited within 5–10 working days." },
    ],
    sections: [
      {
        heading: "Returns, Refunds & Replacement Policy",
        intro: "All sales made on Bhavani Boutique are final. We do not accept general returns, size/color exchanges, or replacements once delivered.",
        points: [
          "Please review product fabric details, color shade, and size selections carefully before placing an order.",
          "Slight color variations due to camera, studio lighting, or screen brightness are normal and not eligible for return.",
        ],
      },
      {
        heading: "Wrong or Damaged Product",
        intro: "If you receive a wrong product, missing piece, or damaged item:",
        points: [
          "You must raise a request on WhatsApp (+91 91214 92505) within 24 hours of parcel delivery.",
          "A continuous, unedited parcel opening video from the sealed package stage is mandatory for verification.",
        ],
      },
      {
        heading: "Inspection & Approval",
        intro: "How we verify claims:",
        points: [
          "All requests and unboxing videos are reviewed and inspected by our team.",
          "Requests raised after 24 hours of delivery or without a clear uncut opening video will not be accepted.",
          "Items must remain unused, unwashed, and in original condition with tags/packaging intact.",
        ],
      },
      {
        heading: "Refund Process",
        intro: "When a refund is approved:",
        points: [
          "Once the request is approved after inspection (or if an ordered item is unavailable after payment), the refund is initiated to the original payment method / UPI / bank account.",
          "Refunds are typically credited within 5 to 10 working days depending on your bank or UPI provider.",
        ],
      },
    ],
  },
  shipping: {
    badge: "HELP & LEGAL",
    title: "Shipping Information",
    subtitle: "Enjoy free, reliable delivery of your order across India with a consistent delivery timeline.",
    updated: "Last updated: December 2026",
    highlightsTitle: "Our Simple Shipping Policy",
    highlights: [
      { icon: "🚚", title: "Standard Dispatch", desc: "We offer a clean, reliable dispatch process for all orders." },
      { icon: "🕒", title: "10 Working Days", desc: "Estimated delivery within 10 working days across India." },
      { icon: "🎁", title: "Free Shipping", desc: "All orders are shipped free of charge across India with zero extra delivery fee." },
    ],
    stepsTitle: "How It Works",
    steps: [
      { step: "1", title: "Order Confirmation", desc: "We confirm your order after payment and begin processing within 24 working hours." },
      { step: "2", title: "Quality Check & Packaging", desc: "Each saree or dress undergoes a quality check and is neatly packed for transit." },
      { step: "3", title: "Dispatch & Tracking", desc: "Your order is handed over to our courier partner and tracking details are shared." },
      { step: "4", title: "Delivery", desc: "Your parcel arrives at your doorstep within the estimated delivery timeframe." },
    ],
    notesTitle: "Important Notes",
    notes: [
      { title: "Order Processing Time", desc: "Most orders are processed and dispatched within 24–48 working hours (excluding Sundays and public holidays). Delivery timelines run from the date of dispatch." },
      { title: "Delivery Timeline & Tracking", desc: "Standard delivery is within 10 working days across India. Once dispatched, tracking details are shared via WhatsApp, SMS, or email so you can follow your shipment." },
      { title: "Delivery Attempts", desc: "Courier partners typically make up to 2–3 delivery attempts. Please keep your phone reachable so the delivery executive can contact you easily." },
    ],
    sections: [],
  },
  terms: {
    badge: "HELP & LEGAL",
    title: "Terms and Conditions",
    subtitle: "Welcome to Bhavani Boutique. By accessing or using our website and purchasing products, you agree to be bound by these terms.",
    updated: "Last updated: December 2026",
    highlightsTitle: "Key Terms Overview",
    highlights: [
      { icon: "📄", title: "Business", desc: "Bhavani Boutique · Moinabad, Telangana, India." },
      { icon: "🛍", title: "Products", desc: "Sarees and dress collections subject to stock availability." },
      { icon: "💳", title: "Payments", desc: "Pricing in INR (inclusive of GST) and advance payment confirmation." },
      { icon: "🚚", title: "Delivery", desc: "Free shipping across India with estimated 10 working days delivery." },
    ],
    sections: [
      {
        heading: "1. Business Information",
        intro: "Official store details:",
        points: [
          "Store Name: Bhavani Boutique",
          "Location: Moinabad, Telangana, India",
          `Email: ${STORE_EMAIL} · Phone / WhatsApp: ${STORE_PHONE}`,
        ],
      },
      {
        heading: "2. Nature of Business",
        intro: "Bhavani Boutique offers handpicked sarees and stitched/unstitched dress sets through this storefront.",
        points: [
          "All products displayed are subject to stock availability at the time of order confirmation.",
        ],
      },
      {
        heading: "3. Pricing & Payments",
        intro: "Pricing and payment rules:",
        points: [
          "All prices listed on the website are in Indian Rupees (INR) and include applicable GST.",
          "Orders are confirmed upon successful payment via UPI, Card, Netbanking, or Wallet.",
          "Prices, discounts, and festive offers may change without prior notice.",
        ],
      },
      {
        heading: "4. Order Confirmation & Dispatch",
        intro: "Order processing guidelines:",
        points: [
          "Please provide accurate name, mobile number, complete address, and 6-digit pincode at checkout.",
          "If an order cannot be fulfilled due to sudden stock unavailability, our team will inform you and arrange a refund as per our policy.",
        ],
      },
      {
        heading: "5. Shipping & Delivery",
        intro: "Delivery terms:",
        points: [
          "Free shipping is provided across India with an estimated delivery window of up to 10 working days.",
          "Occasional courier delays due to weather, festivals, or logistics disruptions are outside our direct control.",
        ],
      },
      {
        heading: "6. Returns, Refunds & Cancellations",
        intro: "Returns and refunds are governed by our Returns, Refunds & Replacement Policy:",
        points: [
          "No general returns or exchanges; opening video within 24 hours is mandatory for damaged or wrong item claims.",
          "Approved refunds are credited within 5–10 working days.",
        ],
      },
      {
        heading: "7. Intellectual Property",
        intro: "Content ownership:",
        points: [
          "All text, banners, logos, and catalog presentation on Bhavani Boutique belong to the store and should not be copied or reused without permission.",
        ],
      },
      {
        heading: "8. Governing Law & Jurisdiction",
        intro: "Applicable law:",
        points: [
          "These Terms and Conditions are governed by the laws of India, with courts in Telangana having jurisdiction over disputes.",
        ],
      },
    ],
  },
  about: {
    badge: "OUR STORY",
    title: "About Us",
    subtitle: "Rooted in tradition and crafted for graceful everyday & festive elegance.",
    updated: "Bhavani Boutique · Moinabad, Telangana",
    highlightsTitle: "Why Shop With Bhavani Boutique",
    highlights: [
      { icon: "✨", title: "Curated Weaves", desc: "Silk sarees, handloom collections, and 3-piece dress sets." },
      { icon: "🇮🇳", title: "Free Pan-India Shipping", desc: "Safe doorstep delivery across India within 10 working days." },
      { icon: "🎥", title: "Personal Support", desc: "Direct WhatsApp assistance & live video shopping guidance." },
    ],
    sections: [
      {
        heading: "1. Who We Are",
        intro: "Based in Moinabad, Telangana, Bhavani Boutique brings together traditional weaves and stylish festive dresses:",
        points: [
          "Featuring Kanchi Pattu, Dharmavaram, Uppada, Gadwal, Banarasi, Kalamkari, and festive dress sets.",
          "Each piece is chosen for fabric quality, comfort, and timeless appeal.",
        ],
      },
      {
        heading: "2. Connect With Us",
        intro: "Reach out anytime:",
        points: [
          `WhatsApp / Call: ${STORE_PHONE} · Email: ${STORE_EMAIL}`,
          `Instagram: ${INSTAGRAM_HANDLE} · YouTube: @bhavanifashions5578`,
        ],
      },
    ],
  },
};

const NET_BANKING_BANKS = [
  { name: "Karnataka Bank Ltd", code: "KBL", accent: "#a11d21" },
  { name: "Karur Vysya Bank", code: "KVB", accent: "#1d4ed8" },
  { name: "Punjab & Sind Bank", code: "PSB", accent: "#0f766e" },
  { name: "Punjab National Bank – Corporate", code: "PNBC", accent: "#881337" },
  { name: "RBL Bank", code: "RBL", accent: "#1e3a8a" },
  { name: "Saraswat Bank", code: "SRC", accent: "#0369a1" },
  { name: "South Indian Bank", code: "SIB", accent: "#b91c1c" },
  { name: "Tamilnad Mercantile Bank Ltd", code: "TMB", accent: "#0f766e" },
  { name: "UCO Bank", code: "UCO", accent: "#1d4ed8" },
  { name: "Union Bank of India", code: "UBI", accent: "#be123c" },
  { name: "Yes Bank Ltd", code: "YES", accent: "#0284c7" },
  { name: "State Bank of India (SBI)", code: "SBI", accent: "#1d4ed8" },
  { name: "HDFC Bank", code: "HDFC", accent: "#004c8f" },
  { name: "ICICI Bank", code: "ICICI", accent: "#ae275f" },
  { name: "Axis Bank", code: "AXIS", accent: "#97144d" },
  { name: "Kotak Mahindra Bank", code: "KOTAK", accent: "#ed1c24" },
  { name: "Bank of Baroda", code: "BOB", accent: "#f26522" },
  { name: "Bank of India", code: "BOI", accent: "#005696" },
  { name: "Bank of Maharashtra", code: "BOM", accent: "#0066b2" },
  { name: "Canara Bank", code: "CANARA", accent: "#0072bc" },
  { name: "Central Bank of India", code: "CBI", accent: "#005a9c" },
  { name: "Indian Bank", code: "INDIAN", accent: "#0033a0" },
  { name: "Indian Overseas Bank", code: "IOB", accent: "#0055a5" },
  { name: "Punjab National Bank", code: "PNB", accent: "#881337" },
  { name: "Bandhan Bank", code: "BANDHAN", accent: "#c8102e" },
  { name: "CSB Bank", code: "CSB", accent: "#1e3a8a" },
  { name: "City Union Bank", code: "CUB", accent: "#7c2d12" },
  { name: "DCB Bank", code: "DCB", accent: "#0f4c81" },
  { name: "Dhanlaxmi Bank", code: "DLB", accent: "#991b1b" },
  { name: "Federal Bank", code: "FEDERAL", accent: "#004b8d" },
  { name: "IDBI Bank", code: "IDBI", accent: "#006847" },
  { name: "IDFC First Bank", code: "IDFC", accent: "#9d1d20" },
  { name: "IndusInd Bank", code: "INDUS", accent: "#800000" },
  { name: "Jammu & Kashmir Bank", code: "J&K", accent: "#00529b" },
  { name: "Nainital Bank", code: "NB", accent: "#1e40af" },
];

const TOP_ANNOUNCEMENTS = [
  "Free Shipping Across India · Delivery 10 Working Days",
  "Fast Dispatch Within 24 Hours · Safe Delivery Across India",
  "Live Video Shopping Available Before Delivery · GPay, PhonePe & Paytm",
  "100% Authentic Sarees & Dresses · Order Easily on WhatsApp",
];

const REFERENCE_SIZES = ["M", "L", "XL", "XXL"];

const CATEGORY_GROUPS = [
  {
    group: "Silk Sarees",
    items: [
      "Kanchi Pattu Sarees",
      "Dharmavaram",
      "Uppada",
      "Gadwal",
      "Mysore",
      "Banarasi",
      "Venkatagiri",
      "Dola Silk",
      "Russian Silk Sarees",
    ],
  },
  {
    group: "Handloom & Traditional",
    items: [
      "Jamdani",
      "Kalamkari",
      "Kota",
      "Mangalagiri",
      "Lenin Silk Sarees",
    ],
  },
  {
    group: "Designer Sarees",
    items: [
      "Georgette",
      "Crepe Silk",
      "Chinon Silk",
      "Rangoli Silk",
      "Model Silk",
      "Paper Silk",
    ],
  },
  {
    group: "Dresses",
    items: [
      "3-Piece Sets",
      "Cotton Kurti Sets",
      "Festive Anarkali",
      "Straight Suit Sets",
    ],
  },
];

const ALL_CATEGORIES_LIST = [
  "Kanchi Pattu Sarees",
  "Dharmavaram",
  "Uppada",
  "Gadwal",
  "Mysore",
  "Banarasi",
  "Venkatagiri",
  "Dola Silk",
  "Russian Silk Sarees",
  "Jamdani",
  "Kalamkari",
  "Kota",
  "Mangalagiri",
  "Lenin Silk Sarees",
  "Georgette",
  "Crepe Silk",
  "Chinon Silk",
  "Rangoli Silk",
  "Model Silk",
  "Paper Silk",
  "3-Piece Sets",
  "Cotton Kurti Sets",
  "Festive Anarkali",
  "Straight Suit Sets",
];

const CIRCLE_IMAGES = [
  "/images/products/category/silk-saree.svg",
  "/images/products/category/cotton-dress.svg",
  "/images/products/category/handloom-saree.svg",
];

const REQUESTED_CIRCLE_ITEMS = [
  { title: "Banaras", groupName: "Silk Sarees", subName: "Banarasi" },
  { title: "Banarasi Viscose", groupName: "Silk Sarees", subName: "Banarasi" },
  { title: "Chiffon", groupName: "Designer Sarees", subName: "Georgette" },
  { title: "Chinon", groupName: "Designer Sarees", subName: "Chinon Silk" },
  { title: "Crepe Silk", groupName: "Designer Sarees", subName: "Crepe Silk" },
  { title: "Designer Wear Dresses", groupName: "Dresses", subName: "Festive Anarkali" },
  { title: "Georgette", groupName: "Designer Sarees", subName: "Georgette" },
  { title: "Raw Silk", groupName: "Silk Sarees", subName: "Dola Silk" },
  { title: "Khadi Cotton", groupName: "Handloom & Traditional", subName: "Kota" },
  { title: "Khadi Georgette", groupName: "Designer Sarees", subName: "Georgette" },
  { title: "Lehengas", groupName: "Dresses", subName: "3-Piece Sets" },
  { title: "Mul Cotton", groupName: "Handloom & Traditional", subName: "Mangalagiri" },
  { title: "Others", groupName: "Handloom & Traditional", subName: "Jamdani" },
  { title: "Pattu Sarees", groupName: "Silk Sarees", subName: "Kanchi Pattu Sarees" },
  { title: "Pure Cotton", groupName: "Dresses", subName: "Cotton Kurti Sets" },
  { title: "Space Silk", groupName: "Designer Sarees", subName: "Model Silk" },
  { title: "Tissue", groupName: "Silk Sarees", subName: "Uppada" },
  { title: "Tussar", groupName: "Silk Sarees", subName: "Gadwal" },
  { title: "Viscose", groupName: "Silk Sarees", subName: "Mysore" },
];

const ALL_CATEGORY_CIRCLES = REQUESTED_CIRCLE_ITEMS.map((item, idx) => ({
  title: item.title,
  type: "sub",
  groupName: item.groupName,
  subName: item.subName,
  image: CIRCLE_IMAGES[idx % CIRCLE_IMAGES.length],
}));

const COLOR_OPTIONS = [
  { name: "Black", code: "BLA", hex: "#1c1917" },
  { name: "Yellow", code: "YEL", hex: "#eab308" },
  { name: "Brown", code: "BRO", hex: "#78350f" },
  { name: "Maroon", code: "MAR", hex: "#6d123f" },
  { name: "Red", code: "RED", hex: "#dc2626" },
  { name: "Gold", code: "GOL", hex: "#d4af37" },
  { name: "Mustard", code: "MUS", hex: "#d97706" },
  { name: "Green", code: "GRE", hex: "#15803d" },
  { name: "Blue", code: "BLU", hex: "#1d4ed8" },
  { name: "Pink", code: "PIN", hex: "#db2777" },
  { name: "Purple", code: "PUR", hex: "#7e22ce" },
  { name: "White", code: "WHI", hex: "#f5f5f4" },
];

const COLOR_CODE_MAP = Object.fromEntries(COLOR_OPTIONS.map((c) => [c.name, c.code]));

const TRUST_CARDS = [
  { title: "Free Shipping", subtitle: "Across India.", type: "shipping", color: "#2563eb", bg: "#eff6ff" },
  { title: "Secure Payments", subtitle: "Google Pay, PhonePe & Paytm supported.", type: "payment", color: "#7c3aed", bg: "#f5f3ff" },
  { title: "Delivery 10 Working Days", subtitle: "Safe dispatch across India.", type: "video", color: "#d97706", bg: "#fffbeb" },
  { title: "100% Authentic", subtitle: "No Return · Opening video required.", type: "authentic", color: "#15803d", bg: "#f0fdf4" },
];

const SAREES = [
  {
    id: 1,
    code: "BB-KL301",
    name: "Fully stitched Kalamkari 3 piece dress in cotton",
    rating: "4.9",
    reviews: 142,
    offer: "Festive Special Offer",
    estimatedDelivery: "10 working days",
    description:
      "Fully stitched Kalamkari 3 piece dress in cotton. Includes stitched top, bottom, and matching dupatta for everyday and festive comfort.",
    fabric: "Kalamkari Cotton",
    fabricDetails: "Pure breathable Kalamkari printed cotton with soft comfort and neat stitching.",
    careInstructions: "NA",
    mainGroup: "Dresses",
    subCategory: "3-Piece Sets",
    color: "Black",
    availableColors: ["Yellow", "Black", "Brown"],
    isNewArrival: true,
    price: 1899,
    mrp: 2999,
    discount: "SAVE 37%",
    soldOut: false,
    image:
      "/images/products/BB-KL301.jpg",
  },
  {
    id: 2,
    code: "BB-KP4200",
    name: "Kanchi Pattu Bridal Silk Saree",
    rating: "4.9",
    reviews: 142,
    offer: "Flat Festive Offer + Free Gift Box",
    estimatedDelivery: "10 working days",
    description:
      "Rich traditional Kanchi Pattu silk saree with intricate border and grand pallu for bridal and festive occasions.",
    fabric: "Pure Silk & Zari",
    fabricDetails: "Rich silk weave with traditional zari border and smooth festive drape.",
    careInstructions: "NA",
    mainGroup: "Silk Sarees",
    subCategory: "Kanchi Pattu Sarees",
    color: "Maroon",
    availableColors: ["Gold", "Maroon", "Green"],
    isNewArrival: true,
    price: 4200,
    mrp: 7500,
    discount: "SAVE 44%",
    soldOut: false,
    image:
      "/images/products/BB-KP4200.jpg",
  },
  {
    id: 3,
    code: "BB-DH3800",
    name: "Dharmavaram Zari Border Saree",
    rating: "4.8",
    reviews: 98,
    offer: "Festive Offer · Save ₹2,600 on MRP",
    estimatedDelivery: "10 working days",
    description:
      "Classic Dharmavaram zari border saree featuring rich double-tone sheen and graceful drape.",
    fabric: "Silk & Cotton Mix",
    fabricDetails: "Balanced silk-cotton blend with classic zari border finish.",
    careInstructions: "NA",
    mainGroup: "Silk Sarees",
    subCategory: "Dharmavaram",
    color: "Gold",
    availableColors: ["Gold", "Red", "Brown"],
    isNewArrival: true,
    price: 3800,
    mrp: 6400,
    discount: "SAVE 41%",
    soldOut: false,
    image:
      "/images/products/BB-DH3800.jpg",
  },
  {
    id: 4,
    code: "BB-UP3450",
    name: "Uppada Jamdani Tissue Silk Saree",
    rating: "4.8",
    reviews: 86,
    offer: "New Arrival Offer · Free Express Dispatch",
    estimatedDelivery: "10 working days",
    description:
      "Feather-light Uppada tissue silk saree adorned with delicate Jamdani motifs.",
    fabric: "Tissue & Cotton Silk",
    fabricDetails: "Lightweight tissue and cotton-silk texture with woven motifs.",
    careInstructions: "NA",
    mainGroup: "Silk Sarees",
    subCategory: "Uppada",
    color: "Pink",
    availableColors: ["Pink", "Yellow", "Purple"],
    isNewArrival: true,
    price: 3450,
    mrp: 5800,
    discount: "SAVE 40%",
    soldOut: false,
    image:
      "/images/products/BB-UP3450.jpg",
  },
  {
    id: 5,
    code: "BB-GD4500",
    name: "Gadwal Contrast Korvai Silk Saree",
    rating: "4.9",
    reviews: 115,
    offer: "Bridal & Festive Special Offer",
    estimatedDelivery: "10 working days",
    description:
      "Signature Gadwal contrast Korvai border saree pairing a rich body with a contrasting border.",
    fabric: "Korvai Silk & Cotton",
    fabricDetails: "Traditional Korvai weave with rich body and contrast border.",
    careInstructions: "NA",
    mainGroup: "Silk Sarees",
    subCategory: "Gadwal",
    color: "Green",
    availableColors: ["Green", "Maroon", "Yellow"],
    isNewArrival: false,
    price: 4500,
    mrp: 8200,
    discount: "SAVE 45%",
    soldOut: false,
    image:
      "/images/products/BB-GD4500.jpg",
  },
  {
    id: 6,
    code: "BB-DR1599",
    name: "Festive Anarkali Dress with Dupatta",
    rating: "4.9",
    reviews: 92,
    offer: "Festive Dress Offer · Save 40%",
    estimatedDelivery: "10 working days",
    description:
      "Fully stitched festive Anarkali 3 piece set with flowing flared top, bottom, and dupatta.",
    fabric: "Cotton Silk",
    fabricDetails: "Soft cotton-silk blend with gentle sheen and comfortable flare.",
    careInstructions: "NA",
    mainGroup: "Dresses",
    subCategory: "Festive Anarkali",
    color: "Pink",
    availableColors: ["Pink", "Gold", "Black"],
    isNewArrival: true,
    price: 1599,
    mrp: 2699,
    discount: "SAVE 40%",
    soldOut: false,
    image:
      "/images/products/BB-DR1599.jpg",
  },
  {
    id: 7,
    code: "BB-DR0999",
    name: "Everyday Cotton Straight Suit Set",
    rating: "4.7",
    reviews: 76,
    offer: "Daily Wear Special · Save 35%",
    estimatedDelivery: "10 working days",
    description:
      "Fully stitched straight cut 3 piece suit set in soft breathable cotton for daily comfort.",
    fabric: "Cotton",
    fabricDetails: "Pure everyday cotton fabric with soft feel and clean tailoring.",
    careInstructions: "NA",
    mainGroup: "Dresses",
    subCategory: "Straight Suit Sets",
    color: "Green",
    availableColors: ["Green", "Blue", "White"],
    isNewArrival: false,
    price: 999,
    mrp: 1549,
    discount: "SAVE 35%",
    soldOut: false,
    image:
      "/images/products/BB-DR0999.jpg",
  },
  {
    id: 8,
    code: "BB-DR1450",
    name: "Designer Cotton 3-Piece Set",
    rating: "4.8",
    reviews: 64,
    offer: "New Dress Edit · Save 39%",
    estimatedDelivery: "10 working days",
    description:
      "Fully stitched designer 3 piece dress set in fine cotton with neat finishing and matching dupatta.",
    fabric: "Cotton",
    fabricDetails: "Fine breathable cotton weave suitable for regular and festive wear.",
    careInstructions: "NA",
    mainGroup: "Dresses",
    subCategory: "Cotton Kurti Sets",
    color: "Yellow",
    availableColors: ["Yellow", "Gold", "Black"],
    isNewArrival: false,
    price: 1450,
    mrp: 2399,
    discount: "SAVE 39%",
    soldOut: false,
    image:
      "/images/products/BB-DR1450.jpg",
  },
];

const BANNER_SLIDES = [
  { src: "/flex-1.jpg", alt: "Bhavani Boutique Banner 1", targetGroup: "Silk Sarees" },
  { src: "/flex-2.jpg", alt: "Bhavani Boutique Banner 2", targetGroup: "Dresses" },
];

const FALLBACK_PINCODES = {
  "508126": { area: "Bibinagar S.O", city: "Nalgonda", state: "Telangana", country: "India" },
  "500075": { area: "Moinabad S.O", city: "Rangareddy", state: "Telangana", country: "India" },
  "500003": { area: "Secunderabad H.O", city: "Hyderabad", state: "Telangana", country: "India" },
  "500001": { area: "Hyderabad G.P.O", city: "Hyderabad", state: "Telangana", country: "India" },
};

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="20" y1="20" x2="16.2" y2="16.2" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function HeartIcon({ filled }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill={filled ? "#dc2626" : "none"} stroke={filled ? "#dc2626" : "currentColor"} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function GPayMiniIcon() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "1px", backgroundColor: "#ffffff", color: "#1c1917", padding: "2px 6px", borderRadius: "999px", fontSize: "10px", fontWeight: 800, lineHeight: 1.1 }}>
      <span style={{ color: "#4285F4" }}>G</span>
      <span style={{ color: "#EA4335" }}>P</span>
      <span style={{ color: "#FBBC05" }}>a</span>
      <span style={{ color: "#34A853" }}>y</span>
    </span>
  );
}

function PhonePeMiniIcon() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: "19px", height: "19px", borderRadius: "999px", backgroundColor: "#5f259f", color: "#ffffff", border: "1.5px solid #ffffff", fontSize: "9.5px", fontWeight: 800, lineHeight: 1 }}>
      Pe
    </span>
  );
}

function PaytmMiniIcon() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", backgroundColor: "#00baf2", color: "#ffffff", border: "1.5px solid #ffffff", borderRadius: "999px", padding: "2px 6px", fontSize: "9.5px", fontWeight: 800, lineHeight: 1.1 }}>
      Paytm
    </span>
  );
}

function TrustIcon({ type }) {
  if (type === "shipping") {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="1" y="3" width="15" height="13" rx="2" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    );
  }
  if (type === "payment") {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    );
  }
  if (type === "video") {
    return (
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 15" />
      </svg>
    );
  }
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function SocialLogoIcon({ type }) {
  if (type === "instagram") {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    );
  }
  if (type === "youtube") {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
      </svg>
    );
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

const UNIFIED_FONT = "'Plus Jakarta Sans', Arial, sans-serif";

export default function App() {
  const contactSectionRef = useRef(null);
  const productsSectionRef = useRef(null);
  const checkoutSectionRef = useRef(null);
  const infoPageTopRef = useRef(null);
  const ordersPageTopRef = useRef(null);
  const circleScrollRef = useRef(null);
  const rowRefs = useRef({});
  const detailPageTopRef = useRef(null);
  const detailImageGalleryRef = useRef(null);
  const similarProductsSectionRef = useRef(null);
  const headerNavRef = useRef(null);
  const skipNextPopstateRef = useRef(false);

  const [navMode, setNavMode] = useState("Home");
  const [activeGroup, setActiveGroup] = useState("");
  const [activeSubCategory, setActiveSubCategory] = useState("");
  const [openDropdownGroup, setOpenDropdownGroup] = useState("");
  const [hoveredNavKey, setHoveredNavKey] = useState("");
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  const [activeInfoPage, setActiveInfoPage] = useState("");
  const [isOrdersPageOpen, setIsOrdersPageOpen] = useState(false);
  const [redirectToOrdersAfterLogin, setRedirectToOrdersAfterLogin] = useState(false);
  const [orderHistory, setOrderHistory] = useState([]);

  const [isCategoryFilterOpen, setIsCategoryFilterOpen] = useState(false);
  const [isAvailabilityFilterOpen, setIsAvailabilityFilterOpen] = useState(false);
  const [isColorFilterOpen, setIsColorFilterOpen] = useState(false);

  const [minPrice, setMinPrice] = useState(500);
  const [maxPrice, setMaxPrice] = useState(5000);
  const [selectedColor, setSelectedColor] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [availabilityFilter, setAvailabilityFilter] = useState("All");
  const [priceFilterActive, setPriceFilterActive] = useState(false);

  const [draftMinPrice, setDraftMinPrice] = useState(500);
  const [draftMaxPrice, setDraftMaxPrice] = useState(5000);
  const [draftColor, setDraftColor] = useState("");
  const [draftCategory, setDraftCategory] = useState("");
  const [draftAvailability, setDraftAvailability] = useState("All");

  const [showSearchBar, setShowSearchBar] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [loginInput, setLoginInput] = useState("");
  const [loggedInUser, setLoggedInUser] = useState("");

  const [wishlist, setWishlist] = useState([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [shareCopiedMsg, setShareCopiedMsg] = useState("");

  const [fullscreenPhoto, setFullscreenPhoto] = useState(null);

  const [activeProductModal, setActiveProductModal] = useState(null);
  const [modalSize, setModalSize] = useState("");
  const [modalColor, setModalColor] = useState("");
  const [modalQty, setModalQty] = useState(1);
  const [showSizePrompt, setShowSizePrompt] = useState(false);

  const [confirmBuyItem, setConfirmBuyItem] = useState(null);
  const [confirmQty, setConfirmQty] = useState(1);

  const [hoveredCardId, setHoveredCardId] = useState(null);
  const [cart, setCart] = useState([]);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const [isGatewayModalOpen, setIsGatewayModalOpen] = useState(false);
  const [gatewayTab, setGatewayTab] = useState("UPI");
  const [gatewayBank, setGatewayBank] = useState("Karnataka Bank Ltd");
  const [bankSearchQuery, setBankSearchQuery] = useState("");
  const [gatewayWallet, setGatewayWallet] = useState("PhonePe");
  const [scannerImgError, setScannerImgError] = useState(false);

  const [checkoutError, setCheckoutError] = useState("");
  const [fullName, setFullName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [pincodeResult, setPincodeResult] = useState(null);
  const [pincodeError, setPincodeError] = useState("");
  const [areaName, setAreaName] = useState("");
  const [cityName, setCityName] = useState("");
  const [stateName, setStateName] = useState("");
  const [countryRegion, setCountryRegion] = useState("India");
  const [apartmentLandmark, setApartmentLandmark] = useState("");
  const [completeAddress, setCompleteAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [razorpayOrderId, setRazorpayOrderId] = useState("");
  const [razorpayOrderCreated, setRazorpayOrderCreated] = useState(false);
  const [paymentVerified, setPaymentVerified] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.history.state || !window.history.state.bbView) {
      window.history.replaceState({ bbView: "Home" }, "");
    }

    const handlePopState = () => {
      if (skipNextPopstateRef.current) {
        skipNextPopstateRef.current = false;
        return;
      }

      if (openDropdownGroup) {
        setOpenDropdownGroup("");
        return;
      }
      if (fullscreenPhoto) {
        setFullscreenPhoto(null);
        return;
      }
      if (confirmBuyItem) {
        setConfirmBuyItem(null);
        return;
      }
      if (isGatewayModalOpen) {
        setIsGatewayModalOpen(false);
        return;
      }
      if (isLoginOpen) {
        setIsLoginOpen(false);
        setRedirectToOrdersAfterLogin(false);
        return;
      }
      if (isOrdersPageOpen) {
        setIsOrdersPageOpen(false);
        return;
      }
      if (activeInfoPage) {
        setActiveInfoPage("");
        return;
      }
      if (activeProductModal) {
        setActiveProductModal(null);
        return;
      }
      if (isCheckoutOpen) {
        setIsCheckoutOpen(false);
        return;
      }
      if (navMode !== "Home" || activeGroup || activeSubCategory) {
        setNavMode("Home");
        setActiveGroup("");
        setActiveSubCategory("");
        setFilterCategory("");
        setDraftCategory("");
        setPriceFilterActive(false);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [
    openDropdownGroup,
    fullscreenPhoto,
    confirmBuyItem,
    isGatewayModalOpen,
    isLoginOpen,
    isOrdersPageOpen,
    activeInfoPage,
    activeProductModal,
    isCheckoutOpen,
    navMode,
    activeGroup,
    activeSubCategory,
  ]);

  const pushViewHistory = (viewTag) => {
    if (typeof window === "undefined") return;
    try {
      window.history.pushState({ bbView: viewTag, ts: Date.now() }, "");
    } catch {
      // Ignore history push errors in restricted contexts
    }
  };

  const resetToHomeView = (fromPopstate = false) => {
    if (!fromPopstate && typeof window !== "undefined" && window.history.state?.bbView && window.history.state.bbView !== "Home") {
      skipNextPopstateRef.current = true;
      window.history.replaceState({ bbView: "Home" }, "");
    }
    setActiveProductModal(null);
    setConfirmBuyItem(null);
    setIsCheckoutOpen(false);
    setActiveInfoPage("");
    setIsOrdersPageOpen(false);
    setNavMode("Home");
    setActiveGroup("");
    setActiveSubCategory("");
    setOpenDropdownGroup("");
    setMinPrice(500);
    setMaxPrice(5000);
    setSelectedColor("");
    setFilterCategory("");
    setAvailabilityFilter("All");
    setPriceFilterActive(false);
    setDraftMinPrice(500);
    setDraftMaxPrice(5000);
    setDraftColor("");
    setDraftCategory("");
    setDraftAvailability("All");
    setSearchQuery("");
  };

  const openInfoPage = (pageKey) => {
    pushViewHistory(`info-${pageKey}`);
    setOpenDropdownGroup("");
    setActiveProductModal(null);
    setIsCheckoutOpen(false);
    setIsOrdersPageOpen(false);
    setActiveInfoPage(pageKey);
    setTimeout(() => {
      if (infoPageTopRef.current) {
        infoPageTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 40);
  };

  const handleOpenOrdersFlow = () => {
    setOpenDropdownGroup("");
    if (!loggedInUser) {
      setRedirectToOrdersAfterLogin(true);
      setIsLoginOpen(true);
      return;
    }
    pushViewHistory("orders");
    setActiveProductModal(null);
    setIsCheckoutOpen(false);
    setActiveInfoPage("");
    setIsOrdersPageOpen(true);
    setTimeout(() => {
      if (ordersPageTopRef.current) {
        ordersPageTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 40);
  };

  useEffect(() => {
    if (!openDropdownGroup) return;
    const handleOutsideClick = (event) => {
      if (headerNavRef.current && !headerNavRef.current.contains(event.target)) {
        setOpenDropdownGroup("");
      }
    };
    const handleEscKey = (event) => {
      if (event.key === "Escape") {
        setOpenDropdownGroup("");
      }
    };
    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscKey);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscKey);
    };
  }, [openDropdownGroup]);

  useEffect(() => {
    const annTimer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % TOP_ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(annTimer);
  }, []);

  const [hoveredCircleTitle, setHoveredCircleTitle] = useState("");
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevSlide = () => setSlideIndex((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
  const handleNextSlide = () => setSlideIndex((prev) => (prev + 1) % BANNER_SLIDES.length);

  const filteredBanks = NET_BANKING_BANKS.filter((bank) =>
    bank.name.toLowerCase().includes(bankSearchQuery.trim().toLowerCase())
  );

  useEffect(() => {
    if (!RAZORPAY_KEY_ID) return;
    if (document.getElementById("razorpay-checkout-js")) return;
    const script = document.createElement("script");
    script.id = "razorpay-checkout-js";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  const scrollToCheckoutSection = () => {
    setTimeout(() => {
      if (checkoutSectionRef.current) {
        checkoutSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  };

  const showFilterSidebar =
    !isCheckoutOpen &&
    !activeInfoPage &&
    !isOrdersPageOpen &&
    (navMode === "Group" || navMode === "Sub" || navMode === "New Arrivals");

  // అన్ని కేటగిరీల్లో ఫోటోలు డిస్ప్లే అవ్వాలి. కస్టమర్ Apply కొట్టినప్పుడు లేదా సెర్చ్/కలర్/అవైలబిలిటీ సెలెక్ట్ చేసినప్పుడు మాత్రమే ఫిల్టర్ వర్తిస్తుంది.
  const filteredSarees = SAREES.filter((saree) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      saree.name.toLowerCase().includes(q) ||
      saree.code.toLowerCase().includes(q) ||
      saree.subCategory.toLowerCase().includes(q) ||
      saree.mainGroup.toLowerCase().includes(q);

    const matchesPrice = !priceFilterActive || (saree.price >= Number(minPrice) && saree.price <= Number(maxPrice));

    const matchesColor =
      !selectedColor ||
      saree.color === selectedColor ||
      (saree.availableColors && saree.availableColors.includes(selectedColor));

    const matchesFilterCategory = !filterCategory || saree.subCategory === filterCategory;

    const matchesAvailability =
      availabilityFilter === "All" ||
      (availabilityFilter === "In Stock" && !saree.soldOut) ||
      (availabilityFilter === "Out of Stock" && saree.soldOut);

    return matchesSearch && matchesPrice && matchesColor && matchesFilterCategory && matchesAvailability;
  });

  const handleApplyFilters = () => {
    setMinPrice(draftMinPrice);
    setMaxPrice(draftMaxPrice);
    setSelectedColor(draftColor);
    setFilterCategory(draftCategory);
    setAvailabilityFilter(draftAvailability);
    setPriceFilterActive(true);

    if (draftCategory) {
      setNavMode("Sub");
      setActiveSubCategory(draftCategory);
    } else if (navMode === "Home") {
      setNavMode("New Arrivals");
    }
  };

  const handleClearFilters = () => {
    setDraftMinPrice(500);
    setDraftMaxPrice(5000);
    setDraftColor("");
    setDraftCategory("");
    setDraftAvailability("All");

    setMinPrice(500);
    setMaxPrice(5000);
    setSelectedColor("");
    setFilterCategory("");
    setAvailabilityFilter("All");
    setPriceFilterActive(false);
    setSearchQuery("");
  };

  const newArrivalSarees = SAREES.filter((s) => s.isNewArrival);
  const bestSellerSarees = SAREES.filter((s) => s.price >= 1400 || s.isNewArrival);
  const dressesCollectionItems = SAREES.filter((s) => s.mainGroup === "Dresses");
  const wishlistedSarees = SAREES.filter((s) => wishlist.includes(s.id));

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleShareProduct = async (saree) => {
    if (!saree) return;
    const shareText = `${saree.name} (${saree.code}) - ₹${saree.price.toLocaleString("en-IN")} at Bhavani Boutique`;
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";

    try {
      if (navigator.share) {
        await navigator.share({
          title: saree.name,
          text: shareText,
          url: shareUrl,
        });
        setShareCopiedMsg("Shared!");
      } else if (navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(`${shareText} · ${shareUrl}`);
        setShareCopiedMsg("Link Copied!");
      } else {
        setShareCopiedMsg("Copied!");
      }
    } catch {
      if (navigator.clipboard && shareUrl) {
        try {
          await navigator.clipboard.writeText(`${shareText} · ${shareUrl}`);
          setShareCopiedMsg("Link Copied!");
        } catch {
          setShareCopiedMsg("");
        }
      }
    }
    setTimeout(() => setShareCopiedMsg(""), 2200);
  };

  const openSelectOptionsModal = (saree) => {
    setOpenDropdownGroup("");
    setActiveInfoPage("");
    setIsOrdersPageOpen(false);
    pushViewHistory(`product-${saree.id}`);
    const defaultClr =
      saree.color ||
      (saree.availableColors && saree.availableColors[0]) ||
      "Black";
    setActiveProductModal(saree);
    setModalSize("");
    setModalColor(defaultClr);
    setModalQty(1);
    setShowSizePrompt(false);
    setShareCopiedMsg("");
    setTimeout(() => {
      if (detailPageTopRef.current) {
        detailPageTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 40);
  };

  const handleDetailArrowScroll = (direction) => {
    if (detailImageGalleryRef.current) {
      detailImageGalleryRef.current.scrollBy({
        top: direction * 260,
        behavior: "smooth",
      });
    }
    if (direction > 0 && similarProductsSectionRef.current) {
      similarProductsSectionRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else if (direction < 0 && detailPageTopRef.current) {
      detailPageTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleBuyNowClick = () => {
    if (!activeProductModal || activeProductModal.soldOut) return;
    if (!modalSize) {
      setShowSizePrompt(true);
      return;
    }
    const chosenClr = modalColor || activeProductModal.color;
    pushViewHistory("confirm-buy");
    setConfirmBuyItem({
      ...activeProductModal,
      color: chosenClr,
      size: modalSize,
      option: `Size: ${modalSize} · ${chosenClr}`,
    });
    setConfirmQty(Math.max(1, Number(modalQty) || 1));
    setActiveProductModal(null);
  };

  const handleConfirmBuyNowProceed = () => {
    if (!confirmBuyItem) return;
    const qtyToAdd = Math.max(1, Number(confirmQty) || 1);
    setCart([{ ...confirmBuyItem, qty: qtyToAdd }]);
    setConfirmBuyItem(null);
    setOrderPlaced(false);
    setCheckoutError("");
    setActiveInfoPage("");
    setIsOrdersPageOpen(false);
    pushViewHistory("checkout");
    setIsCheckoutOpen(true);
    scrollToCheckoutSection();
  };

  const openCheckoutFromBag = () => {
    setOpenDropdownGroup("");
    if (cart.length === 0) return;
    setActiveProductModal(null);
    setActiveInfoPage("");
    setIsOrdersPageOpen(false);
    setOrderPlaced(false);
    setCheckoutError("");
    pushViewHistory("checkout");
    setIsCheckoutOpen(true);
    scrollToCheckoutSection();
  };

  const handleCheckPincode = async (codeOverride) => {
    const cleanPin = (typeof codeOverride === "string" ? codeOverride : pinCode).replace(/\D/g, "").slice(0, 6);
    if (cleanPin.length !== 6) {
      setPincodeError("Please enter a valid 6-digit pincode.");
      setPincodeResult(null);
      return;
    }
    setPincodeError("");
    setPincodeLoading(true);

    try {
      const response = await fetch(`https://api.postalpincode.in/pincode/${cleanPin}`);
      const data = await response.json();
      if (Array.isArray(data) && data[0]?.Status === "Success" && data[0]?.PostOffice?.length > 0) {
        const po = data[0].PostOffice[0];
        const info = {
          pincode: cleanPin,
          area: po.Name || "",
          city: po.District || po.Division || "",
          state: po.State || "",
          country: po.Country || "India",
        };
        setPincodeResult(info);
        setAreaName(info.area);
        setCityName(info.city);
        setStateName(info.state);
        setCountryRegion(info.country);
      } else if (FALLBACK_PINCODES[cleanPin]) {
        const info = { pincode: cleanPin, ...FALLBACK_PINCODES[cleanPin] };
        setPincodeResult(info);
        setAreaName(info.area);
        setCityName(info.city);
        setStateName(info.state);
        setCountryRegion(info.country);
      } else {
        setPincodeResult(null);
        setPincodeError("Pincode not found in database. Please enter Area, City and State manually below.");
      }
    } catch {
      if (FALLBACK_PINCODES[cleanPin]) {
        const info = { pincode: cleanPin, ...FALLBACK_PINCODES[cleanPin] };
        setPincodeResult(info);
        setAreaName(info.area);
        setCityName(info.city);
        setStateName(info.state);
        setCountryRegion(info.country);
      } else {
        setPincodeResult(null);
        setPincodeError("Unable to auto-fetch right now. Please enter Area, City and State below.");
      }
    } finally {
      setPincodeLoading(false);
    }
  };

  const mrpSubtotal = cart.reduce((sum, item) => sum + (item.mrp || item.price) * item.qty, 0);
  const finalTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const productOffersSavings = Math.max(0, mrpSubtotal - finalTotal);

  const taxableAmount = finalTotal / 1.05;
  const totalGstAmount = finalTotal - taxableAmount;
  const cgstAmount = totalGstAmount / 2;
  const sgstAmount = totalGstAmount / 2;

  const upiIntentString = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${encodeURIComponent("Bhavani Boutique")}&am=${Number(finalTotal).toFixed(2)}&cu=INR`;

  const recordCompletedOrder = () => {
    const newOrder = {
      orderId: `BB-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
      customerName: fullName || loggedInUser || "Customer",
      phone: phoneNumber || loggedInUser || "",
      address: completeAddress || deliveryConfirmedLocation,
      payment: paymentMethod === "Netbanking" && gatewayBank ? `${paymentMethod} (${gatewayBank})` : paymentMethod,
      total: finalTotal,
      status: "Confirmed · Preparing Dispatch",
      items: cart.map((i) => ({ ...i })),
    };
    setOrderHistory((prev) => [newOrder, ...prev]);
    setOrderPlaced(true);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (!loginInput.trim()) return;
    const cleanUser = loginInput.trim();
    setLoggedInUser(cleanUser);
    setIsLoginOpen(false);
    setLoginInput("");

    if (redirectToOrdersAfterLogin) {
      setRedirectToOrdersAfterLogin(false);
      pushViewHistory("orders");
      setActiveProductModal(null);
      setIsCheckoutOpen(false);
      setActiveInfoPage("");
      setIsOrdersPageOpen(true);
      setTimeout(() => {
        if (ordersPageTopRef.current) {
          ordersPageTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 40);
    }
  };

  // PhonePe Payment Integration Functions
  const generatePhonePeOrderId = () => {
    return `BB_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
  };

  const createPhonePePayment = async (orderId, amount, mobileNumber) => {
    // In production, this should call your backend API which calls PhonePe's /v3/pay endpoint
    // For demo, we'll create a direct UPI intent that opens PhonePe app
    const upiString = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${encodeURIComponent("Bhavani Boutique")}&am=${Number(amount).toFixed(2)}&cu=INR&tn=${encodeURIComponent(`Order ${orderId}`)}&tr=${orderId}`;
    return upiString;
  };

  const openUPIApp = (upiString, appScheme = "upi://") => {
    // Try to open specific UPI app, fallback to generic UPI intent
    const link = document.createElement('a');
    link.href = upiString;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const initiatePhonePePayment = (amount, orderId) => {
    const upiString = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${encodeURIComponent("Bhavani Boutique")}&am=${Number(amount).toFixed(2)}&cu=INR&tn=${encodeURIComponent(`Order ${orderId}`)}&tr=${orderId}`;

    // On mobile, this will open PhonePe/GPay/Paytm automatically
    // On desktop, show QR code for mobile scanning
    if (/Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
      openUPIApp(upiString);
      return true;
    }
    return false; // Desktop - will show QR code
  };

  const handleProceedToPayment = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setCheckoutError("");

    if (cart.length === 0) {
      setCheckoutError("Your order summary is empty.");
      return;
    }

    if (!fullName.trim() || !phoneNumber.trim() || !pinCode.trim() || !completeAddress.trim()) {
      setCheckoutError("Please fill all required (*) Customer Information and Delivery Address fields.");
      return;
    }

    // Try Razorpay backend integration first
    try {
      const createOrderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: finalTotal,
          currency: 'INR',
          receipt: `BB_${Date.now()}`,
          notes: {
            customerName: fullName.trim(),
            customerPhone: phoneNumber.trim(),
            items: cart.map((i) => `${i.name} (${i.option}) x${i.qty}`).join(', '),
          },
        }),
      });

      if (createOrderRes.ok) {
        const { order } = await createOrderRes.json();
        setRazorpayOrderId(order.id);
        setRazorpayOrderCreated(true);

        // Open Razorpay checkout
        if (window.Razorpay) {
          const rzp = new window.Razorpay({
            key: RAZORPAY_KEY_ID,
            amount: order.amount,
            currency: order.currency,
            name: 'Bhavani Boutique',
            description: cart.map((i) => `${i.name} (${i.option}) x${i.qty}`).join(', '),
            order_id: order.id,
            prefill: {
              name: fullName.trim() || 'Customer',
              email: contactEmail.trim() || '',
              contact: phoneNumber.trim() || '',
            },
            theme: { color: MAROON_TOP_BAR },
            handler: async (response) => {
              // Verify payment on backend
              const verifyRes = await fetch('/api/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              });

              if (verifyRes.ok) {
                const verifyData = await verifyRes.json();
                if (verifyData.success) {
                  setPaymentVerified(true);
                  recordCompletedOrder();
                } else {
                  setCheckoutError('Payment verification failed. Please contact support.');
                }
              }
            },
          });
          rzp.open();
          return;
        }
      }
    } catch (error) {
      console.error('Razorpay backend error:', error);
      // Fall through to UPI fallback
    }

    // Fallback to UPI intent if backend/Razorpay not available
    const orderId = generatePhonePeOrderId();
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
      const upiString = `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${encodeURIComponent("Bhavani Boutique")}&am=${Number(finalTotal).toFixed(2)}&cu=INR&tn=${encodeURIComponent(`Order ${orderId}`)}&tr=${orderId}`;
      openUPIApp(upiString);
      setGatewayTab("UPI");
      setBankSearchQuery("");
      setScannerImgError(false);
      pushViewHistory("gateway");
      setIsGatewayModalOpen(true);
    } else {
      setGatewayTab("UPI");
      setBankSearchQuery("");
      setScannerImgError(false);
      pushViewHistory("gateway");
      setIsGatewayModalOpen(true);
    }
  };

  const selectSubCategory = (groupName, subName) => {
    pushViewHistory(`sub-${subName}`);
    setActiveProductModal(null);
    setIsCheckoutOpen(false);
    setActiveInfoPage("");
    setIsOrdersPageOpen(false);
    setNavMode("Sub");
    setActiveGroup(groupName);
    setActiveSubCategory(subName);
    setFilterCategory("");
    setDraftCategory(subName);
    setPriceFilterActive(false);
    setOpenDropdownGroup("");
    setTimeout(() => {
      if (productsSectionRef.current) productsSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const selectGroup = (groupName) => {
    pushViewHistory(`group-${groupName}`);
    setActiveProductModal(null);
    setIsCheckoutOpen(false);
    setActiveInfoPage("");
    setIsOrdersPageOpen(false);
    setNavMode("Group");
    setActiveGroup(groupName);
    setActiveSubCategory("");
    setFilterCategory("");
    setDraftCategory("");
    setPriceFilterActive(false);
    setOpenDropdownGroup("");
    setTimeout(() => {
      if (productsSectionRef.current) productsSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const nudgeCirclesByArrow = (direction) => {
    const el = circleScrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 260, behavior: "smooth" });
  };

  const nudgeRowByArrow = (rowKey, direction) => {
    const el = rowRefs.current[rowKey];
    if (!el) return;
    el.scrollBy({ left: direction * 340, behavior: "smooth" });
  };

  const scrollToContact = () => {
    setOpenDropdownGroup("");
    if (contactSectionRef.current) contactSectionRef.current.scrollIntoView({ behavior: "smooth" });
  };

  const currentBanner = BANNER_SLIDES[slideIndex];
  const currentInfoDoc = activeInfoPage ? INFO_PAGES_CONTENT[activeInfoPage] : null;

  const getNavButtonStyle = (navKey, isActive, isAccent = false) => {
    const isHovered = hoveredNavKey === navKey;
    return {
      fontFamily: UNIFIED_FONT,
      position: "relative",
      background: isHovered ? "rgba(246, 200, 95, 0.12)" : "transparent",
      border: "none",
      borderRadius: "6px",
      cursor: "pointer",
      padding: "5px 8px",
      fontSize: "13.5px",
      fontWeight: 700,
      letterSpacing: "0.2px",
      color: isHovered ? DARK_BLUE_GOLD : isAccent ? DARK_BLUE_GOLD : "#f8fafc",
      transform: isHovered ? "translateY(-2px)" : "translateY(0)",
      boxShadow: isHovered ? "0 6px 14px rgba(246, 200, 95, 0.16)" : "none",
      borderBottom: isActive || isHovered ? `2px solid ${DARK_BLUE_GOLD}` : "2px solid transparent",
      transition: "all 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
    };
  };

  const renderDualHeading = (smallLabel, bigTitle) => (
    <div style={{ textAlign: "center", marginBottom: "18px", animation: "bbFadeUp 0.6s ease both" }}>
      {smallLabel && (
        <div style={{ fontSize: "12px", fontWeight: 700, letterSpacing: "1px", color: "#6d123f", marginBottom: "3px", fontFamily: UNIFIED_FONT }}>
          {smallLabel}
        </div>
      )}
      <h2 className="bb-section-title" style={{ margin: 0, fontSize: "27px", fontWeight: 700, fontFamily: UNIFIED_FONT, letterSpacing: "-0.2px", color: "#1c1917" }}>
        {bigTitle}
      </h2>
    </div>
  );

  const renderBottomExploreButton = (buttonLabel, onButtonClick) => {
    if (!buttonLabel || !onButtonClick) return null;
    return (
      <div style={{ textAlign: "center", marginTop: "16px" }}>
        <button
          type="button"
          onClick={onButtonClick}
          style={{ fontFamily: UNIFIED_FONT, border: `1.5px solid ${DARK_BLUE_PRIMARY}`, backgroundColor: "#ffffff", color: DARK_BLUE_PRIMARY, padding: "8px 18px", borderRadius: "999px", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}
        >
          {buttonLabel}
        </button>
      </div>
    );
  };

  const renderSareeCard = (saree, keySuffix = "", isLargeCard = false) => {
    const isSaved = wishlist.includes(saree.id);
    const isHovered = hoveredCardId === `${saree.id}-${keySuffix}`;

    const cardWidth = isLargeCard ? "290px" : "215px";
    const imageHeight = isLargeCard ? "325px" : "225px";

    return (
      <div
        className="bb-product-card"
        key={`${saree.id}-${keySuffix}`}
        onMouseEnter={() => setHoveredCardId(`${saree.id}-${keySuffix}`)}
        onMouseLeave={() => setHoveredCardId(null)}
        style={{
          flex: `0 0 ${cardWidth}`,
          width: cardWidth,
          minWidth: cardWidth,
          backgroundColor: "#ffffff",
          border: isHovered ? "1.5px solid #c8a96e" : "1px solid #ebe6dc",
          borderRadius: "10px",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: isHovered ? "translateY(-3px)" : "translateY(0)",
          boxShadow: isHovered ? "0 12px 24px rgba(15, 23, 42, 0.14)" : "0 2px 10px rgba(28, 25, 23, 0.04)",
          transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.2s ease",
        }}
      >
        <div>
          <div style={{ position: "relative", overflow: "hidden", backgroundColor: "#faf8f4" }}>
            <img
              className="bb-product-img"
              src={saree.image}
              alt={saree.name}
              loading="lazy"
              onClick={() => openSelectOptionsModal(saree)}
              style={{
                width: "100%",
                height: imageHeight,
                objectFit: "cover",
                objectPosition: "center 18%",
                display: "block",
                cursor: "pointer",
                transform: isHovered ? "scale(1.04)" : "scale(1)",
                transition: "transform 0.4s ease",
              }}
            />

            <span style={{ position: "absolute", top: "9px", left: "9px", backgroundColor: "#6d123f", color: "#ffffff", fontSize: "10px", fontWeight: 700, padding: "3px 8px", borderRadius: "5px" }}>
              {saree.discount}
            </span>

            <button
              className="bb-wishlist-btn"
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleWishlist(saree.id);
              }}
              title={isSaved ? "Saved in Wishlist" : "Add to Wishlist"}
              style={{ position: "absolute", top: "8px", right: "8px", width: "30px", height: "30px", borderRadius: "999px", border: "none", backgroundColor: "rgba(255,255,255,0.94)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 6px rgba(0,0,0,0.12)" }}
            >
              <HeartIcon filled={isSaved} />
            </button>

            <div className="bb-card-cta" style={{ position: "absolute", left: "9px", right: "9px", bottom: "9px", opacity: isHovered ? 1 : 0, pointerEvents: isHovered ? "auto" : "none", transition: "opacity 0.2s ease" }}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openSelectOptionsModal(saree);
                }}
                style={{ width: "100%", padding: "8px 10px", borderRadius: "6px", border: "none", backgroundColor: "rgba(15, 23, 42, 0.94)", color: "#ffffff", fontWeight: 700, fontSize: "11.5px", cursor: "pointer" }}
              >
                Select Options
              </button>
            </div>
          </div>

          <div style={{ padding: isLargeCard ? "11px 13px 13px" : "9px 11px 11px" }}>
            <div style={{ fontSize: "10.5px", color: "#57534e", marginBottom: "2px", fontWeight: 600 }}>
              {saree.subCategory}
            </div>

            <h3
              className="bb-product-name"
              onClick={() => openSelectOptionsModal(saree)}
              style={{ margin: "0 0 6px", fontSize: isLargeCard ? "14px" : "13px", lineHeight: 1.25, fontFamily: UNIFIED_FONT, fontWeight: 700, color: "#1c1917", cursor: "pointer", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}
            >
              {saree.name}
            </h3>

            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <strong style={{ fontSize: isLargeCard ? "14px" : "13px", fontWeight: 700 }}>₹{saree.price.toLocaleString("en-IN")}</strong>
              <span style={{ fontSize: "11px", color: "#a8a29e", textDecoration: "line-through" }}>
                ₹{saree.mrp.toLocaleString("en-IN")}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderMovingImagesRow = (items, rowKey, speedSeconds = 190, options = {}) => {
    const { isLargeCard = false, disableAutoMove = false } = options;
    const safeItems = items.length > 0 ? items : [];
    const displayItems = disableAutoMove ? safeItems : [...safeItems, ...safeItems];

    if (safeItems.length === 0) {
      return (
        <div style={{ padding: "36px 20px", textAlign: "center", backgroundColor: "#faf8f4", borderRadius: "10px", border: "1px dashed #d6d3d1", color: "#57534e", fontWeight: 600 }}>
          No items match your selected filters. Click <strong>Clear</strong> to reset.
        </div>
      );
    }

    return (
      <div className="bb-product-row" style={{ position: "relative", width: "100%", padding: "4px 0" }}>
        <button
          type="button"
          className="bb-row-arrow" aria-label="Scroll Images Left"
          onClick={() => nudgeRowByArrow(rowKey, -1)}
          style={{ position: "absolute", top: "50%", left: "6px", transform: "translateY(-50%)", zIndex: 6, width: "36px", height: "36px", borderRadius: "999px", border: `1.5px solid ${DARK_BLUE_PRIMARY}`, backgroundColor: "rgba(255, 255, 255, 0.94)", color: DARK_BLUE_PRIMARY, fontSize: "20px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.14)" }}
        >
          ‹
        </button>

        <div
          ref={(el) => {
            rowRefs.current[rowKey] = el;
          }}
          className={disableAutoMove ? "bb-circle-scroll" : "bb-marquee-wrapper bb-circle-scroll"}
          style={{ overflowX: "auto", overflowY: "hidden", width: "100%", padding: "6px 40px 10px" }}
        >
          <div
            key={rowKey}
            className="bb-marquee-track"
            style={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "nowrap",
              gap: isLargeCard ? "20px" : "16px",
              width: "max-content",
              animation: disableAutoMove ? "none" : `bbMarqueeScroll ${speedSeconds}s linear infinite`,
            }}
          >
            {displayItems.map((saree, idx) => renderSareeCard(saree, `${rowKey}-${idx}`, isLargeCard))}
          </div>
        </div>

        <button
          type="button"
          className="bb-row-arrow" aria-label="Scroll Images Right"
          onClick={() => nudgeRowByArrow(rowKey, 1)}
          style={{ position: "absolute", top: "50%", right: "6px", transform: "translateY(-50%)", zIndex: 6, width: "36px", height: "36px", borderRadius: "999px", border: `1.5px solid ${DARK_BLUE_PRIMARY}`, backgroundColor: "rgba(255, 255, 255, 0.94)", color: DARK_BLUE_PRIMARY, fontSize: "20px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.14)" }}
        >
          ›
        </button>
      </div>
    );
  };

  const activeModalColor = activeProductModal ? modalColor || activeProductModal.color || "Black" : "Black";
  const activeModalColorCode = COLOR_CODE_MAP[activeModalColor] || activeModalColor.slice(0, 3).toUpperCase();
  const modalColorChoices = activeProductModal
    ? activeProductModal.availableColors && activeProductModal.availableColors.length > 0
      ? activeProductModal.availableColors
      : ["Yellow", "Black", "Brown"]
    : ["Yellow", "Black", "Brown"];

  const similarProductsList = activeProductModal
    ? SAREES.filter(
        (item) =>
          item.id !== activeProductModal.id &&
          (item.mainGroup === activeProductModal.mainGroup || item.subCategory === activeProductModal.subCategory)
      ).concat(
        SAREES.filter(
          (item) =>
            item.id !== activeProductModal.id &&
            item.mainGroup !== activeProductModal.mainGroup &&
            item.subCategory !== activeProductModal.subCategory
        )
      ).slice(0, 6)
    : [];

  const deliveryConfirmedLocation = [areaName, cityName, stateName]
    .map((x) => x.trim())
    .filter(Boolean)
    .join(", ") || "Enter pincode to confirm delivery location";

  const checkoutInputStyle = {
    width: "100%",
    boxSizing: "border-box",
    padding: "10px 13px",
    borderRadius: "7px",
    border: "1px solid #d1d5db",
    backgroundColor: "#ffffff",
    fontSize: "13.5px",
    color: "#111827",
    outline: "none",
    fontFamily: UNIFIED_FONT,
  };

  const checkoutFilledInputStyle = {
    ...checkoutInputStyle,
    backgroundColor: "#eef4ff",
    borderColor: "#cbd5e1",
  };

  const isHomeLanding =
    !activeProductModal &&
    !isCheckoutOpen &&
    !activeInfoPage &&
    !isOrdersPageOpen &&
    navMode === "Home" &&
    !activeGroup &&
    !activeSubCategory;

  const headingDisplayTitle =
    navMode === "Sub" && activeSubCategory
      ? activeSubCategory
      : navMode === "Group" && activeGroup
      ? activeGroup
      : navMode === "New Arrivals"
      ? "New Collections"
      : "All Collections";

  return (
    <div className="bb-app" style={{ fontFamily: UNIFIED_FONT, backgroundColor: "#ffffff", color: "#1c1917", minHeight: "100vh", fontSize: "14px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        @keyframes bbFadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bbSmoothReveal {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bbBannerFade {
          from { opacity: 0.45; transform: scale(1.015); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes bbTopSlideNext {
          from { opacity: 0; transform: translateX(22px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes bbMarqueeScroll {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .bb-marquee-wrapper:hover .bb-marquee-track {
          animation-play-state: paused !important;
        }
        .bb-circle-scroll::-webkit-scrollbar {
          display: none;
        }
        .bb-checkout-input:focus {
          border-color: #16a34a !important;
          box-shadow: 0 0 0 2px rgba(22, 163, 74, 0.14);
        }
      `}</style>

      {/* Top Bar (Maroon) */}
      <div className="bb-topbar" style={{ backgroundColor: MAROON_TOP_BAR, color: "#fff5f7", borderBottom: "1px solid #721327", padding: "8px 24px", fontSize: "12.5px", fontWeight: 600, letterSpacing: "0.3px" }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          <button
            type="button"
            aria-label="Previous Announcement"
            onClick={() => setAnnouncementIndex((prev) => (prev - 1 + TOP_ANNOUNCEMENTS.length) % TOP_ANNOUNCEMENTS.length)}
            style={{ background: "transparent", border: "none", color: "#ffffff", fontSize: "15px", cursor: "pointer", padding: "0 6px" }}
          >
            ‹
          </button>

          <div key={announcementIndex} style={{ textAlign: "center", animation: "bbTopSlideNext 0.45s ease both" }}>
            {TOP_ANNOUNCEMENTS[announcementIndex]}
          </div>

          <button
            type="button"
            aria-label="Next Announcement"
            onClick={() => setAnnouncementIndex((prev) => (prev + 1) % TOP_ANNOUNCEMENTS.length)}
            style={{ background: "transparent", border: "none", color: "#ffffff", fontSize: "15px", cursor: "pointer", padding: "0 6px" }}
          >
            ›
          </button>
        </div>
      </div>

      {/* Header */}
      <header ref={headerNavRef} className="bb-header" style={{ position: "sticky", top: 0, zIndex: 80, backgroundColor: HEADER_DEEP_BLUE, borderBottom: `1px solid ${DARK_BLUE_BORDER}`, padding: "13px 32px", color: "#f8fafc" }}>
        <div className="bb-header-inner" style={{ maxWidth: "1440px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "20px" }}>
          <button
            onClick={() => resetToHomeView(false)}
            onMouseEnter={() => setHoveredNavKey("brand")}
            onMouseLeave={() => setHoveredNavKey("")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "13px",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: "2px 4px",
              textAlign: "left",
              transform: hoveredNavKey === "brand" ? "scale(1.02)" : "scale(1)",
              transition: "transform 0.22s ease",
            }}
          >
            <span className="bb-brand-badge" style={{ width: "42px", height: "42px", minWidth: "42px", borderRadius: "999px", border: `2px solid ${DARK_BLUE_GOLD}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: DARK_BLUE_GOLD, backgroundColor: DARK_BLUE_SECONDARY, fontSize: "15px", fontFamily: UNIFIED_FONT }}>
              BB
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
              <div className="bb-brand-title" style={{ fontWeight: 700, fontSize: "19px", lineHeight: 1.2, letterSpacing: "0.2px", color: "#ffffff", fontFamily: UNIFIED_FONT }}>
                Bhavani Boutique
              </div>
              <div className="bb-brand-sub" style={{ fontSize: "10.5px", letterSpacing: "2px", lineHeight: 1.25, fontWeight: 700, color: DARK_BLUE_GOLD }}>
                SAREES AND DRESSES
              </div>
            </div>
          </button>

          <nav className="bb-main-nav" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px" }}>
            <button
              onClick={() => resetToHomeView(false)}
              onMouseEnter={() => setHoveredNavKey("Home")}
              onMouseLeave={() => setHoveredNavKey("")}
              style={getNavButtonStyle("Home", isHomeLanding)}
            >
              Home
            </button>

            <button
              onClick={() => {
                pushViewHistory("new-arrivals");
                setActiveProductModal(null);
                setIsCheckoutOpen(false);
                setActiveInfoPage("");
                setIsOrdersPageOpen(false);
                setNavMode("New Arrivals");
                setActiveGroup("");
                setActiveSubCategory("");
                setPriceFilterActive(false);
                setOpenDropdownGroup("");
              }}
              onMouseEnter={() => setHoveredNavKey("New Arrivals")}
              onMouseLeave={() => setHoveredNavKey("")}
              style={getNavButtonStyle("New Arrivals", !activeProductModal && !isCheckoutOpen && !activeInfoPage && !isOrdersPageOpen && navMode === "New Arrivals")}
            >
              New Arrivals
            </button>

            {CATEGORY_GROUPS.map((grp) => {
              const isOpen = openDropdownGroup === grp.group;
              const isHovered = hoveredNavKey === grp.group;
              return (
                <div key={grp.group} style={{ position: "relative" }}>
                  <button
                    onClick={() => setOpenDropdownGroup(isOpen ? "" : grp.group)}
                    onMouseEnter={() => setHoveredNavKey(grp.group)}
                    onMouseLeave={() => setHoveredNavKey("")}
                    style={getNavButtonStyle(grp.group, activeGroup === grp.group || isOpen)}
                  >
                    {grp.group}{" "}
                    <span
                      style={{
                        display: "inline-block",
                        transform: isOpen ? "rotate(180deg)" : isHovered ? "translateY(1px)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    >
                      ⌄
                    </span>
                  </button>

                  {isOpen && (
                    <div style={{ position: "absolute", top: "100%", left: 0, marginTop: "8px", minWidth: "225px", backgroundColor: DARK_BLUE_PRIMARY, border: `1px solid ${DARK_BLUE_BORDER}`, borderRadius: "10px", boxShadow: "0 12px 26px rgba(0,0,0,0.4)", padding: "8px", zIndex: 90, animation: "bbFadeUp 0.2s ease both" }}>
                      <button
                        onClick={() => selectGroup(grp.group)}
                        style={{ fontFamily: UNIFIED_FONT, width: "100%", textAlign: "left", padding: "8px 11px", border: "none", borderRadius: "6px", backgroundColor: DARK_BLUE_SECONDARY, fontWeight: 700, fontSize: "13px", cursor: "pointer", marginBottom: "3px", color: DARK_BLUE_GOLD }}
                      >
                        All {grp.group}
                      </button>
                      {grp.items.map((sub) => (
                        <button
                          key={sub}
                          onClick={() => selectSubCategory(grp.group, sub)}
                          style={{ fontFamily: UNIFIED_FONT, width: "100%", textAlign: "left", padding: "8px 11px", border: "none", borderRadius: "6px", backgroundColor: activeSubCategory === sub ? DARK_BLUE_SECONDARY : "transparent", fontSize: "13px", fontWeight: activeSubCategory === sub ? 700 : 600, cursor: "pointer", color: "#f8fafc" }}
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              onClick={scrollToContact}
              onMouseEnter={() => setHoveredNavKey("Contact")}
              onMouseLeave={() => setHoveredNavKey("")}
              style={getNavButtonStyle("Contact", false, true)}
            >
              Contact
            </button>
          </nav>

          <div className="bb-header-actions" style={{ display: "flex", alignItems: "center", gap: "15px" }}>
            {showSearchBar && (
              <input
                type="text"
                placeholder="Search sarees or dresses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bb-search-input" style={{ width: "190px", padding: "7px 13px", borderRadius: "999px", border: `1px solid ${DARK_BLUE_BORDER}`, fontSize: "13px", backgroundColor: DARK_BLUE_SECONDARY, color: "#ffffff", outline: "none" }}
              />
            )}

            <button onClick={() => setShowSearchBar((prev) => !prev)} title="Search" style={{ background: "transparent", border: "none", cursor: "pointer", padding: "3px", color: "#f8fafc", display: "flex", alignItems: "center" }}>
              <SearchIcon />
            </button>

            <button
              onClick={() => {
                setRedirectToOrdersAfterLogin(false);
                setIsLoginOpen(true);
              }}
              title={loggedInUser ? `Logged in: ${loggedInUser}` : "Login"}
              style={{ background: "transparent", border: "none", cursor: "pointer", padding: "3px", color: "#f8fafc", display: "flex", alignItems: "center", gap: "4px" }}
            >
              <UserIcon />
              {loggedInUser && <span style={{ fontSize: "12px", fontWeight: 700 }}>{loggedInUser}</span>}
            </button>

            <button onClick={() => setIsWishlistOpen(true)} title="Wishlist" style={{ background: "transparent", border: "none", cursor: "pointer", padding: "3px", color: "#f8fafc", display: "flex", alignItems: "center" }}>
              <HeartIcon filled={wishlist.length > 0} />
              {wishlist.length > 0 && (
                <span style={{ marginLeft: "3px", backgroundColor: "#6d123f", color: "#ffffff", borderRadius: "999px", padding: "1px 6px", fontSize: "11px", fontWeight: 700 }}>
                  {wishlist.length}
                </span>
              )}
            </button>

            <button onClick={openCheckoutFromBag} title="Checkout" style={{ background: "transparent", border: "none", cursor: "pointer", padding: "3px", color: "#f8fafc", display: "flex", alignItems: "center" }}>
              <BagIcon />
              {cart.reduce((s, i) => s + i.qty, 0) > 0 && (
                <span style={{ marginLeft: "3px", backgroundColor: DARK_BLUE_GOLD, color: DARK_BLUE_PRIMARY, borderRadius: "999px", padding: "1px 6px", fontSize: "11px", fontWeight: 800 }}>
                  {cart.reduce((s, i) => s + i.qty, 0)}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Banner */}
      {isHomeLanding && (
        <section className="bb-hero" style={{ position: "relative", width: "100vw", maxWidth: "100%", height: "100vh", minHeight: "540px", backgroundColor: "#fdf9ef", overflow: "hidden" }}>
          <img
            key={currentBanner.src}
            src={currentBanner.src}
            alt={currentBanner.alt}
            loading="eager"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 15%", display: "block", animation: "bbBannerFade 0.6s ease both" }}
          />

          <button
            onClick={handlePrevSlide}
            className="bb-hero-btn" aria-label="Previous Banner"
            style={{ position: "absolute", top: "50%", left: "20px", transform: "translateY(-50%)", width: "42px", height: "42px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.75)", backgroundColor: "rgba(15, 23, 42, 0.72)", color: "#ffffff", fontSize: "20px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            ‹
          </button>

          <button
            onClick={handleNextSlide}
            className="bb-hero-btn" aria-label="Next Banner"
            style={{ position: "absolute", top: "50%", right: "20px", transform: "translateY(-50%)", width: "42px", height: "42px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.75)", backgroundColor: "rgba(15, 23, 42, 0.72)", color: "#ffffff", fontSize: "20px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            ›
          </button>

          <div style={{ position: "absolute", bottom: "18px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "8px" }}>
            {BANNER_SLIDES.map((s, idx) => (
              <button
                key={s.src}
                onClick={() => setSlideIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                style={{ width: slideIndex === idx ? "24px" : "8px", height: "8px", borderRadius: "999px", border: "none", backgroundColor: slideIndex === idx ? DARK_BLUE_GOLD : "rgba(255,255,255,0.85)", cursor: "pointer", transition: "all 0.25s ease" }}
              />
            ))}
          </div>
        </section>
      )}

      {/* POLICY & ABOUT US INFORMATION VIEW */}
      {currentInfoDoc && (
        <section ref={infoPageTopRef} style={{ backgroundColor: "#faf6f3", borderBottom: "1px solid #e7e0d8", padding: "32px 32px 58px", animation: "bbSmoothReveal 0.3s ease both" }}>
          <div style={{ maxWidth: "1020px", margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-start", marginBottom: "16px" }}>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined" && window.history.length > 1) {
                    window.history.back();
                  } else {
                    setActiveInfoPage("");
                  }
                }}
                style={{ padding: "7px 14px", borderRadius: "7px", border: "1px solid #d6d3d1", backgroundColor: "#ffffff", color: "#1c1917", fontSize: "12.5px", fontWeight: 700, cursor: "pointer" }}
              >
                ← Back to Store
              </button>
            </div>

            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <h1 style={{ margin: "0 0 6px", fontSize: "32px", fontWeight: 800, color: "#1c1917", fontFamily: "Georgia, 'Times New Roman', serif" }}>
                {currentInfoDoc.title}
              </h1>
              {currentInfoDoc.subtitle && (
                <p style={{ margin: "0 0 6px", fontSize: "13.5px", color: "#4b5563" }}>
                  {currentInfoDoc.subtitle}
                </p>
              )}
              <div style={{ fontSize: "11.5px", color: "#6b7280", fontWeight: 600 }}>
                {currentInfoDoc.updated}
              </div>

              {currentInfoDoc.highlights && currentInfoDoc.highlights.length > 0 && (
                <div style={{ marginTop: "24px" }}>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#1c1917", marginBottom: "16px", fontFamily: "Georgia, 'Times New Roman', serif" }}>
                    {currentInfoDoc.highlightsTitle}
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(${Math.min(currentInfoDoc.highlights.length, 4)}, minmax(170px, 1fr))`,
                      gap: "18px",
                    }}
                  >
                    {currentInfoDoc.highlights.map((item) => (
                      <div key={item.title} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "6px" }}>
                        <div
                          style={{
                            width: "42px",
                            height: "42px",
                            borderRadius: "999px",
                            backgroundColor: "#efe4de",
                            color: "#6d123f",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "17px",
                            marginBottom: "8px",
                          }}
                        >
                          {item.icon}
                        </div>
                        <div style={{ fontSize: "13px", fontWeight: 700, color: "#1c1917", marginBottom: "3px" }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: "11.5px", color: "#6b7280", lineHeight: 1.45 }}>
                          {item.desc}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {currentInfoDoc.steps && currentInfoDoc.steps.length > 0 && (
              <div style={{ marginBottom: "28px" }}>
                <h2 style={{ textAlign: "center", margin: "0 0 16px", fontSize: "20px", fontWeight: 700, color: "#1c1917", fontFamily: "Georgia, 'Times New Roman', serif" }}>
                  {currentInfoDoc.stepsTitle || "How It Works"}
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "780px", margin: "0 auto" }}>
                  {currentInfoDoc.steps.map((st) => (
                    <div
                      key={st.step}
                      style={{
                        backgroundColor: "#ffffff",
                        border: "1px solid #ece6de",
                        borderRadius: "8px",
                        padding: "14px 18px",
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                      }}
                    >
                      <span
                        style={{
                          width: "26px",
                          height: "26px",
                          minWidth: "26px",
                          borderRadius: "999px",
                          backgroundColor: "#6d123f",
                          color: "#ffffff",
                          fontSize: "12px",
                          fontWeight: 700,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {st.step}
                      </span>
                      <div>
                        <div style={{ fontSize: "13.5px", fontWeight: 700, color: "#1c1917" }}>{st.title}</div>
                        <div style={{ fontSize: "12px", color: "#4b5563", marginTop: "2px" }}>{st.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentInfoDoc.notes && currentInfoDoc.notes.length > 0 && (
              <div style={{ marginBottom: "24px" }}>
                <h2 style={{ textAlign: "center", margin: "0 0 14px", fontSize: "18px", fontWeight: 700, color: "#1c1917", fontFamily: "Georgia, 'Times New Roman', serif" }}>
                  {currentInfoDoc.notesTitle || "Important Notes"}
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", maxWidth: "780px", margin: "0 auto" }}>
                  {currentInfoDoc.notes.map((nt) => (
                    <div
                      key={nt.title}
                      style={{
                        backgroundColor: "#ffffff",
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                        padding: "14px 18px",
                      }}
                    >
                      <div style={{ fontSize: "13px", fontWeight: 700, color: "#1c1917", marginBottom: "4px" }}>
                        {nt.title}
                      </div>
                      <div style={{ fontSize: "12px", color: "#4b5563", lineHeight: 1.55 }}>
                        {nt.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentInfoDoc.sections && currentInfoDoc.sections.length > 0 && (
              <div
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "10px",
                  padding: "26px 32px",
                  maxWidth: "820px",
                  margin: "0 auto",
                  boxShadow: "0 2px 12px rgba(15, 23, 42, 0.04)",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  {currentInfoDoc.sections.map((sec) => (
                    <div key={sec.heading}>
                      <h2 style={{ margin: "0 0 5px", fontSize: "15.5px", fontWeight: 700, color: "#1c1917", fontFamily: "Georgia, 'Times New Roman', serif" }}>
                        {sec.heading}
                      </h2>
                      {sec.intro && (
                        <p style={{ margin: "0 0 7px", fontSize: "12.5px", color: "#374151", lineHeight: 1.55 }}>
                          {sec.intro}
                        </p>
                      )}
                      {sec.points && sec.points.length > 0 && (
                        <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "5px", color: "#4b5563", fontSize: "12.5px", lineHeight: 1.55 }}>
                          {sec.points.map((pt, i) => (
                            <li key={i}>{pt}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* MY ORDERS VIEW */}
      {isOrdersPageOpen && (
        <section ref={ordersPageTopRef} style={{ backgroundColor: "#faf8f4", borderBottom: "1px solid #e7e5e4", padding: "32px 32px 54px", animation: "bbSmoothReveal 0.3s ease both" }}>
          <div style={{ maxWidth: "960px", margin: "0 auto" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px", marginBottom: "18px" }}>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined" && window.history.length > 1) {
                    window.history.back();
                  } else {
                    setIsOrdersPageOpen(false);
                  }
                }}
                style={{ padding: "7px 14px", borderRadius: "7px", border: "1px solid #d6d3d1", backgroundColor: "#ffffff", color: "#1c1917", fontSize: "12.5px", fontWeight: 700, cursor: "pointer" }}
              >
                ← Back to Store
              </button>

              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "12.5px", fontWeight: 700, color: DARK_BLUE_PRIMARY }}>
                  Signed in as: {loggedInUser}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLoggedInUser("");
                    setIsOrdersPageOpen(false);
                    setRedirectToOrdersAfterLogin(true);
                    setIsLoginOpen(true);
                  }}
                  style={{ padding: "5px 10px", borderRadius: "6px", border: "1px solid #d1d5db", backgroundColor: "#ffffff", fontSize: "11.5px", fontWeight: 700, cursor: "pointer", color: "#6d123f" }}
                >
                  Switch Account
                </button>
              </div>
            </div>

            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: "14px", padding: "28px 32px", boxShadow: "0 4px 18px rgba(15, 23, 42, 0.05)" }}>
              <h1 style={{ margin: "0 0 4px", fontSize: "25px", fontWeight: 700, color: "#111827" }}>
                My Orders
              </h1>
              <p style={{ margin: "0 0 20px", fontSize: "13px", color: "#6b7280" }}>
                Track your Bhavani Boutique orders and dispatch status
              </p>

              {orderHistory.length === 0 ? (
                <div style={{ padding: "36px 20px", textAlign: "center", backgroundColor: "#faf8f4", borderRadius: "10px", border: "1px dashed #d6d3d1" }}>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#1c1917", marginBottom: "6px" }}>
                    No orders placed yet for {loggedInUser}
                  </div>
                  <p style={{ margin: "0 0 16px", fontSize: "13px", color: "#57534e" }}>
                    Explore our latest Silk Sarees and Designer 3-Piece Dress Sets to place your first order.
                  </p>
                  <button
                    type="button"
                    onClick={() => resetToHomeView(false)}
                    style={{ padding: "10px 20px", borderRadius: "8px", border: "none", backgroundColor: DARK_BLUE_PRIMARY, color: "#ffffff", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {orderHistory.map((ord) => (
                    <div key={ord.orderId} style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "16px 18px", backgroundColor: "#fafafa" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", paddingBottom: "10px", marginBottom: "10px", borderBottom: "1px solid #e5e7eb" }}>
                        <div>
                          <strong style={{ fontSize: "14px", color: DARK_BLUE_PRIMARY }}>Order #{ord.orderId}</strong>
                          <span style={{ marginLeft: "10px", fontSize: "12px", color: "#6b7280" }}>{ord.date}</span>
                        </div>
                        <span style={{ padding: "3px 10px", borderRadius: "999px", backgroundColor: "#dcfce7", color: "#15803d", fontSize: "11.5px", fontWeight: 700 }}>
                          {ord.status}
                        </span>
                      </div>

                      {ord.items.map((it, idx) => (
                        <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <img src={it.image} alt={it.name} loading="lazy" style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "6px" }} />
                            <div>
                              <div style={{ fontSize: "13px", fontWeight: 700, color: "#111827" }}>{it.name}</div>
                              <div style={{ fontSize: "12px", color: "#4b5563" }}>{it.option} · Qty: {it.qty}</div>
                            </div>
                          </div>
                          <strong style={{ fontSize: "13.5px" }}>₹{(it.price * it.qty).toLocaleString("en-IN")}</strong>
                        </div>
                      ))}

                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", paddingTop: "8px", borderTop: "1px solid #e5e7eb", fontSize: "12px", color: "#4b5563" }}>
                        <span>Payment: <strong>{ord.payment}</strong></span>
                        <span>Total Paid: <strong style={{ color: "#111827" }}>₹{ord.total.toLocaleString("en-IN")}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* PRODUCT DETAILS VIEW */}
      {activeProductModal && (
        <section ref={detailPageTopRef} style={{ backgroundColor: "#ffffff", animation: "bbSmoothReveal 0.3s ease both" }}>
          <div style={{ backgroundColor: "#faf8f4", borderBottom: "1px solid #e5e7eb", padding: "10px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "10px" }}>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined" && window.history.length > 1) {
                  window.history.back();
                } else {
                  setActiveProductModal(null);
                }
              }}
              style={{ padding: "6px 13px", borderRadius: "6px", border: "1px solid #d1d5db", backgroundColor: "#ffffff", color: "#111827", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}
            >
              ← Back
            </button>

            <span style={{ fontSize: "12px", color: "#4b5563", fontWeight: 600 }}>
              {activeProductModal.code} · {activeProductModal.mainGroup} · {activeProductModal.subCategory}
            </span>
          </div>

          <div className="bb-detail-cols" style={{ maxWidth: "1360px", margin: "0 auto", padding: "24px 32px 32px", display: "grid", gridTemplateColumns: "minmax(360px, 1.25fr) minmax(320px, 1fr)", gap: "32px", alignItems: "start" }}>
            <div style={{ position: "relative" }}>
              <div
                ref={detailImageGalleryRef}
                className="bb-circle-scroll bb-detail-gallery"
                style={{
                  maxHeight: "650px",
                  overflowY: "auto",
                  borderRadius: "10px",
                  border: "1px solid #e5e7eb",
                  backgroundColor: "#faf8f4",
                  position: "relative",
                }}
              >
                <img
                  src={activeProductModal.image}
                  alt={activeProductModal.name}
                  loading="eager"
                  style={{
                    width: "100%",
                    height: "630px",
                    objectFit: "cover",
                    objectPosition: "center 18%",
                    display: "block",
                  }}
                />
              </div>

              <div
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  zIndex: 5,
                }}
              >
                <button
                  type="button"
                  title="Scroll Up"
                  aria-label="Scroll Up"
                  onClick={() => handleDetailArrowScroll(-1)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "999px",
                    border: "1px solid #d1d5db",
                    backgroundColor: "rgba(255, 255, 255, 0.94)",
                    color: "#111827",
                    fontSize: "16px",
                    fontWeight: 800,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.14)",
                  }}
                >
                  ↑
                </button>
                <button
                  type="button"
                  title="Scroll Down"
                  aria-label="Scroll Down"
                  onClick={() => handleDetailArrowScroll(1)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "999px",
                    border: "1px solid #d1d5db",
                    backgroundColor: "rgba(255, 255, 255, 0.94)",
                    color: "#111827",
                    fontSize: "16px",
                    fontWeight: 800,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.14)",
                  }}
                >
                  ↓
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  pushViewHistory("full-view");
                  setFullscreenPhoto({ src: activeProductModal.image, title: activeProductModal.name });
                }}
                style={{ position: "absolute", bottom: "14px", left: "14px", padding: "6px 12px", borderRadius: "5px", border: "none", backgroundColor: "rgba(15, 23, 42, 0.9)", color: "#ffffff", fontSize: "11px", fontWeight: 700, letterSpacing: "0.5px", cursor: "pointer" }}
              >
                FULL VIEW
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", marginBottom: "8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    <span style={{ padding: "3px 10px", borderRadius: "999px", fontSize: "11px", fontWeight: 700, backgroundColor: activeProductModal.soldOut ? "#fef2f2" : "#dcfce7", color: activeProductModal.soldOut ? "#b91c1c" : "#15803d" }}>
                      {activeProductModal.soldOut ? "Out of Stock" : "In Stock"}
                    </span>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#6d123f" }}>
                      {activeProductModal.discount}
                    </span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    {shareCopiedMsg && (
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "#15803d" }}>{shareCopiedMsg}</span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleShareProduct(activeProductModal)}
                      title="Share Product"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "6px 12px",
                        borderRadius: "999px",
                        border: "1px solid #d1d5db",
                        backgroundColor: "#ffffff",
                        color: "#111827",
                        fontSize: "12px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      <ShareIcon />
                      <span>Share</span>
                    </button>
                  </div>
                </div>

                <h1 style={{ margin: "0 0 8px", fontSize: "22px", fontWeight: 700, color: "#111827" }}>
                  {activeProductModal.name}
                </h1>

                <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                  <span style={{ fontSize: "12.5px", fontWeight: 700, color: "#6d123f" }}>Offer Price:</span>
                  <strong style={{ fontSize: "24px", fontWeight: 800, color: "#111827" }}>
                    ₹{activeProductModal.price.toLocaleString("en-IN")}
                  </strong>
                  <span style={{ fontSize: "13.5px", color: "#9ca3af", textDecoration: "line-through" }}>
                    ₹{activeProductModal.mrp.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div>
                <h2 style={{ margin: "0 0 4px", fontSize: "16px", fontWeight: 700, color: "#111827" }}>
                  Description
                </h2>
                <p style={{ margin: 0, fontSize: "13px", color: "#374151", lineHeight: 1.55 }}>
                  {activeProductModal.description}
                </p>
              </div>

              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                  <span style={{ fontSize: "13.5px", fontWeight: 600, color: "#111827" }}>Color:</span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "8px", backgroundColor: "#eab308", color: "#111827", padding: "4px 14px", borderRadius: "999px", fontSize: "12.5px", fontWeight: 700 }}>
                    <span style={{ backgroundColor: "#e5e7eb", color: "#111827", padding: "2px 6px", borderRadius: "5px", fontSize: "10px", fontWeight: 800 }}>
                      {activeModalColorCode}
                    </span>
                    <span>{activeModalColor}</span>
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                  {modalColorChoices.map((clrName) => {
                    const codeLabel = COLOR_CODE_MAP[clrName] || clrName.slice(0, 3).toUpperCase();
                    const isSelected = activeModalColor === clrName;
                    return (
                      <button
                        key={clrName}
                        type="button"
                        onClick={() => setModalColor(clrName)}
                        style={{ padding: "7px 14px", borderRadius: "999px", border: isSelected ? "2px solid #111827" : "1px solid #d1d5db", backgroundColor: "#ffffff", color: "#111827", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}
                      >
                        {codeLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#111827", marginBottom: "10px" }}>
                  Size <span style={{ color: "#dc2626" }}>*</span>{" "}
                  <span style={{ fontWeight: 500, color: "#6b7280", fontSize: "12.5px" }}>(Available for {activeModalColor})</span>
                </div>

                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  {REFERENCE_SIZES.map((sz) => {
                    const activeSz = modalSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          setModalSize(sz);
                          setShowSizePrompt(false);
                        }}
                        className="bb-size-btn" style={{ minWidth: "46px", padding: "8px 14px", borderRadius: "7px", border: activeSz ? "2px solid #111827" : "1px solid #e5e7eb", backgroundColor: activeSz ? "#111827" : "#f9fafb", color: activeSz ? "#ffffff" : "#111827", fontSize: "12.5px", fontWeight: 600, cursor: "pointer" }}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "8px" }}>
                  <button
                    type="button"
                    disabled={activeProductModal.soldOut}
                    onClick={handleBuyNowClick}
                    style={{ padding: "11px 12px", borderRadius: "6px", border: "none", backgroundColor: activeProductModal.soldOut ? "#d1d5db" : !modalSize ? "#c29b9b" : "#6d123f", color: "#ffffff", fontSize: "12.5px", fontWeight: 700, cursor: activeProductModal.soldOut ? "not-allowed" : "pointer" }}
                  >
                    {activeProductModal.soldOut ? "Out of Stock" : !modalSize ? "Please Select Options Above" : "Buy Now"}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (!modalSize) {
                        setShowSizePrompt(true);
                        return;
                      }
                      handleBuyNowClick();
                    }}
                    style={{ padding: "11px 12px", borderRadius: "6px", border: "none", backgroundColor: "#63b38b", color: "#ffffff", fontSize: "12.5px", fontWeight: 700, cursor: "pointer" }}
                  >
                    Select Options
                  </button>
                </div>

                {showSizePrompt && !modalSize && (
                  <div style={{ fontSize: "12px", color: "#d97706", fontWeight: 600, marginBottom: "8px" }}>
                    ⚠ Please select a size
                  </div>
                )}

                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "6px", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(activeProductModal.id)}
                    style={{ display: "inline-flex", alignItems: "center", gap: "7px", padding: "8px 16px", borderRadius: "6px", border: "1px solid #d1d5db", backgroundColor: "#ffffff", color: "#111827", fontSize: "12.5px", fontWeight: 600, cursor: "pointer" }}
                  >
                    <HeartIcon filled={wishlist.includes(activeProductModal.id)} />
                    <span>{wishlist.includes(activeProductModal.id) ? "Added to Wishlist" : "Add to Wishlist"}</span>
                  </button>

                  {modalSize && (
                    <div style={{ display: "inline-flex", alignItems: "center", border: "1px solid #d1d5db", borderRadius: "6px" }}>
                      <button type="button" onClick={() => setModalQty((q) => Math.max(1, q - 1))} style={{ padding: "6px 10px", border: "none", background: "transparent", cursor: "pointer" }}>-</button>
                      <span style={{ padding: "0 8px", fontSize: "12px", fontWeight: 700 }}>{modalQty}</span>
                      <button type="button" onClick={() => setModalQty((q) => q + 1)} style={{ padding: "6px 10px", border: "none", background: "transparent", cursor: "pointer" }}>+</button>
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", paddingTop: "4px" }}>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#111827", marginBottom: "2px" }}>Fabric</div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#1f2937" }}>{activeProductModal.fabric}</div>
                  <div style={{ fontSize: "12px", color: "#4b5563", marginTop: "2px", lineHeight: 1.4 }}>{activeProductModal.fabricDetails}</div>
                </div>

                <div>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#111827", marginBottom: "2px" }}>Care Instructions</div>
                  <div style={{ fontSize: "13px", color: "#4b5563" }}>{activeProductModal.careInstructions}</div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", paddingTop: "4px" }}>
                <div style={{ backgroundColor: "#f3f4f6", borderRadius: "6px", padding: "10px 12px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "#111827" }}>Free Shipping</div>
                  <div style={{ fontSize: "11.5px", color: "#4b5563", marginTop: "2px" }}>Across India</div>
                </div>

                <div style={{ backgroundColor: "#f3f4f6", borderRadius: "6px", padding: "10px 12px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "#2563eb" }}>Delivery</div>
                  <div style={{ fontSize: "11.5px", color: "#2563eb", marginTop: "2px" }}>{activeProductModal.estimatedDelivery}</div>
                </div>

                <div style={{ backgroundColor: "#f3f4f6", borderRadius: "6px", padding: "10px 12px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "#111827" }}>Color Note</div>
                  <div style={{ fontSize: "11.5px", color: "#4b5563", marginTop: "2px" }}>There may be slight color difference in camera</div>
                </div>

                <div style={{ backgroundColor: "#f3f4f6", borderRadius: "6px", padding: "10px 12px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "#2563eb" }}>No Returns No Exchange</div>
                  <div style={{ fontSize: "11.5px", color: "#2563eb", marginTop: "2px" }}>If any issues with product opening video must</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bb-sticky-cta">
            <button type="button" disabled={activeProductModal.soldOut} onClick={handleBuyNowClick} style={{ border: "none", backgroundColor: activeProductModal.soldOut ? "#d1d5db" : !modalSize ? "#c29b9b" : "#6d123f", color: "#ffffff", cursor: "pointer", boxShadow: "0 8px 24px rgba(109,18,63,0.35)" }}>
              {activeProductModal.soldOut ? "Out of Stock" : !modalSize ? "Select Size to Buy" : `Buy Now · ₹${activeProductModal.price.toLocaleString("en-IN")}`}
            </button>
          </div>

          <div
            ref={similarProductsSectionRef}
            style={{
              maxWidth: "1360px",
              margin: "0 auto",
              padding: "24px 32px 40px",
              borderTop: "1px solid #e5e7eb",
            }}
          >
            {renderDualHeading("You May Also Like", "Similar Products")}
            {renderMovingImagesRow(similarProductsList, "similarProductsRow", 180, {
              isLargeCard: true,
              disableAutoMove: true,
            })}
          </div>
        </section>
      )}

      {/* MAIN CATALOGS / PRODUCTS SECTION */}
      {!activeProductModal && !isCheckoutOpen && !activeInfoPage && !isOrdersPageOpen && (
        <main ref={productsSectionRef} className="bb-page-wrap" style={{ maxWidth: "1440px", margin: "0 auto", padding: "24px 32px 36px" }}>
          <div style={{ display: "grid", gridTemplateColumns: showFilterSidebar ? "295px 1fr" : "1fr", gap: "28px", alignItems: "start" }}>
            {showFilterSidebar && (
              <aside style={{ backgroundColor: "#ffffff", border: "1px solid #d6d3d1", borderRadius: "12px", padding: "22px", position: "sticky", top: "78px", boxShadow: "0 4px 16px rgba(15, 23, 42, 0.05)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "14px", marginBottom: "16px", borderBottom: "1.5px solid #e7e5e4" }}>
                  <span style={{ fontSize: "15px", fontWeight: 800, letterSpacing: "0.6px", color: DARK_BLUE_PRIMARY }}>FILTERS</span>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    style={{ border: "none", background: "transparent", color: "#6d123f", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}
                  >
                    Clear
                  </button>
                </div>

                <div style={{ paddingBottom: "14px", marginBottom: "14px", borderBottom: "1px solid #ece8e0" }}>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#1c1917", marginBottom: "8px" }}>PRICE</div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12.5px", fontWeight: 600, color: "#57534e", marginBottom: "6px" }}>
                    <span>₹{Number(draftMinPrice).toLocaleString("en-IN")}</span>
                    <span>₹{Number(draftMaxPrice).toLocaleString("en-IN")}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="5000"
                    step="100"
                    value={draftMaxPrice}
                    onChange={(e) => setDraftMaxPrice(Math.max(Number(draftMinPrice), Number(e.target.value)))}
                    style={{ width: "100%", accentColor: DARK_BLUE_PRIMARY, cursor: "pointer" }}
                  />
                </div>

                <div style={{ paddingBottom: "12px", marginBottom: "12px", borderBottom: "1px solid #ece8e0" }}>
                  <button
                    type="button"
                    onClick={() => setIsCategoryFilterOpen((prev) => !prev)}
                    style={{
                      width: "100%",
                      background: "transparent",
                      border: "none",
                      padding: "4px 0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#1c1917",
                      fontFamily: UNIFIED_FONT,
                    }}
                  >
                    <span>CATEGORY</span>
                    <span style={{ fontSize: "11px", color: "#4b5563" }}>{isCategoryFilterOpen ? "▴" : "▾"}</span>
                  </button>

                  {isCategoryFilterOpen && (
                    <div style={{ marginTop: "8px" }}>
                      <select
                        value={draftCategory}
                        onChange={(e) => setDraftCategory(e.target.value)}
                        style={{
                          width: "100%",
                          padding: "8px 10px",
                          borderRadius: "7px",
                          border: "1px solid #cbd5e1",
                          backgroundColor: "#ffffff",
                          fontSize: "12.5px",
                          fontWeight: 600,
                          color: "#1c1917",
                          outline: "none",
                          fontFamily: UNIFIED_FONT,
                        }}
                      >
                        <option value="">All Categories</option>
                        {ALL_CATEGORIES_LIST.map((catName) => (
                          <option key={catName} value={catName}>
                            {catName}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div style={{ paddingBottom: "12px", marginBottom: "12px", borderBottom: "1px solid #ece8e0" }}>
                  <button
                    type="button"
                    onClick={() => setIsAvailabilityFilterOpen((prev) => !prev)}
                    style={{
                      width: "100%",
                      background: "transparent",
                      border: "none",
                      padding: "4px 0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#1c1917",
                      fontFamily: UNIFIED_FONT,
                    }}
                  >
                    <span>AVAILABILITY</span>
                    <span style={{ fontSize: "11px", color: "#4b5563" }}>{isAvailabilityFilterOpen ? "▴" : "▾"}</span>
                  </button>

                  {isAvailabilityFilterOpen && (
                    <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "6px" }}>
                      {[
                        { label: "All", value: "All" },
                        { label: "In Stock", value: "In Stock" },
                        { label: "Out of Stock", value: "Out of Stock" },
                      ].map((opt) => {
                        const activeAvail = draftAvailability === opt.value;
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => setDraftAvailability(opt.value)}
                            style={{
                              textAlign: "left",
                              padding: "7px 10px",
                              borderRadius: "7px",
                              border: activeAvail ? `1.5px solid ${DARK_BLUE_PRIMARY}` : "1px solid #e7e5e4",
                              backgroundColor: activeAvail ? "#f1f5f9" : "#ffffff",
                              color: activeAvail ? DARK_BLUE_PRIMARY : "#1c1917",
                              fontSize: "12.5px",
                              fontWeight: activeAvail ? 700 : 600,
                              cursor: "pointer",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>{opt.label}</span>
                            {activeAvail && <span style={{ fontWeight: 800 }}>✓</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div style={{ paddingBottom: "14px", marginBottom: "16px", borderBottom: "1px solid #ece8e0" }}>
                  <button
                    type="button"
                    onClick={() => setIsColorFilterOpen((prev) => !prev)}
                    style={{
                      width: "100%",
                      background: "transparent",
                      border: "none",
                      padding: "4px 0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "#1c1917",
                      fontFamily: UNIFIED_FONT,
                    }}
                  >
                    <span>COLOR</span>
                    <span style={{ fontSize: "11px", color: "#4b5563" }}>{isColorFilterOpen ? "▴" : "▾"}</span>
                  </button>

                  {isColorFilterOpen && (
                    <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "6px", maxHeight: "200px", overflowY: "auto", paddingRight: "4px" }}>
                      {COLOR_OPTIONS.map((clr) => {
                        const isSelected = draftColor === clr.name;
                        return (
                          <button
                            key={clr.name}
                            type="button"
                            onClick={() => setDraftColor(isSelected ? "" : clr.name)}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              padding: "7px 10px",
                              borderRadius: "7px",
                              border: isSelected ? `1.5px solid ${DARK_BLUE_PRIMARY}` : "1px solid #e7e5e4",
                              backgroundColor: isSelected ? "#f1f5f9" : "#ffffff",
                              cursor: "pointer",
                              fontSize: "12.5px",
                              fontWeight: isSelected ? 700 : 600,
                              color: "#1c1917",
                            }}
                          >
                            <span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                              <span
                                style={{
                                  width: "15px",
                                  height: "15px",
                                  borderRadius: "999px",
                                  backgroundColor: clr.hex,
                                  border: "1px solid #a8a29e",
                                  display: "inline-block",
                                }}
                              />
                              <span>{clr.name}</span>
                            </span>
                            {isSelected && <span style={{ fontWeight: 800, color: DARK_BLUE_PRIMARY }}>✓</span>}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: `1.5px solid ${DARK_BLUE_PRIMARY}`,
                      backgroundColor: "#ffffff",
                      color: DARK_BLUE_PRIMARY,
                      fontSize: "12.5px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={handleApplyFilters}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: "none",
                      backgroundColor: DARK_BLUE_PRIMARY,
                      color: "#ffffff",
                      fontSize: "12.5px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    Apply
                  </button>
                </div>
              </aside>
            )}

            <div style={{ minWidth: 0 }}>
              {navMode === "Home" &&
              !activeGroup &&
              !activeSubCategory &&
              !searchQuery &&
              !selectedColor &&
              !filterCategory &&
              availabilityFilter === "All" &&
              !priceFilterActive ? (
                <>
                  <div style={{ marginBottom: "44px" }}>
                    {renderDualHeading("New Arrivals", "New Collections")}
                    {renderMovingImagesRow(newArrivalSarees, "homeNewCollections", 190, { isLargeCard: false })}
                    {renderBottomExploreButton("Explore All New Arrivals →", () => {
                      pushViewHistory("new-arrivals");
                      setNavMode("New Arrivals");
                      setTimeout(() => {
                        if (productsSectionRef.current) productsSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
                      }, 60);
                    })}
                  </div>

                  <section style={{ backgroundColor: DARK_BLUE_PRIMARY, border: `1px solid ${DARK_BLUE_BORDER}`, borderRadius: "18px", padding: "28px 20px", marginBottom: "44px", color: "#ffffff" }}>
                    <div style={{ textAlign: "center", marginBottom: "18px", animation: "bbFadeUp 0.6s ease both" }}>
                      <h2 style={{ margin: 0, fontSize: "27px", fontWeight: 700, fontFamily: UNIFIED_FONT, letterSpacing: "-0.2px", color: "#ffffff" }}>
                        Collections
                      </h2>
                    </div>

                    <div style={{ position: "relative", maxWidth: "1240px", margin: "0 auto" }}>
                      <button
                        type="button"
                        aria-label="Scroll Circles Left"
                        onClick={() => nudgeCirclesByArrow(-1)}
                        style={{ position: "absolute", top: "50%", left: "0px", transform: "translateY(-50%)", zIndex: 5, width: "38px", height: "38px", borderRadius: "999px", border: `1.5px solid ${DARK_BLUE_GOLD}`, backgroundColor: DARK_BLUE_SECONDARY, color: "#ffffff", fontSize: "20px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        ‹
                      </button>

                      <div ref={circleScrollRef} className="bb-marquee-wrapper bb-circle-scroll" style={{ overflowX: "auto", overflowY: "hidden", width: "100%", padding: "4px 44px" }}>
                        <div className="bb-marquee-track" style={{ display: "flex", flexDirection: "row", flexWrap: "nowrap", gap: "22px", width: "max-content", animation: "bbMarqueeScroll 220s linear infinite" }}>
                          {[...ALL_CATEGORY_CIRCLES, ...ALL_CATEGORY_CIRCLES].map((col, idx) => {
                            const isCircleHovered = hoveredCircleTitle === `${col.title}-${idx}`;
                            return (
                              <button
                                className="bb-circle-item"
                                key={`${col.title}-${idx}`}
                                type="button"
                                onClick={() => selectSubCategory(col.groupName, col.subName)}
                                onMouseEnter={() => setHoveredCircleTitle(`${col.title}-${idx}`)}
                                onMouseLeave={() => setHoveredCircleTitle("")}
                                style={{ flex: "0 0 146px", minWidth: "146px", fontFamily: UNIFIED_FONT, background: "transparent", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", padding: "4px" }}
                              >
                                <div className="bb-circle-img" style={{ width: "114px", height: "114px", borderRadius: "999px", overflow: "hidden", border: isCircleHovered ? `3px solid ${DARK_BLUE_GOLD}` : "2.5px solid #94a3b8", backgroundColor: DARK_BLUE_SECONDARY }}>
                                  <img src={col.image} alt={col.title} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 18%", display: "block" }} />
                                </div>
                                <div style={{ fontSize: "12.5px", fontWeight: 700, fontFamily: UNIFIED_FONT, color: isCircleHovered ? DARK_BLUE_GOLD : "#f8fafc", textAlign: "center", lineHeight: 1.25 }}>
                                  {col.title}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label="Scroll Circles Right"
                        onClick={() => nudgeCirclesByArrow(1)}
                        style={{ position: "absolute", top: "50%", right: "0px", transform: "translateY(-50%)", zIndex: 5, width: "38px", height: "38px", borderRadius: "999px", border: `1.5px solid ${DARK_BLUE_GOLD}`, backgroundColor: DARK_BLUE_SECONDARY, color: "#ffffff", fontSize: "20px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                      >
                        ›
                      </button>
                    </div>
                  </section>

                  <div style={{ marginBottom: "44px" }}>
                    {renderDualHeading("", "Dresses Collection")}
                    {renderMovingImagesRow(dressesCollectionItems, "homeDressesCollection", 185, { isLargeCard: false })}
                    {renderBottomExploreButton("View Full Dresses Collection →", () => selectGroup("Dresses"))}
                  </div>

                  <div>
                    {renderDualHeading("★ Best Seller", "Best Sellers")}
                    {renderMovingImagesRow(bestSellerSarees, "homeBestSellers", 205, { isLargeCard: false })}
                    {renderBottomExploreButton("View All Best Sellers →", () => {
                      pushViewHistory("group-Silk Sarees");
                      setNavMode("Group");
                      setActiveGroup("Silk Sarees");
                      setActiveSubCategory("");
                      setTimeout(() => {
                        if (productsSectionRef.current) productsSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
                      }, 60);
                    })}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", marginBottom: "22px" }}>
                    <div>
                      <h2 style={{ margin: 0, fontSize: "26px", fontWeight: 700, fontFamily: UNIFIED_FONT }}>
                        {headingDisplayTitle}
                      </h2>
                      <small style={{ color: "#57534e", fontSize: "12px", fontWeight: 600 }}>
                        Showing {filteredSarees.length} items
                        {priceFilterActive ? ` · Price: ₹${minPrice}–₹${maxPrice}` : ""}
                        {selectedColor ? ` · Color: ${selectedColor}` : ""}
                        {filterCategory ? ` · Category: ${filterCategory}` : ""}
                        {availabilityFilter !== "All" ? ` · ${availabilityFilter}` : ""}
                      </small>
                    </div>
                  </div>

                  {renderMovingImagesRow(filteredSarees, "filteredMovingRow", 195, { isLargeCard: true })}
                </>
              )}
            </div>
          </div>
        </main>
      )}

      {/* CHECKOUT SECTION */}
      {isCheckoutOpen && (
        <section
          ref={checkoutSectionRef}
          id="checkout"
          style={{
            backgroundColor: "#f7f6f2",
            borderBottom: "1px solid #e7e0cf",
            padding: "36px 32px 48px",
          }}
        >
          {orderPlaced ? (
            <div
              style={{
                maxWidth: "560px",
                margin: "24px auto",
                padding: "34px",
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
            >
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#15803d", marginBottom: "8px" }}>
                ✓ Order Confirmed!
              </div>
              <p style={{ fontSize: "13.5px", color: "#4b5563", marginBottom: "20px" }}>
                Thank you <strong>{fullName || "Customer"}</strong>! Paid <strong>₹{finalTotal.toLocaleString("en-IN")}</strong> via <strong>{paymentMethod}</strong>
                {paymentMethod === "Netbanking" && gatewayBank ? ` (${gatewayBank})` : ""}.
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setIsGatewayModalOpen(false);
                    setOrderPlaced(false);
                    handleOpenOrdersFlow();
                  }}
                  style={{
                    padding: "11px 20px",
                    borderRadius: "6px",
                    border: `1.5px solid ${DARK_BLUE_PRIMARY}`,
                    backgroundColor: "#ffffff",
                    color: DARK_BLUE_PRIMARY,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  View My Orders
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsCheckoutOpen(false);
                    setIsGatewayModalOpen(false);
                    setOrderPlaced(false);
                  }}
                  style={{
                    padding: "11px 22px",
                    borderRadius: "6px",
                    border: "none",
                    backgroundColor: DARK_BLUE_PRIMARY,
                    color: "#ffffff",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : (
            <div style={{ maxWidth: "1260px", margin: "0 auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px", marginBottom: "22px" }}>
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== "undefined" && window.history.length > 1) {
                        window.history.back();
                      } else {
                        setIsCheckoutOpen(false);
                      }
                    }}
                    style={{
                      background: "transparent",
                      border: "none",
                      padding: 0,
                      color: "#6b7280",
                      fontSize: "13px",
                      fontWeight: 600,
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "5px",
                      marginBottom: "10px",
                    }}
                  >
                    <span>←</span>
                    <span>Back to Cart</span>
                  </button>
                  <h1 style={{ margin: 0, fontSize: "26px", fontWeight: 700, color: "#111827" }}>
                    Checkout
                  </h1>
                  <p style={{ margin: "3px 0 0", fontSize: "13.5px", color: "#6b7280" }}>
                    Complete your order details
                  </p>
                </div>
              </div>

              {checkoutError && (
                <div
                  style={{
                    padding: "11px 15px",
                    borderRadius: "8px",
                    backgroundColor: "#fef2f2",
                    border: "1px solid #fecaca",
                    color: "#b91c1c",
                    fontSize: "13px",
                    fontWeight: 600,
                    marginBottom: "18px",
                  }}
                >
                  {checkoutError}
                </div>
              )}

              <form
                onSubmit={handleProceedToPayment}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
                  gap: "28px",
                  alignItems: "start",
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                  <div
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "10px",
                      padding: "24px 26px",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.03)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#111827",
                        marginBottom: "16px",
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                      </svg>
                      <span>Customer Information</span>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "14px", marginBottom: "14px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>
                          Full Name <span style={{ color: "#dc2626" }}>*</span>
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Enter full name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="bb-checkout-input"
                          style={fullName ? checkoutFilledInputStyle : checkoutInputStyle}
                        />
                      </div>

                      <div>
                        <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>
                          Email Address <span style={{ color: "#dc2626" }}>*</span>
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="Enter email address"
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          className="bb-checkout-input"
                          style={contactEmail ? checkoutFilledInputStyle : checkoutInputStyle}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>
                        Phone Number <span style={{ color: "#dc2626" }}>*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Enter 10-digit mobile number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="bb-checkout-input"
                        style={phoneNumber ? checkoutFilledInputStyle : checkoutInputStyle}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #e5e7eb",
                      borderRadius: "10px",
                      padding: "24px 26px",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.03)",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#111827",
                        marginBottom: "14px",
                      }}
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>Delivery Address</span>
                    </div>

                    <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "8px" }}>
                      Pincode <span style={{ color: "#dc2626" }}>*</span>
                    </label>

                    <div
                      style={{
                        border: "1px solid #e5e7eb",
                        borderRadius: "10px",
                        padding: "18px",
                        marginBottom: "18px",
                        backgroundColor: "#ffffff",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "7px",
                          fontSize: "14.5px",
                          fontWeight: 700,
                          color: "#111827",
                          marginBottom: "10px",
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        <span>Enter Pincode</span>
                      </div>

                      <div style={{ fontSize: "11.5px", fontWeight: 600, color: "#4b5563", marginBottom: "6px" }}>
                        Pincode
                      </div>

                      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        <input
                          type="text"
                          maxLength={6}
                          placeholder="e.g. 508126"
                          value={pinCode}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, "").slice(0, 6);
                            setPinCode(val);
                            if (val.length === 6) {
                              handleCheckPincode(val);
                            }
                          }}
                          style={{
                            flex: 1,
                            padding: "9px 12px",
                            borderRadius: "6px",
                            border: "1px solid #cbd5e1",
                            backgroundColor: pinCode ? "#eef4ff" : "#ffffff",
                            fontSize: "13.5px",
                            fontWeight: 600,
                            color: "#111827",
                            outline: "none",
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => handleCheckPincode()}
                          disabled={pincodeLoading}
                          style={{
                            padding: "9px 18px",
                            borderRadius: "6px",
                            border: "none",
                            backgroundColor: DARK_BLUE_PRIMARY,
                            color: "#ffffff",
                            fontSize: "12.5px",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          {pincodeLoading ? "..." : "Check"}
                        </button>
                      </div>

                      <div style={{ fontSize: "11px", color: "#6b7280", marginTop: "7px", lineHeight: 1.4 }}>
                        Enter your 6-digit pincode to auto-fill delivery details from our database.
                      </div>

                      {pincodeError && (
                        <div style={{ marginTop: "8px", fontSize: "11.5px", color: "#b91c1c", fontWeight: 600 }}>
                          {pincodeError}
                        </div>
                      )}

                      {pincodeResult && (
                        <div
                          style={{
                            marginTop: "12px",
                            backgroundColor: "#effaf1",
                            border: "1px solid #bbf7d0",
                            borderRadius: "8px",
                            padding: "13px",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              fontSize: "13px",
                              fontWeight: 700,
                              color: "#15803d",
                              marginBottom: "8px",
                            }}
                          >
                            <span>✓</span>
                            <span>Delivery Details Found!</span>
                          </div>

                          <div style={{ display: "flex", flexDirection: "column", gap: "5px", fontSize: "12px", color: "#374151" }}>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <span style={{ color: "#6b7280" }}>Pincode:</span>
                              <strong style={{ color: "#111827" }}>{pincodeResult.pincode}</strong>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <span style={{ color: "#6b7280" }}>Area:</span>
                              <strong style={{ color: "#111827" }}>{pincodeResult.area}</strong>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <span style={{ color: "#6b7280" }}>City:</span>
                              <strong style={{ color: "#111827" }}>{pincodeResult.city}</strong>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <span style={{ color: "#6b7280" }}>State:</span>
                              <strong style={{ color: "#111827" }}>{pincodeResult.state}</strong>
                            </div>
                            <div style={{ display: "flex", justifyContent: "space-between" }}>
                              <span style={{ color: "#6b7280" }}>Country:</span>
                              <strong style={{ color: "#111827" }}>{pincodeResult.country}</strong>
                            </div>
                          </div>

                          <div
                            style={{
                              marginTop: "10px",
                              backgroundColor: "#dcfce7",
                              border: "1px solid #86efac",
                              borderRadius: "6px",
                              padding: "8px 10px",
                              fontSize: "11.5px",
                              color: "#166534",
                              lineHeight: 1.4,
                            }}
                          >
                            <div style={{ fontWeight: 700 }}>
                              ✓ Location found! Address details have been auto-filled below.
                            </div>
                            <div style={{ marginTop: "2px", fontSize: "11px" }}>
                              Please verify the details and make any necessary corrections.
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px", marginBottom: "14px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>
                          Area
                        </label>
                        <input
                          type="text"
                          placeholder="Area / Post Office"
                          value={areaName}
                          onChange={(e) => setAreaName(e.target.value)}
                          style={checkoutInputStyle}
                        />
                      </div>

                      <div>
                        <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>
                          City
                        </label>
                        <input
                          type="text"
                          placeholder="City / District"
                          value={cityName}
                          onChange={(e) => setCityName(e.target.value)}
                          style={checkoutInputStyle}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px", marginBottom: "14px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>
                          State
                        </label>
                        <input
                          type="text"
                          placeholder="State"
                          value={stateName}
                          onChange={(e) => setStateName(e.target.value)}
                          style={checkoutInputStyle}
                        />
                      </div>

                      <div>
                        <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>
                          Country
                        </label>
                        <input
                          type="text"
                          value={countryRegion}
                          onChange={(e) => setCountryRegion(e.target.value)}
                          style={checkoutInputStyle}
                        />
                      </div>
                    </div>

                    <div style={{ marginBottom: "14px" }}>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>
                        Apartment, Street, Village / Landmark
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Thumkunta (v), Yadadri (D), Near Main Road"
                        value={apartmentLandmark}
                        onChange={(e) => setApartmentLandmark(e.target.value)}
                        style={apartmentLandmark ? checkoutFilledInputStyle : checkoutInputStyle}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#374151", marginBottom: "6px" }}>
                        Complete Address <span style={{ color: "#dc2626" }}>*</span>
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder="House No, Street, Mandal, District, State & Pincode"
                        value={completeAddress}
                        onChange={(e) => setCompleteAddress(e.target.value)}
                        style={{
                          ...(completeAddress ? checkoutFilledInputStyle : checkoutInputStyle),
                          resize: "vertical",
                          minHeight: "74px",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "#ffffff",
                    border: "1px solid #e5e7eb",
                    borderRadius: "10px",
                    padding: "24px 26px",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.03)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "13px",
                  }}
                >
                  <h2 style={{ margin: "0 0 2px", fontSize: "17px", fontWeight: 700, color: "#111827" }}>
                    Order Summary
                  </h2>

                  {cart.map((item) => (
                    <div
                      key={`${item.id}-${item.option}`}
                      style={{
                        border: "1px solid #e5e7eb",
                        borderRadius: "8px",
                        padding: "12px 14px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "12px",
                        backgroundColor: "#fafafa",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <img
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                          style={{
                            width: "52px",
                            height: "52px",
                            objectFit: "cover",
                            borderRadius: "6px",
                            border: "1px solid #e5e7eb",
                          }}
                        />
                        <div>
                          <div style={{ fontSize: "13.5px", fontWeight: 700, color: "#111827" }}>
                            {item.code}
                          </div>
                          <div style={{ fontSize: "12px", color: "#4b5563" }}>
                            Color: {item.color}
                          </div>
                          <div style={{ fontSize: "12px", color: "#4b5563" }}>
                            Quantity: {item.qty}
                          </div>
                        </div>
                      </div>

                      <div style={{ textAlign: "right" }}>
                        <strong style={{ fontSize: "14px", fontWeight: 800, color: "#111827", display: "block" }}>
                          ₹{(item.price * item.qty).toLocaleString("en-IN")}
                        </strong>
                        <div style={{ fontSize: "11.5px", marginTop: "2px" }}>
                          <span style={{ color: "#b91c1c", fontWeight: 700 }}>
                            ₹{item.price.toLocaleString("en-IN")}
                          </span>{" "}
                          {item.mrp && item.mrp > item.price && (
                            <span style={{ color: "#9ca3af", textDecoration: "line-through" }}>
                              ₹{item.mrp.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}

                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#374151", paddingTop: "4px" }}>
                    <span>Subtotal:</span>
                    <strong style={{ color: "#111827" }}>₹{mrpSubtotal.toLocaleString("en-IN")}</strong>
                  </div>

                  {productOffersSavings > 0 && (
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#15803d", fontWeight: 600 }}>
                      <span>Product Offers:</span>
                      <span>-₹{productOffersSavings.toLocaleString("en-IN")}</span>
                    </div>
                  )}

                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#374151" }}>
                    <span>Subtotal (Taxable Amount):</span>
                    <strong style={{ color: "#111827" }}>₹{taxableAmount.toFixed(2)}</strong>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#6b7280" }}>
                    <span>CGST @ 2.5%:</span>
                    <span>₹{cgstAmount.toFixed(2)}</span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#6b7280" }}>
                    <span>SGST @ 2.5%:</span>
                    <span>₹{sgstAmount.toFixed(2)}</span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#2563eb", fontWeight: 600 }}>
                    <span>GST (5%):</span>
                    <span>₹{totalGstAmount.toFixed(2)}</span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#374151" }}>
                    <span>Delivery Charges:</span>
                    <span style={{ color: "#15803d", fontWeight: 700 }}>FREE</span>
                  </div>

                  <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <span style={{ fontSize: "15px", fontWeight: 700, color: "#111827" }}>Total:</span>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "16px", fontWeight: 800, color: "#111827" }}>
                        ₹{finalTotal.toLocaleString("en-IN")}
                      </div>
                      <div style={{ fontSize: "10.5px", color: "#6b7280", marginTop: "1px" }}>
                        (Inclusive of GST ₹{totalGstAmount.toFixed(2)})
                      </div>
                      {productOffersSavings > 0 && (
                        <div style={{ fontSize: "11.5px", color: "#15803d", fontWeight: 600, marginTop: "2px" }}>
                          You save ₹{productOffersSavings.toLocaleString("en-IN")} with product offers!
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: "#effaf1",
                      border: "1px solid #bbf7d0",
                      borderRadius: "8px",
                      padding: "12px 14px",
                      marginTop: "2px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", fontWeight: 700, color: "#15803d" }}>
                      <span>☺</span>
                      <span>Delivery Confirmed</span>
                    </div>
                    <div style={{ fontSize: "12px", color: "#166534", marginTop: "3px" }}>
                      Delivering to: {deliveryConfirmedLocation}
                    </div>
                  </div>

                  <button
                    type="submit"
                    style={{
                      width: "100%",
                      padding: "13px 16px",
                      borderRadius: "6px",
                      border: "none",
                      backgroundColor: DARK_BLUE_PRIMARY,
                      color: "#ffffff",
                      fontSize: "13.5px",
                      fontWeight: 700,
                      cursor: "pointer",
                      marginTop: "4px",
                    }}
                  >
                    Proceed to Payment - ₹{finalTotal.toLocaleString("en-IN")}
                  </button>

                  <div style={{ textAlign: "center", fontSize: "11px", color: "#6b7280", lineHeight: 1.45 }}>
                    By placing this order, you agree to our Terms and Conditions and Privacy Policy
                  </div>
                </div>
              </form>
            </div>
          )}
        </section>
      )}

      {/* FULL VIEW Lightbox */}
      {fullscreenPhoto && (
        <div
          onClick={() => setFullscreenPhoto(null)}
          style={{ position: "fixed", inset: 0, backgroundColor: "rgba(10, 10, 10, 0.95)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 110, padding: "24px" }}
        >
          <button
            type="button"
            onClick={() => setFullscreenPhoto(null)}
            style={{ position: "fixed", top: "20px", right: "24px", width: "38px", height: "38px", borderRadius: "999px", border: "1px solid rgba(255,255,255,0.35)", backgroundColor: "rgba(15,23,42,0.85)", color: "#ffffff", fontSize: "17px", cursor: "pointer" }}
          >
            ✕
          </button>

          <img
            src={fullscreenPhoto.src}
            alt={fullscreenPhoto.title}
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: "96vw", maxHeight: "92vh", objectFit: "contain", borderRadius: "8px" }}
          />
        </div>
      )}

      {/* BUY NOW CONFIRMATION MODAL */}
      {confirmBuyItem && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 105,
            padding: "16px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "430px",
              backgroundColor: "#ffffff",
              borderRadius: "12px",
              padding: "22px 24px",
              boxShadow: "0 20px 45px rgba(0, 0, 0, 0.25)",
              color: "#111827",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "20px", fontWeight: 700, color: "#111827" }}>Buy Now</h2>
                <p style={{ margin: "3px 0 0", fontSize: "12.5px", color: "#6b7280" }}>
                  Please confirm your selection before proceeding
                </p>
              </div>
              <button
                type="button"
                onClick={() => setConfirmBuyItem(null)}
                style={{ background: "transparent", border: "none", fontSize: "18px", color: "#6b7280", cursor: "pointer", padding: "2px 6px" }}
              >
                ✕
              </button>
            </div>

            <div style={{ margin: "18px 0 14px", display: "flex", justifyContent: "center" }}>
              <img
                src={confirmBuyItem.image}
                alt={confirmBuyItem.name}
                loading="lazy"
                style={{
                  width: "150px",
                  height: "150px",
                  objectFit: "cover",
                  objectPosition: "center 18%",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                }}
              />
            </div>

            <div style={{ marginBottom: "14px" }}>
              <div style={{ fontSize: "15px", fontWeight: 700, color: "#111827", marginBottom: "4px" }}>
                {confirmBuyItem.code}
              </div>
              <div style={{ fontSize: "13px", color: "#374151", marginBottom: "2px" }}>
                Color: {confirmBuyItem.color} {confirmBuyItem.size ? `· Size: ${confirmBuyItem.size}` : ""}
              </div>
              <div style={{ fontSize: "13px", color: "#374151" }}>
                Quantity: {confirmQty}
              </div>
            </div>

            <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "12px", marginBottom: "16px", display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13px", color: "#374151" }}>
                <span>Price per item:</span>
                <strong style={{ fontSize: "14px", color: "#111827" }}>₹{confirmBuyItem.price.toLocaleString("en-IN")}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "13.5px", fontWeight: 700, color: "#111827" }}>
                <span>Total:</span>
                <strong style={{ fontSize: "15px", color: "#111827" }}>₹{(confirmBuyItem.price * confirmQty).toLocaleString("en-IN")}</strong>
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "18px", marginBottom: "18px" }}>
              <button
                type="button"
                onClick={() => setConfirmQty((q) => Math.max(1, q - 1))}
                style={{ width: "36px", height: "32px", borderRadius: "6px", border: "1px solid #d1d5db", backgroundColor: "#ffffff", fontSize: "15px", fontWeight: 700, cursor: "pointer" }}
              >
                -
              </button>
              <span style={{ fontSize: "14px", fontWeight: 700, minWidth: "20px", textAlign: "center" }}>{confirmQty}</span>
              <button
                type="button"
                onClick={() => setConfirmQty((q) => q + 1)}
                style={{ width: "36px", height: "32px", borderRadius: "6px", border: "1px solid #d1d5db", backgroundColor: "#ffffff", fontSize: "15px", fontWeight: 700, cursor: "pointer" }}
              >
                +
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "10px" }}>
              <button
                type="button"
                onClick={() => setConfirmBuyItem(null)}
                style={{ padding: "10px 14px", borderRadius: "8px", border: "1px solid #d1d5db", backgroundColor: "#f3f4f6", color: "#111827", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmBuyNowProceed}
                style={{ padding: "10px 14px", borderRadius: "8px", border: "none", backgroundColor: "#15803d", color: "#ffffff", fontSize: "13px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "7px" }}
              >
                <span>🛒</span>
                <span>Buy Now</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BHAVANI BOUTIQUE SCANNER GATEWAY MODAL */}
      {isGatewayModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.72)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 105,
            padding: "16px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "820px",
              backgroundColor: "#ffffff",
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              }}
            >
              <div
                style={{
                  backgroundColor: "#f1f5f9",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ backgroundColor: DARK_BLUE_PRIMARY, color: "#ffffff", padding: "8px 16px", fontSize: "11px" }}>
                    ★ Authentic Sarees &amp; Dresses · Bhavani Boutique
                  </div>
                  <div
                    style={{
                      backgroundColor: DARK_BLUE_SECONDARY,
                      color: "#ffffff",
                      padding: "14px 16px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <button
                        type="button"
                        onClick={() => setIsGatewayModalOpen(false)}
                        style={{ background: "none", border: "none", color: "#ffffff", fontSize: "16px", cursor: "pointer" }}
                      >
                        ✕
                      </button>
                      <span style={{ width: "34px", height: "34px", borderRadius: "8px", backgroundColor: DARK_BLUE_PRIMARY, color: DARK_BLUE_GOLD, border: `1px solid ${DARK_BLUE_GOLD}`, display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "13px" }}>
                        BB
                      </span>
                      <div>
                        <div style={{ fontSize: "13px", fontWeight: 800, letterSpacing: "0.3px" }}>BHAVANI BOUTIQUE</div>
                        <div style={{ fontSize: "10.5px", color: "#cbd5e1" }}>UPI · QR Scanner</div>
                      </div>
                    </div>
                    <strong style={{ fontSize: "16px", fontWeight: 800 }}>₹{finalTotal.toLocaleString("en-IN")}</strong>
                  </div>

                  <div style={{ padding: "14px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", fontWeight: 700, color: "#1e293b", marginBottom: "8px" }}>
                      <span>Order Details</span>
                      <span style={{ color: "#15803d" }}>Free Shipping</span>
                    </div>
                    <div style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "10px 12px", fontSize: "11.5px", color: "#334155", lineHeight: 1.5 }}>
                      <div><strong>Customer:</strong> {fullName}</div>
                      <div><strong>Mobile:</strong> {phoneNumber}</div>
                      <div><strong>Delivering to:</strong> {deliveryConfirmedLocation}</div>
                      {paymentMethod === "Netbanking" && gatewayBank && (
                        <div><strong>Selected Bank:</strong> {gatewayBank}</div>
                      )}
                    </div>
                  </div>
                </div>

                <div style={{ padding: "12px 16px", borderTop: "1px solid #e2e8f0", fontSize: "11px", color: "#64748b" }}>
                  Merchant UPI: <strong>{MERCHANT_UPI_ID}</strong>
                </div>
              </div>

              <div style={{ padding: "18px 20px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "14px" }}>
                <div>
                  <div style={{ fontSize: "12.5px", fontWeight: 700, color: "#1e293b", marginBottom: "10px" }}>
                    Payment Options {phoneNumber ? `for ${phoneNumber}` : ""}
                  </div>

                  {gatewayTab === "UPI" && (
                    <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
                      <div style={{ textAlign: "center", padding: "10px" }}>
                        <div style={{ fontSize: "14px", fontWeight: 700, color: "#1e293b", marginBottom: "8px" }}>
                          Pay ₹{finalTotal.toLocaleString("en-IN")} via UPI
                        </div>
                        <div style={{ fontSize: "12px", color: "#64748b" }}>
                          Choose your preferred UPI app
                        </div>
                      </div>

                      {/* Direct UPI App Buttons */}
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "12px" }}>
                        {UPI_APPS.map((app) => (
                          <a
                            key={app.name}
                            href={`upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${encodeURIComponent("Bhavani Boutique")}&am=${Number(finalTotal).toFixed(2)}&cu=INR&tn=${encodeURIComponent(`Bhavani Boutique Order`)}`}
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              gap: "8px",
                              padding: "16px 12px",
                              borderRadius: "10px",
                              backgroundColor: "#ffffff",
                              border: "2px solid #e2e8f0",
                              textDecoration: "none",
                              color: "#1e293b",
                              fontWeight: 600,
                              fontSize: "13px",
                              transition: "all 0.2s ease",
                              cursor: "pointer",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = "#2563eb";
                              e.currentTarget.style.transform = "translateY(-2px)";
                              e.currentTarget.style.boxShadow = "0 4px 12px rgba(37, 99, 235, 0.15)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = "#e2e8f0";
                              e.currentTarget.style.transform = "translateY(0)";
                              e.currentTarget.style.boxShadow = "none";
                            }}
                          >
                            <span style={{ fontSize: "28px" }}>{app.icon}</span>
                            <span style={{ fontSize: "13px", fontWeight: 700 }}>{app.name}</span>
                          </a>
                        ))}
                      </div>

                      <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "16px" }}>
                        <div style={{ textAlign: "center", marginBottom: "12px", fontSize: "12px", color: "#64748b" }}>
                          Or scan QR code with any UPI app
                        </div>
                        {!scannerImgError ? (
                          <img
                            src={SCANNER_IMAGE_URL}
                            alt="Bhavani Boutique Payment Scanner"
                            onError={() => setScannerImgError(true)}
                            loading="lazy"
                            style={{
                              width: "180px",
                              height: "180px",
                              objectFit: "contain",
                              borderRadius: "8px",
                              backgroundColor: "#ffffff",
                              border: "1px solid #cbd5e1",
                              padding: "4px",
                              margin: "0 auto",
                              display: "block",
                            }}
                          />
                        ) : (
                          <div style={{ width: "180px", height: "180px", borderRadius: "8px", border: "1px dashed #94a3b8", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "10px", fontSize: "11.5px", color: "#475569", margin: "0 auto" }}>
                            <strong>Scanner photo not found</strong>
                            <span>Save at {SCANNER_IMAGE_URL}</span>
                          </div>
                        )}

                        <div style={{ marginTop: "12px", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>
                          <span>Works with:</span>
                          <GPayMiniIcon />
                          <PhonePeMiniIcon />
                          <PaytmMiniIcon />
                          <span style={{ fontSize: "12px", fontWeight: 700, color: "#2563eb" }}>BHIM</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {gatewayTab === "Cards" && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <input type="text" placeholder="Card Number" style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1" }} />
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                        <input type="text" placeholder="MM / YY" style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1" }} />
                        <input type="password" placeholder="CVV" style={{ padding: "8px 10px", borderRadius: "6px", border: "1px solid #cbd5e1" }} />
                      </div>
                    </div>
                  )}

                  {gatewayTab === "Netbanking" && (
                    <div style={{ backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "10px 12px" }}>
                      <input
                        type="text"
                        value={bankSearchQuery}
                        onChange={(e) => setBankSearchQuery(e.target.value)}
                        placeholder="Search bank name..."
                        style={{
                          width: "100%",
                          boxSizing: "border-box",
                          padding: "7px 10px",
                          borderRadius: "6px",
                          border: "1px solid #cbd5e1",
                          backgroundColor: "#ffffff",
                          fontSize: "12px",
                          marginBottom: "8px",
                          outline: "none",
                        }}
                      />

                      <div
                        style={{
                          maxHeight: "205px",
                          overflowY: "auto",
                          backgroundColor: "#ffffff",
                          border: "1px solid #e2e8f0",
                          borderRadius: "8px",
                        }}
                      >
                        {filteredBanks.length === 0 ? (
                          <div style={{ padding: "12px", fontSize: "12px", color: "#64748b", textAlign: "center" }}>
                            No matching banks found.
                          </div>
                        ) : (
                          filteredBanks.map((bank, idx) => {
                            const isSelected = gatewayBank === bank.name;
                            return (
                              <button
                                key={bank.name}
                                type="button"
                                onClick={() => {
                                  setGatewayBank(bank.name);
                                  setPaymentMethod("Netbanking");
                                }}
                                style={{
                                  width: "100%",
                                  padding: "9px 11px",
                                  backgroundColor: isSelected ? "#eff6ff" : "#ffffff",
                                  border: "none",
                                  borderBottom: idx < filteredBanks.length - 1 ? "1px solid #f1f5f9" : "none",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  gap: "8px",
                                  cursor: "pointer",
                                  textAlign: "left",
                                }}
                              >
                                <span style={{ display: "flex", alignItems: "center", gap: "9px", minWidth: 0 }}>
                                  <span
                                    style={{
                                      minWidth: "34px",
                                      height: "22px",
                                      padding: "0 5px",
                                      borderRadius: "5px",
                                      border: `1px solid ${bank.accent}33`,
                                      backgroundColor: `${bank.accent}12`,
                                      color: bank.accent,
                                      fontSize: "9px",
                                      fontWeight: 800,
                                      display: "inline-flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                    }}
                                  >
                                    {bank.code}
                                  </span>
                                  <span
                                    style={{
                                      fontSize: "12px",
                                      fontWeight: isSelected ? 700 : 500,
                                      color: "#1e293b",
                                      whiteSpace: "nowrap",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                    }}
                                  >
                                    {bank.name}
                                  </span>
                                </span>

                                <span
                                  style={{
                                    width: "15px",
                                    height: "15px",
                                    borderRadius: "999px",
                                    border: isSelected ? "5px solid #2563eb" : "1.5px solid #cbd5e1",
                                    backgroundColor: "#ffffff",
                                    flexShrink: 0,
                                  }}
                                />
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}

                  {gatewayTab === "Wallets" && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                      {["PhonePe", "Paytm", "Amazon Pay", "Mobikwik"].map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setGatewayWallet(w)}
                          style={{ padding: "8px 10px", borderRadius: "6px", border: gatewayWallet === w ? "2px solid #2563eb" : "1px solid #cbd5e1", backgroundColor: gatewayWallet === w ? "#eff6ff" : "#ffffff", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}
                        >
                          {w}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "6px", marginBottom: "10px" }}>
                    {[
                      { id: "UPI", label: "UPI / QR" },
                      { id: "Cards", label: "Cards" },
                      { id: "Netbanking", label: "Netbanking" },
                      { id: "Wallets", label: "Wallets" },
                    ].map((t) => {
                      const active = gatewayTab === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => {
                            setGatewayTab(t.id);
                            setPaymentMethod(t.id === "UPI" ? "UPI" : t.id === "Cards" ? "Card" : t.id);
                          }}
                          style={{
                            padding: "8px 4px",
                            borderRadius: "6px",
                            border: active ? "1.5px solid #2563eb" : "1px solid #e2e8f0",
                            backgroundColor: active ? "#eff6ff" : "#ffffff",
                            color: active ? "#1d4ed8" : "#334155",
                            fontSize: "11px",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          {t.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* UPI Payment Confirmation */}
                  {gatewayTab === "UPI" && (
                    <div style={{ textAlign: "center", padding: "12px", backgroundColor: "#f0fdf4", borderRadius: "8px", border: "1px solid #86efac" }}>
                      <div style={{ fontSize: "12px", fontWeight: 600, color: "#166534", marginBottom: "8px" }}>
                        ✅ After payment, tap "Payment Done" below
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setIsGatewayModalOpen(false);
                          recordCompletedOrder();
                        }}
                        style={{ width: "100%", padding: "12px 16px", borderRadius: "8px", border: "none", backgroundColor: "#16a34a", color: "#ffffff", fontSize: "14px", fontWeight: 700, cursor: "pointer" }}
                      >
                        ✅ Payment Done - Confirm Order
                      </button>
                    </div>
                  )}

                  {/* Other Payment Methods Confirmation */}
                  {gatewayTab !== "UPI" && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsGatewayModalOpen(false);
                        recordCompletedOrder();
                      }}
                      style={{ width: "100%", padding: "11px 14px", borderRadius: "6px", border: "none", backgroundColor: "#2563eb", color: "#ffffff", fontSize: "13px", fontWeight: 700, cursor: "pointer" }}
                    >
                      Confirm Payment · ₹{finalTotal.toLocaleString("en-IN")}
                    </button>
                  )}
                </div>
              </div>
            </div>
 
          </div>
        </div>
      )}

      {/* Login Modal */}
      {isLoginOpen && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ backgroundColor: "#ffffff", padding: "24px", borderRadius: "10px", width: "100%", maxWidth: "360px", boxShadow: "0 12px 30px rgba(0,0,0,0.2)" }}>
            <h3 style={{ marginTop: 0, fontFamily: UNIFIED_FONT }}>Customer Login</h3>
            <p style={{ fontSize: "12.5px", color: "#57534e", marginTop: "-6px", marginBottom: "12px" }}>
              {redirectToOrdersAfterLogin ? "Sign in to view your My Orders history." : "Sign in to save your preferences and orders."}
            </p>
            <form onSubmit={handleLoginSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <input
                type="text"
                placeholder="Enter Mobile Number or Name"
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
                required
                style={{ padding: "10px 12px", borderRadius: "6px", border: "1px solid #d6d3d1" }}
              />
              <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  onClick={() => {
                    setIsLoginOpen(false);
                    setRedirectToOrdersAfterLogin(false);
                  }}
                  style={{ padding: "8px 14px", borderRadius: "6px", border: "1px solid #d6d3d1", background: "#fff", cursor: "pointer" }}
                >
                  Cancel
                </button>
                <button type="submit" style={{ padding: "8px 16px", borderRadius: "6px", border: "none", backgroundColor: DARK_BLUE_PRIMARY, color: "#fff", fontWeight: 600, cursor: "pointer" }}>
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Wishlist Modal */}
      {isWishlistOpen && (
        <div style={{ position: "fixed", inset: 0, backgroundColor: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ backgroundColor: "#ffffff", padding: "24px", borderRadius: "10px", width: "100%", maxWidth: "440px", maxHeight: "80vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h3 style={{ margin: 0, fontFamily: UNIFIED_FONT }}>Saved Wishlist ({wishlistedSarees.length})</h3>
              <button onClick={() => setIsWishlistOpen(false)} style={{ background: "none", border: "none", fontSize: "18px", cursor: "pointer" }}>✕</button>
            </div>
            {wishlistedSarees.length === 0 ? (
              <p style={{ color: "#78716c", fontSize: "13.5px" }}>No sarees or dresses saved yet. Click the heart icon on any item.</p>
            ) : (
              wishlistedSarees.map((item) => (
                <div key={item.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", padding: "10px 0", borderBottom: "1px solid #f5f5f4" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <img src={item.image} alt={item.name} loading="lazy" style={{ width: "48px", height: "48px", objectFit: "cover", borderRadius: "6px" }} />
                    <div>
                      <div style={{ fontSize: "13.5px", fontWeight: 700 }}>{item.name}</div>
                      <div style={{ fontSize: "12px", color: "#57534e" }}>₹{item.price.toLocaleString("en-IN")}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setIsWishlistOpen(false);
                      openSelectOptionsModal(item);
                    }}
                    style={{ padding: "6px 10px", borderRadius: "6px", border: "none", backgroundColor: DARK_BLUE_PRIMARY, color: "#fff", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}
                  >
                    Select Options
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Trust Strip (Light) - Colored Logos Only */}
      <section style={{ backgroundColor: "#f7f5f0", borderTop: "1px solid #e7e5e4", padding: "22px 32px" }}>
        <div className="bb-trust-grid" style={{ maxWidth: "1440px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "14px" }}>
          {TRUST_CARDS.map((card) => (
            <div key={card.title} style={{ backgroundColor: "#ffffff", border: "1px solid #e7e5e4", borderRadius: "10px", padding: "14px 16px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "999px", backgroundColor: card.bg, color: card.color, border: `1px solid ${card.color}33`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <TrustIcon type={card.type} />
              </div>
              <div>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#1c1917" }}>{card.title}</div>
                <div style={{ fontSize: "11.5px", color: "#57534e", marginTop: "1px" }}>{card.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer (Dark Blue with 4 Columns) */}
      <footer ref={contactSectionRef} style={{ backgroundColor: DARK_BLUE_PRIMARY, color: "#f8fafc", padding: "40px 32px 24px", borderTop: `1px solid ${DARK_BLUE_BORDER}` }}>
        <div style={{ maxWidth: "1440px", margin: "0 auto" }}>
          <div className="bb-footer-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "28px", paddingBottom: "28px", borderBottom: `1px solid ${DARK_BLUE_BORDER}` }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: "19px", color: "#ffffff", fontFamily: UNIFIED_FONT }}>Bhavani Boutique</div>
              <div style={{ fontSize: "10.5px", letterSpacing: "2px", color: DARK_BLUE_GOLD, marginTop: "3px", fontWeight: 700 }}>SAREES AND DRESSES</div>
              <p style={{ fontSize: "12.5px", color: "#cbd5e1", lineHeight: 1.6, margin: "12px 0 14px" }}>
                Rooted in tradition and crafted for graceful everyday &amp; festive elegance across India.
              </p>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram" style={{ width: "34px", height: "34px", borderRadius: "999px", backgroundColor: DARK_BLUE_SECONDARY, border: `1px solid ${DARK_BLUE_BORDER}`, color: "#f8fafc", display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                  <SocialLogoIcon type="instagram" />
                </a>
                <a href={YOUTUBE_URL} target="_blank" rel="noreferrer" aria-label="YouTube" style={{ width: "34px", height: "34px", borderRadius: "999px", backgroundColor: DARK_BLUE_SECONDARY, border: `1px solid ${DARK_BLUE_BORDER}`, color: "#f8fafc", display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                  <SocialLogoIcon type="youtube" />
                </a>
                <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" style={{ width: "34px", height: "34px", borderRadius: "999px", backgroundColor: DARK_BLUE_SECONDARY, border: `1px solid ${DARK_BLUE_BORDER}`, color: "#f8fafc", display: "inline-flex", alignItems: "center", justifyContent: "center", textDecoration: "none" }}>
                  <SocialLogoIcon type="whatsapp" />
                </a>
              </div>
            </div>

            <div>
              <h4 style={{ margin: "0 0 12px", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", color: DARK_BLUE_GOLD, fontWeight: 700 }}>Shop</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
                <button
                  type="button"
                  onClick={() => {
                    pushViewHistory("new-arrivals");
                    setActiveProductModal(null);
                    setIsCheckoutOpen(false);
                    setActiveInfoPage("");
                    setIsOrdersPageOpen(false);
                    setNavMode("New Arrivals");
                    setActiveGroup("");
                    setActiveSubCategory("");
                  }}
                  style={{ background: "none", border: "none", padding: 0, color: "#e2e8f0", textAlign: "left", cursor: "pointer", fontSize: "13px" }}
                >
                  New Arrivals
                </button>
                <button
                  type="button"
                  onClick={() => selectGroup("Silk Sarees")}
                  style={{ background: "none", border: "none", padding: 0, color: "#e2e8f0", textAlign: "left", cursor: "pointer", fontSize: "13px" }}
                >
                  Silk Sarees
                </button>
                <button
                  type="button"
                  onClick={() => selectGroup("Handloom & Traditional")}
                  style={{ background: "none", border: "none", padding: 0, color: "#e2e8f0", textAlign: "left", cursor: "pointer", fontSize: "13px" }}
                >
                  Handloom &amp; Traditional
                </button>
                <button
                  type="button"
                  onClick={() => selectGroup("Designer Sarees")}
                  style={{ background: "none", border: "none", padding: 0, color: "#e2e8f0", textAlign: "left", cursor: "pointer", fontSize: "13px" }}
                >
                  Designer Sarees
                </button>
                <button
                  type="button"
                  onClick={() => selectGroup("Dresses")}
                  style={{ background: "none", border: "none", padding: 0, color: "#e2e8f0", textAlign: "left", cursor: "pointer", fontSize: "13px" }}
                >
                  Dresses
                </button>
              </div>
            </div>

            <div>
              <h4 style={{ margin: "0 0 12px", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", color: DARK_BLUE_GOLD, fontWeight: 700 }}>Help &amp; Legal</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
                <button
                  type="button"
                  onClick={() => openInfoPage("privacy")}
                  style={{ background: "none", border: "none", padding: 0, color: "#e2e8f0", textAlign: "left", cursor: "pointer", fontSize: "13px" }}
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => openInfoPage("refund")}
                  style={{ background: "none", border: "none", padding: 0, color: "#e2e8f0", textAlign: "left", cursor: "pointer", fontSize: "13px" }}
                >
                  Refund &amp; Return Policy
                </button>
                <button
                  type="button"
                  onClick={() => openInfoPage("shipping")}
                  style={{ background: "none", border: "none", padding: 0, color: "#e2e8f0", textAlign: "left", cursor: "pointer", fontSize: "13px" }}
                >
                  Shipping Policy
                </button>
                <button
                  type="button"
                  onClick={() => openInfoPage("terms")}
                  style={{ background: "none", border: "none", padding: 0, color: "#e2e8f0", textAlign: "left", cursor: "pointer", fontSize: "13px" }}
                >
                  Terms of Service
                </button>
                <button
                  type="button"
                  onClick={() => openInfoPage("about")}
                  style={{ background: "none", border: "none", padding: 0, color: "#e2e8f0", textAlign: "left", cursor: "pointer", fontSize: "13px" }}
                >
                  About Us
                </button>
                <button
                  type="button"
                  onClick={handleOpenOrdersFlow}
                  style={{ background: "none", border: "none", padding: 0, color: DARK_BLUE_GOLD, textAlign: "left", cursor: "pointer", fontSize: "13px", fontWeight: 700 }}
                >
                  My Orders
                </button>
              </div>
            </div>

            <div>
              <h4 style={{ margin: "0 0 12px", fontSize: "12px", letterSpacing: "1px", textTransform: "uppercase", color: DARK_BLUE_GOLD, fontWeight: 700 }}>Contact</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12.5px", color: "#cbd5e1" }}>
                <div>Phone: {STORE_PHONE}</div>
                <div>Email: {STORE_EMAIL}</div>
                <div>Instagram: {INSTAGRAM_HANDLE}</div>
                <div>Location: Moinabad, Telangana, India</div>
              </div>
            </div>
          </div>

          <div style={{ paddingTop: "18px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", fontSize: "12px", color: "#94a3b8" }}>
            <div>© 2026 Bhavani Boutique. All rights reserved.</div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span>We accept:</span>
              <GPayMiniIcon />
              <PhonePeMiniIcon />
              <PaytmMiniIcon />
            </div>
          </div>
        </div>
      </footer>
      {/* BOTTOM NAVIGATION (Mobile) */}
      <nav className="bb-bottom-nav">
        <button className={navMode === "Home" ? "bb-active" : ""} onClick={() => resetToHomeView(false)}>
          <span>🏠</span> Home
        </button>
        <button onClick={() => setShowSearchBar((prev) => !prev)}>
          <span>🔍</span> Search
        </button>
        <button onClick={() => setIsWishlistOpen(true)}>
          <span style={{ position: "relative" }}>
            ❤️
            {wishlist.length > 0 && <span className="bb-bottom-badge">{wishlist.length}</span>}
          </span>
          Wishlist
        </button>
        <button onClick={openCheckoutFromBag}>
          <span style={{ position: "relative" }}>
            🛒
            {cart.reduce((s, i) => s + i.qty, 0) > 0 && <span className="bb-bottom-badge">{cart.reduce((s, i) => s + i.qty, 0)}</span>}
          </span>
          Cart
        </button>
        <button onClick={handleOpenOrdersFlow}>
          <span>👤</span> Account
        </button>
      </nav>
    </div>
  );
}