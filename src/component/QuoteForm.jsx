"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Icon from "./Icon";

const QuoteForm = ({ type = "residential", title = "Request a Quote" }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const isCommercial = type === "commercial";

  const [formData, setFormData] = useState(
    isCommercial
      ? {
          businessName: "",
          contactName: "",
          email: "",
          phone: "",
          facilityType: "Office",
          frequency: "Weekly",
          sqft: "Under 2,500",
          details: "",
        }
      : {
          fullName: "",
          email: "",
          phone: "",
          address: "",
          homeType: "House",
          rooms: "3-4 Bedrooms",
          frequency: "Bi-Weekly",
          details: "",
        },
  );

  const nextStep = () => setStep((s) => s + 1);
  const prevStep = () => setStep((s) => s - 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsDone(true);
    }, 1500);
  };

  if (isDone) {
    return (
      <div className="bg-white p-6 sm:p-8 md:p-12 rounded-[2.5rem] shadow-2xl text-center">
        <div className="w-16 sm:w-20 h-16 sm:h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
          <Icon name="check" className="w-8 sm:w-10 h-8 sm:h-10" />
        </div>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 mb-2 sm:mb-4">
          {isCommercial ? "Quote Request Sent!" : "Quote Request Received!"}
        </h3>
        <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-6 sm:mb-8 max-w-md mx-auto">
          {isCommercial
            ? "One of our commercial account managers will review your facility details and contact you within 24 hours."
            : "Thank you! We'll analyze your home and send you a personalized quote within 24 hours."}
        </p>
        <button
          onClick={() => {
            setIsDone(false);
            setStep(1);
          }}
          className="text-emerald-600 font-bold hover:underline"
        >
          {isCommercial ? "Submit another location" : "Request another quote"}
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[12px] shadow-2xl overflow-hidden border border-slate-100">
      <div
        className={`${isCommercial ? "bg-[#0a2e36]" : "bg-emerald-600"} p-4 sm:p-6 md:p-8 text-white`}
      >
        <div className="flex justify-between items-center mb-3 sm:mb-4 flex-col sm:flex-row gap-2 sm:gap-0">
          <h3 className="text-base sm:text-lg md:text-xl font-bold">{title}</h3>
          <span
            className={`${isCommercial ? "text-emerald-400" : "text-emerald-100"} text-sm font-bold`}
          >
            Step {step} of 3
          </span>
        </div>
        <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "33%" }}
            animate={{ width: `${(step / 3) * 100}%` }}
            className={`${isCommercial ? "bg-emerald-400" : "bg-emerald-200"} h-full`}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8 lg:p-12">
        {isCommercial ? (
          <>
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h4 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 mb-3 sm:mb-4">
                  Facility Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 sm:mb-2">
                      Facility Type
                    </label>
                    <select
                      className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm sm:text-base"
                      value={formData.facilityType}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          facilityType: e.target.value,
                        })
                      }
                    >
                      <option>Office</option>
                      <option>Medical/Clinic</option>
                      <option>Retail/Showroom</option>
                      <option>Educational/School</option>
                      <option>Industrial/Warehouse</option>
                      <option>Restaurant/Hospitality</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 sm:mb-2">
                      Estimated Sq. Ft.
                    </label>
                    <select
                      className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm sm:text-base"
                      value={formData.sqft}
                      onChange={(e) =>
                        setFormData({ ...formData, sqft: e.target.value })
                      }
                    >
                      <option>Under 2,500</option>
                      <option>2,500 - 5,000</option>
                      <option>5,000 - 10,000</option>
                      <option>10,000 - 25,000</option>
                      <option>25,000+</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-2 sm:mb-3">
                    Cleaning Frequency
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                    {["Daily", "Weekly", "Bi-Weekly", "One-Time"].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, frequency: f })
                        }
                        className={`py-2 sm:py-3 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all border-2 ${
                          formData.frequency === f
                            ? "border-emerald-600 bg-emerald-50 text-emerald-600"
                            : "border-slate-100 bg-white text-slate-500"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold shadow-lg mt-4"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h4 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 mb-3 sm:mb-4">
                  Contact Details
                </h4>
                <div className="space-y-4">
                  <input
                    required
                    placeholder="Business Name"
                    className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 text-sm sm:text-base"
                    value={formData.businessName}
                    onChange={(e) =>
                      setFormData({ ...formData, businessName: e.target.value })
                    }
                  />
                  <input
                    required
                    placeholder="Contact Name"
                    className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 text-sm sm:text-base"
                    value={formData.contactName}
                    onChange={(e) =>
                      setFormData({ ...formData, contactName: e.target.value })
                    }
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <input
                      required
                      type="email"
                      placeholder="Email Address"
                      className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 text-sm sm:text-base"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                    <input
                      required
                      placeholder="Phone Number"
                      className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 text-sm sm:text-base"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="flex gap-3 sm:gap-4 mt-4 flex-col sm:flex-row">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex-1 bg-slate-100 text-slate-600 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="flex-[2] bg-emerald-600 text-white py-3 sm:py-4 rounded-xl font-bold shadow-lg text-sm sm:text-base"
                  >
                    Final Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h4 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 mb-3 sm:mb-4">
                  Additional Details
                </h4>
                <textarea
                  rows="4"
                  placeholder="Any specific instructions, security requirements, or areas of focus?"
                  className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 resize-none text-sm sm:text-base"
                  value={formData.details}
                  onChange={(e) =>
                    setFormData({ ...formData, details: e.target.value })
                  }
                ></textarea>
                <p className="text-xs text-slate-400 italic">
                  By clicking submit, you agree to our terms of service and
                  privacy policy regarding commercial consultations.
                </p>
                <div className="flex gap-3 sm:gap-4 mt-4 flex-col sm:flex-row">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex-1 bg-slate-100 text-slate-600 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-[2] bg-emerald-600 text-white py-3 sm:py-4 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      "Submit Quote Request"
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </>
        ) : (
          <>
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h4 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 mb-3 sm:mb-4">
                  Home Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 sm:mb-2">
                      Home Type
                    </label>
                    <select
                      className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm sm:text-base"
                      value={formData.homeType}
                      onChange={(e) =>
                        setFormData({ ...formData, homeType: e.target.value })
                      }
                    >
                      <option>House</option>
                      <option>Apartment</option>
                      <option>Condo</option>
                      <option>Town House</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 sm:mb-2">
                      Number of Rooms
                    </label>
                    <select
                      className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 font-medium text-sm sm:text-base"
                      value={formData.rooms}
                      onChange={(e) =>
                        setFormData({ ...formData, rooms: e.target.value })
                      }
                    >
                      <option>1-2 Bedrooms</option>
                      <option>3-4 Bedrooms</option>
                      <option>5-6 Bedrooms</option>
                      <option>7+ Bedrooms</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-2 sm:mb-3">
                    Cleaning Frequency
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
                    {["Weekly", "Bi-Weekly", "Monthly", "One-Time"].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, frequency: f })
                        }
                        className={`py-2 sm:py-3 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all border-2 ${
                          formData.frequency === f
                            ? "border-emerald-600 bg-emerald-50 text-emerald-600"
                            : "border-slate-100 bg-white text-slate-500"
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={nextStep}
                  className="w-full bg-emerald-600 text-white py-4 rounded-xl font-bold shadow-lg mt-4"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h4 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 mb-3 sm:mb-4">
                  Your Contact Information
                </h4>
                <div className="space-y-3 sm:space-y-4">
                  <input
                    required
                    placeholder="Full Name"
                    className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 text-sm sm:text-base"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 text-sm sm:text-base"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                  <input
                    required
                    placeholder="Phone Number"
                    className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 text-sm sm:text-base"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                  <input
                    required
                    placeholder="Home Address"
                    className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 text-sm sm:text-base"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                  />
                </div>
                <div className="flex gap-3 sm:gap-4 mt-4 flex-col sm:flex-row">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex-1 bg-slate-100 text-slate-600 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="flex-[2] bg-emerald-600 text-white py-3 sm:py-4 rounded-xl font-bold shadow-lg text-sm sm:text-base"
                  >
                    Final Step
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <h4 className="text-base sm:text-lg md:text-xl font-bold text-slate-900 mb-3 sm:mb-4">
                  Special Requests
                </h4>
                <textarea
                  rows="4"
                  placeholder="Any specific areas you'd like us to focus on? Pets, allergies, or special instructions?"
                  className="w-full p-3 sm:p-4 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-emerald-500 resize-none text-sm sm:text-base"
                  value={formData.details}
                  onChange={(e) =>
                    setFormData({ ...formData, details: e.target.value })
                  }
                ></textarea>
                <p className="text-xs text-slate-400 italic">
                  By clicking submit, you agree to our terms of service and
                  privacy policy.
                </p>
                <div className="flex gap-3 sm:gap-4 mt-4 flex-col sm:flex-row">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex-1 bg-slate-100 text-slate-600 py-3 sm:py-4 rounded-xl font-bold text-sm sm:text-base"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-[2] bg-emerald-600 text-white py-3 sm:py-4 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2 text-sm sm:text-base"
                  >
                    {isSubmitting ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      "Get Your Free Quote"
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </>
        )}
      </form>
    </div>
  );
};

export default QuoteForm;
