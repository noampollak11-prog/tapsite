"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const NOT_SURE = "עדיין לא בטוח";

/**
 * Landing page. Holds the selected package in state so a pricing
 * button can pre-select it in the contact form.
 */
export default function Home() {
  const [selectedPackage, setSelectedPackage] = useState(NOT_SURE);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <Portfolio />
        <Process />
        <Pricing
          onSelect={(name) => {
            setSelectedPackage(name);
          }}
        />
        <Testimonials />
        <FAQ />
        <Contact selectedPackage={selectedPackage} onPackageChange={setSelectedPackage} />
      </main>
      <Footer />
    </>
  );
}
