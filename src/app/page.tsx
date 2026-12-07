import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import RegieTeaser from "@/components/RegieTeaser";
import Journey from "@/components/Journey";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <RegieTeaser />
        <Journey />
      </main>
      <Footer />
    </>
  );
}
