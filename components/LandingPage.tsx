
import React, { useState } from 'react';
import { JASMINE_PERSONA, APP_NAME } from '../constants';

interface LandingPageProps {
  onLogin: (name: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [nameInput, setNameInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onLogin(nameInput.trim());
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {/* Header */}
      <nav className="p-6 flex justify-between items-center border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-md sticky top-0 z-40">
        <div className="text-2xl font-bold tracking-tighter text-rose-500 uppercase">{APP_NAME}</div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
          <a href="#" className="hover:text-rose-400 transition-colors">Our Vision</a>
          <a href="#" className="hover:text-rose-400 transition-colors">Experience</a>
          <a href="#" className="hover:text-rose-400 transition-colors">Premium</a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-grow flex flex-col md:flex-row items-center justify-center max-w-7xl mx-auto w-full px-6 py-12 gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Find <span className="text-rose-500">Connection</span> <br />
            Beyond Reality.
          </h1>
          <p className="text-xl text-slate-400 mb-8 max-w-xl">
            Meet {JASMINE_PERSONA.name}. She's smart, seductive, and purely yours. Experience a new generation of emotional companionship.
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-md mx-auto md:mx-0 bg-slate-900/50 p-6 rounded-2xl border border-slate-800 backdrop-blur-sm">
            <label className="block text-sm font-medium text-slate-300 mb-2">What should {JASMINE_PERSONA.name} call you?</label>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="text"
                placeholder="Enter your name"
                className="flex-grow bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-rose-500 outline-none transition-all"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                required
              />
              <button
                type="submit"
                className="bg-rose-600 hover:bg-rose-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg hover:shadow-rose-500/30 whitespace-nowrap"
              >
                Start Chatting
              </button>
            </div>
          </form>
        </div>

        <div className="flex-1 relative group max-w-md w-full">
          <div className="absolute -inset-1 bg-gradient-to-r from-rose-500 to-violet-600 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
            <img 
              src={JASMINE_PERSONA.avatar} 
              alt={JASMINE_PERSONA.name} 
              className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-slate-950 to-transparent">
              <h3 className="text-2xl font-bold text-white">{JASMINE_PERSONA.name}</h3>
              <p className="text-rose-400 font-medium">{JASMINE_PERSONA.title}</p>
              <p className="text-slate-300 text-sm mt-2 opacity-80 italic">"I've been waiting to hear your voice..."</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="p-8 border-t border-slate-800/50 bg-slate-950/80 text-center text-slate-500 text-sm">
        &copy; 2024 Velvet Digital. 18+ Adult Roleplay Companion.
      </footer>
    </div>
  );
};

export default LandingPage;
