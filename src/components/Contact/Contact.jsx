import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FiArrowRight, FiGlobe, FiMail, FiMapPin, FiMessageSquare, FiPhone } from "react-icons/fi";
import { MdLocationOn } from "react-icons/md"
import { HiMailOpen } from "react-icons/hi";
import { contactFormFields } from "../../assets/dummydata";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    dish: "",
    query: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

    toast.success("Your query has been submitted successfully!", {
      style: {
        border: "2px solid #f59e0b",
        padding: "16px",
        color: "#fff",
        background: "rgba(0,0,0,0.8)",
        backdropFilter: "blur(10px)",
      },
      iconTheme: {
        primary: "#f59e0b",
        secondary: "#fff",
      },
    });

    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      dish: "",
      query: "",
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-orange-900 via-yellow-900 to-gray-900 animate-gradient-x py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 font-[Poppins] relative overflow-hidden">
      <Toaster
        position="top-center"
        reverseOrder={false}
        toastOptions={{ duration: 4000 }}
      />

      {/* ADDITIONAL DECORATIVE ELEMENTS */}
      <div className="absolute top-20 left-10 w-24 h-24 bg-orange-500/20 rounded-full animate-float" />
      <div className="absolute bottom-40 right-20 w-16 h-16 bg-amber-500/20 rounded-full animate-float-delayed" />

      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-8 animate-fade-in-down">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-300">
            Connect With Us
          </span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* CONTACT INFO SECTION */}
          <div className="space-y-6">
            <a
              href="https://maps.app.goo.gl/LrfVr78T6gWM3Hwv8"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div className=" relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] animate-card-float border-3 border-yellow-400 hover:border-yellow-300 group ">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl " />
                <div className="flex items-center mb-4 relative z-10">
                  <div className="p-3 bg-gradient-to-br from-yellow-500/30 to-yellow-700/30 rounded-xl">
                    <FiMapPin className="text-yellow-400 text-2xl animate-pulse" />
                  </div>
                  <h3 className="ml-4 text-yellow-100 text-xl font-semibold">
                    Our Location
                  </h3>
                </div>

                <div className="pl-12 relative z-10">
                  <p className="text-yellow-100 flex items-center font-light text-lg cursor-pointer">
                    <MdLocationOn className=" text-amber-400 text-xl mr-2 cursor-pointer" />
                    TU Meiktila
                  </p>
                </div>
              </div>
            </a>

            <a href="tel:+959773518829" className="block">
              <div className=" relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] animate-card-float border-3 border-amber-400 hover:border-amber-300 group ">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl " />
                <div className="flex items-center mb-4 relative z-10">
                  <div className="p-3 bg-gradient-to-br from-amber-500/10 to-transparent rounded-xl">
                    <FiPhone className="text-amber-400 text-2xl animate-pulse" />
                  </div>
                  <h3 className="ml-4 text-amber-100 text-xl font-semibold">
                    Contact Number
                  </h3>
                </div>

                <div className="pl-12 relative z-10">
                  <p className="text-amber-100 flex items-center font-light text-lg">
                    <FiGlobe className=" text-amber-400 text-xl mr-2 cursor-pointer" />
                    +95 9773518829
                  </p>
                </div>
              </div>
            </a>

            <a href="mailto:maysusan003@gmail.com" className="block">
              <div className=" relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:scale-[1.02] animate-card-float border-3 border-amber-400 hover:border-amber-300 group ">
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl " />
                <div className="flex items-center mb-4 relative z-10">
                  <div className="p-3 bg-gradient-to-br from-amber-500/30 to-amber-700/30 rounded-xl">
                    <FiMail className="text-amber-400 text-2xl animate-pulse" />
                  </div>
                  <h3 className="ml-4 text-amber-100 text-xl font-semibold">
                    Email Address
                  </h3>
                </div>

                <div className="pl-12 relative z-10">
                  <p className="text-amber-100 font-light text-lg cursor-pointer flex items-center">
                    <HiMailOpen className="text-amber-400 text-xl mr-2 cursor-pointer"/>
                    maysusan003@gmail.com
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* CONTACT FORM */}
          <div className="relative bg-white/5 backdrop-blur-lg rounded-2xl p-6 shadow-2xl animate-slide-in-right border-2 border-yellow-500/30 hover:border-yellow-500/50 transform-border duration-300">
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-yellow-500/30 rounded-full animate-ping-slow" />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {contactFormFields.map(
                ({ label, name, type, placeholder, pattern, Icon }) => (
                  <div key={name}>
                    <label className="text-yellow-100 text-sm font-medium mb-2">
                      {label}
                    </label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                        <Icon className="text-yellow-500 text-xl animate-pulse" />
                      </div>

                      <input
                        type={type}
                        value={formData[name]}
                        name={name}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-white/10 border-2 border-yellow-500/30 rounded-xl text-yellow-50 focus:ring-2 focus:ring-yellow-500 focus:border-transparent placeholder-yellow-200/50"
                        placeholder={placeholder}
                        pattern={pattern}
                        required
                      />
                    </div>
                  </div>
                )
              )}
              <div>
                <label className="block text-yellow-100 text-sm font-medium mb-2">
                  Send us a message
                </label>

                <div className="relative">
                  <div className="absolute left-3 top-4">
                    <FiMessageSquare className="text-yellow-500 text-xl animate-pulse" />
                  </div>

                  <textarea
                    rows="4"
                    name="query"
                    value={formData.query}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-white/10 border-2 border-yellow-500/30 rounded-xl text-yellow-50 focus:ring-2 focus:ring-yellow-500 focus:border-transparent placeholder-yellow-200/50"
                    placeholder="Type your message here..."
                    required
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-yellow-500/20 flex items-center justify-center space-x-2 group"
              >
                <span>Place Order</span>
                <FiArrowRight className=" w-5 h-5 group-hover:translate-x-1 transition-transform"/>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
