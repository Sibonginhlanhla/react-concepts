import React, { useState } from 'react';
import { Component, ChevronRight, Check, Book, Target, Code, Copy } from 'lucide-react';

const ComponentsDemo = () => {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: 'React Developer', level: 'Beginner', points: 150 });
  const [showLesson, setShowLesson] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState('blue');

  // Simple Function Component
  const WelcomeMessage = ({ user, count, theme }) => {
    const themeStyles = {
      blue: {
        container: 'p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-600',
        title: 'font-semibold text-blue-800 dark:text-blue-200 flex items-center',
        content: 'text-blue-600 dark:text-blue-400 text-sm mt-2 space-y-1'
      },
      green: {
        container: 'p-4 bg-green-100 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-600',
        title: 'font-semibold text-green-800 dark:text-green-200 flex items-center',
        content: 'text-green-600 dark:text-green-400 text-sm mt-2 space-y-1'
      },
      purple: {
        container: 'p-4 bg-purple-100 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-600',
        title: 'font-semibold text-purple-800 dark:text-purple-200 flex items-center',
        content: 'text-purple-600 dark:text-purple-400 text-sm mt-2 space-y-1'
      },
      dark: {
        container: 'p-4 bg-gray-100 dark:bg-gray-900/20 rounded-lg border border-gray-200 dark:border-gray-600',
        title: 'font-semibold text-gray-800 dark:text-gray-200 flex items-center',
        content: 'text-gray-600 dark:text-gray-400 text-sm mt-2 space-y-1'
      }
    };

    const currentTheme = themeStyles[theme] || themeStyles.green;

    return (
      <div className={currentTheme.container}>
        <h4 className={currentTheme.title}>
          <span className="text-2xl mr-2">👋</span>
          Welcome, {user.name}!
        </h4>
        <div className={currentTheme.content}>
          <p><strong>Level:</strong> {user.level}</p>
          <p><strong>Points:</strong> {user.points}</p>
          <p><strong>Button clicks:</strong> {count}</p>
        </div>
      </div>
    );
  };
  
  // Button Component with different variants
  const ActionButton = ({ onClick, children, variant = 'primary', size = 'md', disabled = false, icon: Icon }) => {
    const variants = {
      primary: 'bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300',
      secondary: 'bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300',
      success: 'bg-green-500 hover:bg-green-600 disabled:bg-green-300',
      danger: 'bg-red-500 hover:bg-red-600 disabled:bg-red-300',
      warning: 'bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-300'
    };
    
    const sizes = {
      sm: 'px-2 py-1 text-sm',
      md: 'px-4 py-2',
      lg: 'px-6 py-3 text-lg'
    };
    
    return (
      <button
        onClick={onClick}
        disabled={disabled}
        className={`text-white rounded-lg transition-colors ${variants[variant]} ${sizes[size]} ${disabled ? 'cursor-not-allowed' : ''} flex items-center space-x-2`}
      >
        {Icon && <Icon className="w-4 h-4" />}
        <span>{children}</span>
      </button>
    );
  };

  // Stats Card Component
  const StatsCard = ({ title, value, description, color = 'blue', icon: Icon }) => {
    const colorStyles = {
      blue: {
        border: 'border-l-4 border-blue-500',
        text: 'text-blue-600 dark:text-blue-400',
        icon: 'text-blue-400'
      },
      green: {
        border: 'border-l-4 border-green-500',
        text: 'text-green-600 dark:text-green-400',
        icon: 'text-green-400'
      },
      purple: {
        border: 'border-l-4 border-purple-500',
        text: 'text-purple-600 dark:text-purple-400',
        icon: 'text-purple-400'
      },
      red: {
        border: 'border-l-4 border-red-500',
        text: 'text-red-600 dark:text-red-400',
        icon: 'text-red-400'
      }
    };

    const currentColor = colorStyles[color] || colorStyles.blue;

    return (
      <div className={`p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm ${currentColor.border}`}>
        <div className="flex items-center justify-between">
          <div>
            <h5 className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</h5>
            <p className={`text-2xl font-bold ${currentColor.text}`}>{value}</p>
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          </div>
          {Icon && <Icon className={`w-8 h-8 ${currentColor.icon}`} />}
        </div>
      </div>
    );
  };

  // User Profile Component with complex props
  const UserProfile = ({ user, onUpdate, editable = false }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedUser, setEditedUser] = useState(user);

    const handleSave = () => {
      onUpdate(editedUser);
      setIsEditing(false);
    };

    const handleCancel = () => {
      setEditedUser(user);
      setIsEditing(false);
    };

    if (!editable || !isEditing) {
      return (
        <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
          <div className="flex justify-between items-start mb-3">
            <h4 className="font-semibold text-gray-800 dark:text-gray-200">User Profile</h4>
            {editable && (
              <button
                onClick={() => setIsEditing(true)}
                className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400"
              >
                Edit
              </button>
            )}
          </div>
          <div className="space-y-2 text-sm">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Level:</strong> {user.level}</p>
            <p><strong>Points:</strong> {user.points}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
        <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-3">Edit Profile</h4>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
            <input
              type="text"
              value={editedUser.name}
              onChange={(e) => setEditedUser(prev => ({ ...prev, name: e.target.value }))}
              className="w-full p-2 border border-gray-200 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Level</label>
            <select
              value={editedUser.level}
              onChange={(e) => setEditedUser(prev => ({ ...prev, level: e.target.value }))}
              className="w-full p-2 border border-gray-200 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white text-sm"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Points</label>
            <input
              type="number"
              value={editedUser.points}
              onChange={(e) => setEditedUser(prev => ({ ...prev, points: parseInt(e.target.value) || 0 }))}
              className="w-full p-2 border border-gray-200 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white text-sm"
            />
          </div>
          <div className="flex space-x-2">
            <ActionButton onClick={handleSave} variant="success" size="sm">
              Save
            </ActionButton>
            <ActionButton onClick={handleCancel} variant="secondary" size="sm">
              Cancel
            </ActionButton>
          </div>
        </div>
      </div>
    );
  };

  // List Component with render props pattern
  const ItemList = ({ items, renderItem, emptyMessage = "No items found" }) => {
    if (!items || items.length === 0) {
      return (
        <div className="text-center p-8 text-gray-500 dark:text-gray-400">
          {emptyMessage}
        </div>
      );
    }

    return (
      <div className="space-y-2">
        {items.map((item, index) => renderItem(item, index))}
      </div>
    );
  };

  // Modal Component with children prop
  const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white dark:bg-gray-800 rounded-lg max-w-md w-full mx-4 p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              ×
            </button>
          </div>
          {children}
        </div>
      </div>
    );
  };

  // Demo data and handlers
  const [modalOpen, setModalOpen] = useState(false);
  const sampleItems = [
    { id: 1, name: 'Learn Components', completed: true },
    { id: 2, name: 'Master Props', completed: false },
    { id: 3, name: 'Build Reusable UI', completed: false }
  ];

  const handleUserUpdate = (updatedUser) => {
    setUser(updatedUser);
  };

  const handleCopy = () => {
    const codeText = `// Components & Props - Complete Guide

// 1. Simple Function Component
const WelcomeMessage = ({ user, count }) => (
  <div>
    <h4>Welcome, {user.name}!</h4>
    <p>You've clicked {count} times.</p>
  </div>
);

// 2. Button Component with Variants
const ActionButton = ({ 
  onClick, 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  icon: Icon 
}) => {
  const variants = {
    primary: 'bg-blue-500 hover:bg-blue-600',
    secondary: 'bg-gray-500 hover:bg-gray-600',
    success: 'bg-green-500 hover:bg-green-600',
    danger: 'bg-red-500 hover:bg-red-600'
  };
  
  const sizes = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={\`text-white rounded-lg transition-colors \${variants[variant]} \${sizes[size]}\`}
    >
      {Icon && <Icon className="w-4 h-4 mr-2" />}
      {children}
    </button>
  );
};

// 3. Component with State and Complex Props
const UserProfile = ({ user, onUpdate, editable = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    onUpdate(editedUser);
    setIsEditing(false);
  };

  return isEditing ? (
    <EditForm 
      user={editedUser} 
      onChange={setEditedUser}
      onSave={handleSave}
      onCancel={() => setIsEditing(false)}
    />
  ) : (
    <ProfileView 
      user={user}
      onEdit={() => setIsEditing(true)}
      editable={editable}
    />
  );
};

// 4. List Component with Render Props
const ItemList = ({ items, renderItem, emptyMessage = "No items found" }) => {
  if (!items || items.length === 0) {
    return <div>{emptyMessage}</div>;
  }

  return (
    <div>
      {items.map((item, index) => renderItem(item, index))}
    </div>
  );
};

// Usage with render prop:
<ItemList 
  items={todos}
  renderItem={(todo, index) => (
    <TodoItem 
      key={todo.id} 
      todo={todo} 
      onToggle={() => toggleTodo(todo.id)}
    />
  )}
  emptyMessage="No todos yet!"
/>

// 5. Modal Component with Children
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <header>
          <h3>{title}</h3>
          <button onClick={onClose}>×</button>
        </header>
        {children}
      </div>
    </div>
  );
};

// Usage:
<Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Settings">
  <UserSettings />
  <ActionButton onClick={saveSettings}>Save</ActionButton>
</Modal>

// 6. Using Components in Parent
const App = () => {
  const [user, setUser] = useState({ name: 'John', level: 'Beginner' });
  const [count, setCount] = useState(0);

  return (
    <div>
      <WelcomeMessage user={user} count={count} />
      
      <UserProfile 
        user={user} 
        onUpdate={setUser}
        editable={true}
      />
      
      <ActionButton 
        onClick={() => setCount(count + 1)}
        variant="primary"
        size="lg"
      >
        Click me!
      </ActionButton>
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
        <strong>Components</strong> are the fundamental building blocks of React applications. They are reusable 
        pieces of UI that encapsulate their own logic and can accept inputs (props) to customize their behavior 
        and appearance. Think of them as custom HTML elements that you create.
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>Reusability:</strong> Write once, use everywhere with different props</li>
        <li><strong>Props:</strong> Data passed from parent to child components (read-only)</li>
        <li><strong>Composition:</strong> Build complex UIs by combining simple components</li>
        <li><strong>Encapsulation:</strong> Each component manages its own state and logic</li>
        <li><strong>Props validation:</strong> TypeScript or PropTypes can ensure correct prop types</li>
        <li><strong>Children prop:</strong> Special prop for nesting content inside components</li>
      </ul>
    </div>
  );

  return (
    <section className="relative p-6 lg:p-8 rounded-2xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg">
            <Component className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Components & Props</h2>
            <p className="text-gray-600 dark:text-gray-400">Reusable UI building blocks that accept props</p>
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
          <span>Lesson: What are Components & Props?</span>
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
            
            {/* Welcome Message Component */}
            <div>
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">1. Simple Component with Props</h4>
              <WelcomeMessage user={user} count={count} theme={theme} />
            </div>
            
            {/* Button Components with Variants */}
            <div>
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">2. Button Component Variants</h4>
              <div className="flex flex-wrap gap-3 mb-3">
                <ActionButton onClick={() => setCount(count + 1)} variant="primary">
                  Count: {count}
                </ActionButton>
                <ActionButton onClick={() => setCount(count - 1)} variant="secondary">
                  Decrement
                </ActionButton>
                <ActionButton onClick={() => setCount(0)} variant="danger" size="sm">
                  Reset
                </ActionButton>
                <ActionButton onClick={() => setModalOpen(true)} variant="success" size="lg">
                  Open Modal
                </ActionButton>
              </div>
              
              <div className="flex items-center space-x-2 mb-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Theme:</span>
                {['blue', 'green', 'purple', 'dark'].map(themeOption => (
                  <button
                    key={themeOption}
                    onClick={() => setTheme(themeOption)}
                    className={`px-2 py-1 rounded text-xs ${
                      theme === themeOption 
                        ? 'bg-green-500 text-white' 
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {themeOption}
                  </button>
                ))}
              </div>
            </div>

            {/* Stats Cards */}
            <div>
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">3. Stats Card Components</h4>
              <div className="grid md:grid-cols-3 gap-4">
                <StatsCard 
                  title="Total Clicks" 
                  value={count} 
                  description="Button interactions" 
                  color="blue" 
                />
                <StatsCard 
                  title="User Level" 
                  value={user.level} 
                  description="Current skill level" 
                  color="green" 
                />
                <StatsCard 
                  title="Points" 
                  value={user.points} 
                  description="Experience points" 
                  color="purple" 
                />
              </div>
            </div>
            
            {/* User Profile Component */}
            <div>
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">4. Complex Component with State</h4>
              <div className="grid md:grid-cols-1 gap-4">
                <UserProfile 
                  user={user} 
                  onUpdate={handleUserUpdate}
                  editable={true}
                />
              </div>
            </div>

            {/* List Component with Render Props */}
            <div>
              <h4 className="font-semibold text-green-800 dark:text-green-200 mb-3">5. List Component with Render Props</h4>
              <ItemList 
                items={sampleItems}
                renderItem={(item, index) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border">
                    <div className="flex items-center space-x-3">
                      <span className={`w-3 h-3 rounded-full ${item.completed ? 'bg-green-500' : 'bg-gray-300'}`}></span>
                      <span className={item.completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}>
                        {item.name}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">#{item.id}</span>
                  </div>
                )}
                emptyMessage="No learning items found"
              />
            </div>

            {/* Modal Component */}
            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Component Demo Modal">
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  This modal demonstrates the <strong>children</strong> prop pattern. 
                  The Modal component wraps this content.
                </p>
                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                  <p className="text-green-700 dark:text-green-300 text-sm">
                    Current user: <strong>{user.name}</strong> ({user.level})
                  </p>
                  <p className="text-green-600 dark:text-green-400 text-sm">
                    Clicks: {count} | Points: {user.points}
                  </p>
                </div>
                <ActionButton onClick={() => setModalOpen(false)} variant="primary">
                  Close Modal
                </ActionButton>
              </div>
            </Modal>
          </div>
        </div>
      </div>
      
      {/* Code Block */}
      <div className="mt-6 border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800/50 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Code className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Components & Props Implementation</span>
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
{`// Components & Props - Complete Implementation Guide

// 1. Simple Function Component
const WelcomeMessage = ({ user, count, theme }) => (
  <div className={\`welcome-message theme-\${theme}\`}>
    <h4>Welcome, {user.name}!</h4>
    <p>Level: {user.level}</p>
    <p>Points: {user.points}</p>
    <p>You've clicked {count} times.</p>
  </div>
);

// 2. Reusable Button Component with Multiple Props
const ActionButton = ({ 
  onClick, 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  icon: Icon 
}) => {
  const variants = {
    primary: 'bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300',
    secondary: 'bg-gray-500 hover:bg-gray-600 disabled:bg-gray-300',
    success: 'bg-green-500 hover:bg-green-600 disabled:bg-green-300',
    danger: 'bg-red-500 hover:bg-red-600 disabled:bg-red-300',
    warning: 'bg-yellow-500 hover:bg-yellow-600 disabled:bg-yellow-300'
  };
  
  const sizes = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={\`
        text-white rounded-lg transition-colors
        \${variants[variant]} 
        \${sizes[size]} 
        \${disabled ? 'cursor-not-allowed' : ''}
        flex items-center space-x-2
      \`}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span>{children}</span>
    </button>
  );
};

// Usage:
<ActionButton 
  onClick={handleClick} 
  variant="success" 
  size="lg"
  icon={CheckIcon}
>
  Save Changes
</ActionButton>

// 3. Component with Internal State and Props
const UserProfile = ({ user, onUpdate, editable = false }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    onUpdate(editedUser); // Call parent's update function
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(user); // Reset to original
    setIsEditing(false);
  };

  // Conditional rendering based on editing state
  return isEditing ? (
    <EditForm 
      user={editedUser} 
      onChange={setEditedUser}
      onSave={handleSave}
      onCancel={handleCancel}
    />
  ) : (
    <ProfileDisplay 
      user={user}
      onEdit={() => setIsEditing(true)}
      editable={editable}
    />
  );
};

// 4. Stats Card Component with Icon Prop
const StatsCard = ({ title, value, description, color = 'blue', icon: Icon }) => (
  <div className={\`stats-card border-l-4 border-\${color}-500\`}>
    <div className="flex items-center justify-between">
      <div>
        <h5 className="text-sm font-medium text-gray-600">{title}</h5>
        <p className={\`text-2xl font-bold text-\${color}-600\`}>{value}</p>
        <p className="text-xs text-gray-500">{description}</p>
      </div>
      {Icon && <Icon className={\`w-8 h-8 text-\${color}-400\`} />}
    </div>
  </div>
);

// 5. List Component with Render Props Pattern
const ItemList = ({ items, renderItem, emptyMessage = "No items found" }) => {
  // Handle empty state
  if (!items || items.length === 0) {
    return (
      <div className="empty-state">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="item-list">
      {items.map((item, index) => renderItem(item, index))}
    </div>
  );
};

// Usage with custom rendering:
<ItemList 
  items={todos}
  renderItem={(todo, index) => (
    <TodoItem 
      key={todo.id} 
      todo={todo} 
      onToggle={() => toggleTodo(todo.id)}
      onDelete={() => deleteTodo(todo.id)}
    />
  )}
  emptyMessage="No todos yet! Add one above."
/>

// 6. Modal Component with Children Prop
const Modal = ({ isOpen, onClose, title, children }) => {
  // Early return for closed modal
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        onClick={(e) => e.stopPropagation()} // Prevent closing on content click
      >
        <div className="modal-header">
          <h3>{title}</h3>
          <button onClick={onClose} className="close-button">×</button>
        </div>
        <div className="modal-body">
          {children} {/* Render whatever is passed between <Modal></Modal> */}
        </div>
      </div>
    </div>
  );
};

// Usage:
<Modal isOpen={showModal} onClose={() => setShowModal(false)} title="User Settings">
  <UserSettingsForm />
  <div className="modal-actions">
    <ActionButton onClick={saveSettings} variant="success">Save</ActionButton>
    <ActionButton onClick={() => setShowModal(false)} variant="secondary">Cancel</ActionButton>
  </div>
</Modal>

// 7. Parent Component Using All Components
const App = () => {
  const [user, setUser] = useState({ 
    name: 'React Developer', 
    level: 'Beginner', 
    points: 150 
  });
  const [count, setCount] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const handleUserUpdate = (updatedUser) => {
    setUser(updatedUser);
    console.log('User updated:', updatedUser);
  };

  const sampleTasks = [
    { id: 1, name: 'Learn Components', completed: true },
    { id: 2, name: 'Master Props', completed: false },
    { id: 3, name: 'Build Reusable UI', completed: false }
  ];

  return (
    <div className="app">
      {/* Simple component with props */}
      <WelcomeMessage user={user} count={count} />
      
      {/* Button variants */}
      <div className="button-group">
        <ActionButton 
          onClick={() => setCount(count + 1)} 
          variant="primary"
        >
          Count: {count}
        </ActionButton>
        <ActionButton 
          onClick={() => setCount(0)} 
          variant="danger" 
          size="sm"
        >
          Reset
        </ActionButton>
        <ActionButton 
          onClick={() => setModalOpen(true)} 
          variant="success"
        >
          Open Modal
        </ActionButton>
      </div>

      {/* Stats display */}
      <div className="stats-grid">
        <StatsCard title="Clicks" value={count} color="blue" />
        <StatsCard title="Level" value={user.level} color="green" />
        <StatsCard title="Points" value={user.points} color="purple" />
      </div>

      {/* Editable user profile */}
      <UserProfile 
        user={user} 
        onUpdate={handleUserUpdate}
        editable={true}
      />

      {/* Task list with render props */}
      <ItemList 
        items={sampleTasks}
        renderItem={(task) => (
          <TaskItem 
            key={task.id} 
            task={task}
            onToggle={() => toggleTask(task.id)}
          />
        )}
      />

      {/* Modal with children */}
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title="Demo Modal"
      >
        <p>This content is passed as children to the Modal component.</p>
        <ActionButton 
          onClick={() => setModalOpen(false)} 
          variant="primary"
        >
          Close
        </ActionButton>
      </Modal>
    </div>
  );
};

// Key Component & Props Concepts:

// 1. Props are read-only - never modify props directly
// ❌ Don't do this:
props.user.name = 'New Name';

// ✅ Do this instead:
const updatedUser = { ...props.user, name: 'New Name' };
onUpdate(updatedUser);

// 2. Default props and prop destructuring
const Button = ({ 
  onClick, 
  children, 
  variant = 'primary',  // Default value
  disabled = false,
  ...rest              // Rest of props
}) => {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={variants[variant]}
      {...rest}          // Spread remaining props
    >
      {children}
    </button>
  );
};

// 3. Props validation with TypeScript (recommended)
interface UserProps {
  user: {
    name: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
    points: number;
  };
  onUpdate: (user: User) => void;
  editable?: boolean;  // Optional prop
}

const UserProfile: React.FC<UserProps> = ({ user, onUpdate, editable = false }) => {
  // Component implementation
};

// 4. Component composition patterns
const Card = ({ children, title, footer }) => (
  <div className="card">
    {title && <div className="card-header">{title}</div>}
    <div className="card-body">{children}</div>
    {footer && <div className="card-footer">{footer}</div>}
  </div>
);

// Usage:
<Card 
  title="User Profile"
  footer={<ActionButton>Save</ActionButton>}
>
  <UserForm />
  <UserStats />
</Card>

// Key Takeaways:
// - Components promote code reuse and maintainability
// - Props make components flexible and configurable
// - Use composition to build complex UIs from simple parts
// - Always validate props for better developer experience
// - Keep components focused on a single responsibility`}
              </code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
};

export default ComponentsDemo;
