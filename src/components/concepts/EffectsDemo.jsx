import React, { useState, useEffect, useRef } from 'react';
import { Repeat, ChevronRight, Check, Book, Target, Code, Copy } from 'lucide-react';

const EffectsDemo = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const intervalRef = useRef(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // State for UI controls
  const [showLesson, setShowLesson] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Effect 1: Runs on every render (no dependency array)
  useEffect(() => {
    document.title = `Count: ${count}`;
  });
  
  // Effect 2: Runs only on mount and unmount (empty dependency array)
  useEffect(() => {
    console.log('Component mounted!');
    setData('Initial data loaded');
    
    // Cleanup function - runs on unmount
    return () => {
      console.log('Component cleanup on unmount');
    };
  }, []);
  
  // Effect 3: Window resize with cleanup
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup to prevent memory leaks
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  // Effect 4: Timer with cleanup and dependencies
  useEffect(() => {
    if (isTimerRunning) {
      intervalRef.current = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    
    // Cleanup interval on effect cleanup
    return () => clearInterval(intervalRef.current);
  }, [isTimerRunning]);
  
  // Effect 5: Simulated API call with dependency
  useEffect(() => {
    if (count > 0 && count % 3 === 0) {
      setLoading(true);
      // Simulate API call
      const fetchData = async () => {
        try {
          await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay
          setPosts(prev => [
            ...prev, 
            { id: Date.now(), title: `Post ${count}`, content: `Content for post ${count}` }
          ]);
        } finally {
          setLoading(false);
        }
      };
      
      fetchData();
    }
  }, [count]); // Runs when count changes
  
  const resetTimer = () => {
    setTimer(0);
    setIsTimerRunning(false);
  };
  
  const handleCopy = () => {
    const codeText = `// useEffect Hook - Complete Guide

// Basic Syntax:
useEffect(() => {
  // Effect code here
  return () => {
    // Cleanup code here (optional)
  };
}, [dependencies]); // Dependency array (optional)

// 1. Effect runs after EVERY render (no dependency array)
useEffect(() => {
  document.title = \`Count: \${count}\`;
  console.log('Component rendered with count:', count);
}); // No dependency array = runs every render

// 2. Effect runs ONCE on mount (empty dependency array)
useEffect(() => {
  console.log('Component mounted!');
  
  // Simulate API call
  fetchUserData().then(data => setUser(data));
  
  // Cleanup function - runs when component unmounts
  return () => {
    console.log('Component will unmount - cleanup');
  };
}, []); // Empty array = runs once on mount

// 3. Effect with cleanup (event listeners, subscriptions)
useEffect(() => {
  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };
  
  const handleScroll = () => {
    setScrollY(window.scrollY);
  };
  
  // Add event listeners
  window.addEventListener('resize', handleResize);
  window.addEventListener('scroll', handleScroll);
  
  // Cleanup function - IMPORTANT to prevent memory leaks
  return () => {
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('scroll', handleScroll);
  };
}, []); // Runs once, cleanup on unmount

// 4. Effect with dependencies - runs when specific values change
useEffect(() => {
  if (userId) {
    fetchUserPosts(userId).then(posts => setPosts(posts));
  }
}, [userId]); // Only runs when userId changes

// Demo Implementation Examples:

// Document title effect
useEffect(() => {
  document.title = \`Count: \${count}\`;
}); // Updates title every render

// Timer with start/stop
useEffect(() => {
  if (isTimerRunning) {
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }
}, [isTimerRunning]);`;
    
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const lesson = (
    <div>
      <p className="mb-3">
        <strong>useEffect</strong> is React's way to handle side effects in function components. 
        It replaces lifecycle methods like componentDidMount, componentDidUpdate, and 
        componentWillUnmount, allowing you to run code after renders and clean up resources.
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>Side effects:</strong> API calls, subscriptions, timers, DOM manipulation</li>
        <li><strong>Dependency array:</strong> Controls when effect runs ([], [value], or no array)</li>
        <li><strong>Cleanup function:</strong> Prevents memory leaks and cancels operations</li>
        <li><strong>Effect timing:</strong> Runs after DOM updates, not during render</li>
        <li><strong>Multiple effects:</strong> Use separate effects for different concerns</li>
      </ul>
    </div>
  );

  return (
    <section className="relative p-6 lg:p-8 rounded-2xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg">
            <Repeat className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">useEffect Hook</h2>
            <p className="text-gray-600 dark:text-gray-400">Handle side effects and lifecycle events</p>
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
          <span>Lesson: What is useEffect Hook?</span>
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
        
        <div className="p-6 border rounded-xl bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 border-orange-200 dark:border-orange-700">
          <div className="space-y-6">
            
            {/* Effect 1: Every render */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-3">1. Effect on Every Render</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Document title updates with count (check browser tab)
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setCount(count + 1)}
                  className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors"
                >
                  Count: {count}
                </button>
                <span className="text-sm text-gray-500">No dependency array → runs every render</span>
              </div>
            </div>
            
            {/* Effect 2: Mount only */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-3">2. Effect on Mount Only</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Data: <strong>{data}</strong>
              </p>
              <span className="text-sm text-gray-500">Empty dependency array [] → runs once on mount</span>
            </div>
            
            {/* Effect 3: Window resize */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-3">3. Effect with Cleanup</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Window width: <strong>{windowWidth}px</strong>
              </p>
              <span className="text-sm text-gray-500">Resize browser window to see updates. Cleanup removes event listener.</span>
            </div>
            
            {/* Effect 4: Timer with dependencies */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-3">4. Effect with Dependencies</h4>
              <div className="flex items-center gap-4 mb-2">
                <span className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                  Timer: {timer}s
                </span>
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className={`px-4 py-2 text-white rounded-lg transition-colors ${
                    isTimerRunning 
                      ? 'bg-red-500 hover:bg-red-600' 
                      : 'bg-green-500 hover:bg-green-600'
                  }`}
                >
                  {isTimerRunning ? 'Stop' : 'Start'}
                </button>
                <button
                  onClick={resetTimer}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  Reset
                </button>
              </div>
              <span className="text-sm text-gray-500">Effect runs when isTimerRunning changes</span>
            </div>
            
            {/* Effect 5: API simulation */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-orange-800 dark:text-orange-200 mb-3">5. Effect for API Calls</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                Click count to {count % 3 === 0 && count > 0 ? 'trigger' : 'reach multiple of 3 and trigger'} API call simulation
              </p>
              
              {loading && (
                <div className="mb-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-600">
                  <span className="text-blue-600 dark:text-blue-400">Loading new post...</span>
                </div>
              )}
              
              <div className="mb-3">
                <button
                  onClick={() => setCount(count + 1)}
                  className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors mr-2"
                >
                  Increment: {count}
                </button>
                <span className="text-sm text-gray-500">
                  {count % 3 === 0 && count > 0 ? 'Will fetch!' : `${3 - (count % 3)} more to fetch`}
                </span>
              </div>
              
              {posts.length > 0 && (
                <div className="space-y-2">
                  <h5 className="font-medium text-gray-700 dark:text-gray-300">Fetched Posts:</h5>
                  {posts.slice(-3).map(post => (
                    <div key={post.id} className="p-2 bg-green-50 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-600">
                      <div className="text-sm font-medium text-green-700 dark:text-green-300">{post.title}</div>
                      <div className="text-xs text-green-600 dark:text-green-400">{post.content}</div>
                    </div>
                  ))}
                  {posts.length > 3 && (
                    <p className="text-xs text-gray-500">...and {posts.length - 3} more</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Code Block */}
      <div className="mt-6 border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800/50 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Code className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">useEffect Patterns & Implementation</span>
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
{`// useEffect Hook - Complete Guide

// Basic Syntax:
useEffect(() => {
  // Effect code here
  return () => {
    // Cleanup code here (optional)
  };
}, [dependencies]); // Dependency array (optional)

// 1. Effect runs after EVERY render (no dependency array)
useEffect(() => {
  document.title = \`Count: \${count}\`;
  console.log('Component rendered with count:', count);
}); // No dependency array = runs every render

// 2. Effect runs ONCE on mount (empty dependency array)
useEffect(() => {
  console.log('Component mounted!');
  
  // Simulate API call
  fetchUserData().then(data => setUser(data));
  
  // Cleanup function - runs when component unmounts
  return () => {
    console.log('Component will unmount - cleanup');
  };
}, []); // Empty array = runs once on mount

// 3. Effect with cleanup (event listeners, subscriptions)
useEffect(() => {
  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };
  
  const handleScroll = () => {
    setScrollY(window.scrollY);
  };
  
  // Add event listeners
  window.addEventListener('resize', handleResize);
  window.addEventListener('scroll', handleScroll);
  
  // Cleanup function - IMPORTANT to prevent memory leaks
  return () => {
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('scroll', handleScroll);
  };
}, []); // Runs once, cleanup on unmount

// 4. Effect with dependencies - runs when specific values change
useEffect(() => {
  if (userId) {
    fetchUserPosts(userId).then(posts => setPosts(posts));
  }
}, [userId]); // Only runs when userId changes

// 5. Timer/Interval with cleanup
useEffect(() => {
  let interval = null;
  
  if (isTimerRunning) {
    interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
  }
  
  return () => {
    if (interval) {
      clearInterval(interval);
    }
  };
}, [isTimerRunning]); // Runs when isTimerRunning changes

// Demo Implementation Examples:

// Document title effect
useEffect(() => {
  document.title = \`Count: \${count}\`;
}); // Updates title every render

// Window resize tracking
useEffect(() => {
  const handleResize = () => setWindowWidth(window.innerWidth);
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);

// Timer with start/stop
useEffect(() => {
  if (isTimerRunning) {
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }
}, [isTimerRunning]);

// Conditional API calls
useEffect(() => {
  if (count > 0 && count % 3 === 0) {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setPosts(prev => [...prev, { id: Date.now(), title: \`Post \${count}\` }]);
      setLoading(false);
    }, 1000);
  }
}, [count]);

// Key Takeaways:
// 1. Effects run after render, not during
// 2. Always clean up subscriptions and listeners
// 3. Use dependency arrays to control when effects run
// 4. Separate concerns into multiple effects
// 5. Handle async operations properly with cleanup`}
              </code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
};

export default EffectsDemo;