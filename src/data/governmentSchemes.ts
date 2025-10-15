export interface GovernmentScheme {
  id: string;
  name: string;
  nameHindi: string;
  category: string;
  description: string;
  descriptionHindi: string;
  eligibility: string;
  eligibilityHindi: string;
  benefits: string;
  benefitsHindi: string;
  applicationProcess: string;
  applicationProcessHindi: string;
  documents: string[];
  documentsHindi: string[];
  officialWebsite: string;
  helplineNumber: string;
  keywords: string[];
  keywordsHindi: string[];
}

export const governmentSchemes: GovernmentScheme[] = [
  {
    id: "pm-kisan",
    name: "PM-KISAN Samman Nidhi",
    nameHindi: "प्रधानमंत्री किसान सम्मान निधि",
    category: "Agriculture",
    description: "Financial support of ₹6000 per year to small and marginal farmers",
    descriptionHindi: "छोटे और सीमांत किसानों को प्रति वर्ष ₹6000 की वित्तीय सहायता",
    eligibility: "Small and marginal farmers with cultivable land up to 2 hectares",
    eligibilityHindi: "2 हेक्टेयर तक की खेती योग्य भूमि वाले छोटे और सीमांत किसान",
    benefits: "₹2000 every 4 months, directly transferred to bank account",
    benefitsHindi: "हर 4 महीने में ₹2000, सीधे बैंक खाते में स्थानांतरित",
    applicationProcess: "Apply online at pmkisan.gov.in or visit nearest CSC/Bank",
    applicationProcessHindi: "pmkisan.gov.in पर ऑनलाइन आवेदन करें या निकटतम CSC/बैंक जाएं",
    documents: ["Aadhaar Card", "Bank Account Details", "Land Records"],
    documentsHindi: ["आधार कार्ड", "बैंक खाता विवरण", "भूमि रिकॉर्ड"],
    officialWebsite: "https://pmkisan.gov.in",
    helplineNumber: "155261 / 011-24300606",
    keywords: ["farmer", "agriculture", "kisan", "money", "financial support"],
    keywordsHindi: ["किसान", "कृषि", "पैसा", "वित्तीय सहायता", "खेती"]
  },
  {
    id: "ayushman-bharat",
    name: "Ayushman Bharat - Pradhan Mantri Jan Arogya Yojana",
    nameHindi: "आयुष्मान भारत - प्रधानमंत्री जन आरोग्य योजना",
    category: "Healthcare",
    description: "Free health insurance coverage up to ₹5 lakh per family per year",
    descriptionHindi: "प्रति परिवार प्रति वर्ष ₹5 लाख तक का मुफ्त स्वास्थ्य बीमा कवरेज",
    eligibility: "Families listed in SECC 2011 database and other vulnerable groups",
    eligibilityHindi: "SECC 2011 डेटाबेस में सूचीबद्ध परिवार और अन्य कमजोर समूह",
    benefits: "Cashless treatment at empaneled hospitals, covers 1400+ procedures",
    benefitsHindi: "पैनलबद्ध अस्पतालों में कैशलेस इलाज, 1400+ प्रक्रियाओं को कवर करता है",
    applicationProcess: "Check eligibility at mera.pmjay.gov.in, get Golden Card from hospital",
    applicationProcessHindi: "mera.pmjay.gov.in पर पात्रता जांचें, अस्पताल से गोल्डन कार्ड प्राप्त करें",
    documents: ["Aadhaar Card", "Ration Card", "Mobile Number"],
    documentsHindi: ["आधार कार्ड", "राशन कार्ड", "मोबाइल नंबर"],
    officialWebsite: "https://pmjay.gov.in",
    helplineNumber: "14555",
    keywords: ["health", "insurance", "hospital", "treatment", "medical"],
    keywordsHindi: ["स्वास्थ्य", "बीमा", "अस्पताल", "इलाज", "चिकित्सा"]
  },
  {
    id: "ujjwala-yojana",
    name: "Pradhan Mantri Ujjwala Yojana",
    nameHindi: "प्रधानमंत्री उज्ज्वला योजना",
    category: "Energy",
    description: "Free LPG connections to women from BPL families",
    descriptionHindi: "BPL परिवारों की महिलाओं को मुफ्त LPG कनेक्शन",
    eligibility: "Women from BPL families, SECC 2011 beneficiaries",
    eligibilityHindi: "BPL परिवारों की महिलाएं, SECC 2011 लाभार्थी",
    benefits: "Free LPG connection, EMI facility for stove and refill",
    benefitsHindi: "मुफ्त LPG कनेक्शन, स्टोव और रिफिल के लिए EMI सुविधा",
    applicationProcess: "Apply at nearest LPG distributor with required documents",
    applicationProcessHindi: "आवश्यक दस्तावेजों के साथ निकटतम LPG वितरक पर आवेदन करें",
    documents: ["BPL Card", "Aadhaar Card", "Bank Account Details", "Address Proof"],
    documentsHindi: ["BPL कार्ड", "आधार कार्ड", "बैंक खाता विवरण", "पता प्रमाण"],
    officialWebsite: "https://pmuy.gov.in",
    helplineNumber: "1906",
    keywords: ["gas", "lpg", "cooking", "women", "connection"],
    keywordsHindi: ["गैस", "रसोई", "महिला", "कनेक्शन", "खाना पकाना"]
  },
  {
    id: "swachh-bharat",
    name: "Swachh Bharat Mission",
    nameHindi: "स्वच्छ भारत मिशन",
    category: "Sanitation",
    description: "Construction of toilets and promotion of cleanliness",
    descriptionHindi: "शौचालय निर्माण और स्वच्छता को बढ़ावा देना",
    eligibility: "Rural and urban households without toilets",
    eligibilityHindi: "शौचालय रहित ग्रामीण और शहरी परिवार",
    benefits: "₹12,000 incentive for toilet construction in rural areas",
    benefitsHindi: "ग्रामीण क्षेत्रों में शौचालय निर्माण के लिए ₹12,000 प्रोत्साहन",
    applicationProcess: "Apply through Gram Panchayat or online portal",
    applicationProcessHindi: "ग्राम पंचायत या ऑनलाइन पोर्टल के माध्यम से आवेदन करें",
    documents: ["Aadhaar Card", "Bank Account Details", "Address Proof"],
    documentsHindi: ["आधार कार्ड", "बैंक खाता विवरण", "पता प्रमाण"],
    officialWebsite: "https://swachhbharatmission.gov.in",
    helplineNumber: "1969",
    keywords: ["toilet", "sanitation", "cleanliness", "construction"],
    keywordsHindi: ["शौचालय", "स्वच्छता", "सफाई", "निर्माण"]
  },
  {
    id: "jan-dhan-yojana",
    name: "Pradhan Mantri Jan Dhan Yojana",
    nameHindi: "प्रधानमंत्री जन धन योजना",
    category: "Financial Inclusion",
    description: "Basic banking services for all households",
    descriptionHindi: "सभी परिवारों के लिए बुनियादी बैंकिंग सेवाएं",
    eligibility: "All Indian citizens, especially those without bank accounts",
    eligibilityHindi: "सभी भारतीय नागरिक, विशेषकर जिनके पास बैंक खाता नहीं है",
    benefits: "Zero balance account, RuPay debit card, accident insurance",
    benefitsHindi: "जीरो बैलेंस खाता, रुपे डेबिट कार्ड, दुर्घटना बीमा",
    applicationProcess: "Visit any bank branch with required documents",
    applicationProcessHindi: "आवश्यक दस्तावेजों के साथ किसी भी बैंक शाखा में जाएं",
    documents: ["Aadhaar Card", "Address Proof", "Photograph"],
    documentsHindi: ["आधार कार्ड", "पता प्रमाण", "फोटोग्राफ"],
    officialWebsite: "https://pmjdy.gov.in",
    helplineNumber: "1800-11-0001",
    keywords: ["bank", "account", "financial", "inclusion", "money"],
    keywordsHindi: ["बैंक", "खाता", "वित्तीय", "समावेश", "पैसा"]
  },
  {
    id: "mudra-yojana",
    name: "Pradhan Mantri MUDRA Yojana",
    nameHindi: "प्रधानमंत्री मुद्रा योजना",
    category: "Business",
    description: "Micro-finance loans for small businesses and entrepreneurs",
    descriptionHindi: "छोटे व्यवसायों और उद्यमियों के लिए माइक्रो-फाइनेंस ऋण",
    eligibility: "Non-corporate, non-farm small/micro enterprises",
    eligibilityHindi: "गैर-कॉर्पोरेट, गैर-कृषि छोटे/सूक्ष्म उद्यम",
    benefits: "Loans up to ₹10 lakh without collateral",
    benefitsHindi: "बिना गारंटी के ₹10 लाख तक का ऋण",
    applicationProcess: "Apply at banks, NBFCs, or MFIs with business plan",
    applicationProcessHindi: "व्यवसायिक योजना के साथ बैंकों, NBFC या MFI में आवेदन करें",
    documents: ["Business Plan", "Identity Proof", "Address Proof", "Bank Statements"],
    documentsHindi: ["व्यवसायिक योजना", "पहचान प्रमाण", "पता प्रमाण", "बैंक स्टेटमेंट"],
    officialWebsite: "https://mudra.org.in",
    helplineNumber: "1800-180-11-11",
    keywords: ["business", "loan", "entrepreneur", "mudra", "finance"],
    keywordsHindi: ["व्यवसाय", "ऋण", "उद्यमी", "मुद्रा", "वित्त"]
  },
  {
    id: "skill-india",
    name: "Skill India Mission",
    nameHindi: "स्किल इंडिया मिशन",
    category: "Skill Development",
    description: "Skill development and training programs for youth",
    descriptionHindi: "युवाओं के लिए कौशल विकास और प्रशिक्षण कार्यक्रम",
    eligibility: "Youth aged 15-45 years seeking skill development",
    eligibilityHindi: "कौशल विकास चाहने वाले 15-45 वर्ष की आयु के युवा",
    benefits: "Free training, certification, job placement assistance",
    benefitsHindi: "मुफ्त प्रशिक्षण, प्रमाणन, नौकरी की सहायता",
    applicationProcess: "Register online at skillindia.gov.in or visit training centers",
    applicationProcessHindi: "skillindia.gov.in पर ऑनलाइन पंजीकरण करें या प्रशिक्षण केंद्रों पर जाएं",
    documents: ["Aadhaar Card", "Educational Certificates", "Bank Account Details"],
    documentsHindi: ["आधार कार्ड", "शैक्षणिक प्रमाणपत्र", "बैंक खाता विवरण"],
    officialWebsite: "https://skillindia.gov.in",
    helplineNumber: "08800-055-555",
    keywords: ["skill", "training", "job", "youth", "employment"],
    keywordsHindi: ["कौशल", "प्रशिक्षण", "नौकरी", "युवा", "रोजगार"]
  },
  {
    id: "beti-bachao",
    name: "Beti Bachao Beti Padhao",
    nameHindi: "बेटी बचाओ बेटी पढ़ाओ",
    category: "Women & Child",
    description: "Scheme to improve child sex ratio and promote girl child education",
    descriptionHindi: "बाल लिंगानुपात में सुधार और बालिका शिक्षा को बढ़ावा देने की योजना",
    eligibility: "Girl children and their families",
    eligibilityHindi: "बालिकाएं और उनके परिवार",
    benefits: "Educational support, awareness programs, financial incentives",
    benefitsHindi: "शैक्षणिक सहायता, जागरूकता कार्यक्रम, वित्तीय प्रोत्साहन",
    applicationProcess: "Contact local authorities or women & child development office",
    applicationProcessHindi: "स्थानीय अधिकारियों या महिला एवं बाल विकास कार्यालय से संपर्क करें",
    documents: ["Birth Certificate", "Aadhaar Card", "School Enrollment Proof"],
    documentsHindi: ["जन्म प्रमाणपत्र", "आधार कार्ड", "स्कूल नामांकन प्रमाण"],
    officialWebsite: "https://wcd.nic.in",
    helplineNumber: "011-23388612",
    keywords: ["girl", "child", "education", "women", "daughter"],
    keywordsHindi: ["बेटी", "बालिका", "शिक्षा", "महिला", "लड़की"]
  }
];

