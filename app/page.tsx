"use client";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EarlyAccessForm from "./components/EarlyAccessForm";
import Faq from "./components/Faq";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F3F4F6] text-[#152117]">
      <Navbar />
      <main className="flex-1 flex flex-col items-center w-full">
       <section className="w-full max-w-6xl mt-10 mb-16 px-6 md:px-12 lg:px-20">
         <Hero />
        </section>
        <section className="w-full max-w-3xl mb-24 px-6 md:px-12 lg:px-20">
          <EarlyAccessForm />
        </section>
        
        <section className="w-full">
          <Faq />
        </section>
      </main>
      <Footer />
    </div>
  );
}