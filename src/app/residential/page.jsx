'use client' ;
import React from "react";
import HeroSection from "@/component/HeroSection";
import PricingSection from "@/component/PricingSection";
import QuoteForm from "@/component/QuoteForm";
import FAQ from "@/component/FAQ";
import ChecklistTabs from "@/component/ChecklistTabs";

const ResidentialPage = ({ setCurrentPage }) => {
  const checklists = [
    {
      name: "Kitchen",
      items: [
        "Countertops & Backsplashes",
        "Exterior of Appliances",
        "Inside Microwave",
        "Sinks & Fixtures",
        "Stove Top Scrubbed",
        "Floors Vacuumed & Mopped",
      ],
    },
    {
      name: "Bathrooms",
      items: [
        "Showers & Tubs Sanitized",
        "Toilets Cleaned & Disinfected",
        "Mirrors & Glass Polished",
        "Vanity & Sink Scrubbed",
        "Towel Folding",
        "Baseboards Wiped",
      ],
    },
    {
      name: "Living Areas",
      items: [
        "Furniture Dusted",
        "Hard Surfaces Polished",
        "Carpets Vacuumed",
        "Upholstery Vacuumed",
        "Electronic Dusting",
        "Ceiling Fans & Vents",
      ],
    },
    {
      name: "Bedrooms",
      items: [
        "Linens Changed (if provided)",
        "Beds Made",
        "Closet Exterior Cleaning",
        "Nightstands Polished",
        "Under Bed Vacuuming",
        "Window Sills Wiped",
      ],
    },
  ];

  const packages = [
    {
      name: "Essential",
      price: "$129",
      desc: "Standard maintenance for busy households.",
      features: [
        "General Dusting",
        "Kitchen/Bath Floors",
        "Basic Sanitization",
        "Trash Removal",
      ],
    },
    {
      name: "Premium",
      price: "$199",
      desc: "Our most popular deep maintenance plan.",
      features: [
        "Essential +",
        "Baseboards & Doors",
        "Inside Appliances",
        "Detailed Scrubbing",
        "Air Vent Dusting",
      ],
      popular: true,
    },
    {
      name: "Luxury",
      price: "$299",
      desc: "The ultimate transformation for your home.",
      features: [
        "Premium +",
        "Inside Cabinets",
        "Wall Spot Cleaning",
        "Internal Window Glass",
        "Blind/Shutter Cleaning",
      ],
    },
  ];

  const resFaq = [
    {
      q: "Do I need to be home for the cleaning?",
      a: "Most of our clients provide us with a key or digital entry code. However, you are more than welcome to be home while we work!",
    },
    {
      q: "What is your cancellation policy?",
      a: "We require 24 hours notice for cancellations to avoid a fee, allowing us to re-assign our teams efficiently.",
    },
    {
      q: "Are you pet friendly?",
      a: "Absolutely! We love pets. We just ask that you let us know if they need to be in a specific area while we clean.",
    },
  ];

  return (
    <main className=" min-h-screen bg-white">
      <HeroSection
        type="residential"
        setCurrentPage={setCurrentPage}
        badge="Home Cleaning"
        title="Elevated Care for Your"
        titleHighlight="Sanctuary."
        description="Our residential cleaning services go beyond basic dusting. We focus on creating a healthy, breathable environment for you and your family."
        buttonText="Book Home Clean"
        image="/house.jpg"
      />

      {/* Package Pricing */}
      <PricingSection
        title="Cleaning Packages"
        subtitle="Choose a level of service that matches your lifestyle."
        packages={packages}
        setCurrentPage={setCurrentPage}
      />

      {/* Quote Form */}
      <section id="booking" className="py-24 px-6 bg-emerald-50">
        <div className="max-w-6xl mx-auto">
          <QuoteForm type="residential" title="Request a Quote" />
        </div>
      </section>

      {/* Checklist */}
      <section className="py-24 px-6 bg-[#0a2e36]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
              Our Master Checklist
            </h2>
            <p className="text-emerald-100/50 max-w-2xl mx-auto text-lg">
              Detailed attention to every square inch of your residence.
            </p>
          </div>
          <ChecklistTabs sections={checklists} />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-12">
            Residential FAQ
          </h2>
          <FAQ items={resFaq} />
        </div>
      </section>
    </main>
  );
};

export default ResidentialPage;
