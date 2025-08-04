"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const CTA = () => {
  return (
    <>
      {/* <!-- ===== CTA Start ===== --> */}
      <section className="overflow-hidden px-4 py-10 md:px-8 lg:py-20 xl:py-20 2xl:px-0 bg-[linear-gradient(to_right,rgb(255_224_27/_0.1),rgb(255_118_77/_0.1),rgb(0_195_158/_0.1))]">
        <div className="mx-auto max-w-c-1390 rounded-lg  px-7.5 py-12.5 md:px-12.5 xl:px-17.5 xl:py-0">
          <div className="flex flex-col flex-wrap gap-8 md:flex-nowrap md:items-center md:justify-between md:gap-0">
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  x: -20,
                },

                visible: {
                  opacity: 1,
                  x: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_left md:w-[70%] lg:w-1/2 text-center"
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black dark:text-white">Ready to Launch Your Business?</h2>
              <p className="text-xl mb-12 max-w-2xl mx-auto text-black dark:text-[#F6F6F4]/70">Join thousands of entrepreneurs who have successfully launched their companies with our expert guidance</p>
            </motion.div>
            <motion.div
              variants={{
                hidden: {
                  opacity: 0,
                  x: 20,
                },

                visible: {
                  opacity: 1,
                  x: 0,
                },
              }}
              initial="hidden"
              whileInView="visible"
              transition={{ duration: 1, delay: 0.1 }}
              viewport={{ once: true }}
              className="animate_right"
            >
              <div className="flex items-center justify-center">
                <a
                  href="/auth/signup"
                  className="flex items-center justify-center rounded-full bg-primary px-7.5 py-2.5 text-regular text-black duration-300 ease-in-out hover:bg-primaryho"
                >
                  Book a Free Call
                
                  <Image
                    width={20}
                    height={20}
                    src="/images/icon/icon-arrow-light.svg"
                    alt="Arrow"
                    className="dark:block ms-2"
                  />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* <!-- ===== CTA End ===== --> */}
    </>
  );
};

export default CTA;
