import React from 'react';
import { Element, Compound } from '../types/chemistry';
import { RotateCcw, Award, FlaskConical } from 'lucide-react';

interface ResultDisplayProps {
  compound: Compound;
  element1: Element;
  element2: Element;
  weight1: number;
  onReset: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({
  compound,
  element1,
  element2,
  weight1,
  onReset
}) => {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20">
      <div className="text-center mb-8">
        <Award className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white mb-2">Reaction Complete!</h2>
        <p className="text-blue-200">Your compound has been successfully synthesized</p>
      </div>

      {/* Chemical Equation */}
      <div className="bg-white/5 rounded-xl p-6 mb-8">
        <h3 className="text-xl font-semibold text-white mb-4 text-center">Chemical Equation</h3>
        <div className="flex items-center justify-center space-x-4 text-2xl font-mono">
          <span style={{ color: element1.color }} className="font-bold">
            {element1.symbol}
          </span>
          <span className="text-white">+</span>
          <span style={{ color: element2.color }} className="font-bold">
            {element2.symbol}
          </span>
          <span className="text-white">→</span>
          <span 
            className="font-bold text-3xl animate-pulse"
            style={{ color: compound.color }}
          >
            {compound.formula}
          </span>
        </div>
      </div>

      {/* Compound Information */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Product Container */}
        <div className="text-center">
          <div className="relative mb-4">
            <FlaskConical className="w-32 h-32 mx-auto text-white/20" />
            <div 
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-16 h-20 rounded-b-full animate-pulse"
              style={{ backgroundColor: compound.color }}
            />
          </div>
          <h4 className="text-xl font-bold text-white mb-2">{compound.name}</h4>
          <p className="text-blue-200 text-sm mb-4">{compound.formula}</p>
          <div className="bg-white/5 rounded-lg p-3">
            <p className="text-white text-sm">State: {compound.state}</p>
          </div>
        </div>

        {/* Properties */}
        <div>
          <h4 className="text-xl font-bold text-white mb-4">Properties</h4>
          <p className="text-blue-200 mb-4">{compound.description}</p>
          <div className="space-y-2">
            {compound.properties.map((property, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full" />
                <span className="text-white">{property}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reaction Details */}
      <div className="bg-white/5 rounded-xl p-6 mb-8">
        <h4 className="text-lg font-semibold text-white mb-4">Reaction Details</h4>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-blue-200">Reactant 1:</p>
            <p className="text-white font-medium">{element1.name} ({weight1}g)</p>
          </div>
          <div>
            <p className="text-blue-200">Reactant 2:</p>
            <p className="text-white font-medium">{element2.name}</p>
          </div>
          <div>
            <p className="text-blue-200">Product:</p>
            <p className="text-white font-medium">{compound.name}</p>
          </div>
        </div>
      </div>

      {/* New Experiment Button */}
      <div className="text-center">
        <button
          onClick={onReset}
          className="px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-blue-600 transform hover:scale-105 transition-all duration-300 shadow-lg"
        >
          <div className="flex items-center space-x-2">
            <RotateCcw className="w-5 h-5" />
            <span>Try Another Reaction</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;