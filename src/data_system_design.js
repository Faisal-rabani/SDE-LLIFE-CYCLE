export const systemDesignConcepts = [
  // SYSTEM DESIGN
  {
    title: 'Monolith vs Microservices',
    category: 'Architecture',
    desc: 'Monolith: The entire application (UI, Business Logic, DB access) is built into one massive codebase. Microservices: Breaking the app down into 50 tiny, independent apps (Billing, Auth, Shipping) that talk via network.',
    code: `// Monolith: Easy to test, hard to scale teams.\n// Microservices: Hard to test, easy to scale teams and servers independently.`,
    output: 'Netflix uses thousands of microservices so a crash in the Recommendations engine doesn\'t break Video Playback.'
  },
  {
    title: 'API Gateway',
    category: 'Architecture',
    desc: 'The single entry point for all frontend requests in a microservice architecture. It routes traffic, authenticates users, and rate limits before hitting the internal services.',
    code: `// Frontend hits: api.netflix.com/play\n// Gateway validates JWT token.\n// Gateway routes request to Internal Video Service at 10.0.0.5:8080.`,
    output: 'Internal microservices remain hidden and secure.'
  },
  {
    title: 'Message Queues (Kafka, RabbitMQ, SQS)',
    category: 'Event-Driven',
    desc: 'Asynchronous communication between microservices. If 1,000,000 users order an item at once, the Database will crash. Instead, put the orders in a Queue. The DB processes them 1 by 1 at its own safe pace.',
    code: `// Publisher: Order Service\nawait queue.publish('new_order', { id: 123 });\n\n// Consumer: Inventory Service\nqueue.consume('new_order', async (order) => { \n  updateInventory(order);\n});`,
    output: 'System survives massive traffic spikes (Black Friday) without crashing.'
  },
  {
    title: 'Caching Strategies',
    category: 'Performance',
    desc: 'Storing heavily accessed data in RAM (Redis) instead of querying the slow Hard Drive (Database).',
    code: `// Cache-Aside Pattern\nlet data = await redis.get('user:1');\nif (!data) {\n  data = await db.query('SELECT * FROM users WHERE id=1');\n  await redis.set('user:1', data, 'EX', 3600); // Store for next time\n}`,
    output: 'Latency drops from 200ms to 2ms.'
  },
  {
    title: 'Content Delivery Network (CDN)',
    category: 'Performance',
    desc: 'Distributing your static files (Images, CSS, JS) to servers all around the world (Edge nodes) so a user in Tokyo downloads images from a Tokyo server, not a New York server.',
    code: `// AWS CloudFront, Cloudflare, Fastly\n<img src="https://cdn.myapp.com/hero.jpg" />`,
    output: 'Global loading times decrease massively.'
  },
  {
    title: 'Circuit Breaker Pattern',
    category: 'Fault Tolerance',
    desc: 'If the Payment Microservice goes down, requests will queue up and eventually crash the whole system. A Circuit Breaker detects the failure and instantly returns an error ("fails fast") until the service recovers.',
    code: `const breaker = new CircuitBreaker(makePayment, { errorThresholdPercentage: 50, resetTimeout: 30000 });\n\nbreaker.fire(paymentDetails).catch(err => console.log("Payment service offline"));`,
    output: 'Prevents cascading failures across the entire system.'
  },
  {
    title: 'Saga Pattern (Distributed Transactions)',
    category: 'Data Consistency',
    desc: 'In a monolith, you use ACID DB transactions. In Microservices, you cannot lock databases across different servers. The Saga pattern uses a sequence of local transactions and compensating (rollback) events.',
    code: `1. Order Service creates Order (Pending).\n2. Payment Service charges Credit Card (Success).\n3. Inventory Service reserves Item (FAILED - Out of stock!).\n4. Saga triggers Compensating Event -> Payment Service refunds Credit Card.`,
    output: 'Data remains consistent even if one microservice fails.'
  },
  {
    title: 'Consistent Hashing',
    category: 'Database Scaling',
    desc: 'When you shard your database across 5 servers, how do you know which server holds User #123? Consistent Hashing maps data to servers in a ring, so if you add a 6th server, you only have to move a small fraction of data, not rebalance the whole DB.',
    code: `hash = hashFunction("User123")\nserver = serverRing.getServer(hash)`,
    output: 'Massive elastic scalability without downtime.'
  }
];
