"use client";

export default function Footer() {
  return (
    <footer className="bg-[#F3F4F6] py-16">
      <div className="w-[96%] mx-auto rounded-2xl border border-gray-200 p-8 bg-white flex flex-col gap-6 text-left items-start">
        <p className="text-gray-600 text-sm max-w-md">
          Transform your 2D images into interactive 3D models effortlessly. Explore, visualize, and bring your creations to life in three dimensions with our cutting-edge technology.
        </p>
        <div className="flex gap-6 text-black text-sm flex-wrap">
          <a href="#" className="hover:text-[#62C336] transition-colors">Twitter (X)</a>
          <a href="#" className="hover:text-[#62C336] transition-colors">Website</a>
          <a href="#" className="hover:text-[#62C336] transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-[#62C336] transition-colors">Email</a>
        </div>
        <div className="flex text-gray-500 text-sm flex-wrap">
          <p>Created by Albert in VS Code</p>
        </div>
      </div>
    </footer>
  );
}
