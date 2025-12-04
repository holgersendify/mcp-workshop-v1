# MCP Workshop

Learn to build AI-connected tools using the Model Context Protocol (MCP).

## Prerequisites

- Node.js v20 LTS ([download](https://nodejs.org/en/download))
- A code editor (Cursor recommended)

## Pre-Workshop Setup

Before the workshop, verify your environment is ready:

```bash
cd pre-workshop-setup
node setup.js
```

This checks Node.js v20 is installed and that all dependencies work correctly.

## Exercises

| Exercise | Topic | Command |
|----------|-------|---------|
| 1 | Basic Server | `npm run ex1` |
| 2 | Tools | `npm run ex2` |
| 2.1 | Error Handling | `npm run ex2.1` |
| 3 | Prompts | `npm run ex3` |
| 4 | Third-Party APIs | `npm run ex4` |
| 5 | Class Structure | `npm run ex5` |

Each command opens the MCP Inspector at http://localhost:5173 with the server pre-configured.

## How to Use

1. Run an exercise: `npm run ex1`
2. Click **Connect** in the Inspector
3. Open `exercises/01-basic-server/src/index.ts` in your editor
4. Follow the instructions in the exercise README
5. Test your changes in the Inspector

## Solutions

If you get stuck, run the solution to see a working example:

```bash
npm run sol1   # Solution for Exercise 1
npm run sol2   # Solution for Exercise 2
npm run sol2.1 # Solution for Exercise 2.1
npm run sol3   # Solution for Exercise 3
npm run sol4   # Solution for Exercise 4
npm run sol5   # Solution for Exercise 5
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Module not found | Run `node setup.js` again |
| Port already in use | Press `Ctrl+C` to stop running servers |
| Inspector won't connect | Check terminal for errors, verify Node.js v20 |

## Resources

- [MCP Documentation](https://modelcontextprotocol.io)
- [MCP TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk)
