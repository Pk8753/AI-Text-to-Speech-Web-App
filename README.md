# 🎙️ AI Text-to-Speech Web App

[![React](https://img.shields.io/badge/React-18.2.0-blue?logo=react)](https://reactjs.org/)
[![Next.js](https://img.shields.io/badge/Next.js-13.5.2-black?logo=next.js)](https://nextjs.org/)
[![Material-UI](https://img.shields.io/badge/MUI-5.16.4-purple?logo=mui)](https://mui.com/)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

---

## 🌈 Overview

Welcome to **AI Text-to-Speech**, a modern, vibrant web app that converts your text into **natural, high-quality speech** in real-time.  

✨ Inspired by Instagram’s sleek and colorful aesthetic, this app features:  
- Multiple **voice options**  
- Customizable **vibe/tone** (Energetic, Calm, Motivational, Cheerful, Serious)  
- Auto-generated **speech instructions**  
- **Instant playback** and **downloadable audio**  

---

## 🚀 Features

- **Enter any text** and convert it to speech with a single click.  
- **Choose your voice** from a variety of unique AI voices.  
- **Select a vibe or tone** to control the emotional delivery.  
- **Download generated audio** as MP3.  
- **Instagram-style UI** with glassmorphism, gradients, and hover effects.  
- **Responsive design** for desktop and mobile devices.  
- **Error handling** with alerts if something goes wrong.  

---

## 🎨 Screenshots

![Landing Page](<img width="1679" height="965" alt="Screenshot 2025-12-18 at 4 18 06 PM" src="https://github.com/user-attachments/assets/40a48bc8-a0eb-43bc-bb1b-ce58b36776df" />)  
*Vibrant UI with text input and voice selection*  

![Error Screen](<img width="1680" height="906" alt="image" src="https://github.com/user-attachments/assets/e757056a-5731-4401-8d0f-5c81915b1d4b" />)  
*InCase Error Occur*  

---

## ⚡ Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js** | Server-side rendering & routing |
| **React** | UI building |
| **Material-UI** | Modern component library for stylish design |
| **Node.js / Express** | Backend API (TTS generation) |
| **Web Speech API / OpenAI / TTS API** | Real-time text-to-speech synthesis |
| **Vite / Webpack** | Bundling and build tools |

---

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone https://github.com/username/ai-text-to-speech.git
cd ai-text-to-speech```

2. **Install dependencies**
```bash
npm install
# or
yarn install


3. **Create and store Api key**
Create a .env.local file in the root directory and add your TTS API key:

NEXT_PUBLIC_OPENAI_API_KEY=<your_tts_Open-aI_key>


4. **Run the Development Servery**
 
npm run dev
# or
yarn dev

5. ** Open in Browser**

Open your browser and go to:

http://localhost:3000


You should now see the AI Text-to-Speech web app running locally! 🎉

⚠️ Note: Never commit your .env.local file to GitHub. It contains sensitive information.

