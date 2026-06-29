export const frontendRoadmap = {
  "HTML Basics": [
    "Elements, Tags, Attributes",
    "Forms and Validations",
    "Semantic HTML (header, main, article, footer)",
    "SEO and Meta Tags",
    "Accessibility (ARIA, alt text)",
    "HTML5 APIs (Canvas, Geolocation)"
  ],
  "CSS Mastery": [
    "Selectors & Specificity",
    "Box Model (margin, padding, border)",
    "Flexbox & CSS Grid",
    "Positioning (static, relative, absolute, sticky)",
    "Responsive Design & Media Queries",
    "Animations & Transitions",
    "Preprocessors (SASS/SCSS)",
    "Tailwind CSS"
  ],
  "JavaScript Core": [
    "Variables (let, const), Data Types",
    "Functions, Arrow Functions, Scope",
    "Closures and Hoisting",
    "DOM Manipulation & Events",
    "Promises & Async/Await",
    "Fetch API & AJAX",
    "ES6+ Features (Destructuring, Spread)"
  ],
  "React & Frameworks": [
    "JSX & Components",
    "State and Props (useState)",
    "Lifecycle & Effects (useEffect)",
    "Context API & Redux (State Management)",
    "React Query (Data Fetching)",
    "Next.js (SSR, SSG, Routing)"
  ]
};

