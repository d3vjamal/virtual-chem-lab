import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import ElementSelection from './components/ElementSelection';
import LabSimulation from './components/LabSimulation';
import ResultDisplay from './components/ResultDisplay';
import About from './components/About';
import Footer from './components/Footer';
import Header from './components/Header';
import Courses from './components/Courses';
import CoursePage from './components/CoursePage';
import LiveTesting from './components/LiveTesting';
import { Element, Compound } from './types/chemistry';

type AppState = 'selection' | 'simulation' | 'result';

function App() {
  const [appState, setAppState] = useState<AppState>('selection');
  const [selectedElements, setSelectedElements] = useState<{
    element1: Element | null;
    element2: Element | null;
    weight1: number;
  }>({
    element1: null,
    element2: null,
    weight1: 1
  });
  const [resultCompound, setResultCompound] = useState<Compound | null>(null);

  const handleElementsSelected = (element1: Element, element2: Element, weight: number) => {
    setSelectedElements({ element1, element2, weight1: weight });
    setAppState('simulation');
  };

  const handleSimulationComplete = (compound: Compound) => {
    setResultCompound(compound);
    setAppState('result');
  };

  const handleReset = () => {
    setAppState('selection');
    setSelectedElements({ element1: null, element2: null, weight1: 1 });
    setResultCompound(null);
  };

  const LabPage = () => (
    <>
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          The Virtual Chemistry Lab
        </h1>
        <p className="text-xl text-blue-200 max-w-2xl mx-auto">
          Select elements, observe reactions, and discover the magic of chemistry
        </p>
      </header>
      <div className="max-w-6xl mx-auto">
        {appState === 'selection' && (
          <ElementSelection onElementsSelected={handleElementsSelected} />
        )}
        {appState === 'simulation' && selectedElements.element1 && selectedElements.element2 && (
          <LabSimulation
            element1={selectedElements.element1}
            element2={selectedElements.element2}
            weight1={selectedElements.weight1}
            onComplete={handleSimulationComplete}
          />
        )}
        {appState === 'result' && resultCompound && (
          <ResultDisplay
            compound={resultCompound}
            element1={selectedElements.element1!}
            element2={selectedElements.element2!}
            weight1={selectedElements.weight1}
            onReset={handleReset}
          />
        )}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<LabPage />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses/:courseId" element={<CoursePage />} />
          <Route path="/live-testing" element={<LiveTesting />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;