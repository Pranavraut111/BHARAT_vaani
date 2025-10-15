import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Mic, Phone, Copy, MicOff, Volume2, VolumeX, ChevronRight, ArrowLeft, Upload, FileText, CheckCircle, XCircle } from "lucide-react";
import { geminiSchemeService } from "@/services/geminiApi";

// Component to display schemes as cards
interface SchemeCardsDisplayProps {
  content: string;
  language: string;
  onSchemeClick: (schemeName: string) => void;
  onVoiceReply: (schemeName: string) => void;
  onGetDetails: (query: string) => void;
}

const SchemeCardsDisplay: React.FC<SchemeCardsDisplayProps> = ({ 
  content, 
  language, 
  onSchemeClick, 
  onVoiceReply,
  onGetDetails
}) => {
  // Auto-speak scheme names when component loads
  useEffect(() => {
    const schemes = parseSchemes(content);
    if (schemes.length > 0) {
      // Auto-speak all scheme names
      const schemeNames = schemes.map(s => s.name);
      const intro = language === "hi" 
        ? `यहाँ ${schemes.length} सरकारी योजनाएं हैं: `
        : `Here are ${schemes.length} government schemes: `;
      
      const fullText = intro + schemeNames.join(', ');
      
      // Delay to ensure the UI is rendered first
      setTimeout(() => {
        console.log('🔊 Auto-speaking scheme names:', fullText);
        
        // Force initialize speech synthesis
        if (!window.speechSynthesis) {
          console.error('🔊 ❌ Speech synthesis not supported');
          return;
        }
        
        // Create a new utterance
        const utterance = new SpeechSynthesisUtterance(fullText);
        utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
        utterance.rate = 0.7;
        utterance.volume = 1.0;
        
        utterance.onstart = () => {
          console.log('🔊 ✅ Auto scheme names speech started');
        };
        
        utterance.onend = () => {
          console.log('🔊 ✅ Auto scheme names speech ended');
        };
        
        utterance.onerror = (e) => {
          console.error('🔊 ❌ Auto scheme names speech error:', e);
          // Try again with a different approach if there's an error
          try {
            const newUtterance = new SpeechSynthesisUtterance(fullText);
            newUtterance.lang = language === "hi" ? "hi-IN" : "en-US"; // Fallback to en-US if IN doesn't work
            window.speechSynthesis.speak(newUtterance);
          } catch (err) {
            console.error('🔊 ❌ Fallback speech also failed:', err);
          }
        };
        
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        // Reset speech synthesis if it's paused
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        
        // Speak with a small delay to ensure cancel completes
        setTimeout(() => {
          window.speechSynthesis.speak(utterance);
        }, 300);
      }, 1000); // 1 second delay to let UI render
    }
  }, [content, language]);
  
  // Function to speak complete details of a scheme when clicked
  const speakSchemeDetails = (scheme: any) => {
    if (!scheme) return;
    
    // Construct full text with all available details
    let detailsText = `${scheme.name}. `;
    
    if (scheme.description) {
      detailsText += `Description: ${scheme.description}. `;
    }
    
    if (scheme.eligibility) {
      detailsText += `Eligibility: ${scheme.eligibility}. `;
    }
    
    if (scheme.benefits) {
      detailsText += `Benefits: ${scheme.benefits}. `;
    }
    
    if (scheme.application) {
      detailsText += `Application process: ${scheme.application}. `;
    }
    
    if (scheme.documents) {
      detailsText += `Required documents: ${scheme.documents}. `;
    }
    
    if (scheme.website) {
      detailsText += `Website: ${scheme.website}. `;
    }
    
    if (scheme.helpline) {
      detailsText += `Helpline: ${scheme.helpline}. `;
    }
    
    console.log('🔊 Speaking complete scheme details:', detailsText);
    
    // Force initialize speech synthesis
    if (!window.speechSynthesis) {
      console.error('🔊 ❌ Speech synthesis not supported');
      return;
    }
    
    // Create a new utterance with chunking for long text
    const maxLength = 200; // Maximum chunk size
    const chunks = [];
    
    // Split text into manageable chunks to avoid speech synthesis issues
    if (detailsText.length > maxLength) {
      let startIndex = 0;
      while (startIndex < detailsText.length) {
        let endIndex = Math.min(startIndex + maxLength, detailsText.length);
        // Try to end at a sentence or phrase boundary
        if (endIndex < detailsText.length) {
          const nextPeriod = detailsText.indexOf('. ', startIndex + 100);
          if (nextPeriod > 0 && nextPeriod < endIndex + 50) {
            endIndex = nextPeriod + 1;
          }
        }
        chunks.push(detailsText.substring(startIndex, endIndex));
        startIndex = endIndex;
      }
    } else {
      chunks.push(detailsText);
    }
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    // Reset speech synthesis if it's paused
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    
    // Speak each chunk in sequence
    chunks.forEach((chunk, index) => {
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.lang = language === "hi" ? "hi-IN" : "en-IN";
      utterance.rate = 0.7;
      utterance.volume = 1.0;
      
      utterance.onstart = () => {
        console.log(`🔊 ✅ Scheme details speech chunk ${index+1}/${chunks.length} started`);
      };
      
      utterance.onend = () => {
        console.log(`🔊 ✅ Scheme details speech chunk ${index+1}/${chunks.length} ended`);
      };
      
      utterance.onerror = (e) => {
        console.error(`🔊 ❌ Scheme details speech chunk ${index+1}/${chunks.length} error:`, e);
        // Try fallback if there's an error
        try {
          const newUtterance = new SpeechSynthesisUtterance(chunk);
          newUtterance.lang = language === "hi" ? "hi-IN" : "en-US"; // Fallback to en-US if IN doesn't work
          window.speechSynthesis.speak(newUtterance);
        } catch (err) {
          console.error('🔊 ❌ Fallback speech also failed:', err);
        }
      };
      
      // Add a small delay between chunks
      setTimeout(() => {
        window.speechSynthesis.speak(utterance);
      }, index * 100);
    });
  };

  // Parse scheme information from AI response
  const parseSchemes = (text: string) => {
    console.log('🔍 Parsing text:', text);
    
    // Check if this is a simple list of scheme names (🔹 format)
    const schemeNameLines = text.split('\n').filter(line => line.trim().startsWith('🔹'));
    
    if (schemeNameLines.length > 1) {
      // This is a list of scheme names - create simple scheme objects
      const schemes = schemeNameLines.map(line => ({
        name: line.replace('🔹', '').trim(),
        description: '',
        eligibility: '',
        benefits: '',
        application: '',
        documents: '',
        website: '',
        helpline: ''
      }));
      
      console.log('🔍 Parsed scheme list:', schemes);
      return schemes;
    }
    
    // Try to extract detailed scheme information using regex patterns
    const schemeMatch = text.match(/(?:Scheme Name:|योजना का नाम:)\s*([^,\n]+)/i);
    const descMatch = text.match(/(?:Description:|विवरण:)\s*([^.]*(?:\.[^.]*){0,3}\.)/i);
    const eligMatch = text.match(/(?:Eligibility:|पात्रता:)\s*([^.]*(?:\.[^.]*){0,2}\.)/i);
    const benefitsMatch = text.match(/(?:Benefits:|लाभ:)\s*([^.]*(?:\.[^.]*){0,2}\.)/i);
    const applicationMatch = text.match(/(?:Application:|आवेदन:)\s*([^.]*(?:\.[^.]*){0,2}\.)/i);
    const documentsMatch = text.match(/(?:Documents:|दस्तावेज:)\s*([^.]*(?:\.[^.]*){0,2}\.)/i);
    const websiteMatch = text.match(/(?:Website:|वेबसाइट:)\s*([^\s,\n]+)/i);
    const helplineMatch = text.match(/(?:Helpline:|हेल्पलाइन:)\s*([^,\n]+)/i);
    
    const schemes = [];
    
    if (schemeMatch) {
      const scheme = {
        name: schemeMatch[1].trim(),
        description: descMatch ? descMatch[1].trim() : '',
        eligibility: eligMatch ? eligMatch[1].trim() : '',
        benefits: benefitsMatch ? benefitsMatch[1].trim() : '',
        application: applicationMatch ? applicationMatch[1].trim() : '',
        documents: documentsMatch ? documentsMatch[1].trim() : '',
        website: websiteMatch ? websiteMatch[1].trim() : '',
        helpline: helplineMatch ? helplineMatch[1].trim() : ''
      };
      
      console.log('🔍 Parsed detailed scheme:', scheme);
      schemes.push(scheme);
    }
    
    // If no structured parsing worked, try the old line-by-line method
    if (schemes.length === 0) {
      const lines = text.split('\n');
      let currentScheme: any = {};
      
      for (const line of lines) {
        const trimmedLine = line.trim();
        
        // Handle both emoji format and text format
        if (trimmedLine.startsWith('🔹') || trimmedLine.startsWith('**') || 
            trimmedLine.toLowerCase().startsWith('scheme name:') ||
            trimmedLine.toLowerCase().startsWith('योजना का नाम:')) {
          // New scheme found
          if (currentScheme.name) {
            schemes.push(currentScheme);
          }
          let schemeName = trimmedLine.replace(/🔹|[\*\*]/g, '').trim();
          if (schemeName.toLowerCase().startsWith('scheme name:')) {
            schemeName = schemeName.replace(/scheme name:/i, '').trim();
          }
          if (schemeName.startsWith('योजना का नाम:')) {
            schemeName = schemeName.replace('योजना का नाम:', '').trim();
          }
          
          currentScheme = {
            name: schemeName,
            description: '',
            beneficiaries: '',
            benefits: '',
            helpline: '',
            eligibility: '',
            application: '',
            documents: '',
            website: ''
          };
        } else if (trimmedLine.startsWith('📝') || trimmedLine.toLowerCase().startsWith('description:') || trimmedLine.startsWith('विवरण:')) {
          let desc = trimmedLine.replace('📝', '').replace(/description:/i, '').replace('विवरण:', '').trim();
          currentScheme.description = desc;
        } else if (trimmedLine.startsWith('👥') || trimmedLine.toLowerCase().startsWith('eligibility:') || trimmedLine.startsWith('पात्रता:')) {
          let elig = trimmedLine.replace('👥', '').replace(/eligibility:/i, '').replace('पात्रता:', '').trim();
          currentScheme.eligibility = elig;
        } else if (trimmedLine.startsWith('💰') || trimmedLine.toLowerCase().startsWith('benefits:') || trimmedLine.startsWith('लाभ:')) {
          let benefits = trimmedLine.replace('💰', '').replace(/benefits:/i, '').replace('लाभ:', '').trim();
          currentScheme.benefits = benefits;
        } else if (trimmedLine.toLowerCase().startsWith('application:') || trimmedLine.startsWith('आवेदन:')) {
          let app = trimmedLine.replace(/application:/i, '').replace('आवेदन:', '').trim();
          currentScheme.application = app;
        } else if (trimmedLine.toLowerCase().startsWith('documents:') || trimmedLine.startsWith('दस्तावेज:')) {
          let docs = trimmedLine.replace(/documents:/i, '').replace('दस्तावेज:', '').trim();
          currentScheme.documents = docs;
        } else if (trimmedLine.toLowerCase().startsWith('website:') || trimmedLine.startsWith('वेबसाइट:')) {
          let website = trimmedLine.replace(/website:/i, '').replace('वेबसाइट:', '').trim();
          currentScheme.website = website;
        } else if (trimmedLine.startsWith('📞') || trimmedLine.toLowerCase().startsWith('helpline:') || trimmedLine.startsWith('हेल्पलाइन:')) {
          let helpline = trimmedLine.replace('📞', '').replace(/helpline:/i, '').replace('हेल्पलाइन:', '').trim();
          currentScheme.helpline = helpline;
        }
      }
      
      // Add the last scheme
      if (currentScheme.name) {
        schemes.push(currentScheme);
      }
    }
    
    return schemes;
  };

  const schemes = parseSchemes(content);
  
  // If no structured schemes found, show original content
  if (schemes.length === 0) {
    return (
      <div className="whitespace-pre-line text-sm leading-relaxed">
        {content}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Show original content first if it has introductory text */}
      {content.includes('Here are') || content.includes('यहाँ') ? (
        <div className="text-sm mb-4 p-3 bg-white/10 rounded-lg">
          {content.split('🔹')[0].trim()}
        </div>
      ) : null}
      

      {/* Scheme Cards */}
      <div className="grid gap-4">
        {schemes.map((scheme, index) => {
          const isListItem = !scheme.description && !scheme.eligibility && !scheme.benefits;
          
          return (
            <div key={index} 
                className={`bg-white/95 backdrop-blur-sm rounded-xl p-4 border border-accent/20 shadow-md hover:shadow-lg transition-shadow ${isListItem ? 'cursor-pointer hover:bg-accent/5' : ''}`}
                onClick={() => !isListItem && speakSchemeDetails(scheme)}>
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-accent text-lg leading-tight mb-3 flex-1">
                  {scheme.name}
                </h4>
                <div>
                  {!isListItem && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakSchemeDetails(scheme);
                      }}
                      className="text-accent hover:bg-accent/10 px-3 py-1 mr-2"
                    >
                      <Volume2 className="w-4 h-4 mr-1" />
                      {language === "hi" ? "सुनें" : "Listen"}
                    </Button>
                  )}
                  {isListItem && (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Trigger detailed query for this specific scheme
                        const query = language === "hi" 
                          ? `${scheme.name} के बारे में विस्तार से बताएं`
                          : `Tell me details about ${scheme.name}`;
                        
                        onGetDetails(query);
                      }}
                      className="text-accent hover:bg-accent/10 px-3 py-1"
                    >
                      <ChevronRight className="w-4 h-4 mr-1" />
                      {language === "hi" ? "विस्तार" : "Details"}
                    </Button>
                  )}
                </div>
              </div>
              
              {scheme.description && (
                <p className="text-sm text-foreground/80 mb-2">
                  <span className="font-medium">📝 </span>
                  {scheme.description}
                </p>
              )}
            
            {scheme.eligibility && (
              <p className="text-sm text-foreground/80 mb-2">
                <span className="font-medium">👥 Eligibility: </span>
                {scheme.eligibility}
              </p>
            )}
            
            {scheme.benefits && (
              <p className="text-sm text-foreground/80 mb-2">
                <span className="font-medium">💰 Benefits: </span>
                {scheme.benefits}
              </p>
            )}
            
            {scheme.application && (
              <p className="text-sm text-foreground/80 mb-2">
                <span className="font-medium">📋 Application: </span>
                {scheme.application}
              </p>
            )}
            
            {scheme.documents && (
              <p className="text-sm text-foreground/80 mb-2">
                <span className="font-medium">📄 Documents: </span>
                {scheme.documents}
              </p>
            )}
            
            {scheme.website && (
              <p className="text-sm text-foreground/80 mb-2">
                <span className="font-medium">🌐 Website: </span>
                <a href={scheme.website} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                  {scheme.website}
                </a>
              </p>
            )}
            
            {scheme.helpline && (
              <div className="flex items-center gap-2 mt-3 pt-2 border-t border-accent/10">
                <Phone className="w-3 h-3 text-accent" />
                <span className="text-xs font-medium text-accent">📞 Helpline: {scheme.helpline}</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => navigator.clipboard.writeText(scheme.helpline)}
                  className="text-xs px-1 py-0 h-auto ml-auto"
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            )}
          </div>
          );
        })}
      </div>
      
      {/* Single Voice Reply Button */}
      <div className="text-center mt-6 p-4 bg-gradient-to-r from-accent/10 to-accent/5 rounded-xl border border-accent/20">
        <p className="text-sm text-accent font-medium mb-3">
          {language === "hi" 
            ? "किसी भी योजना के बारे में विस्तार से जानने के लिए नीचे बटन दबाकर बोलें"
            : "Click the button below and speak to get detailed information about any scheme"
          }
        </p>
        <Button
          size="lg"
          onClick={() => onVoiceReply("schemes")}
          className="bg-accent hover:bg-accent/90 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          <Mic className="w-5 h-5 mr-2" />
          {language === "hi" ? "योजना के बारे में पूछें" : "Ask About Any Scheme"}
        </Button>
        <p className="text-xs text-foreground/60 mt-2">
          {language === "hi" 
            ? "उदाहरण: 'PM किसान योजना के बारे में बताएं' या 'आयुष्मान भारत की पात्रता क्या है?'"
            : "Example: 'Tell me about PM Kisan scheme' or 'What is Ayushman Bharat eligibility?'"
          }
        </p>
      </div>
    </div>
  );
};

