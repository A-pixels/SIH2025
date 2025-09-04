import React, { useState } from 'react';
import { Brain, Target, AlertCircle, CheckCircle, Clock, Zap } from 'lucide-react';

const PredictionDashboard = () => {
  const [selectedModel, setSelectedModel] = useState('lstm');

  const predictionModels = [
    {
      id: 'lstm',
      name: 'LSTM Neural Network',
      accuracy: 87.3,
      description: 'Long Short-Term Memory network for time series prediction',
      status: 'active'
    },
    {
      id: 'arima',
      name: 'ARIMA Model',
      accuracy: 82.1,
      description: 'AutoRegressive Integrated Moving Average for seasonal patterns',
      status: 'active'
    },
    {
      id: 'ensemble',
      name: 'Ensemble Model',
      accuracy: 91.2,
      description: 'Combined predictions from multiple algorithms',
      status: 'experimental'
    }
  ];

  const predictions = [
    {
      region: 'Northern Plains',
      currentLevel: 12.5,
      predictedLevel: 14.2,
      confidence: 94,
      trend: 'increasing',
      riskLevel: 'low',
      timeframe: '3 months'
    },
    {
      region: 'Western Rajasthan',
      currentLevel: 6.8,
      predictedLevel: 5.2,
      confidence: 89,
      trend: 'decreasing',
      riskLevel: 'high',
      timeframe: '3 months'
    },
    {
      region: 'Deccan Plateau',
      currentLevel: 9.4,
      predictedLevel: 10.1,
      confidence: 91,
      trend: 'stable',
      riskLevel: 'medium',
      timeframe: '3 months'
    },
    {
      region: 'Coastal Plains',
      currentLevel: 15.2,
      predictedLevel: 16.8,
      confidence: 86,
      trend: 'increasing',
      riskLevel: 'low',
      timeframe: '3 months'
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <Target className="h-4 w-4 text-green-500" />;
      case 'decreasing': return <AlertCircle className="h-4 w-4 text-red-500" />;
      default: return <CheckCircle className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <section id="predictions" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            AI-Powered Predictions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Advanced machine learning models analyze historical patterns and environmental factors 
            to predict future groundwater levels with high accuracy
          </p>
        </div>

        {/* Model Selection */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Prediction Models</h3>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {predictionModels.map((model) => (
              <div 
                key={model.id}
                onClick={() => setSelectedModel(model.id)}
                className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                  selectedModel === model.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-semibold text-gray-900">{model.name}</h4>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    model.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-orange-100 text-orange-800'
                  }`}>
                    {model.status}
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-4">{model.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Accuracy</span>
                  <span className="font-bold text-lg text-blue-600">{model.accuracy}%</span>
                </div>
              </div>
            ))}
          </div>

          {/* Real-time Predictions */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="text-xl font-semibold text-gray-900">Regional Predictions</h4>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Clock className="h-4 w-4" />
                <span>Updated 2 minutes ago</span>
              </div>
            </div>

            <div className="grid gap-6">
              {predictions.map((prediction, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h5 className="font-semibold text-gray-900">{prediction.region}</h5>
                        {getTrendIcon(prediction.trend)}
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getRiskColor(prediction.riskLevel)}`}>
                          {prediction.riskLevel.toUpperCase()} RISK
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        Prediction timeframe: {prediction.timeframe} | Confidence: {prediction.confidence}%
                      </p>
                    </div>

                    <div className="flex items-center space-x-8">
                      <div className="text-center">
                        <div className="text-sm text-gray-600">Current</div>
                        <div className="text-2xl font-bold text-gray-900">{prediction.currentLevel}m</div>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-sm text-gray-600">Predicted</div>
                        <div className={`text-2xl font-bold ${
                          prediction.predictedLevel > prediction.currentLevel 
                            ? 'text-green-600' 
                            : 'text-red-600'
                        }`}>
                          {prediction.predictedLevel}m
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-sm text-gray-600">Change</div>
                        <div className={`text-lg font-semibold ${
                          prediction.predictedLevel > prediction.currentLevel 
                            ? 'text-green-600' 
                            : 'text-red-600'
                        }`}>
                          {prediction.predictedLevel > prediction.currentLevel ? '+' : ''}
                          {(prediction.predictedLevel - prediction.currentLevel).toFixed(1)}m
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Features */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Machine Learning Features</h3>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Zap className="h-5 w-5 text-yellow-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Real-time Processing</h4>
                  <p className="text-sm text-gray-600">Continuous model updates with incoming DWLR data</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Target className="h-5 w-5 text-blue-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Multi-factor Analysis</h4>
                  <p className="text-sm text-gray-600">Considers rainfall, temperature, usage, and geological factors</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 mt-1" />
                <div>
                  <h4 className="font-semibold text-gray-900">Validated Accuracy</h4>
                  <p className="text-sm text-gray-600">Models tested against 10 years of historical data</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Early Warning System</h3>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <span className="font-semibold text-red-800">Critical Alert</span>
                </div>
                <p className="text-sm text-red-700">23 stations predicted to reach critical levels within 60 days</p>
              </div>
              
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <span className="font-semibold text-yellow-800">Warning</span>
                </div>
                <p className="text-sm text-yellow-700">156 stations showing declining trends requiring monitoring</p>
              </div>
              
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="font-semibold text-green-800">Stable</span>
                </div>
                <p className="text-sm text-green-700">4,081 stations maintaining healthy water levels</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PredictionDashboard;