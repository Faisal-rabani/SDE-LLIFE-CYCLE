export const backendRoadmap = {
  "Internet & Networking": [
    "DNS (Domain Name System)",
    "TCP/IP & UDP",
    "HTTP / HTTPS Protocols",
    "Ports and Sockets"
  ],
  "Core Backend Concepts": [
    "RESTful API Design",
    "HTTP Methods (GET, POST, PUT, DELETE)",
    "Status Codes (200, 404, 500)",
    "Cookies, Sessions & Tokens",
    "CORS (Cross-Origin Resource Sharing)"
  ],
  "Node.js & Express": [
    "V8 Engine & Event Loop",
    "Streams & Buffers",
    "Middleware Architecture",
    "Routing and Controllers",
    "File System (fs) & Path"
  ],
  "Advanced Backend": [
    "GraphQL & gRPC",
    "WebSockets & Socket.io",
    "Rate Limiting & Throttling",
    "Background Workers (Redis/Bull)",
    "Caching (Redis / Memcached)",
    "Load Balancing"
  ]
};

export const backendConcepts = [
  // INTERNET BASICS
  {
    title: 'DNS (Domain Name System)',
    category: 'Internet',
    desc: 'The phonebook of the internet. It converts human-readable names (google.com) into IP addresses (8.8.8.8) so computers can connect.',
    code: `// Node.js DNS Lookup\nconst dns = require('dns');\ndns.lookup('google.com', (err, address) => {\n  console.log('IP:', address);\n});`,
    output: 'IP: 142.250.190.46'
  },
  {
    title: 'TCP/IP (Transmission Control Protocol)',
    category: 'Internet',
    desc: 'The protocol that guarantees data packets arrive in perfect order without data loss. If a packet is lost, it asks for it again.',
    code: `// Creating a raw TCP Server in Node\nconst net = require('net');\nconst server = net.createServer((socket) => {\n  socket.write('Hello TCP Client\\n');\n});\nserver.listen(8080);`,
    output: 'Raw byte transmission without HTTP headers.'
  },
  
  // HTTP BASICS
  {
    title: 'HTTP Methods (GET, POST, PUT, DELETE)',
    category: 'Core Concepts',
    desc: 'The vocabulary of the web. GET fetches data. POST creates data. PUT replaces data. DELETE removes data. PATCH updates part of the data.',
    code: `app.get('/users', getUsers);\napp.post('/users', createUser);\napp.delete('/users/:id', deleteUser);`,
    output: 'Standardized communication.'
  },
  {
    title: 'HTTP Status Codes',
    category: 'Core Concepts',
    desc: 'The universal language of servers communicating success or failure.',
    code: `200 OK (Success)\n201 Created (POST success)\n400 Bad Request (Invalid data sent)\n401 Unauthorized (Not logged in)\n403 Forbidden (Logged in, but lack admin rights)\n404 Not Found (URL invalid)\n500 Internal Server Error (Backend crashed)`,
    output: 'The frontend instantly knows how to handle the response.'
  },
  {
    title: 'Headers (Req/Res)',
    category: 'Core Concepts',
    desc: 'Hidden metadata sent with every HTTP request. Used for Authorization tokens, Content-Type (JSON), and Caching.',
    code: `fetch('/api/data', {\n  headers: {\n    'Authorization': 'Bearer myToken123',\n    'Content-Type': 'application/json'\n  }\n});`,
    output: 'Server securely validates the request.'
  },
  {
    title: 'Cookies & CORS',
    category: 'Core Concepts',
    desc: 'Cookies store data in the browser automatically. CORS (Cross-Origin Resource Sharing) prevents evil.com from making API requests to yourbank.com on your behalf.',
    code: `// Express.js CORS Setup\nconst cors = require('cors');\napp.use(cors({\n  origin: 'https://mywebsite.com',\n  credentials: true // Allow cookies\n}));`,
    output: 'Browser blocks requests from any domain other than mywebsite.com.'
  },

  // NODE.JS
  {
    title: 'Node.js Event Loop',
    category: 'Node.js',
    desc: 'The core C++ libuv engine that allows single-threaded Node.js to handle 10,000 simultaneous connections without crashing.',
    code: `console.log("1. Start");\nsetTimeout(() => console.log("3. Timeout"), 0);\nPromise.resolve().then(() => console.log("2. Microtask"));`,
    output: '1. Start -> 2. Microtask -> 3. Timeout. (Microtasks execute before the next Event Loop tick).'
  },
  {
    title: 'Streams & Buffers',
    category: 'Node.js',
    desc: 'If you try to load a 10GB video into memory, Node.js will crash (heap out of memory). Streams read the file in tiny chunks (Buffers).',
    code: `const fs = require('fs');\n// Bad: fs.readFileSync('10gb.mp4'); (CRASH)\n\n// Good: Stream it 64KB at a time\nconst readStream = fs.createReadStream('10gb.mp4');\nreadStream.pipe(res); // Send directly to user`,
    output: 'User starts watching the video instantly, Server uses only 64KB of RAM.'
  },
  {
    title: 'Express.js Middleware',
    category: 'Node.js',
    desc: 'Functions that execute sequentially during the lifecycle of an HTTP request. Good for logging or authentication.',
    code: `// Custom Logger Middleware\napp.use((req, res, next) => {\n  console.log(\`[$\{new Date()}] $\{req.method} $\{req.url}\`);\n  next(); // Move to the actual route handler\n});`,
    output: '[2024-01-01] GET /users'
  },
  {
    title: 'Cluster & Worker Threads',
    category: 'Node.js',
    desc: 'Node.js only uses 1 CPU core by default. Cluster forks the Node process to use all 8 cores on your server.',
    code: `const cluster = require('cluster');\nconst os = require('os');\n\nif (cluster.isMaster) {\n  for (let i = 0; i < os.cpus().length; i++) {\n    cluster.fork();\n  }\n} else {\n  app.listen(3000);\n}`,
    output: 'Throughput increases by 800%.'
  },

  // OTHER BACKEND LANGUAGES
  {
    title: 'Python (Django / FastAPI)',
    category: 'Other Backend',
    desc: 'Django is a massive "batteries-included" framework used by Instagram. FastAPI is modern, ultra-fast, and built on async/await.',
    code: `# FastAPI Example\nfrom fastapi import FastAPI\napp = FastAPI()\n\n@app.get("/")\nasync def root():\n    return {"message": "Hello World"}`,
    output: 'Generates automatic Swagger/OpenAPI documentation instantly.'
  },
  {
    title: 'Java (Spring Boot)',
    category: 'Other Backend',
    desc: 'The absolute king of Enterprise software (Banks, Netflix, Amazon). Strongly typed, highly structured, heavy on Dependency Injection.',
    code: `@RestController\npublic class HelloController {\n  @GetMapping("/")\n  public String index() {\n    return "Greetings from Spring Boot!";\n  }\n}`,
    output: 'Extremely scalable, but requires massive boilerplate.'
  },
  {
    title: 'Go (Golang)',
    category: 'Other Backend',
    desc: 'Created by Google. Compiles to raw binary. Insanely fast. Native concurrency using Goroutines instead of threads.',
    code: `func main() {\n  // Run 100,000 lightweight goroutines instantly\n  for i := 0; i < 100000; i++ {\n    go doHeavyWork()\n  }\n}`,
    output: 'Go handles 100,000 goroutines using barely any RAM.'
  },

  // BONUS ADVANCED
  {
    title: 'Rate Limiting',
    category: 'Advanced',
    desc: 'Preventing abuse, scraping, or DDoS attacks by limiting how many requests an IP can make per minute.',
    code: `const rateLimit = require('express-rate-limit');\nconst limiter = rateLimit({\n  windowMs: 15 * 60 * 1000, // 15 minutes\n  max: 100 // Limit each IP to 100 requests\n});\napp.use(limiter);`,
    output: 'On the 101st request: HTTP 429 Too Many Requests.'
  },
  {
    title: 'Pagination (Offset vs Keyset)',
    category: 'Advanced',
    desc: 'You cannot return 1,000,000 users in one API call. You must slice the data.',
    code: `// Offset Pagination: Skip 1000 rows (Slow for large DBs)\nSELECT * FROM users LIMIT 10 OFFSET 1000;\n\n// Keyset Pagination: Fetch after last seen ID (Lightning fast)\nSELECT * FROM users WHERE id > 1000 LIMIT 10;`,
    output: 'DB query drops from 1.5 seconds to 3 milliseconds.'
  },
  {
    title: 'Real-time Systems (Socket.io)',
    category: 'Advanced',
    desc: 'WebSockets keep an open, persistent connection between the browser and server. Used for Chat Apps and Live Trading.',
    code: `// Server\nio.on('connection', (socket) => {\n  socket.on('chat message', (msg) => {\n    io.emit('chat message', msg); // Broadcast to everyone\n  });\n});`,
    output: 'All 5,000 connected users receive the chat message in < 50 milliseconds.'
  }
];
