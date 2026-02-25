export const translateText = async (text, from, to) => {
  if (!text) return "";

  try {
    // MyMemory API uses 'en|es' format. 
    // If 'from' is 'auto', MyMemory uses 'autodetect'
    const langPair = `${from}|${to}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;

    console.log("Calling API:", url); // Debugging line

    const response = await fetch(url);
    const data = await response.json();

    if (data.responseStatus === 200) {
      console.log("Translation Success:", data.responseData.translatedText);
      return data.responseData.translatedText;
    } else {
      console.log("API Error Message:", data.responseDetails);
      return "Error: " + data.responseDetails;
    }
  } catch (error) {
    console.error("Fetch Error:", error);
    return "Connection Error";
  }
};