import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>(null);

  const languages = [
    { code: "en", name: "English", nativeName: "English" },
    { code: "hi", name: "Hindi", nativeName: "हिंदी" },
    { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
    { code: "te", name: "Telugu", nativeName: "తెలుగు" },
    { code: "bn", name: "Bengali", nativeName: "বাংলা" },
    { code: "mr", name: "Marathi", nativeName: "मराठी" },
    { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી" },
    { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
  ];

  const handleLanguageSelect = (langCode: string) => {
    setSelectedLanguage(langCode);
    setTimeout(() => {
      navigate("/voice", { state: { language: langCode } });
    }, 300);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/tricolor-background.png')"
        }}
      ></div>
      
      {/* Saffron Section (Top) */}
      <div className="flex-1 relative">
        <div className="relative z-10 container mx-auto px-4 py-12">
          <div className="max-w-5xl mx-auto text-center">
            {/* Enhanced Logo and Title Section */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 shadow-2xl mb-8 animate-fade-in border border-white/20">
              {/* Enhanced Logo */}
              <div className="mb-8">
                <div className="inline-block p-4 bg-gradient-to-br from-white via-white/90 to-white/80 rounded-full shadow-2xl mb-4 ring-4 ring-accent/20 logo-glow transform hover:scale-105 transition-transform duration-300">
                  <img 
                    src="/bharat-vaani-logo.png" 
                    alt="Bharat Vaani Logo" 
                    className="w-28 h-28 md:w-36 md:h-36 object-contain filter brightness-110"
                  />
                </div>
              </div>
              
              {/* Enhanced Title */}
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-8xl font-display font-bold text-accent animate-fade-in title-shadow bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent" style={{ animationDelay: "0.1s" }}>
                  भारत Vaani
                </h1>
                <div className="w-32 h-1.5 bg-gradient-to-r from-primary via-accent to-secondary mx-auto rounded-full shadow-md"></div>
                <p className="text-xl md:text-2xl text-accent/90 font-semibold mt-6 tracking-wide">
                  Voice of India | भारत की आवाज़
                </p>
                <p className="text-base md:text-lg text-accent/70 font-medium italic">
                  Digital India Initiative | डिजिटल इंडिया पहल
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* White Section (Middle) */}
      <div className="flex-1 relative overflow-hidden">
        {/* Subtle Ashoka Chakra Background */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-[600px] h-[600px] rounded-full border-[2px] border-accent/30 relative">
              {Array.from({ length: 24 }).map((_, i) => (
                <div
                  key={i}
                  className="absolute top-1/2 left-1/2 w-0.5 h-[300px] bg-accent/20 origin-bottom"
                  style={{
                    transform: `translate(-50%, -100%) rotate(${i * 15}deg)`,
                  }}
                />
              ))}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-accent/20"></div>
            </div>
          </div>
        </div>

        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="max-w-5xl mx-auto text-center">

            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <p className="text-2xl md:text-3xl font-semibold mb-3 text-accent">
                Har Sawaal ka Jawaab
              </p>
              <p className="text-xl md:text-2xl text-foreground/80">
                Apki Vaani ke sath
              </p>
            </div>

            <div className="max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mb-6 shadow-md">
                <h2 className="text-2xl font-semibold text-accent">
                  Choose Your Language / अपनी भाषा चुनें
                </h2>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => handleLanguageSelect(lang.code)}
                    className={`group relative overflow-hidden rounded-xl p-4 transition-all duration-300 ${
                      selectedLanguage === lang.code
                        ? "bg-gradient-chakra shadow-chakra scale-105"
                        : "bg-white/90 hover:bg-white/95 shadow-md hover:shadow-lg hover:scale-105"
                    } border-2 ${selectedLanguage === lang.code ? "border-accent" : "border-accent/20"} backdrop-blur-sm`}
                  >
                    <div className="text-center">
                      <p className="text-lg font-bold mb-1">{lang.nativeName}</p>
                      <p className="text-xs text-muted-foreground">{lang.name}</p>
                    </div>
                    <ChevronRight 
                      className={`w-5 h-5 mx-auto mt-2 transition-transform duration-300 ${
                        selectedLanguage === lang.code 
                          ? "text-accent-foreground" 
                          : "text-accent group-hover:translate-x-1"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Green Section (Bottom) */}
      <div className="flex-1 relative">
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: "0.5s" }}>
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-accent/20 shadow-lg">
                <div className="w-12 h-12 bg-accent/10 rounded-lg mb-4 flex items-center justify-center mx-auto">
                  <span className="text-2xl">🎤</span>
                </div>
                <h3 className="font-semibold text-lg mb-2 text-accent">Voice Powered</h3>
                <p className="text-sm text-foreground/80">Speak naturally in your language</p>
              </div>
              
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-accent/20 shadow-lg">
                <div className="w-12 h-12 bg-accent/10 rounded-lg mb-4 flex items-center justify-center mx-auto">
                  <span className="text-2xl">🤖</span>
                </div>
                <h3 className="font-semibold text-lg mb-2 text-accent">AI Assistant</h3>
                <p className="text-sm text-foreground/80">Powered by advanced AI</p>
              </div>
              
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 border border-accent/20 shadow-lg">
                <div className="w-12 h-12 bg-accent/10 rounded-lg mb-4 flex items-center justify-center mx-auto">
                  <span className="text-2xl">📋</span>
                </div>
                <h3 className="font-semibold text-lg mb-2 text-accent">All Schemes</h3>
                <p className="text-sm text-foreground/80">Complete government information</p>
              </div>
            </div>

            <div className="text-center mt-8">
              <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-md inline-block">
                <p className="text-sm font-medium text-accent">Government of India | भारत सरकार</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
