import Contact from "@/components/home/Contact";
import Hero from "@/components/home/Hero";
import News from "@/components/home/News";

export default function Home() {
  return (
    <div className="min-h-svh">
      <Hero />
      <News />
      <Contact />
    </div>
  );
}
