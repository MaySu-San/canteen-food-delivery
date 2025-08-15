import React, { useState } from "react";
import { FaRegEnvelope } from "react-icons/fa";
import { BiChevronRight } from "react-icons/bi";
import { socialIcons } from "../../assets/dummydata";

const navItems = [
  { name: "Home", link: "/" },
  { name: "Menu", link: "/menu" },
  { name: "About Us", link: "/about" },
  { name: "Contact", link: "/contact" },
];

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`All set! We’ll send tasty updates to ${email}`);

    setEmail("");
  };
  return (
    <footer className="bg-[#2A211C] text-yellow-100 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className=" max-w-7xl mx-auto relative z-10">
        <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
          {/* LEFT COLUMN */}

          <div className=" space-y-6">
            <h2 className=" text-4xl sm:text-5xl md:text-5xl font-bold font-[sacramento] text-yellow-400 animate-pulse">
              NomNom-Now
            </h2>
            <p className="text-yellow-200/90 text-sm font-[sacramento] italic">
              Where great taste meets fast delivery.
              <br />
              Crafted with love, served to your door.
            </p>

            <form onSubmit={handleSubmit} className="relative mt-4 group">
              <div className="flex items-center gap-2 mb-2">
                <FaRegEnvelope className="text-yellow-400 animate-pulse" />
                <span className=" font-bold text-yellow-400 ">
                  Get Special Offers.
                </span>
              </div>
              <div className=" relative">
                <input
                  type="email"
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className=" w-full px-4 py-2.5 rounded-lg bg-yellow-50/5 border-2 border-yellow-400/30 focus:outline-none focus:border-yellow-400 focus:ring-4
                            focus:ring-yellow-400/20 transition-all duration-300 placeholder-yellow-200/50 pr-24"
                  required
                />

                <button
                  type="submit"
                  className=" absolute right-1 top-1 bg-gradient-to-br from-yellow-300 via-orange-500 to-yellow-600 text-white px-4 py-2 rounded-full
                            flex items-center gap-1.5 shadow-lg hover:shadow-yellow-400/30 overflow-hidden transition-all  duration-500"
                >
                  <span className=" font-bold text-sm tracking-wide transition-transform duration-300 group-hover:-translate-x-1">
                    Join Now
                  </span>
                  <BiChevronRight className=" text-xl transition-transform duration-300  group-hover:animate-spin flex-shrink-0" />
                  <span
                    className=" absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-yellow-50/30 to-transparent group-hover:translate-x-full transition-transform
                    duration-700"
                  />
                </button>
              </div>
            </form>
          </div>

          {/* MIDDLE COLUMN */}

          <div className=" flex justify-center">
            <div className=" space-y-4">
              <h3 className=" text-xl font-semibold mb-4 border-l-4 border-yellow-400 pl-3 font-[merriweather] italic text-yellow-300">
                Navigation
              </h3>

              <ul className=" space-y-3">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.link}
                      className=" flex items-center hover:text-yellow-400 transition-all group font-[lora] hover:pl-2"
                    >
                      <BiChevronRight className=" mr-2 text-yellow-400 group-hover:animate-bounce" />
                      <span className=" hover:italic">{item.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN */}

          <div className=" flex justify-center md:justify-end">
            <div className=" space-y-4">
              <h3 className=" text-xl font-semibold mb-4 border-l-4 border-yellow-400 pl-3 font-[merriweather] italic text-yellow-300">
                Social Connect
              </h3>

              <div className=" flex space-x-4">
                {socialIcons.map(({ icon: Icon, link, color, label }, idx) => (
                  <a
                    target="_blank"
                    href={link}
                    key={idx}
                    className=" text-2xl bg-yellow-400/10 p-3 rounded-full hover:bg-yellow-400/20 hover:scale-110 transition-all duration-300 relative group"
                    style={{ color }}
                  >
                    <Icon className=" hover:scale-125 transition-transform" />

                    <span
                      className=" absolute -bottom-8 left-1/2 -translate-x-1/2 bg-yellow-400 text-black px-2 py-1 rounded text-xs font-bold opacity-0
                      group-hover:opacity-100 transition-opacity"
                    >
                      {label}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* BOTTOM SECTION */}

        <div
          className=" border-t border-yellow-800 pt-8 mt-8 text-center"
        >
          <p className="text-yellow-400 text-lg mb-2 font-[playfair]">
            &copy; 2025 NomNom-Now. All rights reserved.
          </p>

          <div className=" group inline-block">
            <a
              href="https://www.facebook.com/may.s.san.54943"
              target="_blank"
              className=" text-lg font-sacramento bg-gradient-to-r from-yellow-400 via-yellow-50 to-yellow-400 bg-clip-text text-transparent hover:text-purple-300 transition-all duration-500"
            >
              Designed by IV_IT_GP_III
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
