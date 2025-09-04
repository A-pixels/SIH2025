import React from 'react';
import { TrendingDown, Users, MapPin } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="pt-20 pb-16 bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium">
                <MapPin className="h-4 w-4" />
                <span>5,260 DWLR Stations Nationwide</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Real-Time 
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-600">
                  Groundwater
                </span>
                Monitoring
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Leveraging advanced DWLR technology to monitor India's groundwater resources in real-time, 
                enabling data-driven decisions for sustainable water management across 3.3 million square kilometers.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1">
                Explore Dashboard
              </button>
              <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-200">
                View Documentation
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">5,260</div>
                <div className="text-sm text-gray-600 mt-1">DWLR Stations</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600">16%</div>
                <div className="text-sm text-gray-600 mt-1">Global Population</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-emerald-600">4%</div>
                <div className="text-sm text-gray-600 mt-1">Freshwater Resources</div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-900">Live Water Levels</h3>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-gray-600">Live</span>
                  </div>
                </div>

                {/* Mock Data Visualization */}
                <div className="space-y-4">
                  {[
                    { location: 'Punjab - Station 001', level: 85, trend: 'up' },
                    { location: 'Gujarat - Station 142', level: 67, trend: 'down' },
                    { location: 'Tamil Nadu - Station 089', level: 72, trend: 'up' },
                    { location: 'Rajasthan - Station 234', level: 45, trend: 'stable' }
                  ].map((station, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{station.location}</div>
                        <div className="text-sm text-gray-600">Water Level: {station.level}%</div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className={`w-12 h-2 rounded-full ${
                          station.level > 70 ? 'bg-green-500' : 
                          station.level > 50 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}>
                          <div 
                            className="h-full bg-white rounded-full transition-all duration-500"
                            style={{ width: `${100 - station.level}%` }}
                          />
                        </div>
                        <TrendingDown className={`h-4 w-4 ${
                          station.trend === 'up' ? 'text-green-500 transform rotate-180' :
                          station.trend === 'down' ? 'text-red-500' : 'text-gray-400'
                        }`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-br from-blue-600 to-teal-600 text-white p-6 rounded-xl shadow-lg">
              <Users className="h-8 w-8 mb-2" />
              <div className="text-2xl font-bold">24/7</div>
              <div className="text-sm opacity-90">Monitoring</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;