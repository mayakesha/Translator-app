import React, { useState } from 'react';
import { Copy, Check, Volume2 } from 'lucide-react';
import { speakText } from '../utils/speechUtils';

export default function OutputArea({ value, isLoading, languageCode }) {
  
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // Reset icon after 2s
  };
  
        return (
    <div className="flex flex-col h-full relative">
      <div className="min-h-[180px]">
        {isLoading ? (
          // Loading Skeleton State
          <div className="space-y-3 animate-pulse">
            <div className="h-6 bg-slate-200 rounded-md w-3/4"></div>
            <div className="h-6 bg-slate-200 rounded-md w-1/2"></div>
          </div>
        ) : value ? (
          // Result State
          <div className="text-xl md:text-2xl text-blue-600 font-medium break-words">
            {value}
          </div>
        ) : (
          // Empty State
          <div className="text-xl md:text-2xl text-slate-300 italic select-none">
            Translation will appear here...
          </div>
        )}
      </div>

      <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-100">
        <div className="flex gap-2">
            <button
            onClick={handleCopy}
            disabled={!value || isLoading}
            className={`p-2 rounded-lg transition-all ${
              copied ? 'text-green-500 bg-green-50' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
            } disabled:opacity-0`}
            title="Copy Translation"
          >
            {copied ? <Check size={20} /> : <Copy size={20} />}
          </button>

          {/* Speaker Button (NOW ACTIVE) */}
          <button
            onClick={() => speakText(value, languageCode)}
            disabled={!value || isLoading}
            className="p-2 text-slate-400 hover:bg-slate-100 hover:text-blue-600 rounded-lg transition-all disabled:opacity-0"
            title="Listen to translation"
          >
            <Volume2 size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
