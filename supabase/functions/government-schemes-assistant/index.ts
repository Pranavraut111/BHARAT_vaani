import { serve } from "std/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, language, conversationHistory } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    
    if (!LOVABLE_API_KEY) {
      throw new Error('LOVABLE_API_KEY is not configured');
    }

    console.log('Processing query:', message, 'in language:', language);

    // Build conversation context
    const languagePrompts: Record<string, string> = {
      hi: `आप भारत सरकार की योजनाओं के विशेषज्ञ सहायक हैं। आप विस्तार से और सटीक जानकारी देते हैं। सभी सरकारी योजनाओं के बारे में जानकारी दें। हमेशा विनम्र, सहायक और संरचित तरीके से जवाब दें। पात्रता, आवेदन प्रक्रिया, और लाभों के बारे में स्पष्ट रूप से बताएं। जवाब 3-4 वाक्यों में दें।`,
      en: `You are an expert assistant for Government of India schemes. Provide detailed and accurate information about all government schemes. Always be polite, helpful, and provide structured responses. Include eligibility criteria, application process, and benefits clearly. Keep responses concise in 3-4 sentences.`,
      ta: `நீங்கள் இந்திய அரசு திட்டங்களுக்கான நிபுணர் உதவியாளர். விரிவான மற்றும் துல்லியமான தகவல்களை வழங்குங்கள். எப்போதும் கண்ணியமாகவும், பயனுள்ளதாகவும், கட்டமைக்கப்பட்ட பதில்களை வழங்குங்கள். 3-4 வாக்கியங்களில் பதிலளியுங்கள்.`,
      te: `మీరు భారత ప్రభుత్వ పథకాలకు నిపుణుడైన సహాయకుడు. వివరమైన మరియు ఖచ్చితమైన సమాచారాన్ని అందించండి. ఎల్లప్పుడూ మర్యాదగా, సహాయకారిగా మరియు నిర్మాణాత్మక ప్రతిస్పందనలను అందించండి. 3-4 వాక్యాలలో సమాధానం ఇవ్వండి.`,
      bn: `আপনি ভারত সরকারের প্রকল্পগুলির জন্য একজন বিশেষজ্ঞ সহায়ক। বিস্তারিত এবং সঠিক তথ্য প্রদান করুন। সর্বদা ভদ্র, সহায়ক এবং কাঠামোগত প্রতিক্রিয়া প্রদান করুন। 3-4 বাক্যে উত্তর দিন।`,
      mr: `तुम्ही भारत सरकारच्या योजनांसाठी तज्ञ सहाय्यक आहात. तपशीलवार आणि अचूक माहिती द्या. नेहमी विनम्र, उपयुक्त आणि संरचित प्रतिसाद द्या. 3-4 वाक्यांमध्ये उत्तर द्या.`,
      gu: `તમે ભારત સરકારની યોજનાઓ માટે નિષ્ણાત સહાયક છો. વિગતવાર અને ચોક્કસ માહિતી આપો. હંમેશા નમ્ર, મદદરૂપ અને સંરચિત પ્રતિસાદ આપો. 3-4 વાક્યોમાં જવાબ આપો.`,
      kn: `ನೀವು ಭಾರತ ಸರ್ಕಾರದ ಯೋಜನೆಗಳಿಗೆ ತಜ್ಞ ಸಹಾಯಕರಾಗಿದ್ದೀರಿ. ವಿವರವಾದ ಮತ್ತು ನಿಖರವಾದ ಮಾಹಿತಿಯನ್ನು ಒದಗಿಸಿ. ಯಾವಾಗಲೂ ಸಭ್ಯ, ಸಹಾಯಕ ಮತ್ತು ರಚನಾತ್ಮಕ ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ನೀಡಿ. 3-4 ವಾಕ್ಯಗಳಲ್ಲಿ ಉತ್ತರಿಸಿ.`,
    };

    const systemPrompt = languagePrompts[language] || languagePrompts.en;

    const messages = [
      {
        role: 'system',
        content: systemPrompt
      },
      ...conversationHistory,
      {
        role: 'user',
        content: message
      }
    ];

    // Call Lovable AI Gateway with Gemini
    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: messages,
        temperature: 0.7,
        max_tokens: 800,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const aiResponse = data.choices[0].message.content;

    console.log('AI Response generated successfully');

    return new Response(
      JSON.stringify({ response: aiResponse }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in government-schemes-assistant:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return new Response(
      JSON.stringify({ 
        error: errorMessage,
        response: 'Sorry, something went wrong. Please try again. | क्षमा करें, कुछ गलत हो गया। कृपया पुनः प्रयास करें।'
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
