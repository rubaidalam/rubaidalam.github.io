import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, MessageCircle } from "lucide-react";
import { editorInfo } from "../../data/portfolioData";

const FloatingActions = () => {
  const [isBottom, setIsBottom] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const halfPage = maxScroll > 0 ? maxScroll / 2 : 0;
      setIsBottom(scrolled > halfPage);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToggle = () => {
    if (isBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      });
    }
  };

  const cleanNumber = String(editorInfo?.whatsappNumber || "").replace(
    /\D/g,
    ""
  );
  const whatsappText = encodeURIComponent(
    "Hi Rubaid! I visited your portfolio and want to discuss a video editing project."
  );
  const whatsappUrl = cleanNumber
    ? `https://wa.me/${cleanNumber}?text=${whatsappText}`
    : "#contact";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
      <a
        href={whatsappUrl}
        target={cleanNumber ? "_blank" : undefined}
        rel={cleanNumber ? "noopener noreferrer" : undefined}
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
        className="btn btn-circle border-none bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-lg shadow-amber-500/30 transition-transform hover:scale-110"
      >
        <MessageCircle size={24} />
      </a>

      <button
        type="button"
        onClick={handleScrollToggle}
        title={isBottom ? "Go to Top" : "Go to Bottom"}
        aria-label={isBottom ? "Scroll to Top" : "Scroll to Bottom"}
        className="btn btn-circle btn-neutral shadow-lg"
      >
        {isBottom ? <ArrowUp size={20} /> : <ArrowDown size={20} />}
      </button>
    </div>
  );
};

export default FloatingActions;