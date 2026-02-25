import React, { useRef, useEffect } from 'react';
import { X, AlertCircle, Volume2, Mic } from 'lucide-react';
import { speakText } from '../utils/speechUtils';


export default function InputArea({ value, onChange, onClear, maxChars = 5000 }) {
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value]);

  // Determine counter color based on remaining characters
  const getCountColor = () => {
    const remaining = maxChars - value.length;
    if (remaining === 0) return 'text-red-600 font-bold';
    if (remaining < 500) return 'text-orange-500 font-semibold';
    return 'text-slate-400';
  };
return (
  <div className="flex flex-col h-full relative group">
    <div className="relative">
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter text to translate..."
        className="w-full bg-transparent text-2xl font-medium text-slate-800 placeholder:text-slate-200 resize-none outline-none min-h-[250px]"
        maxLength={maxChars}
      />
      {value && (
        <button
          onClick={onClear}
          className="absolute top-3 right-3 p-1 text-slate-400 hover:text-red-600 transition-colors"
        >
          <X size={18} />
        </button>
      )}
    </div>
    <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50">
      <div className="flex gap-1">
        {/* Speaker Button */}
        <button
          onClick={() => speakText(value, 'en')}
          disabled={!value}
          className="p-2 text-slate-400 hover:bg-slate-100 hover:text-blue-600 rounded-lg transition-all disabled:opacity-0"
        >
          <Volume2 size={18} />
        </button>

        {/* Mic Button (Voice Input) */}
        <button
          className="p-2 text-slate-400 hover:bg-slate-100 hover:text-blue-600 rounded-lg transition-all"
        >
          <Mic size={18} />
        </button>
      </div>

      <div className={`text-xs transition-colors duration-300 ${getCountColor()}`}>
        {value.length} / {maxChars}
      </div>
    </div>
  </div>
  );
}
  