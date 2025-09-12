import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import ConceptCard from '../ConceptCard';
import CodeBlock from '../CodeBlock';

const StateDemo = () => {
  const [message, setMessage] = useState('');
  const [todos, setTodos] = useState(['Learn React', 'Build an app']);
  const [newTodo, setNewTodo] = useState('');
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: '', email: '', age: 0 });
  
  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, newTodo]);
      setNewTodo('');
    }
  };
  
  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };
  
  const updateUser = (field, value) => {
    setUser(prev => ({ ...prev, [field]: value }));
  };
  
  // Demonstrate async state updates
  const incrementTwice = () => {
    setCount(count + 1); // This might not work as expected
    setCount(count + 1); // Both use the same 'count' value
  };
  
  const incrementTwiceCorrect = () => {
    setCount(prev => prev + 1); // Uses previous state
    setCount(prev => prev + 1); // Uses updated state from above
  };
  
  const lesson = (
    <div>
      <p className="mb-3">
        <strong>State</strong> represents data that can change over time in your component. Unlike props 
        which are read-only, state is owned and managed by the component itself. When state changes, 
        React automatically re-renders the component to reflect the new data.
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>Local to component:</strong> Each component instance has its own state</li>
        <li><strong>Triggers re-renders:</strong> State changes cause the component to update</li>
        <li><strong>Immutable updates:</strong> Always create new state objects/arrays</li>
        <li><strong>Asynchronous:</strong> State updates may be batched for performance</li>
        <li><strong>Functional updates:</strong> Use functions when new state depends on old state</li>
      </ul>
    </div>
  );
  
  return (
    <ConceptCard
      icon={RefreshCw}
      title="State Management"
      description="Managing changing data within components"
      lesson={lesson}
      conceptId="state"
      color="purple"
    >
      <div className="grid gap-6">
        <div className="p-6 border rounded-xl bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 border-purple-200 dark:border-purple-700">
          <div className="space-y-6">
            
            {/* Basic string state */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-3">1. Basic State (String)</h4>
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 border border-purple-200 dark:border-purple-600 rounded-lg focus:ring-2 focus:ring-purple-500 dark:bg-gray-700 dark:text-white"
                placeholder="Type your message here..."
              />
              {message && (
                <div className="mt-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                  <strong>Live state value:</strong> "{message}" ({message.length} characters)
                </div>
              )}
            </div>
            
            {/* Object state */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-3">2. Object State</h4>
              <div className="grid md:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={user.name}
                  onChange={(e) => updateUser('name', e.target.value)}
                  className="p-2 border border-purple-200 dark:border-purple-600 rounded dark:bg-gray-700 dark:text-white"
                  placeholder="Name"
                />
                <input
                  type="email"
                  value={user.email}
                  onChange={(e) => updateUser('email', e.target.value)}
                  className="p-2 border border-purple-200 dark:border-purple-600 rounded dark:bg-gray-700 dark:text-white"
                  placeholder="Email"
                />
                <input
                  type="number"
                  value={user.age || ''}
                  onChange={(e) => updateUser('age', parseInt(e.target.value) || 0)}
                  className="p-2 border border-purple-200 dark:border-purple-600 rounded dark:bg-gray-700 dark:text-white"
                  placeholder="Age"
                />
              </div>
              <div className="mt-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-sm">
                <strong>User object:</strong> {JSON.stringify(user)}
              </div>
            </div>
            
            {/* Array state */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-3">3. Array State</h4>
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  className="flex-1 p-2 border border-purple-200 dark:border-purple-600 rounded-lg dark:bg-gray-700 dark:text-white"
                  placeholder="New todo..."
                  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                />
                <button
                  onClick={addTodo}
                  className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
                >
                  Add
                </button>
              </div>
              <ul className="space-y-2">
                {todos.map((todo, index) => (
                  <li key={index} className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <span>{todo}</span>
                    <button
                      onClick={() => removeTodo(index)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Total todos: {todos.length}
              </p>
            </div>
            
            {/* Functional updates */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-purple-800 dark:text-purple-200 mb-3">4. Functional Updates</h4>
              <div className="flex items-center gap-4">
                <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">Count: {count}</span>
                <div className="space-x-2">
                  <button
                    onClick={() => setCount(count + 1)}
                    className="px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg"
                  >
                    +1
                  </button>
                  <button
                    onClick={incrementTwice}
                    className="px-3 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg"
                  >
                    +2 (Wrong)
                  </button>
                  <button
                    onClick={incrementTwiceCorrect}
                    className="px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg"
                  >
                    +2 (Correct)
                  </button>
                  <button
                    onClick={() => setCount(0)}
                    className="px-3 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
                  >
                    Reset
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                Try both "+2" buttons to see the difference between direct and functional updates
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <CodeBlock title="State Management Patterns & Implementation" conceptId="state">
{`// useState Hook Fundamentals

// 1. Basic State Declaration
const [state, setState] = useState(initialValue);

// Examples of different state types:
const [message, setMessage] = useState('');           // String
const [count, setCount] = useState(0);               // Number  
const [isVisible, setIsVisible] = useState(false);   // Boolean
const [items, setItems] = useState([]);             // Array
const [user, setUser] = useState({});               // Object

// 2. String State Example
const MessageInput = () => {
  const [message, setMessage] = useState('');
  
  return (
    <div>
      <input 
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <p>Current message: {message}</p>
    </div>
  );
};

// 3. Object State - IMPORTANT: Always use spread operator for immutability
const UserForm = () => {
  const [user, setUser] = useState({ name: '', email: '', age: 0 });
  
  const updateUser = (field, value) => {
    setUser(prev => ({ ...prev, [field]: value })); // Spread existing, update field
  };
  
  return (
    <div>
      <input 
        value={user.name}
        onChange={(e) => updateUser('name', e.target.value)}
      />
      <input 
        value={user.email}
        onChange={(e) => updateUser('email', e.target.value)}
      />
    </div>
  );
};

// 4. Array State - Always create new arrays, never mutate
const TodoList = () => {
  const [todos, setTodos] = useState(['Learn React']);
  
  const addTodo = (newTodo) => {
    setTodos([...todos, newTodo]);           // Add to end
    // setTodos([newTodo, ...todos]);        // Add to beginning
  };
  
  const removeTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };
  
  const updateTodo = (index, newText) => {
    setTodos(todos.map((todo, i) => 
      i === index ? newText : todo
    ));
  };
  
  return (
    <ul>
      {todos.map((todo, index) => (
        <li key={index}>{todo}</li>
      ))}
    </ul>
  );
};

// 5. Functional Updates - When new state depends on previous state
const Counter = () => {
  const [count, setCount] = useState(0);
  
  // ❌ Wrong - may not work with multiple rapid updates
  const incrementTwiceWrong = () => {
    setCount(count + 1);  // Uses current count
    setCount(count + 1);  // Still uses same current count
  };
  
  // ✅ Correct - uses most recent state
  const incrementTwiceCorrect = () => {
    setCount(prev => prev + 1);  // Uses previous state
    setCount(prev => prev + 1);  // Uses updated state from above
  };
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(prev => prev + 1)}>+1</button>
      <button onClick={incrementTwiceCorrect}>+2</button>
    </div>
  );
};

// Key State Rules:

// 1. Never mutate state directly
// ❌ Don't do this:
todos.push(newTodo);
setTodos(todos);

user.name = 'New Name';
setUser(user);

// ✅ Do this instead:
setTodos([...todos, newTodo]);
setUser({ ...user, name: 'New Name' });

// 2. State updates are asynchronous and may be batched
// ❌ Don't rely on immediate state updates:
setCount(count + 1);
console.log(count); // May still show old value

// ✅ Use useEffect to react to state changes:
useEffect(() => {
  console.log('Count updated:', count);
}, [count]);

// 3. Use functional updates for dependent state
// When new state depends on previous state, always use function form:
setCount(prev => prev + 1);
setTodos(prev => [...prev, newTodo]);

// This demo showcases:
// - String state with real-time updates
// - Object state with immutable updates  
// - Array state with add/remove operations
// - Functional updates to prevent stale closure bugs`}
      </CodeBlock>
    </ConceptCard>
  );
};

export default StateDemo;