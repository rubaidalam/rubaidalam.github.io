import React from "react";
import Navbar from "./Components/Root/Navbar";
import Home from "./Components/Home/Home";
import Footer from "./Components/Root/Footer";
import FloatingActions from "./Components/Root/FloatingActions";
import EditorBackground from "./Components/Root/EditorBackground";

const App = () => {
  return (
    <div className="relative flex min-h-screen flex-col scroll-smooth bg-base-100 text-base-content transition-colors duration-300">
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
