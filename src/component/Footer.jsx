import React from "react";
import Icon from "./Icon";
import { useRouter } from "next/navigation";    
import Image from "next/image";  

const Footer = () =>{
  const router = useRouter();
  return (
    
      
      
    <footer className="">
      <div className=" gap-6 md:flex-row flex flex-col justify-between items-center max-w-7xl mx-auto" >
         <h1 className="text-2xl md:text-5xl font-extrabold text-slate-900 leading-[1.1] mb-6" > Algeria Best Cleaning Service</h1>
        <Image alt="picteur" width={1000} height={1000} className="h-fit max-h-[200px] w-auto " src={"/people.png"} />
      </div>
      <div className="bg-[#0a2e36] text-emerald-100/50  pt-24 pb-12" >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/5 pb-16">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-emerald-600 p-2 rounded-xl">
                <Icon name="sparkles" className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">LuminaClean</span>
            </div>
            <p className="text-sm leading-relaxed">Redefining cleanliness with a focus on luxury standards and eco-friendly practices in the Pacific Northwest.</p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-widest">Services</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="hover:text-emerald-400 cursor-pointer transition-colors" onClick={() => router.push('residential')}>Residential</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors" onClick={() => router.push('commercial')}>Commercial</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors" onClick={() => router.push('booking')}>Deep Clean</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-widest">Company</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="hover:text-emerald-400 cursor-pointer transition-colors" onClick={() => router.push('home')}>About Us</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors" onClick={() => router.push('home')}>Careers</li>
              <li className="hover:text-emerald-400 cursor-pointer transition-colors" onClick={() => router.push('home')}>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-8 uppercase text-xs tracking-widest">Connect</h4>
            <div className="space-y-4 text-sm">
              <p className="flex items-center gap-3"><Icon name="phone" className="w-4 h-4" /> (555) 888-9999</p>
              <p className="flex items-center gap-3"><Icon name="mail" className="w-4 h-4" /> hello@luminaclean.com</p>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold tracking-widest uppercase">
          <p>&copy; 2024 LUMINA CLEANING CO.</p>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer">Privacy</span>
            <span className="hover:text-white cursor-pointer">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
