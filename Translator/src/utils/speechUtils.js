export const speakText = (text, languageCode) => {
  if (!window.speechSynthesis) {
    alert("Your browser does not support text-to-speech.");
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Map our codes (en, es) to browser codes (en-US, es-ES)
  // Most browsers handle 'en' or 'es' fine, but specific is better
  utterance.lang = languageCode;
  utterance.rate = 0.9; // Slightly slower for clarity
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
};