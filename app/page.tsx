import About from "./components/about";
import Contacts from "./components/contacts";
import Footer from "./components/footer";
import Header from "./components/header";
import Hero from "./components/hero";
import Projects from "./components/projects";
import Stack from "./components/stack";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-black text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(234,148,27,0.25),transparent_30%),radial-gradient(circle_at_85%_10%,rgba(132,83,15,0.22),transparent_35%),radial-gradient(circle_at_50%_90%,rgba(234,148,27,0.2),transparent_38%)]" />
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Stack />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
