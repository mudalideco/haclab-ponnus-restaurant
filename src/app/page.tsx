import { RestaurantSchema } from "@/components/schema-org";
import { Header } from "@/components/sections/01-header";
import { Hero } from "@/components/sections/02-hero";
import { StatsBar } from "@/components/sections/03-stats-bar";
import { SignaturePizza } from "@/components/sections/04-signature-pizza";
import { MenuGrid } from "@/components/sections/05-menu-grid";
import { GardenHuts } from "@/components/sections/06-garden-huts";
import { FullBar } from "@/components/sections/07-full-bar";
import { Gallery } from "@/components/sections/08-gallery";
import { Testimonials } from "@/components/sections/09-testimonials";
import { About } from "@/components/sections/10-about";
import { DietaryOptions } from "@/components/sections/11-dietary-options";
import { Location } from "@/components/sections/12-location";
import { Delivery } from "@/components/sections/13-delivery";
import { FAQ } from "@/components/sections/14-faq";
import { Catering } from "@/components/sections/15-catering";
import { FinalCTA } from "@/components/sections/16-final-cta";
import { Footer } from "@/components/sections/17-footer";
import { BackToTop } from "@/components/sections/18-back-to-top";

export default function Home() {
  return (
    <>
      <RestaurantSchema />
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <SignaturePizza />
        <MenuGrid />
        <GardenHuts />
        <FullBar />
        <Gallery />
        <Testimonials />
        <About />
        <DietaryOptions />
        <Location />
        <Delivery />
        <FAQ />
        <Catering />
        <FinalCTA />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
