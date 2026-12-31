window.MS = window.MS || {};

MS.THEMES = {
  blue: { label: "Royal Blue", primary: "#0f47c7", dark: "#0b3078", mid: "#1554dc", light: "#dbeafe", soft: "#eff5ff", tint: "#eef2f7" },
  teal: { label: "Teal", primary: "#0f766e", dark: "#06383f", mid: "#0e6e7a", light: "#ccfbf1", soft: "#f0fdfa", tint: "#f1f7f7" },
  green: { label: "Green", primary: "#156534", dark: "#0c3b20", mid: "#166534", light: "#dcfce7", soft: "#f0fdf4", tint: "#f1f7f3" },
  maroon: { label: "Maroon", primary: "#9f1239", dark: "#4c0519", mid: "#881337", light: "#ffe4e6", soft: "#fff1f2", tint: "#f8f2f4" },
  orange: { label: "Orange", primary: "#c2410c", dark: "#431407", mid: "#9a3412", light: "#ffedd5", soft: "#fff7ed", tint: "#f9f4f0" }
};

MS.ICONS = {
  capsule: {
    label: "Capsule",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>`
  },
  plus: {
    label: "Medical Plus",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/><rect x="3" y="3" width="18" height="18" rx="4" stroke-width="1.8"/></svg>`
  },
  shield: {
    label: "Health Shield",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M12 8v8M8 12h8"/></svg>`
  },
  leaf: {
    label: "Herbal Leaf",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`
  },
  heart: {
    label: "Pulse Heart",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12.57 12 20l-7.5-7.43a5 5 0 1 1 7.07-7.07l.43.43.43-.43a5 5 0 0 1 7.07 7.07Z"/><path d="M7 12h2l1.5-3 2.5 6 1.5-3H17"/></svg>`
  },
  bottle: {
    label: "Rx Bottle",
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="4" rx="1"/><path d="M6 6h12l1 3v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9l1-3Z"/><path d="M12 11v6M9 14h6"/></svg>`
  }
};

MS.CATEGORIES = [
  "All",
  "Fever & pain",
  "Antibiotics",
  "Stomach",
  "Cold & allergy",
  "Diabetes",
  "Heart & BP",
  "Baby care",
  "First aid",
  "Skin",
  "Devices"
];

MS.CAT_HI = {
  "All": "सभी",
  "Fever & pain": "बुखार और दर्द",
  "Antibiotics": "एंटीबायोटिक",
  "Stomach": "पेट",
  "Cold & allergy": "सर्दी और एलर्जी",
  "Diabetes": "शुगर",
  "Heart & BP": "हृदय और बीपी",
  "Baby care": "शिशु देखभाल",
  "First aid": "प्राथमिक उपचार",
  "Skin": "त्वचा",
  "Devices": "उपकरण"
};

MS.SERVICES_CATALOG = [
  { key: "delivery", en: "Home delivery", hi: "होम डिलीवरी", descEn: "Quick neighbourhood delivery within 2 km", descHi: "2 किमी के अंदर तेज़ होम डिलीवरी", icon: "&#128666;" },
  { key: "generic", en: "Generic medicines", hi: "जेनेरिक दवाइयां", descEn: "Affordable quality generic salt alternatives", descHi: "सस्ती और गुणवत्तापूर्ण जेनेरिक दवाएं", icon: "&#128138;" },
  { key: "bp", en: "Blood pressure check", hi: "बीपी जांच", descEn: "Walk-in digital BP reading at the counter", descHi: "काउंटर पर डिजिटल बीपी जांच उपलब्ध", icon: "&#10084;&#65039;" },
  { key: "sugar", en: "Blood sugar test", hi: "शुगर जांच", descEn: "Instant glucometer test for fasting or PP", descHi: "फास्टिंग व पीपी शुगर की तुरंत जांच", icon: "&#129656;" },
  { key: "coldchain", en: "Cold storage", hi: "कोल्ड स्टोरेज", descEn: "Proper 2–8°C fridge storage for insulin & vaccines", descHi: "इंसुलिन व वैक्सीन हेतु सुरक्षित कोल्ड स्टोरेज", icon: "&#10052;&#65039;" },
  { key: "refill", en: "Monthly refills", hi: "मासिक रिफिल", descEn: "Reminders and ready packs for regular medicines", descHi: "नियमित दवाओं के लिए मासिक रिफिल सुविधा", icon: "&#128197;" }
];

MS.TAP_TO_ADD_CATALOG = [
  { brand: "Dolo 650", generic: "Paracetamol 650mg", mfg: "Micro Labs", pack: "15 Tabs", mrp: 33.75, ptr: 24.5, ptc: 30, category: "Fever & pain", rx: false },
  { brand: "Crocin Advance", generic: "Paracetamol 500mg", mfg: "Haleon", pack: "20 Tabs", mrp: 20.5, ptr: 15.0, ptc: 19, category: "Fever & pain", rx: false },
  { brand: "Combiflam", generic: "Ibuprofen 400mg + Paracetamol 325mg", mfg: "Sanofi", pack: "20 Tabs", mrp: 48.0, ptr: 35.0, ptc: 44, category: "Fever & pain", rx: false },
  { brand: "Augmentin 625 Duo", generic: "Amoxycillin 500mg + Clavulanic Acid 125mg", mfg: "GSK", pack: "10 Tabs", mrp: 201.0, ptr: 145.0, ptc: 185, category: "Antibiotics", rx: true },
  { brand: "Azithral 500", generic: "Azithromycin 500mg", mfg: "Alembic", pack: "5 Tabs", mrp: 119.0, ptr: 84.0, ptc: 108, category: "Antibiotics", rx: true },
  { brand: "Taxim-O 200", generic: "Cefixime 200mg", mfg: "Alkem", pack: "10 Tabs", mrp: 112.0, ptr: 78.0, ptc: 100, category: "Antibiotics", rx: true },
  { brand: "Pan-D", generic: "Pantoprazole 40mg + Domperidone 30mg", mfg: "Alkem", pack: "15 Caps", mrp: 199.0, ptr: 138.0, ptc: 175, category: "Stomach", rx: true },
  { brand: "Digene Gel", generic: "Antacid Mint Liquid", mfg: "Abbott", pack: "200 ml", mrp: 155.0, ptr: 115.0, ptc: 142, category: "Stomach", rx: false },
  { brand: "ORS Electral", generic: "Oral Rehydration Salts IP", mfg: "FDC Ltd", pack: "21.8g Sachet", mrp: 22.0, ptr: 15.0, ptc: 20, category: "Stomach", rx: false },
  { brand: "Montair LC", generic: "Montelukast 10mg + Levocetirizine 5mg", mfg: "Cipla", pack: "15 Tabs", mrp: 229.0, ptr: 162.0, ptc: 205, category: "Cold & allergy", rx: true },
  { brand: "Allegra 120", generic: "Fexofenadine 120mg", mfg: "Sanofi", pack: "10 Tabs", mrp: 218.0, ptr: 158.0, ptc: 198, category: "Cold & allergy", rx: true },
  { brand: "Benadryl Cough", generic: "Diphenhydramine Syrup", mfg: "J&J", pack: "150 ml", mrp: 138.0, ptr: 98.0, ptc: 126, category: "Cold & allergy", rx: false },
  { brand: "Glycomet-GP 1", generic: "Glimepiride 1mg + Metformin 500mg", mfg: "USV", pack: "15 Tabs", mrp: 135.0, ptr: 95.0, ptc: 120, category: "Diabetes", rx: true },
  { brand: "Telma 40", generic: "Telmisartan 40mg", mfg: "Glenmark", pack: "15 Tabs", mrp: 221.0, ptr: 155.0, ptc: 198, category: "Heart & BP", rx: true },
  { brand: "Amlokind 5", generic: "Amlodipine 5mg", mfg: "Mankind", pack: "10 Tabs", mrp: 29.0, ptr: 18.0, ptc: 25, category: "Heart & BP", rx: true },
  { brand: "Betadine Ointment", generic: "Povidone Iodine 5%", mfg: "Win-Medicare", pack: "20g Tube", mrp: 128.0, ptr: 90.0, ptc: 118, category: "First aid", rx: false },
  { brand: "Hansaplast Bandage", generic: "Washproof Adhesive Strips", mfg: "Beiersdorf", pack: "20 Strips", mrp: 65.0, ptr: 46.0, ptc: 60, category: "First aid", rx: false },
  { brand: "Digital Thermometer", generic: "Flexible Tip Thermometer", mfg: "Omron", pack: "1 Unit", mrp: 295.0, ptr: 210.0, ptc: 265, category: "Devices", rx: false },
  { brand: "Glucometer Strips", generic: "Blood Glucose Test Strips", mfg: "Accu-Chek", pack: "25 Strips", mrp: 699.0, ptr: 540.0, ptc: 640, category: "Devices", rx: false },
  { brand: "Candid Powder", generic: "Clotrimazole Dusting Powder", mfg: "Glenmark", pack: "100g", mrp: 152.0, ptr: 110.0, ptc: 140, category: "Skin", rx: false },
  { brand: "Calpol Drops", generic: "Paracetamol Paediatric Drops", mfg: "GSK", pack: "15 ml", mrp: 42.0, ptr: 30.0, ptc: 39, category: "Baby care", rx: false },
  { brand: "Shelcal 500", generic: "Calcium 500mg + Vitamin D3", mfg: "Torrent", pack: "15 Tabs", mrp: 144.3, ptr: 98.0, ptc: 128, category: "First aid", rx: false }
];

MS.I18N = {
  en: {
    sampleNote: "Sample store. All names, licences, prices and stock are invented.",
    design: "Design",
    colour: "Colour",
    retail: "Retail Store",
    hospital: "Hospital Pharmacy",
    ownerLogin: "Owner's login",
    login: "Login",
    home: "Home",
    stock: "Stock",
    location: "Location",
    langToggle: "हिन्दी",
    searchPlaceholder: "Check if we have your medicine (name or salt)...",
    searchBtn: "Search",
    orderFromHome: "Order from home",
    orderStep1: "Search & add medicines",
    orderStep2: "Store confirms availability & final bill",
    orderStep3: "Pick up or get home delivery. Pay at shop.",
    trustLicence: "Drug licence",
    trustPharmacist: "Registered pharmacist",
    trustChecked: "Stock list checked",
    trustFsda: "UP FSDA Ready",
    browseMedicines: "Available medicines",
    viewAllStock: "View all stock",
    inStock: "In stock",
    lowStock: "Low stock",
    outOfStock: "Out of stock",
    rxNeeded: "Prescription needed",
    add: "Add",
    basket: "Basket",
    atMrp: "at MRP",
    orderBtn: "Order",
    licenceHeading: "Licence and pharmacist",
    licenceDetails: "Licence details",
    form20: "Form 20 / 20B",
    form21: "Form 21 / 21B",
    validUpto: "Valid upto",
    holderName: "Licence holder",
    holderAddress: "Holder address",
    pressStamp: "Press the stamp again",
    regPharmacist: "Registered pharmacist",
    copyRegNo: "Copy reg. no.",
    turnCard: "Turn the card over",
    turnBack: "Show front",
    scanVerify: "Scan to verify credentials & stock",
    atOurCounter: "At our counter",
    visitStore: "Visit the store",
    openNow: "Open now",
    closedNow: "Closed now",
    monSat: "Mon – Sat",
    sunday: "Sunday",
    getDirections: "Get directions",
    copyAddress: "Copy address",
    callStore: "Call the store",
    whatsapp: "Ask on WhatsApp",
    saveContact: "Save contact",
    saveWebsite: "Save this website",
    saveWebsiteDesc: "Scan on your phone to keep our medicine list, drug licence and pharmacist details handy.",
    downloadQr: "Download QR code",
    printPoster: "Print QR poster",
    printList: "Print stock list",
    feedbackHeading: "Feedback or complaint",
    feedbackDesc: "Did you face any billing issue, missing medicine, or want to leave a note for the store?",
    writeToUs: "Write to us",
    feedback: "Feedback",
    complaint: "Complaint",
    message: "Message",
    yourName: "Your name (optional)",
    yourMobile: "Mobile number (for reply)",
    sendMessage: "Send message",
    yourOrder: "Your order",
    collectShop: "Collect from the shop",
    homeDelivery: "Home delivery",
    placeOrder: "Place order",
    payNote: "The store confirms the final amount. Pay at the shop or on delivery.",
    noOnlinePay: "No online payment needed",
    ptrLabel: "PTR",
    ptcLabel: "PTC",
    mrpLabel: "MRP",
    leftSuffix: "left",
    backToHome: "Back to home",
    checkedOn: "Checked on",
    availableSummary: "listed medicines available",
    hospitalNotice: "Hospital In-Patient Pharmacy: PTR (Purchase Price) and PTC (Patient Price) disclosed for transparency."
  },
  hi: {
    sampleNote: "सैंपल स्टोर। सभी नाम, लाइसेंस, कीमतें और स्टॉक केवल डेमो के लिए हैं।",
    design: "डिज़ाइन",
    colour: "रंग",
    retail: "रिटेल स्टोर",
    hospital: "अस्पताल फार्मेसी",
    ownerLogin: "मालिक लॉगिन",
    login: "लॉगिन",
    home: "होम",
    stock: "स्टॉक",
    location: "स्थान",
    langToggle: "English",
    searchPlaceholder: "दवा का नाम या साल्ट लिखकर खोजें...",
    searchBtn: "खोजें",
    orderFromHome: "घर से ऑर्डर करें",
    orderStep1: "दवाइयां खोजें और जोड़ें",
    orderStep2: "स्टोर उपलब्धता और अंतिम बिल की पुष्टि करेगा",
    orderStep3: "दुकान से लें या होम डिलीवरी पाएं। भुगतान दुकान पर करें।",
    trustLicence: "ड्रग लाइसेंस",
    trustPharmacist: "पंजीकृत फार्मासिस्ट",
    trustChecked: "स्टॉक सत्यापित",
    trustFsda: "यूपी एफएसडीए तैयार",
    browseMedicines: "उपलब्ध दवाइयां",
    viewAllStock: "पूरा स्टॉक देखें",
    inStock: "उपलब्ध",
    lowStock: "कम स्टॉक",
    outOfStock: "स्टॉक खत्म",
    rxNeeded: "पर्ची आवश्यक",
    add: "जोड़ें",
    basket: "टोकरी",
    atMrp: "MRP पर",
    orderBtn: "ऑर्डर करें",
    licenceHeading: "लाइसेंस और फार्मासिस्ट",
    licenceDetails: "लाइसेंस विवरण",
    form20: "फॉर्म 20 / 20B",
    form21: "फॉर्म 21 / 21B",
    validUpto: "वैधता",
    holderName: "लाइसेंस धारक",
    holderAddress: "धारक का पता",
    pressStamp: "मोहर दोबारा लगाएं",
    regPharmacist: "पंजीकृत फार्मासिस्ट",
    copyRegNo: "रजिस्ट्रेशन नं. कॉपी करें",
    turnCard: "कार्ड पलटें",
    turnBack: "आगे देखें",
    scanVerify: "लाइसेंस और स्टॉक जांचने के लिए स्कैन करें",
    atOurCounter: "हमारे काउंटर पर सुविधाएं",
    visitStore: "स्टोर पर आएं",
    openNow: "अभी खुला है",
    closedNow: "अभी बंद है",
    monSat: "सोम – शनि",
    sunday: "रविवार",
    getDirections: "रास्ता देखें",
    copyAddress: "पता कॉपी करें",
    callStore: "कॉल करें",
    whatsapp: "व्हाट्सएप पर पूछें",
    saveContact: "संपर्क सेव करें",
    saveWebsite: "यह वेबसाइट सेव करें",
    saveWebsiteDesc: "हमारी दवा सूची, ड्रग लाइसेंस और फार्मासिस्ट विवरण अपने फोन में सेव करने के लिए स्कैन करें।",
    downloadQr: "QR डाउनलोड करें",
    printPoster: "QR पोस्टर प्रिंट करें",
    printList: "स्टॉक सूची प्रिंट करें",
    feedbackHeading: "सुझाव या शिकायत",
    feedbackDesc: "बिलिंग समस्या, दवा न मिलने या किसी भी सुझाव के लिए हमें सीधे संदेश भेजें।",
    writeToUs: "हमें लिखें",
    feedback: "सुझाव",
    complaint: "शिकायत",
    message: "संदेश",
    yourName: "आपका नाम (वैकल्पिक)",
    yourMobile: "मोबाइल नंबर (जवाब के लिए)",
    sendMessage: "संदेश भेजें",
    yourOrder: "आपका ऑर्डर",
    collectShop: "दुकान से प्राप्त करें",
    homeDelivery: "होम डिलीवरी",
    placeOrder: "ऑर्डर भेजें",
    payNote: "स्टोर अंतिम राशि की पुष्टि करेगा। भुगतान दुकान पर या डिलीवरी पर करें।",
    noOnlinePay: "ऑनलाइन भुगतान की आवश्यकता नहीं",
    ptrLabel: "PTR",
    ptcLabel: "PTC",
    mrpLabel: "MRP",
    leftSuffix: "बचे",
    backToHome: "होम पर वापस",
    checkedOn: "सत्यापित तिथि",
    availableSummary: "सूचीबद्ध दवाइयां उपलब्ध",
    hospitalNotice: "अस्पताल फार्मेसी: पारदर्शिता हेतु PTR (खरीद मूल्य) और PTC (रोगी मूल्य) प्रकाशित हैं।"
  }
};

function makeAvatarSvg(initials, color) {
  return (
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="220" height="220" viewBox="0 0 220 220">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${color}"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
        </defs>
        <rect width="220" height="220" fill="url(#g)"/>
        <circle cx="110" cy="82" r="38" fill="#f8fafc" fill-opacity="0.95"/>
        <path d="M40 202c0-42 30-72 70-72s70 30 70 72" fill="#f8fafc" fill-opacity="0.95"/>
        <path d="M88 142l22 26 22-26" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round"/>
        <text x="110" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="800" fill="${color}">${initials}</text>
      </svg>`
    )
  );
}

