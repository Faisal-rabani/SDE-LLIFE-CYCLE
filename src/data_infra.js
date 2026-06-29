export const infraRoadmap = {
  "Networking & Basics": [
    "IP Addresses & Ports",
    "Servers & SSH",
    "Web Servers (Nginx, Apache)",
    "Load Balancing"
  ],
  "Cloud Providers": [
    "AWS, GCP, Azure",
    "Virtual Machines (EC2)",
    "Object Storage (S3)",
    "Serverless Functions (Lambda)"
  ],
  "Containerization": [
    "Docker & Docker Compose",
    "Images vs Containers",
    "Kubernetes (Pods, Nodes, Clusters)",
    "Helm Charts"
  ],
  "Infrastructure as Code & Monitoring": [
    "Terraform & Ansible",
    "Prometheus & Grafana",
    "ELK Stack (Elasticsearch, Logstash, Kibana)",
    "Sentry (Error Tracking)"
  ]
};

export const infraConcepts = [
  // --- BASICS ---
  {
    title: 'Servers (Computers without screens)',
    category: 'Networking',
    desc: 'A server is literally just a normal computer, running an OS like Ubuntu, sitting in a warehouse, that stays on 24/7 waiting for requests over the internet.',
    code: `// A computer with 64 Cores and 256GB RAM in Virginia.\n// You rent it for $0.50/hour.`,
    output: 'Provides processing power to the world.'
  },
  {
    title: 'IP Addresses & Ports',
    category: 'Networking',
    desc: 'IP Address is the street address of a server (e.g., 142.250.190.46). Port is the specific door to enter. Port 80 = HTTP. Port 443 = HTTPS. Port 22 = SSH.',
    code: `http://142.250.190.46:80`,
    output: 'Directly targets a specific program running on a specific computer.'
  },
  {
    title: 'SSH (Secure Shell)',
    category: 'Networking',
    desc: 'How engineers log into remote servers from their laptops to run terminal commands securely.',
    code: `ssh admin@142.250.190.46`,
    output: 'Your local terminal now controls the remote Virginia server.'
  },

  // CLOUD PROVIDERS
  {
    title: 'AWS Core Services',
    category: 'Cloud Providers',
    desc: 'The backbone of the modern internet. EC2 (Virtual Servers), S3 (Unlimited Storage), RDS (Managed Databases), VPC (Private Networks).',
    code: `// AWS S3 Upload (Node.js SDK)\nconst s3 = new AWS.S3();\nawait s3.putObject({\n  Bucket: 'my-app-images',\n  Key: 'profile.jpg',\n  Body: imageBuffer\n}).promise();`,
    output: 'File is stored with 99.999999999% durability.'
  },
  {
    title: 'Serverless (AWS Lambda)',
    category: 'Cloud Providers',
    desc: 'Running code without provisioning or managing servers. You only pay for the exact milliseconds your code runs.',
    code: `exports.handler = async (event) => {\n  // Code runs instantly when triggered, then goes to sleep\n  return { statusCode: 200, body: 'Hello from Lambda!' };\n};`,
    output: 'Zero cost if nobody uses it. Instantly scales to 10,000 requests per second if needed.'
  },

  // CONTAINERIZATION
  {
    title: 'Docker & Docker Compose',
    category: 'Containerization',
    desc: 'Packaging your app and all its dependencies (Node, Postgres, Redis) into an isolated box (Container) that runs exactly the same on every computer.',
    code: `# Dockerfile\nFROM node:18-alpine\nWORKDIR /app\nCOPY package.json .\nRUN npm install\nCOPY . .\nCMD ["npm", "start"]`,
    output: '"It works on my machine" is solved forever.'
  },
  {
    title: 'Kubernetes (K8s)',
    category: 'Containerization',
    desc: 'The orchestrator. If you have 500 Docker containers running, K8s monitors them. If one crashes, K8s restarts it instantly.',
    code: `# K8s Deployment YAML\napiVersion: apps/v1\nkind: Deployment\nspec:\n  replicas: 5 # Always keep 5 instances running\n  template:\n    spec:\n      containers:\n      - name: my-app\n        image: my-app:v1`,
    output: 'Absolute fault tolerance and automated self-healing.'
  },
  {
    title: 'Helm',
    category: 'Containerization',
    desc: 'The package manager for Kubernetes. Instead of writing 10 complex YAML files, you use a Helm Chart to install complex apps (like Prometheus) in one command.',
    code: `helm repo add prometheus-community https://prometheus-community.github.io/helm-charts\nhelm install my-prom prometheus-community/prometheus`,
    output: 'Full monitoring stack installed on the cluster in 10 seconds.'
  },

  // WEB SERVERS & PROXY
  {
    title: 'Nginx (Reverse Proxy)',
    category: 'Web Servers',
    desc: 'A super-fast server that sits in front of your Node.js apps. It handles SSL certificates, serves static files, and routes traffic.',
    code: `# nginx.conf\nserver {\n  listen 80;\n  server_name myapp.com;\n  location / {\n    proxy_pass http://localhost:3000; # Forward to Node.js\n  }\n}`,
    output: 'Hides your internal architecture and provides extreme speed.'
  },
  {
    title: 'Load Balancing',
    category: 'Web Servers',
    desc: 'When traffic is too high for one server, a Load Balancer distributes incoming traffic across 10 different servers.',
    code: `# Nginx Upstream Load Balancer\nupstream backend {\n  server 10.0.0.1;\n  server 10.0.0.2;\n  server 10.0.0.3;\n}`,
    output: 'No single server gets overwhelmed.'
  },

  // IaC
  {
    title: 'Terraform (IaC)',
    category: 'Infrastructure as Code',
    desc: 'Instead of clicking buttons in the AWS Dashboard to buy servers, you write code that buys the servers automatically.',
    code: `# main.tf\nresource "aws_instance" "web" {\n  ami           = "ami-0c55b159cbfafe1f0"\n  instance_type = "t2.micro"\n}`,
    output: `Running 'terraform apply' builds your entire cloud infrastructure in 2 minutes.`
  },
  {
    title: 'Ansible',
    category: 'Infrastructure as Code',
    desc: 'Configuration management. Automatically logs into 500 servers via SSH and installs software on all of them simultaneously.',
    code: `# playbook.yml\n- hosts: webservers\n  tasks:\n    - name: Ensure Nginx is installed\n      apt:\n        name: nginx\n        state: latest`,
    output: '500 servers perfectly configured in seconds.'
  },

  // MONITORING
  {
    title: 'Prometheus & Grafana',
    category: 'Monitoring',
    desc: 'Prometheus scrapes metrics (CPU, Memory, API speed) from your servers. Grafana plots those metrics on beautiful dark-mode dashboards.',
    code: `# PromQL (Prometheus Query Language)\nrate(http_requests_total{status="500"}[5m])`,
    output: 'A graph showing the rate of 500 Server Errors over the last 5 minutes.'
  },
  {
    title: 'ELK Stack',
    category: 'Monitoring',
    desc: 'Elasticsearch, Logstash, Kibana. Centralized logging. Instead of SSHing into 10 servers to read log files, all logs stream into one beautiful search engine.',
    code: `// Kibana Search Bar\nmessage: "Exception" AND service: "billing-api"`,
    output: 'Instantly finds the exact error that caused a payment crash.'
  },
  {
    title: 'Sentry (Error Tracking)',
    category: 'Monitoring',
    desc: 'Automatically captures unhandled exceptions in React and Node.js, capturing the exact line of code and user stack trace.',
    code: `Sentry.init({ dsn: "https://example@sentry.io/123" });\n\n// If this throws, Sentry immediately alerts Slack\nthrow new Error("Payment Gateway Timeout");`,
    output: 'Slack Alert: Payment Gateway Timeout at checkout.js:42.'
  }
];
