import React, { useState } from 'react';
import { Database, Cloud, Table, Code2, Play, GitBranch, Layers, Shield, Zap, Search, Activity, Lock, Box, ArrowRight, Share2, Server, FileCode } from 'lucide-react';
import { HeroCard, AnalogyBox, StepFlow, DataTable, TabPanel, ExpandableCard, CodeBlock, BackButton, InteractiveCode, UltimateConceptGrid, RoadmapList } from './components';
import { databaseConcepts, databaseRoadmap } from './data_database';
import { infraConcepts, infraRoadmap } from './data_infra';

export const DatabaseLayer = ({ setCurrentPage }) => {
  return (
    <div className="page-enter" style={{ padding: '2rem 1.5rem', maxWidth: '1000px', margin: '0 auto', marginTop: '80px' }}>
      <BackButton onClick={() => setCurrentPage('home')} />
      <HeroCard 
        title="Database Mastery (Massive Detail)" eyebrow="Layer 04 · Database"
        tagline="The persistent memory of your application. Deep dive into ACID, CAP Theorem, Sharding, Replication, Indexing, and advanced data models."
        color="var(--accent-database)" icon={Database}
        chips={['SQL vs NoSQL', 'ACID', 'Sharding', 'B-Trees', 'Graph DBs', 'Time-Series']}
      />
      
      <AnalogyBox color="var(--accent-database)" text="Think of the Database like an infinite library. SQL is a highly organized filing cabinet with strict rules. NoSQL is a massive pile of folders where anything goes. Indexing is the library catalog card that prevents you from having to check every single book one by one." />

      {/* --- SECTION 1: ACID PROPERTIES --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-database)' }}>
        <Shield size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        1. ACID Properties (Data Integrity)
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>Relational databases (like PostgreSQL) guarantee data safety through ACID compliance. This is mandatory for financial systems.</p>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1.5rem', marginTop: '1.5rem' }}>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-database)' }}>A: Atomicity</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>"All or Nothing". If you transfer $100 from Alice to Bob, the DB subtracts $100 from Alice and adds $100 to Bob. If the server crashes in between, the entire transaction is rolled back. Alice never loses her money.</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-database)' }}>C: Consistency</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>The database must always follow its own rules (like foreign keys and unique constraints). You cannot commit data that violates the schema.</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-database)' }}>I: Isolation</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>If two users try to buy the last concert ticket at the exact same millisecond, the database handles them sequentially. One gets the ticket, the other gets an error.</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-database)' }}>D: Durability</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Once a transaction is confirmed, it is written to non-volatile SSD memory. Even if you pull the power plug on the server, the data survives.</p>
          </div>
        </div>
      </div>

      {/* --- SECTION 2: CAP THEOREM --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-database)' }}>
        <Layers size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        2. The CAP Theorem
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>In distributed systems (multiple database servers), it is physically impossible to guarantee all three of the following simultaneously when a network failure occurs:</p>
        <DataTable headers={['Property', 'Definition']} rows={[
          ['Consistency', 'Every read receives the most recent write. All nodes have the exact same data instantly.'],
          ['Availability', 'Every request receives a response, without guarantee that it contains the most recent write.'],
          ['Partition Tolerance', 'The system continues to operate despite an arbitrary number of messages being dropped by the network.']
        ]} />
        <p style={{ marginTop: '1.5rem' }}><strong>You must choose two:</strong></p>
        <ul>
          <li><strong>CP (MongoDB, HBase):</strong> If a network link breaks, the system shuts down writes to prevent data mismatch (favors Consistency over Availability).</li>
          <li><strong>AP (Cassandra, DynamoDB):</strong> If a network link breaks, the system keeps accepting writes. Data might be temporarily mismatched, but it resolves itself later (Eventual Consistency).</li>
        </ul>
      </div>

      {/* --- SECTION 3: ADVANCED SCALING --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-database)' }}>
        <Activity size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        3. Database Scaling & Architecture
      </h2>

      <h3>Replication (Master-Slave)</h3>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>If you have millions of users reading data, a single database will melt. We solve this with <strong>Replication</strong>.</p>
        <ul>
          <li><strong>Master DB (Write-Heavy):</strong> Only receives INSERT/UPDATE/DELETE requests.</li>
          <li><strong>Read Replicas (Slaves):</strong> Exact copies of the Master. The Master streams changes to them asynchronously. The Backend sends all SELECT queries to the Replicas.</li>
        </ul>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '1rem' }}><em>Problem: Replication Lag. If a user posts a photo (Write to Master) and immediately refreshes the page (Read from Replica), the photo might not show up for 500ms because the data hasn't synced yet.</em></p>
      </div>

      <h3>Sharding (Horizontal Partitioning)</h3>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>If your database hits 10 Terabytes, it can no longer fit on one physical hard drive. You must <strong>Shard</strong> the database.</p>
        <p>Sharding splits the table into pieces across multiple physical servers based on a Shard Key (e.g., `user_id`).</p>
        <div style={{ padding: '1rem', background: '#0a0e14', borderRadius: '8px', border: '1px solid var(--border)' }}>
          <p style={{ margin: 0, fontFamily: 'monospace', color: '#c9d1d9' }}>Server A: Holds Users with ID 1 to 1,000,000</p>
          <p style={{ margin: 0, fontFamily: 'monospace', color: '#c9d1d9' }}>Server B: Holds Users with ID 1,000,001 to 2,000,000</p>
          <p style={{ margin: 0, fontFamily: 'monospace', color: '#c9d1d9' }}>Server C: Holds Users with ID 2,000,001 to 3,000,000</p>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '1rem' }}><em>Danger: If a celebrity is on Server A, Server A might get overwhelmed with reads while Server B and C are asleep (known as a "Hot Spot").</em></p>
      </div>

      {/* --- SECTION 4: INDEXING --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-database)' }}>
        <Search size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        4. B-Tree Indexing (O(log n))
      </h2>
      <InteractiveCode color="var(--accent-database)" tabs={[
        {
          label: 'Without Index (Full Table Scan)',
          icon: <Table size={16} />,
          code: `SELECT * FROM users WHERE email = 'john@example.com';`,
          explanation: (
            <>
              <p>If you have 10 million users, the database physically reads row 1, row 2, row 3... all the way to 10,000,000 to find John.</p>
              <p>This is a <strong>Full Table Scan</strong> `O(N)` and it will crash your server.</p>
            </>
          )
        },
        {
          label: 'With B-Tree Index',
          icon: <Share2 size={16} />,
          code: `CREATE INDEX idx_user_email ON users(email);\n\nSELECT * FROM users WHERE email = 'john@example.com';`,
          explanation: (
            <>
              <p>The database creates a separate, sorted Data Structure (a B-Tree). It acts like a phone book.</p>
              <p>Because the B-Tree is sorted alphabetically, the database uses Binary Search `O(log N)` to find John in exactly 23 jumps instead of 10,000,000 jumps!</p>
              <p><strong>Warning:</strong> Indexes speed up READS, but slow down WRITES. Every time you insert a new user, the database must rebalance the B-Tree.</p>
            </>
          )
        }
      ]} />

      {/* --- SECTION 5: ADVANCED DB TYPES --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-database)' }}>
        <Box size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        5. Database Paradigms (Beyond SQL/NoSQL)
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1rem', marginBottom: '2rem' }}>
        <ExpandableCard title="1. Graph Databases (Neo4j)" color="var(--accent-database)" badge="Social"
          content={<div>
            <p>Designed to map relationships (Nodes and Edges). Standard SQL is terrible at finding "Friends of Friends of Friends" (requires 3 heavy JOINs).</p>
            <p>Graph DBs are used by Facebook and LinkedIn to calculate social graphs instantly.</p>
          </div>} />
        <ExpandableCard title="2. Time-Series DBs (InfluxDB)" color="var(--accent-database)" badge="Metrics"
          content={<div>
            <p>Optimized for appending data sequentially based on timestamps (e.g., IoT temperature sensors, stock market tickers). Highly compressed and optimized for range queries like "Get average price over last 3 hours".</p>
          </div>} />
        <ExpandableCard title="3. Vector Databases (Pinecone)" color="var(--accent-database)" badge="AI/ML"
          content={<div>
            <p>The backbone of modern AI (ChatGPT). Text/images are converted into arrays of numbers (Embeddings). The Vector DB performs math (Cosine Similarity) to find text that is "semantically similar" to your query, rather than matching exact keywords.</p>
          </div>} />
        <ExpandableCard title="4. Columnar DBs (Cassandra/Redshift)" color="var(--accent-database)" badge="Analytics"
          content={<div>
            <p>Standard SQL stores data by Row. Columnar DBs store data by Column. This is terrible for inserting single users, but incredible for Analytics/Data Warehouses where you need to run `SUM(revenue)` across 5 billion rows instantly.</p>
          </div>} />
      </div>

      {/* --- ROADMAP --- */}
      <RoadmapList title="Roadmap of Database Architecture" color="var(--accent-database)" roadmap={databaseRoadmap} />

      {/* --- ULTIMATE CONCEPT GRID --- */}
      <UltimateConceptGrid concepts={databaseConcepts} color="var(--accent-database)" />

    </div>
  );
};

