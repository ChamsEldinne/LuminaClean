"use client";
import React from "react";
import { motion } from "framer-motion";
import Icon from "@/component/Icon";
import BookingForm from "@/component/BookingForm";
import ServiceCard from "@/component/ServiceCard";
import Image from "next/image";

const HomePage = ({ setCurrentPage }) => (
  <main>
    {/* Hero Section */}
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-slate-50">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-600/5 -skew-x-12 transform origin-right hidden lg:block"></div>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-bold mb-6 shadow-sm shadow-emerald-200">
            <Icon name="sparkles" className="w-4 h-4" /> Voted #1 Cleaning
            Service 2024
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] mb-6">
            Trusted House <br />
            <span className="text-emerald-600">Cleaning Experts.</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
            Professional cleaning services that give you back your time. Book
            online in 60 seconds and enjoy a spotless home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setCurrentPage("booking")}
              className="bg-emerald-600 hover:bg-emerald-700 text-white text-lg px-4 py-5 rounded-2xl font-bold transition-all shadow-xl shadow-emerald-200 flex items-center justify-center gap-2"
            >
              Book Your Clean <Icon name="arrowRight" className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-4 px-6 py-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm"
                  >
                    <img
                      src={`https://i.pravatar.cc/100?img=${i + 10}`}
                      alt="User"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-amber-400 mb-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Icon
                      key={i}
                      name="star"
                      className="w-3 h-3 fill-current"
                    />
                  ))}
                </div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                  500+ Local Reviews
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
            <Image
              width={1000}
              height={1000}
              src="/cleaning.jpg"
              alt="Happy Home"
              className="w-full h-auto"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl z-20 border border-slate-50 max-w-[200px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                <Icon name="check" className="w-6 h-6" />
              </div>
              <span className="font-bold text-slate-900 leading-tight">
                100% Guaranteed
              </span>
            </div>
            <p className="text-xs text-slate-500">
              If you are not happy, we re-clean for free!
            </p>
          </div>
        </motion.div>
      </div>
    </section>

    <HowItWorks />

    <FeaturesGrid />

    <section
      id={"booking"}
      className="bg-white relative min-h-screen flex items-center justify-center mb-12 sm:mb-20 px-3 sm:px-6 py-12 sm:py-20"
    >
      {/* Background Image */}

      {/* Content */}
      <div className="max-w-7xl z-10 mx-auto px-3 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
        <BookingForm />

        <div>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-6xl font-extrabold text-slate-900 mb-4 sm:mb-6">
            Experience the <span className="text-emerald-600">Lumina</span>{" "}
            standard.
          </h2>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed">
            No hidden fees. No complicated contracts. Just simple, honest, and
            high-quality cleaning for your home or office.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <Icon
                name="check"
                className="text-emerald-500 w-5 sm:w-6 h-5 sm:h-6 shrink-0"
              />
              <span className="font-bold text-xs sm:text-sm md:text-base text-slate-700">
                Flat Rate Pricing
              </span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <Icon
                name="check"
                className="text-emerald-500 w-5 sm:w-6 h-5 sm:h-6 shrink-0"
              />
              <span className="font-bold text-xs sm:text-sm md:text-base text-slate-700">
                Next-Day Cleans
              </span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <Icon
                name="check"
                className="text-emerald-500 w-5 sm:w-6 h-5 sm:h-6 shrink-0"
              />
              <span className="font-bold text-xs sm:text-sm md:text-base text-slate-700">
                Premium Supplies
              </span>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <Icon
                name="check"
                className="text-emerald-500 w-5 sm:w-6 h-5 sm:h-6 shrink-0"
              />
              <span className="font-bold text-xs sm:text-sm md:text-base text-slate-700">
                Dedicated Support
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <ServicesOverview setCurrentPage={setCurrentPage} />

    <AreasServed />
  </main>
);

export default HomePage;

// --- Enhanced Components ---

