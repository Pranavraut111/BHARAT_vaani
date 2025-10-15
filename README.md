# Bharat Vaani - Multilingual Voice Assistant for Indian Government Schemes

## Project Overview

Bharat Vaani is a voice-enabled assistant that provides information about Indian government schemes in multiple languages. The application uses Google's Gemini AI to answer queries about various government programs, making information more accessible to citizens across India.

## Features

- **Voice Recognition**: Ask questions using your voice in English or Hindi
- **Multilingual Support**: Get responses in English, Hindi, and other Indian languages
- **Comprehensive Scheme Information**: Access details about eligibility, benefits, application process, and more
- **Text-to-Speech**: Listen to responses through built-in speech synthesis
- **User-Friendly Interface**: Simple and accessible design for all users

## Recent Improvements

- Fixed speech synthesis to ensure reliable voice output across browsers
- Enhanced AI prompts to include complete information about schemes
- Improved prompt engineering to list all relevant schemes (at least 10)
- Optimized code structure and removed unnecessary files
- Added text chunking for better speech synthesis of long responses
- Implemented fallback mechanisms for speech synthesis errors

## Technologies Used

- **Frontend**: React, TypeScript, Vite
- **UI**: Tailwind CSS, shadcn/ui components
- **AI**: Google Generative AI (Gemini)
- **Database**: Supabase
- **Voice**: Web Speech API (SpeechRecognition and SpeechSynthesis)

## Getting Started

```sh
# Clone the repository
git clone <REPO_URL>

# Navigate to the project directory
cd bharat-vaani-voice-main

# Install dependencies
npm install

# Set up environment variables (.env file)
# Required variables:
# - VITE_GEMINI_API_KEY

# Start the development server
npm run dev
```

## Usage

1. Open the application in your browser
2. Select your preferred language
3. Click the microphone button to start speaking
4. Ask about government schemes (e.g., "Tell me about PM Kisan Scheme")
5. View the response and listen to the spoken information
6. Click on scheme cards to get more details or the "Listen" button to hear information
