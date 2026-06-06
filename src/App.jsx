import { useEffect, useState } from "react";
import {
  RefreshCw,
  Copy,
  Share2,
  Quote,
} from "lucide-react";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const fetchQuote = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://api.api-ninjas.com/v1/quotes",
        {
          headers: {
            "X-Api-Key": import.meta.env.VITE_API_KEY,
          },
        }
      );

      const data = await response.json();

      setQuote(data[0].quote);
      setAuthor(data[0].author);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const copyQuote = async () => {
    await navigator.clipboard.writeText(
      `"${quote}" - ${author}`
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const shareQuote = () => {
    const tweetText = encodeURIComponent(
      `"${quote}" - ${author}`
    );

    window.open(
      `https://twitter.com/intent/tweet?text=${tweetText}`,
      "_blank"
    );
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-5 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/20 blur-[140px] rounded-full top-0 left-0 animate-pulse"></div>

      <div className="absolute w-96 h-96 bg-purple-500/20 blur-[140px] rounded-full bottom-0 right-0 animate-pulse"></div>

      {/* Main Card */}
      <div className="relative max-w-3xl w-full">

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] shadow-2xl p-10">

          <div className="flex items-center justify-center gap-3 mb-8">
            <Quote size={36} className="text-cyan-400" />

            <h1 className="text-4xl font-bold text-white">
              Quote Generator
            </h1>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-14 h-14 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <>
              <p className="text-white text-3xl leading-relaxed text-center font-medium">
                "{quote}"
              </p>

              <p className="text-center text-cyan-300 mt-8 text-xl">
                — {author}
              </p>
            </>
          )}

          <div className="flex flex-wrap justify-center gap-5 mt-12">

            <button
              onClick={fetchQuote}
              className="group flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(34,211,238,0.5)]"
            >
              <RefreshCw
                size={18}
                className="group-hover:rotate-180 transition duration-500"
              />
              New Quote
            </button>

            <button
              onClick={copyQuote}
              className="group flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/10 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105"
            >
              <Copy size={18} />
              {copied ? "Copied!" : "Copy"}
            </button>

            <button
              onClick={shareQuote}
              className="group flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]"
            >
              <Share2 size={18} />
              Share
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;