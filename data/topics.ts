export interface CodeExample {
  title: string;
  code: string;
  explanation: string;
}

export interface Task {
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  hint?: string;
  solution?: string;
}

export interface Topic {
  id: string;
  name: string;
  cat: 'core' | 'async' | 'dom' | 'advanced' | 'es6';
  isNew?: boolean;
  definition: string;
  laymanExample: string;
  realWorldUse: string;
  codeExamples?: CodeExample[];
  tasks?: Task[];
}

export const TOPICS: Topic[] = [
  {
    id: 'closure',
    name: 'Closure',
    cat: 'core',
    definition: 'A closure is when an inner function retains access to variables in its outer function\'s scope even after the outer function has returned. This happens because functions in JavaScript form closures around the lexical environment in which they were created.',
    laymanExample: 'Think of a closure like a backpack. When a function is created, it packs a backpack with all the variables it can see. Even if you take that function somewhere else (like returning it), it still has its backpack with those variables inside.',
    realWorldUse: 'Closures are everywhere in JavaScript: private variables in modules, event handlers that remember state, function factories like makeCounter(), React hooks (useState captures state in a closure), debounce/throttle functions, and callback functions that need access to outer scope data.',
    codeExamples: [
      {
        title: 'Basic Closure Example',
        code: `function outer() {
  const message = "Hello";
  
  function inner() {
    console.log(message); // Can access outer variable
  }
  
  return inner;
}

const myFunc = outer();
myFunc(); // Logs: "Hello"`,
        explanation: 'The inner function retains access to "message" even after outer() has finished executing.'
      },
      {
        title: 'Counter with Private State',
        code: `function createCounter() {
  let count = 0; // Private variable
  
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount());  // 2
// count is not directly accessible`,
        explanation: 'The count variable is private—only accessible through the returned methods. This is data encapsulation using closures.'
      },
      {
        title: 'Function Factory',
        code: `function makeMultiplier(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15`,
        explanation: 'Each returned function "remembers" its own factor value through closure.'
      }
    ],
    tasks: [
      {
        title: 'Create a Secret Keeper',
        description: 'Write a function createSecret(secret) that returns an object with two methods: getSecret() which returns the secret, and setSecret(newSecret) which updates it. The secret variable should not be directly accessible.',
        difficulty: 'easy',
        hint: 'Use a closure to keep the secret variable private.',
        solution: `function createSecret(secret) {
  let _secret = secret;
  
  return {
    getSecret: () => _secret,
    setSecret: (newSecret) => { _secret = newSecret; }
  };
}

const mySecret = createSecret("password123");
console.log(mySecret.getSecret()); // "password123"
mySecret.setSecret("newpass");
console.log(mySecret.getSecret()); // "newpass"`
      },
      {
        title: 'Fix the Loop Closure Bug',
        description: 'Fix this code so it logs 0, 1, 2 instead of 3, 3, 3:\n\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 100);\n}',
        difficulty: 'medium',
        hint: 'Use let instead of var, or wrap in an IIFE to create a new scope.',
        solution: `// Solution 1: Use let (block-scoped)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}

// Solution 2: IIFE to capture i
for (var i = 0; i < 3; i++) {
  (function(j) {
    setTimeout(() => console.log(j), 100);
  })(i);
}

// Solution 3: Pass i as parameter
for (var i = 0; i < 3; i++) {
  setTimeout((i) => console.log(i), 100, i);
}`
      }
    ]
  },
  {
    id: 'hoisting',
    name: 'Hoisting',
    cat: 'core',
    definition: 'Hoisting is JavaScript\'s behavior of moving declarations to the top of their scope during the compilation phase. var declarations are hoisted and initialized to undefined. Function declarations are hoisted completely (name + body). let/const are hoisted but remain in the Temporal Dead Zone until their declaration line.',
    laymanExample: 'Imagine JavaScript reads your code twice. First pass: it finds all variable and function declarations and "lifts" them to the top (like organizing your desk before working). Second pass: it runs the code line by line. That\'s why you can call a function before it\'s written in your code.',
    realWorldUse: 'Understanding hoisting prevents bugs like accessing variables before declaration. It explains why function declarations can be called before they appear in code (useful for organizing helper functions at the bottom). It\'s critical for understanding the Temporal Dead Zone with let/const and why var can cause unexpected undefined values.',
    codeExamples: [
      {
        title: 'var Hoisting',
        code: `console.log(x); // undefined (not ReferenceError)
var x = 5;
console.log(x); // 5

// What JavaScript actually does:
// var x;
// console.log(x);
// x = 5;
// console.log(x);`,
        explanation: 'var declarations are hoisted and initialized to undefined. The assignment stays in place.'
      },
      {
        title: 'Function Declaration Hoisting',
        code: `greet(); // Works! Logs: "Hello"

function greet() {
  console.log("Hello");
}

// Function declarations are fully hoisted`,
        explanation: 'Function declarations are hoisted completely, so you can call them before they appear in code.'
      },
      {
        title: 'let/const Temporal Dead Zone',
        code: `console.log(y); // ReferenceError: Cannot access 'y' before initialization
let y = 10;

// TDZ exists from start of block until declaration
{
  // TDZ starts
  console.log(z); // ReferenceError
  let z = 5; // TDZ ends
  console.log(z); // 5
}`,
        explanation: 'let/const are hoisted but stay in the Temporal Dead Zone until their declaration line.'
      }
    ],
    tasks: [
      {
        title: 'Predict the Output',
        description: 'What will this code log?\n\nvar a = 1;\nfunction test() {\n  console.log(a);\n  var a = 2;\n  console.log(a);\n}\ntest();',
        difficulty: 'easy',
        hint: 'Remember that var is function-scoped and hoisted.',
        solution: `// Output: undefined, 2

// Explanation:
// The var a inside test() is hoisted to the top of the function
// It shadows the global a
// Equivalent to:
function test() {
  var a; // hoisted, initialized to undefined
  console.log(a); // undefined
  a = 2;
  console.log(a); // 2
}`
      }
    ]
  },
  {
    id: 'event_loop',
    name: 'Event Loop',
    cat: 'async',
    definition: 'The event loop is JavaScript\'s concurrency model that handles asynchronous operations. It continuously checks: if the call stack is empty, it first drains all microtasks (promises, queueMicrotask), then picks one callback from the macrotask queue (setTimeout, I/O) and pushes it onto the stack.',
    laymanExample: 'Think of a restaurant with one chef (single-threaded JS). The chef has a cutting board (call stack) where they work on one dish at a time. When they finish, they check the "urgent orders" board (microtasks) first, then the regular order queue (macrotasks). The manager (event loop) keeps checking if the chef is free and what to do next.',
    realWorldUse: 'The event loop is why setTimeout(fn, 0) doesn\'t run immediately—it waits for the stack to clear. It\'s crucial for understanding async/await behavior, why promises resolve before setTimeout, how to avoid blocking the UI thread, and why infinite microtask loops freeze the browser.'
  },
  {
    id: 'promises',
    name: 'Promises',
    cat: 'async',
    definition: 'A Promise is an object representing the eventual completion or failure of an asynchronous operation. It has three states: Pending (initial), Fulfilled (resolved with a value), or Rejected (failed with a reason). Once settled, a promise is immutable. Promises allow chaining with .then() and error handling with .catch().',
    laymanExample: 'A promise is like ordering food delivery. When you place the order, you get a receipt (the promise). The receipt is "pending" while the food is being prepared. Eventually, it\'s either "fulfilled" (food arrives) or "rejected" (restaurant closed). You can\'t change what happened once it\'s done.',
    realWorldUse: 'Promises are the foundation of modern async JavaScript: fetch API for HTTP requests, async/await syntax (which is syntactic sugar over promises), chaining multiple async operations, handling errors in async flows, Promise.all for parallel operations, and avoiding callback hell in complex async logic.',
    codeExamples: [
      {
        title: 'Creating a Promise',
        code: `const myPromise = new Promise((resolve, reject) => {
  const success = Math.random() > 0.5;
  setTimeout(() => {
    if (success) resolve('Success!');
    else reject('Failed!');
  }, 1000);
});

myPromise
  .then(result => console.log(result))
  .catch(error => console.error(error));`,
        explanation: 'Promises wrap async operations. Use resolve() for success, reject() for failure.'
      }
    ],
    tasks: [
      {
        title: 'Implement delay()',
        description: 'Create a function delay(ms) that returns a Promise resolving after ms milliseconds.',
        difficulty: 'easy',
        solution: `function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}`
      }
    ]
  },
  {
    id: 'async_await',
    name: 'Async / Await',
    cat: 'async',
    definition: 'async/await is syntactic sugar over Promises that makes asynchronous code look synchronous. The async keyword before a function makes it return a Promise automatically. The await keyword pauses execution until the Promise settles, then returns the resolved value. Errors are caught with try/catch.',
    laymanExample: 'If Promises are like getting a receipt for your food order, async/await is like standing at the counter and waiting for your order. You literally "await" the food before moving on. It makes the code read top-to-bottom like a story instead of nested callbacks.',
    realWorldUse: 'async/await is the modern standard for async code: fetching data from APIs, reading files, database queries, sequential operations that depend on previous results, and making complex async flows readable. It\'s heavily used in Next.js server components, API routes, and any modern JavaScript application.',
    codeExamples: [
      {
        title: 'Basic async/await',
        code: `async function fetchUser() {
  const response = await fetch('/api/user');
  const user = await response.json();
  return user;
}

fetchUser().then(user => console.log(user));`,
        explanation: 'async makes a function return a Promise. await pauses until resolved.'
      }
    ],
    tasks: [
      {
        title: 'Sequential vs Parallel',
        description: 'Rewrite to run in parallel:\n\nasync function getData() {\n  const user = await fetchUser();\n  const posts = await fetchPosts();\n  return { user, posts };\n}',
        difficulty: 'medium',
        solution: `async function getData() {
  const [user, posts] = await Promise.all([fetchUser(), fetchPosts()]);
  return { user, posts };
}`
      }
    ]
  },
  {
    id: 'this_kw',
    name: 'this Keyword',
    cat: 'core',
    definition: 'The "this" keyword refers to the context in which a function is executed. Its value is determined by HOW the function is called, not where it\'s defined. Four rules: 1) Default binding (global object or undefined in strict mode), 2) Implicit binding (object before the dot), 3) Explicit binding (call/apply/bind), 4) new binding (newly created object). Arrow functions inherit "this" lexically.',
    laymanExample: 'Think of "this" as the word "here" in a conversation. "Put the book here" means different things depending on where you are when you say it. Similarly, "this" means different things depending on how the function is called.',
    realWorldUse: 'Understanding "this" is critical for: object methods, event handlers (where "this" is the DOM element), React class components (binding methods), constructor functions, and debugging why "this" is undefined in callbacks. Arrow functions solve many "this" problems by capturing it lexically.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'call_apply_bind',
    name: 'call / apply / bind',
    cat: 'core',
    isNew: true,
    definition: 'These three methods explicitly set the "this" value for a function. call(thisArg, arg1, arg2) invokes immediately with arguments passed individually. apply(thisArg, [args]) invokes immediately with arguments as an array. bind(thisArg, arg1) returns a new function with "this" permanently bound—it doesn\'t invoke immediately.',
    laymanExample: 'Imagine you have a greeting function that says "Hello, I\'m [name]". call/apply/bind let you tell the function WHO is speaking. call and apply make them speak immediately, while bind gives you a new version of the function that always speaks as that person.',
    realWorldUse: 'call/apply are used for borrowing methods (e.g., Array.prototype.slice.call(arguments)), function composition, and applying functions with dynamic context. bind is crucial for event handlers, React class methods, partial application (pre-filling arguments), and creating functions with fixed context for callbacks.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'prototype',
    name: 'Prototype Chain',
    cat: 'core',
    isNew: true,
    definition: 'Every JavaScript object has an internal [[Prototype]] link to another object. When you access a property, JS first checks the object itself, then its [[Prototype]], continuing up the chain to Object.prototype, then null. This is how inheritance works in JavaScript. Constructor functions have a .prototype property that becomes the [[Prototype]] of instances created with new.',
    laymanExample: 'Think of the prototype chain like asking your family for help. You ask yourself first, then your parent, then your grandparent, and so on. If no one knows the answer, you get undefined. Each object "inherits" from its prototype parent.',
    realWorldUse: 'The prototype chain powers JavaScript\'s inheritance: all arrays inherit from Array.prototype (giving them .map, .filter, etc.), all objects inherit from Object.prototype (giving them .toString, .hasOwnProperty), class syntax is syntactic sugar over prototypes, and understanding it is crucial for debugging property lookups and extending built-in types.'
  },
  {
    id: 'exec_ctx',
    name: 'Execution Context',
    cat: 'core',
    definition: 'An execution context is an environment where JavaScript code is evaluated and executed. It has two phases: Creation (memory allocation—variables set to undefined, functions hoisted fully) and Execution (code runs line by line, values assigned). There\'s a Global Execution Context (created when script runs) and Function Execution Contexts (created for each function call).',
    laymanExample: 'Think of an execution context as a workspace. When you start a project (run a script), you set up your main desk (global context). Every time you work on a subtask (call a function), you create a temporary workspace with its own tools and materials. When done, you clean up that workspace.',
    realWorldUse: 'Understanding execution contexts explains: how variables are scoped, why hoisting happens, how the call stack works, what "this" refers to, how closures capture variables, and why recursive functions can cause stack overflow. It\'s the foundation for understanding JavaScript\'s runtime behavior.'
  },
  {
    id: 'call_stack',
    name: 'Call Stack',
    cat: 'core',
    definition: 'The call stack is a LIFO (Last In, First Out) data structure that tracks the currently executing function. Each function call pushes a new frame onto the stack; returning pops it off. When the stack is empty, the event loop can process async callbacks. Stack overflow occurs when too many frames accumulate (usually from unbounded recursion).',
    laymanExample: 'Imagine a stack of plates. Each time you call a function, you add a plate on top. When the function finishes, you remove the top plate. You can only work with the top plate (current function). If you stack too many plates (infinite recursion), they topple over (stack overflow error).',
    realWorldUse: 'The call stack is visible in error stack traces (showing the chain of function calls that led to an error), explains why recursion has limits, shows why async functions "pause" and resume later, and is crucial for debugging—understanding the call stack helps you trace execution flow and find where errors originate.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'microtask',
    name: 'Microtask Queue',
    cat: 'async',
    definition: 'The microtask queue holds callbacks from Promise.then/catch/finally, queueMicrotask(), and MutationObserver. Microtasks have higher priority than macrotasks and are fully drained before the event loop processes the next macrotask or renders.',
    laymanExample: 'Think of microtasks as "urgent sticky notes" on the chef\'s cutting board. Before moving to the next regular order (macrotask), the chef must complete ALL urgent notes first. This is why promises resolve before setTimeout.',
    realWorldUse: 'Understanding microtasks is crucial for: predicting async execution order, avoiding infinite loops that block rendering, optimizing performance-critical code, and debugging race conditions in promise chains.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'callback_q',
    name: 'Callback Queue',
    cat: 'async',
    definition: 'The callback queue (macrotask queue) holds callbacks from setTimeout, setInterval, setImmediate, I/O operations, and UI rendering. The event loop processes one macrotask at a time, draining all microtasks between each macrotask.',
    laymanExample: 'The callback queue is like a regular order queue at a restaurant. Each order is processed one at a time, but between orders, all urgent requests (microtasks) are handled first.',
    realWorldUse: 'The callback queue explains: why setTimeout(fn, 0) doesn\'t run immediately, how setInterval can drift over time, why long-running tasks block the UI, and how to break up heavy computations with setTimeout.'
  },
  {
    id: 'event_obj',
    name: 'Event Object',
    cat: 'dom',
    definition: 'The Event object is automatically passed to event handlers and contains information about the event: type, target element, currentTarget, timestamp, mouse/keyboard data, and methods like preventDefault() and stopPropagation().',
    laymanExample: 'When something happens (click, keypress), the browser creates a detailed report (Event object) with all the information: what happened, where it happened, when, and how to control it.',
    realWorldUse: 'The Event object is used for: identifying which element triggered an event (event.target), preventing default browser behavior (form submission, link navigation), stopping event propagation, accessing mouse coordinates, and reading keyboard input.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'lexical_scope',
    name: 'Lexical Scope',
    cat: 'core',
    definition: 'Lexical scope means that scope is determined by where code is physically written (at author time), not where it\'s called from. A function looks up variables in the environment where it was defined, creating a scope chain.',
    laymanExample: 'Lexical scope is like your home address. No matter where you travel (where the function is called), your home address (where it was defined) never changes. You always know where "home" is.',
    realWorldUse: 'Lexical scope is the foundation of closures, explains how nested functions access outer variables, determines variable shadowing behavior, and is why arrow functions inherit "this" from their surrounding context.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'immutability',
    name: 'Immutability',
    cat: 'core',
    definition: 'Immutability means data cannot be changed after creation. In JavaScript, primitives are immutable, but objects/arrays are mutable by default. const prevents reassignment but doesn\'t make objects immutable. Use Object.freeze() or immutable data structures for true immutability.',
    laymanExample: 'Immutability is like writing in pen instead of pencil. Once written, you can\'t erase it—you must create a new copy with changes. This prevents accidental modifications.',
    realWorldUse: 'Immutability is crucial in React (state updates), Redux (reducers must return new objects), preventing bugs from shared mutable state, enabling time-travel debugging, and optimizing performance with reference equality checks.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'debounce',
    name: 'Debouncing',
    cat: 'advanced',
    definition: 'Debouncing delays function execution until after a period of inactivity. Each new call resets the timer. Only the last call in a burst executes after the quiet period.',
    laymanExample: 'Debouncing is like waiting for someone to finish typing before responding. You don\'t interrupt after every keystroke—you wait until they pause for a moment.',
    realWorldUse: 'Debouncing is used for: search-as-you-type (wait until user stops typing), window resize handlers, form validation, autocomplete suggestions, and any scenario where you want to wait for user input to settle.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'throttle',
    name: 'Throttling',
    cat: 'advanced',
    definition: 'Throttling limits function execution to at most once per time window, regardless of how many times it\'s called. The first call executes immediately, then subsequent calls are ignored until the time window expires.',
    laymanExample: 'Throttling is like a bouncer at a club who only lets one person in every 5 seconds, no matter how many people are waiting. Regular, controlled entry.',
    realWorldUse: 'Throttling is used for: scroll event handlers (infinite scroll, parallax), mouse move tracking, API rate limiting, game loop updates, and any high-frequency event where you need regular but controlled updates.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'event_deleg',
    name: 'Event Delegation',
    cat: 'dom',
    definition: 'Event delegation attaches a single event listener to a parent element instead of multiple listeners on children. It uses event bubbling and event.target to identify which child triggered the event.',
    laymanExample: 'Instead of hiring a security guard for each room, you hire one guard at the entrance who asks "which room?" when someone arrives. More efficient.',
    realWorldUse: 'Event delegation is used for: handling clicks on dynamically added elements, improving performance with many similar elements (list items, table rows), reducing memory usage, and simplifying event management in SPAs.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'bubble_cap',
    name: 'Bubbling & Capturing',
    cat: 'dom',
    definition: 'Event propagation has three phases: Capturing (event travels from document down to target), Target (event reaches the target element), and Bubbling (event travels back up to document). Most handlers fire during bubbling.',
    laymanExample: 'Imagine dropping a stone in water. Capturing is the stone falling down, target is hitting the bottom, and bubbling is the ripples spreading back up to the surface.',
    realWorldUse: 'Understanding propagation is crucial for: event delegation, preventing unwanted event triggers, debugging event handler conflicts, and controlling event flow with stopPropagation() and stopImmediatePropagation().',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'func_decl',
    name: 'Function Declaration',
    cat: 'core',
    definition: 'A function declaration defines a named function using the function keyword. It\'s fully hoisted (name and body), so it can be called before its position in the code. Syntax: function name() {}',
    laymanExample: 'Function declarations are like writing a recipe in a cookbook. The recipe exists in the book from the start, so you can reference it from anywhere.',
    realWorldUse: 'Function declarations are used for: utility functions that need to be called before definition, organizing code with helper functions at the bottom, and creating named functions for better stack traces.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'func_expr',
    name: 'Function Expression',
    cat: 'core',
    definition: 'A function expression assigns a function to a variable. Only the variable declaration is hoisted (not the function), so it cannot be called before the assignment. Syntax: const name = function() {}',
    laymanExample: 'Function expressions are like writing a recipe on a sticky note and putting it in your pocket. You can only use it after you\'ve written it and put it there.',
    realWorldUse: 'Function expressions are used for: callbacks, IIFEs, conditional function creation, and when you want to prevent hoisting behavior for better code organization.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'arrow_fn',
    name: 'Arrow Functions',
    cat: 'core',
    definition: 'Arrow functions are a concise syntax for function expressions. They don\'t have their own "this", "arguments", "super", or "prototype". They inherit "this" lexically from the surrounding scope.',
    laymanExample: 'Arrow functions are like shortcuts that remember where they came from. They don\'t have their own identity—they borrow from their parent.',
    realWorldUse: 'Arrow functions are perfect for: callbacks (array methods, promises), React component methods, avoiding "this" binding issues, and writing concise one-liners. Avoid for: object methods, constructors, and when you need "arguments".',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'eq',
    name: '== vs ===',
    cat: 'core',
    definition: '=== (strict equality) checks type and value without coercion. == (loose equality) allows type coercion before comparison. Always prefer === unless you specifically need coercion.',
    laymanExample: '=== is like checking if two people are identical twins (same DNA). == is like checking if they\'re wearing the same costume (might look similar after changes).',
    realWorldUse: 'Understanding equality is crucial for: avoiding bugs from unexpected coercion (0 == "0" is true), writing predictable comparisons, passing linter rules, and understanding why null == undefined but null !== undefined.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'coercion',
    name: 'Type Coercion',
    cat: 'core',
    definition: 'Type coercion is JavaScript\'s automatic conversion of values from one type to another. Implicit coercion happens automatically (e.g., "5" - 3 → 2). Explicit coercion uses functions like Number(), String(), Boolean().',
    laymanExample: 'Type coercion is like a translator who automatically converts languages. Sometimes helpful ("5" - 3 works), sometimes confusing ("5" + 3 = "53").',
    realWorldUse: 'Understanding coercion prevents bugs like: "5" + 3 = "53" vs "5" - 3 = 2, truthy/falsy checks in conditionals, and unexpected results with ==. Use explicit coercion for clarity.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'array_methods',
    name: 'Array Methods',
    cat: 'core',
    definition: 'JavaScript arrays have powerful built-in methods: map (transform), filter (select), reduce (accumulate), forEach (iterate), find (first match), some (any match), every (all match), sort, slice, splice, and more.',
    laymanExample: 'Array methods are like specialized tools in a toolbox. Each tool does one job well: map is a transformer, filter is a selector, reduce is a combiner.',
    realWorldUse: 'Array methods are the foundation of functional programming in JavaScript: data transformation pipelines, filtering lists, calculating totals, finding items, checking conditions, and avoiding imperative loops.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'pure_fn',
    name: 'Pure vs Impure Functions',
    cat: 'advanced',
    definition: 'Pure functions: (1) always return the same output for the same input, (2) have no side effects (no mutation, I/O, or external state changes). Impure functions violate one or both rules.',
    laymanExample: 'Pure functions are like vending machines—same input (money + button) always gives same output (snack). Impure functions are like asking a person—response might vary based on mood, time, etc.',
    realWorldUse: 'Pure functions are valuable for: testing (predictable), debugging (no hidden state), memoization (cacheable), React components (same props = same output), and functional programming patterns.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'objects',
    name: 'Objects',
    cat: 'core',
    definition: 'Objects are collections of key-value pairs. Keys are strings/symbols, values can be any type. Created with literals {}, new Object(), or Object.create(). Access properties with dot notation or brackets.',
    laymanExample: 'Objects are like filing cabinets with labeled drawers. Each drawer (key) holds something (value). You can add, remove, or change drawers anytime.',
    realWorldUse: 'Objects are everywhere: configuration objects, data models, API responses, React props/state, function options, and as maps/dictionaries for key-value storage.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'currying',
    name: 'Currying',
    cat: 'advanced',
    definition: 'Currying transforms a function that takes multiple arguments into a sequence of functions each taking one argument: f(a, b, c) becomes f(a)(b)(c). Enables partial application and function composition.',
    laymanExample: 'Currying is like a vending machine with multiple steps: first select category, then brand, then size. Each choice narrows down to the final product.',
    realWorldUse: 'Currying is used for: creating specialized functions from generic ones, partial application, function composition, and functional programming patterns. Common in libraries like Ramda and lodash/fp.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'memoize',
    name: 'Memoization',
    cat: 'advanced',
    definition: 'Memoization caches function results keyed by arguments. Subsequent calls with the same arguments return the cached value instead of recomputing. Trade memory for speed.',
    laymanExample: 'Memoization is like writing down math problems and answers. When you see the same problem again, you just look up the answer instead of solving it again.',
    realWorldUse: 'Memoization is used for: expensive calculations (Fibonacci, factorials), React.memo and useMemo, API response caching, recursive algorithms, and any pure function called repeatedly with same inputs.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'dom',
    name: 'DOM',
    cat: 'dom',
    definition: 'The Document Object Model is a tree-based API representing HTML documents as a hierarchy of nodes. JavaScript can read and manipulate structure, style, and content through the DOM API.',
    laymanExample: 'The DOM is like a family tree for a web page. Each HTML element is a family member, and JavaScript can visit any member, change their properties, or add/remove members.',
    realWorldUse: 'The DOM is used for: dynamic content updates, form validation, animations, event handling, single-page applications, and any JavaScript interaction with web pages.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'ajax',
    name: 'AJAX',
    cat: 'dom',
    definition: 'AJAX (Asynchronous JavaScript and XML) allows web pages to fetch data from servers in the background without page reloads. Originally used XMLHttpRequest, now mostly replaced by fetch API.',
    laymanExample: 'AJAX is like sending a text message instead of mailing a letter. You get a response without leaving your current location (page).',
    realWorldUse: 'AJAX powers: infinite scroll, live search, form submission without reload, real-time updates, single-page applications, and any dynamic data loading.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'fetch_api',
    name: 'Fetch API',
    cat: 'dom',
    definition: 'The Fetch API is a modern promise-based interface for making HTTP requests. Returns a Promise that resolves with a Response object. Must call .json() or .text() to read the body.',
    laymanExample: 'Fetch is like ordering food online. You place the order (request), get a confirmation (promise), then wait for delivery (response). You must unpack the box (.json()) to get the food.',
    realWorldUse: 'Fetch is the standard for: API calls, loading JSON data, file uploads, authentication requests, and any HTTP communication in modern web apps.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'web_apis',
    name: 'Web APIs',
    cat: 'dom',
    definition: 'Web APIs are browser-provided interfaces for async operations: setTimeout/setInterval, fetch, localStorage, Geolocation, IntersectionObserver, WebSockets, Canvas, etc. Not part of JavaScript itself.',
    laymanExample: 'Web APIs are like apps on your phone. JavaScript is the operating system, and Web APIs are the apps that provide specific features (camera, GPS, storage).',
    realWorldUse: 'Web APIs enable: timers, HTTP requests, local storage, geolocation, lazy loading, real-time communication, graphics, and all browser-specific functionality.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'storage',
    name: 'LocalStorage / SessionStorage',
    cat: 'dom',
    definition: 'localStorage persists data across browser sessions (until explicitly cleared). sessionStorage persists only for the current tab session. Both store string key-value pairs (use JSON for objects).',
    laymanExample: 'localStorage is like writing in a notebook that stays on your desk forever. sessionStorage is like a whiteboard that gets erased when you leave the room.',
    realWorldUse: 'Storage is used for: user preferences, shopping carts, form data persistence, authentication tokens, caching, and any client-side data that should survive page reloads.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'error_handling',
    name: 'Error Handling',
    cat: 'core',
    definition: 'Error handling uses try/catch blocks to catch and handle runtime errors. throw creates errors. Errors have message and stack properties. Async errors need special handling (try/catch with await, or .catch()).',
    laymanExample: 'Error handling is like having a safety net under a tightrope. If something goes wrong, you catch the fall and decide what to do instead of crashing.',
    realWorldUse: 'Error handling is crucial for: graceful degradation, user-friendly error messages, logging and monitoring, preventing app crashes, and handling network failures.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'modules',
    name: 'Modules (import/export)',
    cat: 'es6',
    definition: 'ES6 modules use import/export for code organization. Named exports: export const x = 1, import { x }. Default exports: export default fn, import fn. Modules are automatically in strict mode.',
    laymanExample: 'Modules are like LEGO sets. Each set (module) has specific pieces (exports) that other sets can use (import). You only take what you need.',
    realWorldUse: 'Modules enable: code organization, reusability, tree shaking (removing unused code), dependency management, and are the foundation of modern JavaScript applications.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'es6',
    name: 'ES6+ Features',
    cat: 'es6',
    definition: 'ES6 (ES2015) introduced major features: let/const, arrow functions, classes, template literals, destructuring, spread/rest, promises, modules, default parameters, and more. Subsequent versions added async/await, optional chaining, nullish coalescing.',
    laymanExample: 'ES6+ is like upgrading from a flip phone to a smartphone. Same basic function (making calls), but with tons of new features that make life easier.',
    realWorldUse: 'ES6+ features are now standard in modern JavaScript: used in React, Node.js, and all modern frameworks. Understanding them is essential for reading and writing contemporary code.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'generators',
    name: 'Generators / Iterators',
    cat: 'advanced',
    isNew: true,
    definition: 'Generators are functions that can pause (yield) and resume execution. Declared with function*. Calling a generator returns an iterator object. Call .next() to advance to the next yield.',
    laymanExample: 'Generators are like a book with bookmarks. You read a chapter (yield), bookmark your place, close the book, then come back later and continue from where you left off.',
    realWorldUse: 'Generators are used for: lazy infinite sequences, custom iterators, cooperative multitasking, async flow control (before async/await), and implementing complex iteration patterns.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'proxy',
    name: 'Proxy & Reflect',
    cat: 'advanced',
    isNew: true,
    definition: 'Proxy wraps an object and intercepts fundamental operations (get, set, has, deleteProperty) via handler traps. Reflect provides methods matching proxy traps. Used for metaprogramming.',
    laymanExample: 'Proxy is like a security guard who intercepts everyone entering/leaving a building. They can check IDs (validation), log visits (tracking), or deny entry (access control).',
    realWorldUse: 'Proxies power: Vue 3 reactivity system, validation and type checking, logging and debugging, access control, and implementing observable patterns.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'weakmap',
    name: 'WeakMap / WeakSet',
    cat: 'advanced',
    isNew: true,
    definition: 'WeakMap is a Map where keys must be objects and are held weakly—they don\'t prevent garbage collection. WeakSet is similar for sets. No iteration or size property.',
    laymanExample: 'WeakMap is like sticky notes on objects. When the object is thrown away, the sticky note disappears too. Regular Maps are like a filing cabinet—objects stay even if unused.',
    realWorldUse: 'WeakMap is used for: private data associated with objects, metadata that should be cleaned up automatically, caching without memory leaks, and DOM node data.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'symbol',
    name: 'Symbol',
    cat: 'es6',
    isNew: true,
    definition: 'Symbol is a unique, immutable primitive type. Each Symbol() call creates a unique value. Used as object property keys to avoid naming collisions. Well-known symbols like Symbol.iterator define language behavior.',
    laymanExample: 'Symbols are like unique fingerprints. Even if two people have the same name, their fingerprints are different. Symbols ensure property keys never collide.',
    realWorldUse: 'Symbols are used for: unique property keys, implementing iterators (Symbol.iterator), defining custom object behavior, and avoiding property name conflicts in libraries.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'spread_rest',
    name: 'Spread & Rest',
    cat: 'es6',
    isNew: true,
    definition: 'Spread (...) expands an iterable into individual elements (in calls or literals). Rest (...) collects multiple arguments into an array (in function parameters). Same syntax, opposite purposes.',
    laymanExample: 'Spread is like unpacking a suitcase—taking items out. Rest is like packing a suitcase—putting items in. Same suitcase (...), different directions.',
    realWorldUse: 'Spread is used for: array/object cloning, merging, passing array elements as arguments. Rest is used for: variadic functions, collecting remaining arguments, and destructuring.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'destructuring',
    name: 'Destructuring',
    cat: 'es6',
    isNew: true,
    definition: 'Destructuring extracts values from arrays/objects into variables using pattern matching. Supports nested destructuring, default values, and renaming. Works in assignments, parameters, and declarations.',
    laymanExample: 'Destructuring is like unpacking a delivery box and labeling each item. Instead of "box.item1", you directly get "item1" with its own label.',
    realWorldUse: 'Destructuring is used everywhere: React props, function parameters, API responses, swapping variables, extracting nested data, and making code more readable.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'optional_chain',
    name: 'Optional Chaining',
    cat: 'es6',
    isNew: true,
    definition: 'Optional chaining (?.) safely accesses nested properties without throwing if an intermediate value is null/undefined. Returns undefined instead of throwing. Works with properties, methods, and array indices.',
    laymanExample: 'Optional chaining is like asking "if the house exists, and the room exists, what color is the wall?" If house or room doesn\'t exist, you get "I don\'t know" instead of an error.',
    realWorldUse: 'Optional chaining is essential for: accessing deeply nested API data, calling optional callbacks, working with optional props, and avoiding verbose null checks.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'nullish',
    name: 'Nullish Coalescing (??)',
    cat: 'es6',
    isNew: true,
    definition: 'Nullish coalescing (??) returns the right-hand side only if the left side is null or undefined. Unlike ||, it doesn\'t treat 0, "", or false as falsy.',
    laymanExample: '?? is like asking "is this actually missing?" vs || asking "is this falsy?" 0 is not missing, but it is falsy. ?? knows the difference.',
    realWorldUse: 'Nullish coalescing is used for: default values when 0 or "" are valid (port numbers, empty strings), configuration objects, and avoiding bugs from || treating 0/false as missing.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'template_lit',
    name: 'Template Literals',
    cat: 'es6',
    isNew: true,
    definition: 'Template literals use backticks for strings with embedded expressions ${}, multi-line strings, and tagged templates. Tagged templates call a function with string parts and interpolated values.',
    laymanExample: 'Template literals are like Mad Libs—a story with blanks to fill in. You write the template with ${blanks}, and JavaScript fills them in with values.',
    realWorldUse: 'Template literals are used for: string interpolation, multi-line strings, HTML templates, SQL queries (with tagged templates for sanitization), and styled-components.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'set_map',
    name: 'Set & Map',
    cat: 'es6',
    isNew: true,
    definition: 'Set stores unique values (any type). Map stores key-value pairs with any type as keys (unlike objects which coerce keys to strings). Both maintain insertion order and have size property.',
    laymanExample: 'Set is like a bag of unique marbles—no duplicates. Map is like a dictionary where you can use anything as a bookmark, not just page numbers.',
    realWorldUse: 'Set is used for: deduplication, membership testing, unique collections. Map is used for: key-value storage with object keys, maintaining insertion order, and better performance than objects for frequent add/delete.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'iife',
    name: 'IIFE',
    cat: 'advanced',
    isNew: true,
    definition: 'Immediately Invoked Function Expression: (function(){ })() or (() => {})(). Creates a private scope immediately. Used before ES6 modules to avoid polluting global scope.',
    laymanExample: 'IIFE is like whispering a secret in a soundproof room and then leaving. The secret (variables) stays in the room and can\'t escape to the outside world.',
    realWorldUse: 'IIFEs were common in pre-ES6 code for: module pattern, avoiding global pollution, creating private variables. Now mostly replaced by ES6 modules, but still seen in legacy code.',
    codeExamples: [],
    tasks: []
  },
  {
    id: 'shallow_deep',
    name: 'Shallow vs Deep Copy',
    cat: 'core',
    isNew: true,
    definition: 'Shallow copy duplicates top-level properties; nested objects are still shared by reference. Deep copy recursively duplicates all nested objects. Methods: spread/Object.assign (shallow), structuredClone/JSON (deep).',
    laymanExample: 'Shallow copy is like photocopying a document with sticky notes—the copy has its own paper, but the sticky notes are shared. Deep copy photocopies everything, including new sticky notes.',
    realWorldUse: 'Understanding copy depth prevents bugs: React state updates need new references, cloning API responses, avoiding shared mutable state, and choosing the right cloning method for performance.',
    codeExamples: [],
    tasks: []
  }
];

