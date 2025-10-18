import React from "react";
import layer from "../assets/layer.png";
import reportautomation from "../assets/reportautomation.png";
import fullyintegration from "../assets/fulluintegration.png";
import advancedanalytics from "../assets/advancedanalytics.png";
import globalstatics from "../assets/globalstatics.png";

const Page1 = () => {
  return (
    <section className="bg-gradient-to-b from-blue-900 to-indigo-900 text-white py-20 px-6 md:px-16 relative overflow-hidden">

      <h1 className="text-3xl md:text-4xl font-bold text-center mb-16 leading-snug">
        We optimize marketing for <br /> business continuity .
      </h1>

      
      <div className="hidden md:grid grid-cols-3 gap-20 items-center relative">
                                                                                                                
        <div className="space-y-12 text-right">
          <div className="flex justify-start items-center gap-4">
            <img src={layer} alt="Accurate Data Science" className="h-12 w-12" />
            <div className="text-right">
               
              <h3 className="text-blue-400 font-semibold text-lg">
                Accurate Data Science
              </h3>
              <p className="text-gray-300 text-sm">
                Cum sociis natoque penatibus et magnis dis parturient
              </p>
            </div>
           
          </div>

          <div className="flex justify-start items-center gap-4">
            <div className="grid">
              <img src={reportautomation} alt="Report Automation" className="h-12 w-12 ml-0" />
            </div>
            
            <div className="text-right">
             
              <h3 className="text-blue-400 font-semibold text-lg">
                Report Automation
              </h3>
              <p className="text-gray-300 text-sm">
                Montes, nascetur ridiculus mus. Donec quam felis
              </p>
            </div>
            
          </div>
        </div>

        
        <div className="flex justify-center">
          <img
            src={globalstatics}
            alt="Global Statistic"
            className="w-[320px] md:w-[420px] drop-shadow-[0_0_35px_rgba(100,149,237,0.6)]"
          />
        </div>

        
        <div className="space-y-12 text-left">
          <div className="flex items-center gap-4">
            <img src={fullyintegration} alt="Fully Integrations" className="h-12 w-12" />
            <div>
              <h3 className="text-blue-400 font-semibold text-lg">
                Fully Integrations
              </h3>
              <p className="text-gray-300 text-sm">
                Cum sociis natoque penatibus et magnis dis parturient
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <img src={advancedanalytics} alt="Advanced Analytics" className="h-12 w-12" />
            <div>
              <h3 className="text-blue-400 font-semibold text-lg">
                Advanced Analytics
              </h3>
              <p className="text-gray-300 text-sm">
                Montes, nascetur ridiculus mus. Donec quam felis
              </p>
            </div>
          </div>
        </div>
      </div>

    
      <div className="flex flex-col items-center gap-12 md:hidden mt-10">
        <div className="text-center">
          <img src={layer} alt="Accurate Data Science" className="h-16 w-16 mx-auto mb-3" />
          <h3 className="text-blue-400 font-semibold text-lg">Accurate Data Science</h3>
          <p className="text-gray-300 text-sm">
            Cum sociis natoque penatibus et magnis dis parturient
          </p>
        </div>

        <div className="text-center">
          <img src={reportautomation} alt="Report Automation" className="h-16 w-16 mx-auto mb-3" />
          <h3 className="text-blue-400 font-semibold text-lg">Report Automation</h3>
          <p className="text-gray-300 text-sm">
            Montes, nascetur ridiculus mus. Donec quam felis
          </p>
        </div>

        <div className="text-center">
          <img src={fullyintegration} alt="Fully Integrations" className="h-16 w-16 mx-auto mb-3" />
          <h3 className="text-blue-400 font-semibold text-lg">Fully Integrations</h3>
          <p className="text-gray-300 text-sm">
            Cum sociis natoque penatibus et magnis dis parturient
          </p>
        </div>

        <div className="text-center">
          <img src={advancedanalytics} alt="Advanced Analytics" className="h-16 w-16 mx-auto mb-3" />
          <h3 className="text-blue-400 font-semibold text-lg">Advanced Analytics</h3>
          <p className="text-gray-300 text-sm">
            Montes, nascetur ridiculus mus. Donec quam felis
          </p>
        </div>
      </div>

      <div className="flex justify-center mt-16">
        <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3 rounded-md font-semibold text-white hover:opacity-90 transition">
          Learn More
        </button>
      </div>
    </section>
  );
};

export default Page1;