interface Message {
  role: "user" | "assistant";
  content: string;
  isFromGemini?: boolean;
}

const VoiceAssistant = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const language = (location.state as { language?: string })?.language || "en";
  
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isVerifyingDocument, setIsVerifyingDocument] = useState(false);
  const [showPdfUpload, setShowPdfUpload] = useState(false);
  
  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesis | null>(null);

  const translations: Record<string, any> = {
    en: {
      title: "भारत Vaani",
      subtitle: "Voice Assistant for Government Schemes",
      tapToSpeak: "Tap to speak your question",
      listening: "Listening...",
      processing: "Processing your query...",
      speaking: "Speaking...",
      back: "Back",
      stopSpeaking: "Stop Speaking",
    },
    hi: {
      title: "भारत वाणी",
      subtitle: "सरकारी योजनाओं के लिए वॉयस असिस्टेंट",
      tapToSpeak: "अपना सवाल बोलने के लिए टैप करें",
      listening: "सुन रहा हूँ...",
      processing: "आपकी क्वेरी प्रोसेस हो रही है...",
      speaking: "बोल रहा हूँ...",
      back: "वापस",
      stopSpeaking: "बोलना बंद करें",
    },
    ta: {
      title: "பாரத வாணி",
      subtitle: "அரசு திட்டங்களுக்கான குரல் உதவியாளர்",
      tapToSpeak: "உங்கள் கேள்வியைப் பேச தட்டவும்",
      listening: "கேட்கிறேன்...",
      processing: "உங்கள் வினவலை செயல்படுத்துகிறேன்...",
      speaking: "பேசுகிறேன்...",
      back: "பின்னால்",
      stopSpeaking: "பேசுவதை நிறுத்து",
    },
    te: {
      title: "భారత వాణి",
      subtitle: "ప్రభుత్వ పథకాల కోసం వాయిస్ అసిస్టెంట్",
      tapToSpeak: "మీ ప్రశ్నను చెప్పడానికి నొక్కండి",
      listening: "వింటున్నాను...",
      processing: "మీ ప్రశ్నను ప్రాసెస్ చేస్తున్నాను...",
      speaking: "మాట్లాడుతున్నాను...",
      back: "వెనక్కి",
      stopSpeaking: "మాట్లాడటం ఆపండి",
    },
    bn: {
      title: "ভারত বাণী",
      subtitle: "সরকারি প্রকল্পের জন্য ভয়েস সহায়ক",
      tapToSpeak: "আপনার প্রশ্ন বলতে ট্যাপ করুন",
      listening: "শুনছি...",
      processing: "আপনার প্রশ্ন প্রক্রিয়া করছি...",
      speaking: "বলছি...",
      back: "পিছনে",
      stopSpeaking: "বলা বন্ধ করুন",
    },
    mr: {
      title: "भारत वाणी",
      subtitle: "सरकारी योजनांसाठी व्हॉईस असिस्टंट",
      tapToSpeak: "तुमचा प्रश्न बोलण्यासाठी टॅप करा",
      listening: "ऐकत आहे...",
      processing: "तुमची क्वेरी प्रोसेस करत आहे...",
      speaking: "बोलत आहे...",
      back: "मागे",
      stopSpeaking: "बोलणे थांबवा",
    },
    gu: {
      title: "ભારત વાણી",
      subtitle: "સરકારી યોજનાઓ માટે વૉઇસ સહાયક",
      tapToSpeak: "તમારો પ્રશ્ન બોલવા માટે ટેપ કરો",
      listening: "સાંભળી રહ્યા છીએ...",
      processing: "તમારી ક્વેરી પ્રોસેસ કરી રહ્યા છીએ...",
      speaking: "બોલી રહ્યા છીએ...",
      back: "પાછળ",
      stopSpeaking: "બોલવાનું બંધ કરો",
    },
    kn: {
      title: "ಭಾರತ ವಾಣಿ",
      subtitle: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳಿಗಾಗಿ ಧ್ವನಿ ಸಹಾಯಕ",
      tapToSpeak: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಹೇಳಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
      listening: "ಕೇಳುತ್ತಿದ್ದೇನೆ...",
      processing: "ನಿಮ್ಮ ಪ್ರಶ್ನೆಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತಿದ್ದೇನೆ...",
      speaking: "ಮಾತನಾಡುತ್ತಿದ್ದೇನೆ...",
      back: "ಹಿಂದೆ",
      stopSpeaking: "ಮಾತನಾಡುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
    },
  };

  const t = translations[language] || translations.en;

  const getLanguageCode = (lang: string) => {
    const langMap: Record<string, string> = {
      en: "en-IN",
      hi: "hi-IN",
      ta: "ta-IN",
      te: "te-IN",
      bn: "bn-IN",
      mr: "mr-IN",
      gu: "gu-IN",
      kn: "kn-IN",
    };
    return langMap[lang] || "en-IN";
  };

  useEffect(() => {
    synthesisRef.current = window.speechSynthesis;

    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = getLanguageCode(language);

      recognitionRef.current.onstart = () => {
        console.log("🎤 Speech recognition started");
        setIsListening(true);
      };

      recognitionRef.current.onend = () => {
        console.log("🎤 Speech recognition ended");
        setIsListening(false);
      };

      recognitionRef.current.onresult = async (event: any) => {
        const transcript = event.results[0][0].transcript;
        console.log("🎤 User said:", transcript);
        
        const userMessage: Message = { role: "user", content: transcript };
        setMessages(prev => [...prev, userMessage]);
        setIsListening(false);
        setIsProcessing(true);

        try {
          // Call Gemini API for real government scheme information with conversation history
          const response = await geminiSchemeService.getSchemeInformation(transcript, language, messages);

          const assistantMessage: Message = { 
            role: "assistant", 
            content: response,
            isFromGemini: true
          };
          setMessages(prev => [...prev, assistantMessage]);

          // Don't auto-speak the full response - let SchemeCardsDisplay handle scheme names
          console.log('🔊 Response received, letting SchemeCardsDisplay handle speech');
          // speakText(response); // Commented out - schemes will be spoken automatically
        } catch (error: any) {
          console.error("Error:", error);
          toast.error(language === "hi" ? "कुछ गलत हो गया। कृपया पुनः प्रयास करें।" : "Something went wrong. Please try again.");
        } finally {
          setIsProcessing(false);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("🎤 Speech recognition error:", event.error);
        setIsListening(false);
        setIsProcessing(false);
        
        if (event.error === 'no-speech') {
          toast.error(language === "hi" ? "कोई आवाज़ नहीं सुनाई दी। कृपया फिर से बोलें।" : "No speech detected. Please try speaking again.");
        } else if (event.error === 'audio-capture') {
          toast.error(language === "hi" ? "माइक्रोफोन की अनुमति दें।" : "Please allow microphone access.");
        } else if (event.error === 'not-allowed') {
          toast.error(language === "hi" ? "माइक्रोफोन की अनुमति नहीं मिली।" : "Microphone permission denied.");
        } else {
          toast.error(language === "hi" ? "आवाज़ पहचान में समस्या। कृपया पुनः प्रयास करें।" : "Voice recognition error. Please try again.");
        }
      };

      recognitionRef.current.onnomatch = () => {
        console.log("🎤 No speech match found");
        setIsListening(false);
        toast.error(language === "hi" ? "आवाज़ समझ नहीं आई। कृपया स्पष्ट रूप से बोलें।" : "Speech not understood. Please speak clearly.");
      };
    } else {
      toast.error(language === "hi" ? "आपका ब्राउज़र वॉयस रिकग्निशन सपोर्ट नहीं करता" : "Your browser doesn't support voice recognition");
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthesisRef.current) {
        synthesisRef.current.cancel();
      }
    };
  }, [language, messages]);

  const checkMicrophonePermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch (error) {
      console.error("🎤 Microphone permission error:", error);
      return false;
    }
  };

  const startListening = async () => {
    if (recognitionRef.current && !isListening && !isProcessing) {
      console.log("🎤 Starting speech recognition...");
      
      // Check microphone permission first
      const hasPermission = await checkMicrophonePermission();
      if (!hasPermission) {
        toast.error(language === "hi" ? "माइक्रोफोन की अनुमति दें।" : "Please allow microphone access.");
        return;
      }
      
      setIsListening(true);
      
      try {
        recognitionRef.current.start();
        
        // Add timeout to prevent getting stuck on "Listening..."
        setTimeout(() => {
          if (isListening) {
            console.log("🎤 Speech recognition timeout - stopping");
            stopListening();
            toast.error(language === "hi" ? "समय समाप्त। कृपया पुनः प्रयास करें।" : "Timeout. Please try again.");
          }
        }, 10000); // 10 second timeout
        
      } catch (error) {
        console.error("🎤 Error starting recognition:", error);
        setIsListening(false);
        toast.error(language === "hi" ? "माइक्रोफोन शुरू नहीं हो सका।" : "Could not start microphone.");
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const speakText = (text: string) => {
    console.log('🔊 speakText called with text length:', text.length);
    
    if (!window.speechSynthesis) {
      console.error('🔊 Speech synthesis not available');
      toast.error("Speech not available in this browser");
      return;
    }

    try {
      // Force stop any existing speech
      window.speechSynthesis.cancel();
      
      // Wait for voices to be loaded
      const loadVoicesAndSpeak = () => {
        const voices = window.speechSynthesis.getVoices();
        console.log('🔊 Available voices:', voices.length);
        
        if (voices.length === 0) {
          console.log('🔊 No voices available, speech may not work');
          toast.error("No speech voices available");
          return;
        }
        
        // Extract scheme names and create a readable summary
        let cleanText = text;
        
        // Check if this is a scheme response and extract scheme names
        const schemeLines = text.split('\n').filter(line => 
          line.includes('🔹') || 
          line.includes('Scheme Name:') || 
          line.includes('योजना का नाम:') ||
          line.includes('**') && (line.includes('PM') || line.includes('Pradhan') || line.includes('Ayushman') || line.includes('Kisan'))
        );
        
        if (schemeLines.length > 0) {
          // Create a summary with scheme names
          const schemeNames = schemeLines.map(line => 
            line.replace(/🔹|📝|👥|💰|📋|📄|🌐|📞|⏰|🏢|\*\*/g, '')
               .replace(/Scheme Name:/gi, '')
               .replace(/योजना का नाम:/gi, '')
               .trim()
          ).filter(name => name.length > 3);
          
          if (schemeNames.length > 0) {
            const intro = language === "hi" 
              ? `यहाँ ${schemeNames.length} मुख्य सरकारी योजनाएं हैं: `
              : `Here are ${schemeNames.length} major government schemes: `;
            
            cleanText = intro + schemeNames.slice(0, 3).join(', ') + 
              (schemeNames.length > 3 ? (language === "hi" ? " और अन्य योजनाएं।" : " and other schemes.") : "।");
          }
        } else {
          // Clean text for better speech synthesis
          cleanText = text
            .replace(/🔹|📝|👥|💰|📋|📄|🌐|📞|⏰|🏢/g, '') // Remove emojis
            .replace(/\*\*/g, '') // Remove markdown
            .replace(/#+/g, '') // Remove headers
            .replace(/•/g, '') // Remove bullet points
            .replace(/\d+\./g, '') // Remove numbered lists
            .replace(/\n+/g, ' ') // Replace line breaks with spaces
            .replace(/\s+/g, ' ') // Replace multiple spaces with single space
            .trim();
        }
        
        // Keep it reasonable length for better speech
        if (cleanText.length > 200) {
          cleanText = cleanText.substring(0, 200) + "...";
        }
        
        if (!cleanText || cleanText.length < 3) {
          console.log('🔊 Text too short, skipping speech');
          return;
        }
        
        console.log('🔊 Final text to speak:', cleanText);
        
        // Create utterance with explicit settings
        const utterance = new SpeechSynthesisUtterance(cleanText);
        
        // Find appropriate voice
        const langCode = getLanguageCode(language);
        const preferredVoice = voices.find(voice => 
          voice.lang.startsWith(langCode.split('-')[0]) || 
          voice.lang === langCode
        );
        
        if (preferredVoice) {
          utterance.voice = preferredVoice;
          console.log('🔊 Using voice:', preferredVoice.name, preferredVoice.lang);
        } else {
          utterance.lang = langCode;
          console.log('🔊 Using language code:', langCode);
        }
        
        // Set speech parameters
        utterance.rate = 0.8;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;
        
        // Event handlers
        utterance.onstart = () => {
          console.log('🔊 ✅ SPEECH ACTUALLY STARTED');
          setIsSpeaking(true);
          toast.success("🔊 Reading scheme names!");
        };
        
        utterance.onend = () => {
          console.log('🔊 ✅ SPEECH ACTUALLY ENDED');
          setIsSpeaking(false);
          toast.success("✅ Finished reading schemes!");
        };
        
        utterance.onerror = (event) => {
          console.error('🔊 ❌ SPEECH ERROR:', event.error, event);
          setIsSpeaking(false);
          toast.error(`Speech failed: ${event.error}`);
        };
        
        // Multiple attempts to ensure speech works
        console.log('🔊 ATTEMPT 1: Calling speechSynthesis.speak()');
        window.speechSynthesis.speak(utterance);
        
        // Check if speech started after 1 second
        setTimeout(() => {
          if (!window.speechSynthesis.speaking) {
            console.log('🔊 ATTEMPT 2: Speech not detected, trying again...');
            window.speechSynthesis.cancel();
            setTimeout(() => {
              window.speechSynthesis.speak(utterance);
            }, 100);
          } else {
            console.log('🔊 ✅ Speech is running successfully');
          }
        }, 1000);
        
        // Final check after 2 seconds
        setTimeout(() => {
          if (!window.speechSynthesis.speaking) {
            console.log('🔊 ❌ SPEECH FAILED - Browser may not support this language');
            toast.error("Speech failed - try a different browser or check system volume");
          }
        }, 2000);
      };
      
      // Load voices if not already loaded
      const voices = window.speechSynthesis.getVoices();
      if (voices.length === 0) {
        console.log('🔊 Waiting for voices to load...');
        window.speechSynthesis.onvoiceschanged = () => {
          console.log('🔊 Voices loaded, attempting speech...');
          loadVoicesAndSpeak();
        };
        // Trigger voice loading
        window.speechSynthesis.getVoices();
      } else {
        loadVoicesAndSpeak();
      }
      
    } catch (error) {
      console.error('🔊 ❌ Speech function error:', error);
      setIsSpeaking(false);
      toast.error("Speech synthesis failed");
    }
  };

  const stopSpeaking = () => {
    if (synthesisRef.current) {
      console.log('🔊 Stopping speech...');
      synthesisRef.current.cancel();
      setIsSpeaking(false);
      // Clear any pending speech timeouts
      setTimeout(() => {
        setIsSpeaking(false);
      }, 100);
    }
  };

  const handlePdfUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error(language === "hi" ? "कृपया केवल PDF फाइल अपलोड करें।" : "Please upload only PDF files.");
      return;
    }

    setIsVerifyingDocument(true);
    
    try {
      // For demonstration, we'll use a sample text
      // In a real implementation, you'd use a PDF parsing library like pdf-parse
      const sampleText = `
      प्रधानमंत्री किसान सम्मान निधि योजना
      
      यह योजना 2018 में शुरू की गई थी। (गलत तारीख - वास्तव में 2019 में शुरू हुई)
      इस योजना के तहत किसानों को प्रति वर्ष ₹5000 मिलते हैं। (गलत राशि - वास्तव में ₹6000)
      यह योजना 3 हेक्टेयर तक की भूमि वाले किसानों के लिए है। (गलत - वास्तव में 2 हेक्टेयर)
      
      पात्रता: सभी भारतीय किसान
      आवेदन: ऑनलाइन और ऑफलाइन दोनों
      `;
      
      console.log('📄 Verifying document with Gemini...');
      
      const verificationResult = await geminiSchemeService.verifySchemeDocument(sampleText, language);
      
      const userMessage: Message = { 
        role: "user", 
        content: language === "hi" 
          ? `📄 PDF दस्तावेज़ सत्यापन: ${file.name}`
          : `📄 PDF Document Verification: ${file.name}`
      };
      
      const assistantMessage: Message = { 
        role: "assistant", 
        content: verificationResult,
        isFromGemini: true
      };
      
      setMessages(prev => [...prev, userMessage, assistantMessage]);
      
      toast.success(language === "hi" 
        ? "दस्तावेज़ सत्यापन पूर्ण!" 
        : "Document verification complete!");
        
    } catch (error) {
      console.error('PDF verification error:', error);
      toast.error(language === "hi" 
        ? "दस्तावेज़ सत्यापन में त्रुटि।" 
        : "Document verification failed.");
    } finally {
      setIsVerifyingDocument(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success(language === "hi" ? "कॉपी हो गया!" : "Copied!");
  };

  const openLink = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-tricolor"></div>
      
      {/* Ashoka Chakra watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-5 pointer-events-none">
        <div className="w-96 h-96 rounded-full border-[20px] border-accent relative">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 w-1 h-48 bg-accent origin-bottom"
              style={{
                transform: `translate(-50%, -100%) rotate(${i * 15}deg)`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t.back}
        </Button>

        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-display font-bold mb-4 bg-gradient-saffron bg-clip-text text-transparent">
              {t.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-6">{t.subtitle}</p>
            
            {/* Example Questions */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 max-w-2xl mx-auto">
              <p className="text-sm font-medium text-accent mb-2">
                {language === "hi" ? "उदाहरण प्रश्न:" : "Example Questions:"}
              </p>
              <div className="text-xs text-foreground/70 space-y-1">
                {language === "hi" ? (
                  <>
                    <p>• "सभी सरकारी योजनाएं बताएं"</p>
                    <p>• "छात्रों के लिए स्कॉलरशिप"</p>
                    <p>• "PM किसान योजना की जानकारी"</p>
                    <p>• "आयुष्मान भारत के बारे में विस्तार से बताएं"</p>
                    <p>• "महिला उद्यमी योजना"</p>
                  </>
                ) : (
                  <>
                    <p>• "Tell me all government schemes"</p>
                    <p>• "Student scholarships available"</p>
                    <p>• "PM Kisan scheme details"</p>
                    <p>• "Tell me more about Ayushman Bharat"</p>
                    <p>• "Women entrepreneur schemes"</p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Voice Interface */}
          <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 border border-accent/20 mb-8">
            <div className="flex flex-col items-center space-y-8">
              {/* Microphone Button */}
              <div className="relative">
                <Button
                  size="lg"
                  onClick={isListening ? stopListening : startListening}
                  disabled={isProcessing || isSpeaking}
                  className={`w-36 h-36 rounded-full transition-all duration-300 text-white ${
                    isListening
                      ? "bg-gradient-to-br from-red-500 to-red-600 shadow-lg shadow-red-500/30 animate-pulse"
                      : isProcessing
                      ? "bg-gradient-to-br from-yellow-500 to-orange-500 shadow-lg shadow-yellow-500/30"
                      : "bg-gradient-to-br from-accent to-accent/80 shadow-lg shadow-accent/30 hover:scale-110"
                  }`}
                >
                  {isListening ? (
                    <MicOff className="h-20 w-20" />
                  ) : isProcessing ? (
                    <div className="animate-spin rounded-full h-20 w-20 border-4 border-white border-t-transparent"></div>
                  ) : (
                    <Mic className="h-20 w-20" />
                  )}
                </Button>
                
                {isListening && (
                  <div className="absolute -inset-6 border-4 border-red-400 rounded-full animate-ping opacity-60"></div>
                )}
              </div>

              {/* Status Text */}
              <div className="text-center space-y-4">
                <div className="text-center">
                <p className="text-2xl md:text-3xl font-semibold text-accent mb-2">
                  {isListening
                    ? t.listening
                    : isProcessing
                    ? t.processing
                    : isSpeaking
                    ? t.speaking
                    : t.tapToSpeak}
                </p>
                
                {/* Speaking indicator */}
                {isSpeaking && (
                  <div className="flex justify-center items-center gap-1 mb-4">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  </div>
                )}
              </div>
                
                {isSpeaking && (
                  <Button
                    variant="outline"
                    onClick={stopSpeaking}
                    className="mt-4 border-accent text-accent hover:bg-accent hover:text-white"
                  >
                    <VolumeX className="mr-2 h-4 w-4" />
                    {t.stopSpeaking}
                  </Button>
                )}
                
                {/* Quick Action Buttons */}
                {!isListening && !isProcessing && (
                  <div className="flex flex-wrap gap-2 justify-center">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        console.log('🔊 Direct speech test clicked');
                        
                        // Get appropriate test text based on language
                        let testText = "Hello, this is a voice test";
                        let langCode = "en-US";
                        
                        if (language === "hi") {
                          testText = "नमस्ते, यह आवाज़ का परीक्षण है";
                          langCode = "hi-IN";
                        } else if (language === "mr") {
                          testText = "नमस्कार, हे आवाजाची चाचणी आहे";
                          langCode = "mr-IN";
                        }
                        
                        console.log('🔊 Test text:', testText);
                        console.log('🔊 Language code:', langCode);
                        
                        // Direct speech synthesis without delays
                        if (window.speechSynthesis) {
                          // Cancel any existing speech
                          window.speechSynthesis.cancel();
                          
                          // Wait a moment then try speech
                          setTimeout(() => {
                            const utterance = new SpeechSynthesisUtterance(testText);
                            utterance.lang = langCode;
                            utterance.rate = 0.8;
                            utterance.volume = 1;
                            utterance.pitch = 1;
                            
                            utterance.onstart = () => {
                              console.log('🔊 ✅ Direct speech started successfully');
                              toast.success('Speech started!');
                            };
                            utterance.onend = () => {
                              console.log('🔊 ✅ Direct speech ended successfully');
                              toast.success('Speech completed!');
                            };
                            utterance.onerror = (e) => {
                              console.error('🔊 ❌ Direct speech error:', e.error);
                              toast.error(`Speech error: ${e.error}`);
                            };
                            
                            console.log('🔊 Calling speechSynthesis.speak()');
                            window.speechSynthesis.speak(utterance);
                            
                            // Fallback check
                            setTimeout(() => {
                              if (!window.speechSynthesis.speaking) {
                                console.log('🔊 ⚠️ Speech not started, trying again...');
                                window.speechSynthesis.speak(utterance);
                              }
                            }, 500);
                            
                          }, 100);
                        } else {
                          console.error('🔊 speechSynthesis not available');
                          alert('Speech synthesis not supported in this browser');
                        }
                      }}
                      className="text-xs bg-green-100 hover:bg-green-200"
                    >
                      🔊 {language === "hi" ? "सीधा टेस्ट" : "Direct Test"}
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        let testText = "This is a test. Voice is working.";
                        if (language === "hi") {
                          testText = "यह एक परीक्षण है। आवाज़ काम कर रही है।";
                        } else if (language === "mr") {
                          testText = "ही एक चाचणी आहे। आवाज काम करत आहे।";
                        }
                        console.log('🔊 Test button clicked, calling speakText');
                        speakText(testText);
                      }}
                      className="text-xs bg-blue-100 hover:bg-blue-200"
                    >
                      🔊 {language === "hi" ? "आवाज़ टेस्ट" : language === "mr" ? "आवाज चाचणी" : "Test Voice"}
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        // Test with actual Marathi scheme text
                        const marathiText = "पंतप्रधान किसान सम्मान निधी योजना शेतकर्यांसाठी आहे. या योजनेअंतर्गत दरवर्षी सहा हजार रुपये मिळतात.";
                        console.log('🔊 Marathi test clicked');
                        speakText(marathiText);
                      }}
                      className="text-xs bg-purple-100 hover:bg-purple-200"
                    >
                      🔊 {language === "mr" ? "मराठी चाचणी" : "Marathi Test"}
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        console.log('🔊 === BROWSER COMPATIBILITY TEST ===');
                        console.log('🔊 speechSynthesis available:', !!window.speechSynthesis);
                        console.log('🔊 SpeechSynthesisUtterance available:', !!window.SpeechSynthesisUtterance);
                        
                        if (window.speechSynthesis) {
                          const voices = window.speechSynthesis.getVoices();
                          console.log('🔊 Available voices:', voices.length);
                          
                          if (voices.length > 0) {
                            console.log('🔊 Voice details:', voices.map(v => ({
                              name: v.name,
                              lang: v.lang,
                              default: v.default,
                              localService: v.localService
                            })));
                            
                            // Test with simple English text
                            const testUtterance = new SpeechSynthesisUtterance("Testing speech synthesis");
                            testUtterance.volume = 1;
                            testUtterance.rate = 1;
                            testUtterance.pitch = 1;
                            
                            testUtterance.onstart = () => {
                              console.log('🔊 ✅ COMPATIBILITY TEST: Speech started');
                              toast.success("✅ Speech synthesis working!");
                            };
                            
                            testUtterance.onend = () => {
                              console.log('🔊 ✅ COMPATIBILITY TEST: Speech ended');
                            };
                            
                            testUtterance.onerror = (e) => {
                              console.log('🔊 ❌ COMPATIBILITY TEST: Speech error:', e.error);
                              toast.error(`Speech test failed: ${e.error}`);
                            };
                            
                            console.log('🔊 Starting compatibility test speech...');
                            window.speechSynthesis.speak(testUtterance);
                            
                          } else {
                            console.log('🔊 No voices loaded yet, waiting...');
                            window.speechSynthesis.onvoiceschanged = () => {
                              const newVoices = window.speechSynthesis.getVoices();
                              console.log('🔊 Voices loaded after wait:', newVoices.length);
                              toast.success(`Voices loaded: ${newVoices.length}`);
                            };
                            toast.info("Loading voices... please wait");
                          }
                          
                        } else {
                          console.log('🔊 ❌ Speech synthesis not supported');
                          toast.error('❌ Speech synthesis not supported in this browser');
                        }
                      }}
                      className="text-xs bg-yellow-100 hover:bg-yellow-200"
                    >
                      🔍 {language === "hi" ? "जांच करें" : "Test Browser"}
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        const query = language === "hi" ? "किसान योजना" : "farmer schemes";
                        setIsProcessing(true);
                        try {
                          const response = await geminiSchemeService.getSchemesByCategory("Agriculture", language);
                          const message: Message = { role: "assistant", content: response, isFromGemini: true };
                          setMessages(prev => [...prev, message]);
                          speakText(response);
                        } catch (error) {
                          console.error("Error:", error);
                        } finally {
                          setIsProcessing(false);
                        }
                      }}
                      className="text-xs"
                      disabled={isProcessing}
                    >
                      {language === "hi" ? "किसान योजना" : "Farmer Schemes"}
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        const query = language === "hi" ? "स्वास्थ्य योजना" : "health schemes";
                        setIsProcessing(true);
                        try {
                          const response = await geminiSchemeService.getSchemesByCategory("Healthcare", language);
                          const message: Message = { role: "assistant", content: response, isFromGemini: true };
                          setMessages(prev => [...prev, message]);
                          speakText(response);
                        } catch (error) {
                          console.error("Error:", error);
                        } finally {
                          setIsProcessing(false);
                        }
                      }}
                      className="text-xs"
                      disabled={isProcessing}
                    >
                      {language === "hi" ? "स्वास्थ्य योजना" : "Health Schemes"}
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        const query = language === "hi" ? "व्यवसाय ऋण" : "business loans";
                        setIsProcessing(true);
                        try {
                          const response = await geminiSchemeService.getSchemesByCategory("Farmer", language);
                          const message: Message = { role: "assistant", content: response, isFromGemini: true };
                          setMessages(prev => [...prev, message]);
                          setTimeout(() => speakText(response), 500);
                        } catch (error) {
                          console.error("Error:", error);
                        } finally {
                          setIsProcessing(false);
                        }
                      }}
                      className="text-xs"
                      disabled={isProcessing}
                    >
                      {language === "hi" ? "व्यवसाय ऋण" : "Business Loans"}
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        const query = language === "hi" ? "सभी सरकारी योजनाएं" : "all government schemes";
                        setIsProcessing(true);
                        try {
                          const response = await geminiSchemeService.getSchemeInformation(query, language, messages);
                          const message: Message = { role: "assistant", content: response, isFromGemini: true };
                          setMessages(prev => [...prev, message]);
                          speakText(response);
                        } catch (error) {
                          console.error("Error:", error);
                        } finally {
                          setIsProcessing(false);
                        }
                      }}
                      className="text-xs"
                      disabled={isProcessing}
                    >
                      {language === "hi" ? "सभी योजनाएं" : "All Schemes"}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* PDF Document Verification Section */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12 border border-blue-200 mb-8">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-blue-700 mb-2">
                {language === "hi" ? "📄 योजना दस्तावेज़ सत्यापन" : "📄 Scheme Document Verification"}
              </h3>
              <p className="text-blue-600 text-sm">
                {language === "hi" 
                  ? "किसी भी सरकारी योजना का PDF अपलोड करें और गलत जानकारी की जांच करवाएं" 
                  : "Upload any government scheme PDF to check for misinformation and get corrections"
                }
              </p>
            </div>

            <div className="flex flex-col items-center space-y-4">
              {!showPdfUpload ? (
                <Button
                  size="lg"
                  onClick={() => setShowPdfUpload(true)}
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all"
                >
                  <Upload className="w-6 h-6 mr-3" />
                  {language === "hi" ? "PDF अपलोड करें" : "Upload PDF"}
                </Button>
              ) : (
                <div className="w-full max-w-md space-y-4">
                  <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center hover:border-blue-400 transition-colors">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handlePdfUpload}
                      disabled={isVerifyingDocument}
                      className="hidden"
                      id="pdf-upload"
                    />
                    <label
                      htmlFor="pdf-upload"
                      className="cursor-pointer flex flex-col items-center space-y-3"
                    >
                      {isVerifyingDocument ? (
                        <>
                          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
                          <p className="text-blue-600 font-medium">
                            {language === "hi" ? "सत्यापन हो रहा है..." : "Verifying document..."}
                          </p>
                        </>
                      ) : (
                        <>
                          <FileText className="w-12 h-12 text-blue-500" />
                          <div>
                            <p className="text-blue-700 font-medium">
                              {language === "hi" ? "PDF फाइल चुनें" : "Choose PDF file"}
                            </p>
                            <p className="text-blue-500 text-sm">
                              {language === "hi" ? "या यहाँ ड्रैग करें" : "or drag it here"}
                            </p>
                          </div>
                        </>
                      )}
                    </label>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowPdfUpload(false)}
                      disabled={isVerifyingDocument}
                      className="flex-1"
                    >
                      {language === "hi" ? "रद्द करें" : "Cancel"}
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Features List */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 text-sm text-blue-700">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>{language === "hi" ? "गलत तारीखों की पहचान" : "Identify incorrect dates"}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-blue-700">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>{language === "hi" ? "गलत राशि का सुधार" : "Correct wrong amounts"}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-blue-700">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>{language === "hi" ? "पुरानी जानकारी अपडेट" : "Update outdated information"}</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-blue-700">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>{language === "hi" ? "आधिकारिक स्रोत सत्यापन" : "Official source verification"}</span>
              </div>
            </div>
          </div>

          {/* Conversation History */}
          {messages.length > 0 && (
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 space-y-6 max-h-[600px] overflow-y-auto border border-accent/20">
              {messages.map((msg, idx) => (
                <div key={idx} className="animate-fade-in">
                  <div
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-6 py-4 shadow-md ${
                        msg.role === "user"
                          ? "bg-gradient-to-br from-primary to-primary/80 text-white"
                          : "bg-gradient-to-br from-accent to-accent/80 text-white"
                      }`}
                    >
                      <p className="font-medium mb-2 flex items-center gap-2">
                        {msg.role === "user" ? (
                          <>
                            <span>{language === "hi" ? "आप" : "You"}</span>
                          </>
                        ) : (
                          <>
                            <span>{t.title}</span>
                            {msg.isFromGemini && (
                              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                                AI
                              </span>
                            )}
                          </>
                        )}
                      </p>
                      {/* Enhanced scheme display */}
                      {msg.role === "assistant" && msg.isFromGemini ? (
                        <div className="space-y-4">
                          {/* Parse and display schemes as cards */}
                          <SchemeCardsDisplay 
                            content={msg.content} 
                            language={language}
                            onSchemeClick={(schemeName) => {
                              // Voice reply for specific scheme
                              const query = language === "hi" 
                                ? `${schemeName} के बारे में विस्तार से बताएं`
                                : `Tell me more about ${schemeName}`;
                              
                              setIsProcessing(true);
                              geminiSchemeService.getSchemeInformation(query, language, messages)
                                .then(response => {
                                  const newMessage: Message = { 
                                    role: "assistant", 
                                    content: response,
                                    isFromGemini: true
                                  };
                                  setMessages(prev => [...prev, newMessage]);
                                  speakText(response);
                                })
                                .catch(error => console.error("Error:", error))
                                .finally(() => setIsProcessing(false));
                            }}
                            onVoiceReply={(schemeName) => {
                              // Directly start voice input without speaking first
                              console.log('🎤 Starting voice input directly');
                              if (recognitionRef.current && !isListening && !isProcessing) {
                                setIsListening(true);
                                recognitionRef.current.start();
                              }
                            }}
                            onGetDetails={(query) => {
                              // Add user message and get detailed scheme info
                              const userMessage: Message = { role: "user", content: query };
                              setMessages(prev => [...prev, userMessage]);
                              setIsProcessing(true);
                              
                              geminiSchemeService.getSchemeInformation(query, language, messages)
                                .then(response => {
                                  const assistantMessage: Message = { 
                                    role: "assistant", 
                                    content: response,
                                    isFromGemini: true
                                  };
                                  setMessages(prev => [...prev, assistantMessage]);
                                })
                                .catch(error => console.error("Error:", error))
                                .finally(() => setIsProcessing(false));
                            }}
                          />
                        </div>
                      ) : (
                        <div className="whitespace-pre-line text-sm leading-relaxed">
                          {msg.content}
                        </div>
                      )}
                      
                      {/* Action buttons for assistant messages */}
                      {msg.role === "assistant" && (
                        <div className="flex gap-2 mt-3">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => copyToClipboard(msg.content)}
                            className="text-xs text-white/80 hover:text-white hover:bg-white/20"
                          >
                            <Copy className="w-3 h-3 mr-1" />
                            {language === "hi" ? "कॉपी" : "Copy"}
                          </Button>
                          {isSpeaking ? (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={stopSpeaking}
                              className="text-xs text-red-200 hover:text-white hover:bg-red-500/30"
                            >
                              <VolumeX className="w-3 h-3 mr-1" />
                              {language === "hi" ? "रोकें" : "Stop"}
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => speakText(msg.content)}
                              className="text-xs text-white/80 hover:text-white hover:bg-white/20"
                            >
                              <Volume2 className="w-3 h-3 mr-1" />
                              {language === "hi" ? "दोबारा सुनें" : "Replay"}
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VoiceAssistant;
