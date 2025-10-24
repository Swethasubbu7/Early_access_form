"use client";

export default function Navbar() {
  const handleScroll = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const section = document.getElementById("early-access-form");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="w-[96%] mx-auto bg-white py-2 px-6 md:px-8 lg:px-10 shadow-sm rounded-2xl mt-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#45ad15] rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-sm">3D</span>
          </div>
          <span className="font-bold text-lg text-[#152117]">3DApp</span>
        </div>
        <button
          onClick={handleScroll}
          className="bg-[#45ad15] text-white text-sm font-semibold px-8 py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-md"
        >
          Early Access
        </button>
      </div>
    </nav>
  );
}
