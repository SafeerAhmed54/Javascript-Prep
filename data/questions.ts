export interface Question {
  q: string;
  diff: 'easy' | 'med' | 'hard';
  a: string;
}

export const QUESTIONS: Record<string, Question[]> = {
  closure: [
    { q: 'What is a closure?', diff: 'easy', a: 'A closure is when an inner function retains access to variables in its outer function\'s scope even after the outer function has returned.' },
    { q: 'Name two practical uses of closures.', diff: 'easy', a: 'Data privacy / encapsulation (module pattern), and function factories (e.g. creating customized functions like makeAdder(x)).' },
    { q: 'Why does this log 3 three times instead of 0, 1, 2?', diff: 'med', a: 'var is function-scoped, so all three closures share the same i. By the time the timeouts fire, the loop has completed and i is 3. Fix: use let (block-scoped) or wrap in an IIFE.\n\nfor (var i = 0; i < 3; i++) {\n  setTimeout(() => console.log(i), 0);\n}' },
    { q: 'How do you create private variables using closures?', diff: 'med', a: 'Return an object with methods that access variables in the outer scope. The variables are not directly accessible from outside.\n\nfunction createCounter() {\n  let count = 0;\n  return {\n    increment: () => ++count,\n    getCount: () => count\n  };\n}' }
  ],
  hoisting: [
    { q: 'What gets hoisted and how?', diff: 'easy', a: 'var declarations are hoisted and initialized to undefined. Function declarations are hoisted fully (name + body). let/const are hoisted but stay in the Temporal Dead Zone until their declaration line.' },
    { q: 'What is the Temporal Dead Zone?', diff: 'med', a: 'The region from the start of a block until the let/const declaration line. Accessing the variable in this zone throws a ReferenceError.' },
    { q: 'What will this code output?', diff: 'med', a: 'It will log "undefined" then "Hello". The var declaration is hoisted to the top and initialized to undefined, but the assignment happens at line 2.\n\nconsole.log(greeting);\nvar greeting = "Hello";\nconsole.log(greeting);' }
  ],
  event_loop: [
    { q: 'Describe the event loop in plain English.', diff: 'easy', a: 'The event loop continuously checks: if the call stack is empty, it first drains all microtasks, then picks one callback from the macrotask queue and pushes it onto the stack.' },
    { q: 'What is the order: setTimeout(fn,0), Promise.then, queueMicrotask, synchronous code?', diff: 'med', a: 'Synchronous code → queueMicrotask / Promise.then (microtasks, FIFO) → setTimeout (macrotask). Even a 0ms timeout fires after all pending microtasks.' },
    { q: 'Why does this log 1, 3, 2?', diff: 'easy', a: '1 and 3 are synchronous — they run immediately. The setTimeout callback is placed in the macrotask queue and only executes after the current call stack is empty.\n\nconsole.log(1);\nsetTimeout(() => console.log(2), 0);\nconsole.log(3);' }
  ],
  promises: [
    { q: 'What are the three states of a Promise?', diff: 'easy', a: 'Pending (initial), Fulfilled (resolved with a value), Rejected (failed with a reason). Once settled, a promise is immutable.' },
    { q: 'Difference between Promise.all, Promise.race, Promise.allSettled, and Promise.any?', diff: 'med', a: 'all — resolves when ALL resolve, rejects on first rejection. race — settles with the first settled promise. allSettled — waits for all, never rejects, returns array of {status, value/reason}. any — resolves with first fulfillment, rejects only if all reject.' },
    { q: 'What is promise chaining and how does it differ from nested callbacks?', diff: 'med', a: 'Each .then() returns a new Promise, allowing flat chaining. Errors propagate to the nearest .catch(). This avoids "callback hell" — deeply nested, hard-to-read async code.' }
  ],
  async_await: [
    { q: 'What does the async keyword before a function do?', diff: 'easy', a: 'It wraps the return value in a Promise automatically. So async function f(){ return 1 } returns Promise.resolve(1).' },
    { q: 'How do you handle errors with async/await?', diff: 'easy', a: 'Wrap the await expression in a try/catch block, or attach .catch() to the returned Promise.' },
    { q: 'What is the difference between sequential and parallel awaits?', diff: 'med', a: 'await a(); await b(); is sequential — b waits for a. await Promise.all([a(), b()]) runs in parallel, cutting total time to max(a, b) instead of a+b.' }
  ],
  this_kw: [
    { q: 'What are the four rules for determining "this"?', diff: 'med', a: '1. Default: global object (or undefined in strict mode). 2. Implicit: the object before the dot at call time. 3. Explicit: call/apply/bind. 4. New: the newly created object. Arrow functions inherit this lexically.' },
    { q: 'What does "this" refer to inside a callback passed to setTimeout?', diff: 'med', a: 'In non-strict mode, this is the global object (window). In strict mode, undefined. Fix by using an arrow function or .bind(this).' }
  ],
  call_apply_bind: [
    { q: 'What is the difference between call, apply, and bind?', diff: 'med', a: 'call(ctx, a, b): invokes immediately, args passed individually. apply(ctx, [a,b]): invokes immediately, args as array. bind(ctx, a): returns a new function with this bound — does not invoke.' },
    { q: 'What is partial application using bind?', diff: 'hard', a: 'bind can pre-fill arguments: const double = multiply.bind(null, 2). Calling double(5) gives 10. This is partial application — fixing some arguments upfront.' }
  ],
  prototype: [
    { q: 'What is the prototype chain?', diff: 'med', a: 'When you access a property, JS first checks the object itself, then its [[Prototype]], continuing up the chain to Object.prototype, then null. This is how inheritance works in JS.' },
    { q: 'What is the difference between __proto__ and prototype?', diff: 'hard', a: 'prototype is a property of constructor functions — it becomes the [[Prototype]] of instances. __proto__ is the actual prototype link on an instance. Use Object.getPrototypeOf() instead.' }
  ],
  exec_ctx: [
    { q: 'What are the two phases of an execution context?', diff: 'easy', a: 'Creation phase (memory allocation — variables set to undefined, functions hoisted fully) and Execution phase (code runs line by line, values are assigned).' },
    { q: 'What is the Global Execution Context vs a Function Execution Context?', diff: 'easy', a: 'The GEC is created when the script first runs; it creates the global object (window/global) and this. A FEC is created for each function call and has its own variable environment and outer reference.' }
  ],
  call_stack: [
    { q: 'Explain the call stack in one sentence.', diff: 'easy', a: 'The call stack is a LIFO data structure that tracks the currently executing function — each function call pushes a new frame; returning pops it.' },
    { q: 'What causes a "Maximum call stack size exceeded" error?', diff: 'easy', a: 'Unbounded recursion — a function that keeps calling itself without a base case, eventually exhausting the stack.' },
    { q: 'What happens to the call stack when an async function hits await?', diff: 'med', a: 'The async function suspends, its frame is removed from the call stack, and control returns to the caller. When the awaited promise settles, the microtask queue schedules resumption.' }
  ],
  microtask: [
    { q: 'Name three things that create microtasks.', diff: 'easy', a: 'Promise.then/catch/finally, queueMicrotask(), and MutationObserver callbacks.' },
    { q: 'Can an infinite loop of microtasks starve the render / macrotask queue?', diff: 'hard', a: 'Yes — microtasks are fully drained before the next macrotask or paint. A recursive Promise.resolve().then() chain will block rendering indefinitely.' }
  ],
  callback_q: [
    { q: 'What is the difference between the callback queue and the microtask queue?', diff: 'easy', a: 'The microtask queue has higher priority and is fully drained before the event loop processes even one callback from the macrotask queue. Examples of macrotasks: setTimeout, setInterval, I/O.' },
    { q: 'What type of queue does setInterval use?', diff: 'easy', a: 'The macrotask (callback) queue. Each interval tick queues a new macrotask, so it can be delayed by long-running sync code or a backlog of microtasks.' }
  ],
  event_obj: [
    { q: 'What is the Event object?', diff: 'easy', a: 'An object automatically passed to event handlers containing information about the event — type, target element, mouse position, key pressed, etc.' },
    { q: 'What is event.target vs event.currentTarget?', diff: 'med', a: 'event.target is the element that triggered the event. event.currentTarget is the element the handler is attached to (could be an ancestor due to delegation).' }
  ],
  lexical_scope: [
    { q: 'What does "lexical" mean in lexical scope?', diff: 'easy', a: 'Scope is determined by where the code is physically written (at author time), not where it is called from. A function looks up variables in the environment where it was defined.' },
    { q: 'How does lexical scope relate to closures?', diff: 'med', a: 'Closures are possible because of lexical scope — an inner function\'s scope chain permanently includes the outer scope where it was defined, regardless of where it is invoked.' }
  ],
  immutability: [
    { q: 'What is the difference between const and immutability?', diff: 'easy', a: 'const prevents reassigning the binding, but the object it points to can still be mutated. True immutability requires Object.freeze() or immutable data structures.' },
    { q: 'How do you deep-freeze an object?', diff: 'med', a: 'Recursively apply Object.freeze() to all nested objects and arrays. Alternatively, use libraries like Immer or Immutable.js.' }
  ],
  debounce: [
    { q: 'Explain debouncing with a real-world use case.', diff: 'easy', a: 'Debouncing delays execution until after a period of inactivity. Use case: search-as-you-type — wait until the user stops typing for 300ms before firing the API call.' },
    { q: 'Implement a basic debounce function.', diff: 'med', a: 'function debounce(fn, delay) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}' }
  ],
  throttle: [
    { q: 'What is the difference between debounce and throttle?', diff: 'easy', a: 'Debounce fires after a quiet period. Throttle fires at most once per time window regardless of how often it is called. Use throttle for scroll/resize events where you want regular updates; debounce for search input.' },
    { q: 'Implement a basic throttle function.', diff: 'med', a: 'function throttle(fn, limit) {\n  let lastCall = 0;\n  return (...args) => {\n    const now = Date.now();\n    if (now - lastCall >= limit) {\n      lastCall = now;\n      fn(...args);\n    }\n  };\n}' }
  ],
  event_deleg: [
    { q: 'What is event delegation and why use it?', diff: 'easy', a: 'Instead of attaching listeners to every child, attach one listener to a parent and use event.target to identify the source. Benefits: fewer listeners (performance), works for dynamically added elements.' },
    { q: 'Write a delegated click handler for a list of buttons.', diff: 'med', a: 'document.querySelector("#list").addEventListener("click", (e) => {\n  if (e.target.matches("button")) {\n    console.log("Clicked:", e.target.textContent);\n  }\n});' }
  ],
  bubble_cap: [
    { q: 'Describe event bubbling and event capturing.', diff: 'easy', a: 'Capturing: event travels from document down to the target. Bubbling: event travels back up from target to document. Handlers fire in capture phase if the third arg to addEventListener is true.' },
    { q: 'How do you stop event propagation?', diff: 'easy', a: 'event.stopPropagation() stops further bubbling/capturing. event.stopImmediatePropagation() also prevents other handlers on the same element. event.preventDefault() prevents the default browser action but does not stop propagation.' }
  ],
  func_decl: [
    { q: 'What is a function declaration and is it hoisted?', diff: 'easy', a: 'function foo() {} — yes, fully hoisted including the body, so it can be called before its position in the source.' },
    { q: 'What is the difference between a named and anonymous function?', diff: 'easy', a: 'Named functions have an identifier (useful in stack traces and recursion). Anonymous functions have no name. Arrow functions are always anonymous expressions.' }
  ],
  func_expr: [
    { q: 'What is the difference between a function declaration and a function expression?', diff: 'easy', a: 'Declarations are hoisted fully. Expressions assign a function to a variable (const fn = function(){}) — only the variable binding is hoisted, the value is not, so calling before the assignment throws an error.' }
  ],
  arrow_fn: [
    { q: 'Name three differences between arrow functions and regular functions.', diff: 'med', a: '1. No own this — inherits lexically. 2. Cannot be used as constructors (new throws). 3. No arguments object. Also: no prototype property.' },
    { q: 'When should you NOT use an arrow function?', diff: 'med', a: 'As object methods (if you need this to refer to the object), as constructors, as event handlers where you need this to be the DOM element, and when you need the arguments object.' }
  ],
  eq: [
    { q: 'What is the difference between == and ===?', diff: 'easy', a: '=== (strict equality) checks type and value with no coercion. == (loose equality) allows type coercion. E.g., 0 == false is true, but 0 === false is false.' },
    { q: 'What does 0 == "0" evaluate to and why?', diff: 'med', a: 'true. The string "0" is coerced to a number before comparison, yielding 0 == 0.' }
  ],
  coercion: [
    { q: 'What is the difference between implicit and explicit type coercion?', diff: 'easy', a: 'Explicit: deliberately converting a type with Number(), String(), Boolean(). Implicit: JS converts types automatically (e.g., "5" - 3 → 2, but "5" + 3 → "53").' },
    { q: 'What are the six falsy values in JavaScript?', diff: 'easy', a: 'false, 0, "" (empty string), null, undefined, and NaN.' }
  ],
  array_methods: [
    { q: 'Difference between map and forEach?', diff: 'easy', a: 'map returns a new array of transformed values. forEach returns undefined — it is only for side effects.' },
    { q: 'How does reduce work? Give an example.', diff: 'med', a: 'reduce(fn, initial) accumulates a single value.\n\n[1, 2, 3].reduce((acc, n) => acc + n, 0) // → 6' },
    { q: 'What is the difference between find and filter?', diff: 'easy', a: 'find returns the first matching element (or undefined). filter returns a new array of all matching elements.' },
    { q: 'How do some and every differ?', diff: 'easy', a: 'some returns true if at least one element passes the test. every returns true only if all elements pass.' }
  ],
  pure_fn: [
    { q: 'What makes a function pure?', diff: 'easy', a: '1. Given the same inputs, always returns the same output. 2. No side effects (no mutation of external state, no I/O).' },
    { q: 'Why are pure functions valuable in React?', diff: 'med', a: 'They are predictable, testable, and enable optimizations like memoization. React components are expected to be pure — same props always produce the same output.' }
  ],
  objects: [
    { q: 'What are three ways to create an object in JavaScript?', diff: 'easy', a: 'Object literal {}, new Object(), and Object.create(proto).' },
    { q: 'What is the difference between Object.freeze and Object.seal?', diff: 'med', a: 'freeze: no adding, deleting, or modifying properties. seal: no adding or deleting, but existing properties can be modified.' }
  ],
  currying: [
    { q: 'What is currying?', diff: 'easy', a: 'Transforming a function that takes multiple arguments into a sequence of functions each taking one argument: add(a)(b) instead of add(a, b).' },
    { q: 'Implement a general curry function.', diff: 'hard', a: 'function curry(fn) {\n  return function curried(...args) {\n    if (args.length >= fn.length) {\n      return fn(...args);\n    }\n    return (...more) => curried(...args, ...more);\n  };\n}' }
  ],
  memoize: [
    { q: 'What is memoization?', diff: 'easy', a: 'Caching the result of a function call keyed by its arguments, so repeated calls with the same input return the cached value instead of recomputing.' },
    { q: 'Implement a memoize function.', diff: 'med', a: 'function memoize(fn) {\n  const cache = new Map();\n  return function (...args) {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key);\n    const result = fn(...args);\n    cache.set(key, result);\n    return result;\n  };\n}' }
  ],
  dom: [
    { q: 'What is the DOM?', diff: 'easy', a: 'The Document Object Model — a tree-based API that represents an HTML document as a hierarchy of nodes, allowing JavaScript to read and manipulate structure, style, and content.' },
    { q: 'What is the difference between innerHTML and textContent?', diff: 'easy', a: 'innerHTML parses and sets HTML markup (XSS risk). textContent sets/gets raw text only, ignoring HTML tags, making it safer for user-provided content.' }
  ],
  ajax: [
    { q: 'What does AJAX stand for and what problem does it solve?', diff: 'easy', a: 'Asynchronous JavaScript and XML. It allows web pages to fetch data from a server in the background without triggering a full page reload.' },
    { q: 'What is the XMLHttpRequest object?', diff: 'easy', a: 'The original browser API for making async HTTP requests. The readyState property tracks progress (0–4) and the onreadystatechange handler fires on each state change.' }
  ],
  fetch_api: [
    { q: 'What does fetch() return?', diff: 'easy', a: 'A Promise that resolves with a Response object when the HTTP response headers are received — not the body. You must call .json() or .text() to read the body.' },
    { q: 'Does fetch reject on HTTP errors like 404 or 500?', diff: 'med', a: 'No — fetch only rejects on network failure. For 4xx/5xx, you must check response.ok or response.status manually.' },
    { q: 'How do you send a POST request with JSON using fetch?', diff: 'easy', a: 'fetch(url, {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(data)\n});' }
  ],
  web_apis: [
    { q: 'Give four examples of browser Web APIs.', diff: 'easy', a: 'setTimeout/setInterval, fetch, localStorage, Geolocation API, IntersectionObserver, WebSockets, Canvas API.' },
    { q: 'Are Web APIs part of JavaScript?', diff: 'med', a: 'No — they are provided by the browser runtime and exposed to JavaScript. JS itself has no I/O; it delegates async tasks to the runtime, which queues callbacks when done.' }
  ],
  storage: [
    { q: 'What is the difference between localStorage and sessionStorage?', diff: 'easy', a: 'localStorage persists until explicitly cleared. sessionStorage is cleared when the browser tab is closed.' },
    { q: 'What are the limitations of localStorage?', diff: 'med', a: 'Synchronous API (blocks the main thread for large data), ~5MB limit, string-only storage (must use JSON), not accessible from Web Workers, not secure for sensitive data.' }
  ],
  error_handling: [
    { q: 'What is the difference between throw and Error()?', diff: 'easy', a: 'throw can throw any value. new Error(msg) creates an Error object with a message and stack trace. Best practice: throw new Error(msg).' },
    { q: 'Does try/catch catch async errors from setTimeout?', diff: 'hard', a: 'No — the setTimeout callback runs outside the try/catch context. Wrap the callback body in its own try/catch, or use async/await with try/catch, or attach .catch() to a Promise.' }
  ],
  modules: [
    { q: 'What is the difference between named and default exports?', diff: 'easy', a: 'Named: export const x = 1, imported as import { x }. Default: export default fn, imported as import fn (any name). A module can have many named exports but only one default.' },
    { q: 'What is tree shaking?', diff: 'med', a: 'A bundler optimization that removes unused exports from the final bundle by statically analyzing ES module import/export statements. It only works with static imports, not CommonJS require().' }
  ],
  es6: [
    { q: 'Name five key ES6 features.', diff: 'easy', a: 'Let/const, arrow functions, template literals, destructuring, default parameters, spread/rest, classes, modules, Promises, optional chaining, nullish coalescing.' },
    { q: 'What is the difference between let, const, and var?', diff: 'easy', a: 'var: function-scoped, hoisted (undefined), can be redeclared. let: block-scoped, in TDZ before declaration. const: block-scoped, must be initialized, binding cannot be reassigned.' }
  ],
  generators: [
    { q: 'What is a generator function?', diff: 'med', a: 'A function that can pause (yield) and resume, returning an iterator. Declared with function*. Calling it returns a generator object; call .next() to advance.' },
    { q: 'What is a common use case for generators?', diff: 'med', a: 'Lazy infinite sequences, custom iterators, cooperative multitasking, and (historically) managing async flow before async/await.' }
  ],
  proxy: [
    { q: 'What is a Proxy in JavaScript?', diff: 'hard', a: 'An object that wraps another object and intercepts fundamental operations (get, set, has, deleteProperty) via handler traps. Used for validation, logging, and reactivity systems like Vue 3.' }
  ],
  weakmap: [
    { q: 'What is WeakMap and when should you use it?', diff: 'hard', a: 'A Map where keys must be objects and are held weakly — they do not prevent garbage collection. Use for private data associated with objects, or metadata that should be cleaned up when the object is collected.' }
  ],
  symbol: [
    { q: 'What is a Symbol and when would you use one?', diff: 'med', a: 'A unique, immutable primitive guaranteed to be globally unique. Used as object property keys to avoid naming collisions, and for well-known symbols like Symbol.iterator.' }
  ],
  spread_rest: [
    { q: 'What is the difference between spread and rest?', diff: 'easy', a: 'Spread ... expands an iterable into individual elements (in calls or literals). Rest ... collects multiple arguments into an array (in function parameters).' },
    { q: 'How do you clone an array with spread?', diff: 'easy', a: 'const copy = [...original]; — creates a shallow copy. Nested objects are still shared by reference.' }
  ],
  destructuring: [
    { q: 'What is destructuring and show a nested example.', diff: 'easy', a: 'Extracting values from arrays/objects into variables. Nested:\n\nconst { a: { b } } = { a: { b: 1 } };\n// b === 1' },
    { q: 'How do you destructure with default values?', diff: 'easy', a: 'const { name = "Anonymous", age = 0 } = user;\n\nDefault is used only when the value is undefined, not when it is null.' }
  ],
  optional_chain: [
    { q: 'What does optional chaining (?.) do?', diff: 'easy', a: 'Safely accesses nested properties without throwing if an intermediate value is null or undefined. obj?.a?.b returns undefined instead of throwing.' },
    { q: 'Can you use optional chaining with function calls?', diff: 'easy', a: 'Yes — obj.method?.() calls the method only if it exists. Useful for optional callback parameters.' }
  ],
  nullish: [
    { q: 'What is nullish coalescing (??) and how does it differ from ||?', diff: 'easy', a: '?? returns the right-hand side only if the left side is null or undefined. || falls back for any falsy value (including 0, "", false).' }
  ],
  template_lit: [
    { q: 'What are tagged template literals?', diff: 'med', a: 'A function called before a template literal, receiving the string parts and interpolated values. Used in styled-components and SQL query sanitization to process templates at the call site.' }
  ],
  set_map: [
    { q: 'When would you use a Set over an Array?', diff: 'easy', a: 'When you need unique values and O(1) has/add/delete. Also great for deduplication: [...new Set(arr)].' },
    { q: 'How is Map different from a plain object as a key-value store?', diff: 'med', a: 'Map allows any type as keys (including objects), maintains insertion order, has a size property, and performs better for frequent add/delete. Objects coerce keys to strings.' }
  ],
  iife: [
    { q: 'What is an IIFE and why was it commonly used?', diff: 'easy', a: 'Immediately Invoked Function Expression — (function(){ })(). Used to create a private scope, avoiding polluting the global namespace. Now largely replaced by ES modules.' }
  ],
  shallow_deep: [
    { q: 'What is the difference between a shallow copy and a deep copy?', diff: 'easy', a: 'Shallow copy duplicates the top-level properties; nested objects are still shared by reference. Deep copy recursively duplicates all nested objects. Methods: spread/Object.assign = shallow; structuredClone() or JSON parse/stringify = deep.' },
    { q: 'When does JSON.parse(JSON.stringify(obj)) fail as a deep clone?', diff: 'hard', a: 'It fails with: functions (stripped), undefined (stripped), Date objects (converted to string), circular references (throws), Symbol keys, and class instances (prototype lost). Use structuredClone() instead.' }
  ]
};