MS.createSeedState = function () {
  const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString();

  const retailMedicines = [
    { id: "r1", brand: "Dolo 650", generic: "Paracetamol 650mg", mfg: "Micro Labs", pack: "15 Tabs", qty: 180, ptr: 24.5, ptc: 30.0, mrp: 33.75, category: "Fever & pain", rx: false, available: true },
    { id: "r2", brand: "Crocin Advance", generic: "Paracetamol 500mg", mfg: "Haleon", pack: "20 Tabs", qty: 90, ptr: 14.2, ptc: 18.5, mrp: 20.5, category: "Fever & pain", rx: false, available: true },
    { id: "r3", brand: "Augmentin 625 Duo", generic: "Amoxycillin 500mg + Clavulanic Acid 125mg", mfg: "GSK", pack: "10 Tabs", qty: 42, ptr: 145.0, ptc: 182.0, mrp: 201.0, category: "Antibiotics", rx: true, available: true },
    { id: "r4", brand: "Azithral 500", generic: "Azithromycin 500mg", mfg: "Alembic", pack: "5 Tabs", qty: 7, ptr: 84.0, ptc: 106.0, mrp: 119.0, category: "Antibiotics", rx: true, available: true },
    { id: "r5", brand: "Pan-D", generic: "Pantoprazole 40mg + Domperidone 30mg", mfg: "Alkem", pack: "15 Caps", qty: 110, ptr: 138.0, ptc: 175.0, mrp: 199.0, category: "Stomach", rx: true, available: true },
    { id: "r6", brand: "ORS Electral", generic: "Oral Rehydration Salts IP", mfg: "FDC Ltd", pack: "21.8g Sachet", qty: 140, ptr: 14.5, ptc: 19.0, mrp: 22.0, category: "Stomach", rx: false, available: true },
    { id: "r7", brand: "Digene Gel Mint", generic: "Antacid Suspension", mfg: "Abbott", pack: "200 ml", qty: 24, ptr: 112.0, ptc: 140.0, mrp: 155.0, category: "Stomach", rx: false, available: true },
    { id: "r8", brand: "Montair LC", generic: "Montelukast 10mg + Levocetirizine 5mg", mfg: "Cipla", pack: "15 Tabs", qty: 5, ptr: 162.0, ptc: 202.0, mrp: 229.0, category: "Cold & allergy", rx: true, available: true },
    { id: "r9", brand: "Allegra 120", generic: "Fexofenadine 120mg", mfg: "Sanofi", pack: "10 Tabs", qty: 0, ptr: 158.0, ptc: 198.0, mrp: 218.0, category: "Cold & allergy", rx: true, available: false },
    { id: "r10", brand: "Benadryl Cough Syrup", generic: "Diphenhydramine + Ammonium Chloride", mfg: "J&J", pack: "150 ml", qty: 32, ptr: 96.0, ptc: 124.0, mrp: 138.0, category: "Cold & allergy", rx: false, available: true },
    { id: "r11", brand: "Glycomet-GP 1", generic: "Glimepiride 1mg + Metformin 500mg", mfg: "USV", pack: "15 Tabs", qty: 65, ptr: 95.0, ptc: 118.0, mrp: 135.0, category: "Diabetes", rx: true, available: true },
    { id: "r12", brand: "Telma 40", generic: "Telmisartan 40mg", mfg: "Glenmark", pack: "15 Tabs", qty: 58, ptr: 155.0, ptc: 194.0, mrp: 221.0, category: "Heart & BP", rx: true, available: true },
    { id: "r13", brand: "Amlokind 5", generic: "Amlodipine 5mg", mfg: "Mankind", pack: "10 Tabs", qty: 95, ptr: 18.0, ptc: 24.0, mrp: 29.0, category: "Heart & BP", rx: true, available: true },
    { id: "r14", brand: "Betadine Ointment", generic: "Povidone Iodine 5%", mfg: "Win-Medicare", pack: "20g Tube", qty: 28, ptr: 88.0, ptc: 115.0, mrp: 128.0, category: "First aid", rx: false, available: true },
    { id: "r15", brand: "Hansaplast Washproof", generic: "Adhesive First Aid Strips", mfg: "Beiersdorf", pack: "20 Strips", qty: 44, ptr: 45.0, ptc: 58.0, mrp: 65.0, category: "First aid", rx: false, available: true },
    { id: "r16", brand: "Calpol Drops", generic: "Paracetamol Paediatric Drops", mfg: "GSK", pack: "15 ml", qty: 20, ptr: 30.0, ptc: 38.0, mrp: 42.0, category: "Baby care", rx: false, available: true },
    { id: "r17", brand: "Candid Dusting Powder", generic: "Clotrimazole 1%", mfg: "Glenmark", pack: "100g", qty: 36, ptr: 110.0, ptc: 138.0, mrp: 152.0, category: "Skin", rx: false, available: true },
    { id: "r18", brand: "Omron Thermometer", generic: "Digital Flexible Tip Thermometer", mfg: "Omron", pack: "1 Unit", qty: 14, ptr: 205.0, ptc: 260.0, mrp: 295.0, category: "Devices", rx: false, available: true },
    { id: "r19", brand: "Accu-Chek Active Strips", generic: "Blood Glucose Test Strips", mfg: "Roche", pack: "25 Strips", qty: 9, ptr: 530.0, ptc: 640.0, mrp: 699.0, category: "Devices", rx: false, available: true },
    { id: "r20", brand: "Vicks Vaporub", generic: "Menthol + Camphor Balm", mfg: "P&G", pack: "25g Jar", qty: 0, ptr: 65.0, ptc: 82.0, mrp: 89.0, category: "Cold & allergy", rx: false, available: false }
  ];

  const hospitalMedicines = [
    { id: "h1", brand: "Meronem 1g Inj", generic: "Meropenem 1000mg IV", mfg: "AstraZeneca", pack: "1 Vial", qty: 28, ptr: 890.0, ptc: 1150.0, mrp: 2950.0, category: "Antibiotics", rx: true, available: true },
    { id: "h2", brand: "Piptaz 4.5g Inj", generic: "Piperacillin + Tazobactam", mfg: "Cipla Ltd", pack: "1 Vial", qty: 64, ptr: 142.0, ptc: 195.0, mrp: 485.0, category: "Antibiotics", rx: true, available: true },
    { id: "h3", brand: "Monocef 1g Inj", generic: "Ceftriaxone 1000mg", mfg: "Aristo Pharma", pack: "1 Vial", qty: 110, ptr: 28.0, ptc: 42.0, mrp: 68.5, category: "Antibiotics", rx: true, available: true },
    { id: "h4", brand: "Pantocid IV", generic: "Pantoprazole 40mg Injection", mfg: "Sun Pharma", pack: "1 Vial", qty: 85, ptr: 19.5, ptc: 32.0, mrp: 54.0, category: "Stomach", rx: true, available: true },
    { id: "h5", brand: "Clexane 40mg", generic: "Enoxaparin Sodium 40mg/0.4ml", mfg: "Sanofi India", pack: "1 Pre-filled Syringe", qty: 8, ptr: 295.0, ptc: 365.0, mrp: 495.0, category: "Heart & BP", rx: true, available: true },
    { id: "h6", brand: "Lantus SoloStar", generic: "Insulin Glargine 100 IU/ml", mfg: "Sanofi India", pack: "3ml Pen", qty: 22, ptr: 460.0, ptc: 540.0, mrp: 635.0, category: "Diabetes", rx: true, available: true },
    { id: "h7", brand: "Paracetamol IV 100ml", generic: "Paracetamol Infusion 1000mg", mfg: "Baxter", pack: "100ml Bottle", qty: 50, ptr: 36.0, ptc: 52.0, mrp: 110.0, category: "Fever & pain", rx: true, available: true },
    { id: "h8", brand: "Ondem Inj", generic: "Ondansetron 2mg/ml", mfg: "Alkem", pack: "2ml Ampoule", qty: 120, ptr: 9.0, ptc: 15.0, mrp: 28.0, category: "Stomach", rx: true, available: true },
    { id: "h9", brand: "RL 500ml IV Fluid", generic: "Ringer Lactate Solution", mfg: "Fresenius Kabi", pack: "500 ml", qty: 0, ptr: 22.0, ptc: 34.0, mrp: 65.0, category: "First aid", rx: true, available: false }
  ];

  return {
    lang: "en",
    activeStoreKey: "retail",
    design: "official",
    colour: "blue",
    adminLoggedIn: false,
    stores: {
      retail: {
        type: "retail",
        nameEn: "Neembagh Medical Store",
        nameHi: "नीमबाग मेडिकल स्टोर",
        taglineEn: "Access official pharmacy license details and information about registered pharmacists appointed at our licensed premises.",
        taglineHi: "हमारे लाइसेंस प्राप्त मेडिकल स्टोर के आधिकारिक ड्रग लाइसेंस, पंजीकृत फार्मासिस्ट और साप्ताहिक दवा स्टॉक की जानकारी देखें।",
        address: "Shop 12, Main Market, Hazratganj, Lucknow, Uttar Pradesh – 226001",
        landmark: "Near SBI Main Branch",
        mapUrl: "https://maps.google.com/?q=Hazratganj+Lucknow",
        phone: "+91 98765 43210",
        email: "contact@neembaghpharmacy.in",
        whatsapp: "919876543210",
        openHour: 8,
        closeHour: 22.5,
        hoursWeekday: "8:00 AM – 10:30 PM",
        hoursSunday: "9:00 AM – 2:00 PM",
        noticeBanner: "",
        logoIcon: "plus",
        heroPhoto: "",
        showQty: true,
        showMrp: true,
        showPtrPtc: true,
        ordersEnabled: true,
        deliveryEnabled: true,
        deliveryNote: "Within 2 km · 9 AM – 8 PM · ₹20 fee",
        services: ["delivery", "generic", "bp", "sugar", "coldchain", "refill"],
        licence: {
          form20: "RLF20UP2024008412",
          form21: "RLF21UP2024008413",
          licenceType: "Drugs & Cosmetic License (Form 20)",
          licenceType2: "Drugs & Cosmetic License (Form 21)",
          issueDate: "12 Apr 2024",
          validUpto: "11 Apr 2029",
          holderName: "Rajesh Kumar Sharma",
          holderAddress: "42/B, Sector 8, Indira Nagar, Lucknow, UP – 226016",
          issuingAuthority: "Government of Uttar Pradesh, Lucknow Division, Food Safety And Drug Administration, Office Of Commissioner, Lucknow, Uttar Pradesh – 226001, India"
        },
        pharmacist: {
          name: "Anil Kumar Verma",
          qualification: "D.Pharm",
          regNumber: "REG/160223/045892",
          authority: "Uttar Pradesh Pharmacy Council",
          photo: makeAvatarSvg("AV", "#0f47c7")
        },
        pharmacists: [
          {
            name: "Anil Kumar Verma",
            qualification: "D.Pharm",
            status: "Currently Appointed",
            regNumber: "REG/160223/045892",
            authority: "Uttar Pradesh Pharmacy Council",
            updatedOn: daysAgo(1),
            photo: makeAvatarSvg("AV", "#0f47c7")
          },
          {
            name: "Priya Mishra",
            qualification: "B.Pharm",
            status: "Currently Appointed",
            regNumber: "REG/181022/061204",
            authority: "Uttar Pradesh Pharmacy Council",
            updatedOn: daysAgo(1),
            photo: makeAvatarSvg("PM", "#156534")
          }
        ],
        lastChecked: daysAgo(1),
        medicines: retailMedicines,
        orders: [
          {
            id: "ORD-1024",
            createdAt: daysAgo(0),
            status: "open",
            customerName: "Sandeep Mishra",
            customerPhone: "9839011223",
            fulfilment: "pickup",
            note: "Will pick up around 6 PM",
            amount: 232.75,
            replyNote: "",
            items: [
              { id: "r1", brand: "Dolo 650", qty: 1, mrp: 33.75, rx: false },
              { id: "r5", brand: "Pan-D", qty: 1, mrp: 199.0, rx: true }
            ]
          }
        ],
        messages: [
          {
            id: "MSG-1",
            createdAt: daysAgo(2),
            type: "feedback",
            name: "Pooja Gupta",
            phone: "9415099887",
            text: "Very helpful pharmacist. Glad to check medicine stock before coming.",
            done: false
          }
        ],
        stats: { visits: 967, searches: 368, calls: 126, whatsapp: 105, directions: 45 }
      },
      hospital: {
        type: "hospital",
        nameEn: "City Care Hospital Pharmacy",
        nameHi: "सिटी केयर अस्पताल फार्मेसी",
        taglineEn: "24x7 in-patient & emergency pharmacy with PTR & PTC price transparency.",
        taglineHi: "PTR व PTC मूल्य पारदर्शिता के साथ 24 घंटे अस्पताल फार्मेसी।",
        address: "Ground Floor, City Care Hospital, Gomti Nagar, Lucknow, Uttar Pradesh – 226010",
        landmark: "Opposite Emergency Gate 2",
        mapUrl: "https://maps.google.com/?q=Gomti+Nagar+Lucknow",
        phone: "+91 91234 56789",
        email: "pharmacy@citycarehospital.in",
        whatsapp: "919123456789",
        openHour: 0,
        closeHour: 24,
        hoursWeekday: "Open 24 Hours",
        hoursSunday: "Open 24 Hours",
        noticeBanner: "PTR (Purchase Price) & PTC (Patient Price) displayed as per UP FSDA hospital pharmacy norms.",
        logoIcon: "plus",
        heroPhoto: "",
        showQty: true,
        showMrp: true,
        showPtrPtc: true,
        ordersEnabled: true,
        deliveryEnabled: false,
        deliveryNote: "Ward & counter pickup only",
        services: ["generic", "coldchain", "refill", "bp"],
        licence: {
          form20: "RLF20UP2023004190",
          form21: "RLF21UP2023004191",
          licenceType: "Drugs & Cosmetic License (Form 20)",
          licenceType2: "Drugs & Cosmetic License (Form 21)",
          issueDate: "01 Oct 2023",
          validUpto: "30 Sep 2028",
          holderName: "Dr. Meenakshi Tiwari",
          holderAddress: "Vibhuti Khand, Gomti Nagar, Lucknow, UP – 226010",
          issuingAuthority: "Government of Uttar Pradesh, Lucknow Division, Food Safety And Drug Administration, Office Of Commissioner, Lucknow, Uttar Pradesh – 226001, India"
        },
        pharmacist: {
          name: "Priya Mishra",
          qualification: "B.Pharm",
          regNumber: "REG/190411/061204",
          authority: "Uttar Pradesh Pharmacy Council",
          photo: makeAvatarSvg("PM", "#0f47c7")
        },
        pharmacists: [
          {
            name: "Priya Mishra",
            qualification: "B.Pharm",
            status: "Currently Appointed",
            regNumber: "REG/190411/061204",
            authority: "Uttar Pradesh Pharmacy Council",
            updatedOn: daysAgo(1),
            photo: makeAvatarSvg("PM", "#0f47c7")
          },
          {
            name: "Rohit Srivastava",
            qualification: "D.Pharm",
            status: "Currently Appointed",
            regNumber: "REG/200814/073112",
            authority: "Uttar Pradesh Pharmacy Council",
            updatedOn: daysAgo(1),
            photo: makeAvatarSvg("RS", "#156534")
          }
        ],
        lastChecked: daysAgo(1),
        medicines: hospitalMedicines,
        orders: [],
        messages: [],
        stats: { visits: 1420, searches: 612, calls: 210, whatsapp: 94, directions: 88 }
      }
    }
  };
};
