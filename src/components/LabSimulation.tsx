import React, { useState, useEffect } from 'react';
import { Element, Compound } from '../types/chemistry';
import { reactions } from '../data/elements';

interface LabSimulationProps {
  element1: Element;
  element2: Element;
  weight1: number;
  onComplete: (compound: Compound) => void;
}

const LabSimulation: React.FC<LabSimulationProps> = ({
  element1,
  element2,
  weight1,
  onComplete
}) => {
  const [phase, setPhase] = useState<'pouring' | 'mixing' | 'reacting' | 'transferring' | 'complete'>('pouring');
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string }>>([]);
  const [resultCompound, setResultCompound] = useState<Compound | null>(null);

  useEffect(() => {
    const sequence = async () => {
      // Find the compound early for display purposes
      const reaction = reactions.find(r =>
        (r.reactants[0] === element1.symbol && r.reactants[1] === element2.symbol) ||
        (r.reactants[0] === element2.symbol && r.reactants[1] === element1.symbol)
      );

      if (reaction) {
        setResultCompound(reaction.product);
      }

      // Pouring phase
      await new Promise(resolve => setTimeout(resolve, 2000));
      setPhase('mixing');

      // Generate particles for mixing effect
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: i % 2 === 0 ? element1.color : element2.color
      }));
      setParticles(newParticles);

      // Mixing phase
      await new Promise(resolve => setTimeout(resolve, 3000));
      setPhase('reacting');

      // Reacting phase
      await new Promise(resolve => setTimeout(resolve, 2000));
      setPhase('transferring');

      // Transferring phase
      await new Promise(resolve => setTimeout(resolve, 2000));
      setPhase('complete');

      if (reaction) {
        setTimeout(() => onComplete(reaction.product), 1000);
      }
    };

    sequence();
  }, [element1, element2, onComplete]);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 md:p-8 shadow-2xl border border-white/20">
      <div className="text-center mb-6 md:mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Laboratory Simulation</h2>
        <p className="text-blue-200 text-sm md:text-base">Observing the reaction between {element1.name} and {element2.name}</p>
      </div>

      {/* Main Simulation Area */}
      <div className="flex flex-col md:flex-row items-center justify-center md:space-x-4 lg:space-x-8">

        {/* Reactants */}
        <div className="flex items-end space-x-4 md:space-x-6 lg:space-x-8">
          {/* Element 1 Container */}
          <div className="text-center w-24 md:w-28 lg:w-32">
            <div className="relative mb-2 md:mb-4 mx-auto">
              <div
                className={`w-20 h-24 md:w-24 md:h-32 rounded-b-full border-4 transition-all duration-1000 ${phase === 'pouring' ? 'border-white/30' : 'border-white/60'}`}
                style={{ backgroundColor: `${element1.color}40` }}
              >
                {phase === 'pouring' && (
                  <div
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 bg-current animate-pulse"
                    style={{ height: '60%', color: element1.color }}
                  />
                )}
              </div>
            </div>
            <p className="text-white font-medium text-lg">{element1.symbol}</p>
            <p className="text-blue-200 text-sm">{weight1}g</p>
          </div>

          {/* Element 2 Container */}
          <div className="text-center w-24 md:w-28 lg:w-32">
            <div className="relative mb-2 md:mb-4 mx-auto">
              <div
                className={`w-20 h-24 md:w-24 md:h-32 rounded-b-full border-4 transition-all duration-1000 ${phase === 'pouring' ? 'border-white/30' : 'border-white/60'}`}
                style={{ backgroundColor: `${element2.color}40` }}
              >
                {phase === 'pouring' && (
                  <div
                    className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 bg-current animate-pulse"
                    style={{ height: '60%', color: element2.color, animationDelay: '0.5s' }}
                  />
                )}
              </div>
            </div>
            <p className="text-white font-medium text-lg">{element2.symbol}</p>
            <p className="text-green-200 text-sm">Auto-calculated</p>
          </div>
        </div>

        {/* Arrow and Reaction Vessel */}
        <div className="flex flex-col md:flex-row items-center my-4 md:my-0 md:space-x-4 lg:space-x-8">
          <div className="text-white text-3xl md:text-4xl animate-pulse transform md:transform-none -rotate-90 md:rotate-0">→</div>
          <div className="text-center w-32 md:w-36 lg:w-40">
            <div className="relative mb-2 md:mb-4 mx-auto">
              <div className="w-28 h-36 md:w-32 md:h-40 rounded-b-full border-4 border-white/60 relative overflow-hidden">
                {/* Liquid level animation */}
                <div
                  className={`absolute bottom-0 left-0 right-0 transition-all duration-2000 ${phase === 'pouring' ? 'h-1/3' : phase === 'transferring' || phase === 'complete' ? 'h-1/4' : 'h-2/3'}`}
                  style={{
                    background: phase === 'reacting' || phase === 'transferring' || phase === 'complete'
                      ? `linear-gradient(45deg, ${element1.color}80, ${element2.color}80)`
                      : `linear-gradient(to top, ${element1.color}60, ${element2.color}60)`
                  }}
                />
                {/* Particles, Bubbles, etc. */}
                {phase === 'mixing' && particles.map(p => <div key={p.id} className="absolute w-2 h-2 rounded-full animate-bounce" style={{ left: `${p.x}%`, bottom: `${p.y}%`, backgroundColor: p.color, animationDelay: `${p.id * 0.1}s`, animationDuration: '1s' }} />)}
                {phase === 'reacting' && Array.from({ length: 8 }).map((_, i) => <div key={i} className="absolute w-3 h-3 bg-white/40 rounded-full animate-ping" style={{ left: `${20 + i * 10}%`, bottom: `${10 + (i % 3) * 15}%`, animationDelay: `${i * 0.2}s` }} />)}
                {phase === 'transferring' && <div className="absolute -right-2 bottom-8 w-1 h-8 animate-pulse" style={{ backgroundColor: resultCompound?.color || '#ffffff', transform: 'rotate(45deg)', transformOrigin: 'top' }} />}
              </div>
            </div>
            <p className="text-white font-medium text-lg">Reaction Vessel</p>
          </div>
        </div>

        {/* Product */}
        <div className="flex items-center my-4 md:my-0 md:space-x-4 lg:space-x-8">
          <div className="text-white text-3xl md:text-4xl animate-pulse transform md:transform-none -rotate-90 md:rotate-0">→</div>
          <div className="text-center w-32 md:w-36 lg:w-40">
            <div className="relative mb-2 md:mb-4 mx-auto">
              <div className="w-28 h-36 md:w-32 md:h-40 rounded-b-full border-4 border-white/60 relative overflow-hidden">
                {/* Result liquid */}
                <div
                  className={`absolute bottom-0 left-0 right-0 transition-all duration-2000 ${phase === 'transferring' ? 'h-1/2' : phase === 'complete' ? 'h-2/3' : 'h-0'}`}
                  style={{ backgroundColor: resultCompound?.color || '#ffffff', opacity: phase === 'transferring' || phase === 'complete' ? 0.8 : 0 }}
                />
                {/* Animations */}
                {phase === 'transferring' && <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-2 h-4 animate-pulse" style={{ backgroundColor: resultCompound?.color || '#ffffff' }} />}
                {phase === 'complete' && resultCompound && Array.from({ length: 6 }).map((_, i) => <div key={i} className="absolute w-1 h-1 rounded-full animate-pulse" style={{ left: `${30 + i * 8}%`, bottom: `${20 + (i % 2) * 10}%`, backgroundColor: resultCompound.color, animationDelay: `${i * 0.3}s` }} />)}
              </div>
            </div>
            <p className="text-white font-medium text-lg">Product</p>
            {resultCompound && (phase === 'transferring' || phase === 'complete') && (
              <p className="text-yellow-200 text-sm font-semibold">{resultCompound.formula}</p>
            )}
          </div>
        </div>
      </div>


      {/* Chemical Equation */}
      {resultCompound && (phase === 'transferring' || phase === 'complete') && (
        <div className="bg-white/5 rounded-xl p-4 md:p-6 mt-6 md:mt-8 border border-white/10">
          <h3 className="text-lg md:text-xl font-semibold text-white mb-4 text-center">Chemical Reaction</h3>
          <div className="flex flex-wrap items-center justify-center gap-y-2 md:gap-y-0 space-x-2 md:space-x-4 text-lg md:text-xl font-mono">
            <div className="flex items-center space-x-2">
              <span className="font-bold px-3 py-1 rounded-lg border-2" style={{ color: element1.color, borderColor: element1.color + '40', backgroundColor: element1.color + '10' }}>{element1.symbol}</span>
              <span className="text-white/70 text-sm hidden sm:inline">{element1.name}</span>
            </div>
            <span className="text-white text-2xl font-bold">+</span>
            <div className="flex items-center space-x-2">
              <span className="font-bold px-3 py-1 rounded-lg border-2" style={{ color: element2.color, borderColor: element2.color + '40', backgroundColor: element2.color + '10' }}>{element2.symbol}</span>
              <span className="text-white/70 text-sm hidden sm:inline">{element2.name}</span>
            </div>
            <span className="text-white text-2xl font-bold">→</span>
            <div className="flex items-center space-x-2">
              <span className={`font-bold px-4 py-2 rounded-lg border-2 text-xl md:text-2xl ${phase === 'complete' ? 'animate-pulse' : ''}`} style={{ color: resultCompound.color, borderColor: resultCompound.color + '60', backgroundColor: resultCompound.color + '20' }}>{resultCompound.formula}</span>
              <div className="text-left">
                <div className="text-white/90 text-sm md:text-base font-semibold">{resultCompound.name}</div>
                <div className="text-white/60 text-xs">{resultCompound.state}</div>
              </div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-blue-200 text-xs md:text-sm">{resultCompound.description}</p>
          </div>
        </div>
      )}

      {/* Phase Indicator */}
      <div className="text-center mt-6 md:mt-8">
        <div className="inline-flex flex-wrap justify-center gap-2 md:gap-0 md:space-x-4 bg-white/5 rounded-full p-3 md:px-6 md:py-3">
          {[
            { key: 'pouring', label: 'Pouring' },
            { key: 'mixing', label: 'Mixing' },
            { key: 'reacting', label: 'Reacting' },
            { key: 'transferring', label: 'Transferring' },
            { key: 'complete', label: 'Complete' }
          ].map((step) => (
            <div
              key={step.key}
              className={`flex items-center space-x-2 transition-all duration-300 ${phase === step.key ? 'text-blue-300' : 'text-white/50'}`}
            >
              <div
                className={`w-3 h-3 rounded-full transition-all duration-300 ${phase === step.key ? 'bg-blue-400 animate-pulse' : 'bg-white/30'}`}
              />
              <span className="text-xs md:text-sm font-medium">{step.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LabSimulation;