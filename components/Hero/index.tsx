"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const Hero = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <>
      <section className="relative py-24 pt-36 lg:py-36 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#FFE01B]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF764D]/5 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-[#FFE01B]/60 dark:bg-[#FFE01B]/10 border border-black/20 dark:border-[#FFE01B]/20 rounded-full text-black dark:text-[#FFE01B] text-sm font-medium mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap w-4 h-4 mr-2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>Trusted by 50,000+ entrepreneurs</div>
            <h1 className="text-5xl md:text-7xl text-black dark:text-white font-bold mb-8 leading-tight">Start &amp; Grow Your<span className="block text-transparent bg-gradient-to-r from-[#FFE01B] to-[#FF764D] bg-clip-text">U.S. Company</span><span className="block text-4xl md:text-5xl text-black dark:text-[#F6F6F4]/80 font-normal">from Anywhere</span></h1>
            <p className="text-xl md:text-2xl text-black dark:text-[#F6F6F4]/70 mb-12 max-w-4xl mx-auto leading-relaxed">The fastest, most reliable way to launch your U.S. business online. Complete formation services with expert guidance every step of the way.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link className="inline-flex items-center px-8 py-3 hover:bg-primaryho bg-[#FFE01B] text-[#0A0A0A] rounded-full text-lg font-semibold glow-button" href="https://wa.link/f7r444" target="blank" data-discover="true">Contact on Whatsapp<svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="35" height="35" viewBox="0 0 24 24" className="ml-2">
                <path d="M19.077,4.928c-2.082-2.083-4.922-3.134-7.904-2.894C7.164,2.356,3.65,5.144,2.474,8.99 c-0.84,2.748-0.487,5.617,0.881,7.987L2.059,21.28c-0.124,0.413,0.253,0.802,0.67,0.691l4.504-1.207 c1.459,0.796,3.101,1.215,4.773,1.216h0.004c4.195,0,8.071-2.566,9.412-6.541C22.728,11.563,21.762,7.616,19.077,4.928z M16.898,15.554c-0.208,0.583-1.227,1.145-1.685,1.186c-0.458,0.042-0.887,0.207-2.995-0.624c-2.537-1-4.139-3.601-4.263-3.767 c-0.125-0.167-1.019-1.353-1.019-2.581S7.581,7.936,7.81,7.687c0.229-0.25,0.499-0.312,0.666-0.312c0.166,0,0.333,0,0.478,0.006 c0.178,0.007,0.375,0.016,0.562,0.431c0.222,0.494,0.707,1.728,0.769,1.853s0.104,0.271,0.021,0.437s-0.125,0.27-0.249,0.416 c-0.125,0.146-0.262,0.325-0.374,0.437c-0.125,0.124-0.255,0.26-0.11,0.509c0.146,0.25,0.646,1.067,1.388,1.728 c0.954,0.85,1.757,1.113,2.007,1.239c0.25,0.125,0.395,0.104,0.541-0.063c0.146-0.166,0.624-0.728,0.79-0.978 s0.333-0.208,0.562-0.125s1.456,0.687,1.705,0.812c0.25,0.125,0.416,0.187,0.478,0.291 C17.106,14.471,17.106,14.971,16.898,15.554z"></path>
              </svg></Link>
              <Link className="inline-flex items-center px-8 py-4 border-2 border-black dark:border-[#F6F6F4]/20 text-black dark:text-[#F6F6F4] rounded-full text-lg font-semibold transition-all duration-300" href="/book" data-discover="true">Book a Free Call</Link>
            </div>
            <div className="mt-12 flex items-center justify-center space-x-8 text-black dark:text-[#F6F6F4]/50">
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle w-4 h-4 text-[#00C39E]"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg><span className="text-sm">No Hidden Fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle w-4 h-4 text-[#00C39E]"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg><span className="text-sm">7-10 Day Setup</span>
              </div>
              <div className="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle w-4 h-4 text-[#00C39E]"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg><span className="text-sm">Expert Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
