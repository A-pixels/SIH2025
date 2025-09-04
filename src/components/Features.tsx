import React from 'react';
import { Activity, BarChart3, Eye, Smartphone, Database, AlertTriangle } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Activity,
      title: 'Real-Time Monitoring',
      description: 'Continuous water level tracking from 5,260 DWLR stations across India with high-frequency data updates.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: BarChart3,
      title: 'Dynamic Recharge Analysis',
      description: 'Advanced algorithms estimate groundwater recharge patterns and predict future availability trends.',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: Eye,
      title: 'Trend Visualization',
      description: 'Interactive charts and maps display water level fluctuations, seasonal patterns, and long-term trends.',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      icon: Smartphone,
      title: 'Mobile Integration',
      description: 'Access critical groundwater data anywhere with our responsive mobile platform designed for field researchers.',
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      icon: Database,
      title: 'Resource Estimation',
      description: 'Real-time groundwater availability calculations help optimize water usage and management strategies.',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: AlertTriangle,
      title: 'Early Warning System',
      description: 'Proactive alerts for critical water levels and overexploitation risks in vulnerable regions.',
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Advanced Groundwater Management
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive tools and analytics powered by nationwide DWLR station network 
            for sustainable water resource management
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group p-8 bg-white border border-gray-200 rounded-2xl hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-200`}>
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-teal-600 p-8 rounded-2xl text-white">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Water Management?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join researchers, policymakers, and water management professionals using 
              our platform to make informed decisions about India's groundwater resources.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1">
              Request Access
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;