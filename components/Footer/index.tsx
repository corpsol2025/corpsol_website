"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-[#0A0A0A] to-[#000000] border-t border-[#FFE01B]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              <Link className="flex items-center space-x-2 text-xl font-bold text-[#FFE01B] mb-6" href="/" data-discover="true">
                  <Image
                    src="/images/logo/logo-dark.png"
                    alt="logo"
                    width={100}
                    height={30}
                    className="w-[150px] dark:block"
                  />
              </Link>
              <p className="text-[#F6F6F4]/70 mb-6 leading-relaxed">The fastest and most reliable way to start your U.S. business online. We handle all the paperwork so you can focus on growing your company.</p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-3 text-[#F6F6F4]/60">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail w-4 h-4 text-[#FFE01B]">
                    <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </svg>
                  <span className="text-sm">support@launchcorp.com</span>
                </div>
                <div className="flex items-center space-x-3 text-[#F6F6F4]/60">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-4 h-4 text-[#FFE01B]">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-[#F6F6F4]/60">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-4 h-4 text-[#FFE01B]">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span className="text-sm">Delaware, United States</span>
                </div>
              </div>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-[#F6F6F4]/5 rounded-full flex items-center justify-center text-[#F6F6F4]/60 hover:text-[#FFE01B] hover:bg-[#FFE01B]/10 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-twitter w-4 h-4">
                    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-[#F6F6F4]/5 rounded-full flex items-center justify-center text-[#F6F6F4]/60 hover:text-[#FFE01B] hover:bg-[#FFE01B]/10 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin w-4 h-4">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect width="4" height="12" x="2" y="9"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-[#F6F6F4]/5 rounded-full flex items-center justify-center text-[#F6F6F4]/60 hover:text-[#FFE01B] hover:bg-[#FFE01B]/10 transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram w-4 h-4">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-[#F6F6F4] font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/services" data-discover="true">LLC Formation</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/services" data-discover="true">Corporation Setup</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/services" data-discover="true">EIN Registration</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/services" data-discover="true">Business Banking</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/services" data-discover="true">Compliance Support</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/services" data-discover="true">Registered Agent</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[#F6F6F4] font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/about" data-discover="true">About Us</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/team" data-discover="true">Our Team</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/careers" data-discover="true">Careers</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/press" data-discover="true">Press</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/partners" data-discover="true">Partners</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/contact" data-discover="true">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-[#F6F6F4] font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/blog" data-discover="true">Blog</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/faq" data-discover="true">FAQs</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/audio" data-discover="true">Audio Guides</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/documents" data-discover="true">Legal Documents</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/guides" data-discover="true">State Guides</a></li>
                <li><a className="text-[#F6F6F4]/60 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/tax-info" data-discover="true">Tax Information</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="py-8 border-t border-[#F6F6F4]/10">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-lg font-semibold text-[#F6F6F4] mb-2">Stay Updated</h3>
            <p className="text-[#F6F6F4]/60 text-sm mb-4">Get the latest business formation tips and updates</p>
            <div className="flex space-x-2">
              <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-2 bg-[#F6F6F4]/5 border border-[#F6F6F4]/10 rounded-full text-[#F6F6F4] placeholder-[#F6F6F4]/40 focus:border-[#FFE01B] focus:outline-none transition-colors text-sm" />
              <button className="bg-[#FFE01B] text-[#0A0A0A] px-6 py-2 rounded-full text-sm font-semibold hover:bg-[#FFE01B]/90 transition-colors">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="py-6 border-t border-[#F6F6F4]/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-[#F6F6F4]/50 text-sm">© 2025 LaunchCorp. All rights reserved.</div>
            <div className="flex flex-wrap justify-center md:justify-end space-x-6"><a className="text-[#F6F6F4]/50 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/privacy" data-discover="true">Privacy Policy</a><a className="text-[#F6F6F4]/50 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/terms" data-discover="true">Terms of Service</a><a className="text-[#F6F6F4]/50 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/cookies" data-discover="true">Cookie Policy</a><a className="text-[#F6F6F4]/50 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/refunds" data-discover="true">Refund Policy</a><a className="text-[#F6F6F4]/50 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/disclaimer" data-discover="true">Disclaimer</a><a className="text-[#F6F6F4]/50 hover:text-[#FFE01B] transition-colors duration-300 text-sm" href="/compliance" data-discover="true">Compliance</a></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
