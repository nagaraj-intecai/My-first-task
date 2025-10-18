import React from 'react'
import fb from '../assets/fb.png'
import twit from '../assets/twit.png'
import google from '../assets/google.png'

const Page3 = () => {
  return (
    <div className="bg-gradient-to-r from-[#0D47A1] to-[#1976D2] text-white py-24 px-6 md:px-20 relative overflow-hidden skew-y-[-2deg]">
     
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D47A1] to-[#1976D2] -z-10"></div>


      <div className="text-center mb-16 skew-y-[2deg]">
        <h1 className="text-3xl md:text-4xl font-bold">
          Integrated with Social Media
        </h1>
      </div>

      <div className="grid md:grid-cols-3 gap-8 justify-center skew-y-[2deg]">
     
        <div className="bg-white text-center rounded-xl p-8 shadow-lg transition-transform transform hover:-translate-y-2">
          <div className="flex justify-center mb-4">
            <img src={fb} alt="Facebook" className="w-12 h-12" />
          </div>
          <h2 className="text-[#1877F2] font-bold text-xl mb-2">Facebook</h2>
          <p className="text-gray-500 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis risus dui faucibus eu.
          </p>
          <button className="bg-gradient-to-r from-[#9C27B0] to-[#BA68C8] text-white px-6 py-2 rounded-lg font-medium transition-all hover:opacity-90">
            Learn More
          </button>
        </div>

       
        <div className="bg-white text-center rounded-xl p-8 shadow-lg transition-transform transform hover:-translate-y-2">
          <div className="flex justify-center mb-4">
            <img src={twit} alt="Twitter" className="w-12 h-12" />
          </div>
          <h2 className="text-[#1DA1F2] font-bold text-xl mb-2">Twitter</h2>
          <p className="text-gray-500 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis risus dui faucibus eu.
          </p>
          <button className="bg-gradient-to-r from-[#9C27B0] to-[#BA68C8] text-white px-6 py-2 rounded-lg font-medium transition-all hover:opacity-90">
            Learn More
          </button>
        </div>

        
        <div className="bg-white text-center rounded-xl p-8 shadow-lg transition-transform transform hover:-translate-y-2">
          <div className="flex justify-center mb-4">
            <img src={google} alt="Google" className="w-12 h-12" />
          </div>
          <h2 className="text-[#EA4335] font-bold text-xl mb-2">Google</h2>
          <p className="text-gray-500 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis risus dui faucibus eu.
          </p>
          <button className="bg-gradient-to-r from-[#9C27B0] to-[#BA68C8] text-white px-6 py-2 rounded-lg font-medium transition-all hover:opacity-90">
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}

export default Page3
