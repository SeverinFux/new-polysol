import { About } from "@/components/About";
import { CustomerLogos } from "@/components/CustomerLogos";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <CustomerLogos />
      <About />
      <Services />
    </main>
  );
}
