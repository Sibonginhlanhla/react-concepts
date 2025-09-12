import React, { useState, useMemo, useCallback, memo, useRef, useEffect } from 'react';
import { Cpu, ChevronRight, Check, Book, Target, Code, Copy } from 'lucide-react';

const PerformanceDemo = () => {
  // State for demos
  const [count, setCount] = useState(0);
  const [filter, setFilter] = useState('');
  const [items] = useState(() => Array.from({ length: 1000 }, (_, i) => ({ 
    id: i, 
    name: `Item ${i}`, 
    value: Math.random() * 100,
    category: i % 3 === 0 ? 'A' : i % 3 === 1 ? 'B' : 'C',
    active: Math.random() > 0.5
  })));
  const [showExpensiveList, setShowExpensiveList] = useState(false);
  const [renderCount, setRenderCount] = useState(0);
  
  // UI state
  const [showLesson, setShowLesson] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Performance tracking
  const renderTimes = useRef([]);
  const performanceStart = useRef(null);
  
  // Track render performance
  useEffect(() => {
    if (performanceStart.current) {
      const renderTime = performance.now() - performanceStart.current;
      renderTimes.current = [...renderTimes.current.slice(-9), renderTime];
    }
  });
  
  // Start performance tracking before render
  performanceStart.current = performance.now();
  
  // Expensive calculation without memoization (BAD)
  const expensiveSumBad = () => {
    console.log('🐌 Calculating expensive sum WITHOUT memoization...');
    let sum = 0;
    for (let i = 0; i < 1000000; i++) {
      sum += Math.random();
    }
    return items.reduce((acc, item) => acc + item.value, sum);
  };
  
  // Expensive calculation WITH memoization (GOOD)
  const expensiveSumGood = useMemo(() => {
    console.log('🚀 Calculating expensive sum WITH memoization...');
    let sum = 0;
    for (let i = 0; i < 1000000; i++) {
      sum += Math.random();
    }
    return items.reduce((acc, item) => acc + item.value, sum);
  }, [items]);
  
  // Filtered items WITH memoization
  const filteredItems = useMemo(() => {
    console.log('🔍 Filtering items...');
    return items.filter(item => 
      item.name.toLowerCase().includes(filter.toLowerCase()) ||
      item.category.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);
  
  // Memoized callback for item actions
  const handleItemClick = useCallback((itemId, action) => {
    console.log('Item action:', itemId, action);
  }, []);
  
  // Non-memoized callback (BAD)
  const handleItemClickBad = (itemId, action) => {
    console.log('Item action (bad):', itemId, action);
  };
  
  // Memoized list item component (GOOD)
  const OptimizedListItem = memo(({ item, onClick }) => {
    const renderCountRef = useRef(0);
    renderCountRef.current++;
    
    return (
      <div className="flex items-center justify-between p-2 bg-white dark:bg-gray-800 rounded border hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors">
        <div className="flex items-center space-x-3">
          <span className={`w-3 h-3 rounded-full ${item.active ? 'bg-green-500' : 'bg-gray-300'}`}></span>
          <span className="font-medium text-purple-700 dark:text-purple-300">{item.name}</span>
          <span className="text-xs px-2 py-1 bg-purple-100 dark:bg-purple-900/30 rounded">{item.category}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">{item.value.toFixed(1)}</span>
          <span className="text-xs text-purple-400">R:{renderCountRef.current}</span>
          <button
            onClick={() => onClick(item.id, 'edit')}
            className="px-2 py-1 bg-purple-500 hover:bg-purple-600 text-white text-xs rounded transition-colors"
          >
            Edit
          </button>
        </div>
      </div>
    );
  });
  
  // Non-memoized list item component (BAD)
  const UnoptimizedListItem = ({ item, onClick }) => {
    const renderCountRef = useRef(0);
    renderCountRef.current++;
    
    return (
      <div className="flex items-center justify-between p-2 bg-white dark:bg-gray-800 rounded border hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
        <div className="flex items-center space-x-3">
          <span className={`w-3 h-3 rounded-full ${item.active ? 'bg-green-500' : 'bg-gray-300'}`}></span>
          <span className="font-medium text-red-700 dark:text-red-300">{item.name}</span>
          <span className="text-xs px-2 py-1 bg-red-100 dark:bg-red-900/30 rounded">{item.category}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-500">{item.value.toFixed(1)}</span>
          <span className="text-xs text-red-400">R:{renderCountRef.current}</span>
          <button
            onClick={() => onClick(item.id, 'edit')}
            className="px-2 py-1 bg-red-500 hover:bg-red-600 text-white text-xs rounded transition-colors"
          >
            Edit
          </button>
        </div>
      </div>
    );
  };
  
  const handleCopy = () => {
    const codeText = `// Performance Optimization - Complete Guide

// 1. useMemo - Memoize expensive calculations
const expensiveSum = useMemo(() => {
  console.log('Calculating expensive sum...');
  return items.reduce((sum, item) => sum + item.value, 0);
}, [items]); // Only recalculates when items change

// Without useMemo (recalculates every render):
const expensiveSumBad = items.reduce((sum, item) => sum + item.value, 0);

// 2. useMemo for filtering/sorting large datasets
const filteredItems = useMemo(() => {
  return items.filter(item => 
    item.name.toLowerCase().includes(filter.toLowerCase())
  );
}, [items, filter]); // Recalculates only when items or filter changes

// 3. useCallback - Memoize function references
const handleItemClick = useCallback((itemId, action) => {
  console.log('Item clicked:', itemId, action);
  // Perform action...
}, []); // Function reference stays the same

// Without useCallback (new function every render):
const handleItemClickBad = (itemId, action) => {
  console.log('Item clicked:', itemId, action);
};

// 4. React.memo - Prevent unnecessary re-renders
const OptimizedListItem = memo(({ item, onClick }) => {
  return (
    <div onClick={() => onClick(item.id)}>
      {item.name} - {item.value}
    </div>
  );
}); // Only re-renders when props actually change

// Without memo (re-renders on every parent render):
const UnoptimizedListItem = ({ item, onClick }) => {
  return (
    <div onClick={() => onClick(item.id)}>
      {item.name} - {item.value}
    </div>
  );
};

// 5. Performance monitoring
const useRenderTimes = () => {
  const renderTimes = useRef([]);
  const performanceStart = useRef(null);
  
  useEffect(() => {
    if (performanceStart.current) {
      const renderTime = performance.now() - performanceStart.current;
      renderTimes.current = [...renderTimes.current.slice(-9), renderTime];
    }
  });
  
  performanceStart.current = performance.now();
  
  return renderTimes.current;
};

// 6. Optimized list rendering
const OptimizedList = ({ items, filter }) => {
  const filteredItems = useMemo(() => {
    return items.filter(item => 
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);
  
  const handleItemAction = useCallback((itemId, action) => {
    switch (action) {
      case 'edit':
        editItem(itemId);
        break;
      case 'delete':
        deleteItem(itemId);
        break;
    }
  }, []);
  
  return (
    <div>
      {filteredItems.map(item => (
        <OptimizedListItem 
          key={item.id}
          item={item}
          onAction={handleItemAction}
        />
      ))}
    </div>
  );
};`;
    
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const lesson = (
    <div>
      <p className="mb-3">
        <strong>Performance Optimization</strong> in React prevents unnecessary re-renders and expensive 
        calculations through memoization techniques. The goal is to minimize wasted computational work 
        while maintaining a responsive user interface, especially important for complex applications with 
        large datasets or expensive operations.
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>useMemo:</strong> Memoizes expensive calculations - only recalculates when dependencies change</li>
        <li><strong>useCallback:</strong> Memoizes function references to prevent child component re-renders</li>
        <li><strong>React.memo:</strong> Higher-order component that prevents re-renders when props haven't changed</li>
        <li><strong>Profiling:</strong> Measure performance impact before and after optimization</li>
        <li><strong>Avoid premature optimization:</strong> Only optimize when you have actual performance issues</li>
        <li><strong>Bundle size:</strong> Consider code-splitting and lazy loading for better performance</li>
      </ul>
    </div>
  );

  const averageRenderTime = renderTimes.current.length > 0 
    ? renderTimes.current.reduce((a, b) => a + b, 0) / renderTimes.current.length 
    : 0;

  return (
    <section className="relative p-6 lg:p-8 rounded-2xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Performance Optimization</h2>
            <p className="text-gray-600 dark:text-gray-400">Optimize React apps with memoization techniques</p>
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
          <span>Lesson: What is Performance Optimization?</span>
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
        
        <div className="p-6 border rounded-xl bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 border-purple-200 dark:border-purple-700">
          <div className="space-y-6">
            
            {/* Performance Monitor */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-3">Performance Monitor</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded border">
                  <p className="text-sm text-purple-600 dark:text-purple-400">Render Count</p>
                  <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">{renderCount}</p>
                </div>
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded border">
                  <p className="text-sm text-purple-600 dark:text-purple-400">Avg Render Time</p>
                  <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">
                    {averageRenderTime.toFixed(2)}ms
                  </p>
                </div>
                <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded border">
                  <p className="text-sm text-purple-600 dark:text-purple-400">Total Items</p>
                  <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">{items.length}</p>
                </div>
              </div>
              <button
                onClick={() => {
                  setRenderCount(prev => prev + 1);
                  setCount(prev => prev + 1);
                }}
                className="mt-3 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
              >
                Force Re-render ({count})
              </button>
            </div>
            
            {/* useMemo Example */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-3">1. useMemo - Expensive Calculations</h4>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded border border-red-200 dark:border-red-600">
                  <h5 className="font-medium text-red-800 dark:text-red-200 mb-2">Without useMemo (BAD)</h5>
                  <p className="text-red-600 dark:text-red-400 text-sm mb-2">
                    Recalculates every render: <strong>{expensiveSumBad().toFixed(2)}</strong>
                  </p>
                  <p className="text-xs text-red-500">Check console - calculates every render!</p>
                </div>
                <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-600">
                  <h5 className="font-medium text-green-800 dark:text-green-200 mb-2">With useMemo (GOOD)</h5>
                  <p className="text-green-600 dark:text-green-400 text-sm mb-2">
                    Cached result: <strong>{expensiveSumGood.toFixed(2)}</strong>
                  </p>
                  <p className="text-xs text-green-500">Only calculates when items change!</p>
                </div>
              </div>
            </div>
            
            {/* Filter with useMemo */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-3">2. Memoized Filtering</h4>
              <input
                type="text"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full p-3 border border-purple-200 dark:border-purple-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
                placeholder="Filter items by name or category (A, B, C)..."
              />
              <div className="mt-3 flex items-center justify-between">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {filteredItems.length} of {items.length} items
                </p>
                <p className="text-xs text-purple-500">
                  Check console for filter operations
                </p>
              </div>
            </div>
            
            {/* List Rendering Comparison */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-3">3. List Rendering Comparison</h4>
              
              <div className="mb-4">
                <button
                  onClick={() => setShowExpensiveList(!showExpensiveList)}
                  className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
                >
                  {showExpensiveList ? 'Hide' : 'Show'} Performance Comparison
                </button>
              </div>
              
              {showExpensiveList && (
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-medium text-red-800 dark:text-red-200 mb-2">Unoptimized List (BAD)</h5>
                    <div className="space-y-1 max-h-40 overflow-y-auto border border-red-200 dark:border-red-600 rounded p-2">
                      {filteredItems.slice(0, 10).map(item => (
                        <UnoptimizedListItem 
                          key={item.id} 
                          item={item} 
                          onClick={handleItemClickBad}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-red-500 mt-2">
                      Every item re-renders when parent re-renders
                    </p>
                  </div>
                  
                  <div>
                    <h5 className="font-medium text-green-800 dark:text-green-200 mb-2">Optimized List (GOOD)</h5>
                    <div className="space-y-1 max-h-40 overflow-y-auto border border-green-200 dark:border-green-600 rounded p-2">
                      {filteredItems.slice(0, 10).map(item => (
                        <OptimizedListItem 
                          key={item.id} 
                          item={item} 
                          onClick={handleItemClick}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-green-500 mt-2">
                      Items only re-render when their props change
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            {/* Performance Tips */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-3">Performance Tips</h4>
              <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <p><strong>✅ DO:</strong> Profile before optimizing - use React DevTools Profiler</p>
                <p><strong>✅ DO:</strong> Optimize components that re-render frequently</p>
                <p><strong>✅ DO:</strong> Move state down to minimize re-renders</p>
                <p><strong>❌ DON'T:</strong> Optimize everything - memoization has overhead</p>
                <p><strong>❌ DON'T:</strong> Forget dependency arrays in useMemo/useCallback</p>
                <p><strong>❌ DON'T:</strong> Use object/array literals in render</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Code Block */}
      <div className="mt-6 border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800/50 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Code className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Performance Optimization Patterns</span>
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
{`// Performance Optimization - Complete Implementation Guide

// 1. useMemo - Memoize expensive calculations
const expensiveSum = useMemo(() => {
  console.log('Calculating expensive sum...');
  // Expensive operation
  let sum = 0;
  for (let i = 0; i < 1000000; i++) {
    sum += Math.random();
  }
  return items.reduce((acc, item) => acc + item.value, sum);
}, [items]); // Only recalculates when items change

// Without useMemo (recalculates every render - BAD):
const expensiveSumBad = () => {
  console.log('Recalculating on every render!');
  let sum = 0;
  for (let i = 0; i < 1000000; i++) {
    sum += Math.random();
  }
  return items.reduce((acc, item) => acc + item.value, sum);
};

// 2. useMemo for filtering/sorting large datasets
const filteredItems = useMemo(() => {
  console.log('Filtering items...');
  return items.filter(item => 
    item.name.toLowerCase().includes(filter.toLowerCase()) ||
    item.category.toLowerCase().includes(filter.toLowerCase())
  );
}, [items, filter]); // Only refilters when items or filter changes

const sortedItems = useMemo(() => {
  return [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'value':
        return b.value - a.value;
      case 'category':
        return a.category.localeCompare(b.category);
      default:
        return 0;
    }
  });
}, [filteredItems, sortBy]);

// 3. useCallback - Memoize function references
const handleItemClick = useCallback((itemId, action) => {
  console.log('Item clicked:', itemId, action);
  
  switch (action) {
    case 'edit':
      setEditingItem(itemId);
      break;
    case 'delete':
      setItems(prev => prev.filter(item => item.id !== itemId));
      break;
    case 'toggle':
      setItems(prev => prev.map(item => 
        item.id === itemId 
          ? { ...item, active: !item.active }
          : item
      ));
      break;
  }
}, []); // No dependencies - function never changes

// Without useCallback (new function every render - BAD):
const handleItemClickBad = (itemId, action) => {
  console.log('New function created every render');
  // Same logic but creates new function reference
};

// 4. React.memo - Prevent unnecessary re-renders
const OptimizedListItem = memo(({ item, onClick }) => {
  console.log('Rendering OptimizedListItem:', item.id);
  
  return (
    <div className="list-item">
      <span>{item.name}</span>
      <span>{item.value}</span>
      <button onClick={() => onClick(item.id, 'edit')}>
        Edit
      </button>
    </div>
  );
}); // Only re-renders when props actually change

// Custom comparison function for complex props
const OptimizedComplexItem = memo(({ item, settings, onClick }) => {
  return (
    <div>
      {/* Component content */}
    </div>
  );
}, (prevProps, nextProps) => {
  // Custom comparison - return true if props are equal
  return (
    prevProps.item.id === nextProps.item.id &&
    prevProps.item.name === nextProps.item.name &&
    prevProps.settings.theme === nextProps.settings.theme &&
    prevProps.onClick === nextProps.onClick
  );
});

// 5. Performance monitoring and tracking
const useRenderTimes = () => {
  const renderTimes = useRef([]);
  const performanceStart = useRef(null);
  
  useEffect(() => {
    if (performanceStart.current) {
      const renderTime = performance.now() - performanceStart.current;
      renderTimes.current = [...renderTimes.current.slice(-9), renderTime];
    }
  });
  
  // Mark render start
  performanceStart.current = performance.now();
  
  return {
    renderTimes: renderTimes.current,
    averageRenderTime: renderTimes.current.length > 0 
      ? renderTimes.current.reduce((a, b) => a + b, 0) / renderTimes.current.length 
      : 0
  };
};

// 6. Optimized list rendering with virtualization concept
const OptimizedList = ({ items, filter, onItemAction }) => {
  const filteredItems = useMemo(() => {
    return items.filter(item => 
      item.name.toLowerCase().includes(filter.toLowerCase())
    );
  }, [items, filter]);
  
  const handleItemAction = useCallback((itemId, action) => {
    onItemAction(itemId, action);
  }, [onItemAction]);
  
  // For large lists, consider windowing/virtualization
  const visibleItems = useMemo(() => {
    return filteredItems.slice(0, 100); // Show only first 100 items
  }, [filteredItems]);
  
  return (
    <div className="optimized-list">
      {visibleItems.map(item => (
        <OptimizedListItem 
          key={item.id}
          item={item}
          onClick={handleItemAction}
        />
      ))}
      {filteredItems.length > 100 && (
        <div className="load-more">
          {filteredItems.length - 100} more items...
        </div>
      )}
    </div>
  );
};

// 7. Performance best practices patterns

// ✅ GOOD: Move state down to minimize re-renders
const UserProfile = () => {
  const [name, setName] = useState('');
  // Only this component re-renders when name changes
  
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <ExpensiveChart /> {/* Won't re-render */}
    </div>
  );
};

// ❌ BAD: State too high up causes unnecessary re-renders
const App = () => {
  const [name, setName] = useState('');
  // All children re-render when name changes
  
  return (
    <div>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <ExpensiveChart /> {/* Re-renders unnecessarily */}
      <LargeDataTable /> {/* Re-renders unnecessarily */}
    </div>
  );
};

// ✅ GOOD: Stable references
const StableReferencesExample = () => {
  const [items, setItems] = useState([]);
  
  const config = useMemo(() => ({
    theme: 'dark',
    showDetails: true
  }), []);
  
  const handleAdd = useCallback((newItem) => {
    setItems(prev => [...prev, newItem]);
  }, []);
  
  return (
    <ItemList 
      items={items}
      config={config}
      onAdd={handleAdd}
    />
  );
};

// ❌ BAD: New objects/functions every render
const UnstableReferencesExample = () => {
  const [items, setItems] = useState([]);
  
  return (
    <ItemList 
      items={items}
      config={{ theme: 'dark', showDetails: true }} // New object every render
      onAdd={(newItem) => setItems(prev => [...prev, newItem])} // New function every render
    />
  );
};

// 8. Advanced optimization patterns

// Splitting expensive operations
const useExpensiveComputation = (data) => {
  return useMemo(() => {
    // Split into smaller chunks if data is large
    const chunkSize = 1000;
    const results = [];
    
    for (let i = 0; i < data.length; i += chunkSize) {
      const chunk = data.slice(i, i + chunkSize);
      results.push(processChunk(chunk));
    }
    
    return results.flat();
  }, [data]);
};

// Debouncing expensive operations
const useDebounced = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);
  
  return debouncedValue;
};

// Usage:
const SearchComponent = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounced(query, 300);
  
  const expensiveSearchResults = useMemo(() => {
    if (!debouncedQuery) return [];
    return performExpensiveSearch(debouncedQuery);
  }, [debouncedQuery]);
  
  return (
    <div>
      <input 
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <SearchResults results={expensiveSearchResults} />
    </div>
  );
};

// Key Performance Guidelines:

// 1. Profile first - use React DevTools Profiler
// 2. Optimize components that re-render frequently
// 3. Move state down to minimize re-render scope
// 4. Use memo() for expensive child components
// 5. Use useMemo() for expensive calculations
// 6. Use useCallback() for functions passed to memoized components
// 7. Avoid object/array literals in JSX props
// 8. Consider code splitting for large applications
// 9. Implement virtualization for very large lists
// 10. Monitor bundle size and lazy load when needed

// This demo showcases:
// - useMemo for expensive calculations and filtering
// - useCallback for stable function references
// - React.memo for preventing unnecessary re-renders
// - Performance monitoring and measurement
// - Real-world optimization patterns and anti-patterns`}
              </code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
};

export default PerformanceDemo;
