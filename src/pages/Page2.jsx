import React from 'react'
import creditbalance from '../assets/creditbalance.png'
import trafficgrowth from '../assets/trafficgrowth.png'
import salestrend from '../assets/salestrend.png'
import realtime from '../assets/realtime.png'
import multipleplatform from '../assets/multipleplatforms.png'
import safelysecurity from '../assets/safleysecurity.png'

const Page2 = () => {
  return (
    <div className="bg-[#0C0B2B] text-white py-20 px-6 md:px-20">
      
      <h1 className="text-center text-3xl md:text-4xl font-bold mb-16">
        We make it easy to track all <br /> data analytics
      </h1>

      
      <div className="flex flex-col md:flex-row items-center justify-between gap-12 mb-16">
     
        <div className="md:w-1/2">
          <div className="flex items-center mb-4">
            <img src={realtime} alt="icon" className="w-10 h-10 mr-3" />
            <h2 className="text-[#00AEEF] text-xl font-semibold">
              Real Time Data Analytics
            </h2>
          </div>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. 
            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
          </p>
          <button className="bg-[#9C27B0] hover:bg-[#AB47BC] text-white px-6 py-2 rounded-lg font-medium transition-all">
            Learn More
          </button>
        </div>

        <div className="md:w-1/2 flex justify-center">
          <img src={trafficgrowth} alt="Traffic Growth" className="w-full max-w-md rounded-2xl" />
        </div>
      </div>

      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 mb-16">

        <div className="md:w-1/2 flex justify-center">
          <img
            src={creditbalance}
            alt="Credit Balance"
            
          />
        </div>

        <div className="md:w-1/2">
          <div className="flex items-center mb-4">
            <img src={safelysecurity} alt="icon" className="w-10 h-10 mr-3" />
            <h2 className="text-[#00AEEF] text-xl font-semibold">Safely Security</h2>
          </div>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. 
            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
          </p>
          <button className="bg-[#9C27B0] hover:bg-[#AB47BC] text-white px-6 py-2 rounded-lg font-medium transition-all">
            Learn More
          </button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
      
        <div className="md:w-1/2 ">
          <div className="flex items-center mb-4">
            <img src={multipleplatform} alt="icon" className="w-10 h-10 mr-3" />
            <h2 className="text-[#00AEEF] text-xl font-semibold">Multiple Platform</h2>
          </div>
          <p className="text-gray-400 mb-6 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean commodo ligula eget dolor. 
            Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.
          </p>
          <button className="bg-[#9C27B0] hover:bg-[#AB47BC] text-white px-6 py-2 rounded-lg font-medium transition-all">
            Learn More
          </button>
        </div>

        
        <div className="md:w-1/2 flex justify-center">
          <img
            src={salestrend}
            alt="Sales Trend"
            
          />
        </div>
      </div>
    </div>
  )
}

export default Page2
