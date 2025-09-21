import React, { useState, useEffect, createContext, useContext } from 'react';

// --- Data Structure (Mock Data) ---
// In a real application, this would come from an API or database.
const coursesData = [
  {
    id: 'react-basics',
    title: 'React Basics: The Core Concepts',
    description: 'Learn the fundamental building blocks of React.js, from components to state.',
    lessons: [
      {
        id: 'intro-to-react',
        title: '1. Introduction to React',
        type: 'text',
        content: `
          <p>React is a JavaScript library for building user interfaces. It allows developers to create large web applications that can change data without reloading the page. The main concept behind React is the use of **components**.</p>
          <p>Components are independent, reusable pieces of UI. Think of them like LEGO bricks – you can combine them to build complex structures.</p>
          <h3>Key Concepts:</h3>
          <ul>
            <li><strong>Declarative:</strong> React makes it painless to create interactive UIs. Design simple views for each state in your application, and React will efficiently update and render just the right components when your data changes.</li>
            <li><strong>Component-Based:</strong> Build encapsulated components that manage their own state, then compose them to make complex UIs.</li>
            <li><strong>Learn Once, Write Anywhere:</strong> Develop new features without rewriting existing code. React can also render on the server using Node and power mobile apps using React Native.</li>
          </ul>
        `,
        quiz: null,
      },
      {
        id: 'components-props',
        title: '2. Components and Props',
        type: 'text',
        content: `
          <p>At its heart, every React application is a tree of components. Components are functions or classes that return JSX (JavaScript XML), which describes what the UI should look like.</p>
          <p><strong>Props (short for properties)</strong> are a way of passing data from a parent component to a child component. They are read-only, meaning a child component should never modify the props it receives.</p>
          <pre><code class="language-jsx">
function Welcome(props) {
  return &lt;h1&gt;Hello, {props.name}&lt;/h1&gt;;
}

function App() {
  return (
    &lt;div&gt;
      &lt;Welcome name="Sara" /&gt;
      &lt;Welcome name="Cahal" /&gt;
      &lt;Welcome name="Edite" /&gt;
    &lt;/div&gt;
  );
}
          </code></pre>
          <p>In the example above, \`name\` is a prop passed to the \`Welcome\` component.</p>
        `,
        quiz: {
          question: 'What is the primary purpose of "props" in React?',
          options: [
            'To modify a component\'s internal state',
            'To pass data from a parent component to a child component',
            'To define global variables in the application',
            'To handle user input events',
          ],
          answer: 'To pass data from a parent component to a child component',
        },
      },
      {
        id: 'state-lifecycle',
        title: '3. State and Lifecycle',
        type: 'text',
        content: `
          <p><strong>State</strong> allows React components to change their output over time in response to user actions, network responses, and anything else. Unlike props, state is internal to a component and can be modified.</p>
          <p>Functional components manage state using the \`useState\` hook:</p>
          <pre><code class="language-jsx">
import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0); // Initialize count with 0

  return (
    &lt;div&gt;
      &lt;p&gt;You clicked {count} times&lt;/p&gt;
      &lt;button onClick={() => setCount(count + 1)}&gt;
        Click me
      &lt;/button&gt;
    &lt;/div&gt;
  );
}
          </code></pre>
          <p>The \`useState\` hook returns a pair: the current state value and a function that lets you update it.</p>
        `,
        quiz: {
          question: 'Which React hook is used to add state to functional components?',
          options: ['useEffect', 'useContext', 'useState', 'useReducer'],
          answer: 'useState',
        },
      },
      {
        id: 'conditional-rendering',
        title: '4. Conditional Rendering',
        type: 'text',
        content: `
          <p>In React, you can create distinct components that encapsulate the behavior you need. Then, you can use state to render only some of them, depending on certain conditions.</p>
          <p>Common methods include using JavaScript \`if\` statements, logical \`&&\` operator, or the ternary operator (\`condition ? true : false\`).</p>
          <pre><code class="language-jsx">
function Greeting(props) {
  const isLoggedIn = props.isLoggedIn;
  if (isLoggedIn) {
    return &lt;h1&gt;Welcome back!&lt;/h1&gt;;
  }
  return &lt;h1&gt;Please sign up.&lt;/h1&gt;;
}
          </code></pre>
        `,
        quiz: {
          question: 'Which of the following is NOT a common way to implement conditional rendering in React?',
          options: ['Using a for loop', 'Using an if statement', 'Using the logical && operator', 'Using the ternary operator'],
          answer: 'Using a for loop',
        },
      },
      {
        id: 'lists-keys',
        title: '5. Lists and Keys',
        type: 'text',
        content: `
          <p>When building UIs, you often need to render lists of items. In React, you can render collections of elements using JavaScript's \`map()\` function.</p>
          <p><strong>Keys</strong> help React identify which items have changed, are added, or are removed. Keys should be given to the elements inside the array to give the elements a stable identity.</p>
          <pre><code class="language-jsx">
function NumberList(props) {
  const numbers = props.numbers;
  const listItems = numbers.map((number) =>
    &lt;li key={number.toString()}&gt;
      {number}
    &lt;/li&gt;
  );
  return (
    &lt;ul&gt;{listItems}&lt;/ul&gt;
  );
}
          </code></pre>
          <p>It's best to use a stable, unique ID from your data as the key. If you don't have stable IDs, you can fall back to the item's index as a key, but this is not recommended if the list order can change.</p>
        `,
        quiz: {
          question: 'What is the purpose of the "key" prop when rendering lists in React?',
          options: [
            'To define the CSS class for list items',
            'To specify the order of items in the list',
            'To help React identify which items have changed, are added, or are removed',
            'To make list items clickable',
          ],
          answer: 'To help React identify which items have changed, are added, or are removed',
        },
      },
    ],
  },
  {
    id: 'css-grid-mastery',
    title: 'CSS Grid: Layouts for the Web',
    description: 'Dive deep into CSS Grid for powerful and flexible two-dimensional layouts.',
    lessons: [
      {
        id: 'intro-grid',
        title: '1. Introducing CSS Grid',
        type: 'text',
        content: `
          <p>CSS Grid Layout is a two-dimensional layout system for the web. It lets you lay out content in rows and columns, making it easy to design complex responsive web pages.</p>
          <p>To start using Grid, you set \`display: grid\` on a container element. Its direct children then become grid items.</p>
          <pre><code class="language-css">
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr; /* Three equal columns */
  grid-template-rows: auto auto; /* Two rows, height based on content */
  gap: 10px; /* Space between grid items */
}
          </code></pre>
        `,
        quiz: null,
      },
      {
        id: 'grid-placement',
        title: '2. Grid Line Placement',
        type: 'text',
        content: `
          <p>You can place grid items precisely using line numbers or names. \`grid-column-start\`, \`grid-column-end\`, \`grid-row-start\`, and \`grid-row-end\` properties control where an item begins and ends.</p>
          <pre><code class="language-css">
.item-a {
  grid-column-start: 1;
  grid-column-end: 3; /* Spans from line 1 to line 3 (2 columns) */
  grid-row-start: 1;
  grid-row-end: 2;
}
          </code></pre>
        `,
        quiz: {
          question: 'Which CSS property is used to define the number and size of columns in a CSS Grid container?',
          options: [
            'grid-template-rows',
            'grid-gap',
            'grid-template-columns',
            'grid-auto-flow',
          ],
          answer: 'grid-template-columns',
        },
      },
      {
        id: 'advanced-grid',
        title: '3. Advanced Grid Features',
        type: 'text',
        content: `
          <p>CSS Grid offers advanced features like named areas, subgrid, and masonry layout. Named areas allow you to define regions in your grid template and place items using those names.</p>
          <pre><code class="language-css">
.grid-container {
  display: grid;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
  grid-template-columns: 200px 1fr;
  grid-template-rows: auto 1fr auto;
}
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
          </code></pre>
          <p>Subgrid allows nested grids to align with the parent grid's lines, perfect for complex layouts.</p>
        `,
        quiz: {
          question: 'What does "grid-template-areas" property define in CSS Grid?',
          options: [
            'The size of individual grid items',
            'Named regions in the grid layout',
            'The gap between grid items',
            'The flow direction of grid items',
          ],
          answer: 'Named regions in the grid layout',
        },
      },
      {
        id: 'responsive-grid',
        title: '4. Responsive Grid Layouts',
        type: 'text',
        content: `
          <p>Make your grids responsive using media queries and flexible units like fr, auto, and min-max. CSS Grid's responsive capabilities shine with container queries and relative units.</p>
          <pre><code class="language-css">
.responsive-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

@media (max-width: 768px) {
  .responsive-grid {
    grid-template-columns: 1fr;
  }
}
          </code></pre>
          <p>The repeat() function with auto-fit creates a flexible number of columns based on available space.</p>
        `,
        quiz: null,
      },
      {
        id: 'grid-vs-flexbox',
        title: '5. Grid vs Flexbox',
        type: 'text',
        content: `
          <p>CSS Grid is for two-dimensional layouts (rows and columns), while Flexbox is one-dimensional (row or column). Use Grid for page layouts, Flexbox for component alignment.</p>
          <p>Grid excels in complex, overall page structure; Flexbox in navigation bars, centering, or distributing space.</p>
        `,
        quiz: {
          question: 'Which layout system is best for creating a full page layout with rows and columns?',
          options: [
            'Flexbox',
            'CSS Grid',
            'Position Absolute',
            'Float',
          ],
          answer: 'CSS Grid',
        },
      },
    ],
  },
  {
    id: 'js-fundamentals',
    title: 'JavaScript Fundamentals',
    description: 'Master the basics of JavaScript, the language of the web.',
    lessons: [
      {
        id: 'js-variables',
        title: '1. Variables and Data Types',
        type: 'text',
        content: `
          <p>JavaScript variables store data using let, const, or var. Data types include primitives (string, number, boolean) and objects (arrays, functions).</p>
          <pre><code class="language-javascript">
let name = 'John'; // string
const age = 30; // number
let isActive = true; // boolean
let person = { name: 'John', age: 30 }; // object
let numbers = [1, 2, 3]; // array
          </code></pre>
          <p>Use const for values that won't change, let for reassignable variables.</p>
        `,
        quiz: {
          question: 'Which keyword is used for variables that should not be reassigned?',
          options: ['let', 'var', 'const', 'function'],
          answer: 'const',
        },
      },
      {
        id: 'js-functions',
        title: '2. Functions',
        type: 'text',
        content: `
          <p>Functions are reusable blocks of code. Declare with function keyword or as arrow functions.</p>
          <pre><code class="language-javascript">
function greet(name) {
  return 'Hello, ' + name;
}

const add = (a, b) => a + b; // Arrow function
          </code></pre>
          <p>Functions can have parameters and return values.</p>
        `,
        quiz: null,
      },
      {
        id: 'js-arrays',
        title: '3. Arrays and Loops',
        type: 'text',
        content: `
          <p>Arrays store ordered lists. Use methods like push, pop, map, filter.</p>
          <pre><code class="language-javascript">
let fruits = ['apple', 'banana', 'cherry'];
fruits.push('date'); // Add to end

// Loop with forEach
fruits.forEach(fruit => console.log(fruit));

// Map to uppercase
let upperFruits = fruits.map(fruit => fruit.toUpperCase());
          </code></pre>
        `,
        quiz: {
          question: 'Which array method creates a new array with transformed elements?',
          options: ['filter', 'push', 'map', 'forEach'],
          answer: 'map',
        },
      },
      {
        id: 'js-conditionals',
        title: '4. Conditionals and Logic',
        type: 'text',
        content: `
          <p>Use if/else for decisions, switch for multiple cases. Operators: ==, ===, &&, ||.</p>
          <pre><code class="language-javascript">
if (age >= 18) {
  console.log('Adult');
} else {
  console.log('Minor');
}

// Ternary operator
let status = age >= 18 ? 'Adult' : 'Minor';
          </code></pre>
        `,
        quiz: {
          question: 'What does the === operator check for in JavaScript?',
          options: ['Value equality', 'Type and value equality', 'Reference equality', 'String concatenation'],
          answer: 'Type and value equality',
        },
      },
    ],
  },
  {
    id: 'react-advanced',
    title: 'React Advanced',
    description: 'Take your React skills to the next level with advanced concepts and best practices.',
    lessons: [
      {
        id: 'context-api',
        title: '1. Context API',
        type: 'text',
        content: `
          <p>The Context API provides a way to pass data through the component tree without having to pass props down manually at every level.</p>
          <p>Create a context with createContext, provide value with Provider, and consume with useContext hook.</p>
          <pre><code class="language-jsx">
const ThemeContext = createContext();

function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Toolbar />
    </ThemeContext.Provider>
  );
}

function Toolbar() {
  const theme = useContext(ThemeContext);
  return <div className={theme}>Toolbar</div>;
}
          </code></pre>
        `,
        quiz: {
          question: 'What does the Context API solve in React?',
          options: [
            'State management across components without prop drilling',
            'Routing between pages',
            'Styling components',
            'Handling forms',
          ],
          answer: 'State management across components without prop drilling',
        },
      },
      {
        id: 'custom-hooks',
        title: '2. Custom Hooks',
        type: 'text',
        content: `
          <p>Custom hooks let you reuse stateful logic across components. They start with "use" and can call other hooks.</p>
          <pre><code class="language-jsx">
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}
          </code></pre>
          <p>Use in components: const width = useWindowWidth();</p>
        `,
        quiz: null,
      },
      {
        id: 'react-performance',
        title: '3. Performance Optimization',
        type: 'text',
        content: `
          <p>Optimize React apps with memo, useMemo, useCallback, and React.lazy for code splitting.</p>
          <pre><code class="language-jsx">
const MemoizedComponent = React.memo(MyComponent);

function ExpensiveComponent() {
  const expensiveValue = useMemo(() => computeExpensiveValue(a, b), [a, b]);
  return <div>{expensiveValue}</div>;
}

// Lazy loading
const LazyComponent = React.lazy(() => import('./LazyComponent'));
          </code></pre>
        `,
        quiz: {
          question: 'Which hook caches expensive calculations in React?',
          options: ['useEffect', 'useMemo', 'useState', 'useContext'],
          answer: 'useMemo',
        },
      },
      {
        id: 'react-testing',
        title: '4. Testing React Components',
        type: 'text',
        content: `
          <p>Use Jest and React Testing Library for unit and integration tests. Test components in isolation.</p>
          <pre><code class="language-jsx">
import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

test('renders learn react link', () => {
  render(<MyComponent />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
          </code></pre>
        `,
        quiz: {
          question: 'What library is commonly used for testing React components alongside Jest?',
          options: ['Enzyme', 'React Testing Library', 'Cypress', 'Mocha'],
          answer: 'React Testing Library',
        },
      },
    ],
  },
];