export const frontendConcepts = [
  // --- HTML BASICS ---
  {
    title: '<div> and <span>',
    category: 'HTML Basics',
    desc: 'The most basic building blocks of the web. <div> is a block-level container (takes up the full width). <span> is an inline container (only takes up as much width as its content).',
    code: `<div>I am a block. I stack vertically.</div>\n<span>I am inline. </span><span>I sit next to my friends.</span>`,
    output: 'Creates layout boxes.'
  },
  {
    title: '<img> (Images)',
    category: 'HTML Basics',
    desc: 'Used to embed images. Always include the "alt" attribute for screen readers and SEO.',
    code: `<img src="logo.png" alt="Company Logo" width="200" />`,
    output: 'Displays an image on the page.'
  },
  {
    title: '<a> (Anchor / Links)',
    category: 'HTML Basics',
    desc: 'Creates hyperlinks to other pages or sections. Use target="_blank" to open in a new tab.',
    code: `<a href="https://google.com" target="_blank">Go to Google</a>`,
    output: 'A clickable blue underlined link.'
  },
  {
    title: 'Semantic HTML',
    category: 'HTML Basics',
    desc: 'Using tags that clearly describe their meaning to both the browser and the developer (e.g., <header>, <nav>, <main>, <footer>) instead of just using hundreds of <div> tags.',
    code: `<header>\n  <nav>Links</nav>\n</header>\n<main>\n  <article>Content</article>\n</main>\n<footer>Copyright</footer>`,
    output: 'Improves SEO and Accessibility.'
  },
  {
    title: 'Forms and Inputs',
    category: 'HTML Basics',
    desc: 'Collecting data from users. Inputs can be text, passwords, checkboxes, radio buttons, or files.',
    code: `<form>\n  <input type="text" placeholder="Username" required />\n  <input type="password" placeholder="Password" />\n  <button type="submit">Login</button>\n</form>`,
    output: 'A functional login form.'
  },
  
  // --- CSS MASTERY ---
  {
    title: 'Box Model',
    category: 'CSS',
    desc: 'Every element is a box. The Box Model consists of: Content (the text/image), Padding (space inside the border), Border (the line), and Margin (space outside the border).',
    code: `.box {\n  width: 100px;\n  padding: 20px;\n  border: 5px solid black;\n  margin: 10px;\n}`,
    output: 'Total width = 100 + 40 + 10 = 150px.'
  },
  {
    title: 'Flexbox',
    category: 'CSS',
    desc: 'A one-dimensional layout method for arranging items in rows or columns. It automatically aligns and distributes space.',
    code: `.container {\n  display: flex;\n  justify-content: center; /* Horizontally center */\n  align-items: center; /* Vertically center */\n}`,
    output: 'Perfectly centered content.'
  },
  {
    title: 'CSS Grid',
    category: 'CSS',
    desc: 'A two-dimensional layout system. Perfect for complex web pages (like a dashboard with a sidebar, header, and content area).',
    code: `.grid {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  grid-template-rows: 50px 1fr;\n}`,
    output: 'Creates a sidebar and main content area.'
  },
  {
    title: 'Positioning (Absolute vs Relative)',
    category: 'CSS',
    desc: 'Relative: Moves an element relative to its normal position. Absolute: Pulls the element out of the flow and positions it exactly where you want it relative to its closest "relative" parent.',
    code: `.parent { position: relative; }\n.child { \n  position: absolute; \n  top: 0; \n  right: 0; \n}`,
    output: 'Pinning an icon to the top-right corner of a card.'
  },
  {
    title: 'Media Queries (Responsive)',
    category: 'CSS',
    desc: 'Changing CSS based on the screen size (Mobile vs Desktop).',
    code: `@media (max-width: 768px) {\n  .sidebar {\n    display: none; /* Hide sidebar on mobile */\n  }\n}`,
    output: 'Site instantly adapts to iPhones.'
  },

  // --- JAVASCRIPT CORE ---
  {
    title: 'let vs const vs var',
    category: 'JavaScript',
    desc: 'var is old and has confusing scoping rules. let allows reassignment. const cannot be reassigned.',
    code: `const API_KEY = "123"; // Cannot change\nlet score = 0;\nscore = 1; // Allowed\nvar name = "Alice"; // Avoid using var`,
    output: 'Safe and predictable variables.'
  },
  {
    title: 'Arrow Functions',
    category: 'JavaScript',
    desc: 'A shorter syntax for writing functions. They also do not bind their own "this" keyword, which makes them perfect for React callbacks.',
    code: `// Old way\nfunction add(a, b) { return a + b; }\n\n// Arrow Function\nconst add = (a, b) => a + b;`,
    output: 'Clean, concise code.'
  },
  {
    title: 'Array Methods (map, filter, reduce)',
    category: 'JavaScript',
    desc: 'Functional programming methods to manipulate arrays without writing messy "for" loops.',
    code: `const nums = [1, 2, 3];\n// Map: Transform every item\nconst doubled = nums.map(n => n * 2); // [2, 4, 6]\n\n// Filter: Keep only some items\nconst evens = nums.filter(n => n % 2 === 0); // [2]`,
    output: 'Powerful data manipulation in 1 line.'
  },
  {
    title: 'Promises & Async/Await',
    category: 'JavaScript',
    desc: 'Fetching data over the network takes time. Async/Await pauses the code execution until the data arrives from the server.',
    code: `async function getUser() {\n  const res = await fetch('/api/user');\n  const data = await res.json();\n  console.log(data);\n}`,
    output: 'Handles network requests without freezing the browser.'
  },
  {
    title: 'Closures',
    category: 'JavaScript',
    desc: 'A function that remembers the variables from the place it was created, even after that parent function has finished running.',
    code: `function createCounter() {\n  let count = 0; // Private variable\n  return () => { count++; return count; }\n}\nconst counter = createCounter();\nconsole.log(counter()); // 1`,
    output: 'Creates private state in JavaScript.'
  },

  // --- REACT ---
  {
    title: 'JSX',
    category: 'React',
    desc: 'JavaScript XML. Allows you to write HTML directly inside your JavaScript files. React compiles it into standard JS behind the scenes.',
    code: `const name = "Alice";\nreturn <h1>Hello, {name}!</h1>;`,
    output: 'Hello, Alice!'
  },
  {
    title: 'useState Hook',
    category: 'React',
    desc: 'Allows React components to remember data (state) and automatically re-render the UI when that data changes.',
    code: `const [count, setCount] = useState(0);\nreturn <button onClick={() => setCount(count + 1)}>{count}</button>;`,
    output: 'A button that increments its number when clicked.'
  },
  {
    title: 'useEffect Hook',
    category: 'React',
    desc: 'Runs side effects (like fetching data from a database or setting up a timer) after the component renders on the screen.',
    code: `useEffect(() => {\n  document.title = "New Message!";\n  return () => { document.title = "App"; } // Cleanup\n}, []); // Empty array = run only once on load`,
    output: 'Changes the browser tab title.'
  },
  {
    title: 'Props (Properties)',
    category: 'React',
    desc: 'Passing data from a Parent component down to a Child component. Props are read-only.',
    code: `// Parent\n<UserCard name="Alice" age={25} />\n\n// Child\nconst UserCard = (props) => <div>{props.name}</div>;`,
    output: 'Reusable UI components.'
  },

  // --- ADVANCED FRONTEND ---
  {
    title: 'Virtual DOM',
    category: 'Advanced',
    desc: 'Updating the real HTML DOM is slow. React keeps a lightweight copy in memory (Virtual DOM). When state changes, React compares the old and new Virtual DOMs, and only updates the exact pixels that changed.',
    code: `// React does this automatically. You just update state.`,
    output: 'Lightning fast UI updates.'
  },
  {
    title: 'Context API',
    category: 'Advanced',
    desc: 'Passing data (like Dark Mode or logged-in User) to deeply nested components without passing props manually through 10 layers ("Prop Drilling").',
    code: `const ThemeContext = createContext();\n// Down deep in the app:\nconst theme = useContext(ThemeContext);`,
    output: 'Global state management built into React.'
  },
  {
    title: 'Service Workers (PWA)',
    category: 'Advanced',
    desc: 'A background script that allows your website to work completely offline, cache files, and send Push Notifications.',
    code: `navigator.serviceWorker.register('/sw.js');`,
    output: 'Website installs on the phone like a native app.'
  }
];
