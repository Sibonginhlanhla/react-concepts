import React, { useState, useContext } from 'react';
import { ChevronRight, Check, Menu, X, BookOpen, Code, Component, RefreshCw, Repeat, Target, Database, Settings, Zap, Cpu, Eye } from 'lucide-react';
import { LearningContext } from '../contexts/LearningContext';

// Import this from a separate config file to make it easier to manage
export const conceptsConfig = [
  { id: 'jsx', label: 'JSX Syntax', icon: Code, color: 'blue' },
  { id: 'components', label: 'Components & Props', icon: Component, color: 'green' },
  { id: 'state', label: 'State Management', icon: RefreshCw, color: 'purple' },
  { id: 'effects', label: 'useEffect Hook', icon: Repeat, color: 'orange' },
  { id: 'events', label: 'Event Handling', icon: Target, color: 'red' },
  { id: 'context', label: 'Context API', icon: Database, color: 'blue' },
  { id: 'reducer', label: 'useReducer Hook', icon: Settings, color: 'indigo' },
  { id: 'custom-hooks', label: 'Custom Hooks', icon: Zap, color: 'green' },
  { id: 'performance', label: 'Performance', icon: Cpu, color: 'purple' },
  { id: 'conditional', label: 'Conditional Rendering', icon: Eye, color: 'yellow' }
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentTopic, setCurrentTopic, completedTopics } = useContext(LearningContext);
  
  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-3 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>
      
      <nav className={`fixed inset-y-0 left-0 z-40 w-80 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transform transition-transform lg:translate-x-0 shadow-xl ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                React Concepts
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">Learn by doing</p>
            </div>
          </div>
        </div>
        
        <div className="p-4 space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
          {conceptsConfig.map((concept, index) => {
            const Icon = concept.icon;
            const isCompleted = completedTopics.has(concept.id);
            const isCurrent = currentTopic === concept.id;
            
            return (
              <button
                key={concept.id}
                onClick={() => {
                  setCurrentTopic(concept.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center space-x-3 p-3 rounded-xl text-left transition-all duration-200 hover:shadow-md ${
                  isCurrent 
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-700'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
              >
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800">
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-400">{index + 1}</span>
                </div>
                <Icon className="w-5 h-5" />
                <div className="flex-1">
                  <span className="font-medium text-sm">{concept.label}</span>
                  {isCompleted && (
                    <div className="flex items-center mt-1">
                      <Check className="w-3 h-3 text-green-500 mr-1" />
                      <span className="text-xs text-green-600 dark:text-green-400">Completed</span>
                    </div>
                  )}
                </div>
                {isCurrent && (
                  <ChevronRight className="w-4 h-4 text-blue-500" />
                )}
              </button>
            );
          })}
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <div className="mb-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Progress</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {completedTopics.size}/{conceptsConfig.length}
              </span>
            </div>
            <div className="mt-2 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-700"
                style={{ width: `${(completedTopics.size / conceptsConfig.length) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </nav>
      
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Navigation;