import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Calendar, Filter, Download, RefreshCw } from 'lucide-react';

const Charts = () => {
  const [selectedChart, setSelectedChart] = useState('water-levels');
  const [timeRange, setTimeRange] = useState('6months');

  // Mock data for water level trends
  const waterLevelData = [
    { month: 'Jan', current: 12.5, previous: 11.8, predicted: 13.2 },
    { month: 'Feb', current: 11.9, previous: 11.2, predicted: 12.8 },
    { month: 'Mar', current: 10.8, previous: 10.5, predicted: 11.5 },
    { month: 'Apr', current: 9.2, previous: 9.8, predicted: 10.1 },
    { month: 'May', current: 8.1, previous: 8.5, predicted: 8.8 },
    { month: 'Jun', current: 7.8, previous: 7.9, predicted: 8.2 },
    { month: 'Jul', current: 9.5, previous: 8.8, predicted: 10.2 },
    { month: 'Aug', current: 11.2, previous: 10.1, predicted: 11.8 },
    { month: 'Sep', current: 12.8, previous: 11.5, predicted: 13.5 },
    { month: 'Oct', current: 13.1, previous: 12.2, predicted: 13.8 },
    { month: 'Nov', current: 12.9, previous: 12.0, predicted: 13.6 },
    { month: 'Dec', current: 12.7, previous: 11.9, predicted: 13.4 }
  ];

  // Recharge pattern data
  const rechargeData = [
    { month: 'Jan', natural: 45, artificial: 12, total: 57 },
    { month: 'Feb', natural: 38, artificial: 15, total: 53 },
    { month: 'Mar', natural: 25, artificial: 18, total: 43 },
    { month: 'Apr', natural: 15, artificial: 22, total: 37 },
    { month: 'May', natural: 8, artificial: 28, total: 36 },
    { month: 'Jun', natural: 85, artificial: 35, total: 120 },
    { month: 'Jul', natural: 145, artificial: 42, total: 187 },
    { month: 'Aug', natural: 165, artificial: 38, total: 203 },
    { month: 'Sep', natural: 125, artificial: 32, total: 157 },
    { month: 'Oct', natural: 75, artificial: 25, total: 100 },
    { month: 'Nov', natural: 55, artificial: 20, total: 75 },
    { month: 'Dec', natural: 48, artificial: 16, total: 64 }
  ];

  // State-wise distribution
  const stateData = [
    { name: 'Punjab', value: 18, color: '#3B82F6' },
    { name: 'Gujarat', value: 15, color: '#06B6D4' },
    { name: 'Tamil Nadu', value: 12, color: '#10B981' },
    { name: 'Rajasthan', value: 22, color: '#F59E0B' },
    { name: 'Karnataka', value: 14, color: '#8B5CF6' },
    { name: 'Others', value: 19, color: '#6B7280' }
  ];

  // Prediction data for next 6 months
  const predictionData = [
    { month: 'Jan 2025', actual: 12.7, predicted: 13.4, confidence: 95 },
    { month: 'Feb 2025', predicted: 12.9, confidence: 92 },
    { month: 'Mar 2025', predicted: 11.8, confidence: 88 },
    { month: 'Apr 2025', predicted: 10.2, confidence: 85 },
    { month: 'May 2025', predicted: 8.9, confidence: 82 },
    { month: 'Jun 2025', predicted: 9.8, confidence: 78 }
  ];

  const chartOptions = [
    { id: 'water-levels', name: 'Water Level Trends', icon: TrendingUp },
    { id: 'recharge', name: 'Recharge Patterns', icon: BarChart },
    { id: 'distribution', name: 'State Distribution', icon: PieChart },
    { id: 'predictions', name: 'AI Predictions', icon: TrendingUp }
  ];

  return (
    <section id="analytics" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Advanced Analytics & Predictions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive data visualization and AI-powered predictions for informed groundwater management decisions
          </p>
        </div>

        {/* Chart Selection */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {chartOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setSelectedChart(option.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                selectedChart === option.id
                  ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <option.icon className="h-5 w-5" />
              <span>{option.name}</span>
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex flex-wrap justify-between items-center mb-8 p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-gray-600" />
              <select 
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="1month">Last Month</option>
                <option value="6months">Last 6 Months</option>
                <option value="1year">Last Year</option>
                <option value="5years">Last 5 Years</option>
              </select>
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <RefreshCw className="h-4 w-4" />
              <span>Refresh</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Chart Container */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8">
          {selectedChart === 'water-levels' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Water Level Trends</h3>
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                    <span>Current Year</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                    <span>Previous Year</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>AI Prediction</span>
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={waterLevelData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" label={{ value: 'Water Level (m)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb', 
                      borderRadius: '8px',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }} 
                  />
                  <Legend />
                  <Line type="monotone" dataKey="current" stroke="#3B82F6" strokeWidth={3} dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }} />
                  <Line type="monotone" dataKey="previous" stroke="#9CA3AF" strokeWidth={2} strokeDasharray="5 5" dot={{ fill: '#9CA3AF', strokeWidth: 2, r: 3 }} />
                  <Line type="monotone" dataKey="predicted" stroke="#10B981" strokeWidth={2} strokeDasharray="8 4" dot={{ fill: '#10B981', strokeWidth: 2, r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {selectedChart === 'recharge' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Groundwater Recharge Patterns</h3>
                <div className="text-sm text-gray-600">Monthly recharge in million cubic meters</div>
              </div>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={rechargeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" label={{ value: 'Recharge (MCM)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb', 
                      borderRadius: '8px',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }} 
                  />
                  <Legend />
                  <Area type="monotone" dataKey="natural" stackId="1" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="artificial" stackId="1" stroke="#10B981" fill="#10B981" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}

          {selectedChart === 'distribution' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">DWLR Station Distribution</h3>
                <div className="text-sm text-gray-600">Percentage of stations by state</div>
              </div>
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <ResponsiveContainer width="100%" height={400}>
                  <PieChart>
                    <Pie
                      data={stateData}
                      cx="50%"
                      cy="50%"
                      outerRadius={120}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {stateData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900">Station Coverage Analysis</h4>
                  {stateData.map((state, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-4 h-4 rounded-full" 
                          style={{ backgroundColor: state.color }}
                        ></div>
                        <span className="font-medium text-gray-900">{state.name}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">{state.value}%</div>
                        <div className="text-sm text-gray-600">
                          {Math.round((state.value / 100) * 5260)} stations
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {selectedChart === 'predictions' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900">AI-Powered Predictions</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Model Accuracy: 87.3%</span>
                </div>
              </div>
              
              <div className="grid lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-blue-900">Next Month Forecast</h4>
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-blue-900 mb-2">+2.3m</div>
                  <div className="text-sm text-blue-700">Expected water level increase</div>
                  <div className="mt-3 text-xs text-blue-600">Confidence: 92%</div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-green-900">Recharge Potential</h4>
                    <TrendingUp className="h-5 w-5 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-green-900 mb-2">156 MCM</div>
                  <div className="text-sm text-green-700">Predicted monthly recharge</div>
                  <div className="mt-3 text-xs text-green-600">Confidence: 89%</div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl border border-orange-200">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-orange-900">Risk Assessment</h4>
                    <TrendingDown className="h-5 w-5 text-orange-600" />
                  </div>
                  <div className="text-3xl font-bold text-orange-900 mb-2">Medium</div>
                  <div className="text-sm text-orange-700">Depletion risk level</div>
                  <div className="mt-3 text-xs text-orange-600">23 stations at risk</div>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={predictionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" label={{ value: 'Water Level (m)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb', 
                      borderRadius: '8px',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                    }}
                    formatter={(value, name) => [
                      `${value}m`,
                      name === 'actual' ? 'Actual Level' : 'Predicted Level'
                    ]}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="#3B82F6" 
                    strokeWidth={3} 
                    dot={{ fill: '#3B82F6', strokeWidth: 2, r: 5 }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="#10B981" 
                    strokeWidth={3} 
                    strokeDasharray="8 4"
                    dot={{ fill: '#10B981', strokeWidth: 2, r: 5 }} 
                  />
                </LineChart>
              </ResponsiveContainer>

              {/* Prediction Insights */}
              <div className="mt-8 grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-4">Model Insights</h4>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Algorithm Used:</span>
                      <span className="font-medium">LSTM Neural Network</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Training Data:</span>
                      <span className="font-medium">10 years historical</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Update Frequency:</span>
                      <span className="font-medium">Daily</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Prediction Horizon:</span>
                      <span className="font-medium">6 months</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-4">Key Factors</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Monsoon Patterns</span>
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-4/5 h-full bg-blue-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Temperature Trends</span>
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-3/5 h-full bg-orange-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Usage Patterns</span>
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-2/3 h-full bg-purple-500 rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Soil Conditions</span>
                      <div className="w-24 h-2 bg-gray-200 rounded-full">
                        <div className="w-1/2 h-full bg-green-500 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Additional Analytics */}
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8 rounded-2xl">
            <h4 className="text-xl font-bold mb-4">Trend Analysis</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Rising Trend</span>
                <span className="font-bold">2,341 stations</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Stable Trend</span>
                <span className="font-bold">1,876 stations</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Declining Trend</span>
                <span className="font-bold">1,043 stations</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-teal-600 to-teal-700 text-white p-8 rounded-2xl">
            <h4 className="text-xl font-bold mb-4">Seasonal Patterns</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Monsoon Peak</span>
                <span className="font-bold">+45% levels</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Summer Low</span>
                <span className="font-bold">-32% levels</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Recovery Rate</span>
                <span className="font-bold">2.3m/month</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-8 rounded-2xl">
            <h4 className="text-xl font-bold mb-4">Resource Estimation</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Total Capacity</span>
                <span className="font-bold">432 BCM</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Current Storage</span>
                <span className="font-bold">298 BCM</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Utilization</span>
                <span className="font-bold">69%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Charts;