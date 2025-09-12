import React, { useState } from 'react';
import { Eye, ChevronRight, Check, Book, Target, Code, Copy } from 'lucide-react';

const ConditionalRenderingDemo = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState('user');
  const [showDetails, setShowDetails] = useState(false);
  const [notifications, setNotifications] = useState(['New message', 'Update available']);
  const [loadingState, setLoadingState] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [age, setAge] = useState(20);
  
  // State for UI controls
  const [showLesson, setShowLesson] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  const simulateLogin = () => {
    setLoadingState('logging-in');
    setTimeout(() => {
      setIsLoggedIn(!isLoggedIn);
      setLoadingState(null);
    }, 1000);
  };

  const addToCart = () => {
    const newItem = { id: Date.now(), name: `Item ${cartItems.length + 1}`, price: Math.floor(Math.random() * 100) + 10 };
    setCartItems([...cartItems, newItem]);
  };

  const clearCart = () => setCartItems([]);

  const handleCopy = () => {
    const codeText = `// Conditional Rendering - Complete Guide

// 1. Ternary Operator - For if/else scenarios
{isLoggedIn ? (
  <WelcomeMessage user={user} />
) : (
  <LoginForm onLogin={handleLogin} />
)}

// 2. Logical AND (&&) - For show/hide logic
{isLoggedIn && <UserDashboard />}
{hasNotifications && <NotificationBadge count={notificationCount} />}
{items.length > 0 && <ItemList items={items} />}

// 3. Multiple conditions with logical operators
{(userRole === 'admin' || userRole === 'moderator') && <ModerationPanel />}
{isLoggedIn && userRole === 'admin' && <AdminSettings />}

// 4. Complex conditional logic with functions
const renderUserContent = () => {
  if (loadingState) return <LoadingSpinner />;
  if (!isLoggedIn) return <LoginPrompt />;
  if (userRole === 'admin') return <AdminPanel />;
  if (userRole === 'moderator') return <ModeratorPanel />;
  return <UserPanel />;
};

// 5. Conditional rendering with arrays/lists
{items.length > 0 ? (
  <ItemList>
    {items.map(item => (
      <ItemCard key={item.id} item={item} />
    ))}
  </ItemList>
) : (
  <EmptyState 
    title="No items found"
    description="Add some items to get started"
    action={<AddItemButton />}
  />
)}

// 6. Conditional styling and classes
<div className={\`button \${isActive ? 'active' : 'inactive'} \${size}\`}>
  {isLoading ? 'Loading...' : 'Click me'}
</div>

// 7. Early return pattern in components
const UserProfile = ({ user }) => {
  if (!user) return <div>No user data</div>;
  if (user.isBlocked) return <div>User is blocked</div>;
  
  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
};

// This demo showcases:
// - Login/logout with loading states
// - Role-based content rendering
// - List conditional rendering with empty states
// - Age-based restrictions
// - Complex multi-condition scenarios`;
    
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const lesson = (
    <div>
      <p className="mb-3">
        <strong>Conditional Rendering</strong> allows you to render different UI elements based on certain conditions, 
        making your components dynamic and responsive to state changes. It's fundamental to creating interactive 
        applications where the UI adapts to user actions and data.
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>Ternary operator:</strong> Perfect for if/else scenarios - choose between two options</li>
        <li><strong>Logical AND (&&):</strong> Ideal for show/hide logic - render something or nothing</li>
        <li><strong>Complex conditions:</strong> Combine multiple conditions with logical operators</li>
        <li><strong>Function-based:</strong> Extract complex logic into functions for readability</li>
        <li><strong>Early returns:</strong> Handle edge cases at the component level</li>
        <li><strong>null rendering:</strong> Return null to render nothing while maintaining component structure</li>
      </ul>
    </div>
  );

  const renderUserContent = () => {
    if (loadingState === 'logging-in') {
      return (
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-600">
          <div className="animate-spin w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full inline-block mr-2"></div>
          <span className="text-blue-700 dark:text-blue-300">Logging in...</span>
        </div>
      );
    }

    if (!isLoggedIn) {
      return (
        <div className="p-4 bg-red-100 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-600">
          <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">Access Denied</h4>
          <p className="text-red-700 dark:text-red-300 text-sm">Please log in to access user content</p>
        </div>
      );
    }

    return (
      <div className="p-4 bg-green-100 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-600">
        <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">Welcome back!</h4>
        <p className="text-green-700 dark:text-green-300 text-sm">You have access to user content</p>
      </div>
    );
  };

  return (
    <section className="relative p-6 lg:p-8 rounded-2xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-lg">
            <Eye className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Conditional Rendering</h2>
            <p className="text-gray-600 dark:text-gray-400">Render components based on conditions and state</p>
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
          <span>Lesson: What is Conditional Rendering?</span>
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
        
        <div className="p-6 border rounded-xl bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-200 dark:border-yellow-700">
          <div className="space-y-6">
            
            {/* 1. Ternary Operator with Loading */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-3">1. Ternary Operator (if/else)</h4>
              <div className="mb-4">
                <button
                  onClick={simulateLogin}
                  disabled={loadingState === 'logging-in'}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    isLoggedIn 
                      ? 'bg-red-500 hover:bg-red-600 text-white' 
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  } ${loadingState ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {loadingState === 'logging-in' ? 'Processing...' : isLoggedIn ? 'Logout' : 'Login'}
                </button>
              </div>
              
              {renderUserContent()}
              
              <p className="text-sm text-gray-500 mt-2">
                Pattern: condition ? elementA : elementB
              </p>
            </div>
            
            {/* 2. Logical AND with Role-based Rendering */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-3">2. Logical AND (&&) + Role-based</h4>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Select Role:</label>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  className="w-full p-2 border border-yellow-200 dark:border-yellow-600 rounded-lg dark:bg-gray-700 dark:text-white"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="moderator">Moderator</option>
                  <option value="guest">Guest</option>
                </select>
              </div>
              
              <div className="space-y-2">
                {/* Always visible */}
                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-600">
                  <span className="text-blue-800 dark:text-blue-200">Public content - visible to all roles</span>
                </div>
                
                {/* Simple AND condition */}
                {userRole !== 'guest' && (
                  <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-600">
                    <span className="text-green-800 dark:text-green-200">Member content - hidden from guests</span>
                  </div>
                )}
                
                {/* Admin only */}
                {userRole === 'admin' && (
                  <div className="p-2 bg-red-100 dark:bg-red-900/20 rounded border border-red-200 dark:border-red-600">
                    <span className="text-red-800 dark:text-red-200">Admin panel - only admins see this</span>
                  </div>
                )}
                
                {/* Multiple role conditions */}
                {(userRole === 'admin' || userRole === 'moderator') && (
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded border border-purple-200 dark:border-purple-600">
                    <span className="text-purple-800 dark:text-purple-200">Moderation tools - admins and moderators</span>
                  </div>
                )}
              </div>
              
              <p className="text-sm text-gray-500 mt-2">
                Pattern: condition && element
              </p>
            </div>
            
            {/* 3. List Conditional Rendering with Empty State */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-3">3. List Rendering with Empty State</h4>
              
              <div className="mb-4 flex gap-2">
                <button
                  onClick={addToCart}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                >
                  Add Item
                </button>
                <button
                  onClick={clearCart}
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                  disabled={cartItems.length === 0}
                >
                  Clear Cart
                </button>
                <span className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                  ({cartItems.length} items)
                </span>
              </div>
              
              {cartItems.length > 0 ? (
                <div className="space-y-2">
                  <h5 className="font-medium text-gray-700 dark:text-gray-300">Shopping Cart:</h5>
                  {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between items-center p-2 bg-blue-100 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-600">
                      <span className="text-blue-800 dark:text-blue-200">{item.name}</span>
                      <span className="text-blue-600 dark:text-blue-400 font-medium">${item.price}</span>
                    </div>
                  ))}
                  <div className="text-right font-bold text-green-600">
                    Total: ${cartItems.reduce((sum, item) => sum + item.price, 0)}
                  </div>
                </div>
              ) : (
                <div className="text-center p-8 bg-gray-50 dark:bg-gray-700/50 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600">
                  <div className="text-gray-400 text-4xl mb-2">🛒</div>
                  <h5 className="font-medium text-gray-600 dark:text-gray-400 mb-1">Your cart is empty</h5>
                  <p className="text-sm text-gray-500">Add some items to get started!</p>
                </div>
              )}
              
              <p className="text-sm text-gray-500 mt-2">
                Pattern: array.length > 0 ? &lt;List&gt; : &lt;EmptyState&gt;
              </p>
            </div>
            
            {/* 4. Age-based Conditional Content */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-3">4. Multiple Conditions</h4>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Age: {age}</label>
                <input
                  type="range"
                  min="13"
                  max="25"
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value))}
                  className="w-full"
                />
              </div>
              
              <div className="space-y-2">
                {age < 16 && (
                  <div className="p-2 bg-yellow-100 dark:bg-yellow-900/20 rounded border border-yellow-200 dark:border-yellow-600">
                    <span className="text-yellow-800 dark:text-yellow-200">Restricted content - under 16</span>
                  </div>
                )}
                
                {age >= 16 && age < 18 && (
                  <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded border border-orange-200 dark:border-orange-600">
                    <span className="text-orange-800 dark:text-orange-200">Teen content - 16-17 years</span>
                  </div>
                )}
                
                {age >= 18 && age < 21 && (
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-600">
                    <span className="text-blue-800 dark:text-blue-200">Young adult content - 18-20 years</span>
                  </div>
                )}
                
                {age >= 21 && (
                  <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-600">
                    <span className="text-green-800 dark:text-green-200">Full access - 21+ years</span>
                  </div>
                )}
              </div>
              
              <p className="text-sm text-gray-500 mt-2">
                Multiple if-else conditions based on age ranges
              </p>
            </div>
            
            {/* 5. Notifications with Show/Hide */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-3">5. Toggle Visibility</h4>
              
              <div className="mb-3">
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition-colors"
                >
                  {showDetails ? 'Hide' : 'Show'} Notifications ({notifications.length})
                </button>
              </div>
              
              {notifications.length > 0 && (
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    You have {notifications.length} notifications
                  </p>
                  {showDetails && (
                    <div className="space-y-2">
                      {notifications.map((notification, index) => (
                        <div key={index} className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-600">
                          <span className="text-blue-800 dark:text-blue-200">{notification}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
              
              <p className="text-sm text-gray-500 mt-2">
                Nested conditions: notifications.length && showDetails
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Code Block */}
      <div className="mt-6 border rounded-xl overflow-hidden shadow-sm bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800/50 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <Code className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Conditional Rendering Patterns & Implementation</span>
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
{`// Conditional Rendering - Complete Guide

// 1. Ternary Operator - For if/else scenarios
{isLoggedIn ? (
  <WelcomeMessage user={user} />
) : (
  <LoginForm onLogin={handleLogin} />
)}

// 2. Logical AND (&&) - For show/hide logic
{isLoggedIn && <UserDashboard />}
{hasNotifications && <NotificationBadge count={notificationCount} />}
{items.length > 0 && <ItemList items={items} />}

// 3. Multiple conditions with logical operators
{(userRole === 'admin' || userRole === 'moderator') && <ModerationPanel />}
{isLoggedIn && userRole === 'admin' && <AdminSettings />}

// 4. Complex conditional logic with functions
const renderUserContent = () => {
  if (loadingState) return <LoadingSpinner />;
  if (!isLoggedIn) return <LoginPrompt />;
  if (userRole === 'admin') return <AdminPanel />;
  if (userRole === 'moderator') return <ModeratorPanel />;
  return <UserPanel />;
};

// 5. Conditional rendering with arrays/lists
{items.length > 0 ? (
  <ItemList>
    {items.map(item => (
      <ItemCard key={item.id} item={item} />
    ))}
  </ItemList>
) : (
  <EmptyState 
    title="No items found"
    description="Add some items to get started"
    action={<AddItemButton />}
  />
)}

// 6. Conditional styling and classes
<div className={\`button \${isActive ? 'active' : 'inactive'} \${size}\`}>
  {isLoading ? 'Loading...' : 'Click me'}
</div>

// 7. Early return pattern in components
const UserProfile = ({ user }) => {
  if (!user) return <div>No user data</div>;
  if (user.isBlocked) return <div>User is blocked</div>;
  
  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
};

// Age-based conditional content
{age < 16 && <RestrictedContent />}
{age >= 16 && age < 18 && <TeenContent />}
{age >= 18 && age < 21 && <YoungAdultContent />}
{age >= 21 && <FullAccess />}

// Nested conditional rendering
{notifications.length > 0 && (
  <div>
    <p>You have {notifications.length} notifications</p>
    {showDetails && (
      <NotificationList notifications={notifications} />
    )}
  </div>
)}

// Demo Implementation Examples:

// Loading states with ternary
{loadingState === 'logging-in' ? (
  <LoadingSpinner message="Logging in..." />
) : isLoggedIn ? (
  <UserDashboard />
) : (
  <LoginForm />
)}

// Role-based access control
{userRole !== 'guest' && <MemberContent />}
{userRole === 'admin' && <AdminPanel />}
{(userRole === 'admin' || userRole === 'moderator') && <ModerationTools />}

// Empty state handling
{cartItems.length > 0 ? (
  <ShoppingCart items={cartItems} />
) : (
  <EmptyCart onAddItem={addToCart} />
)}

// Key Takeaways:
// 1. Use ternary (? :) for if/else scenarios
// 2. Use logical AND (&&) for show/hide
// 3. Extract complex logic into functions
// 4. Handle loading and error states
// 5. Provide meaningful empty states
// 6. Consider user experience in all conditions`}
              </code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
};

export default ConditionalRenderingDemo;