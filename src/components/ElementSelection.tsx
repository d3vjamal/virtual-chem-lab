import React, { useState } from 'react';
import { Element } from '../types/chemistry';
import { elements } from '../data/elements';
import { Beaker, ArrowRight } from 'lucide-react';

interface ElementSelectionProps {
  onElementsSelected: (element1: Element, element2: Element, weight: number) => void;
}

const ElementSelection: React.FC<ElementSelectionProps> = ({ onElementsSelected }) => {
  const [selectedElement1, setSelectedElement1] = useState<Element | null>(null);
  const [selectedElement2, setSelectedElement2] = useState<Element | null>(null);
  const [weight, setWeight] = useState<number>(1);

  const handleSubmit = () => {
    if (selectedElement1 && selectedElement2) {
      onElementsSelected(selectedElement1, selectedElement2, weight);
    }
  };

  const isReady = selectedElement1 && selectedElement2 && selectedElement1 !== selectedElement2;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20">
      <div className="text-center mb-8">
        <Beaker className="w-16 h-16 text-blue-300 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white mb-2">Select Your Elements</h2>
        <p className="text-blue-200">Choose two elements to create a chemical compound</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Element 1 Selection */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">First Element</h3>
          <div className="grid grid-cols-4 gap-3 max-h-64 overflow-y-auto">
            {elements.map((element) => (
              <button
                key={element.symbol}
                onClick={() => setSelectedElement1(element)}
                className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                  selectedElement1?.symbol === element.symbol
                    ? 'border-blue-400 bg-blue-500/30 scale-105'
                    : 'border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10'
                }`}
                style={{ color: element.color }}
              >
                <div className="text-lg font-bold">{element.symbol}</div>
                <div className="text-xs text-white/70">{element.name}</div>
              </button>
            ))}
          </div>
          {selectedElement1 && (
            <div className="mt-4 p-4 bg-white/5 rounded-lg">
              <p className="text-white font-medium">{selectedElement1.name}</p>
              <p className="text-blue-200 text-sm">Atomic Number: {selectedElement1.atomicNumber}</p>
            </div>
          )}
        </div>

        {/* Element 2 Selection */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Second Element</h3>
          <div className="grid grid-cols-4 gap-3 max-h-64 overflow-y-auto">
            {elements.map((element) => (
              <button
                key={element.symbol}
                onClick={() => setSelectedElement2(element)}
                disabled={element === selectedElement1}
                className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                  element === selectedElement1
                    ? 'opacity-50 cursor-not-allowed border-gray-500'
                    : selectedElement2?.symbol === element.symbol
                    ? 'border-green-400 bg-green-500/30 scale-105'
                    : 'border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10'
                }`}
                style={{ color: element === selectedElement1 ? '#9CA3AF' : element.color }}
              >
                <div className="text-lg font-bold">{element.symbol}</div>
                <div className="text-xs text-white/70">{element.name}</div>
              </button>
            ))}
          </div>
          {selectedElement2 && (
            <div className="mt-4 p-4 bg-white/5 rounded-lg">
              <p className="text-white font-medium">{selectedElement2.name}</p>
              <p className="text-green-200 text-sm">Atomic Number: {selectedElement2.atomicNumber}</p>
            </div>
          )}
        </div>
      </div>

      {/* Weight Selection */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-white mb-4">
          Weight of {selectedElement1?.name || 'First Element'} (grams)
        </h3>
        <div className="flex items-center space-x-4">
          <input
            type="range"
            min="0.1"
            max="10"
            step="0.1"
            value={weight}
            onChange={(e) => setWeight(parseFloat(e.target.value))}
            className="flex-1 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
          />
          <div className="bg-white/10 px-4 py-2 rounded-lg min-w-20 text-center">
            <span className="text-white font-medium">{weight}g</span>
          </div>
        </div>
      </div>

      {/* Start Reaction Button */}
      <div className="text-center">
        <button
          onClick={handleSubmit}
          disabled={!isReady}
          className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
            isReady
              ? 'bg-gradient-to-r from-blue-500 to-green-500 text-white hover:from-blue-600 hover:to-green-600 transform hover:scale-105 shadow-lg'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
        >
          <div className="flex items-center space-x-2">
            <span>Start Reaction</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </button>
      </div>
    </div>
  );
};

export default ElementSelection;