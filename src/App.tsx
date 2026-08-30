import { BrowserRouter } from "react-router-dom";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import BootIntro from "./components/BootIntro";   // ← add this import
import AnimatedRoutes from "./AnimatedRoutes";

export default function App() {
  return (
    <BrowserRouter>
      <BootIntro />   {/* ← add this line */}
      <div style={{ background: "var(--bg)", color: "var(--text)" }} className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1" style={{ perspective: 1400 }}>
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}