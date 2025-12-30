
export enum UserRole {
  FARMER = 'FARMER',
  TRADER = 'TRADER',
  OFFICIAL = 'OFFICIAL'
}

export enum Language {
  EN = 'EN',
  HI = 'HI'
}

export interface LocalizationStrings {
  title: string;
  farmer: string;
  trader: string;
  official: string;
  aadhaarNumber: string;
  getOtp: string;
  uidaiVerified: string;
  companyName: string;
  businessEmail: string;
  verifiedMerchant: string;
  govEmail: string;
  password: string;
  secureGovServer: string;
  loginFarmer: string;
  loginTrader: string;
  loginOfficial: string;
  marketRates: string;
  history: string;
  kcc: string;
  insurance: string;
  dashboard: string;
  approval: string;
  secureAuth: string;
  welcome: string;
  cropWasteReport: string;
  uploadPhoto: string;
  uploadTip: string;
  cropType: string;
  harvestDate: string;
  wasteQuantity: string;
  landSize: string;
  submitReport: string;
  analyzing: string;
  visualCheck: string;
  geoCheck: string;
  auditPassed: string;
  auditFailed: string;
}

export const translations: Record<Language, LocalizationStrings> = {
  [Language.EN]: {
    title: "Unified National Agricultural Gateway",
    farmer: "Farmer",
    trader: "Buyer / Trader",
    official: "Official / Admin",
    aadhaarNumber: "Aadhaar Number (12 Digit)",
    getOtp: "Get OTP",
    uidaiVerified: "UIDAI Verified Connection",
    companyName: "Company / Agribusiness Name",
    businessEmail: "Business Email Address",
    verifiedMerchant: "Verified Merchant",
    govEmail: "Government Email (.gov / .nic)",
    password: "Password",
    secureGovServer: "Secure Gov-Server",
    loginFarmer: "Verify & Enter Portal",
    loginTrader: "Secure Merchant Login",
    loginOfficial: "Gov-Auth Login",
    marketRates: "View Market Rates",
    history: "Procurement History",
    kcc: "Kisan Credit Card",
    insurance: "Crop Insurance",
    dashboard: "Inspection Dashboard",
    approval: "Subsidy Approval",
    secureAuth: "Secure multi-factor authentication active",
    welcome: "Welcome, Rajesh Kumar",
    cropWasteReport: "Report Crop Waste",
    uploadPhoto: "Capture/Upload Clear Photo of Crop Waste",
    uploadTip: "Ensure the field and the waste are clearly visible under daylight.",
    cropType: "Crop Waste Type",
    harvestDate: "Harvest Date",
    wasteQuantity: "Estimated Quantity (Quintals)",
    landSize: "Estimated Land (Acres)",
    submitReport: "Submit Report",
    analyzing: "System Performing Smart Audit...",
    visualCheck: "AI Visual Cross-Check",
    geoCheck: "Geo-Agricultural Validation",
    auditPassed: "Validation Successful: Report Recorded",
    auditFailed: "Validation Flagged: Manual Inspection Required"
  },
  [Language.HI]: {
    title: "एकीकृत राष्ट्रीय कृषि पोर्टल",
    farmer: "किसान",
    trader: "खरीदार / व्यापारी",
    official: "अधिकारी / व्यवस्थापक",
    aadhaarNumber: "आधार संख्या (12 अंक)",
    getOtp: "ओटीपी प्राप्त करें",
    uidaiVerified: "यूआईडीएआई सत्यापित कनेक्शन",
    companyName: "कंपनी / कृषि व्यवसाय का नाम",
    businessEmail: "व्यवसायिक ईमेल पता",
    verifiedMerchant: "सत्यापित व्यापारी",
    govEmail: "सरकारी ईमेल (.gov / .nic)",
    password: "पासवर्ड",
    secureGovServer: "सुरक्षित सरकारी-सर्वर",
    loginFarmer: "सत्यापित करें और प्रवेश करें",
    loginTrader: "सुरक्षित व्यापारी लॉगिन",
    loginOfficial: "सरकारी-प्रमाणीकरण लॉगिन",
    marketRates: "बाजार दरें देखें",
    history: "खरीद इतिहास",
    kcc: "किसान क्रेडिट कार्ड",
    insurance: "फसल बीमा",
    dashboard: "निरीक्षण डैशबोर्ड",
    approval: "सब्सिडी अनुमोदन",
    secureAuth: "सुरक्षित बहु-स्तरीय प्रमाणीकरण सक्रिय",
    welcome: "स्वागत है, राजेश कुमार",
    cropWasteReport: "फसल अवशेष रिपोर्ट करें",
    uploadPhoto: "फसल अवशेष की स्पष्ट तस्वीर लें/अपलोड करें",
    uploadTip: "सुनिश्चित करें कि खेत और अवशेष दिन के उजाले में स्पष्ट रूप से दिखाई दे रहे हैं।",
    cropType: "फसल अवशेष प्रकार",
    harvestDate: "कटाई की तिथि",
    wasteQuantity: "अनुमानित मात्रा (क्विंटल)",
    landSize: "अनुमानित भूमि (एकड़)",
    submitReport: "रिपोर्ट जमा करें",
    analyzing: "सिस्टम स्मार्ट ऑडिट कर रहा है...",
    visualCheck: "एआई विजुअल क्रॉस-चेक",
    geoCheck: "भू-कृषि सत्यापन",
    auditPassed: "सत्यापन सफल: रिपोर्ट दर्ज की गई",
    auditFailed: "सत्यापन विफल: मैन्युअल निरीक्षण आवश्यक"
  }
};
