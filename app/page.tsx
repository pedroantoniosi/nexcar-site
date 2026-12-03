import Contact from "@/components/home/Contact";
import Features from "@/components/home/Features";
import Hero from "@/components/home/Hero";
import News from "@/components/home/News";

export default function Home() {
  return (
    <div className="min-h-svh flex flex-col gap-8 md:gap-16 bg-[#050405]">
      <Hero />
      <Features />
      <News />
      <Contact />
    </div>
  );
}
