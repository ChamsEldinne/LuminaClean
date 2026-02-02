"use client";
import React  from "react";
import Icon from "@/component/Icon";
import HeroSection from "@/component/HeroSection";
import PricingSection from "@/component/PricingSection";
import QuoteForm from "@/component/QuoteForm";
import Image from "next/image";
import FAQ from "@/component/FAQ";

const CommercialPage = ({ setCurrentPage }) => {
  const specializedCommercial = [
    {
      title: "Standard Office",
      desc: "Day-to-day maintenance for professional environments.",
      icon: "building",
    },
    {
      title: "Retail Spaces",
      desc: "Keeping customer-facing areas inviting and spotless.",
      icon: "zap",
    },
    {
      title: "Medical/Clinics",
      desc: "Hospital-grade disinfection and strict hygiene protocols.",
      icon: "shield",
    },
    {
      title: "Post-Construction",
      desc: "Large scale dust and debris removal for new builds.",
      icon: "brush",
    },
  ];

  const commFaq = [
    {
      q: "Can you clean outside of business hours?",
      a: "Yes, we specialize in after-hours and weekend cleaning to ensure zero disruption to your workflow.",
    },
    {
      q: "Do you provide your own heavy equipment?",
      a: "We come fully equipped with industrial vacuum cleaners, floor polishers, and HEPA-filtered equipment.",
    },
    {
      q: "Are your cleaners background checked?",
      a: "Every commercial cleaner undergoes a rigorous federal background check and extensive security training.",
    },
  ];

  const commercialPackages = [
    {
      name: "Basic Maintenance",
      price: "$599",
      desc: "Essential daily/weekly office upkeep.",
      features: [
        "Daily Vacuuming & Mopping",
        "Restroom Sanitization",
        "Trash Removal",
        "Basic Dusting",
        "Common Area Tidying",
      ],
    },
    {
      name: "Professional Plus",
      price: "$1,299",
      desc: "Our most recommended comprehensive plan.",
      features: [
        "Basic Maintenance +",
        "Deep Surface Cleaning",
        "Window & Glass Polishing",
        "Carpet Shampooing",
        "Kitchen Area Deep Clean",
        "Monthly Quality Audits",
      ],
      popular: true,
    },
    {
      name: "Enterprise Elite",
      price: "$2,499",
      desc: "Full-service transformation for large facilities.",
      features: [
        "Professional Plus +",
        "Post-Construction Cleanup",
        "HEPA Air Filter Replacement",
        "Specialized Equipment Rental",
        "Dedicated Account Manager",
        "Custom Reporting Dashboard",
      ],
    },
  ];

  return (
    <main className=" min-h-screen bg-white">
      <HeroSection
        type="commercial"
        setCurrentPage={setCurrentPage}
        badge="Professional Environments"
        title="Workplaces that"
        titleHighlight="Inspire."
        description="A clean office is a productive office. We partner with local businesses to provide cleaning solutions that scale with your growth."
        buttonText="Request Facility Audit"
        image="/workspace.jpg"
        backgroundIcon="building"
      />

      {/* Commercial Types */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specializedCommercial.map((s, i) => (
              <div
                key={i}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-2xl transition-all group"
              >
                <div className="w-12 h-12 bg-white text-emerald-600 rounded-xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <Icon name={s.icon} className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {s.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Pricing */}
      <PricingSection
        title="Commercial Service Plans"
        subtitle="Flexible pricing designed for businesses of every size."
        packages={commercialPackages}
        setCurrentPage={setCurrentPage}
      />

      {/* Quote Form */}
      <section id="booking" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <QuoteForm type="commercial" title="Request a Commercial Quote" />
        </div>
      </section>
      {/* Values / Process */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { title: "24/7 Support", icon: "clock" },
                  { title: "Eco-Grade", icon: "leaf" },
                  { title: "Custom Logic", icon: "zap" },
                  { title: "Vetted Staff", icon: "users" },
                ].map((v, i) => (
                  <div
                    key={i}
                    className="bg-white p-6 rounded-3xl shadow-sm flex flex-col items-center text-center"
                  >
                    <Icon
                      name={v.icon}
                      className="text-emerald-600 w-8 h-8 mb-4"
                    />
                    <span className="font-bold text-slate-800">{v.title}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-6">
                Built for Corporate Reliability
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                We understand that commercial cleaning is not just about
                appearance—it is about compliance, liability, and maintaining
                your brand is integrity. Our process includes digital reporting
                and regular quality audits.
              </p>
              <ul className="space-y-4">
                {[
                  "Dedicated Account Manager",
                  "Monthly Quality Scorecards",
                  "Customized Cleaning Protocols",
                  "Fully Bonded and Insured Operations",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 font-bold text-slate-700"
                  >
                    <Icon name="check" className="text-emerald-500 w-5 h-5" />{" "}
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-12">
            Commercial FAQ
          </h2>
          <FAQ items={commFaq} />
        </div>
      </section>
    </main>
  );
};

export default CommercialPage;
