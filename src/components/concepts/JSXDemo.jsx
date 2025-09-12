import React, { useState } from 'react';
import { Code } from 'lucide-react';
import ConceptCard from '../ConceptCard';
import CodeBlock from '../CodeBlock';

const JSXDemo = () => {
  const [name, setName] = useState('React Developer');
  const [showHTML, setShowHTML] = useState(false);
  const [items] = useState(['Apple', 'Banana', 'Orange']);
  
  const lesson = (
    <div>
      <p className="mb-3">
        <strong>JSX (JavaScript XML)</strong> is a syntax extension that allows you to write HTML-like code 
        directly in JavaScript. It's the foundation of React components, making UI development more intuitive 
        by blending markup with logic.
      </p>
      <ul className="list-disc list-inside space-y-1 text-sm">
        <li><strong>Declarative syntax:</strong> Describe what the UI should look like</li>
        <li><strong>JavaScript expressions:</strong> Use {`{}`} to embed any JavaScript code</li>
        <li><strong>Component composition:</strong> Nest components like HTML elements</li>
        <li><strong>Type safety:</strong> Gets compiled to React.createElement() calls</li>
        <li><strong>Attribute differences:</strong> className instead of class, camelCase events</li>
      </ul>
    </div>
  );
  
  // Conditional styling example
  const dynamicStyles = {
    color: name.length > 10 ? 'green' : 'blue',
    fontWeight: name.includes('React') ? 'bold' : 'normal'
  };
  
  return (
    <ConceptCard
      icon={Code}
      title="JSX Syntax"
      description="JavaScript XML - Write HTML-like syntax in JavaScript"
      lesson={lesson}
      conceptId="jsx"
      color="blue"
    >
      <div className="grid gap-6">
        <div className="p-6 border rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-blue-200 dark:border-blue-700">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your Name:
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 border border-blue-200 dark:border-blue-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                placeholder="Enter your name"
              />
            </div>
            
            <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-blue-200 dark:border-blue-600">
              <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">JSX Expression Examples:</h4>
              
              {/* Basic expression */}
              <div className="mb-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">Basic Expression: </span>
                <span className="text-lg">
                  Hello, <strong style={dynamicStyles}>{name || 'Anonymous'}</strong>!
                </span>
              </div>
              
              {/* Math and date expressions */}
              <div className="mb-3 space-y-1">
                <div><span className="text-sm text-gray-600 dark:text-gray-400">Math: </span>2 + 2 = {2 + 2}</div>
                <div><span className="text-sm text-gray-600 dark:text-gray-400">Current Year: </span>{new Date().getFullYear()}</div>
                <div><span className="text-sm text-gray-600 dark:text-gray-400">String Length: </span>"{name}" has {name.length} characters</div>
              </div>
              
              {/* List rendering */}
              <div className="mb-3">
                <span className="text-sm text-gray-600 dark:text-gray-400">List Rendering: </span>
                <ul className="list-disc list-inside ml-4">
                  {items.map((item, index) => (
                    <li key={index} className="text-blue-600 dark:text-blue-400">{item}</li>
                  ))}
                </ul>
              </div>
              
              {/* Conditional rendering */}
              <div>
                <span className="text-sm text-gray-600 dark:text-gray-400">Conditional: </span>
                {name.length > 5 ? (
                  <span className="text-green-600">Long name! 🎉</span>
                ) : (
                  <span className="text-orange-600">Short and sweet!</span>
                )}
              </div>
            </div>
            
            <button
              onClick={() => setShowHTML(!showHTML)}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
            >
              {showHTML ? 'Show JSX' : 'Show Compiled HTML'}
            </button>
            
            {showHTML && (
              <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg border">
                <h5 className="font-medium mb-2">Compiled HTML Output:</h5>
                <code className="text-sm text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
                  {`<div>
  <span>Hello, <strong>${name}</strong>!</span>
  <div>2 + 2 = 4</div>
  <div>Current Year: ${new Date().getFullYear()}</div>
  <ul>
    ${items.map(item => `<li>${item}</li>`).join('\n    ')}
  </ul>
</div>`}
                </code>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <CodeBlock title="JSX Fundamentals & Demo Implementation" conceptId="jsx">
{`// What JSX looks like vs what it compiles to:

// JSX (what you write):
const element = <h1>Hello, {name}!</h1>;

// Compiled JavaScript (what React sees):
const element = React.createElement('h1', null, 'Hello, ', name, '!');

// JSX Rules and Features:

// 1. Single parent element (or Fragment)
const ValidJSX = () => (
  <div>
    <h1>Title</h1>
    <p>Content</p>
  </div>
  // OR use Fragment: <React.Fragment> or <>
);

// 2. JavaScript expressions in curly braces
const ExpressionExamples = () => {
  const user = { name: 'John', age: 30 };
  const items = ['apple', 'banana', 'orange'];
  
  return (
    <div>
      {/* Variables and object properties */}
      <h1>Welcome, {user.name}!</h1>
      <p>Age: {user.age}</p>
      
      {/* Function calls and calculations */}
      <p>Current time: {new Date().toLocaleTimeString()}</p>
      <p>Total: {10 + 20}</p>
      
      {/* Conditional rendering */}
      {user.age >= 18 ? <span>Adult</span> : <span>Minor</span>}
      
      {/* Array mapping (list rendering) */}
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      
      {/* Boolean conditions */}
      {user.name && <p>User is logged in</p>}
    </div>
  );
};

// 3. Attributes and event handlers
const AttributeExamples = () => {
  const [inputValue, setInputValue] = useState('');
  const isActive = true;
  
  return (
    <div>
      {/* HTML attributes use camelCase */}
      <input 
        type="text"
        className="form-input"  // className, not class
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        disabled={!isActive}
        style={{ color: 'blue', fontSize: '16px' }}  // style as object
      />
      
      {/* Event handlers are camelCase functions */}
      <button onClick={() => console.log('clicked')}>
        Click me
      </button>
    </div>
  );
};

// Demo Implementation:
const JSXDemo = () => {
  const [name, setName] = useState('React Developer');
  const dynamicStyles = {
    color: name.length > 10 ? 'green' : 'blue',
    fontWeight: name.includes('React') ? 'bold' : 'normal'
  };
  
  return (
    <div>
      <input 
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      
      {/* JSX expressions in action */}
      <div>
        Hello, <strong style={dynamicStyles}>{name || 'Anonymous'}</strong>!
        Current year: {new Date().getFullYear()}
        String length: {name.length}
        
        {/* Conditional rendering */}
        {name.length > 5 ? 
          <span>Long name! 🎉</span> : 
          <span>Short and sweet!</span>
        }
      </div>
    </div>
  );
};

// Key Takeaways:
// - JSX makes React components readable and maintainable
// - Combines the power of JavaScript with the familiarity of HTML
// - Enables dynamic, data-driven user interfaces
// - Provides compile-time error checking for better development experience`}
      </CodeBlock>
    </ConceptCard>
  );
};

export default JSXDemo;