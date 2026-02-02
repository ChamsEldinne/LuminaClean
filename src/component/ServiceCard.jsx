import React from "react";
import { motion } from "framer-motion";
import Icon from "./Icon";

const ServiceCard = ({ icon, title, desc, highlight, onClick }) => (
  <motion.div
    whileHover={{ y: -10 }}
    className={`p-10 rounded-[2.5rem] border-2 transition-all cursor-pointer ${highlight ? "bg-emerald-600 border-emerald-600 text-white shadow-2xl shadow-emerald-100" : "bg-white border-slate-100 shadow-xl shadow-slate-100 hover:border-emerald-200"}`}
    onClick={onClick}
  >
    <div
      className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${highlight ? "bg-white/20 text-white" : "bg-emerald-50"}`}
    >
      {icon}
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p
      className={`mb-8 leading-relaxed ${highlight ? "text-emerald-50" : "text-slate-500"}`}
    >
      {desc}
    </p>
    <button
      className={`flex items-center gap-2 font-bold ${highlight ? "text-white" : "text-emerald-600"}`}
    >
      Explore More <Icon name="arrowRight" className="w-5 h-5" />
    </button>
  </motion.div>
);

export default ServiceCard;
