import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'AIzaSyCjO5Rpf3c98Y07JitM0az5YUKrvLe41as';
const genAI = new GoogleGenerativeAI(API_KEY);

export interface SchemeResponse {
  schemeName: string;
  description: string;
  eligibility: string;
  benefits: string;
  applicationProcess: string;
  documents: string[];
  officialWebsite: string;
  helplineNumber: string;
  isMultipleSchemes: boolean;
  schemes?: SchemeResponse[];
}

export class GeminiGovernmentSchemeService {
  private model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

  async getSchemeInformation(userQuery: string, language: string = 'en', conversationHistory: any[] = []): Promise<string> {
    try {
      console.log('🔥 Gemini API Call - User Query:', userQuery);
      
      const isHindi = language === 'hi';
      
      // Check if user is asking for a list of schemes or specific scheme details
      const isListQuery = userQuery.toLowerCase().includes('सभी') || 
                         userQuery.toLowerCase().includes('all') ||
                         userQuery.toLowerCase().includes('list') ||
                         userQuery.toLowerCase().includes('schemes') ||
                         userQuery.toLowerCase().includes('योजनाएं') ||
                         (!userQuery.toLowerCase().includes('के बारे में') && 
                          !userQuery.toLowerCase().includes('about') &&
                          !userQuery.toLowerCase().includes('details') &&
                          !userQuery.toLowerCase().includes('विस्तार'));

      const prompt = isListQuery ? 
        // LIST PROMPT - Show all scheme names with clear formatting
        (isHindi ? `
"${userQuery}" के लिए सभी योजनाओं के नाम की पूरी सूची दो। कोई योजना छोड़ना नहीं है।

इस फॉर्मेट में दो:
🔹 प्रधानमंत्री किसान सम्मान निधि (PM-KISAN)
🔹 आयुष्मान भारत योजना (PMJAY)  
🔹 प्रधानमंत्री मुद्रा योजना (PMMY)
🔹 जन धन योजना (PMJDY)
🔹 प्रधानमंत्री आवास योजना (PMAY)
🔹 प्रधानमंत्री उज्ज्वला योजना (PMUY)
🔹 प्रधानमंत्री सुरक्षा बीमा योजना (PMSBY)
🔹 अटल पेंशन योजना (APY)
🔹 स्टैंड अप इंडिया
🔹 स्किल इंडिया

सभी प्रासंगिक योजनाओं के नाम शामिल करें, कम से कम 10 योजनाएँ। केवल नाम दो, कोई विवरण नहीं। अंत में लिखो: "किसी भी योजना की विस्तृत जानकारी के लिए उसका नाम बोलें।"` : `
Give a COMPLETE list of ALL scheme names for "${userQuery}". DO NOT omit any relevant schemes.

Format like this:
🔹 Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)
🔹 Ayushman Bharat Scheme (PMJAY)
🔹 Pradhan Mantri MUDRA Yojana (PMMY)
🔹 Jan Dhan Yojana (PMJDY)
🔹 Pradhan Mantri Awas Yojana (PMAY)
🔹 Pradhan Mantri Ujjwala Yojana (PMUY)
🔹 Pradhan Mantri Suraksha Bima Yojana (PMSBY)
🔹 Atal Pension Yojana (APY)
🔹 Stand Up India
🔹 Skill India

Include ALL relevant schemes, at least 10 schemes. Only names, no descriptions. End with: "For detailed information about any scheme, say its name."`)
        :
        // DETAILED PROMPT - Show full details with complete information
        (isHindi ? `
"${userQuery}" के बारे में पूरी विस्तृत जानकारी दो। कोई जानकारी छोड़ना नहीं है।

इस फॉर्मेट में दो और सभी विवरण शामिल करें:
Scheme Name: प्रधानमंत्री किसान सम्मान निधि (PM-KISAN)
Description: यह योजना छोटे और सीमांत किसानों को आर्थिक सहायता प्रदान करने के लिए 2019 में शुरू की गई थी। इसका मुख्य उद्देश्य किसानों की आय में वृद्धि करना है। यह योजना पूरे भारत में लागू है और इसका उद्देश्य किसानों को वित्तीय सहायता प्रदान करना है।
Eligibility: 2 हेक्टेयर तक कृषि भूमि वाले छोटे और सीमांत किसान परिवार पात्र हैं। सभी राज्यों और केंद्र शासित प्रदेशों के किसान इस योजना का लाभ उठा सकते हैं।
Benefits: प्रति वर्ष ₹6000 की राशि तीन बराबर किस्तों में दी जाती है। यह राशि सीधे लाभार्थी के बैंक खाते में DBT के माध्यम से भेजी जाती है।
Application: pmkisan.gov.in पर ऑनलाइन आवेदन कर सकते हैं या नजदीकी CSC केंद्र पर जाकर आवेदन कर सकते हैं।
Documents: आधार कार्ड, बैंक खाता पासबुक, भूमि के कागजात की आवश्यकता होती है। सभी दस्तावेज अनिवार्य हैं।
Website: https://pmkisan.gov.in
Helpline: 155261 (टोल-फ्री)

"${userQuery}" की इसी तरह पूरी विस्तृत जानकारी दो। कोई भी महत्वपूर्ण जानकारी न छोड़ें।` : `
Give COMPLETE and DETAILED information about "${userQuery}". DO NOT omit any important information.

Format like this and include ALL details:
Scheme Name: Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)
Description: This scheme was launched in 2019 to provide financial assistance to small and marginal farmers across India. The main objective is to increase farmers' income. The scheme is implemented nationwide and aims to provide financial support to farmers.
Eligibility: Small and marginal farmers with cultivable land up to 2 hectares are eligible. Farmers from all states and union territories can benefit from this scheme.
Benefits: ₹6000 per year is provided in three equal installments of ₹2000 each. This amount is sent directly to the beneficiary's bank account through DBT.
Application: Farmers can apply online at pmkisan.gov.in or visit the nearest CSC center to apply.
Documents: Aadhaar card, bank account passbook, land documents are required. All documents are mandatory.
Website: https://pmkisan.gov.in
Helpline: 155261 (toll-free)

Give similarly COMPLETE information about "${userQuery}". Do not omit any important details.`);

      console.log('🔥 Sending prompt to Gemini...');

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      console.log('🔥 Gemini Response received:', text ? 'YES' : 'NO');
      console.log('🔥 Response length:', text?.length || 0);

      if (!text || text.trim().length === 0) {
        console.log('🔥 Empty response from Gemini');
        return isHindi 
          ? "मुझे खुशी होगी आपकी मदद करने में! कृपया अपना प्रश्न और स्पष्ट करें या किसी विशिष्ट सरकारी योजना के बारे में पूछें।"
          : "I'd be happy to help you! Please clarify your question or ask about a specific government scheme.";
      }

      return text;
    } catch (error) {
      console.error('🔥 Gemini API Error Details:', error);
      
      const isHindi = language === 'hi';
      
      return isHindi 
        ? `API कॉल में समस्या हो रही है। Error: ${error.message}. कृपया API key और internet connection check करें।`
        : `API call failed. Error: ${error.message}. Please check API key and internet connection.`;
    }
  }