export const findRelevantSchemes = (query: string, language: string = 'en'): GovernmentScheme[] => {
  const queryLower = query.toLowerCase();
  const isHindi = language === 'hi';
  
  return governmentSchemes.filter(scheme => {
    const keywords = isHindi ? scheme.keywordsHindi : scheme.keywords;
    const name = isHindi ? scheme.nameHindi : scheme.name;
    const description = isHindi ? scheme.descriptionHindi : scheme.description;
    const category = scheme.category.toLowerCase();
    
    return keywords.some(keyword => queryLower.includes(keyword.toLowerCase())) ||
           name.toLowerCase().includes(queryLower) ||
           description.toLowerCase().includes(queryLower) ||
           category.includes(queryLower);
  });
};

export const getSchemeResponse = (schemes: GovernmentScheme[], query: string, language: string = 'en'): string => {
  const isHindi = language === 'hi';
  
  if (schemes.length === 0) {
    return isHindi 
      ? "मुझे खुशी होगी आपकी मदद करने में! कृपया अपना प्रश्न और स्पष्ट करें या किसी विशिष्ट सरकारी योजना के बारे में पूछें। आप कृषि, स्वास्थ्य, शिक्षा, व्यवसाय या अन्य क्षेत्रों के बारे में पूछ सकते हैं।"
      : "I'd be happy to help you! Please clarify your question or ask about a specific government scheme. You can ask about agriculture, healthcare, education, business, or other sectors.";
  }
  
  if (schemes.length === 1) {
    const scheme = schemes[0];
    const name = isHindi ? scheme.nameHindi : scheme.name;
    const description = isHindi ? scheme.descriptionHindi : scheme.description;
    const benefits = isHindi ? scheme.benefitsHindi : scheme.benefits;
    const eligibility = isHindi ? scheme.eligibilityHindi : scheme.eligibility;
    
    return isHindi
      ? `${name} के बारे में जानकारी:\n\n${description}\n\nलाभ: ${benefits}\n\nपात्रता: ${eligibility}\n\nअधिक जानकारी के लिए: ${scheme.officialWebsite}\nहेल्पलाइन: ${scheme.helplineNumber}`
      : `Information about ${name}:\n\n${description}\n\nBenefits: ${benefits}\n\nEligibility: ${eligibility}\n\nFor more information: ${scheme.officialWebsite}\nHelpline: ${scheme.helplineNumber}`;
  }
  
  const schemesList = schemes.slice(0, 3).map(scheme => {
    const name = isHindi ? scheme.nameHindi : scheme.name;
    const description = isHindi ? scheme.descriptionHindi : scheme.description;
    return `• ${name}: ${description}`;
  }).join('\n');
  
  return isHindi
    ? `आपके प्रश्न के लिए यहाँ कुछ संबंधित योजनाएं हैं:\n\n${schemesList}\n\nकिसी विशिष्ट योजना के बारे में और जानने के लिए उसका नाम बोलें।`
    : `Here are some relevant schemes for your query:\n\n${schemesList}\n\nTo know more about a specific scheme, please say its name.`;
};
