import React from "react";

function page() {
  return (
    <div className="min-h-screen pt-16">
      <section className="relative overflow-hidden py-24">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-[#FFE01B]/5 blur-3xl"></div>
          <div className="absolute right-10 bottom-20 h-96 w-96 rounded-full bg-[#FF764D]/5 blur-3xl"></div>
        </div>
        <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-5xl font-bold md:text-6xl">Our Services</h1>
          <p className="mx-auto max-w-4xl text-xl text-[#F6F6F4]/70">
            Comprehensive business formation and maintenance services to help
            you launch and grow your company
          </p>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  className="lucide lucide-building2 h-12 w-12"
                >
                  <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
                  <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
                  <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
                  <path d="M10 6h4"></path>
                  <path d="M10 10h4"></path>
                  <path d="M10 14h4"></path>
                  <path d="M10 18h4"></path>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                US LLC Formation Consultation
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Complete LLC formation in any state with registered agent
                service included
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">$299</span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Learn More
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-shield h-12 w-12"
                >
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                Company Formation Consultation
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Form a C-Corp or S-Corp with all necessary documentation
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">$399</span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-file-text h-12 w-12"
                >
                  <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
                  <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
                  <path d="M10 9H8"></path>
                  <path d="M16 13H8"></path>
                  <path d="M16 17H8"></path>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                UK Limited Company Formation Consultation
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Get your federal tax ID number for business banking and tax
                purposes
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">$99</span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-credit-card h-12 w-12"
                >
                  <rect width="20" height="14" x="2" y="5" rx="2"></rect>
                  <line x1="2" x2="22" y1="10" y2="10"></line>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                EIN Registration Consultation
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Complete Stripe account setup for online payments and e-commerce
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">$149</span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-dollar-sign h-12 w-12"
                >
                  <line x1="12" x2="12" y1="2" y2="22"></line>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                Pakistan NTN Registration Consultation
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Get connected with partner banks for business account opening
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">$149</span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-users h-12 w-12"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                Business Bank Account Setup Consultation
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Professional bookkeeping and accounting services for your
                business
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">
                  $199/month
                </span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-clock h-12 w-12"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                Trademark Registration Consultation
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                We Provide trademark registration services to protect your brand and intellectual property, ensuring exclusive rights and safeguard your business identity.
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">
                  $199/year
                </span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-clock h-12 w-12"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                Accounting and Bookkeeping Consultation
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Stay compliant with ongoing state filing requirements
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">
                  $199/year
                </span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-clock h-12 w-12"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                Tax Planning and Advisory Consultation
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Stay compliant with ongoing state filing requirements
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">
                  $199/year
                </span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-clock h-12 w-12"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                VAT and GST Compliance Consultation
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Stay compliant with ongoing state filing requirements
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">
                  $199/year
                </span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-clock h-12 w-12"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                Web Development Services
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Stay compliant with ongoing state filing requirements
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">
                  $199/year
                </span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-clock h-12 w-12"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                Mobile App Development Services
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Stay compliant with ongoing state filing requirements
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">
                  $199/year
                </span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-clock h-12 w-12"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                AI/ML Solutions
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Stay compliant with ongoing state filing requirements
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">
                  $199/year
                </span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-clock h-12 w-12"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                Graphics Design Services
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Stay compliant with ongoing state filing requirements
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">
                  $199/year
                </span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
            <div className="gradient-card card-hover group transform cursor-pointer rounded-2xl border bg-[linear-gradient(135deg,#ffe01b0d,#ff764d0d)] p-8 transition-all duration-300 hover:translate-y-[-10px] dark:border-[rgba(255,224,27,0.1)]">
              <div className="mb-6 text-[#FFE01B] transition-transform duration-300 group-hover:scale-110">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-clock h-12 w-12"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold transition-colors group-hover:text-[#FFE01B]">
                Digital Marketing Services
              </h3>
              <p className="mb-6 leading-relaxed text-[#F6F6F4]/70">
                Stay compliant with ongoing state filing requirements
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#FFE01B]">
                  $199/year
                </span>
                <button className="rounded-full bg-[#FF764D] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#FF764D]/80">
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default page;