const HowItWorks = () => {
  const steps = [
    {
      id: "01",
      title: "Book Online",
      desc: "Tell us about your home and select a date that works for you.",
      icon: <Icon name="calendar" className="w-8 h-8" />,
    },
    {
      id: "02",
      title: "We Clean",
      desc: "Our professional cleaners arrive and work their magic.",
      icon: <Icon name="sparkles" className="w-8 h-8" />,
    },
    {
      id: "03",
      title: "You Relax",
      desc: "Come home to a spotless space and enjoy your free time.",
      icon: <Icon name="heart" className="w-8 h-8" />,
    },
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-6xl font-extrabold text-slate-900 mb-4">
            How It Works
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-500 max-w-2xl mx-auto">
            Get your home cleaned in 3 simple steps.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="bg-slate-50 rounded-[2.5rem] p-10 h-full border border-slate-100 transition-all hover:border-emerald-200 hover:bg-white hover:shadow-2xl hover:shadow-emerald-100/50">
                <span className="text-6xl font-black text-emerald-600/10 absolute top-8 right-8">
                  {step.id}
                </span>
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-emerald-200">
                  {step.icon}
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 text-slate-900">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base md:text-lg text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-6 -translate-y-1/2 text-emerald-200">
                  <Icon name="arrowRight" className="w-8 h-8" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Changed bg-slate-900 to a more vibrant Lumina Blue ---
const FeaturesGrid = () => {
  const features = [
    {
      title: "Vetted Professionals",
      desc: "Background checked and experienced staff.",
      icon: "users",
    },
    {
      title: "Eco-Friendly Products",
      desc: "Safe for kids, pets, and the planet.",
      icon: "sparkles",
    },
    {
      title: "200% Guarantee",
      desc: "Not happy? We'll re-clean for free.",
      icon: "thumbsUp",
    },
    {
      title: "Flexible Scheduling",
      desc: "One-time or recurring cleans available.",
      icon: "clock",
    },
    {
      title: "Insured & Bonded",
      desc: "Complete peace of mind for your home.",
      icon: "shield",
    },
    {
      title: "Simple Booking",
      desc: "Book in 60 seconds from your phone.",
      icon: "zap",
    },
  ];

  return (
    <section className="py-24 bg-grad bg-[#0a2e36] text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-6xl font-extrabold mb-6">
              Why Homeowners Choose LuminaClean
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-emerald-100/60">
              We provide a premium experience that goes beyond a standard mop
              and bucket. Our commitment is to quality, safety, and your peace
              of mind.
            </p>
          </div>
          <div className="flex gap-4 justify-start lg:justify-end">
            <div className="text-center bg-white/5 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
              <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-400 block mb-1">
                4.9/5
              </span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-200/50">
                Google Rating
              </span>
            </div>
            <div className="text-center bg-white/5 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
              <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-emerald-400 block mb-1">
                10k+
              </span>
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-200/50">
                Cleans Done
              </span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="flex gap-6 p-4 hover:bg-white/5 rounded-2xl transition-colors border border-transparent hover:border-white/10"
            >
              <div className="shrink-0 w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Icon name={f.icon} className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base sm:text-lg md:text-xl font-bold mb-2">
                  {f.title}
                </h4>
                <p className="text-sm sm:text-base md:text-lg text-emerald-100/60">
                  {f.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- New Specialized Services Section ---
const ServicesOverview = ({ setCurrentPage }) => {
  const specializedServices = [
    {
      title: "Deep Cleaning",
      desc: "For homes that haven't been cleaned in 30+ days. We get into all the nooks and crannies.",
      icon: "brush",
      action: () => setCurrentPage("residential"),
    },
    {
      title: "Move In / Out",
      desc: "Moving is stressful enough. Let us handle the scrubbing so you get your deposit back.",
      icon: "box",
      action: () => setCurrentPage("residential"),
    },
    {
      title: "Office Care",
      desc: "Customized cleaning plans for workplaces to keep your team healthy and productive.",
      icon: "building",
      action: () => setCurrentPage("commercial"),
    },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-6xl font-extrabold text-slate-900 mb-4">
              More Than Just a Standard Clean
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-500">
              We offer specialized packages tailored to your specific life
              transitions and workspace needs.
            </p>
          </div>
          <button
            onClick={() => setCurrentPage("booking")}
            className="text-emerald-600 font-bold flex items-center gap-2 hover:gap-3 transition-all"
          >
            See All Services <Icon name="arrowRight" className="w-5 h-5" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {specializedServices.map((service, i) => (
            <div
              key={i}
              className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <Icon name={service.icon} className="w-7 h-7" />
              </div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 mb-4">
                {service.title}
              </h3>
              <p className="text-sm sm:text-base md:text-lg text-slate-500 mb-8 leading-relaxed">
                {service.desc}
              </p>
              <button
                onClick={service.action}
                className="text-sm font-bold uppercase tracking-widest text-slate-400 group-hover:text-emerald-600 transition-colors"
              >
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AreasServed = () => {
  const cities = [
    "Vancouver",
    "Burnaby",
    "Richmond",
    "Surrey",
    "Coquitlam",
    "North Van",
    "New West",
    "Delta",
  ];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-emerald-50 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-md text-center lg:text-left">
              <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-6xl font-extrabold text-slate-900 mb-4">
                Areas We Serve
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-8">
                Bringing sparkling clean homes to the Greater Vancouver area and
                surrounding neighborhoods.
              </p>
              <div className="flex items-center gap-4 text-emerald-700 font-bold justify-center lg:justify-start">
                <Icon name="mapPin" className="w-6 h-6" /> Not in the list? Call
                us!
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full lg:w-auto">
              {cities.map((city, i) => (
                <div
                  key={i}
                  className="px-6 py-4 bg-white rounded-2xl text-center font-bold text-slate-700 shadow-sm hover:text-emerald-600 transition-colors cursor-default border border-emerald-100"
                >
                  {city}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
