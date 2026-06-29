import React, { useState } from 'react';
import { LayoutTemplate, Server, Database, Cloud, Share2, FolderOpen, ArrowRight, Shield, Zap, GitBranch, Layers, Network, CheckCircle, Globe } from 'lucide-react';
import { HeroCard, AnalogyBox, ExpandableCard, BackButton, TabPanel, CodeBlock, InteractiveCode, StepFlow, UltimateConceptGrid } from './components';
import { systemDesignConcepts } from './data_system_design';

export const SystemDesign = ({ setCurrentPage }) => {
  return (
    <div className="page-enter" style={{ padding: '2rem 1.5rem', maxWidth: '1000px', margin: '0 auto', marginTop: '80px' }}>
      <BackButton onClick={() => setCurrentPage('home')} />
      <HeroCard 
        title="System Design (Massive Detail)" eyebrow="Special · Architecture"
        tagline="How to design systems that handle millions of users. Deep dive into Load Balancing, Consistent Hashing, Event-Driven Architecture, and Microservices."
        color="#ffffff" icon={LayoutTemplate}
        chips={['Load Balancing', 'Microservices', 'Saga Pattern', 'Consistent Hashing', 'Message Queues']}
      />
      
      <AnalogyBox color="#ffffff" text="System Design is like city planning. You don't just build a house (a single file of code). You plan where the residential zones (Frontend), industrial zones (Backend), water reservoirs (Database), and highways (Message Queues) go, ensuring they can handle millions of citizens without traffic jams." />

      {/* --- SECTION 1: LOAD BALANCING & CONSISTENT HASHING --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: '#ffffff' }}>
        <Network size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        1. Load Balancing & Hashing
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>When you scale from 1 server to 10 servers, how does the system decide which server gets the incoming user request?</p>
        <TabPanel color="#ffffff" tabs={[
          { label: 'Round Robin', content: (
            <div>
              <p>The simplest Load Balancing algorithm. The Load Balancer gives Request 1 to Server 1, Request 2 to Server 2... and loops back.</p>
              <p><strong>Problem:</strong> What if Server 1 gets stuck on a heavy CPU task? Round Robin keeps blindly sending it more traffic until it crashes.</p>
            </div>
          )},
          { label: 'Least Connections', content: (
            <div>
              <p>A smarter algorithm. The Load Balancer checks the active connections of all 10 servers and routes the new request to the server doing the least amount of work.</p>
            </div>
          )},
          { label: 'Consistent Hashing', content: (
            <div>
              <p><strong>Advanced:</strong> Used in massive distributed caches (like Discord or Reddit).</p>
              <p>Instead of randomly distributing data, you map Servers and User IDs onto a virtual "Hash Ring". When a User connects, their ID hashes to a specific spot on the ring, and they are always routed to the nearest Server.</p>
              <p><strong>Benefit:</strong> If you add or remove a Server, only a tiny fraction of users are reassigned, preventing massive Cache Misses that would otherwise crash the database.</p>
            </div>
          )}
        ]} />
      </div>

      {/* --- SECTION 2: MICROSERVICES VS MONOLITH --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: '#ffffff' }}>
        <Layers size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        2. Monoliths vs Microservices
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="glass-panel p-6" style={{ borderTop: '3px solid #ff4b4b' }}>
          <h4 style={{ margin: '0 0 1rem 0' }}>The Monolith</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Auth, Payments, and Inventory are all compiled into one single massive codebase (e.g., a giant Django or Rails app).</p>
          <ul style={{ fontSize: '0.85rem', marginTop: '1rem' }}>
            <li>✅ Easy to deploy (just 1 server)</li>
            <li>✅ Fast internal function calls</li>
            <li>❌ <strong>Single Point of Failure:</strong> If the Payments code has an infinite loop, the entire website (Auth, Inventory) crashes.</li>
            <li>❌ Hard for 500 engineers to work on safely.</li>
          </ul>
        </div>
        <div className="glass-panel p-6" style={{ borderTop: '3px solid #4bff8b' }}>
          <h4 style={{ margin: '0 0 1rem 0' }}>Microservices</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>The app is split into 20 independent mini-backends that talk over the network (REST/gRPC).</p>
          <ul style={{ fontSize: '0.85rem', marginTop: '1rem' }}>
            <li>✅ <strong>Fault Isolation:</strong> If Payments crashes, Auth and Inventory stay online.</li>
            <li>✅ <strong>Independent Scaling:</strong> You can run 50 Payment servers and only 2 Auth servers.</li>
            <li>❌ Extremely complex to monitor and debug (requires Jaeger Tracing).</li>
          </ul>
        </div>
      </div>

      {/* --- SECTION 3: EVENT-DRIVEN ARCHITECTURE --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: '#ffffff' }}>
        <Zap size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        3. Event-Driven Architecture (Message Queues)
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>In Microservices, having Service A directly call Service B (Synchronous HTTP) is dangerous. If Service B is down, Service A crashes.</p>
        <p><strong>Solution: Async Message Queues (Kafka / RabbitMQ).</strong></p>
        <StepFlow color="#ffffff" steps={[
          { title: '1. The Event', desc: 'User clicks "Buy". The Order Service fires an event into Kafka: "OrderCreated". It DOES NOT wait.' },
          { title: '2. The Broker (Kafka)', desc: 'Kafka safely stores the "OrderCreated" event in a durable queue.' },
          { title: '3. The Consumers', desc: 'The Email Service, Inventory Service, and Shipping Service are all listening to Kafka. They pull the event and process it independently.' }
        ]} />
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '1rem' }}><em>What if the Email Service is down? No problem. Kafka holds the message. When the Email Service boots back up 3 hours later, it reads the backlog and sends the emails. Zero data loss.</em></p>
      </div>

      {/* --- SECTION 4: DISTRIBUTED TRANSACTIONS (SAGA) --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: '#ffffff' }}>
        <GitBranch size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        4. Distributed Transactions (The Saga Pattern)
      </h2>
      <InteractiveCode color="#ffffff" tabs={[
        {
          label: 'The Problem',
          icon: <Shield size={16} />,
          code: `// In a Monolith, this is easy (ACID):\nSTART TRANSACTION;\n  decreaseInventory(item);\n  chargeCreditCard(user);\nCOMMIT;\n\n// But in Microservices, Inventory and Payments \n// are separate servers with separate databases!\n// You cannot do a standard SQL transaction across network bounds.`,
          explanation: (
            <>
              <p>How do you ensure data consistency if the Inventory Service succeeds, but the Payment Service fails a second later? You now have reserved inventory for an unpaid order!</p>
            </>
          )
        },
        {
          label: 'The Saga Pattern',
          icon: <CheckCircle size={16} />,
          code: `// 1. Order Service: Creates Order (Status: PENDING)\n\n// 2. Inventory Service: Reserves Stock (Success)\n\n// 3. Payment Service: Attempts Charge (FAILS! Insufficient Funds)\n\n// 4. Compensation Transactions (The Rollback):\n// The Payment Service publishes a "PaymentFailed" event to Kafka.\n// The Inventory Service listens, and writes a NEW transaction to add the stock back.\n// The Order Service listens, and updates status to FAILED.`,
          explanation: (
            <>
              <p>The <strong>Saga Pattern</strong> solves distributed transactions. Every microservice that performs a local transaction must also provide a <strong>Compensating Transaction</strong> (a rollback function).</p>
              <p>If step 3 fails, the system automatically fires the rollbacks for step 2 and step 1 sequentially.</p>
            </>
          )
        }
      ]} />

      {/* --- SECTION 5: REAL WORLD EXAMPLES --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: '#ffffff' }}>
        <Globe size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        5. Real-World Architecture (How Uber Scales)
      </h2>
      <div className="glass-card p-6" style={{ marginBottom: '2rem' }}>
        <ul style={{ fontSize: '0.95rem' }}>
          <li style={{ marginBottom: '1rem' }}><strong>1. Geospatial Indexing (Quadtrees):</strong> Uber uses complex algorithms to divide the map into tiny squares. When you open the app, it instantly queries only the drivers in your specific square, avoiding a heavy database scan of all drivers on earth.</li>
          <li style={{ marginBottom: '1rem' }}><strong>2. WebSockets:</strong> The live GPS location of your driver moving on the map is pushed to your phone via WebSockets, ensuring low-latency real-time updates without refreshing.</li>
          <li style={{ marginBottom: '1rem' }}><strong>3. Event-Driven Surge Pricing:</strong> As thousands of ride requests hit Kafka, real-time analytics engines (Apache Flink) process the stream to detect high demand in specific squares and instantly trigger price multipliers.</li>
          <li><strong>4. Datacenter Failover:</strong> Uber runs "Active-Active" architecture. If their primary US-East datacenter goes down, global traffic is seamlessly routed to US-West, and databases auto-sync when the primary returns.</li>
        </ul>
      </div>

      {/* --- ULTIMATE CONCEPT GRID --- */}
      <UltimateConceptGrid concepts={systemDesignConcepts} color="#ffffff" />

    </div>
  );
};
