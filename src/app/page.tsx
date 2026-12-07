import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Projects from "../components/Projects";

export default function Home() {
  return (
    <div className="flex w-full flex-col">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Contact />
        <About />
      </main>
      <Footer />
    </div>
  );
}
