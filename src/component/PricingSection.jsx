import React from "react";
import Icon from "./Icon";

const PricingSection = ({
  title = "Cleaning Packages",
  subtitle = "Choose a level of service that matches your lifestyle.",
  packages,
  setCurrentPage,
  bgColor = "bg-white",
  textColor = "text-slate-900",
}) => {
  return (
    <section className={`py-24 px-6 ${bgColor}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2
            className={`text-3xl md:text-5xl font-extrabold ${textColor} mb-4`}
          >
            {title}
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">{subtitle}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className={`p-10 rounded-[2.5rem] border transition-all ${
                pkg.popular
                  ? "border-emerald-600 bg-emerald-50/30 shadow-2xl scale-105 z-10"
                  : "border-slate-100 bg-white shadow-sm hover:shadow-xl"
              }`}
            >
              {pkg.popular && (
                <span className="bg-emerald-600 text-white px-4 py-1 rounded-full text-xs font-bold absolute -top-3 left-1/2 -translate-x-1/2">
                  MOST POPULAR
                </span>
              )}
              <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
              <div className="text-4xl font-black text-slate-900 mb-4">
                {pkg.price}
                <span className="text-lg text-slate-400 font-medium">/avg</span>
              </div>
              <p className="text-slate-500 mb-8 text-sm">{pkg.desc}</p>
              <ul className="space-y-4 mb-10">
                {pkg.features.map((f, j) => (
                  <li
                    key={j}
                    className="flex items-center gap-3 text-slate-700 font-medium text-sm"
                  >
                    <Icon name="check" className="text-emerald-500 w-4 h-4" />{" "}
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => setCurrentPage("booking")}
                className={`w-full py-4 rounded-xl font-bold transition-all ${
                  pkg.popular
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-900 text-white hover:bg-emerald-600"
                }`}
              >
                {pkg.buttonText || "Select Plan"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
