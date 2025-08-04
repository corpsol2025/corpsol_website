"use client"
import React, { useState } from 'react'

function BookForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    });

    // const dates = Array.from({ length: 8 }, (_, i) => {
    //     const date = new Date();
    //     date.setDate(date.getDate() + i + 2);
    //     return date.toLocaleDateString('en-US', {
    //         weekday: 'short',
    //         month: 'short',
    //         day: 'numeric',
    //     });
    // });

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.phone || !formData.service) {
            alert("Please fill in all required fields.");
            return;
        }
        let emailReq = await fetch('/api/booking_email', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(formData)
        });

        let emailResp = await emailReq.json() as { success: boolean; message: string };
        if (emailResp.success) {
            alert("Your booking has been successfully submitted!");
            setFormData({
                name: '',
                email: '',
                phone: '',
                service: '',
                message: ''
            });
        } else {
            alert("There was an error submitting your booking. Please try again later.");
        }
    };

    return (
        <form className="grid lg:grid-cols-1 gap-8">
            {/* Left side: Date and Time */}
            {/* <div className="space-y-6">
                <div className="bg-[#241C15]/50 border border-[#F6F6F4]/10 rounded-xl p-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                            className="lucide lucide-calendar w-5 h-5 mr-2 text-[#FFE01B]">
                            <path d="M8 2v4" />
                            <path d="M16 2v4" />
                            <rect width="18" height="18" x="3" y="4" rx="2" />
                            <path d="M3 10h18" />
                        </svg>
                        Select Date *
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {dates.map((date, idx) => (
                            <button type="button" key={idx} onClick={() => setFormData({ ...formData, date })} className={`p-3 rounded-lg text-sm font-medium transition-all ${formData.date === date ? 'bg-[#FFE01B] text-[#241C15]' : 'bg-[#F6F6F4]/5 text-[#F6F6F4] hover:bg-[#F6F6F4]/10'}`}>
                                {date}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="bg-[#241C15]/50 border border-[#F6F6F4]/10 rounded-xl p-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor"
                            strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                            className="lucide lucide-clock w-5 h-5 mr-2 text-[#FFE01B]">
                            <circle cx="12" cy="12" r="10" />
                            <polyline points="12 6 12 12 16 14" />
                        </svg>
                        Select Time *
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {times.map((slot, idx) => {
                            const label = typeof slot === 'string' ? slot : slot.time;
                            const disabled = typeof slot === 'object' && slot.disabled;
                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    disabled={disabled}
                                    className={`p-3 rounded-lg text-sm font-medium transition-all
                                        ${formData.time === label ? 'bg-[#FFE01B] text-[#241C15]' : disabled ? 'bg-[#F6F6F4]/5 text-[#F6F6F4]/30 cursor-not-allowed' : 'bg-[#F6F6F4]/5 text-[#F6F6F4] hover:bg-[#F6F6F4]/10'}
                                        `}
                                    onClick={() => !disabled && setFormData({ ...formData, time: label })}
                                >
                                    {label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div> */}

            {/* Right side: User Info */}
            <div className="bg-[#241C15]/50 border border-[#F6F6F4]/10 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-6 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor"
                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                        className="lucide lucide-user w-5 h-5 mr-2 text-[#FFE01B]">
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                        <circle cx="12" cy="7" r="4" />
                    </svg>
                    Your Information
                </h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Full Name *</label>
                        <input type="text" name="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-[#F6F6F4]/5 border border-[#F6F6F4]/20 rounded-lg px-4 py-3 text-[#F6F6F4] focus:border-[#FFE01B] focus:outline-none transition-colors" placeholder="Enter your full name" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Email Address *</label>
                        <input type="email" name="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-[#F6F6F4]/5 border border-[#F6F6F4]/20 rounded-lg px-4 py-3 text-[#F6F6F4] focus:border-[#FFE01B] focus:outline-none transition-colors" placeholder="Enter your email" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Phone Number *</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full bg-[#F6F6F4]/5 border border-[#F6F6F4]/20 rounded-lg px-4 py-3 text-[#F6F6F4] focus:border-[#FFE01B] focus:outline-none transition-colors" placeholder="Enter your phone number" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Service Interest *</label>
                        <select name="service" value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full bg-[#F6F6F4]/5 border border-[#F6F6F4]/20 rounded-lg px-4 py-3 text-[#F6F6F4] focus:border-[#FFE01B] focus:outline-none transition-colors">
                            <option value="">Select a service</option>
                            {[
                                'US LLC Formation Consultation',
                                'Company Formation Consultation',
                                'UK Limited Company Formation Consultation',
                                'EIN Registration Consultation',
                                'Pakistan NTN Registration Consultation',
                                'Business Bank Account Setup Consultation',
                                'Trademark Registration Consultation',
                                'Accounting and Bookkeeping Consultation',
                                'Tax Planning and Advisory Consultation',
                                'VAT and GST Compliance Consultation',
                                'Web Development Services',
                                'Mobile App Development Services',
                                'AI/ML Solutions',
                                'Graphics Design Services',
                                'Digital Marketing Services',
                                'Other',
                            ].map((option, idx) => (
                                <option key={idx} value={option} className="bg-[#241C15]">
                                    {option}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Additional Message</label>
                        <textarea name="message" rows={4} className="w-full bg-[#F6F6F4]/5 border border-[#F6F6F4]/20 rounded-lg px-4 py-3 text-[#F6F6F4] focus:border-[#FFE01B] focus:outline-none transition-colors resize-none" placeholder="Tell us about your business goals..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}></textarea>
                    </div>
                    <button
                        type="submit"
                        disabled={!formData.name || !formData.email || !formData.service}
                        className="w-full bg-[#FFE01B] text-[#241C15] py-4 rounded-lg font-semibold hover:bg-[#FFE01B]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        onClick={handleFormSubmit}
                    >
                        Book Consultation
                    </button>
                </div>
            </div>
        </form>
    )
}

export default BookForm