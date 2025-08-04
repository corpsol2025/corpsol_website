"use client";
import React from "react";
import featuresData from "./featuresData";
import SingleFeature from "./SingleFeature";
import SectionHeader from "../Common/SectionHeader";

const Feature = () => {
  return (
    <section className="py-24 bg-[#ffd416] dark:bg-[linear-gradient(135deg,_#0a0a0a,_#1a1a1a)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl text-black dark:text-white font-bold mb-6">Everything You Need to Launch</h2>
          <p className="text-xl text-black/80 dark:text-[#F6F6F4]/70 max-w-3xl mx-auto">Comprehensive business formation services to get you started on the right foot</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="gradient-card p-8 rounded-2xl card-hover group bg-[linear-gradient(135deg,#FFE01B40,#FFE01B40)] dark:bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] border border-black/20 dark:border-[rgba(255,224,27,0.1)]">
            <div className="text-black dark:text-[#FFE01B] mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building2 w-8 h-8"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path><path d="M10 6h4"></path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M10 18h4"></path></svg>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-black dark:text-white dark:group-hover:text-[#FFE01B] transition-colors">LLC Formation</h3>
            <p className="text-black dark:text-[#F6F6F4]/70 leading-relaxed">Form your LLC in any state quickly and affordably with expert guidance</p>
          </div>
          <div className="gradient-card p-8 rounded-2xl card-hover group bg-[linear-gradient(135deg,#FFE01B40,#FFE01B40)] dark:bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] border border-black/20 dark:border-[rgba(255,224,27,0.1)]">
            <div className="text-black dark:text-[#FFE01B] mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-text w-8 h-8"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M10 9H8"></path><path d="M16 13H8"></path><path d="M16 17H8"></path></svg>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-black dark:text-white dark:group-hover:text-[#FFE01B] transition-colors">EIN Registration</h3>
            <p className="text-black dark:text-[#F6F6F4]/70 leading-relaxed">Get your federal tax ID number for business banking and tax purposes</p>
          </div>
          <div className="gradient-card p-8 rounded-2xl card-hover group bg-[linear-gradient(135deg,#FFE01B40,#FFE01B40)] dark:bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] border border-black/20 dark:border-[rgba(255,224,27,0.1)]">
            <div className="text-black dark:text-[#FFE01B] mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield w-8 h-8"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-black dark:text-white dark:group-hover:text-[#FFE01B] transition-colors">Compliance Support</h3>
            <p className="text-black dark:text-[#F6F6F4]/70 leading-relaxed">Stay compliant with ongoing filing requirements and deadlines</p>
          </div>
          <div className="gradient-card p-8 rounded-2xl card-hover group bg-[linear-gradient(135deg,#FFE01B40,#FFE01B40)] dark:bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] border border-black/20 dark:border-[rgba(255,224,27,0.1)]">
            <div className="text-black dark:text-[#FFE01B] mb-6 group-hover:scale-110 transition-transform duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dollar-sign w-8 h-8"><line x1="12" x2="12" y1="2" y2="22"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            </div>
            <h3 className="text-xl font-semibold mb-3 text-black dark:text-white dark:group-hover:text-[#FFE01B] transition-colors">Business Banking</h3>
            <p className="text-black dark:text-[#F6F6F4]/70 leading-relaxed">Connect with trusted banking partners for seamless account setup</p>
          </div>
        </div>
      </div>
    </section>

  );
};

export default Feature;
