import React from 'react'
import digitalmarket from '../assets/digitalmarketing.png'
import technology from '../assets/technology.png'
import grow from '../assets/grow.png'

const Page4 = () => {
  return (
    <div className="bg-white py-20 px-6 md:px-16 text-center">
        
      <h1 className="text-3xl md:text-4xl font-bold text-[#1A237E] mb-12">
        Our article on <span className="text-[#0D47A1]">&nbsp;grow & tech</span>
      </h1>

     
      <div className="grid md:grid-cols-3 gap-10 justify-center">
      
        <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300">
          <div className="relative">
            <img src={digitalmarket} alt="Digital Marketing" className="w-full h-52 object-cover" />
            <span className="absolute top-3 left-3 bg-yellow-400 text-white text-xs font-semibold px-3 py-1 rounded-md">
              Marketing
            </span>
          </div>
          <div className="p-6 text-left">
            <h2 className="text-lg font-semibold text-[#1565C0] mb-2">
              Digital Marketing Strategy in 2021
            </h2>
            <p className="text-gray-500 text-sm">
              Etiam ultricies nisi vel augue. Curabitur ullamcorper ultrices nisi. Nam eget dui. Etiam rhoncus. Maecenas..
            </p>
          </div>
        </div>

        
        <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300">
          <div className="relative">
            <img src={technology} alt="Technology" className="w-full h-52 object-cover" />
            <span className="absolute top-3 left-3 bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-md">
              Technology
            </span>
          </div>
          <div className="p-6 text-left">
            <h2 className="text-lg font-semibold text-[#1565C0] mb-2">
              Best platform for business and productivity
            </h2>
            <p className="text-gray-500 text-sm">
              Etiam ultricies nisi vel augue. Curabitur ullamcorper ultrices nisi. Nam eget dui. Etiam rhoncus. Maecenas..
            </p>
          </div>
        </div>

        
        <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:-translate-y-2 transition-transform duration-300">
          <div className="relative">
            <img src={grow} alt="Grow" className="w-full h-52 object-cover" />
            <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-md">
              Grow
            </span>
          </div>
          <div className="p-6 text-left">
            <h2 className="text-lg font-semibold text-[#1565C0] mb-2">
              Social media can growth your business traffic
            </h2>
            <p className="text-gray-500 text-sm">
              Etiam ultricies nisi vel augue. Curabitur ullamcorper ultrices nisi. Nam eget dui. Etiam rhoncus. Maecenas..
            </p>
          </div>
        </div>
      </div>

      
      <div className="mt-12">
        <button className="bg-gradient-to-r from-[#9C27B0] to-[#BA68C8] text-white px-8 py-3 rounded-lg font-medium transition-all hover:opacity-90">
          Learn More
        </button>
      </div>
    </div>
  )
}

export default Page4
