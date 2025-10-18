import React from "react";
import { FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";
import Layers from "../assets/Layers.png";
import Ring from "../assets/Ring.png";
import circooles from "../assets/circooles.png";
import Hourglass from "../assets/Hourglass.png";
import smallcredit from "../assets/Small_Transactions.png"
import alltrafic from "../assets/alltrafic.png";
import illustration from "../assets/Illustration.png";
import earnings from "../assets/Earnings.png";
import graph from "../assets/Graph.png";
import command from '../assets/commad.png'
import webdashboard from '../assets/WebDashboard Illustration.png'

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white pt-20 pb-24 px-6 md:px-20 text-center relative overflow-hidden">
     
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 leading-tight">
          Advanced analytics to grow your business
        </h1>
        <p className="text-gray-200 mb-8 text-sm md:text-base leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Diam ut id
          nisl tellus rhoncus, imperdiet.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-2 rounded-md font-semibold shadow-lg hover:opacity-90 transition">
            Start Now
          </button>
          <button className="border border-white px-6 py-2 rounded-md hover:bg-white hover:text-blue-700 transition">
            Trial →
          </button>
        </div>
      </div>

      
      <div className="mt-16 flex justify-center">
        <div className="bg-white text-gray-800 rounded-2xl shadow-2xl w-full max-w-3xl p-4 sm:p-6">
 
          <input
            type="text"
            placeholder="www.saas.com/users"
            className="w-full bg-gray-100 rounded-md px-4 py-2 text-sm mb-6 outline-none"
          />

          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center font-semibold">
            <div className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center">
              <img src={alltrafic} alt="All Traffic" className="h-10 w-10 mb-2" />
              <p className="text-gray-500 text-sm">All Traffic</p>
              <h3 className="text-xl font-bold">574.34k</h3>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center">
              <img src={illustration} alt="Spent this month" className="h-10 w-10 mb-2" />
              <p className="text-gray-500 text-sm">Spent this month</p>
              <h3 className="text-xl font-bold">$682.5</h3>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-4 flex flex-col items-center">
              <img src={earnings} alt="Earnings" className="h-10 w-10 mb-2" />
              <p className="text-gray-500 text-sm">Earnings</p>
              <h3 className="text-xl font-bold">$350.40</h3>
            </div>
          </div>

         
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          
            <div >
              <img src={smallcredit} alt="" />
             
            </div>

           
            <div className="bg-white rounded-xl shadow-lg p-4">
              <p className="text-gray-500 text-sm">This month earnings</p>
              <h2 className="text-2xl font-bold text-gray-800">$801.5</h2>
              <p className="text-green-500 text-sm">+2.45%</p>
              <div className="h-28 mt-4 bg-gradient-to-t from-blue-100 to-white rounded-lg flex justify-center items-center">
                <img src={graph} alt="Earnings Graph" className="w-40 sm:w-52" />
              </div>
            </div>
          </div>
        </div>
      </div>


     <div className="mt-16 flex justify-center gap-8 flex-wrap items-center text-gray-300 text-sm">
  <div className="flex flex-col items-center hover:text-white transition">
    <img src={Layers} alt="Layers" className="h-8 mb-2 opacity-70 hover:opacity-100 transition" />
    <p>Layers</p>
  </div>
  <div className="flex flex-col items-center hover:text-white transition">
    <img src={Ring} alt="Quotient" className="h-8 mb-2 opacity-70 hover:opacity-100 transition" />
    <p>Quotient</p>
  </div>
  <div className="flex flex-col items-center hover:text-white transition">
    <img src={circooles} alt="Circooles" className="h-8 mb-2 opacity-70 hover:opacity-100 transition" />
    <p>Circooles</p>
  </div>
  <div className="flex flex-col items-center hover:text-white transition">
    <img src={Hourglass} alt="Hourglass" className="h-8 mb-2 opacity-70 hover:opacity-100 transition" />
    <p>Hourglass</p>
  </div>

 
  <div className="hidden sm:flex flex-col items-center hover:text-white transition">
    <img src={command} alt="Command +R" className="h-8 mb-2 opacity-70 hover:opacity-100 transition" />
    <p>Command +R</p>
  </div>
</div>

    </section>
  );
};

export default Hero;