  async getSpecificSchemeDetails(schemeName: string, language: string = 'en'): Promise<string> {
    return this.getSchemeInformation(schemeName, language, []);
  }

  async getSchemesByCategory(category: string, language: string = 'en'): Promise<string> {
    return this.getSchemeInformation(`${category} schemes`, language, []);
  }

  async verifySchemeDocument(documentText: string, language: string = 'en'): Promise<string> {
    try {
      console.log('🔥 Gemini API Call - Document Verification');
      
      const isHindi = language === 'hi';
      
      const prompt = isHindi ? `
निम्नलिखित सरकारी योजना दस्तावेज़ की जांच करें और किसी भी गलत जानकारी को ठीक करें:

"${documentText}"

कृपया निम्नलिखित प्रारूप में जवाब दें:

🔍 **दस्तावेज़ सत्यापन रिपोर्ट**

📋 **योजना की पहचान**: [योजना का नाम]

✅ **सही जानकारी**:
• [सही तथ्य 1]
• [सही तथ्य 2]
• [सही तथ्य 3]

❌ **गलत/पुरानी जानकारी मिली**:
• गलत: [गलत जानकारी]
  सही: [सही जानकारी]
• गलत: [गलत तारीख/राशि]
  सही: [सही तारीख/राशि]

📅 **अपडेटेड जानकारी**:
• [नवीनतम जानकारी 1]
• [नवीनतम जानकारी 2]

🌐 **आधिकारिक स्रोत**: [सरकारी वेबसाइट]

⚠️ **सुझाव**: [सुधार के सुझाव]

केवल वास्तविक और सत्यापित जानकारी दें।` : `
Please verify the following government scheme document and correct any misinformation:

"${documentText}"

Please respond in this format:

🔍 **Document Verification Report**

📋 **Scheme Identified**: [Scheme Name]

✅ **Correct Information Found**:
• [Correct fact 1]
• [Correct fact 2]
• [Correct fact 3]

❌ **Incorrect/Outdated Information Found**:
• Incorrect: [Wrong information]
  Correct: [Right information]
• Incorrect: [Wrong date/amount]
  Correct: [Right date/amount]

📅 **Updated Information**:
• [Latest info 1]
• [Latest info 2]

🌐 **Official Source**: [Government website]

⚠️ **Recommendations**: [Improvement suggestions]

Provide only verified and accurate information.`;

      console.log('🔥 Sending document verification prompt to Gemini...');

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      console.log('🔥 Document verification response received:', text ? 'YES' : 'NO');

      if (!text || text.trim().length === 0) {
        return isHindi 
          ? "दस्तावेज़ सत्यापन में समस्या हुई। कृपया पुनः प्रयास करें।"
          : "Document verification failed. Please try again.";
      }

      return text;
    } catch (error) {
      console.error('🔥 Document verification error:', error);
      
      const isHindi = language === 'hi';
      return isHindi 
        ? `दस्तावेज़ सत्यापन में त्रुटि: ${error.message}`
        : `Document verification error: ${error.message}`;
    }
  }
}

export const geminiSchemeService = new GeminiGovernmentSchemeService();
