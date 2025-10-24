"use client";
import { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";

export default function EarlyAccessForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    role: "",
    useCase: "",
  });
  
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  return (
    <section id="early-access-form" className="flex justify-center scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white rounded-2xl p-8 border border-gray-200 shadow-md"
      >
        <h2 className="text-2xl font-bold mb-6 text-[#152117] text-center">
          Request Early Access
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45ad15] focus:border-[#45ad15] outline-none text-sm bg-white text-black placeholder-gray-600"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45ad15] focus:border-[#45ad15] outline-none text-sm bg-white text-black placeholder-gray-600"
          />
          <input
            type="text"
            name="organization"
            placeholder="Organization / Company"
            value={formData.organization}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45ad15] focus:border-[#45ad15] outline-none text-sm bg-white text-black placeholder-gray-600"
          />
          <div className="relative w-full">
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45ad15] focus:border-[#45ad15] outline-none text-sm bg-white appearance-none ${
                formData.role === "" ? "text-gray-600" : "text-black"
              }`}
            >
              <option value="" disabled>
                Select your role
              </option>
              <option value="Founder">Founder</option>
              <option value="3D Artist">3D Artist</option>
              <option value="VFX Developer">VFX Artist</option>
              <option value="ARVR Developer">ARVR Developer</option>
              <option value="VR Developer">VR Developer</option>
              <option value="Other">Other</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
              <svg
                className="w-4 h-4 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>
          <textarea
            name="useCase"
            placeholder="How will you use Image → 3D?"
            value={formData.useCase}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#45ad15] focus:border-[#45ad15] outline-none resize-none text-sm bg-white text-black placeholder-gray-600"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full py-3 bg-[#45ad15] text-white font-medium rounded-lg hover:opacity-90 transition-opacity"
          >
            Request Access
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
}
