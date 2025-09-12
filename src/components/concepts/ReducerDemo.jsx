import React, { useReducer, useState } from 'react';
import { Settings, ChevronRight, Check, Book, Target, Code, Copy } from 'lucide-react';

const ReducerDemo = () => {
  // Multiple reducer examples
  
  // 1. Todo Reducer
  const todoReducer = (state, action) => {
    switch (action.type) {
      case 'ADD_TODO':
        return [...state, { 
          id: Date.now(), 
          text: action.payload, 
          completed: false,
          createdAt: new Date().toISOString()
        }];
      case 'TOGGLE_TODO':
        return state.map(todo => 
          todo.id === action.payload 
            ? { ...todo, completed: !todo.completed }
            : todo
        );
      case 'DELETE_TODO':
        return state.filter(todo => todo.id !== action.payload);
      case 'EDIT_TODO':
        return state.map(todo =>
          todo.id === action.payload.id
            ? { ...todo, text: action.payload.text }
            : todo
        );
      case 'CLEAR_COMPLETED':
        return state.filter(todo => !todo.completed);
      case 'SET_ALL_COMPLETE':
        return state.map(todo => ({ ...todo, completed: action.payload }));
      default:
        throw new Error(`Unknown action type: ${action.type}`);
    }
  };

  // 2. Complex State Reducer (shopping cart)
  const cartReducer = (state, action) => {
    switch (action.type) {
      case 'ADD_ITEM':
        const existingItem = state.items.find(item => item.id === action.payload.id);
        if (existingItem) {
          return {
            ...state,
            items: state.items.map(item =>
              item.id === action.payload.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          };
        }
        return {
          ...state,
          items: [...state.items, { ...action.payload, quantity: 1 }]
        };
      
      case 'REMOVE_ITEM':
        return {
          ...state,
          items: state.items.filter(item => item.id !== action.payload)
        };
      
      case 'UPDATE_QUANTITY':
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: Math.max(0, action.payload.quantity) }
              : item
          ).filter(item => item.quantity > 0)
        };
      
      case 'APPLY_DISCOUNT':
        return {
          ...state,
          discount: action.payload
        };
      
      case 'SET_SHIPPING':
        return {
          ...state,
          shipping: action.payload
        };
      
      case 'CLEAR_CART':
        return {
          ...state,
          items: [],
          discount: 0
        };
      
      default:
        return state;
    }
  };

  // 3. Form Reducer with validation
  const formReducer = (state, action) => {
    switch (action.type) {
      case 'SET_FIELD':
        return {
          ...state,
          values: {
            ...state.values,
            [action.payload.field]: action.payload.value
          },
          errors: {
            ...state.errors,
            [action.payload.field]: null
          }
        };
      
      case 'SET_ERROR':
        return {
          ...state,
          errors: {
            ...state.errors,
            [action.payload.field]: action.payload.error
          }
        };
      
      case 'SET_LOADING':
        return {
          ...state,
          loading: action.payload
        };
      
      case 'SUBMIT_SUCCESS':
        return {
          ...state,
          loading: false,
          submitted: true,
          errors: {}
        };
      
      case 'RESET_FORM':
        return {
          values: { name: '', email: '', message: '' },
          errors: {},
          loading: false,
          submitted: false
        };
      
      default:
        return state;
    }
  };

  // Initial states
  const [todos, dispatchTodos] = useReducer(todoReducer, [
    { id: 1, text: 'Learn useReducer', completed: false, createdAt: new Date().toISOString() },
    { id: 2, text: 'Build a complex state app', completed: false, createdAt: new Date().toISOString() }
  ]);

  const [cart, dispatchCart] = useReducer(cartReducer, {
    items: [],
    discount: 0,
    shipping: 5.99
  });

  const [form, dispatchForm] = useReducer(formReducer, {
    values: { name: '', email: '', message: '' },
    errors: {},
    loading: false,
    submitted: false
  });

  // UI state
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [showLesson, setShowLesson] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sample products for cart demo
  const products = [
    { id: 1, name: 'React Book', price: 29.99 },
    { id: 2, name: 'JavaScript Course', price: 49.99 },
    { id: 3, name: 'Web Dev Tools', price: 19.99 }
  ];

  // Action creators and handlers
  const addTodo = () => {
    if (newTodo.trim()) {
      dispatchTodos({ type: 'ADD_TODO', payload: newTodo });
      setNewTodo('');
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = () => {
    if (editText.trim()) {
      dispatchTodos({ 
        type: 'EDIT_TODO', 
        payload: { id: editingId, text: editText }
      });
    }
    setEditingId(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const addToCart = (product) => {
    dispatchCart({ type: 'ADD_ITEM', payload: product });
  };

  const updateCartQuantity = (id, quantity) => {
    dispatchCart({ 
      type: 'UPDATE_QUANTITY', 
      payload: { id, quantity: parseInt(quantity) }
    });
  };

  const handleFormChange = (field, value) => {
    dispatchForm({ 
      type: 'SET_FIELD', 
      payload: { field, value }
    });
  };

  const validateForm = () => {
    const { name, email, message } = form.values;
    let isValid = true;

    if (!name.trim()) {
      dispatchForm({ 
        type: 'SET_ERROR', 
        payload: { field: 'name', error: 'Name is required' }
      });
      isValid = false;
    }

    if (!email.trim()) {
      dispatchForm({ 
        type: 'SET_ERROR', 
        payload: { field: 'email', error: 'Email is required' }
      });
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      dispatchForm({ 
        type: 'SET_ERROR', 
        payload: { field: 'email', error: 'Email is invalid' }
      });
      isValid = false;
    }

    if (!message.trim()) {
      dispatchForm({ 
        type: 'SET_ERROR', 
        payload: { field: 'message', error: 'Message is required' }
      });
      isValid = false;
    }

    return isValid;
  };

  const submitForm = async () => {
    if (!validateForm()) return;

    dispatchForm({ type: 'SET_LOADING', payload: true });

    // Simulate API call
    setTimeout(() => {
      dispatchForm({ type: 'SUBMIT_SUCCESS' });
    }, 2000);
  };

  // Calculate cart totals
  const cartTotal = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discountAmount = cartTotal * (cart.discount / 100);
  const finalTotal = cartTotal - discountAmount + cart.shipping;

  const handleCopy = () => {
    const codeText = `// useReducer - Complete Guide

// 1. Basic Todo Reducer
const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, { 
        id: Date.now(), 
        text: action.payload, 
        completed: false 
      }];
    case 'TOGGLE_TODO':
      return state.map(todo => 
        todo.id === action.payload 
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload);
    default:
      throw new Error(\`Unknown action type: \${action.type}\`);
  }
};

// Usage:
const [todos, dispatch] = useReducer(todoReducer, []);

// Dispatch actions:
dispatch({ type: 'ADD_TODO', payload: 'Learn React' });
dispatch({ type: 'TOGGLE_TODO', payload: todoId });
dispatch({ type: 'DELETE_TODO', payload: todoId });

// 2. Complex State Reducer (Shopping Cart)
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existing = state.items.find(item => item.id === action.payload.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };
    
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ).filter(item => item.quantity > 0)
      };
    
    case 'APPLY_DISCOUNT':
      return { ...state, discount: action.payload };
    
    case 'CLEAR_CART':
      return { ...state, items: [], discount: 0 };
    
    default:
      return state;
  }
};

// Initial state:
const initialCartState = {
  items: [],
  discount: 0,
  shipping: 5.99
};

const [cart, dispatchCart] = useReducer(cartReducer, initialCartState);

// 3. Form Reducer with Validation
const formReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        values: {
          ...state.values,
          [action.payload.field]: action.payload.value
        },
        errors: {
          ...state.errors,
          [action.payload.field]: null // Clear error when user types
        }
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.payload.field]: action.payload.error
        }
      };
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SUBMIT_SUCCESS':
      return {
        ...state,
        loading: false,
        submitted: true,
        errors: {}
      };
    
    case 'RESET_FORM':
      return initialFormState;
    
    default:
      return state;
  }
};`;
    
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const lesson = (
    <div>
      <p className="mb-3">
        <strong>useReducer</strong> is React's alternative to useState for managing complex state logic. 
        It's especially useful when state updates depend on previous state, when you have complex state objects, 
        or when you want predictable state management similar to Redux patterns.
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>Reducer function:</strong> Takes current state and action, returns new state</li>
        <li><strong>Actions:</strong> Objects with type and payload describing what happened</li>
        <li><strong>Predictable updates:</strong> All state changes go through the reducer function</li>
        <li><strong>Complex state:</strong> Better than useState for objects with multiple properties</li>
        <li><strong>Performance:</strong> Can optimize re-renders by controlling when state actually changes</li>
        <li><strong>Testing:</strong> Reducer functions are pure and easy to unit test</li>
      </ul>
    </div>
  );

  return (
    <section className="relative p-6 lg:p-8 rounded-2xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg">
            <Settings className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">useReducer Hook</h2>
            <p className="text-gray-600 dark:text-gray-400">Manage complex state logic with reducers</p>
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
          <span>Lesson: What is useReducer?</span>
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
        
        <div className="p-6 border rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 border-indigo-200 dark:border-indigo-700">
          <div className="space-y-6">
            
            {/* 1. Todo List with useReducer */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">1. Todo List with useReducer</h4>
              
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  className="flex-1 p-3 border border-indigo-200 dark:border-indigo-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Add new todo..."
                  onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                />
                <button
                  onClick={addTodo}
                  className="px-4 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition-colors"
                >
                  Add
                </button>
              </div>

              <div className="flex gap-2 mb-4">
                <button
                  onClick={() => dispatchTodos({ type: 'SET_ALL_COMPLETE', payload: true })}
                  className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white text-sm rounded transition-colors"
                >
                  Complete All
                </button>
                <button
                  onClick={() => dispatchTodos({ type: 'SET_ALL_COMPLETE', payload: false })}
                  className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white text-sm rounded transition-colors"
                >
                  Uncomplete All
                </button>
                <button
                  onClick={() => dispatchTodos({ type: 'CLEAR_COMPLETED' })}
                  className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white text-sm rounded transition-colors"
                >
                  Clear Completed
                </button>
              </div>
              
              <div className="space-y-2">
                {todos.map(todo => (
                  <div key={todo.id} className="flex items-center justify-between p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded border">
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => dispatchTodos({ type: 'TOGGLE_TODO', payload: todo.id })}
                        className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                      />
                      {editingId === todo.id ? (
                        <input
                          type="text"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && saveEdit()}
                          onBlur={saveEdit}
                          className="flex-1 p-1 border border-indigo-300 rounded text-sm"
                          autoFocus
                        />
                      ) : (
                        <span className={`${todo.completed ? 'line-through text-gray-500' : 'text-gray-900 dark:text-white'}`}>
                          {todo.text}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      {editingId === todo.id ? (
                        <>
                          <button onClick={saveEdit} className="text-green-600 hover:text-green-800 text-sm">Save</button>
                          <button onClick={cancelEdit} className="text-gray-600 hover:text-gray-800 text-sm">Cancel</button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => startEdit(todo)} className="text-indigo-600 hover:text-indigo-800 text-sm">Edit</button>
                          <button
                            onClick={() => dispatchTodos({ type: 'DELETE_TODO', payload: todo.id })}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-3 p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded text-sm">
                <p className="text-indigo-700 dark:text-indigo-300">
                  <strong>Stats:</strong> {todos.length} total, {todos.filter(t => t.completed).length} completed, 
                  {todos.filter(t => !t.completed).length} pending
                </p>
              </div>
            </div>
            
            {/* 2. Shopping Cart with Complex State */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">2. Shopping Cart (Complex State)</h4>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-medium text-gray-700 dark:text-gray-300 mb-3">Products</h5>
                  {products.map(product => (
                    <div key={product.id} className="flex items-center justify-between p-2 border rounded mb-2">
                      <div>
                        <span className="font-medium">{product.name}</span>
                        <span className="text-green-600 ml-2">${product.price}</span>
                      </div>
                      <button
                        onClick={() => addToCart(product)}
                        className="px-3 py-1 bg-indigo-500 hover:bg-indigo-600 text-white text-sm rounded transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h5 className="font-medium text-gray-700 dark:text-gray-300">Cart</h5>
                    {cart.items.length > 0 && (
                      <button
                        onClick={() => dispatchCart({ type: 'CLEAR_CART' })}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Clear Cart
                      </button>
                    )}
                  </div>
                  
                  {cart.items.length === 0 ? (
                    <p className="text-gray-500 text-center py-4">Cart is empty</p>
                  ) : (
                    <>
                      {cart.items.map(item => (
                        <div key={item.id} className="flex items-center justify-between p-2 border rounded mb-2">
                          <div className="flex-1">
                            <span className="font-medium">{item.name}</span>
                            <span className="text-green-600 ml-2">${item.price}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="number"
                              min="0"
                              value={item.quantity}
                              onChange={(e) => updateCartQuantity(item.id, e.target.value)}
                              className="w-16 p-1 border rounded text-center text-sm"
                            />
                            <button
                              onClick={() => dispatchCart({ type: 'REMOVE_ITEM', payload: item.id })}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                      
                      <div className="border-t pt-2 mt-2">
                        <div className="flex justify-between text-sm">
                          <span>Subtotal:</span>
                          <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        {cart.discount > 0 && (
                          <div className="flex justify-between text-sm text-green-600">
                            <span>Discount ({cart.discount}%):</span>
                            <span>-${discountAmount.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-sm">
                          <span>Shipping:</span>
                          <span>${cart.shipping.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold">
                          <span>Total:</span>
                          <span>${finalTotal.toFixed(2)}</span>
                        </div>
                        
                        <div className="mt-2">
                          <button
                            onClick={() => dispatchCart({ type: 'APPLY_DISCOUNT', payload: 10 })}
                            disabled={cart.discount > 0}
                            className="px-3 py-1 bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white text-sm rounded transition-colors"
                          >
                            Apply 10% Discount
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            
            {/* 3. Form with Validation */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-indigo-800 dark:text-indigo-200 mb-3">3. Form with Validation State</h4>
              
              {form.submitted ? (
                <div className="text-center p-6 bg-green-50 dark:bg-green-900/20 rounded border border-green-200 dark:border-green-600">
                  <p className="text-green-700 dark:text-green-300 font-medium">Form submitted successfully!</p>
                  <button
                    onClick={() => dispatchForm({ type: 'RESET_FORM' })}
                    className="mt-2 px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded transition-colors"
                  >
                    Reset Form
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <input
                      type="text"
                      value={form.values.name}
                      onChange={(e) => handleFormChange('name', e.target.value)}
                      className={`w-full p-3 border rounded-lg ${
                        form.errors.name ? 'border-red-500 focus:ring-red-500' : 'border-indigo-200 focus:ring-indigo-500'
                      } dark:bg-gray-700 dark:text-white`}
                      placeholder="Your Name"
                    />
                    {form.errors.name && (
                      <p className="text-red-500 text-sm mt-1">{form.errors.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <input
                      type="email"
                      value={form.values.email}
                      onChange={(e) => handleFormChange('email', e.target.value)}
                      className={`w-full p-3 border rounded-lg ${
                        form.errors.email ? 'border-red-500 focus:ring-red-500' : 'border-indigo-200 focus:ring-indigo-500'
                      } dark:bg-gray-700 dark:text-white`}
                      placeholder="Your Email"
                    />
                    {form.errors.email && (
                      <p className="text-red-500 text-sm mt-1">{form.errors.email}</p>
                    )}
                  </div>
                  
                  <div>
                    <textarea
                      value={form.values.message}
                      onChange={(e) => handleFormChange('message', e.target.value)}
                      className={`w-full p-3 border rounded-lg ${
                        form.errors.message ? 'border-red-500 focus:ring-red-500' : 'border-indigo-200 focus:ring-indigo-500'
                      } dark:bg-gray-700 dark:text-white`}
                      placeholder="Your Message"
                      rows="3"
                    />
                    {form.errors.message && (
                      <p className="text-red-500 text-sm mt-1">{form.errors.message}</p>
                    )}
                  </div>
                  
                  <div className="flex space-x-3">
                    <button
                      onClick={submitForm}
                      disabled={form.loading}
                      className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-300 text-white rounded-lg transition-colors"
                    >
                      {form.loading ? 'Submitting...' : 'Submit'}
                    </button>
                    <button
                      onClick={() => dispatchForm({ type: 'RESET_FORM' })}
                      className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
                    >
                      Reset
                    </button>
                  </div>
                  
                  {form.loading && (
                    <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-600">
                      <div className="flex items-center">
                        <div className="animate-spin w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full mr-2"></div>
                        <span className="text-blue-700 dark:text-blue-300">Processing form...</span>
                      </div>
                    </div>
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
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">useReducer Implementation & Patterns</span>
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
{`// useReducer - Complete Implementation Guide

// 1. Basic Todo Reducer
const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return [...state, { 
        id: Date.now(), 
        text: action.payload, 
        completed: false,
        createdAt: new Date().toISOString()
      }];
    
    case 'TOGGLE_TODO':
      return state.map(todo => 
        todo.id === action.payload 
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.payload);
    
    case 'EDIT_TODO':
      return state.map(todo =>
        todo.id === action.payload.id
          ? { ...todo, text: action.payload.text }
          : todo
      );
    
    case 'CLEAR_COMPLETED':
      return state.filter(todo => !todo.completed);
    
    case 'SET_ALL_COMPLETE':
      return state.map(todo => ({ ...todo, completed: action.payload }));
    
    default:
      throw new Error(\`Unknown action type: \${action.type}\`);
  }
};

// Usage:
const [todos, dispatch] = useReducer(todoReducer, []);

// Dispatch actions:
dispatch({ type: 'ADD_TODO', payload: 'Learn useReducer' });
dispatch({ type: 'TOGGLE_TODO', payload: todoId });
dispatch({ type: 'DELETE_TODO', payload: todoId });
dispatch({ type: 'EDIT_TODO', payload: { id: todoId, text: 'New text' } });

// 2. Complex State Reducer (Shopping Cart)
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existingItem = state.items.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      return {
        ...state,
        items: [...state.items, { ...action.payload, quantity: 1 }]
      };
    
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };
    
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: Math.max(0, action.payload.quantity) }
            : item
        ).filter(item => item.quantity > 0)
      };
    
    case 'APPLY_DISCOUNT':
      return { ...state, discount: action.payload };
    
    case 'SET_SHIPPING':
      return { ...state, shipping: action.payload };
    
    case 'CLEAR_CART':
      return { ...state, items: [], discount: 0 };
    
    default:
      return state;
  }
};

// Initial state for complex reducer:
const initialCartState = {
  items: [],
  discount: 0,
  shipping: 5.99
};

const [cart, dispatchCart] = useReducer(cartReducer, initialCartState);

// Complex actions:
dispatchCart({ type: 'ADD_ITEM', payload: product });
dispatchCart({ type: 'UPDATE_QUANTITY', payload: { id: itemId, quantity: 3 } });
dispatchCart({ type: 'APPLY_DISCOUNT', payload: 10 });

// 3. Form Reducer with Validation
const formReducer = (state, action) => {
  switch (action.type) {
    case 'SET_FIELD':
      return {
        ...state,
        values: {
          ...state.values,
          [action.payload.field]: action.payload.value
        },
        errors: {
          ...state.errors,
          [action.payload.field]: null // Clear error when user types
        }
      };
    
    case 'SET_ERROR':
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.payload.field]: action.payload.error
        }
      };
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SUBMIT_SUCCESS':
      return {
        ...state,
        loading: false,
        submitted: true,
        errors: {}
      };
    
    case 'RESET_FORM':
      return {
        values: { name: '', email: '', message: '' },
        errors: {},
        loading: false,
        submitted: false
      };
    
    default:
      return state;
  }
};

// Form usage:
const initialFormState = {
  values: { name: '', email: '', message: '' },
  errors: {},
  loading: false,
  submitted: false
};

const [form, dispatchForm] = useReducer(formReducer, initialFormState);

// Form actions:
dispatchForm({ type: 'SET_FIELD', payload: { field: 'name', value: 'John' } });
dispatchForm({ type: 'SET_ERROR', payload: { field: 'email', error: 'Required' } });
dispatchForm({ type: 'SET_LOADING', payload: true });

// 4. Action Creator Pattern (Optional)
const todoActions = {
  addTodo: (text) => ({ type: 'ADD_TODO', payload: text }),
  toggleTodo: (id) => ({ type: 'TOGGLE_TODO', payload: id }),
  deleteTodo: (id) => ({ type: 'DELETE_TODO', payload: id }),
  editTodo: (id, text) => ({ type: 'EDIT_TODO', payload: { id, text } }),
  clearCompleted: () => ({ type: 'CLEAR_COMPLETED' }),
  setAllComplete: (completed) => ({ type: 'SET_ALL_COMPLETE', payload: completed })
};

// Usage with action creators:
dispatch(todoActions.addTodo('Learn React'));
dispatch(todoActions.toggleTodo(todoId));
dispatch(todoActions.deleteTodo(todoId));

// 5. useReducer vs useState - When to Use Each

// Use useState when:
const [count, setCount] = useState(0);
const [name, setName] = useState('');
const [isVisible, setIsVisible] = useState(false);

// Use useReducer when:
// - Multiple related state values
// - Complex state update logic  
// - State updates depend on previous state
// - Want predictable state updates

// Example: Complex form state
const [formState, dispatch] = useReducer(formReducer, initialFormState);

// vs multiple useState:
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [errors, setErrors] = useState({});
const [loading, setLoading] = useState(false);
const [submitted, setSubmitted] = useState(false);

// 6. Testing Reducers (Pure Functions)
describe('todoReducer', () => {
  it('should add a todo', () => {
    const initialState = [];
    const action = { type: 'ADD_TODO', payload: 'Test todo' };
    const newState = todoReducer(initialState, action);
    
    expect(newState).toHaveLength(1);
    expect(newState[0].text).toBe('Test todo');
    expect(newState[0].completed).toBe(false);
  });
  
  it('should toggle a todo', () => {
    const initialState = [{ id: 1, text: 'Test', completed: false }];
    const action = { type: 'TOGGLE_TODO', payload: 1 };
    const newState = todoReducer(initialState, action);
    
    expect(newState[0].completed).toBe(true);
  });
});

// Key useReducer Benefits:
// 1. Predictable state updates
// 2. Centralized state logic
// 3. Easier to test (pure functions)
// 4. Better for complex state
// 5. Prevents impossible states
// 6. Similar to Redux patterns
// 7. Performance optimizations possible

// This demo showcases:
// - Simple todo list with CRUD operations
// - Complex shopping cart state management
// - Form state with validation and loading states
// - Multiple action types and payloads
// - Real-world state update patterns`}
              </code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
};

export default ReducerDemo;
