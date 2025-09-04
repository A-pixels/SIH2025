import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Minus, MapPin, Calendar, Filter } from 'lucide-react';

const Dashboard = () => {
  const [selectedState, setSelectedState] = useState('All States');
  const [timeRange, setTimeRange] = useState('Last 30 Days');

  const stationData = [
    { id: '001', state: 'Punjab', district: 'Ludhiana', level: 12.5, change: 2.3, trend: 'up', status: 'good' },
    { id: '142', state: 'Gujarat', district: 'Ahmedabad', level: 8.7, change: -1.2, trend: 'down', status: 'warning' },
    { id: '089', state: 'Tamil Nadu', district: 'Chennai', level: 15.2, change: 0.8, trend: 'up', status: 'good' },
    { id: '234', state: 'Rajasthan', district: 'Jaipur', level: 6.3, change: -0.5, trend: 'down', status: 'critical' },
    { id: '456', state: 'Karnataka', district: 'Bangalore', level: 11.8, change: 0.0, trend: 'stable', status: 'good' },
    { id: '789', state: 'Maharashtra', district: 'Mumbai', level: 9.4, change: 1.1, trend: 'up', status: 'warning' }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-red-500" />;
      default:
        return <Minus className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <section id="dashboard" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            DWLR Dashboard Preview
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Interactive monitoring dashboard providing real-time insights into groundwater 
            levels across India's extensive DWLR station network
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
          {/* Dashboard Header */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 border-b border-gray-200">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center space-x-4">
                <h3 className="text-2xl font-bold text-gray-900">Station Monitoring</h3>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Live Data
                </span>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <select 
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option>All States</option>
                  <option>Punjab</option>
                  <option>Gujarat</option>
                  <option>Tamil Nadu</option>
                  <option>Rajasthan</option>
                </select>
                
                <select 
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option>Last 30 Days</option>
                  <option>Last 7 Days</option>
                  <option>Last 24 Hours</option>
                  <option>Last Year</option>
                </select>
              </div>
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="p-6">
            {/* Summary Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-800">Active Stations</span>
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                </div>
                <div className="text-3xl font-bold text-blue-900">5,147</div>
                <div className="text-sm text-blue-700">98.2% operational</div>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-green-800">Normal Levels</span>
                  <TrendingUp className="h-4 w-4 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-green-900">3,421</div>
                <div className="text-sm text-green-700">66.4% of stations</div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-xl border border-yellow-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-yellow-800">Warning Levels</span>
                  <TrendingDown className="h-4 w-4 text-yellow-600" />
                </div>
                <div className="text-3xl font-bold text-yellow-900">1,342</div>
                <div className="text-sm text-yellow-700">26.1% of stations</div>
              </div>

              <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl border border-red-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-red-800">Critical Levels</span>
                  <TrendingDown className="h-4 w-4 text-red-600" />
                </div>
                <div className="text-3xl font-bold text-red-900">384</div>
                <div className="text-sm text-red-700">7.5% of stations</div>
              </div>
            </div>

            {/* Station List */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-gray-900 flex items-center">
                <MapPin className="h-5 w-5 text-gray-600 mr-2" />
                Station Status Overview
              </h4>
              
              <div className="grid gap-4">
                {stationData.map((station) => (
                  <div key={station.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-xl border border-gray-200 hover:shadow-md transition-all duration-200">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4">
                        <div>
                          <div className="font-semibold text-gray-900">
                            {station.state} - Station {station.id}
                          </div>
                          <div className="text-sm text-gray-600">{station.district} District</div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(station.status)}`}>
                          {station.status.charAt(0).toUpperCase() + station.status.slice(1)}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-6">
                      <div className="text-right">
                        <div className="text-lg font-semibold text-gray-900">{station.level}m</div>
                        <div className="text-sm text-gray-600">Current Level</div>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        {getTrendIcon(station.trend)}
                        <span className={`text-sm font-medium ${
                          station.change > 0 ? 'text-green-600' : 
                          station.change < 0 ? 'text-red-600' : 'text-gray-600'
                        }`}>
                          {station.change > 0 ? '+' : ''}{station.change}m
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;