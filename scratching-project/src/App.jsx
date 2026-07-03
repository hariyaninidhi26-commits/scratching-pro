import "./App.css";

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Features from "./components/Features/Features";
import Topics from "./components/Topics/Topics";
import Community from "./components/Community/Community";
import Stats from "./components/Stats/Stats";
import Testimonials from "./components/Testimonials/Testimonials";
import CTA from "./components/CTA/CTA";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Features />
        <Topics />
        <Community />
        <Stats />
        <Testimonials />
        <CTA />
      </main>

      <Footer />
    </>
  );
}

export default App;