"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative hero-bg-squares w-full py-12">
      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h1 className="text-3xl md:text-5xl font-bold text-[#152117] mb-4 leading-tight">
            Get Early Access<br />
            <span className="text-[#152117]">to 3D</span>
          </h1>
          <p className="text-sm md:text-base text-gray-600 leading-relaxed">
            We are building something simple, powerful, and truly helpful for your 3D ideas. 3DApp is currently in private beta – and you are invited to be part of it.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
