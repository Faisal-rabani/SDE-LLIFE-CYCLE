export const sdlcConcepts = [
  // METHODOLOGIES
  {
    title: 'Agile vs Waterfall',
    category: 'Methodologies',
    desc: 'Waterfall: You spend 6 months designing, 6 months coding, and 6 months testing before releasing. If the market changes, you fail. Agile: You build and release a tiny feature every 2 weeks, getting constant user feedback.',
    code: `// Waterfall: Design -> Code -> Test -> Release (18 Months)\n// Agile: [Design/Code/Test/Release] -> Feedback -> Repeat (2 Weeks)`,
    output: 'Agile prevents spending millions on features nobody wants.'
  },
  {
    title: 'Scrum Framework (Sprints)',
    category: 'Methodologies',
    desc: 'The most popular Agile framework. Work is divided into 2-week "Sprints". Every morning the team has a 15-minute "Standup" to discuss progress.',
    code: `// Scrum Ceremonies\n1. Sprint Planning (Deciding what to build this sprint)\n2. Daily Standup (What did I do yesterday, today, any blockers?)\n3. Sprint Review (Demoing the work to stakeholders)\n4. Sprint Retrospective (What went wrong, how to improve?)`,
    output: 'Constant iteration and highly synchronized teams.'
  },

  // VERSION CONTROL
  {
    title: 'Git Core Commands',
    category: 'Version Control',
    desc: 'The time machine for your code. Allows multiple developers to work on the exact same file without overwriting each other.',
    code: `git clone (Download repo)\ngit branch feature-login (Create safe workspace)\ngit add . (Stage changes)\ngit commit -m "Added login" (Save snapshot to history)\ngit push (Upload to GitHub)`,
    output: 'Your code is safely backed up and versioned.'
  },
  {
    title: 'Git Flow vs Trunk Based Dev',
    category: 'Version Control',
    desc: 'Git Flow: Massive complex branching strategy (dev, staging, master, release). Trunk Based: Everyone commits directly to the main branch multiple times a day using Feature Flags to hide unfinished code.',
    code: `// Trunk Based Development (Modern Standard)\nif (featureFlags.isLoginV2Enabled) {\n  render <NewLogin />\n} else {\n  render <OldLogin />\n}`,
    output: 'Eliminates "Merge Hell" where code diverges for weeks and cannot be combined.'
  },

  // TESTING
  {
    title: 'Test Pyramid',
    category: 'Testing',
    desc: 'Unit Tests: Test a single function (Fast, cheap, write thousands). Integration Tests: Test if DB and API work together (Slower). E2E Tests: A robot opens Google Chrome and clicks buttons like a real user (Very slow, expensive).',
    code: `// Unit Test (Jest)\nexpect(sum(2, 2)).toBe(4);\n\n// E2E Test (Cypress)\ncy.visit('http://localhost:3000');\ncy.get('input').type('Alice');\ncy.get('button').click();\ncy.contains('Welcome Alice');`,
    output: 'Ensures absolute confidence when pushing code to production on a Friday.'
  },
  {
    title: 'Test-Driven Development (TDD)',
    category: 'Testing',
    desc: 'Writing the test BEFORE you write the code. 1. Red (Write failing test). 2. Green (Write minimal code to pass test). 3. Refactor (Clean it up).',
    code: `// 1. Write Test (Fails)\nexpect(isEven(4)).toBe(true);\n\n// 2. Write Code (Passes)\nfunction isEven(n) { return n % 2 === 0; }`,
    output: 'Guarantees 100% test coverage and highly decoupled architecture.'
  }
];
