import React from "react";

const Hero = () => {
  return (
    <section
      className="relative w-full h-[80vh] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/hero.jpg')", // तुमची नेट background image इथे येते
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight drop-shadow-lg">
          GuruKrupa Bird Netting Services
        </h1>

        <p className="text-lg md:text-xl text-white mt-3 drop-shadow-lg">
          Pune's Trusted Safety Net Installation Experts
        </p>

        <div className="flex flex-wrap gap-3 justify-center mt-6">
          <span className="px-4 py-2 bg-white/90 rounded-lg font-medium text-sm">
            Balcony Net
          </span>
          <span className="px-4 py-2 bg-white/90 rounded-lg font-medium text-sm">
            Window Net
          </span>
          <span className="px-4 py-2 bg-white/90 rounded-lg font-medium text-sm">
            Pigeon Net
          </span>
          <span className="px-4 py-2 bg-white/90 rounded-lg font-medium text-sm">
            Invisible Grill
          </span>
          <span className="px-4 py-2 bg-white/90 rounded-lg font-medium text-sm">
            Sports Net
          </span>
        </div>

        <div className="flex flex-col md:flex-row gap-4 justify-center mt-8">
          <a
            href="tel:7798857558"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl text-lg font-semibold shadow-lg"
          >
            📞 Call Now: 7798857558
          </a>

          <a
            href="https://wa.me/7798857558"
            className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-xl text-lg font-semibold shadow-lg"
          >
            💬 WhatsApp
          </a>
        </div>

        <p className="text-white/90 mt-4 text-sm">
          Available 9 AM – 9 PM | Location: Alandi, Pune
        </p>
      </div>
    </section>
  );
};

export default Hero;