// --- Context for User Progress (Optional, but good for larger apps) ---
const ProgressContext = createContext(null);

// --- Components ---

// Shared Header Component for Consistency
const Header = ({ title = 'Micro-Learning Hub', onHome, backButton, onBack }) => {
  return (
    <header className="bg-indigo-600 text-white shadow-lg py-4 px-6">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {onHome && (
            <button
              onClick={onHome}
              className="flex items-center text-indigo-100 hover:text-white transition-colors duration-200 p-2 rounded hover:bg-indigo-500"
            >
              <svg className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              Home
            </button>
          )}
          {backButton && onBack && (
            <button
              onClick={onBack}
              className="flex items-center text-indigo-100 hover:text-white transition-colors duration-200 p-2 rounded hover:bg-indigo-500"
            >
              <svg className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {backButton}
            </button>
          )}
        </div>
        <h1 className="text-2xl font-bold flex-1 text-center">{title}</h1>
        <div className="w-24"></div>
      </div>
    </header>
  );
};
// ProgressBar Component
const ProgressBar = ({ current, total }) => {
  const percentage = total > 0 ? (current / total) * 100 : 0;
  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mt-4">
      <div
        className="bg-blue-600 h-2.5 rounded-full"
        style={{ width: `${percentage}%` }}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin="0"
        aria-valuemax="100"
      ></div>
      <span className="text-sm text-gray-600 dark:text-gray-400 mt-1 block text-right">
        {current}/{total} lessons completed
      </span>
    </div>
  );
};

