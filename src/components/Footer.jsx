import { useState, useEffect } from 'react';

const quotes = [
  "Nobody exists on purpose. Nobody belongs anywhere. We're all going to die. Come watch TV.",
  "Wubba Lubba Dub Dub!",
  "To live is to risk it all.",
  "Existence is pain to a Meeseeks, Jerry!",
  "Get Schwifty!",
  "What is my purpose? You pass butter. Oh my god.",
  "Don't even trip dawg.",
  "I turned myself into a website, Morty! I'm Website Riiiiick!"
];

const Footer = () => {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    // Pick random quote -a3yldz
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  return (
    <footer className="mt-20 py-8 border-t border-white/10 bg-black/50 backdrop-blur text-center">
      <p className="text-green-500 font-mono text-sm mb-2">
        &copy; {new Date().getFullYear()} Interdimensional Wiki C-137
      </p>
      <p className="text-gray-500 italic text-xs max-w-md mx-auto">
        "{quote}"
      </p>
    </footer>
  );
};

export default Footer;