import React, { useState, useCallback, useContext } from 'react';
import { Code, Copy, Check } from 'lucide-react';
import { LearningContext } from '../contexts/LearningContext';

const CodeBlock = ({ title, language = 'javascript', children, conceptId }) => {
  const { showCode, toggleShowCode } = useContext(LearningContext);
  const [copied, setCopied] = useState(false);
  
  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [children]);
  
  const isVisible = showCode[conceptId];
  
  return (
    <div className="mt-6 border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800/50 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <Code className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{title}</span>
          {language && (
            <span className="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded">
              {language}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => toggleShowCode(conceptId)}
            className="px-3 py-1.5 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
          >
            {isVisible ? 'Hide Code' : 'View Code'}
          </button>
          {isVisible && (
            <button
              onClick={handleCopy}
              className="p-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              title="Copy to clipboard"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          )}
        </div>
      </div>
      {isVisible && (
        <div className="relative">
          <pre className="p-4 bg-gray-900 text-sm overflow-x-auto max-h-96">
            <code className="text-gray-100 whitespace-pre-wrap">
              {children}
            </code>
          </pre>
        </div>
      )}
    </div>
  );
};

export default CodeBlock;