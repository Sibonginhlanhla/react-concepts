import React, { useState, useRef } from 'react';
import { Target, ChevronRight, Check, Book, Target as TargetIcon, Code, Copy } from 'lucide-react';

const EventHandlingDemo = () => {
  // Event tracking state
  const [clicks, setClicks] = useState([]);
  const [keyPresses, setKeyPresses] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [dragData, setDragData] = useState({ isDragging: false, position: { x: 0, y: 0 } });
  const [focusEvents, setFocusEvents] = useState([]);
  const [mouseEvents, setMouseEvents] = useState([]);
  
  // UI state
  const [showLesson, setShowLesson] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Refs for demo
  const fileInputRef = useRef(null);
  const dragRef = useRef(null);
  
  // Event handlers
  const handleClick = (event) => {
    const newClick = {
      id: Date.now(),
      x: event.clientX,
      y: event.clientY,
      timestamp: new Date().toLocaleTimeString(),
      type: event.type,
      button: event.button, // 0: left, 1: middle, 2: right
      ctrlKey: event.ctrlKey,
      shiftKey: event.shiftKey
    };
    setClicks(prev => [...prev.slice(-4), newClick]);
  };
  
  const handleKeyEvent = (event) => {
    const newKeyPress = {
      id: Date.now(),
      key: event.key,
      code: event.code,
      type: event.type,
      ctrlKey: event.ctrlKey,
      shiftKey: event.shiftKey,
      altKey: event.altKey,
      timestamp: new Date().toLocaleTimeString()
    };
    setKeyPresses(prev => [...prev.slice(-4), newKeyPress]);
  };
  
  const handleFormSubmit = (event) => {
    event.preventDefault();
    alert(`Form submitted!\nName: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);
  };
  
  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleFocus = (event) => {
    const newFocusEvent = {
      id: Date.now(),
      type: event.type,
      elementName: event.target.name || event.target.tagName.toLowerCase(),
      timestamp: new Date().toLocaleTimeString()
    };
    setFocusEvents(prev => [...prev.slice(-2), newFocusEvent]);
  };
  
  const handleMouseMove = (event) => {
    if (dragData.isDragging) {
      const rect = event.currentTarget.getBoundingClientRect();
      setDragData(prev => ({
        ...prev,
        position: {
          x: event.clientX - rect.left,
          y: event.clientY - rect.top
        }
      }));
    }
  };
  
  const handleMouseDown = (event) => {
    setDragData(prev => ({ ...prev, isDragging: true }));
    const newMouseEvent = {
      id: Date.now(),
      type: 'mousedown',
      button: event.button,
      x: event.clientX,
      y: event.clientY,
      timestamp: new Date().toLocaleTimeString()
    };
    setMouseEvents(prev => [...prev.slice(-2), newMouseEvent]);
  };
  
  const handleMouseUp = () => {
    setDragData(prev => ({ ...prev, isDragging: false }));
  };
  
  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    if (files.length > 0) {
      alert(`Selected ${files.length} file(s): ${files.map(f => f.name).join(', ')}`);
    }
  };
  
  const handleDragOver = (event) => {
    event.preventDefault();
  };
  
  const handleDrop = (event) => {
    event.preventDefault();
    const files = Array.from(event.dataTransfer.files);
    if (files.length > 0) {
      alert(`Dropped ${files.length} file(s): ${files.map(f => f.name).join(', ')}`);
    }
  };

  const handleCopy = () => {
    const codeText = `// Event Handling - Complete Guide

// 1. Click Events with Event Object
const handleClick = (event) => {
  console.log('Click details:', {
    x: event.clientX,        // Mouse X coordinate
    y: event.clientY,        // Mouse Y coordinate
    button: event.button,    // 0: left, 1: middle, 2: right
    ctrlKey: event.ctrlKey,  // Was Ctrl pressed?
    shiftKey: event.shiftKey,// Was Shift pressed?
    target: event.target,    // Element that triggered event
    currentTarget: event.currentTarget // Element with event listener
  });
};

// 2. Keyboard Events
const handleKeyEvent = (event) => {
  console.log('Key details:', {
    key: event.key,          // The actual key pressed
    code: event.code,        // Physical key code
    type: event.type,        // keydown, keyup, keypress
    ctrlKey: event.ctrlKey,  // Modifier keys
    shiftKey: event.shiftKey,
    altKey: event.altKey
  });
  
  // Prevent default behavior for specific keys
  if (event.key === 'Enter' && event.ctrlKey) {
    event.preventDefault();
    submitForm();
  }
};

// 3. Form Events
const handleFormSubmit = (event) => {
  event.preventDefault(); // Prevent default form submission
  
  // Get form data
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  
  // Or use controlled components:
  console.log('Form data:', formData);
};

const handleInputChange = (event) => {
  const { name, value, type, checked } = event.target;
  
  // Handle different input types
  const inputValue = type === 'checkbox' ? checked : value;
  
  setFormData(prev => ({
    ...prev,
    [name]: inputValue
  }));
};

// 4. Focus and Blur Events
const handleFocus = (event) => {
  console.log('Element focused:', event.target.name);
};

const handleBlur = (event) => {
  console.log('Element blurred:', event.target.name);
  // Validate field on blur
  validateField(event.target.name, event.target.value);
};

// 5. Mouse Events
const handleMouseEvents = (event) => {
  switch (event.type) {
    case 'mouseenter':
      setIsHovered(true);
      break;
    case 'mouseleave':
      setIsHovered(false);
      break;
    case 'mousemove':
      setMousePosition({ x: event.clientX, y: event.clientY });
      break;
    case 'mousedown':
      setIsDragging(true);
      break;
    case 'mouseup':
      setIsDragging(false);
      break;
  }
};

// 6. File Input Events
const handleFileChange = (event) => {
  const files = Array.from(event.target.files);
  
  files.forEach(file => {
    console.log('File:', {
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified
    });
  });
};

// 7. Drag and Drop Events
const handleDragOver = (event) => {
  event.preventDefault(); // Allow drop
};

const handleDrop = (event) => {
  event.preventDefault();
  
  const files = Array.from(event.dataTransfer.files);
  const text = event.dataTransfer.getData('text/plain');
  
  if (files.length > 0) {
    handleFiles(files);
  } else if (text) {
    handleTextDrop(text);
  }
};

// 8. Event Delegation Pattern
const handleListClick = (event) => {
  // Handle clicks on list items through delegation
  if (event.target.classList.contains('list-item')) {
    const itemId = event.target.dataset.id;
    selectItem(itemId);
  }
};

// 9. Preventing Event Propagation
const handleChildClick = (event) => {
  event.stopPropagation(); // Stop event from bubbling up
  console.log('Child clicked, parent won\\'t receive event');
};

// 10. Custom Event Handlers with Parameters
const createClickHandler = (id, action) => {
  return (event) => {
    console.log(\`Item \${id} - Action: \${action}\`);
    // Handle the specific item and action
  };
};`;
    
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const lesson = (
    <div>
      <p className="mb-3">
        <strong>Event Handling</strong> in React uses SyntheticEvents, which wrap native DOM events 
        to provide consistent behavior across browsers. Events are the primary way users interact 
        with your application, from clicks and keypresses to form submissions and file uploads.
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>SyntheticEvents:</strong> React's cross-browser event wrapper with consistent API</li>
        <li><strong>Event object:</strong> Contains detailed information about the event (coordinates, keys, target)</li>
        <li><strong>Event delegation:</strong> React automatically handles event delegation for performance</li>
        <li><strong>Preventing defaults:</strong> Use event.preventDefault() to stop default browser behavior</li>
        <li><strong>Event propagation:</strong> Events bubble up the DOM tree unless stopped</li>
        <li><strong>Controlled components:</strong> Form inputs managed by React state for full control</li>
      </ul>
    </div>
  );

  return (
    <section className="relative p-6 lg:p-8 rounded-2xl border bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 rounded-xl bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Event Handling</h2>
            <p className="text-gray-600 dark:text-gray-400">Handling user interactions and browser events</p>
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
          <span>Lesson: What is Event Handling?</span>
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
          <TargetIcon className="w-5 h-5 text-green-600" />
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Interactive Demo</h3>
        </div>
        
        <div className="p-6 border rounded-xl bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20 border-red-200 dark:border-red-700">
          <div className="space-y-6">
            
            {/* 1. Click Events */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-3">1. Click Events</h4>
              <div
                onClick={handleClick}
                onContextMenu={handleClick}
                className="h-32 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 rounded-lg border-2 border-dashed border-red-300 dark:border-red-600 cursor-pointer flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <p className="text-red-600 dark:text-red-400 font-medium text-center">
                  Click, right-click, or Ctrl+click anywhere!<br />
                  <span className="text-sm">Try different mouse buttons and modifier keys</span>
                </p>
              </div>
              <div className="mt-3 space-y-1 max-h-24 overflow-y-auto">
                {clicks.map(click => (
                  <div key={click.id} className="p-2 bg-red-50 dark:bg-red-900/20 rounded border text-xs">
                    <span className="text-red-600 dark:text-red-400 font-mono">
                      {click.type} at ({click.x}, {click.y}) - Button: {click.button} 
                      {click.ctrlKey && ' +Ctrl'}{click.shiftKey && ' +Shift'} - {click.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* 2. Keyboard Events */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-3">2. Keyboard Events</h4>
              <input
                type="text"
                onKeyDown={handleKeyEvent}
                onKeyUp={handleKeyEvent}
                className="w-full p-3 border border-red-200 dark:border-red-600 rounded-lg focus:ring-2 focus:ring-red-500 dark:bg-gray-700 dark:text-white"
                placeholder="Type here and watch key events (try Ctrl, Shift, Alt combinations)..."
              />
              <div className="mt-3 space-y-1 max-h-24 overflow-y-auto">
                {keyPresses.map(press => (
                  <div key={press.id} className="p-2 bg-red-50 dark:bg-red-900/20 rounded border text-xs">
                    <span className="text-red-600 dark:text-red-400 font-mono">
                      {press.type}: "{press.key}" (code: {press.code})
                      {press.ctrlKey && ' +Ctrl'}{press.shiftKey && ' +Shift'}{press.altKey && ' +Alt'} - {press.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* 3. Form Events */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-3">3. Form Events</h4>
              <form onSubmit={handleFormSubmit} className="space-y-3">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onFocus={handleFocus}
                    onBlur={handleFocus}
                    className="w-full p-2 border border-red-200 dark:border-red-600 rounded dark:bg-gray-700 dark:text-white text-sm"
                    placeholder="Name"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={handleFocus}
                    onBlur={handleFocus}
                    className="w-full p-2 border border-red-200 dark:border-red-600 rounded dark:bg-gray-700 dark:text-white text-sm"
                    placeholder="Email"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={handleFocus}
                    onBlur={handleFocus}
                    className="w-full p-2 border border-red-200 dark:border-red-600 rounded dark:bg-gray-700 dark:text-white text-sm"
                    placeholder="Message"
                    rows="2"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                >
                  Submit Form
                </button>
              </form>
              
              {formData.name || formData.email || formData.message ? (
                <div className="mt-3 p-3 bg-red-50 dark:bg-red-900/20 rounded border">
                  <h5 className="font-medium text-red-800 dark:text-red-200 mb-1">Live Form Data:</h5>
                  <div className="text-xs text-red-600 dark:text-red-400 space-y-1">
                    <p><strong>Name:</strong> {formData.name}</p>
                    <p><strong>Email:</strong> {formData.email}</p>
                    <p><strong>Message:</strong> {formData.message}</p>
                  </div>
                </div>
              ) : null}
              
              {focusEvents.length > 0 && (
                <div className="mt-3 space-y-1">
                  <h6 className="text-sm font-medium text-gray-700 dark:text-gray-300">Focus Events:</h6>
                  {focusEvents.map(event => (
                    <div key={event.id} className="text-xs text-gray-600 dark:text-gray-400">
                      {event.type} on {event.elementName} - {event.timestamp}
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* 4. Mouse Events and Dragging */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-3">4. Mouse Events & Dragging</h4>
              <div
                ref={dragRef}
                onMouseMove={handleMouseMove}
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                className="relative h-40 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10 rounded-lg border border-red-200 dark:border-red-600 cursor-crosshair overflow-hidden"
              >
                <div
                  className={`absolute w-6 h-6 bg-red-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 transition-all ${
                    dragData.isDragging ? 'scale-125 shadow-lg' : 'scale-100'
                  }`}
                  style={{
                    left: `${dragData.position.x}px`,
                    top: `${dragData.position.y}px`,
                  }}
                />
                <p className="absolute top-2 left-2 text-red-600 dark:text-red-400 text-sm">
                  Click and drag the red dot! ({dragData.position.x}, {dragData.position.y})
                </p>
              </div>
              
              {mouseEvents.length > 0 && (
                <div className="mt-3 space-y-1">
                  <h6 className="text-sm font-medium text-gray-700 dark:text-gray-300">Mouse Events:</h6>
                  {mouseEvents.map(event => (
                    <div key={event.id} className="text-xs text-gray-600 dark:text-gray-400">
                      {event.type} - Button: {event.button} at ({event.x}, {event.y}) - {event.timestamp}
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            {/* 5. File Events */}
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border">
              <h4 className="font-semibold text-red-800 dark:text-red-200 mb-3">5. File Input Events</h4>
              <div className="space-y-3">
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    multiple
                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-red-700 hover:file:bg-red-100"
                  />
                </div>
                
                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  className="border-2 border-dashed border-red-300 dark:border-red-600 rounded-lg p-8 text-center bg-red-50 dark:bg-red-900/10 hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                >
                  <p className="text-red-600 dark:text-red-400">
                    Drag and drop files here<br />
                    <span className="text-sm">or click the file input above</span>
                  </p>
                </div>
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
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Event Handling Patterns & Implementation</span>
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
{`// Event Handling - Complete Implementation Guide

// 1. Click Events with Detailed Event Information
const handleClick = (event) => {
  console.log('Click details:', {
    x: event.clientX,        // Mouse X coordinate relative to viewport
    y: event.clientY,        // Mouse Y coordinate relative to viewport
    button: event.button,    // 0: left, 1: middle, 2: right
    ctrlKey: event.ctrlKey,  // Was Ctrl key pressed?
    shiftKey: event.shiftKey,// Was Shift key pressed?
    altKey: event.altKey,    // Was Alt key pressed?
    target: event.target,    // Element that triggered the event
    currentTarget: event.currentTarget, // Element with event listener
    type: event.type         // Event type: 'click', 'contextmenu', etc.
  });
  
  // Handle different mouse buttons
  if (event.button === 2) {
    console.log('Right click detected');
  }
  
  // Handle modifier keys
  if (event.ctrlKey && event.shiftKey) {
    console.log('Ctrl+Shift+Click combination');
  }
};

// Usage:
<div 
  onClick={handleClick}
  onContextMenu={handleClick} // Right-click
  onDoubleClick={handleClick}
>
  Click me with different buttons and keys!
</div>

// 2. Keyboard Events with Key Detection
const handleKeyEvent = (event) => {
  console.log('Key event:', {
    key: event.key,          // The actual key pressed ('a', 'Enter', 'Escape')
    code: event.code,        // Physical key code ('KeyA', 'Enter', 'Escape')
    type: event.type,        // 'keydown', 'keyup', 'keypress'
    ctrlKey: event.ctrlKey,  // Modifier keys
    shiftKey: event.shiftKey,
    altKey: event.altKey,
    metaKey: event.metaKey   // Cmd on Mac, Windows key on PC
  });
  
  // Handle specific key combinations
  if (event.key === 'Enter' && event.ctrlKey) {
    event.preventDefault();
    submitForm();
  }
  
  // Handle escape key
  if (event.key === 'Escape') {
    closeModal();
  }
  
  // Handle arrow keys for navigation
  switch (event.key) {
    case 'ArrowUp':
      navigateUp();
      break;
    case 'ArrowDown':
      navigateDown();
      break;
    case 'ArrowLeft':
      navigateLeft();
      break;
    case 'ArrowRight':
      navigateRight();
      break;
  }
};

// Usage:
<input 
  onKeyDown={handleKeyEvent}
  onKeyUp={handleKeyEvent}
  placeholder="Type and see key events"
/>

// 3. Form Events and Controlled Components
const FormExample = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    subscribe: false
  });

  const handleSubmit = (event) => {
    event.preventDefault(); // Prevent default form submission
    
    // Validate form
    if (!formData.name || !formData.email) {
      alert('Please fill in required fields');
      return;
    }
    
    // Process form data
    console.log('Submitted:', formData);
  };

  const handleInputChange = (event) => {
    const { name, value, type, checked } = event.target;
    
    // Handle different input types
    const inputValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: inputValue
    }));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleInputChange}
        required
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleInputChange}
        required
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleInputChange}
      />
      <label>
        <input
          type="checkbox"
          name="subscribe"
          checked={formData.subscribe}
          onChange={handleInputChange}
        />
        Subscribe to newsletter
      </label>
      <button type="submit">Submit</button>
    </form>
  );
};

// 4. Focus and Blur Events
const handleFocusEvents = (event) => {
  switch (event.type) {
    case 'focus':
      console.log('Element focused:', event.target.name);
      // Add visual feedback, show help text, etc.
      break;
    case 'blur':
      console.log('Element blurred:', event.target.name);
      // Validate field, save draft, remove help text, etc.
      validateField(event.target.name, event.target.value);
      break;
  }
};

// Usage:
<input 
  onFocus={handleFocusEvents}
  onBlur={handleFocusEvents}
  name="email"
/>

// 5. Mouse Events and Dragging
const MouseEventExample = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = (event) => {
    setIsDragging(true);
    console.log('Mouse down at:', event.clientX, event.clientY);
  };

  const handleMouseMove = (event) => {
    if (isDragging) {
      const rect = event.currentTarget.getBoundingClientRect();
      setPosition({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp} // Stop dragging when mouse leaves
    >
      <div style={{ left: position.x, top: position.y }}>
        Draggable element
      </div>
    </div>
  );
};

// 6. File Input Events
const handleFileChange = (event) => {
  const files = Array.from(event.target.files);
  
  files.forEach(file => {
    console.log('File selected:', {
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: new Date(file.lastModified)
    });
    
    // Read file content
    const reader = new FileReader();
    reader.onload = (e) => {
      console.log('File content loaded');
      // Handle file content
    };
    
    if (file.type.startsWith('text/')) {
      reader.readAsText(file);
    } else if (file.type.startsWith('image/')) {
      reader.readAsDataURL(file);
    }
  });
};

// 7. Drag and Drop Events
const handleDragEvents = {
  onDragEnter: (event) => {
    event.preventDefault();
    console.log('Drag enter');
  },
  
  onDragOver: (event) => {
    event.preventDefault(); // Required to allow drop
  },
  
  onDrop: (event) => {
    event.preventDefault();
    
    const files = Array.from(event.dataTransfer.files);
    const text = event.dataTransfer.getData('text/plain');
    
    if (files.length > 0) {
      console.log('Files dropped:', files.map(f => f.name));
      handleFiles(files);
    } else if (text) {
      console.log('Text dropped:', text);
      handleTextDrop(text);
    }
  }
};

// Usage:
<div {...handleDragEvents}>
  Drop files or text here
</div>

// 8. Event Delegation Pattern (for dynamic lists)
const ListComponent = ({ items }) => {
  const handleListClick = (event) => {
    // Find the closest list item
    const listItem = event.target.closest('[data-item-id]');
    
    if (listItem) {
      const itemId = listItem.dataset.itemId;
      const action = event.target.dataset.action;
      
      switch (action) {
        case 'edit':
          editItem(itemId);
          break;
        case 'delete':
          deleteItem(itemId);
          break;
        default:
          selectItem(itemId);
      }
    }
  };

  return (
    <ul onClick={handleListClick}>
      {items.map(item => (
        <li key={item.id} data-item-id={item.id}>
          {item.name}
          <button data-action="edit">Edit</button>
          <button data-action="delete">Delete</button>
        </li>
      ))}
    </ul>
  );
};

// 9. Preventing Event Propagation
const NestedEventExample = () => {
  const handleParentClick = () => {
    console.log('Parent clicked');
  };

  const handleChildClick = (event) => {
    event.stopPropagation(); // Prevent parent from receiving event
    console.log('Child clicked, parent won\\'t be notified');
  };

  return (
    <div onClick={handleParentClick}>
      Parent
      <button onClick={handleChildClick}>
        Child (stops propagation)
      </button>
    </div>
  );
};

// 10. Custom Event Handlers with Closures
const createItemHandler = (itemId, action) => {
  return (event) => {
    console.log(\`Item \${itemId}: \${action}\`);
    
    // Access event details
    console.log('Event details:', {
      type: event.type,
      target: event.target,
      currentTarget: event.currentTarget
    });
    
    // Perform action based on parameters
    switch (action) {
      case 'select':
        selectItem(itemId);
        break;
      case 'delete':
        if (confirm(\`Delete item \${itemId}?\`)) {
          deleteItem(itemId);
        }
        break;
    }
  };
};

// Usage:
items.map(item => (
  <div key={item.id}>
    <button onClick={createItemHandler(item.id, 'select')}>
      Select
    </button>
    <button onClick={createItemHandler(item.id, 'delete')}>
      Delete
    </button>
  </div>
))

// Key Event Handling Best Practices:

// 1. Always prevent default when needed
const handleKeyDown = (event) => {
  if (event.key === 'Enter' && event.target.tagName === 'TEXTAREA') {
    // Don't prevent default - allow line breaks
  } else if (event.key === 'Enter') {
    event.preventDefault();
    submitForm();
  }
};

// 2. Use event delegation for dynamic content
// 3. Clean up event listeners in useEffect
useEffect(() => {
  const handleGlobalClick = (event) => {
    console.log('Global click');
  };
  
  document.addEventListener('click', handleGlobalClick);
  
  return () => {
    document.removeEventListener('click', handleGlobalClick);
  };
}, []);

// 4. Debounce expensive operations
const debouncedSearch = debounce((value) => {
  performSearch(value);
}, 300);

const handleSearchInput = (event) => {
  debouncedSearch(event.target.value);
};

// This demo showcases:
// - Comprehensive event handling patterns
// - Real-world interaction examples
// - Event object inspection and usage
// - Form handling with controlled components
// - Mouse events and dragging functionality
// - File input and drag-drop operations`}
              </code>
            </pre>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventHandlingDemo;
