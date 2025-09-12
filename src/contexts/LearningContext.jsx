import React, { createContext, useState, useCallback } from 'react';

export const LearningContext = createContext();

export const LearningProvider = ({ children }) => {
  const [completedTopics, setCompletedTopics] = useState(new Set());
  const [currentTopic, setCurrentTopic] = useState('jsx');
  const [showCode, setShowCode] = useState({});
  
  const markTopicComplete = useCallback((topic) => {
    setCompletedTopics(prev => new Set([...prev, topic]));
  }, []);
  
  const toggleShowCode = useCallback((conceptId) => {
    setShowCode(prev => ({
      ...prev,
      [conceptId]: !prev[conceptId]
    }));
  }, []);
  
  const resetProgress = useCallback(() => {
    setCompletedTopics(new Set());
    setShowCode({});
  }, []);
  
  return (
    <LearningContext.Provider value={{
      completedTopics,
      currentTopic,
      setCurrentTopic,
      markTopicComplete,
      showCode,
      toggleShowCode,
      resetProgress
    }}>
      {children}
    </LearningContext.Provider>
  );
};