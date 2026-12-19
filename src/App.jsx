import React, { useCallback, useState } from "react";
import Navbar from "./Components/Root/Navbar";
import Home from "./Components/Home/Home";
import Footer from "./Components/Root/Footer";
import FloatingActions from "./Components/Root/FloatingActions";
import EditorBackground from "./Components/Root/EditorBackground";
import Preloader from "./Components/Root/Preloader";

const STORAGE_KEY = "portfolio_welcomed";

const App = () => {
  const [showPreloader, setShowPreloader] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      return !window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      return false;
    }
  });

  const handleFinishPreloader = useCallback(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore storage errors
    }
    setShowPreloader(false);
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col scroll-smooth bg-base-100 text-base-content transition-colors duration-300">
      {showPreloader && <Preloader onFinish={handleFinishPreloader} />}

      <EditorBackground />
      <Navbar />
      <main className="relative z-10 flex-1">
        <Home />
      </main>
      <FloatingActions />
      <Footer />
    </div>
  );
};

export default App;