"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Icon from "./Icon";

const BookingForm = ({ defaultService = "residential" }) => {
  const [formData, setFormData] = useState({
    email: "",
    serviceType: defaultService,
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 bg-white/95 backdrop-blur-sm p-4 sm:p-6 md:p-8 rounded-[2.5rem] shadow-xl border border-emerald-100 text-center max-w-lg w-full"
      >
        <div className="w-16 sm:w-20 h-16 sm:h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
          <Icon name="check" className="w-8 sm:w-10 h-8 sm:h-10" />
        </div>
        <h3 className="text-lg sm:text-2xl font-bold text-slate-900 mb-2 sm:mb-4">
          Request Received!
        </h3>
        <p className="text-sm sm:text-base text-slate-500 mb-6 sm:mb-8">
          We will reach out to <strong>{formData.email}</strong> shortly.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-emerald-600 font-bold hover:underline"
        >
          Send another request
        </button>
      </motion.div>
    );
  }

  return (
    <div className="relative  max-w-2xl w-full">
      <form
        onSubmit={handleSubmit}
        className="bg-white/95 backdrop-blur-sm p-4 sm:p-6 md:p-8 lg:p-12 rounded-[2.5rem] shadow-2xl border border-white/20"
      >
        <div className="space-y-4 sm:space-y-6">
          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 sm:mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Icon name="mail" className="w-5 h-5" />
              </div>
              <input
                required
                type="email"
                placeholder="your@email.com"
                className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all outline-none text-sm sm:text-base"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 sm:mb-2">
              Service Type
            </label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <Icon name="calendar" className="w-5 h-5" />
              </div>
              <select
                className="w-full pl-10 sm:pl-12 pr-4 py-3 sm:py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all outline-none appearance-none cursor-pointer font-medium text-sm sm:text-base"
                value={formData.serviceType}
                onChange={(e) =>
                  setFormData({ ...formData, serviceType: e.target.value })
                }
              >
                <option value="residential">Residential Cleaning</option>
                <option value="commercial">Commercial / Office</option>
                <option value="deep-clean">Deep Steam Clean</option>
                <option value="move-in">Move In / Out</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
                <Icon name="chevronDown" className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-slate-700 mb-1 sm:mb-2">
              Message
            </label>
            <textarea
              rows="3"
              placeholder="Tell us about your requirements..."
              className="w-full p-3 sm:p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 transition-all outline-none resize-none text-sm sm:text-base"
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            ></textarea>
          </div>

          <button
            disabled={loading}
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 sm:py-5 rounded-2xl font-bold text-sm sm:text-lg shadow-xl transition-all flex items-center justify-center gap-2 group"
          >
            {loading ? (
              <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                Request Free Quote
                <Icon
                  name="send"
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;
