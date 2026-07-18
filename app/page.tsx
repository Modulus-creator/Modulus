import { Preloader } from "@/components/sections/preloader";
import { Nav } from "@/components/sections/nav";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { About } from "@/components/sections/about";
import { Materials } from "@/components/sections/materials";
import { Portfolio } from "@/components/sections/portfolio";
import { CTA } from "@/components/sections/cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <main>
        <Hero />
        <Services />
        <About />
        <Materials />
        <Portfolio />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
