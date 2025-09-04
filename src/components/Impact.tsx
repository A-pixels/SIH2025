import React from 'react';
import { Globe, Users, Beaker, Building } from 'lucide-react';

const Impact = () => {
  const impactStats = [
    {
      icon: Globe,
      value: '3.3M',
      unit: 'sq km',
      label: 'Coverage Area',
      description: 'Monitoring groundwater across India\'s entire landmass'
    },
    {
      icon: Users,
      value: '1.4B',
      unit: 'people',
      label: 'Population Served',
      description: 'Supporting water security for 16% of global population'
    },
    {
      icon: Beaker,
      value: '5,260',
      unit: 'stations',
      label: 'DWLR Network',
      description: 'Real-time data from nationwide monitoring stations'
    },
    {
      icon: Building,
      value: '28',
      unit: 'states',
      label: 'Coverage',
      description: 'Comprehensive monitoring across all Indian states'
    }
  ];

  const beneficiaries = [
    {
      title: 'Groundwater Researchers',
      description: 'Access to real-time data for scientific studies and resource evaluation',
      icon: '🔬',
      benefits: ['Real-time data access', 'Trend analysis tools', 'Research collaboration']
    },
    {
      title: 'Policy Makers',
      description: 'Data-driven insights for informed water management policy decisions',
      icon: '📋',
      benefits: ['Policy support data', 'Impact assessment', 'Resource allocation']
    },
    {
      title: 'Water Planners',
      description: 'Strategic planning tools for sustainable groundwater management',
      icon: '📊',
      benefits: ['Planning analytics', 'Resource forecasting', 'Risk assessment']
    },
    {
      title: 'Field Engineers',
      description: 'Mobile access to station data for maintenance and monitoring',
      icon: '👷',
      benefits: ['Mobile accessibility', 'Field data collection', 'Maintenance alerts']
    }
  ];

  return (
    <section id="impact" className="py-20 bg-gradient-to-br from-blue-50 via-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Impact Statistics */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Platform Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transforming groundwater management through comprehensive monitoring 
            and data-driven decision making
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {impactStats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-teal-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-200">
                  <stat.icon className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.value}<span className="text-xl text-gray-600 ml-1">{stat.unit}</span>
                </div>
                <div className="text-lg font-semibold text-gray-700 mb-2">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Beneficiaries Section */}
        <div>
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Empowering Stakeholders
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            {beneficiaries.map((beneficiary, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
                <div className="flex items-start space-x-4">
                  <div className="text-4xl">{beneficiary.icon}</div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-gray-900 mb-2">
                      {beneficiary.title}
                    </h4>
                    <p className="text-gray-600 mb-4">
                      {beneficiary.description}
                    </p>
                    <div className="space-y-2">
                      {beneficiary.benefits.map((benefit, benefitIndex) => (
                        <div key={benefitIndex} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full"></div>
                          <span className="text-sm text-gray-700">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Problem Statement */}
        <div className="mt-20 text-center">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Addressing India's Water Challenge</h3>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="space-y-3">
                <div className="text-4xl font-bold text-red-600">4%</div>
                <div className="text-gray-900 font-semibold">Global Freshwater</div>
                <div className="text-sm text-gray-600">
                  India has only 4% of the world's freshwater resources despite being home to 16% of the global population
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-4xl font-bold text-orange-600">16%</div>
                <div className="text-gray-900 font-semibold">World Population</div>
                <div className="text-sm text-gray-600">
                  Supporting 1.4 billion people with limited water resources requires intelligent management
                </div>
              </div>
              <div className="space-y-3">
                <div className="text-4xl font-bold text-blue-600">24/7</div>
                <div className="text-gray-900 font-semibold">Monitoring</div>
                <div className="text-sm text-gray-600">
                  Continuous surveillance of groundwater levels enables proactive management and conservation
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;