export const InfraLayer = ({ setCurrentPage }) => {
  return (
    <div className="page-enter" style={{ padding: '2rem 1.5rem', maxWidth: '1000px', margin: '0 auto', marginTop: '80px' }}>
      <BackButton onClick={() => setCurrentPage('home')} />
      <HeroCard 
        title="Infrastructure & Cloud (Massive Detail)" eyebrow="Layer 08 · Infra"
        tagline="The physical computers, virtual machines, networking, and orchestration engines that run the code globally."
        color="var(--accent-infra)" icon={Cloud}
        chips={['Docker', 'Kubernetes', 'AWS', 'Terraform', 'VPC', 'Serverless']}
      />
      
      <AnalogyBox color="var(--accent-infra)" text="Infrastructure is the physical land, roads, and power grid. Docker is a shipping container that holds your house. Kubernetes is the fleet manager that automatically duplicates your house onto empty land when traffic increases. AWS is the company that owns the land." />

      {/* --- SECTION 1: CONTAINERIZATION --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-infra)' }}>
        <Box size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        1. Docker & Containerization
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>Before Docker, code worked on a developer's laptop but crashed on the server because the server had the wrong version of Node.js installed.</p>
        <p>Docker solves this by packaging the <strong>Code + OS + Dependencies</strong> into a single zip-like file (an Image). If the container runs on your laptop, it will run identically on AWS.</p>
        <InteractiveCode color="var(--accent-infra)" tabs={[
          {
            label: 'Dockerfile (Line by Line)',
            icon: <Code2 size={16} />,
            code: `# 1. Start from a lightweight Linux OS with Node pre-installed\nFROM node:18-alpine\n\n# 2. Create a folder inside the Linux container\nWORKDIR /app\n\n# 3. Copy package.json first (for caching efficiency)\nCOPY package*.json ./\n\n# 4. Install dependencies inside the container\nRUN npm install --production\n\n# 5. Copy the rest of the application code\nCOPY . .\n\n# 6. Expose the port\nEXPOSE 3000\n\n# 7. Start the server\nCMD ["node", "server.js"]`,
            explanation: (
              <>
                <p>A Dockerfile is a blueprint. Notice how we copy `package.json` and run `npm install` BEFORE copying the rest of the code? This utilizes Docker's <strong>Layer Caching</strong>. If you only change a JS file, Docker skips the slow `npm install` step on the next build.</p>
              </>
            )
          },
          {
            label: 'Docker Compose',
            icon: <Layers size={16} />,
            code: `version: '3.8'\nservices:\n  api:\n    build: ./api\n    ports:\n      - "3000:3000"\n    depends_on:\n      - db\n      - redis\n\n  db:\n    image: postgres:14\n    environment:\n      POSTGRES_PASSWORD: secret\n\n  redis:\n    image: redis:alpine`,
            explanation: (
              <>
                <p>Instead of manually starting the API, Postgres, and Redis containers one by one, `docker-compose.yml` allows you to spin up the entire architecture on your local machine with a single command: <code>docker-compose up</code>.</p>
              </>
            )
          }
        ]} />
      </div>

      {/* --- SECTION 2: KUBERNETES --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-infra)' }}>
        <Cloud size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        2. Kubernetes (K8s) Orchestration
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>Docker runs a single container. But what if you have 500 containers running across 20 physical servers? How do they talk to each other? What if Server #4 physically catches on fire?</p>
        <p><strong>Kubernetes</strong> is the orchestrator. If a server dies, K8s notices instantly and respawns the lost containers onto healthy servers automatically.</p>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1.5rem', marginTop: '1.5rem' }}>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-infra)' }}>Pod</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>The smallest unit in K8s. A wrapper around your Docker container. If the app crashes, the Pod is killed and recreated.</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-infra)' }}>Deployment</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>The blueprint that says: "I want exactly 5 Pods of my API running at all times."</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-infra)' }}>Service (ClusterIP)</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>An internal Load Balancer. It gives a static IP to a group of Pods so they can be found by other internal services.</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-infra)' }}>Ingress</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>The gateway to the outside world. It maps domains (like <code>api.myapp.com</code>) to the internal Services.</p>
          </div>
        </div>
      </div>

      {/* --- SECTION 3: AWS NETWORKING (VPC) --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-infra)' }}>
        <Shield size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        3. AWS & Cloud Networking (VPC)
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>Security starts at the network layer. You never expose databases to the public internet.</p>
        <StepFlow color="var(--accent-infra)" steps={[
          { title: 'VPC', desc: 'Virtual Private Cloud. A logically isolated private network in AWS.' },
          { title: 'Public Subnet', desc: 'Can be reached from the internet. We put Load Balancers and NAT Gateways here.' },
          { title: 'Private Subnet', desc: 'Has no internet access. We put Node.js servers and Databases here so hackers cannot reach them.' },
          { title: 'Security Groups', desc: 'Virtual Firewalls. E.g., "The Database is ONLY allowed to accept traffic from the Node.js server IPs, block everything else."' }
        ]} />
      </div>

      {/* --- SECTION 4: INFRASTRUCTURE AS CODE --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-infra)' }}>
        <FileCode size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        4. Infrastructure as Code (Terraform)
      </h2>
      <InteractiveCode color="var(--accent-infra)" tabs={[
        {
          label: 'Terraform (HCL)',
          icon: <Code2 size={16} />,
          code: `provider "aws" {\n  region = "us-east-1"\n}\n\n# Create an EC2 Server\nresource "aws_instance" "web" {\n  ami           = "ami-0c55b159cbfafe1f0"\n  instance_type = "t3.micro"\n\n  tags = {\n    Name = "Production-API"\n  }\n}\n\n# Create a Database\nresource "aws_db_instance" "postgres" {\n  engine         = "postgres"\n  instance_class = "db.t3.medium"\n  allocated_storage = 50\n}`,
          explanation: (
            <>
              <p>Clicking around the AWS Console to create servers is terrible. If you make a mistake, you can't undo it, and you can't replicate it.</p>
              <p><strong>Terraform</strong> allows you to write your servers as code. You push this code to GitHub, and Terraform makes API calls to AWS to physically provision the servers. If you destroy the servers, you can run <code>terraform apply</code> to rebuild the exact 100-server architecture in 2 minutes.</p>
            </>
          )
        }
      ]} />

      {/* --- ROADMAP --- */}
      <RoadmapList title="Roadmap of Infrastructure" color="var(--accent-infra)" roadmap={infraRoadmap} />

      {/* --- ULTIMATE CONCEPT GRID --- */}
      <UltimateConceptGrid concepts={infraConcepts} color="var(--accent-infra)" />

    </div>
  );
};
