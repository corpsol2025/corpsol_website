import BookForm from '@/components/BookForm/BookForm';
import React from 'react';

function Page() {
    return (
        <div className="pt-16 min-h-screen">
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">Book a Free Consultation</h1>
                    <p className="text-xl text-[#F6F6F4]/80">
                        Schedule a free 30-minute consultation with our business formation experts
                    </p>
                </div>
            </section>

            <section className="pb-20">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <BookForm />
                </div>
            </section>
        </div>
    );
}

export default Page;
