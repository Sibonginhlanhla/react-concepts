import React, { useState, useEffect, useCallback } from 'react';
import { Zap, ChevronRight, Check, Book, Target, Code, Copy } from 'lucide-react';

const CustomHooksDemo = () => {
  // State for UI controls
  const [showLesson, setShowLesson] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  // Custom hook implementations
  const useCounter = (initialValue = 0, step = 1) => {
    const [count, setCount] = useState(initialValue);
    
    const increment = useCallback(() => setCount(c => c + step), [step]);
    const decrement = useCallback(() => setCount(c => c - step), [step]);
    const reset = useCallback(() => setCount(initialValue), [initialValue]);
    const setValue = useCallback((value) => setCount(value), []);
    
    return { count, increment, decrement, reset, setValue };
  };
  
  const useDebounce = (value, delay) => {
    const [debouncedValue, setDebouncedValue] = useState(value);
    
    useEffect(() => {
      const handler = setTimeout(() => setDebouncedValue(value), delay);
      return () => clearTimeout(handler);
    }, [value, delay]);
    
    return debouncedValue;
  };
  
  const useLocalStorage = (key, initialValue) => {
    const [storedValue, setStoredValue] = useState(() => {
      try {
        if (typeof window === 'undefined') return initialValue;
        const item = window.localStorage.getItem(key);
        return item ? JSON.parse(item) : initialValue;
      } catch (error) {
        console.warn(`Error reading localStorage key "${key}":`, error);
        return initialValue;
      }
    });
    
    const setValue = useCallback((value) => {
      try {
        setStoredValue(value);
        if (typeof window !== 'undefined') {
          window.localStorage.setItem(key, JSON.stringify(value));
        }
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    }, [key]);
    
    const removeValue = useCallback(() => {
      try {
        setStoredValue(initialValue);
        if (typeof window !== 'undefined') {
          window.localStorage.removeItem(key);
        }
      } catch (error) {
        console.error(`Error removing localStorage key "${key}":`, error);
      }
    }, [key, initialValue]);
    
    return [storedValue, setValue, removeValue];
  };
  
  const useToggle = (initialValue = false) => {
    const [value, setValue] = useState(initialValue);
    
    const toggle = useCallback(() => setValue(v => !v), []);
    const setTrue = useCallback(() => setValue(true), []);
    const setFalse = useCallback(() => setValue(false), []);
    
    return [value, toggle, setTrue, setFalse];
  };
  
  const useFetch = (url, options = {}) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    
    const fetchData = useCallback(async () => {
      if (!url) return;
      
      setLoading(true);
      setError(null);
      
      try {
        // Simulate API call for demo
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockData = {
          id: Date.now(),
          message: `Mock data fetched from ${url}`,
          timestamp: new Date().toISOString(),
          ...options.mockData
        };
        setData(mockData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, [url, options.mockData]);
    
    useEffect(() => {
      if (options.immediate !== false) {
        fetchData();
      }
    }, [fetchData, options.immediate]);
    
    const refetch = useCallback(() => fetchData(), [fetchData]);
    
    return { data, loading, error, refetch };
  };
  
  const useInterval = (callback, delay) => {
    const savedCallback = React.useRef();
    
    useEffect(() => {
      savedCallback.current = callback;
    }, [callback]);
    
    useEffect(() => {
      if (delay === null) return;
      
      const tick = () => savedCallback.current();
      const id = setInterval(tick, delay);
      return () => clearInterval(id);
    }, [delay]);
  };
  
  // Demo state using custom hooks
  const { count, increment, decrement, reset } = useCounter(0, 2);
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  const [savedCount, setSavedCount, removeSavedCount] = useLocalStorage('custom-hooks-demo-count', 0);
  const [isTimerRunning, toggleTimer, startTimer, stopTimer] = useToggle(false);
  const [timerCount, setTimerCount] = useState(0);
  const { data: apiData, loading: apiLoading, error: apiError, refetch } = useFetch('/api/demo', { 
    immediate: false,
    mockData: { source: 'Custom Hooks Demo' }
  });
  
  // Timer effect using useInterval custom hook
  useInterval(() => {
    if (isTimerRunning) {
      setTimerCount(c => c + 1);
    }
  }, isTimerRunning ? 1000 : null);
  
  // Search effect
  useEffect(() => {
    if (debouncedSearch) {
      console.log('Searching for:', debouncedSearch);
    }
  }, [debouncedSearch]);
  
  const handleCopy = () => {
    const codeText = `// Custom Hooks - Complete Guide

// 1. useCounter - Enhanced counter with step
const useCounter = (initialValue = 0, step = 1) => {
  const [count, setCount] = useState(initialValue);
  
  const increment = useCallback(() => setCount(c => c + step), [step]);
  const decrement = useCallback(() => setCount(c => c - step), [step]);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);
  const setValue = useCallback((value) => setCount(value), []);
  
  return { count, increment, decrement, reset, setValue };
};

// 2. useDebounce - Delay value updates
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  
  return debouncedValue;
};

// 3. useLocalStorage - Persistent state
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });
  
  const setValue = useCallback((value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [key]);
  
  return [storedValue, setValue];
};

// 4. useToggle - Boolean state management
const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);
  
  const toggle = useCallback(() => setValue(v => !v), []);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  
  return [value, toggle, setTrue, setFalse];
};

// 5. useFetch - API data fetching
const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(url, options);
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [url]);
  
  useEffect(() => {
    fetchData();
  }, [fetchData]);
  
  return { data, loading, error, refetch: fetchData };
};

// 6. useInterval - Declarative intervals
const useInterval = (callback, delay) => {
  const savedCallback = useRef();
  
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);
  
  useEffect(() => {
    if (delay === null) return;
    
    const tick = () => savedCallback.current();
    const id = setInterval(tick, delay);
    return () => clearInterval(id);
  }, [delay]);
};`;
    
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const lesson = (
    <div>
      <p className="mb-3">
        <strong>Custom Hooks</strong> are JavaScript functions that start with "use" and can call other React hooks. 
        They allow you to extract component logic into reusable functions, making your components cleaner and 
        promoting code reuse across your application.
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>Naming convention:</strong> Must start with "use" prefix for React to recognize them as hooks</li>
        <li><strong>Encapsulate logic:</strong> Combine multiple built-in hooks to create complex functionality</li>
        <li><strong>Share stateful logic:</strong> Reuse the same logic across different components</li>
        <li><strong>Cleaner components:</strong> Extract complex state management from component files</li>
        <li><strong>Testable:</strong> Can be tested independently from components</li>
        <li><strong>Composable:</strong> Custom hooks can use other custom hooks</li>
      </ul>
    </div>
  );

  return (
    <section className="relative p-6 lg:p-8 rounded-2xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Custom Hooks</h2>
            <p className="text-gray-600 dark:text-gray-400">Extract and reuse stateful logic across components</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-medium">
          <Check className="w-4 h-4" />
          <span>Completed</span>
        </div>
      </div>
      
      {/* Lesson Section */}
      <div className="mb-6">
        <button
          onClick={() => setShowLesson(!showLesson)}
          className="flex items-center space-x-2 text-lg font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <Book className="w-5 h-5" />
          <span>Lesson: What are Custom Hooks?</span>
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
      
      {/* Interactive Demo */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-4">
          <Target className="w-5 h-5 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Interactive Demo</h3>
        </div>
        
        <div className="p-6 border rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border-green-200 dark:border-green-700">
          <div className="space-y-6">
            
            {/* 1. useCounter Hook */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">1. useCounter Hook (step: 2)</h4>
              <div className="flex items-center space-x-4">
                <button onClick={decrement} className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors">-2</button>
                <span className="text-2xl font-bold text-green-600 dark:text-green-400 min-w-[60px] text-center">{count}</span>
                <button onClick={increment} className="px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors">+2</button>
                <button onClick={reset} className="px-3 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors">Reset</button>
              </div>
              <p className="text-sm text-gray-500 mt-2">Custom hook encapsulates counter logic with configurable step</p>
            </div>
            
            {/* 2. useDebounce Hook */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">2. useDebounce Hook (500ms delay)</h4>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 border border-green-200 dark:border-green-600 rounded-lg focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:text-white"
                placeholder="Type to search (debounced)..."
              />
              <div className="mt-3 grid md:grid-cols-2 gap-3">
                <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    <strong>Immediate value:</strong> "{searchTerm}"
                  </p>
                </div>
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <p className="text-sm text-green-600 dark:text-green-400">
                    <strong>Debounced value:</strong> "{debouncedSearch}"
                  </p>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-2">Delays search execution until user stops typing (check console)</p>
            </div>
            
            {/* 3. useLocalStorage Hook */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">3. useLocalStorage Hook</h4>
              <div className="flex items-center space-x-4">
                <button onClick={() => setSavedCount(savedCount - 1)} className="px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors">-</button>
                <span className="text-xl font-bold text-green-600 dark:text-green-400 min-w-[60px] text-center">{savedCount}</span>
                <button onClick={() => setSavedCount(savedCount + 1)} className="px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors">+</button>
                <button onClick={removeSavedCount} className="px-3 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors">Clear</button>
              </div>
              <p className="text-sm text-gray-500 mt-2">Value persists in localStorage - refresh page to verify</p>
            </div>
            
            {/* 4. useToggle Hook */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">4. useToggle + useInterval Hooks</h4>
              <div className="flex items-center space-x-4 mb-3">
                <button
                  onClick={toggleTimer}
                  className={`px-4 py-2 text-white rounded-lg transition-colors ${
                    isTimerRunning ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
                  }`}
                >
                  {isTimerRunning ? 'Stop' : 'Start'} Timer
                </button>
                <button onClick={startTimer} className="px-3 py-2 bg-green-400 hover:bg-green-500 text-white rounded-lg transition-colors">Start</button>
                <button onClick={stopTimer} className="px-3 py-2 bg-red-400 hover:bg-red-500 text-white rounded-lg transition-colors">Stop</button>
                <button onClick={() => setTimerCount(0)} className="px-3 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors">Reset</button>
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <p className="text-green-700 dark:text-green-300">
                  <strong>Timer:</strong> {timerCount}s {isTimerRunning && <span className="animate-pulse">⏱️</span>}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Status: {isTimerRunning ? 'Running' : 'Stopped'}
                </p>
              </div>
              <p className="text-sm text-gray-500 mt-2">useToggle manages boolean state, useInterval handles timing</p>
            </div>
            
            {/* 5. useFetch Hook */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">5. useFetch Hook (Mock API)</h4>
              <div className="mb-3">
                <button
                  onClick={refetch}
                  disabled={apiLoading}
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white rounded-lg transition-colors"
                >
                  {apiLoading ? 'Fetching...' : 'Fetch Data'}
                </button>
              </div>
              
              {apiLoading && (
                <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-600">
                  <div className="flex items-center">
                    <div className="animate-spin w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full mr-2"></div>
                    <span className="text-blue-700 dark:text-blue-300">Loading data...</span>
                  </div>
                </div>
              )}
              
              {apiError && (
                <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-600">
                  <p className="text-red-700 dark:text-red-300"><strong>Error:</strong> {apiError}</p>
                </div>
              )}
              
              {apiData && !apiLoading && (
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-600">
                  <h5 className="font-medium text-green-800 dark:text-green-200 mb-2">Fetched Data:</h5>
                  <div className="text-sm text-green-700 dark:text-green-300 space-y-1">
                    <p><strong>ID:</strong> {apiData.id}</p>
                    <p><strong>Message:</strong> {apiData.message}</p>
                    <p><strong>Source:</strong> {apiData.source}</p>
                    <p><strong>Timestamp:</strong> {new Date(apiData.timestamp).toLocaleTimeString()}</p>
                  </div>
                </div>
              )}
              
              <p className="text-sm text-gray-500 mt-2">Custom hook manages loading states and API calls</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Code Block */}
      <div className="mt-6 border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800/50 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Code className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Custom Hooks Implementation & Patterns</span>
            <span className="px-2 py-1 text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded">
              javascript
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowCode(!showCode)}
              className="px-3 py-1.5 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            >
              {showCode ? 'Hide Code' : 'View Code'}
            </button>
            {showCode && (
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
        {showCode && (
          <div className="relative">
            <pre className="p-4 bg-gray-900 text-sm overflow-x-auto max-h-96">
              <code className="text-gray-100 whitespace-pre-wrap">
{`// Custom Hooks - Complete Implementation Guide

// 1. useCounter - Enhanced counter with configurable step
const useCounter = (initialValue = 0, step = 1) => {
  const [count, setCount] = useState(initialValue);
  
  const increment = useCallback(() => setCount(c => c + step), [step]);
  const decrement = useCallback(() => setCount(c => c - step), [step]);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);
  const setValue = useCallback((value) => setCount(value), []);
  
  return { count, increment, decrement, reset, setValue };
};

// Usage:
const MyComponent = () => {
  const { count, increment, decrement, reset } = useCounter(0, 2);
  // ...
};

// 2. useDebounce - Delay value updates
const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler); // Cleanup timeout
  }, [value, delay]);
  
  return debouncedValue;
};

// Usage:
const SearchComponent = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  
  useEffect(() => {
    // API call only happens after user stops typing for 500ms
    if (debouncedSearch) {
      performSearch(debouncedSearch);
    }
  }, [debouncedSearch]);
};

// 3. useLocalStorage - Persistent state with error handling
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(\`Error reading localStorage key "\${key}":\`, error);
      return initialValue;
    }
  });
  
  const setValue = useCallback((value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(\`Error setting localStorage key "\${key}":\`, error);
    }
  }, [key]);
  
  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue);
      window.localStorage.removeItem(key);
    } catch (error) {
      console.error(\`Error removing localStorage key "\${key}":\`, error);
    }
  }, [key, initialValue]);
  
  return [storedValue, setValue, removeValue];
};

// 4. useToggle - Boolean state management with utilities
const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);
  
  const toggle = useCallback(() => setValue(v => !v), []);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  
  return [value, toggle, setTrue, setFalse];
};

// Usage:
const Modal = () => {
  const [isOpen, toggle, open, close] = useToggle(false);
  
  return (
    <div>
      <button onClick={open}>Open Modal</button>
      {isOpen && <ModalComponent onClose={close} />}
    </div>
  );
};

// 5. useFetch - Complete data fetching with states
const useFetch = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const fetchData = useCallback(async () => {
    if (!url) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(url, options);
      if (!response.ok) throw new Error('Network response was not ok');
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [url]);
  
  useEffect(() => {
    if (options.immediate !== false) {
      fetchData();
    }
  }, [fetchData, options.immediate]);
  
  const refetch = useCallback(() => fetchData(), [fetchData]);
  
  return { data, loading, error, refetch };
};

// 6. useInterval - Declarative intervals that clean up properly
const useInterval = (callback, delay) => {
  const savedCallback = useRef();
  
  // Remember the latest callback
  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);
  
  // Set up the interval
  useEffect(() => {
    if (delay === null) return; // Pause if delay is null
    
    const tick = () => savedCallback.current();
    const id = setInterval(tick, delay);
    return () => clearInterval(id); // Cleanup
  }, [delay]);
};

// Usage:
const Timer = () => {
  const [count, setCount] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  
  useInterval(() => {
    setCount(count + 1);
  }, isRunning ? 1000 : null); // Pass null to pause
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? 'Pause' : 'Resume'}
      </button>
    </div>
  );
};

// Custom Hook Best Practices:

// 1. Always start with "use" prefix
// 2. Return consistent data structures (objects or arrays)
// 3. Use useCallback for function returns to prevent unnecessary re-renders
// 4. Handle edge cases and errors gracefully
// 5. Add cleanup for subscriptions and timers
// 6. Make hooks configurable with options
// 7. Document expected parameters and return values

// Example of composing custom hooks:
const useSearchWithHistory = (initialTerm = '') => {
  const [searchTerm, setSearchTerm] = useState(initialTerm);
  const debouncedSearch = useDebounce(searchTerm, 300);
  const [searchHistory, setSearchHistory] = useLocalStorage('search-history', []);
  
  const addToHistory = useCallback((term) => {
    if (term && !searchHistory.includes(term)) {
      setSearchHistory(prev => [term, ...prev.slice(0, 9)]); // Keep last 10
    }
  }, [searchHistory, setSearchHistory]);
  
  useEffect(() => {
    if (debouncedSearch) {
      addToHistory(debouncedSearch);
    }
  }, [debouncedSearch, addToHistory]);
  
  return {
    searchTerm,
    setSearchTerm,
    debouncedSearch,
    searchHistory,
    clearHistory: () => setSearchHistory([])
  };
};`}
              </code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
};

export default CustomHooksDemo;