# Velvet AI Companion

Velvet AI is a premium, personalized AI chat companion built with modern web technologies. It offers a sleek, immersive interface and a distinct personality ("Jasmine") powered by Google's Gemini AI. Designed with privacy and aesthetics in mind, Velvet provides a responsive and engaging user experience.

## ✨ Features

- **Personalized AI Experience**: Interact with "Jasmine", a distinct AI persona designed for engaging and human-like conversation.
- **Natural Interaction**: Features realistic typing indicators, reading delays, and streaming responses to simulate a real chat environment.
- **Privacy-First Design**: 
  - **Local Storage**: User data and chat history are persisted locally on your device (`localStorage`).
  - **No Backend Database**: Chats are not stored on a central server.
- **Modern UI/UX**:
  - **Dark Mode Aesthetic**: A deep, premium design using Tailwind CSS (Slate/Rose/Emerald palette).
  - **Fluid Animations**: Smooth transitions, breathing effects, and message entry animations.
  - **Responsive Layout**: Optimized for both desktop (with sidebar) and mobile devices.
- **Context Awareness**: Reminiscent of a real conversation, the AI maintains a context window of recent messages for continuity.

## 🛠️ Technology Stack

- **Frontend Framework**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI Integration**: [Google Gemini API](https://ai.google.dev/) (`@google/genai`)
- **Routing**: [React Router](https://reactrouter.com/)

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- A Google Gemini API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/abhiyanpa/Velvet-Ai-Companion.git
   cd Velvet-Ai-Companion
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env.local` file in the root directory and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   ```

## 🔒 Privacy & Security

Velvet AI helps ensure your privacy by keeping your conversation history stored directly in your browser's local storage. Your API key is stored locally in `.env.local` and is never exposed in the version control (thanks to `.gitignore`).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
