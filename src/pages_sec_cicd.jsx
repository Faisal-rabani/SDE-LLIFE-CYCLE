import React, { useState } from 'react';
import { Shield, GitBranch, Play, CheckCircle, XCircle, Code2, Lock, Cloud, Key, Server, RefreshCw } from 'lucide-react';
import { HeroCard, AnalogyBox, StepFlow, DataTable, ExpandableCard, BackButton, InteractiveCode, TabPanel, UltimateConceptGrid, CodeBlock } from './components';
import { securityConcepts } from './data_security';
import { cicdConcepts } from './data_cicd';

export const Security = ({ setCurrentPage }) => {
  return (
    <div className="page-enter" style={{ padding: '2rem 1.5rem', maxWidth: '1000px', margin: '0 auto', marginTop: '80px' }}>
      <BackButton onClick={() => setCurrentPage('home')} />
      <HeroCard 
        title="Security & Identity (Massive Detail)" eyebrow="Layer 05 · Security"
        tagline="Protecting data, authenticating users, and preventing malicious attacks. Deep dive into OAuth, JWTs, OWASP, CSP, and Cryptography."
        color="var(--accent-security)" icon={Shield}
        chips={['Zero Trust', 'Encryption', 'OAuth 2.0', 'JWT Anatomy', 'OWASP Top 10', 'CSP']}
      />
      
      <AnalogyBox color="var(--accent-security)" text="Think of Security like an ultra-secure Bank Vault. IAM (Identity) is the ID check at the door. Zero Trust means even if you're inside the bank, you still need to prove who you are to open every single door. WAF is the metal detector. OAuth is giving your accountant a key that only opens the deposit box, not the withdrawal box." />

      {/* --- SECTION 1: JWT & TOKENS --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-security)' }}>
        <Key size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        1. JSON Web Tokens (JWT) Anatomy
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>A JWT is a string (e.g., <code>eyJhb...</code>) that proves a user is logged in. It does NOT require a database lookup to verify, saving massive backend CPU cycles.</p>
        <InteractiveCode color="var(--accent-security)" tabs={[
          {
            label: '1. Header (Red)',
            icon: <Code2 size={16} />,
            code: `{\n  "alg": "HS256",\n  "typ": "JWT"\n}`,
            explanation: <p>Tells the backend what encryption algorithm was used to sign the token.</p>
          },
          {
            label: '2. Payload (Purple)',
            icon: <Server size={16} />,
            code: `{\n  "sub": "1234567890",\n  "name": "John Doe",\n  "admin": true,\n  "iat": 1516239022\n}`,
            explanation: <p>The actual user data. <strong>WARNING:</strong> This is only encoded (Base64), NOT encrypted. Anyone can read it. Never put passwords in the payload!</p>
          },
          {
            label: '3. Signature (Blue)',
            icon: <Shield size={16} />,
            code: `HMACSHA256(\n  base64UrlEncode(header) + "." +\n  base64UrlEncode(payload),\n  "your-256-bit-secret"\n)`,
            explanation: <p>The Magic. The backend hashes the Header + Payload using a <strong>Secret Key</strong> only the backend knows. If a hacker alters the payload to `admin: true`, the Signature will fail validation, and the backend blocks the request.</p>
          }
        ]} />
      </div>

      {/* --- SECTION 2: AUTHENTICATION FLOWS --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-security)' }}>
        <Lock size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        2. Authentication Protocols (SSO)
      </h2>
      <TabPanel color="var(--accent-security)" tabs={[
        { label: 'OAuth 2.0 (Authorization)', content: (
          <div>
            <p>This is how "Sign in with Google" works. Instead of creating a new password for every site, you delegate trust.</p>
            <StepFlow color="var(--accent-security)" steps={[
              { title: '1. Request', desc: 'App asks Google: "Can I get this users email?"' },
              { title: '2. Consent', desc: 'User logs into Google and clicks "Yes, allow this app".' },
              { title: '3. Auth Code', desc: 'Google redirects back to the app with a temporary Code.' },
              { title: '4. Token Exchange', desc: 'App server secretly trades the Code with Google for an Access Token.' }
            ]} />
          </div>
        )},
        { label: 'OIDC (Authentication)', content: (
          <div>
            <p>OAuth 2.0 is technically only for <strong>Authorization</strong> (getting access to an API).</p>
            <p>OIDC (OpenID Connect) is an identity layer built on top of OAuth 2.0. It returns an <code>id_token</code> (a JWT) that actually tells the app <em>who</em> logged in (name, email, profile picture).</p>
          </div>
        )},
        { label: 'SAML (Enterprise)', content: (
          <div>
            <p>Security Assertion Markup Language. An older, enterprise-grade XML-based standard for SSO.</p>
            <p>Used heavily by large corporations (via Active Directory/Okta) to allow employees to log into hundreds of internal tools (Jira, Workday, Slack) with one single login.</p>
          </div>
        )}
      ]} />

      {/* --- SECTION 3: BROWSER SECURITY (CORS/CSP) --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-security)' }}>
        <Cloud size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        3. Web Security Headers
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1rem', marginBottom: '2rem' }}>
        <div className="glass-panel p-6">
          <h4 style={{ margin: '0 0 1rem 0' }}>CORS (Cross-Origin Resource Sharing)</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>By default, browsers block your website (<code>google.com</code>) from making background API requests to a different domain (<code>hacker.com</code>) to steal cookies.</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>If you *want* to allow it (e.g., your frontend is on <code>app.com</code> but your API is on <code>api.com</code>), the API server must explicitly return headers saying: <code>Access-Control-Allow-Origin: https://app.com</code>.</p>
        </div>
        <div className="glass-panel p-6">
          <h4 style={{ margin: '0 0 1rem 0' }}>CSP (Content Security Policy)</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>An HTTP header that prevents XSS attacks. It tells the browser EXACTLY which domains are allowed to load scripts.</p>
          <CodeBlock code={`Content-Security-Policy: default-src 'self'; script-src 'self' https://trusted.com;`} />
          <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>If a hacker injects <code>&lt;script src="hacker.com/steal.js"&gt;</code>, the browser will block it because it violates the CSP!</p>
        </div>
      </div>

      {/* --- SECTION 4: OWASP TOP 10 --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-security)' }}>
        <Shield size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        4. OWASP Top 10 (Critical Vulnerabilities)
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1rem', marginBottom: '2rem' }}>
        <ExpandableCard title="1. Broken Access Control" color="var(--accent-security)" badge="Critical"
          content={<div>
            <p><strong>How it works:</strong> User A can view or edit User B's data by guessing their URL (e.g., changing /user/1 to /user/2).</p>
            <p><strong>Defense:</strong> The backend must check <code>req.user.id === requestedUserId</code> on every single backend route.</p>
          </div>} />
        <ExpandableCard title="2. Injection (SQLi)" color="var(--accent-security)" badge="High"
          content={<div>
            <p><strong>How it works:</strong> Attacker types SQL code (<code>' OR 1=1 --</code>) into a login box to manipulate the database.</p>
            <p><strong>Defense:</strong> Use Parameterized Queries (ORMs like Prisma do this automatically).</p>
          </div>} />
        <ExpandableCard title="3. XSS (Cross-Site Scripting)" color="var(--accent-security)" badge="High"
          content={<div>
            <p><strong>How it works:</strong> Attacker saves malicious JavaScript into a forum comment. When you view the comment, the JS runs in your browser and steals your session cookies.</p>
            <p><strong>Defense:</strong> Sanitize HTML before rendering. Never use <code>dangerouslySetInnerHTML</code> in React. Store tokens in <code>HttpOnly</code> cookies.</p>
          </div>} />
        <ExpandableCard title="4. CSRF (Cross-Site Request Forgery)" color="var(--accent-security)" badge="Medium"
          content={<div>
            <p><strong>How it works:</strong> Attacker tricks you into clicking a link on their site that sends a hidden POST request to your bank (which you are currently logged into), transferring money.</p>
            <p><strong>Defense:</strong> Use CSRF tokens in forms, or set cookies to <code>SameSite=Strict</code>.</p>
          </div>} />
      </div>

      {/* --- ULTIMATE CONCEPT GRID --- */}
      <UltimateConceptGrid concepts={securityConcepts} color="var(--accent-security)" />

    </div>
  );
};

