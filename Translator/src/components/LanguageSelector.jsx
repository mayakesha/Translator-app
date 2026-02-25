import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';

const LanguageSelector = ({ selectedLanguage, onSelect, label, languages }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredLanguages = languages.filter(lang =>
    lang.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentLangName = languages.find(l => l.code === selectedLanguage)?.name;

  return (
    <div className="relative w-full md:w-64" ref={dropdownRef}>
      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">
        {label}
      </label>
      
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-white border border-gray-200 px-4 py-3 rounded-xl shadow-sm hover:border-blue-400 transition-all focus:ring-2 focus:ring-blue-100 outline-none"
      >
        <span className="font-medium text-gray-700">{currentLangName}</span>
        <ChevronDown size={18} className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-150">
          {/* Search Input */}
          <div className="p-2 border-b border-gray-50 flex items-center gap-2 bg-gray-50">
            <Search size={16} className="text-gray-400 ml-2" />
            <input
              autoFocus
              className="bg-transparent w-full p-2 outline-none text-sm"
              placeholder="Search language..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* List */}
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {filteredLanguages.length > 0 ? (
              filteredLanguages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    onSelect(lang.code);
                    setIsOpen(false);
                    setSearchTerm("");
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-blue-50 transition-colors ${
                    selectedLanguage === lang.code ? 'bg-blue-50 text-blue-600 font-semibold' : 'text-gray-600'
                  }`}
                >
                  {lang.name}
                </button>
              ))
            ) : (
              <div className="p-4 text-center text-sm text-gray-400">No languages found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;