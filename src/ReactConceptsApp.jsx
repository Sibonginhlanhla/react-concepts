import React, { useContext, Suspense } from 'react';

// Contexts
import { ThemeProvider, ThemeContext } from './contexts/ThemeContext';
import { LearningProvider, LearningContext } from './contexts/LearningContext';

// Components
import Navigation from './components/Navigation';
import Header from './components/Header';

// Concept Components
import JSXDemo from './components/concepts/JSXDemo';
import ComponentsDemo from './components/concepts/ComponentsDemo';
import StateDemo from './components/concepts/StateDemo';
import EffectsDemo from './components/concepts/EffectsDemo';
import EventHandlingDemo from './components/concepts/EventHandlingDemo';
import ContextDemo from './components/concepts/ContextDemo';
import ReducerDemo from './components/concepts/ReducerDemo';
import CustomHooksDemo from './components/concepts/CustomHooksDemo';
import PerformanceDemo from './components/concepts/PerformanceDemo';
import ConditionalRenderingDemo from './components/concepts/ConditionalRenderingDemo';

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-12">
    <div className="flex flex-col items-center space-y-4">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-blue-200 dark:border-blue-800 rounded-full animate-pulse"></div>
        <div className="absolute inset-0 w-12 h-12 border-4 border-transparent border-t-blue-500 rounded-full animate-spin"></div>
      </div>
      <span className="text-gray-600 dark:text-gray-400 font-medium">Loading concept...</span>
    </div>
  </div>
);

// Main App Component
const App = () => {
  const { currentTopic } = useContext(LearningContext);
  
  const renderCurrentConcept = () => {
    switch (currentTopic) {
      case 'jsx': return <JSXDemo />;
      case 'components': return <ComponentsDemo />;
      case 'state': return <StateDemo />;
      case 'effects': return <EffectsDemo />;
      case 'events': return <EventHandlingDemo />;
      case 'context': return <ContextDemo />;
      case 'reducer': return <ReducerDemo />;
      case 'custom-hooks': return <CustomHooksDemo />;
      case 'performance': return <PerformanceDemo />;
      case 'conditional': return <ConditionalRenderingDemo />;
      default: return <JSXDemo />;
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-all duration-500">
      <Navigation />
      <div className="lg:ml-80">
        <Header />
        <main className="p-6">
          <div className="max-w-4xl mx-auto">
            <Suspense fallback={<LoadingSpinner />}>
              <div className="animate-fade-in">
                {renderCurrentConcept()}
              </div>
            </Suspense>
          </div>
        </main>
        
        <footer className="mt-12 p-8 text-center border-t border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Master React fundamentals through hands-on interactive examples
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
              <span>Interactive Demos</span>
              <span>Code Examples</span>
              <span>Dark/Light Theme</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

// Export with providers and custom styles
export default function ReactConceptsApp() {
  return (
    <ThemeProvider>
      <LearningProvider>
        <div className="font-sans antialiased">
          <style dangerouslySetInnerHTML={{
            __html: `
              @keyframes fadeIn {
                0% { opacity: 0; transform: translateY(20px); }
                100% { opacity: 1; transform: translateY(0); }
              }
              
              .animate-fade-in {
                animation: fadeIn 0.6s ease-out;
              }
              
              .hover\\:scale-102:hover {
                transform: scale(1.02);
              }
              
              /* Custom scrollbar */
              ::-webkit-scrollbar {
                width: 6px;
              }
              
              ::-webkit-scrollbar-track {
                background: transparent;
              }
              
              ::-webkit-scrollbar-thumb {
                background: #cbd5e1;
                border-radius: 3px;
              }
              
              .dark ::-webkit-scrollbar-thumb {
                background: #475569;
              }
              
              ::-webkit-scrollbar-thumb:hover {
                background: #94a3b8;
              }
              
              .dark ::-webkit-scrollbar-thumb:hover {
                background: #64748b;
              }
            `
          }} />
          <App />
        </div>
      </LearningProvider>
    </ThemeProvider>
  );
}