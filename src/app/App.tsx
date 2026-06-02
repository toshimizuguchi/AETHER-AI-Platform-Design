import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Monitoring } from "./pages/Monitoring";
import { Carbon } from "./pages/Carbon";
import { About } from "./pages/About";

type Page = "home" | "monitoring" | "carbon" | "about";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const navigate = (page: string) => {
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    document.documentElement.style.fontFamily = "'Inter', sans-serif";
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0F172A",
        color: "#F1F5F9",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main style={{ flex: 1 }}>
        {currentPage === "home" && <Home onNavigate={navigate} />}
        {currentPage === "monitoring" && <Monitoring />}
        {currentPage === "carbon" && <Carbon />}
        {currentPage === "about" && <About />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