// Redesigned Quiz Component
const QuizComponent = ({ quiz, onQuizComplete }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleSubmit = () => {
    if (selectedOption === null) {
      setFeedback('Please select an option.');
      setShowFeedback(true);
      return;
    }
    setIsSubmitted(true);
    setShowFeedback(true);
    if (selectedOption === quiz.answer) {
      setFeedback('Correct! Great job!');
      onQuizComplete(true);
    } else {
      setFeedback(`Not quite. The correct answer is: "${quiz.answer}"`);
      onQuizComplete(false);
    }
  };

  const handleReset = () => {
    setSelectedOption(null);
    setFeedback('');
    setIsSubmitted(false);
    setShowFeedback(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mt-8 border border-gray-200">
      {/* Quiz Header */}
      <div className="flex items-center mb-6">
        <div className="bg-gradient-to-r from-indigo-500 to-teal-500 rounded-full w-10 h-10 flex items-center justify-center mr-4">
          <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900">Quick Quiz</h3>
      </div>

      {/* Question */}
      <div className="mb-6">
        <h4 className="text-lg font-semibold text-gray-800 mb-4 leading-relaxed">{quiz.question}</h4>
      </div>

      {/* Options */}
      <div className="space-y-4 mb-6">
        {quiz.options.map((option, index) => (
          <div
            key={index}
            className={`relative bg-gray-50 rounded-lg p-4 border-2 transition-all duration-200 cursor-pointer group hover:border-indigo-300 hover:bg-indigo-50 ${
              isSubmitted
                ? (selectedOption === option && option === quiz.answer
                    ? 'border-teal-400 bg-teal-50'
                    : selectedOption === option
                      ? 'border-red-400 bg-red-50'
                      : 'border-gray-200 bg-gray-50'
                  )
                : selectedOption === option
                  ? 'border-indigo-400 bg-indigo-100'
                  : 'border-gray-200 bg-gray-50'
            }`}
            onClick={() => !isSubmitted && setSelectedOption(option)}
          >
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-0.5">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  isSubmitted
                    ? (selectedOption === option && option === quiz.answer
                        ? 'bg-teal-500 border-teal-500'
                        : selectedOption === option
                          ? 'bg-red-500 border-red-500'
                          : 'bg-white border-gray-300'
                      )
                    : selectedOption === option
                      ? 'bg-indigo-500 border-indigo-500'
                      : 'bg-white border-gray-300'
                }`}>
                  {(selectedOption === option || (isSubmitted && option === quiz.answer)) && (
                    <svg className={`h-3 w-3 text-white ${isSubmitted && selectedOption === option && option !== quiz.answer ? 'hidden' : ''}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </div>
              <span className={`ml-4 text-sm font-medium text-gray-800 mt-0.5 transition-colors ${
                isSubmitted && selectedOption === option && option !== quiz.answer ? 'text-red-700' : ''
              }`}>
                {option}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Feedback */}
      {showFeedback && (
        <div className={`mb-6 p-4 rounded-lg transition-all duration-300 transform ${
          selectedOption === quiz.answer
            ? 'bg-teal-50 border-l-4 border-teal-400 animate-fade-in'
            : 'bg-red-50 border-l-4 border-red-400 animate-fade-in'
        }`}>
          <div className="flex items-center">
            {selectedOption === quiz.answer ? (
              <svg className="h-5 w-5 text-teal-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="h-5 w-5 text-red-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            )}
            <p className={`font-medium ${selectedOption === quiz.answer ? 'text-teal-800' : 'text-red-800'}`}>
              {feedback}
            </p>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
        {!isSubmitted && (
          <button
            onClick={handleSubmit}
            className="w-full sm:w-auto flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-teal-600 text-white font-semibold rounded-lg shadow-md hover:from-indigo-700 hover:to-teal-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-200"
          >
            <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Submit Answer
          </button>
        )}
        {isSubmitted && (
          <button
            onClick={handleReset}
            className="w-full sm:w-auto flex-1 px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-300 focus:outline-none focus:ring-4 focus:ring-gray-500 transition-all duration-200"
          >
            <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Try Again
          </button>
        )}
      </div>
    </div>
  );
};

// Lesson Page Component
const LessonPage = ({ courseId, lessonId, onLessonComplete, onNavigate }) => {
  const course = coursesData.find(c => c.id === courseId);
  const lesson = course?.lessons.find(l => l.id === lessonId);
  const { userProgress } = useContext(ProgressContext);

  const [isLessonCompleted, setIsLessonCompleted] = useState(false);

  useEffect(() => {
    // Check if this lesson is already marked as complete
    const currentCourseProgress = userProgress[courseId] || {};
    setIsLessonCompleted(currentCourseProgress[lessonId] === true);
  }, [userProgress, courseId, lessonId]);

  if (!course || !lesson) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-gray-700">
        <h2 className="text-3xl font-bold mb-4">Lesson Not Found</h2>
        <p className="text-lg">Please navigate back to the courses.</p>
        <button
          onClick={() => onNavigate('home')}
          className="mt-6 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition duration-200"
        >
          Go to Courses
        </button>
      </div>
    );
  }

  const currentLessonIndex = course.lessons.findIndex(l => l.id === lessonId);
  const totalLessons = course.lessons.length;
  const nextLesson = course.lessons[currentLessonIndex + 1];
  const prevLesson = course.lessons[currentLessonIndex - 1];

  const handleMarkComplete = () => {
    if (!isLessonCompleted) {
      onLessonComplete(courseId, lessonId);
      setIsLessonCompleted(true);
    }
  };

  const handleQuizComplete = (isCorrect) => {
    if (isCorrect) {
      handleMarkComplete();
    }
    // Quiz feedback is handled internally by QuizComponent
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-indigo-50 to-teal-50 text-gray-800">
      {/* Header */}
      <Header
        title={course.title}
        onHome={() => onNavigate('home')}
        backButton="Course"
        onBack={() => onNavigate('courseDetail', { courseId: course.id })}
      />

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-6">
        {/* Sidebar for Lessons Navigation */}
        <aside className="w-full lg:w-80 bg-white rounded-xl shadow-lg p-6 sticky top-6 h-fit">
          <div className="flex items-center mb-6">
            <svg className="h-6 w-6 text-indigo-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <h3 className="text-lg font-bold text-gray-900">Course Lessons</h3>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {course.lessons.map((l, index) => {
              const isCurrent = l.id === lessonId;
              const isCompleted = userProgress[courseId]?.[l.id];
              return (
                <button
                  key={l.id}
                  onClick={() => onNavigate('lesson', { courseId: course.id, lessonId: l.id })}
                  className={`group relative flex items-center w-full p-4 rounded-xl transition-all duration-200 ${
                    isCurrent
                      ? 'bg-indigo-100 border-2 border-indigo-400 shadow-md'
                      : isCompleted
                        ? 'bg-teal-50 border border-teal-200 text-teal-700'
                        : 'bg-white border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 text-gray-700'
                  }`}
                >
                  <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mr-3 transition-colors ${
                    isCurrent ? 'bg-indigo-600 text-white' : isCompleted ? 'bg-teal-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {isCompleted ? '✓' : index + 1}
                  </span>
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-medium truncate">{l.title}</p>
                    <p className={`text-xs transition-colors ${
                      isCurrent ? 'text-indigo-600' : isCompleted ? 'text-teal-600' : 'text-gray-500'
                    }`}>
                      {isCompleted ? 'Completed' : isCurrent ? 'Current' : 'Not started'}
                    </p>
                  </div>
                  {isCurrent && (
                    <div className="absolute -right-2 -top-2 w-4 h-4 bg-indigo-500 rounded-full"></div>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Lesson Content */}
        <article className="flex-grow bg-white rounded-xl shadow-lg p-6 md:p-8 lg:p-10">
          {/* Lesson Header */}
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{lesson.title}</h2>
            <div className="flex items-center text-sm text-gray-500">
              <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Lesson {currentLessonIndex + 1} of {totalLessons}
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none mb-8">
            <div
              className="prose prose-indigo prose-headings:text-gray-900 prose-a:text-indigo-600 prose-code:bg-gray-100 prose-pre:bg-gray-800 prose-pre:text-white rounded-xl p-4"
              dangerouslySetInnerHTML={{ __html: lesson.content }}
            />
          </div>

          {lesson.quiz && (
            <QuizComponent quiz={lesson.quiz} onQuizComplete={handleQuizComplete} />
          )}

          {/* Lesson Actions */}
          <div className="mt-10 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {!isLessonCompleted && (
                <button
                  onClick={handleMarkComplete}
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold rounded-lg shadow-lg hover:from-teal-600 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-teal-300 transition-all duration-200"
                >
                  <svg className="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Mark Complete
                </button>
              )}
              {isLessonCompleted && (
                <div className="inline-flex items-center px-6 py-3 bg-teal-100 text-teal-800 font-semibold rounded-lg shadow-md">
                  <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Completed ✓
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-3">
              {prevLesson && (
                <button
                  onClick={() => onNavigate('lesson', { courseId: course.id, lessonId: prevLesson.id })}
                  className="inline-flex items-center px-5 py-2.5 bg-white border border-gray-300 text-gray-700 font-medium rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200"
                >
                  <svg className="h-4 w-4 mr-1 -ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  Previous
                </button>
              )}
              {nextLesson ? (
                <button
                  onClick={() => onNavigate('lesson', { courseId: course.id, lessonId: nextLesson.id })}
                  className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-teal-600 text-white font-semibold rounded-lg shadow-md hover:from-indigo-700 hover:to-teal-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-200"
                >
                  Next
                  <svg className="h-4 w-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              ) : (
                <button
                  onClick={() => onNavigate('courseDetail', { courseId: course.id })}
                  className="inline-flex items-center px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg shadow-md hover:from-purple-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-purple-300 transition-all duration-200"
                >
                  <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                  Finish Course
                </button>
              )}
            </div>
          </div>
        </article>
      </main>
    </div>
  );
};

// Course Detail Page Component
const CourseDetail = ({ courseId, onNavigate }) => {
  const course = coursesData.find(c => c.id === courseId);
  const { userProgress } = useContext(ProgressContext);

  if (!course) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-gray-700">
        <h2 className="text-3xl font-bold mb-4">Course Not Found</h2>
        <p className="text-lg">Please navigate back to the courses list.</p>
        <button
          onClick={() => onNavigate('home')}
          className="mt-6 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 transition duration-200"
        >
          Go to Courses
        </button>
      </div>
    );
  }

  const completedLessonsCount = Object.values(userProgress[courseId] || {}).filter(Boolean).length;
  const totalLessons = course.lessons.length;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-inter">
      {/* Header */}
      <Header
        title={course.title}
        onHome={() => onNavigate('home')}
        backButton="Courses"
        onBack={() => onNavigate('home')}
      />

      {/* Main Content */}
      <main className="container mx-auto p-6 md:p-8 lg:p-10">
        {/* Course Overview */}
        <div className="bg-gradient-to-r from-indigo-50 to-teal-50 rounded-xl p-8 mb-8 shadow-md">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{course.title}</h2>
              <p className="text-lg text-gray-600 mb-4">{course.description}</p>
              <div className="flex items-center justify-center md:justify-start space-x-6 text-sm text-gray-500">
                <span className="flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {totalLessons} Lessons
                </span>
                <span className="flex items-center">
                  <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {Math.round(completedLessonsCount / totalLessons * 100)}% Complete
                </span>
              </div>
            </div>
            <div className="w-full md:w-auto">
              <ProgressBar current={completedLessonsCount} total={totalLessons} />
            </div>
          </div>
        </div>

        {/* Lessons List */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <svg className="h-6 w-6 mr-2 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Lessons
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {course.lessons.map((lesson, index) => (
              <div
                key={lesson.id}
                className="bg-white rounded-xl shadow-md p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-l-4 border-indigo-500 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center">
                    <span className="bg-indigo-100 text-indigo-600 rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm mr-3">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors">{lesson.title}</h3>
                      <p className="text-sm text-gray-500">
                        {userProgress[course.id]?.[lesson.id] ? (
                          <span className="flex items-center text-teal-600">
                            <svg className="h-4 w-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            Completed
                          </span>
                        ) : (
                          'Ready to start'
                        )}
                      </p>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => onNavigate('lesson', { courseId: course.id, lessonId: lesson.id })}
                  className="w-full flex items-center justify-center px-4 py-2 bg-gradient-to-r from-indigo-600 to-teal-600 text-white font-medium rounded-lg shadow-md hover:from-indigo-700 hover:to-teal-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 transform hover:scale-105"
                >
                  {userProgress[course.id]?.[lesson.id] ? (
                    <>
                      <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Review
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Start Lesson
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

// Course List Page Component (Home Page)
const CourseList = ({ onNavigate }) => {
  const { userProgress } = useContext(ProgressContext);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-inter">
      {/* Header */}
      <Header title="Micro-Learning Hub" onHome={() => onNavigate('home')} />

      {/* Main Content */}
      <main className="container mx-auto p-6 md:p-8 lg:p-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Courses</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coursesData.map(course => {
            const completedLessonsCount = Object.values(userProgress[course.id] || {}).filter(Boolean).length;
            const totalLessons = course.lessons.length;
            const courseProgressPercentage = totalLessons > 0 ? (completedLessonsCount / totalLessons) * 100 : 0;

            return (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105 border border-indigo-100 flex flex-col group"
              >
                {/* Course Icon */}
                <div className="p-6 bg-gradient-to-br from-indigo-50 to-teal-50">
                  <div className="flex items-center justify-center h-16 w-16 bg-indigo-100 rounded-lg mb-4">
                    {course.id === 'react-basics' ? (
                      <svg className="h-8 w-8 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg className="h-8 w-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 text-center leading-relaxed">{course.description}</p>
                </div>
                {/* Progress */}
                <div className="p-6">
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                    <div
                      className="bg-teal-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${courseProgressPercentage}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500 block text-center">
                    {completedLessonsCount} / {totalLessons} lessons • {Math.round(courseProgressPercentage)}% complete
                  </span>
                </div>
                <div className="p-6 pt-0">
                  <button
                    onClick={() => onNavigate('courseDetail', { courseId: course.id })}
                    className="w-full px-4 py-3 bg-gradient-to-r from-indigo-600 to-teal-600 text-white font-semibold rounded-lg shadow-md hover:from-indigo-700 hover:to-teal-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-200 transform hover:-translate-y-0.5"
                  >
                    <span className="flex items-center justify-center">
                      <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      View Course
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};

// Main App Component
const App = () => {
  // State for current page and parameters
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'courseDetail', 'lesson'
  const [pageParams, setPageParams] = useState({});

  // State for user progress, stored in localStorage for persistence
  const [userProgress, setUserProgress] = useState(() => {
    try {
      const savedProgress = localStorage.getItem('microLearningProgress');
      return savedProgress ? JSON.parse(savedProgress) : {};
    } catch (error) {
      console.error("Failed to parse user progress from localStorage:", error);
      return {};
    }
  });

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('microLearningProgress', JSON.stringify(userProgress));
    } catch (error) {
      console.error("Failed to save user progress to localStorage:", error);
    }
  }, [userProgress]);

  // Navigation function
  const handleNavigate = (page, params = {}) => {
    setCurrentPage(page);
    setPageParams(params);
  };

  // Function to mark a lesson as complete
  const handleLessonComplete = (courseId, lessonId) => {
    setUserProgress(prevProgress => ({
      ...prevProgress,
      [courseId]: {
        ...(prevProgress[courseId] || {}),
        [lessonId]: true,
      },
    }));
  };

  // Render content based on currentPage state
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <CourseList onNavigate={handleNavigate} />;
      case 'courseDetail':
        return <CourseDetail courseId={pageParams.courseId} onNavigate={handleNavigate} />;
      case 'lesson':
        return (
          <LessonPage
            courseId={pageParams.courseId}
            lessonId={pageParams.lessonId}
            onLessonComplete={handleLessonComplete}
            onNavigate={handleNavigate}
          />
        );
      default:
        return <CourseList onNavigate={handleNavigate} />;
    }
  };

  return (
    // Tailwind CSS setup: Include script for JIT mode
    <>
      <script src="https://cdn.tailwindcss.com"></script>
      {/* Custom Tailwind config for Inter font and prose plugin */}
      <script dangerouslySetInnerHTML={{ __html: `
        tailwind.config = {
          theme: {
            extend: {
              fontFamily: {
                inter: ['Inter', 'sans-serif'],
              },
            },
          },
          plugins: [
            require('@tailwindcss/typography'),
          ],
        }
      `}}></script>
      {/* Link to Google Fonts for Inter */}
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      <ProgressContext.Provider value={{ userProgress, setUserProgress }}>
        <div className="App">
          {renderPage()}
        </div>
      </ProgressContext.Provider>
    </>
  );
};

export default App;
