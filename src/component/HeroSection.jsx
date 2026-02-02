import React from "react";
import { motion } from "framer-motion";
import Icon from "./Icon";

const HeroSection = ({
  type = "residential",
  setCurrentPage,
  badge,
  title,
  titleHighlight,
  description,
  buttonText,
  image,
  backgroundIcon,
}) => {

  
    return (
      <section className="md:flex md:justify-center md:items-center pt-25 h-screen max-h-[924px]  px-6 bg-[#0a2e36] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
          <Icon
            name={backgroundIcon || "building"}
            className="w-[800px] h-[800px] -translate-y-1/2 translate-x-1/2"
          />
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-emerald-400 font-bold uppercase tracking-[0.2em] text-sm block mb-4">
              {badge}
            </span>
            <h1 className=" text-4xl md:text-5xl  font-extrabold mb-8 leading-tight">
              {title}
              <br />
              <span className="text-emerald-400">{titleHighlight}</span>
            </h1>
            <p className="text-lg text-emerald-100/60 mb-10 leading-relaxed">
              {description}
            </p>
            <button
              onClick={() => setCurrentPage("booking")}
              className="bg-emerald-600 text-white px-10 py-5 rounded-2xl font-extrabold shadow-xl hover:bg-emerald-500 transition-all"
            >
              {buttonText}
            </button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative hidden lg:block"
          >
            <img
              src={image}
              alt={title}
              className="rounded-[3rem] shadow-2xl h-[500px] w-full object-cover"
            />
          </motion.div>
        </div>
      </section>
    );
};

export default HeroSection;
