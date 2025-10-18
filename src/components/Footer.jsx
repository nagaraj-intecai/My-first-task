import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaGoogle,
  FaLinkedinIn,
  FaGlobe,
} from "react-icons/fa";

const Footer = () => {
  return (
    <div className="bg-[#E8F0FE] pt-20">
   
      <div className="text-center mb-16 px-6">
        <h1 className="text-2xl md:text-4xl font-bold text-[#1A237E] mb-4">
          Let’s start growing your business
        </h1>
        <p className="text-gray-600 max-w-md mx-auto mb-8 text-sm md:text-base">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Diam ut id
          nisl tellus rhoncus, imperdiet.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-gradient-to-r from-[#6A5BFF] to-[#A060FF] text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
            Register Now
          </button>
          <button className="border-2 border-[#6A5BFF] text-[#6A5BFF] px-8 py-3 rounded-lg font-semibold hover:bg-[#e8defe] transition">
            Contact Us
          </button>
        </div>
      </div>

    
      <div className="bg-gradient-to-r from-[#1A237E] to-[#0D47A1] text-white py-16 px-8 md:px-20 rounded-t-3xl">
     
        <div className="text-center md:text-left mb-10">
          <h2 className="text-2xl font-bold mb-3">Saasly</h2>
          <p className="text-gray-300 text-sm max-w-sm mx-auto md:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Diam ut id
            nisl tellus rhoncus, imperdiet.
          </p>
         
          <div className="flex justify-center md:justify-start gap-4 mt-6">
            {[FaGlobe, FaFacebookF, FaTwitter, FaGoogle, FaLinkedinIn].map(
              (Icon, i) => (
                <div
                  key={i}
                  className="bg-white/10 p-2 rounded-md hover:bg-white/20 transition cursor-pointer"
                >
                  <Icon size={18} />
                </div>
              )
            )}
          </div>
        </div>

        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 text-sm">
          
          <div>
            <h3 className="font-semibold mb-3 text-white">Pages</h3>
            <ul className="space-y-1 text-gray-300">
              <li>Home V1</li>
              <li>Home V2</li>
              <li>Home V3</li>
              <li>About V1</li>
              <li>About V2</li>
              <li>Blog V1</li>
              <li>Blog V2</li>
              <li>Blog Detail</li>
              <li>Job V1</li>
              <li>Job V2</li>
              <li>Job Detail</li>
              <li>Pricing V1</li>
              <li className="text-[#42A5F5] font-semibold">Pricing V2</li>
              <li>Help Center V1</li>
            </ul>
          </div>

   
          <div>
            <h3 className="font-semibold mb-3 text-white">More Pages</h3>
            <ul className="space-y-1 text-gray-300">
              <li>Help Center V2</li>
              <li>FAQ V1</li>
              <li>FAQ V2</li>
              <li>FAQ Detail</li>
              <li>Contact V1</li>
              <li>Contact V2</li>
              <li>Checkout</li>
            </ul>
          </div>

          
          <div className="col-span-2 sm:col-span-1">
            <h3 className="font-semibold mb-3 text-white">Utility Pages</h3>
            <ul className="space-y-1 text-gray-300">
              <li>Sign In</li>
              <li>Sign Up</li>
              <li>Forgot Password</li>
              <li>Reset Password</li>
              <li>Email Confirmation</li>
              <li>404 Page</li>
              <li>Coming Soon</li>
              <li>Style Guide</li>
            </ul>
          </div>
        </div>

       
        <div className="border-t border-white/20 mt-10 pt-6 text-center text-gray-300 text-xs sm:text-sm">
          Copyright © Stairs | Designed by{" "}
          <span className="text-blue-300">Design Mate</span> – Powered by{" "}
          <span className="text-blue-300">Webflow</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;


