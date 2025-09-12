import React, { useState, useEffect, useContext } from 'react';
import { ChevronRight, Check, Book, Target } from 'lucide-react';
import { LearningContext } from '../contexts/LearningContext';

const ConceptCard = ({ icon: Icon, title, description, lesson, children, conceptId, color = 'blue' }) => {
  const { completedTopics, markTopicComplete } = useContext(LearningContext);
  const [showLesson, setShowLesson] = useState(true);
  const isCompleted = completedTopics.has(conceptId);
  
  useEffect(() => {
    const timer = setTimeout(() => markTopicComplete(conceptId), 2000);
    return () => clearTimeout(timer);
  }, [conceptId, markTopicComplete]);
  
  const colorMap = {
    blue: 'from-blue-500 to-blue-600',
    green: 'from-green-500 to-green-600', 
    purple: 'from-purple-500 to-purple-600',
    orange: 'from-orange-500 to-orange-600',
    red: 'from-red-500 to-red-600',
    yellow: 'from-yellow-500 to-yellow-600',
    indigo: 'from-indigo-500 to-indigo-600',
    pink: 'from-pink-500 to-pink-600'
  };
  
  return (
    <section className="relative p-6 lg:p-8 rounded-2xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className={`p-3 rounded-xl bg-gradient-to-r ${colorMap[color]} text-white shadow-lg`}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
            <p className="text-gray-600 dark:text-gray-400">{description}</p>
          </div>
        </div>
        {isCompleted && (
          <div className="flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-medium">
            <Check className="w-4 h-4" />
            <span>Completed</span>
          </div>
        )}
      </div>
      
      {/* Lesson Section */}
      {lesson && (
        <div className="mb-6">
          <button
            onClick={() => setShowLesson(!showLesson)}
            className="flex items-center space-x-2 text-lg font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <Book className="w-5 h-5" />
            <span>Lesson: What is {title}?</span>
            <ChevronRight className={`w-4 h-4 transition-transform ${showLesson ? 'rotate-90' : ''}`} />
          </button>
          
          {showLesson && (
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-700">
              <div className="prose prose-sm dark:prose-invert max-w-none">
                {lesson}
              </div>
            </div>
          )}
        </div>
      )}
      
      {/* Interactive Demo */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <Target className="w-5 h-5 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Interactive Demo</h3>
        </div>
        <div className="space-y-6">
          {children}
        </div>
      </div>
    </section>
  );
};

export default ConceptCard;