export const CICD = ({ setCurrentPage }) => {
  const [pipelineState, setPipelineState] = useState('idle'); // idle, running, success, fail
  const [activeStage, setActiveStage] = useState(-1);
  const [failAtTest, setFailAtTest] = useState(false);

  const stages = ['Lint', 'Unit Test', 'Sec Scan', 'Build', 'Staging', 'E2E Test', 'Production'];

  const runPipeline = () => {
    setPipelineState('running');
    setActiveStage(0);
    
    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (failAtTest && current === 1) {
        setPipelineState('fail');
        setActiveStage(current);
        clearInterval(interval);
      } else if (current >= stages.length) {
        setPipelineState('success');
        setActiveStage(current);
        clearInterval(interval);
      } else {
        setActiveStage(current);
      }
    }, 800);
  };

  return (
    <div className="page-enter" style={{ padding: '2rem 1.5rem', maxWidth: '1000px', margin: '0 auto', marginTop: '80px' }}>
      <BackButton onClick={() => setCurrentPage('home')} />
      <HeroCard 
        title="CI/CD Pipelines (Massive Detail)" eyebrow="Layer 06 · CI/CD"
        tagline="Continuous Integration & Deployment. Automating the journey of code from a developer's laptop to production servers safely."
        color="var(--accent-cicd)" icon={GitBranch}
        chips={['GitHub Actions', 'Jenkins', 'Blue-Green', 'Canary Releases', 'Feature Flags']}
      />
      
      <AnalogyBox color="var(--accent-cicd)" text="Think of CI/CD like a car factory assembly line. Developers submit raw materials (code). The assembly line automatically checks for defects (Linting/Tests), paints the car (Builds), tests it on a track (Staging), and ships it to the dealer (Production). If a robot detects a flaw, the line stops immediately." />

      {/* --- SECTION 1: GIT BRANCHING STRATEGIES --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-cicd)' }}>
        <GitBranch size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        1. Git Branching Strategies
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1rem', marginBottom: '2rem' }}>
        <div className="glass-panel p-6">
          <h4 style={{ margin: '0 0 1rem 0' }}>Trunk-Based Development</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Everyone pushes code directly to the <code>main</code> (trunk) branch multiple times a day. Requires heavy use of automated tests and <strong>Feature Flags</strong> to hide unfinished code from users.</p>
          <p style={{ fontSize: '0.9rem', fontWeight: 'bold', marginTop: '1rem', color: 'var(--accent-cicd)' }}>Fastest. Used by massive tech companies (Google, Meta) to avoid merge conflicts.</p>
        </div>
        <div className="glass-panel p-6">
          <h4 style={{ margin: '0 0 1rem 0' }}>GitFlow</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Complex structure with <code>main</code>, <code>develop</code>, <code>feature/</code>, and <code>release/</code> branches. Pull Requests (PRs) are massive and happen rarely.</p>
          <p style={{ fontSize: '0.9rem', fontWeight: 'bold', marginTop: '1rem', color: 'var(--accent-cicd)' }}>Slower. Good for versioned software (like iOS apps where you can't update instantly).</p>
        </div>
      </div>

      {/* --- SECTION 2: ADVANCED DEPLOYMENT --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-cicd)' }}>
        <Cloud size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        2. Advanced Deployment Strategies
      </h2>
      <TabPanel color="var(--accent-cicd)" tabs={[
        { label: 'Blue/Green', content: (
          <div>
            <p>You have two identical production environments (Blue and Green).</p>
            <p>Blue is live. You deploy the new code to Green, run tests, and then instantly flip the Load Balancer router to point to Green.</p>
            <p><strong>Benefit:</strong> Zero downtime. Instant rollback if it breaks (just flip the router back to Blue).</p>
          </div>
        )},
        { label: 'Canary Release', content: (
          <div>
            <p>Like the "canary in a coal mine". You deploy the new code to a small subset of servers and route only 5% of real user traffic to it.</p>
            <p>If the automated metrics (DevOps layer) show error rates are low, the pipeline slowly increases traffic to 10%, 50%, then 100%.</p>
          </div>
        )},
        { label: 'Feature Flags', content: (
          <div>
            <p>Code is deployed to 100% of servers, but the new UI button is wrapped in an <code>if (flagEnabled)</code> block.</p>
            <p>You can turn the feature on/off for specific users instantly via an external dashboard (LaunchDarkly) without redeploying code. Perfect for A/B testing.</p>
          </div>
        )}
      ]} />

      {/* --- SECTION 3: AUTOMATED PIPELINE YAML --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-cicd)' }}>
        <RefreshCw size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        3. Implementation Breakdown: GitHub Actions
      </h2>
      <InteractiveCode color="var(--accent-cicd)" tabs={[
        {
          label: '1. CI (Testing)',
          icon: <CheckCircle size={16} />,
          code: `name: Production CI/CD\n\non:\n  push:\n    branches: [ "main" ]\n\njobs:\n  build-and-test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v3\n      \n      - name: Setup Node.js\n        uses: actions/setup-node@v3\n        with: { node-version: 18 }\n        \n      - name: Install dependencies & Run Tests\n        run: |\n          npm ci\n          npm run lint\n          npm test`,
          explanation: (
            <>
              <p>This YAML file lives in the <code>.github/workflows/</code> directory.</p>
              <p>The <strong>CI (Continuous Integration)</strong> phase triggers automatically whenever a developer pushes to `main`.</p>
              <p>If the tests fail, the pipeline immediately halts, preventing broken code from going to production.</p>
            </>
          )
        },
        {
          label: '2. CD (Deployment)',
          icon: <Cloud size={16} />,
          code: `      - name: Build Docker Image\n        run: docker build -t my-app:\${{ github.sha }} .\n        \n      - name: Push to AWS ECR\n        run: docker push \${{ secrets.AWS_ACCOUNT_ID }}.dkr.ecr.us-east-1.amazonaws.com/my-app:\${{ github.sha }}\n        \n  deploy:\n    needs: build-and-test\n    runs-on: ubuntu-latest\n    steps:\n      - name: Deploy to Kubernetes Cluster\n        run: kubectl set image deployment/api api=my-app:\${{ github.sha }}`,
          explanation: (
            <>
              <p>The <strong>CD (Continuous Deployment)</strong> phase only runs if the CI phase passed (notice <code>needs: build-and-test</code>).</p>
              <p>It builds the Docker image, tags it with the git commit hash, and tells Kubernetes to update the live servers to use this brand new image. Zero downtime deployment achieved!</p>
            </>
          ),
          preview: (
            <div style={{ padding: '1rem', background: '#0a0e14', borderRadius: '8px', border: '1px solid var(--border)' }}>
              <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.85rem' }}>GitHub Actions Logs:</div>
              <pre style={{ margin: 0, color: '#c9d1d9', fontSize: '0.85rem' }}>
{`[build-and-test] ✔ Setup Node.js (2s)
[build-and-test] ✔ Run Tests (14s)
[build-and-test] ✔ Build Docker Image (45s)
[deploy] ✔ Deploy to Kubernetes (8s)

✨ Pipeline completed successfully in 1m 9s.`}
              </pre>
            </div>
          )
        }
      ]} />

      {/* --- SECTION 4: SIMULATOR --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-cicd)' }}>
        <Play size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        4. Interactive Pipeline Simulator
      </h2>
      <div className="glass-card p-6" style={{ marginBottom: '2rem' }}>
        <div className="flex gap-4" style={{ marginBottom: '2rem', justifyContent: 'center' }}>
          <button className="clickable" onClick={() => { setFailAtTest(false); runPipeline(); }}
            style={{ padding: '0.8rem 1.5rem', background: 'var(--accent-cicd)', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Play size={16} /> Run Pipeline (Success)
          </button>
          <button className="clickable" onClick={() => { setFailAtTest(true); runPipeline(); }}
            style={{ padding: '0.8rem 1.5rem', background: 'transparent', color: 'var(--accent-security)', border: '1px solid var(--accent-security)', borderRadius: '8px', fontWeight: 'bold' }}>
            Inject Bug & Run
          </button>
        </div>

        <div className="flex" style={{ overflowX: 'auto', paddingBottom: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
          {stages.map((stage, i) => {
            let statusColor = 'var(--surface-3)';
            let icon = null;
            
            if (pipelineState === 'running') {
              if (i < activeStage) { statusColor = 'var(--accent-database)'; icon = <CheckCircle size={16} />; }
              if (i === activeStage) { statusColor = 'var(--accent-cicd)'; }
            } else if (pipelineState === 'success') {
              statusColor = 'var(--accent-database)'; icon = <CheckCircle size={16} />;
            } else if (pipelineState === 'fail') {
              if (i < activeStage) { statusColor = 'var(--accent-database)'; icon = <CheckCircle size={16} />; }
              if (i === activeStage) { statusColor = 'var(--accent-security)'; icon = <XCircle size={16} />; }
            }

            return (
              <React.Fragment key={i}>
                <div style={{ textAlign: 'center', minWidth: '80px', transition: 'all 0.3s' }}>
                  <div style={{ 
                    width: '40px', height: '40px', borderRadius: '50%', margin: '0 auto 0.5rem auto',
                    background: statusColor, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: i === activeStage && pipelineState === 'running' ? '#000' : 'var(--text-primary)',
                    boxShadow: i === activeStage && pipelineState === 'running' ? '0 0 15px var(--accent-cicd)' : 'none'
                  }}>
                    {icon || (i + 1)}
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: (i === activeStage) ? 'bold' : 'normal' }}>{stage}</div>
                </div>
                {i < stages.length - 1 && <div style={{ color: 'var(--border)', flex: 1, height: '2px', background: 'var(--border)', margin: '0 10px', position: 'relative', top: '-10px' }}></div>}
              </React.Fragment>
            );
          })}
        </div>
        {pipelineState === 'fail' && <div style={{ color: 'var(--accent-security)', textAlign: 'center', marginTop: '1rem', fontWeight: 'bold' }}>Pipeline Failed at {stages[activeStage]}! Deployment stopped automatically to protect Production.</div>}
      </div>

      {/* --- ULTIMATE CONCEPT GRID --- */}
      <UltimateConceptGrid concepts={cicdConcepts} color="var(--accent-cicd)" />

    </div>
  );
};
