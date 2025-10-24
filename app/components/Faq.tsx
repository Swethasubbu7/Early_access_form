"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const faqs = [
  { q: "How does the 2D to 3D conversion work?", a: "Our AI-powered technology analyzes your 2D images and automatically generates realistic 3D models with proper depth, lighting, and textures using advanced neural networks." },
  { q: "What image formats do you support?", a: "We support JPG, PNG, WEBP, and HEIC formats. For best results, use high-resolution images with good lighting and clear subject matter." },
  { q: "Is there a limit to how many models I can create?", a: "Early access users get 50 free conversions per month. Additional conversions can be purchased through our credit system." },
  { q: "How long does the conversion process take?", a: "Most conversions are completed within 2–5 minutes. Complex images or high-poly models may take up to 15 minutes." },
  { q: "Can I export my 3D models to other software?", a: "Yes! Export your models in OBJ, FBX, GLTF, or STL formats for use in Blender, Unity, Unreal Engine, and other 3D applications." },
  { q: "Do you offer commercial licensing?", a: "All models created during early access can be used commercially. We'll introduce different licensing tiers upon public launch." },
  { q: "What kind of support do you provide?", a: "We offer dedicated email support, comprehensive documentation, video tutorials, and a community Discord for all early access users." },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleFAQ = (index: number) =>
    setOpenIndex(openIndex === index ? null : index);

  return (
    <section className="w-[96%] mx-auto bg-[#F5F5F5] py-20 mt-8 rounded-2xl">
      <div className="flex flex-col lg:flex-row gap-16">
       <div className="lg:w-2/5 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[#152117] mb-4 leading-tight">
              Got questions?
            </h2>
            <p className="text-4xl md:text-5xl font-bold text-[#152117] mb-4 leading-tight">
              We have got answers.
            </p>
            <p className="text-base text-gray-600 mb-8 leading-relaxed">
              Still got questions? Feel free to reach out to our support team.
            </p>
            <button className="bg-[#62C336] text-white font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-opacity shadow-md text-sm md:text-base">
              Get in touch
            </button>
          </motion.div>
        </div>
       <div className="lg:w-3/5 flex flex-col space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-4 cursor-pointer shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              onClick={() => toggleFAQ(i)}
            >
              <div className="flex justify-between items-start gap-3">
                <h3 className="font-medium text-[#141815] text-sm md:text-base flex-1 leading-snug">
                  {faq.q}
                </h3>
                <motion.svg
                  className={`w-4 h-4 text-[#000000] transform transition-transform duration-300 flex-shrink-0 mt-1 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 9l-7 7-7-7"
                  />
                </motion.svg>
              </div>

              {openIndex === i && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.3 }}
                  className="mt-2 text-gray-600 text-xs md:text-sm leading-relaxed"
                >
                  {faq.a}
                </motion.p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
