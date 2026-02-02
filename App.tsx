'use client';
import React from 'react';
import ImpactDashboard from './components/ImpactDashboard';

export default function App() {
  return (
    <div className="w-full h-full flex justify-center items-center bg-[#0F172A] p-4">
      {/* Constrained container for the dashboard component */}
      <div className="w-full h-full max-w-[600px] max-h-[600px] relative overflow-hidden rounded-2xl shadow-2xl border border-white/10">
        <ImpactDashboard />
      </div>
    </div>
  );
}