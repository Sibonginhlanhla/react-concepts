import React, { useState, createContext, useContext } from 'react';
import { Database, ChevronRight, Check, Book, Target, Code, Copy } from 'lucide-react';

const ContextDemo = () => {
  // Multiple context examples
  const UserContext = createContext();
  const ThemeContext = createContext();
  const NotificationContext = createContext();
  
  // State management
  const [user, setUser] = useState({ name: 'John Doe', role: 'Developer', avatar: '👨‍💻' });
  const [theme, setTheme] = useState({ mode: 'light', primaryColor: 'blue' });
  const [notifications, setNotifications] = useState([
    { id: 1, message: 'Welcome to React!', type: 'info' },
    { id: 2, message: 'Context demo loaded', type: 'success' }
  ]);
  
  // UI state
  const [showLesson, setShowLesson] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [renderCount, setRenderCount] = useState(0);
  
  // Provider components
  const UserProvider = ({ children }) => {
    console.log('UserProvider rendering');
    return (
      <UserContext.Provider value={{ user, setUser }}>
        {children}
      </UserContext.Provider>
    );
  };
  
  const ThemeProvider = ({ children }) => (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
  
  const NotificationProvider = ({ children }) => {
    const addNotification = (message, type = 'info') => {
      const newNotification = { id: Date.now(), message, type };
      setNotifications(prev => [...prev, newNotification]);
    };
    
    const removeNotification = (id) => {
      setNotifications(prev => prev.filter(notif => notif.id !== id));
    };
    
    const clearNotifications = () => setNotifications([]);
    
    return (
      <NotificationContext.Provider value={{
        notifications,
        addNotification,
        removeNotification,
        clearNotifications
      }}>
        {children}
      </NotificationContext.Provider>
    );
  };
  
  // Consumer components
  const UserProfile = () => {
    const { user } = useContext(UserContext);
    const { theme } = useContext(ThemeContext);
    console.log('UserProfile rendering');
    
    if (!user) return <div>No user context available</div>;
    
    return (
      <div className={`p-4 bg-white dark:bg-gray-800 rounded-lg border transition-colors`}>
        <h4 className="font-semibold text-blue-800 dark:text-blue-200 flex items-center">
          <span className="text-2xl mr-2">{user.avatar}</span>
          User Profile
        </h4>
        <div className="text-sm text-gray-600 dark:text-gray-400 mt-2 space-y-1">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <p><strong>Theme:</strong> {theme.mode} mode, {theme.primaryColor}</p>
        </div>
      </div>
    );
  };
  
  const UserSettings = () => {
    const { user, setUser } = useContext(UserContext);
    const { theme, setTheme } = useContext(ThemeContext);
    const { addNotification } = useContext(NotificationContext);
    console.log('UserSettings rendering');
    
    const handleUserUpdate = (field, value) => {
      setUser(prev => ({ ...prev, [field]: value }));
      addNotification(`${field} updated to: ${value}`, 'success');
    };
    
    const handleThemeChange = (field, value) => {
      setTheme(prev => ({ ...prev, [field]: value }));
      addNotification(`Theme ${field} changed to: ${value}`, 'info');
    };
    
    return (
      <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
        <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">User & Theme Settings</h4>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
            <input
              type="text"
              value={user.name}
              onChange={(e) => handleUserUpdate('name', e.target.value)}
              className="w-full p-2 border border-blue-200 dark:border-blue-600 rounded dark:bg-gray-700 dark:text-white text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Role</label>
            <select
              value={user.role}
              onChange={(e) => handleUserUpdate('role', e.target.value)}
              className="w-full p-2 border border-blue-200 dark:border-blue-600 rounded dark:bg-gray-700 dark:text-white text-sm"
            >
              <option value="Developer">Developer</option>
              <option value="Designer">Designer</option>
              <option value="Manager">Manager</option>
              <option value="Student">Student</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Avatar</label>
            <div className="flex gap-2">
              {['👨‍💻', '👩‍💻', '👨‍🎨', '👩‍🎨', '📚', '🚀'].map(emoji => (
                <button
                  key={emoji}
                  onClick={() => handleUserUpdate('avatar', emoji)}
                  className={`p-2 rounded border ${
                    user.avatar === emoji 
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                      : 'border-gray-300 dark:border-gray-600'
                  }`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Theme Mode</label>
            <select
              value={theme.mode}
              onChange={(e) => handleThemeChange('mode', e.target.value)}
              className="w-full p-2 border border-blue-200 dark:border-blue-600 rounded dark:bg-gray-700 dark:text-white text-sm"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="auto">Auto</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Primary Color</label>
            <select
              value={theme.primaryColor}
              onChange={(e) => handleThemeChange('primaryColor', e.target.value)}
              className="w-full p-2 border border-blue-200 dark:border-blue-600 rounded dark:bg-gray-700 dark:text-white text-sm"
            >
              <option value="blue">Blue</option>
              <option value="green">Green</option>
              <option value="purple">Purple</option>
              <option value="red">Red</option>
            </select>
          </div>
        </div>
      </div>
    );
  };
  
  const NotificationCenter = () => {
    const { notifications, removeNotification, clearNotifications } = useContext(NotificationContext);
    console.log('NotificationCenter rendering');
    
    const getNotificationColor = (type) => {
      switch (type) {
        case 'success': return 'border-green-200 dark:border-green-600 bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200';
        case 'error': return 'border-red-200 dark:border-red-600 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200';
        case 'warning': return 'border-yellow-200 dark:border-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200';
        default: return 'border-blue-200 dark:border-blue-600 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200';
      }
    };
    
    return (
      <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
        <div className="flex justify-between items-center mb-3">
          <h4 className="font-semibold text-blue-800 dark:text-blue-200">
            Notifications ({notifications.length})
          </h4>
          {notifications.length > 0 && (
            <button
              onClick={clearNotifications}
              className="text-xs px-2 py-1 bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
            >
              Clear All
            </button>
          )}
        </div>
        
        {notifications.length > 0 ? (
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {notifications.map(notification => (
              <div
                key={notification.id}
                className={`p-2 rounded border text-sm flex justify-between items-center ${getNotificationColor(notification.type)}`}
              >
                <span>{notification.message}</span>
                <button
                  onClick={() => removeNotification(notification.id)}
                  className="ml-2 text-xs hover:font-bold transition-all"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 italic">No notifications</p>
        )}
      </div>
    );
  };
  
  const ContextUsageStats = () => {
    const userContext = useContext(UserContext);
    const themeContext = useContext(ThemeContext);
    const notificationContext = useContext(NotificationContext);
    console.log('ContextUsageStats rendering');
    
    return (
      <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
        <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-3">Context Usage Statistics</h4>
        <div className="text-sm space-y-1">
          <p><strong>UserContext:</strong> {userContext ? 'Connected ✅' : 'Not available ❌'}</p>
          <p><strong>ThemeContext:</strong> {themeContext ? 'Connected ✅' : 'Not available ❌'}</p>
          <p><strong>NotificationContext:</strong> {notificationContext ? 'Connected ✅' : 'Not available ❌'}</p>
          <p><strong>Render Count:</strong> {renderCount}</p>
        </div>
        <button
          onClick={() => setRenderCount(prev => prev + 1)}
          className="mt-2 px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white text-xs rounded transition-colors"
        >
          Force Re-render
        </button>
      </div>
    );
  };

  const handleCopy = () => {
    const codeText = `// Context API - Complete Guide

// 1. Create Context
const UserContext = createContext();
const ThemeContext = createContext();

// 2. Create Provider Components
const UserProvider = ({ children }) => {
  const [user, setUser] = useState({ name: 'John', role: 'Developer' });
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState({ mode: 'light', color: 'blue' });
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Provider with Complex Logic
const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  
  const addNotification = (message, type = 'info') => {
    const newNotification = { id: Date.now(), message, type };
    setNotifications(prev => [...prev, newNotification]);
  };
  
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };
  
  const value = {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications: () => setNotifications([])
  };
  
  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

// 4. Consume Context in Components
const UserProfile = () => {
  const { user } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);
  
  // Handle missing context
  if (!user) {
    return <div>No user context available</div>;
  }
  
  return (
    <div className={theme.mode === 'dark' ? 'dark-theme' : 'light-theme'}>
      <h3>{user.name}</h3>
      <p>Role: {user.role}</p>
    </div>
  );
};

const UserSettings = () => {
  const { user, setUser } = useContext(UserContext);
  const { addNotification } = useContext(NotificationContext);
  
  const handleUpdate = (field, value) => {
    setUser(prev => ({ ...prev, [field]: value }));
    addNotification(\`\${field} updated successfully\`, 'success');
  };
  
  return (
    <div>
      <input 
        value={user.name}
        onChange={(e) => handleUpdate('name', e.target.value)}
      />
    </div>
  );
};

// 5. Multiple Context Providers
const App = () => {
  return (
    <UserProvider>
      <ThemeProvider>
        <NotificationProvider>
          <UserProfile />
          <UserSettings />
          <NotificationCenter />
        </NotificationProvider>
      </ThemeProvider>
    </UserProvider>
  );
};

// 6. Custom Hook for Context (Optional)
const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

// Usage:
const MyComponent = () => {
  const { user, setUser } = useUser();
  // ... component logic
};`;
    
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const lesson = (
    <div>
      <p className="mb-3">
        <strong>Context API</strong> provides a way to share data across the component tree without 
        having to pass props down manually at every level, solving the "prop drilling" problem. 
        It's React's built-in state management solution for truly global data.
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>Create context:</strong> Use createContext() to define a new context</li>
        <li><strong>Provider component:</strong> Wraps components that need access to the context</li>
        <li><strong>Consume with useContext:</strong> Hook to access context value in components</li>
        <li><strong>Best for global data:</strong> Theme, user authentication, language preferences</li>
        <li><strong>Multiple contexts:</strong> Can combine multiple providers for different concerns</li>
        <li><strong>Performance considerations:</strong> All consumers re-render when context value changes</li>
      </ul>
    </div>
  );

  return (
    <section className="relative p-6 lg:p-8 rounded-2xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg">
            <Database className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Context API</h2>
            <p className="text-gray-600 dark:text-gray-400">Share state across component tree without prop drilling</p>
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
          <span>Lesson: What is Context API?</span>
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
        
        <div className="p-6 border rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-700">
          <UserProvider>
            <ThemeProvider>
              <NotificationProvider>
                <div className="space-y-4">
                  <p className="text-blue-800 dark:text-blue-200 font-medium mb-4">
                    All components below share context data - changes in settings update profile and trigger notifications:
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <UserProfile />
                    <UserSettings />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <NotificationCenter />
                    <ContextUsageStats />
                  </div>
                  
                  <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600">
                    <h5 className="font-medium text-gray-700 dark:text-gray-300 mb-2">Context Flow Demonstration:</h5>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      1. UserSettings updates user context → 2. UserProfile reflects changes → 
                      3. NotificationContext adds success message → 4. All components stay in sync
                    </p>
                  </div>
                </div>
              </NotificationProvider>
            </ThemeProvider>
          </UserProvider>
        </div>
      </div>
      
      {/* Code Block */}
      <div className="mt-6 border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800/50 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Code className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Context API Implementation & Patterns</span>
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
{`// Context API - Complete Guide

// 1. Create Context
const UserContext = createContext();
const ThemeContext = createContext();

// 2. Create Provider Components
const UserProvider = ({ children }) => {
  const [user, setUser] = useState({ name: 'John', role: 'Developer' });
  
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
};

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState({ mode: 'light', color: 'blue' });
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Provider with Complex Logic
const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  
  const addNotification = (message, type = 'info') => {
    const newNotification = { id: Date.now(), message, type };
    setNotifications(prev => [...prev, newNotification]);
  };
  
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };
  
  const value = {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications: () => setNotifications([])
  };
  
  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

// 4. Consume Context in Components
const UserProfile = () => {
  const { user } = useContext(UserContext);
  const { theme } = useContext(ThemeContext);
  
  // Handle missing context
  if (!user) {
    return <div>No user context available</div>;
  }
  
  return (
    <div className={theme.mode === 'dark' ? 'dark-theme' : 'light-theme'}>
      <h3>{user.name}</h3>
      <p>Role: {user.role}</p>
    </div>
  );
};

const UserSettings = () => {
  const { user, setUser } = useContext(UserContext);
  const { addNotification } = useContext(NotificationContext);
  
  const handleUpdate = (field, value) => {
    setUser(prev => ({ ...prev, [field]: value }));
    addNotification(\`\${field} updated successfully\`, 'success');
  };
  
  return (
    <div>
      <input 
        value={user.name}
        onChange={(e) => handleUpdate('name', e.target.value)}
      />
    </div>
  );
};

// 5. Multiple Context Providers
const App = () => {
  return (
    <UserProvider>
      <ThemeProvider>
        <NotificationProvider>
          <UserProfile />
          <UserSettings />
          <NotificationCenter />
        </NotificationProvider>
      </ThemeProvider>
    </UserProvider>
  );
};

// 6. Custom Hook for Context (Optional)
const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};

// Usage:
const MyComponent = () => {
  const { user, setUser } = useUser();
  // ... component logic
};

// Performance Considerations:
// - All consumers re-render when context value changes
// - Split contexts by concern to minimize unnecessary renders
// - Use useMemo to prevent object recreation:

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(defaultUser);
  
  const value = useMemo(() => ({
    user,
    setUser
  }), [user]);
  
  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

// Key Takeaways:
// 1. Context solves prop drilling for truly global data
// 2. Create separate contexts for different concerns
// 3. Always provide default values and error handling
// 4. Consider performance implications
// 5. Use custom hooks to encapsulate context logic`}
              </code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
};

export default ContextDemo;