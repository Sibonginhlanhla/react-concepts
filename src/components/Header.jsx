import React, { useContext } from 'react';
import { BookOpen, Sun, Moon } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';
import { LearningContext } from '../contexts/LearningContext';
import { conceptsConfig } from './Navigation';

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { currentTopic, completedTopics } = useContext(LearningContext);
  
  const currentConcept = conceptsConfig.find(c => c.id === currentTopic);
  
  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="lg:ml-80 p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
          <div className="mt-12 lg:mt-0">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {currentConcept?.label || 'React Concepts'}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Master React fundamentals through interactive examples
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-3 text-sm bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-xl">
              <BookOpen className="w-4 h-4 text-gray-500" />
              <span className="text-gray-700 dark:text-gray-300">
                {completedTopics.size}/{conceptsConfig.length} completed
              </span>
            </div>
            
            <button
              onClick={toggleTheme}
              className="p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors border border-gray-200 dark:border-gray-700"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;