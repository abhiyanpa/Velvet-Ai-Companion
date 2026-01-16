
import React from 'react';
import { APP_NAME } from '../constants';

interface AgeGateProps {
  onVerify: () => void;
}

const AgeGate: React.FC<AgeGateProps> = ({ onVerify }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-8 rounded-2xl shadow-2xl text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-rose-400 to-violet-500 bg-clip-text text-transparent mb-4">
          {APP_NAME}
        </h1>
        <div className="w-16 h-1 bg-rose-500 mx-auto mb-6 rounded-full"></div>
        <h2 className="text-xl font-semibold mb-2">Age Verification Required</h2>
        <p className="text-slate-400 mb-8 leading-relaxed">
          This platform contains adult themes, romantic interactions, and suggestive dialogue. 
          You must be at least 18 years old to enter.
        </p>
        <div className="flex flex-col gap-3">
          <button
            onClick={onVerify}
            className="w-full py-3 px-6 bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold rounded-xl transition-all shadow-lg hover:shadow-rose-500/20"
          >
            I am 18 or older - Enter
          </button>
          <a
            href="https://google.com"
            className="w-full py-3 px-6 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-xl transition-colors"
          >
            Exit
          </a>
        </div>
        <p className="mt-6 text-xs text-slate-500">
          By entering, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default AgeGate;
