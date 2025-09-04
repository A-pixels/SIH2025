import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Dashboard from './components/Dashboard';
import Charts from './components/Charts';
import PredictionDashboard from './components/PredictionDashboard';
import Impact from './components/Impact';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <Dashboard />
      <Charts />
      <PredictionDashboard />
      <Impact />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;