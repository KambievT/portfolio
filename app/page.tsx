import About from "./components/about";
import Header from "./components/header";
import Hero from "./components/hero";
import Projects from "./components/projects";
import Stack from "./components/stack";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Projects />
      <About />
      <Stack />
    </>
  );
}
