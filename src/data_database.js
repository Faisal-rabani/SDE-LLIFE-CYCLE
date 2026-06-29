export const databaseRoadmap = {
  "SQL Basics": [
    "Relational Theory (Tables, Rows, Columns)",
    "Primary Keys & Foreign Keys",
    "CRUD Operations (SELECT, INSERT, UPDATE, DELETE)",
    "Data Types (VARCHAR, INT, BOOLEAN)"
  ],
  "Advanced SQL": [
    "Joins (INNER, LEFT, RIGHT, FULL)",
    "Indexes & B-Trees",
    "Transactions & ACID Properties",
    "Stored Procedures & Triggers",
    "Normalization (1NF, 2NF, 3NF)"
  ],
  "NoSQL Databases": [
    "Document Stores (MongoDB)",
    "Key-Value Stores (Redis)",
    "Wide-Column Stores (Cassandra/DynamoDB)",
    "Graph Databases (Neo4j)"
  ],
  "Database Architecture": [
    "ORMs (Prisma, Sequelize)",
    "Sharding & Partitioning",
    "Replication (Master-Slave)",
    "CAP Theorem"
  ]
};

export const databaseConcepts = [
  // --- FOUNDATIONS ---
  {
    title: 'Tables, Rows, Columns',
    category: 'SQL Basics',
    desc: 'A Database is like an Excel workbook. A Table is a spreadsheet. A Column is a property (e.g. Email). A Row is a single record (e.g. Alice\'s data).',
    code: `CREATE TABLE users (\n  id INT,\n  name VARCHAR(100),\n  email VARCHAR(100)\n);`,
    output: 'Creates a structured grid to hold data.'
  },
  {
    title: 'Primary Key & Foreign Key',
    category: 'SQL Basics',
    desc: 'Primary Key (PK): A unique ID for a row (like a Social Security Number). Foreign Key (FK): A column that references the PK of another table to link them together.',
    code: `// users (id: 1, name: Alice)\n// orders (id: 55, total: 100, user_id: 1) <- user_id is the FK linking to Alice`,
    output: 'Maintains data integrity and relationship logic.'
  },

  // SQL
  {
    title: 'SQL Basics (CRUD)',
    category: 'Relational (SQL)',
    desc: 'The fundamental commands to interact with a relational database: Create, Read, Update, Delete.',
    code: `SELECT name, age FROM users WHERE age > 18;\nINSERT INTO users (name, age) VALUES ('Alice', 25);\nUPDATE users SET age = 26 WHERE name = 'Alice';\nDELETE FROM users WHERE age < 18;`,
    output: 'Returns exactly the columns requested. Changes persist on disk.'
  },
  {
    title: 'SQL Joins',
    category: 'Relational (SQL)',
    desc: 'Combining rows from two or more tables based on a related column between them (Primary/Foreign Keys).',
    code: `SELECT users.name, orders.amount \nFROM users\nINNER JOIN orders ON users.id = orders.user_id;`,
    output: 'Returns only users who have made an order, combining their data into a single row.'
  },
  {
    title: 'Indexes & Query Optimization',
    category: 'Relational (SQL)',
    desc: 'Searching a million rows sequentially (O(n)) is slow. An Index uses a B-Tree (O(log n)) to find data instantly.',
    code: `CREATE INDEX idx_user_email ON users(email);\n// Now, searching by email takes milliseconds instead of seconds.`,
    output: 'Query time drops from 500ms to 2ms.'
  },
  {
    title: 'Transactions & ACID',
    category: 'Relational (SQL)',
    desc: 'Atomicity, Consistency, Isolation, Durability. Ensures that if part of a transaction fails, the entire thing rolls back (crucial for banking).',
    code: `BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1; -- Deduct Sender\nUPDATE accounts SET balance = balance + 100 WHERE id = 2; -- Add Receiver\nCOMMIT; -- If either fails, we run ROLLBACK instead.`,
    output: 'Money is never accidentally created or destroyed.'
  },
  {
    title: 'Stored Procedures & Triggers',
    category: 'Relational (SQL)',
    desc: 'Running logic directly inside the database engine instead of the backend server.',
    code: `CREATE TRIGGER audit_log\nAFTER UPDATE ON users\nFOR EACH ROW\nINSERT INTO logs (user_id, action) VALUES (NEW.id, 'updated');`,
    output: 'Every time a user updates their profile, a log is silently inserted without the backend doing anything.'
  },
  {
    title: 'Normalization (1NF, 2NF, 3NF)',
    category: 'Relational (SQL)',
    desc: 'Structuring tables to eliminate data redundancy (e.g., storing a City Name once in a Cities table, rather than 10,000 times in the Users table).',
    code: `// BAD: (id: 1, name: "Alice", city: "New York", zip: "10001")\n// GOOD: \n// users (id: 1, name: "Alice", address_id: 5)\n// addresses (id: 5, city_id: 9, zip: "10001")`,
    output: 'Saves massive amounts of disk space and prevents anomaly errors on updates.'
  },

  // NOSQL
  {
    title: 'MongoDB (Documents)',
    category: 'NoSQL',
    desc: 'Stores data as massive JSON-like objects (BSON). There are no strict schemas or foreign keys.',
    code: `db.users.insertOne({\n  name: "Alice",\n  age: 25,\n  hobbies: ["Reading", "Hiking"], // Arrays are allowed!\n  address: { city: "NY", zip: "10001" } // Nested objects allowed!\n});`,
    output: 'Extreme flexibility. You can add a new field to one user without altering the entire database.'
  },
  {
    title: 'Redis (Caching & Pub/Sub)',
    category: 'NoSQL',
    desc: 'Stores data directly in RAM instead of the hard drive. 1000x faster than PostgreSQL. Used for caching leaderboards or session tokens.',
    code: `// Key-Value Store\nredis.set('top_player', 'Alice', 'EX', 3600); // Expires in 1 hr\nconst player = await redis.get('top_player');`,
    output: 'Retrieves data in 0.1ms.'
  },
  {
    title: 'Cassandra & DynamoDB',
    category: 'NoSQL',
    desc: 'Wide-column stores designed for absolute maximum write speeds and infinite horizontal scaling (Used by Netflix, Amazon).',
    code: `// DynamoDB Single-Table Design\n// Partition Key: USER#123\n// Sort Key: ORDER#456`,
    output: 'Consistent single-digit millisecond latency at any scale.'
  },

  // ORMs
  {
    title: 'Prisma & Sequelize',
    category: 'ORMs',
    desc: 'Object-Relational Mapping. Writing database queries using JavaScript/TypeScript instead of raw SQL strings.',
    code: `// Prisma (TypeScript)\nconst user = await prisma.user.findUnique({\n  where: { email: 'alice@test.com' },\n  include: { posts: true } // Automatically joins the Posts table!\n});`,
    output: 'Full autocomplete in your IDE and protection against SQL Injection.'
  },

  // DB DESIGN
  {
    title: 'ER Diagrams',
    category: 'Database Design',
    desc: 'Entity-Relationship Diagrams. Visualizing how tables connect (1-to-1, 1-to-Many, Many-to-Many).',
    code: `[Users] 1 -- * [Orders]\n[Orders] * -- * [Products] (Requires a Join Table)`,
    output: 'A blueprint of the database architecture.'
  },
  {
    title: 'Sharding & Partitioning',
    category: 'Database Design',
    desc: 'When a database gets too big for one hard drive (10TB+), you split it across multiple servers.',
    code: `// Shard 1 (Server A): Users A-M\n// Shard 2 (Server B): Users N-Z`,
    output: 'Infinite scaling by adding more cheap servers instead of buying one $50,000 supercomputer.'
  },
  {
    title: 'CAP Theorem',
    category: 'Database Design',
    desc: 'Consistency, Availability, Partition Tolerance. You can only pick TWO in a distributed system when a network cable is cut.',
    code: `// SQL Databases pick Consistency (CP) - "Wait, let me make sure data is exact"\n// NoSQL Databases pick Availability (AP) - "I might serve slightly stale data, but I will never go down"`,
    output: 'Tradeoffs dictate the entire database architecture.'
  }
];
