export const cicdConcepts = [
  // CI/CD PIPELINES
  {
    title: 'CI/CD Pipelines (GitHub Actions)',
    category: 'CI/CD',
    desc: 'Continuous Integration / Continuous Deployment. Automates testing and deploying so you never have to manually FTP files to a server again.',
    code: `name: Deploy\non: \n  push:\n    branches: [ "main" ]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n    - run: npm install\n    - run: npm test\n    - run: docker build -t myapp .\n    - run: docker push myrepo/myapp`,
    output: 'Every push to main automatically tests and deploys the code in 3 minutes.'
  },
  {
    title: 'Blue-Green Deployment',
    category: 'Deployment Strategies',
    desc: 'You have two identical production environments (Blue and Green). Blue is live. You deploy the new code to Green and test it secretly. Then, you flip the router switch so traffic instantly goes to Green.',
    code: `// Router:\n// if (now() > ReleaseTime)\n//   Route to 10.0.0.5 (Green)\n// else\n//   Route to 10.0.0.4 (Blue)`,
    output: 'Zero downtime deployments. If it crashes, flip the switch back in 1 millisecond.'
  },
  {
    title: 'Canary Releases',
    category: 'Deployment Strategies',
    desc: 'Deploying the new feature to only 5% of users. If the error rate stays low, you gradually roll it out to 100%.',
    code: `// Nginx Canary config\nsplit_clients "$\\{remote_addr}" $upstream {\n    5%      green_server;\n    95%     blue_server;\n}`,
    output: 'If a massive bug slipped past QA, only 5% of users are affected.'
  }
];
